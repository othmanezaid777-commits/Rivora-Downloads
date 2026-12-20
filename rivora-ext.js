/* RIVORA+ — notifications, gift pop-ups, levels & rank banners.
   Separate module: reads the app state through window.RV (one bridge line in app.js). */
(() => {
'use strict';
const RV = window.RV;
if (!RV || !RV.ACC) return;
const { ACC, FB, P, curProfile, KIDS, store } = RV;
const sheet = (...a) => RV.sheet(...a), renderChrome = () => RV.renderChrome(), route = () => RV.route();
const t = (...a) => RV.t(...a), toast = m => RV.toast(m), ptoast = m => RV.ptoast(m), pkey = m => RV.pkey(m);

/* ---------- texts (7 languages) ---------- */
const TX = {
  dar: { google: 'الدخول بـ Google', gErr: 'ماقدرناش ندخلو بـ Google، عاود', gOff: 'الدخول بـ Google مازال ماتفعّلش ف هاد النسخة', banT: 'هاد الحساب محظور', frzT: 'هاد الحساب مجمّد', until: 'حتى {0}', reason: 'السبب: {0}', out: 'خروج', contact: 'إلا كتظن هادشي غلط، تواصل معانا.', notif: 'الإشعارات', none: 'ما كاين حتى إشعار دابا', markRead: 'قريتهم كاملين', claim: 'خود الهدية', claimed: 'خديتيها', signClaim: 'دخل لحسابك باش تاخد الهدية', giftPrem: '{0} أيام Premium فابور', giftXp: '+{0} XP', giftOk: 'الهدية تزادت ليك', open: 'شوف', later: 'من بعد', level: 'المستوى', lvl: 'مستوى {0}', toNext: 'باقي {0} XP للمستوى {1}', maxed: 'وصلتي لأعلى مستوى', minutes: 'دقيقة تفرجتي', titles: 'فيلم وحلقة كملتي', xpTotal: 'مجموع XP', how: 'كيفاش تربح XP', r1: '1 XP على كل دقيقة كتفرج فيها', r2: '+30 XP على كل فيلم ولا حلقة كتكملها', r3: 'كل مستوى جديد كيطلب شوية XP كثر من اللي قبلو', ranks: 'الرتب', from: 'من المستوى {0}', levelUp: 'طلعتي للمستوى {0}', newRank: 'رتبة جديدة: {0}', premUntil: 'Premium حتى {0}', myLevel: 'المستوى ديالي', gift: 'هدية', err: 'ماتصيفطاتش، عاود من بعد', R: ['برونز', 'فضي', 'ذهبي', 'ماستر', 'أوبسيديان الأحمر'] },
  ar: { google: 'المتابعة باستخدام Google', gErr: 'تعذّر تسجيل الدخول بـ Google، حاول مجدداً', gOff: 'تسجيل الدخول بـ Google غير مفعّل في هذه النسخة', banT: 'هذا الحساب محظور', frzT: 'هذا الحساب مجمّد', until: 'حتى {0}', reason: 'السبب: {0}', out: 'تسجيل الخروج', contact: 'إذا كنت تظن أن هذا خطأ، تواصل معنا.', notif: 'الإشعارات', none: 'لا توجد إشعارات حالياً', markRead: 'تعليم الكل كمقروء', claim: 'استلم الهدية', claimed: 'تم الاستلام', signClaim: 'سجّل الدخول لاستلام الهدية', giftPrem: '{0} أيام Premium مجاناً', giftXp: '+{0} XP', giftOk: 'تمت إضافة الهدية', open: 'عرض', later: 'لاحقاً', level: 'المستوى', lvl: 'المستوى {0}', toNext: 'تبقّى {0} XP للمستوى {1}', maxed: 'وصلت إلى أعلى مستوى', minutes: 'دقيقة مشاهدة', titles: 'فيلم وحلقة مكتملة', xpTotal: 'مجموع XP', how: 'كيف تربح XP', r1: '1 XP عن كل دقيقة مشاهدة', r2: '+30 XP عن كل فيلم أو حلقة تكملها', r3: 'كل مستوى جديد يتطلب XP أكثر قليلاً من الذي قبله', ranks: 'الرتب', from: 'من المستوى {0}', levelUp: 'ارتقيت إلى المستوى {0}', newRank: 'رتبة جديدة: {0}', premUntil: 'Premium حتى {0}', myLevel: 'مستواي', gift: 'هدية', err: 'تعذّر الإرسال، حاول لاحقاً', R: ['برونزي', 'فضي', 'ذهبي', 'ماستر', 'الأوبسيديان الأحمر'] },
  fr: { google: 'Continuer avec Google', gErr: 'Connexion Google impossible, réessayez', gOff: 'La connexion Google n’est pas encore active dans cette version', banT: 'Ce compte est banni', frzT: 'Ce compte est suspendu', until: 'jusqu’au {0}', reason: 'Motif : {0}', out: 'Se déconnecter', contact: 'Si vous pensez que c’est une erreur, contactez-nous.', notif: 'Notifications', none: 'Aucune notification pour le moment', markRead: 'Tout marquer comme lu', claim: 'Récupérer le cadeau', claimed: 'Récupéré', signClaim: 'Connectez-vous pour récupérer le cadeau', giftPrem: '{0} jours de Premium offerts', giftXp: '+{0} XP', giftOk: 'Cadeau ajouté', open: 'Voir', later: 'Plus tard', level: 'Niveau', lvl: 'Niveau {0}', toNext: 'Encore {0} XP pour le niveau {1}', maxed: 'Niveau maximum atteint', minutes: 'minutes regardées', titles: 'films et épisodes terminés', xpTotal: 'XP total', how: 'Comment gagner de l’XP', r1: '1 XP par minute regardée', r2: '+30 XP pour chaque film ou épisode terminé', r3: 'Chaque niveau demande un peu plus d’XP que le précédent', ranks: 'Rangs', from: 'Dès le niveau {0}', levelUp: 'Niveau {0} atteint', newRank: 'Nouveau rang : {0}', premUntil: 'Premium jusqu’au {0}', myLevel: 'Mon niveau', gift: 'Cadeau', err: 'Échec, réessayez plus tard', R: ['Bronze', 'Argent', 'Or', 'Maître', 'Obsidienne rouge'] },
  en: { google: 'Continue with Google', gErr: 'Google sign-in failed, try again', gOff: 'Google sign-in is not active in this version yet', banT: 'This account is banned', frzT: 'This account is frozen', until: 'until {0}', reason: 'Reason: {0}', out: 'Sign out', contact: 'If you think this is a mistake, contact us.', notif: 'Notifications', none: 'No notifications right now', markRead: 'Mark all as read', claim: 'Claim gift', claimed: 'Claimed', signClaim: 'Sign in to claim this gift', giftPrem: '{0} days of free Premium', giftXp: '+{0} XP', giftOk: 'Gift added', open: 'Open', later: 'Later', level: 'Level', lvl: 'Level {0}', toNext: '{0} XP to level {1}', maxed: 'Top level reached', minutes: 'minutes watched', titles: 'films & episodes finished', xpTotal: 'Total XP', how: 'How to earn XP', r1: '1 XP for every minute you watch', r2: '+30 XP for every film or episode you finish', r3: 'Each new level needs a little more XP than the last', ranks: 'Ranks', from: 'From level {0}', levelUp: 'Level {0} reached', newRank: 'New rank: {0}', premUntil: 'Premium until {0}', myLevel: 'My level', gift: 'Gift', err: 'Failed, try again later', R: ['Bronze', 'Silver', 'Gold', 'Master', 'Red Obsidian'] },
  es: { google: 'Continuar con Google', gErr: 'No se pudo entrar con Google, inténtalo de nuevo', gOff: 'El acceso con Google aún no está activo en esta versión', banT: 'Esta cuenta está bloqueada', frzT: 'Esta cuenta está congelada', until: 'hasta el {0}', reason: 'Motivo: {0}', out: 'Cerrar sesión', contact: 'Si crees que es un error, contáctanos.', notif: 'Notificaciones', none: 'No hay notificaciones', markRead: 'Marcar todo como leído', claim: 'Recibir regalo', claimed: 'Recibido', signClaim: 'Inicia sesión para recibir el regalo', giftPrem: '{0} días de Premium gratis', giftXp: '+{0} XP', giftOk: 'Regalo añadido', open: 'Ver', later: 'Luego', level: 'Nivel', lvl: 'Nivel {0}', toNext: 'Faltan {0} XP para el nivel {1}', maxed: 'Nivel máximo alcanzado', minutes: 'minutos vistos', titles: 'películas y episodios terminados', xpTotal: 'XP total', how: 'Cómo ganar XP', r1: '1 XP por cada minuto que ves', r2: '+30 XP por cada película o episodio terminado', r3: 'Cada nivel pide un poco más de XP que el anterior', ranks: 'Rangos', from: 'Desde el nivel {0}', levelUp: 'Nivel {0} alcanzado', newRank: 'Nuevo rango: {0}', premUntil: 'Premium hasta el {0}', myLevel: 'Mi nivel', gift: 'Regalo', err: 'Error, inténtalo más tarde', R: ['Bronce', 'Plata', 'Oro', 'Maestro', 'Obsidiana roja'] },
  tr: { google: 'Google ile devam et', gErr: 'Google ile giriş olmadı, tekrar dene', gOff: 'Google ile giriş bu sürümde henüz aktif değil', banT: 'Bu hesap yasaklandı', frzT: 'Bu hesap donduruldu', until: '{0} tarihine kadar', reason: 'Sebep: {0}', out: 'Çıkış yap', contact: 'Bir hata olduğunu düşünüyorsan bize yaz.', notif: 'Bildirimler', none: 'Şu an bildirim yok', markRead: 'Tümünü okundu yap', claim: 'Hediyeyi al', claimed: 'Alındı', signClaim: 'Hediyeyi almak için giriş yap', giftPrem: '{0} gün ücretsiz Premium', giftXp: '+{0} XP', giftOk: 'Hediye eklendi', open: 'Aç', later: 'Sonra', level: 'Seviye', lvl: 'Seviye {0}', toNext: 'Seviye {1} için {0} XP kaldı', maxed: 'En yüksek seviyedesin', minutes: 'dakika izlendi', titles: 'film ve bölüm bitirildi', xpTotal: 'Toplam XP', how: 'XP nasıl kazanılır', r1: 'İzlediğin her dakika için 1 XP', r2: 'Bitirdiğin her film veya bölüm için +30 XP', r3: 'Her yeni seviye bir öncekinden biraz daha fazla XP ister', ranks: 'Rütbeler', from: 'Seviye {0} ile başlar', levelUp: 'Seviye {0} oldun', newRank: 'Yeni rütbe: {0}', premUntil: '{0} tarihine kadar Premium', myLevel: 'Seviyem', gift: 'Hediye', err: 'Olmadı, sonra tekrar dene', R: ['Bronz', 'Gümüş', 'Altın', 'Usta', 'Kızıl Obsidyen'] },
  de: { google: 'Weiter mit Google', gErr: 'Google-Anmeldung fehlgeschlagen, bitte erneut versuchen', gOff: 'Google-Anmeldung ist in dieser Version noch nicht aktiv', banT: 'Dieses Konto ist gesperrt', frzT: 'Dieses Konto ist eingefroren', until: 'bis {0}', reason: 'Grund: {0}', out: 'Abmelden', contact: 'Wenn du das für einen Fehler hältst, kontaktiere uns.', notif: 'Mitteilungen', none: 'Gerade keine Mitteilungen', markRead: 'Alle als gelesen markieren', claim: 'Geschenk holen', claimed: 'Abgeholt', signClaim: 'Melde dich an, um das Geschenk zu holen', giftPrem: '{0} Tage Premium gratis', giftXp: '+{0} XP', giftOk: 'Geschenk hinzugefügt', open: 'Ansehen', later: 'Später', level: 'Level', lvl: 'Level {0}', toNext: 'Noch {0} XP bis Level {1}', maxed: 'Höchstes Level erreicht', minutes: 'Minuten geschaut', titles: 'Filme & Folgen beendet', xpTotal: 'XP gesamt', how: 'So sammelst du XP', r1: '1 XP für jede Minute, die du schaust', r2: '+30 XP für jeden beendeten Film oder jede Folge', r3: 'Jedes neue Level braucht etwas mehr XP als das letzte', ranks: 'Ränge', from: 'Ab Level {0}', levelUp: 'Level {0} erreicht', newRank: 'Neuer Rang: {0}', premUntil: 'Premium bis {0}', myLevel: 'Mein Level', gift: 'Geschenk', err: 'Fehlgeschlagen, später erneut versuchen', R: ['Bronze', 'Silber', 'Gold', 'Meister', 'Roter Obsidian'] }
};
const tx = (k, ...a) => { let s = (TX[RV.LANG] || TX.en)[k] ?? TX.en[k] ?? k; if (typeof s === 'string') a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };
const e2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const LS = { get(k, d) { try { const v = localStorage.getItem('rx.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('rx.' + k, JSON.stringify(v)); } catch (e) {} } };
const DAY = 864e5;
const fmtD = ms => { try { return new Date(ms).toLocaleDateString(RV.LANG === 'dar' ? 'ar-MA' : RV.LANG, { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return new Date(ms).toISOString().slice(0, 10); } };

/* ---------- levels & ranks ---------- */
const RANKS = [
  { id: 'bronze', from: 1, c: '#d08a52' },
  { id: 'silver', from: 10, c: '#cfd8e3' },
  { id: 'gold', from: 20, c: '#ffcc4d' },
  { id: 'master', from: 30, c: '#b388ff' },
  { id: 'obsidian', from: 45, c: '#ff2a1f' }
];
const MAXL = 60;
const need = L => 100 + 20 * (L - 1);            // XP to go from level L to L+1
function levelOf(xp) {
  let L = 1, base = 0;
  while (L < MAXL && xp >= base + need(L)) { base += need(L); L++; }
  return { L, into: xp - base, span: L < MAXL ? need(L) : 0, base };
}
const xpAt = L => { let s = 0; for (let k = 1; k < L; k++) s += need(k); return s; };
const rankOf = L => { let r = 0; RANKS.forEach((x, i) => { if (L >= x.from) r = i; }); return r; };

const EMB = (ri, L) => {
  const g = ['#f0b07a,#8a4b1f', '#ffffff,#7d8b9b', '#fff1a6,#c98a00', '#e2ccff,#5b2bb5', '#2b0c0c,#000'][ri].split(',');
  const st = ['#ffd2a8', '#ffffff', '#fff6c8', '#f0e2ff', '#ff3b2a'][ri];
  const chev = Math.min(3, ri);
  return `<svg class="rx-emb" viewBox="0 0 100 112" aria-hidden="true"><defs><linearGradient id="rxg${ri}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs>
  <path d="M50 4 92 26v42c0 22-19 36-42 42C27 104 8 90 8 68V26z" fill="url(#rxg${ri})" stroke="${st}" stroke-width="3"/>
  <path d="M50 14 83 31v36c0 17-15 28-33 33-18-5-33-16-33-33V31z" fill="none" stroke="${st}" stroke-opacity=".45" stroke-width="1.5"/>
  ${Array.from({ length: chev }, (_, i) => `<path d="M33 ${78 + i * 7} 50 ${86 + i * 7} 67 ${78 + i * 7}" fill="none" stroke="${st}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`).join('')}
  <text x="50" y="${chev ? 62 : 70}" text-anchor="middle" font-family="Readex Pro,Segoe UI,sans-serif" font-weight="700" font-size="${L > 9 ? 30 : 34}" fill="${ri === 4 ? '#ff5a46' : ri === 1 ? '#3a4656' : ri === 2 ? '#6b4300' : '#fff'}">${L}</text></svg>`;
};

/* ---------- per-profile stats ---------- */
const who = () => (ACC.uid || 'guest') + '.' + (RV.PID || 'x');
const blank = () => ({ xp: 0, sec: 0, minutes: 0, titles: 0, done: [], day: '', dayXp: 0 });
let ST = null, stKey = '', cloudXP = -1, dirty = false;
function loadStats() { stKey = who(); ST = Object.assign(blank(), LS.get('st.' + stKey, {})); cloudXP = -1; }
const saveStats = () => { if (ST) LS.set('st.' + stKey, ST); };
const statsOf = (uid, pid) => Object.assign(blank(), LS.get('st.' + (uid || 'guest') + '.' + pid, {}));
const fbOK = () => FB.ready && FB.db && ACC.uid && RV.PID;
const ts = () => (window.firebase && firebase.firestore && firebase.firestore.FieldValue) ? firebase.firestore.FieldValue.serverTimestamp() : Date.now();

async function pullStats() {
  if (!fbOK()) return;
  try {
    const d = await FB.db.doc(`users/${ACC.uid}/stats/${RV.PID}`).get();
    if (d.exists) {
      const c = d.data(); cloudXP = +c.xp || 0;
      const adm = +c.adminAt || 0;
      if (adm > (ST.adminAt || 0)) { const before = levelOf(ST.xp).L; ST.xp = cloudXP; ST.minutes = +c.minutes || 0; ST.titles = +c.titles || 0; ST.adminAt = adm; saveStats(); const after = levelOf(ST.xp).L; if (after > before) pendingCele = { L: after, rank: rankOf(after) > rankOf(before) }; decorate(); }
      else if (cloudXP > ST.xp) { ST.xp = cloudXP; ST.minutes = Math.max(ST.minutes, +c.minutes || 0); ST.titles = Math.max(ST.titles, +c.titles || 0); saveStats(); }
    } else cloudXP = 0;
    dirty = ST.xp !== cloudXP; pushStats();
  } catch (e) {}
}
let pushing = false;
async function pushStats() {
  if (!fbOK() || pushing || cloudXP < 0 || !dirty) return;
  pushing = true;
  try {
    const cur = await FB.db.doc(`users/${ACC.uid}/stats/${RV.PID}`).get();
    if (cur.exists) { const c = cur.data(); if ((+c.adminAt || 0) > (ST.adminAt || 0)) { ST.xp = +c.xp || 0; ST.minutes = +c.minutes || 0; ST.titles = +c.titles || 0; ST.adminAt = +c.adminAt; cloudXP = ST.xp; dirty = false; saveStats(); decorate(); pushing = false; return; } cloudXP = +c.xp || 0; }
  } catch (e) {}
  const xp = Math.min(ST.xp, cloudXP + 1400);                // server rule: at most +1500 XP per write
  const p = curProfile() || {}, lv = levelOf(xp);
  try {
    await FB.db.doc(`users/${ACC.uid}/stats/${RV.PID}`).set({ xp, minutes: ST.minutes, titles: ST.titles, level: lv.L, rank: RANKS[rankOf(lv.L)].id, name: p.name || '', kids: !!p.kids, color: p.color || '', email: ACC.email || '', updated: ts() }, { merge: true });
    cloudXP = xp; dirty = ST.xp !== cloudXP;
  } catch (e) {}
  pushing = false;
  if (dirty) setTimeout(pushStats, 4000);
}

let pendingCele = null;
function addXP(n, why) {
  if (!ST || n <= 0) return;
  const before = levelOf(ST.xp).L;
  ST.xp += n; dirty = true; saveStats();
  const after = levelOf(ST.xp).L;
  if (why === 'title') say(tx('giftXp', n));
  if (after > before) {
    const rUp = rankOf(after) > rankOf(before);
    say(rUp ? tx('newRank', tx('R')[rankOf(after)]) : tx('levelUp', after));
    pendingCele = { L: after, rank: rUp };
  }
  decorate();
}
const say = m => { if (P.open) ptoast(m); else toast(m); };

/* ---------- watch tracking (no change in the player) ---------- */
const today = () => new Date().toISOString().slice(0, 10);
setInterval(() => {
  if (!ST || stKey !== who()) { if (RV.PID) loadStats(); else return; }
  const v = RV.V;
  if (P.open && v && !v.paused && !v.ended && v.readyState >= 3 && document.visibilityState === 'visible') {
    ST.sec += 5;
    if (ST.sec >= 60) {
      ST.sec -= 60; ST.minutes++;
      if (ST.day !== today()) { ST.day = today(); ST.dayXp = 0; }
      if (ST.dayXp < 600) { ST.dayXp++; addXP(1, 'min'); } else saveStats();
    } else saveStats();
    if (v.duration > 120 && isFinite(v.duration) && (v.currentTime / v.duration >= 0.9 || (v.duration > 1500 && v.duration - v.currentTime < 240))) {
      let k = ''; try { k = P.meta && P.meta.id ? pkey(P.meta) : (v.currentSrc || '').slice(0, 160); } catch (e) { k = (v.currentSrc || '').slice(0, 160); }
      if (k && !ST.done.includes(k)) { ST.done.push(k); if (ST.done.length > 400) ST.done.splice(0, ST.done.length - 400); ST.titles++; addXP(30, 'title'); }
    }
  }
  if (!P.open && pendingCele && !q('#layer.open') && !q('.rx-pop')) { const c = pendingCele; pendingCele = null; celebrate(c); }
}, 5000);
setInterval(pushStats, 60000);
setInterval(() => { if (ST && !dirty) pullStats(); }, 180000);
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') pushStats(); });

/* ---------- rank banner ---------- */
function banner(stats, prof, big) {
  const lv = levelOf(stats.xp), ri = rankOf(lv.L), rk = RANKS[ri];
  const pct = lv.span ? Math.round(lv.into / lv.span * 100) : 100;
  const name = prof ? prof.name : '';
  return `<div class="rx-ban rx-${rk.id}${big ? ' big' : ''}" data-rxban>
    <div class="rx-bg"></div>${ri === 4 ? '<canvas class="rx-fire"></canvas>' : ''}${ri >= 2 ? '<i class="rx-sp"></i><i class="rx-sp"></i><i class="rx-sp"></i><i class="rx-sp"></i><i class="rx-sp"></i>' : ''}<div class="rx-shine"></div>
    <div class="rx-in">${EMB(ri, lv.L)}<div class="rx-tx"><small>${e2(tx('R')[ri])}</small><b>${e2(name || tx('lvl', lv.L))}</b>
    <div class="rx-bar"><i style="width:${pct}%"></i></div>
    <span class="rx-nx"><span>${e2(tx('lvl', lv.L))}</span><span>${lv.span ? e2(tx('toNext', (lv.span - lv.into).toLocaleString(), lv.L + 1)) : e2(tx('maxed'))}</span></span></div></div></div>`;
}
const FIRES = new Set();
function startFires(root = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  qa('canvas.rx-fire', root).forEach(cv => {
    if (cv._on) return; cv._on = 1;
    const ctx = cv.getContext('2d'); let parts = [], W = 0, H = 0;
    const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = Math.max(1, r.width * d | 0); H = cv.height = Math.max(1, r.height * d | 0); };
    fit();
    const st = { cv, run: true };
    FIRES.add(st);
    const step = () => {
      if (!st.run || !cv.isConnected) { FIRES.delete(st); return; }
      if (cv.width !== (cv.getBoundingClientRect().width * Math.min(devicePixelRatio || 1, 1.5) | 0)) fit();
      ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const n = Math.max(50, W / 6 | 0);
      while (parts.length < n) parts.push({ x: Math.random() * W, y: H + Math.random() * 20, vy: -(0.6 + Math.random() * 1.8) * H / 150, vx: (Math.random() - .5) * .6, r: (6 + Math.random() * 16) * H / 150, l: 1, d: .008 + Math.random() * .014, e: Math.random() < .12 });
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.x += p.vx + Math.sin((p.y + p.x) * .02) * .4; p.y += p.vy; p.l -= p.d;
        if (p.l <= 0 || p.y < -20) { parts.splice(i, 1); continue; }
        if (p.e) { ctx.fillStyle = `rgba(255,${150 + 80 * p.l | 0},80,${p.l})`; ctx.fillRect(p.x, p.y, 2, 2); continue; }
        const r = p.r * (0.4 + p.l * .8), gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        gr.addColorStop(0, `rgba(255,${120 + 110 * p.l | 0},${40 * p.l | 0},${.55 * p.l})`); gr.addColorStop(.5, `rgba(230,30,10,${.24 * p.l})`); gr.addColorStop(1, 'rgba(120,0,0,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function levelSheet() {
  const p = curProfile(); if (!p || !ST) return;
  const lv = levelOf(ST.xp);
  sheet(`<div class="rx-sheet">${banner(ST, p, true)}
    <div class="rx-stats"><div><b>${ST.xp.toLocaleString()}</b><small>${e2(tx('xpTotal'))}</small></div><div><b>${ST.minutes.toLocaleString()}</b><small>${e2(tx('minutes'))}</small></div><div><b>${ST.titles.toLocaleString()}</b><small>${e2(tx('titles'))}</small></div></div>
    <h4>${e2(tx('how'))}</h4><ul class="rx-how"><li>${e2(tx('r1'))}</li><li>${e2(tx('r2'))}</li><li>${e2(tx('r3'))}</li></ul>
    <h4>${e2(tx('ranks'))}</h4><div class="rx-rlist">${RANKS.map((r, i) => `<div class="rx-ri rx-${r.id}${rankOf(lv.L) === i ? ' on' : ''}${lv.L < r.from ? ' lock' : ''}">${EMB(i, r.from)}<b>${e2(tx('R')[i])}</b><small>${e2(tx('from', r.from))} · ${xpAt(r.from).toLocaleString()} XP</small></div>`).join('')}</div>
    <div class="rx-act"><button class="btn g" data-close>${e2(t('close'))}</button></div></div>`, box => startFires(box));
}
function celebrate(c) {
  const p = curProfile(); if (!p || !ST) return;
  const d = document.createElement('div'); d.className = 'rx-pop rx-cele';
  d.innerHTML = `<div class="rx-dim"></div><div class="rx-card">${confetti()}<h2>${e2(c.rank ? tx('newRank', tx('R')[rankOf(c.L)]) : tx('levelUp', c.L))}</h2>${banner(ST, p, true)}<div class="rx-act"><button class="btn w" data-rxx>OK</button></div></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in')); startFires(d);
  d.addEventListener('click', e => { if (e.target.closest('[data-rxx],.rx-dim')) closePop(d); });
}
const confetti = () => `<div class="rx-conf">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${(Math.random() * 200 - 100) | 0}px;--y:${-(60 + Math.random() * 160) | 0}px;--r:${(Math.random() * 720) | 0}deg;--d:${(Math.random() * .3).toFixed(2)}s;background:${['#ff3b30', '#ffd60a', '#30d158', '#64d2ff', '#bf5af2', '#fff'][i % 6]}"></i>`).join('')}</div>`;
const closePop = d => { d.classList.remove('in'); setTimeout(() => d.remove(), 350); };

/* ---------- notifications & gifts ---------- */
let LOCAL = [], NOTES = [], CLAIMS = {}, extraUntil = 0, basePlan = null, notesAt = 0;
const readKey = () => 'read.' + (ACC.uid || 'guest') + '.' + (RV.PID || 'x');
const seenKey = () => 'seen.' + (ACC.uid || 'guest') + '.' + (RV.PID || 'x');
const isRead = id => (LS.get(readKey(), [])).includes(id);
const markRead = ids => { const r = new Set(LS.get(readKey(), [])); ids.forEach(i => r.add(i)); LS.set(readKey(), [...r].slice(-300)); decorate(); };
function fits(n) {
  const now = Date.now(), tg = n.target || {};
  if (n.active === false) return false;
  if (n.start && now < n.start) return false;
  if (n.end && now > n.end) return false;
  const pl = tg.plan || 'all', trial = ACC.planSrc === 'trial';
  if (pl === 'trial' || pl === 'free') { if (!(trial || RV.PLV() === 0)) return false; }
  else if (pl === 'plus' || pl === 'max') { if (ACC.plan !== pl || trial) return false; }
  else if (pl === 'premium') { if (ACC.plan !== 'premium' || trial) return false; }
  if (tg.audience === 'kids' && !KIDS()) return false;
  if (tg.audience === 'adults' && KIDS()) return false;
  if (Array.isArray(tg.langs) && tg.langs.length && !tg.langs.includes(RV.LANG)) return false;
  return true;
}
async function loadNotes(force) {
  if (!FB.ready || !FB.db) return;
  if (!force && Date.now() - notesAt < 120000) return;
  notesAt = Date.now();
  const list = [];
  try { (await FB.db.collection('notices').where('active', '==', true).get()).forEach(d => list.push({ id: d.id, src: 'n', ...d.data() })); } catch (e) {}
  if (ACC.uid) {
    try { (await FB.db.collection(`users/${ACC.uid}/inbox`).get()).forEach(d => list.push({ id: d.id, src: 'i', ...d.data() })); } catch (e) {}
  }
  NOTES = list.concat(LOCAL).filter(n => n.kind).sort((a, b) => (b.created || 0) - (a.created || 0));
  decorate();
}
async function loadAccountExtras() {
  CLAIMS = {};
  if (!FB.ready || !ACC.uid) return;
  try { (await FB.db.collection(`users/${ACC.uid}/claims`).get()).forEach(d => { CLAIMS[d.id] = d.data(); }); } catch (e) {}
}
const premUntil = () => 0;

const giftTxt = g => [g && g.premiumDays > 0 ? tx('giftPrem', g.premiumDays) : '', g && g.xp > 0 ? tx('giftXp', g.xp) : ''].filter(Boolean).join(' · ');
const giftIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5V20h14v-7.5M12 8v12M12 8c-1.5-3.6-6-4.2-6-1.4C6 8 9 8 12 8zm0 0c1.5-3.6 6-4.2 6-1.4C18 8 15 8 12 8z"/></svg>';
const bellIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';

async function claim(n, btn) {
  if (!ACC.uid || !FB.ready) { say(tx('signClaim')); return; }
  if (CLAIMS[n.id]) return;
  const g = n.gift || {};
  if (btn) btn.disabled = true;
  try {
    await FB.db.doc(`users/${ACC.uid}/claims/${n.id}`).set({ at: firebase.firestore.FieldValue.serverTimestamp(), days: +g.premiumDays || 0, xp: +g.xp || 0, src: n.src });
    CLAIMS[n.id] = { at: Date.now(), days: +g.premiumDays || 0, xp: +g.xp || 0 };
    if (g.premiumDays > 0 && window.RVP) await RVP.refresh();
    if (g.xp > 0) addXP(+g.xp, 'gift');
    markRead([n.id]);
    burst(btn); say(tx('giftOk'));
    setTimeout(() => { try { renderChrome(); route(); } catch (e) {} }, 900);
    return true;
  } catch (e) { say(tx('err')); if (btn) btn.disabled = false; }
}
function burst(el) {
  if (!el) return;
  const r = el.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'rx-burst'; d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.top + r.height / 2) + 'px';
  d.innerHTML = confetti(); document.body.appendChild(d); setTimeout(() => d.remove(), 1600);
}
function openCta(n) {
  const u = (n.cta && n.cta.url) || '';
  if (/^#\//.test(u)) location.hash = u.slice(1); else if (/^https?:\/\//i.test(u)) window.open(u, '_blank', 'noopener');
}
const noteBody = n => `${n.image ? `<div class="rx-nimg" style="background-image:url('${e2(n.image)}')"></div>` : ''}
  <div class="rx-nt">${n.kind === 'gift' ? `<span class="rx-tag">${giftIco}${e2(tx('gift'))}</span>` : ''}<b>${e2(n.title)}</b>${n.body ? `<p>${e2(n.body)}</p>` : ''}${n.kind === 'gift' && giftTxt(n.gift) ? `<span class="rx-gv">${e2(giftTxt(n.gift))}</span>` : ''}</div>`;
const noteBtns = n => `${n.kind === 'gift' ? (CLAIMS[n.id] ? `<button class="btn g sm" disabled>${e2(tx('claimed'))}</button>` : `<button class="btn w sm rx-claim" data-rxclaim="${e2(n.id)}">${giftIco}${e2(ACC.uid && FB.ready ? tx('claim') : tx('signClaim'))}</button>`) : ''}${n.cta && n.cta.url ? `<button class="btn g sm" data-rxcta="${e2(n.id)}">${e2(n.cta.label || tx('open'))}</button>` : ''}`;
const visible = () => NOTES.filter(fits);
const unread = () => visible().filter(n => !isRead(n.id) && !(n.kind === 'gift' && CLAIMS[n.id])).length;

function notifSheet() {
  const L = visible();
  sheet(`<div class="rx-sheet"><div class="rx-sh"><h3>${bellIco}${e2(tx('notif'))}</h3>${L.length ? `<button class="btn g sm" data-rxreadall>${e2(tx('markRead'))}</button>` : ''}</div>
  ${L.length ? `<div class="rx-nlist">${L.map(n => `<div class="rx-note${isRead(n.id) ? '' : ' new'}${n.kind === 'gift' ? ' gift' : ''}" data-rxn="${e2(n.id)}">${noteBody(n)}<div class="rx-nb">${noteBtns(n)}<small>${e2(fmtD(n.created || Date.now()))}</small></div></div>`).join('')}</div>` : `<div class="rx-empty">${bellIco}<p>${e2(tx('none'))}</p></div>`}</div>`, box => {
    setTimeout(() => markRead(L.filter(n => n.kind !== 'gift').map(n => n.id)), 1200);
    box.addEventListener('click', ev => {
      const c = ev.target.closest('[data-rxclaim]'); if (c) { const n = NOTES.find(x => x.id === c.dataset.rxclaim); if (n) claim(n, c).then(ok => { if (ok) c.outerHTML = `<button class="btn g sm" disabled>${e2(tx('claimed'))}</button>`; }); return; }
      const a = ev.target.closest('[data-rxcta]'); if (a) { const n = NOTES.find(x => x.id === a.dataset.rxcta); if (n) { markRead([n.id]); history.back(); setTimeout(() => openCta(n), 80); } return; }
      if (ev.target.closest('[data-rxreadall]')) { markRead(L.map(n => n.id)); qa('.rx-note.new', box).forEach(x => x.classList.remove('new')); }
    });
  });
}

let popShown = false;
function maybePopup() {
  if (popShown || !RV.PID || P.open || q('#layer.open') || q('.rx-pop') || q('#gate.on')) return;
  const seen = new Set(LS.get(seenKey(), []));
  const n = visible().find(x => (x.kind === 'popup' || x.kind === 'gift') && !seen.has(x.id) && !CLAIMS[x.id]);
  if (!n) return;
  popShown = true; seen.add(n.id); LS.set(seenKey(), [...seen].slice(-300));
  const d = document.createElement('div'); d.className = 'rx-pop' + (n.kind === 'gift' ? ' gift' : '');
  d.innerHTML = `<div class="rx-dim"></div><div class="rx-card" role="dialog" aria-modal="true">${n.kind === 'gift' ? `<div class="rx-ribbon">${giftIco}</div>` : ''}${noteBody(n)}<div class="rx-act">${noteBtns(n)}<button class="btn g sm" data-rxx>${e2(tx('later'))}</button></div></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  d.addEventListener('click', ev => {
    if (ev.target.closest('[data-rxx],.rx-dim')) { closePop(d); return; }
    const c = ev.target.closest('[data-rxclaim]'); if (c) { claim(n, c).then(ok => { if (ok) setTimeout(() => closePop(d), 1100); }); return; }
    if (ev.target.closest('[data-rxcta]')) { markRead([n.id]); closePop(d); openCta(n); }
  });
}

/* ---------- UI hooks (bell, level card, rank rings) ---------- */
const setH = (el, h) => { if (el._h !== h) { el.innerHTML = h; el._h = h; } };
function decorate() {
  const p = curProfile();
  const ri = ST && p ? rankOf(levelOf(ST.xp).L) : -1, cls = ri >= 0 ? 'rx-ring rx-' + RANKS[ri].id : '';
  const n = unread();
  // bell on home header
  const hdr = q('#view .hdr');
  if (hdr && p) {
    let b = q('.rx-bell', hdr);
    if (!b) { b = document.createElement('button'); b.className = 'sq rx-bell'; b.setAttribute('aria-label', tx('notif')); const s = q('a.sq', hdr); hdr.insertBefore(b, s || null); }
    setH(b, bellIco + (n ? `<em>${n > 9 ? '9+' : n}</em>` : ''));
    const av = q('.av', hdr); if (av) { av.classList.remove('rx-ring', ...RANKS.map(r => 'rx-' + r.id)); if (cls) av.classList.add(...cls.split(' ')); }
  }
  // sidebar link
  const side = q('#side');
  if (side && p && !q('.rx-sidel', side)) {
    const a = document.createElement('button'); a.className = 'rx-sidel'; a.dataset.rxbell = '1';
    const ref = q('a[data-nav="settings"]', side); if (ref) ref.after(a); else side.appendChild(a);
  }
  const sl = q('.rx-sidel'); if (sl) setH(sl, `${bellIco}<span>${e2(tx('notif'))}</span>${n ? `<em>${n > 9 ? '9+' : n}</em>` : ''}`);
  // rank ring on the sidebar profile chip
  const chip = q('#side .pchip .pa'); if (chip) { chip.classList.remove('rx-ring', ...RANKS.map(r => 'rx-' + r.id)); if (cls) chip.classList.add(...cls.split(' ')); }
  // settings: level card + premium end date
  const acct = q('#view a.acct');
  if (acct && p && ST) {
    let c = q('.rx-setc');
    const html = banner(ST, p, false);
    if (!c) { c = document.createElement('button'); c.className = 'rx-setc'; c.dataset.rxlevel = '1'; (q('.rx-pchip') || acct).after(c); }
    if (c._h !== html) { setH(c, html); startFires(c); }
    const pa = q('.pa', acct); if (pa) { pa.classList.remove('rx-ring', ...RANKS.map(r => 'rx-' + r.id)); if (cls) pa.classList.add(...cls.split(' ')); }
    const pu = premUntil(); let pc = q('.rx-pchip');
    if (pu && !pc) { pc = document.createElement('div'); pc.className = 'rx-pchip'; acct.after(pc); }
    if (pc) { if (pu) setH(pc, `<svg viewBox="0 0 24 24"><path d="M3.5 8.2 7.8 12 12 5l4.2 7 4.3-3.8L19 18.5H5z" fill="currentColor"/></svg>${e2(tx('premUntil', fmtD(pu)))}`); else pc.remove(); }
    let nr = q('.rx-setn');
    if (!nr) { nr = document.createElement('button'); nr.className = 'rx-setn gl'; nr.dataset.rxbell = '1'; c.after(nr); }
    setH(nr, `<span class="rx-si">${bellIco}</span><span class="rx-st"><b>${e2(tx('notif'))}</b></span>${n ? `<em>${n}</em>` : ''}`);
  }
  // profile picker: ring for each profile we have stats for
  qa('#gate .pf[data-pf]').forEach(el => {
    const s = statsOf(ACC.uid, el.dataset.pf), r = RANKS[rankOf(levelOf(s.xp).L)], av = q('.pa', el);
    if (av && s.xp > 0 && !av.classList.contains('rx-' + r.id)) { av.classList.remove(...RANKS.map(x => 'rx-' + x.id)); av.classList.add('rx-ring', 'rx-' + r.id); av.dataset.lv = levelOf(s.xp).L; }
  });
}
document.addEventListener('click', ev => {
  if (ev.target.closest('.rx-bell,[data-rxbell]')) { ev.preventDefault(); ev.stopPropagation(); notifSheet(); return; }
  if (ev.target.closest('[data-rxlevel]')) { ev.preventDefault(); ev.stopPropagation(); levelSheet(); }
}, true);
let decoT = 0;
new MutationObserver(() => { clearTimeout(decoT); decoT = setTimeout(decorate, 60); }).observe(document.body, { childList: true, subtree: true });

/* ---------- Google sign-in (web: popup, Android: native plugin) ---------- */
const GLOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.54c2.08-1.92 3.25-4.74 3.25-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.54-2.75c-.98.66-2.24 1.05-3.74 1.05-2.87 0-5.3-1.94-6.17-4.55H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.83 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.65 2.84C6.7 7.31 9.13 5.38 12 5.38z"/></svg>';
const CAP = window.Capacitor, NATIVE = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
const ELECTRON = /electron/i.test(navigator.userAgent) || location.protocol === 'app:';
const gPlugin = () => NATIVE ? ((CAP.Plugins && CAP.Plugins.FirebaseAuthentication) || null) : null;
const googleOK = () => FB.ready && !ELECTRON && (!NATIVE || !!gPlugin());
async function googleSignIn(btn) {
  const err = q('#aerr');
  if (!googleOK()) { if (err) err.textContent = tx('gOff'); return; }
  btn.disabled = true; if (err) err.textContent = '';
  try {
    if (NATIVE) {
      const r = await gPlugin().signInWithGoogle();
      const tok = r && r.credential && r.credential.idToken;
      if (!tok) throw new Error('no token');
      await FB.auth.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(tok));
    } else {
      const pr = new firebase.auth.GoogleAuthProvider(); pr.setCustomParameters({ prompt: 'select_account' });
      try { await FB.auth.signInWithPopup(pr); }
      catch (e) { if (/popup-blocked|operation-not-supported/.test(e.code || '')) await FB.auth.signInWithRedirect(pr); else throw e; }
    }
  } catch (e) {
    if (!/popup-closed|cancelled-popup|canceled|cancelled/i.test((e.code || '') + (e.message || '')) && err) err.textContent = tx('gErr');
  }
  btn.disabled = false;
}
function addGoogleBtn() {
  const f = q('#authf'); if (!f || q('.rx-google', f) || !FB.ready || ELECTRON || (NATIVE && !gPlugin())) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn rx-google'; b.innerHTML = GLOGO + `<span>${e2(tx('google'))}</span>`;
  const or = q('.gor', f); if (or) or.after(b); else f.appendChild(b);
  b.onclick = () => googleSignIn(b);
}

/* ---------- banned / frozen accounts ---------- */
const blockedNow = d => d && (d.status === 'banned' || (d.status === 'frozen' && (!d.statusUntil || d.statusUntil > Date.now())));
let blockChecked = null;
async function checkBlock() {
  if (!ACC.uid || !FB.ready || blockChecked === ACC.uid) return;
  blockChecked = ACC.uid;
  let d = null; try { const u = await FB.db.doc('users/' + ACC.uid).get(); if (u.exists) d = u.data(); } catch (e) {}
  if (!blockedNow(d)) return;
  const ban = d.status === 'banned';
  const o = document.createElement('div'); o.className = 'rx-block';
  o.innerHTML = `<div class="rx-bcard"><div class="rx-bico ${ban ? 'ban' : 'frz'}">${ban
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/></svg>'}</div>
    <h2>${e2(tx(ban ? 'banT' : 'frzT'))}</h2>${!ban && d.statusUntil ? `<p class="rx-bu">${e2(tx('until', fmtD(d.statusUntil)))}</p>` : ''}
    ${d.statusReason ? `<p>${e2(tx('reason', d.statusReason))}</p>` : ''}<p class="rx-bm">${e2(tx('contact'))}</p>
    <button class="btn w" data-rxout>${e2(tx('out'))}</button></div>`;
  document.body.appendChild(o);
  try { RV.P.open && RV.V && RV.V.pause(); } catch (e) {}
  q('[data-rxout]', o).onclick = async () => { try { await FB.auth.signOut(); } catch (e) {} o.remove(); blockChecked = null; };
  const watch = setInterval(() => { if (!ACC.uid) { clearInterval(watch); o.remove(); blockChecked = null; } }, 800);
}

/* ---------- follow the app's state (profile / account changes) ---------- */
let lastPID = null, extrasFor = null;
async function onProfile() {
  loadStats(); popShown = false;
  if (ACC.uid && FB.ready && extrasFor !== ACC.uid) {
    extrasFor = ACC.uid; const was = ACC.plan;
    await loadAccountExtras();
    if (ACC.plan !== was) { try { renderChrome(); route(); } catch (e) {} }
  }
  pullStats(); await loadNotes(true); decorate(); setTimeout(maybePopup, 1400);
}
setInterval(() => {
  addGoogleBtn(); checkBlock();
  if (!ACC.uid && extrasFor) { extrasFor = null; NOTES = []; CLAIMS = {}; extraUntil = 0; basePlan = null; }
  if (RV.PID !== lastPID) { if (lastPID) pushStats(); lastPID = RV.PID; if (RV.PID && curProfile()) onProfile(); else ST = null; }
}, 600);
setInterval(() => { loadNotes(false).then(maybePopup); }, 600000);
window.RIVORA_EXT = { addLocal: n => { LOCAL.push(Object.assign({ src: 'l', target: {} }, n)); NOTES = [n].concat(NOTES); decorate(); setTimeout(() => { popShown = false; maybePopup(); }, 800); }, levelOf, rankOf, RANKS, addXP: n => addXP(n, 'gift'), stats: () => ST, notes: () => NOTES, reload: () => loadNotes(true), _decorate: decorate, _setNotes: l => { NOTES = l; decorate(); }, _popup: () => { popShown = false; maybePopup(); } };
})();
