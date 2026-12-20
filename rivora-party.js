/* RIVORA+ — Watch Party (synced playback, chat, reactions) + Movie Match */
(() => {
'use strict';
const RV = window.RV; if (!RV) return;
const { ACC, FB, P } = RV;
const TX = {
  dar: { party: 'Watch Party', hub: 'تفرج مع صحابك ف نفس الوقت، كيفما كنتو بعاد', create: 'صاوب Party', withMatch: 'صاوب Party بـ Movie Match', matchSub: 'كل واحد كيختار الأفلام اللي عجباتو، والتطبيق كيلقى الفيلم اللي متافقين عليه', join: 'دخل لـ Party', codePh: 'كود الـ Party', joinBtn: 'دخول', code: 'الكود', invite: 'عيّط لصحابك: يدخلو هاد الكود ف RIVORA+', share: 'بارطاجي الكود', members: 'اللي كاينين', host: 'المضيف', chat: 'الدردشة', msgPh: 'كتب شي حاجة…', send: 'صيفط', leave: 'خرج', end: 'سالي الـ Party', ended: 'سالات الـ Party', notFound: 'ماكايناش هاد الـ Party', full: 'الـ Party عامرة', needPrem: 'Watch Party كاين ف Premium و Max+', limitUsed: 'كملتي 5 ديال الـ Parties ديال Premium. طلّع لـ Max+ باش يولي بلا حدود', startHere: 'بدا Watch Party بهاد الفيلم', waitHost: 'كنتسناو المضيف يختار الفيلم…', hostCtl: 'المضيف هو اللي كيتحكم ف التشغيل', joined: '{0} دخل', left: '{0} خرج', swipe: 'Movie Match', like: 'عجبني', nope: 'لا', match: 'Match!', matchTxt: 'كلكم بغيتو هاد الفيلم', pick: 'ختار هاد الفيلم', deckDone: 'كملتي الأفلام، تسنى الآخرين', matches: 'الأفلام اللي متافقين عليها', pickSrc: 'دابا ختار المصدر وغادي يبدا عند الكل', playing: 'كيتعرض دابا', people: '{0}/{1} أشخاص', copy: 'تنسخ', start: 'بدا', moods: 'شنو بغيتو تتفرجو؟' },
  ar: { party: 'Watch Party', hub: 'شاهد مع أصدقائك في الوقت نفسه مهما كانت المسافة', create: 'أنشئ Party', withMatch: 'أنشئ Party مع Movie Match', matchSub: 'كل شخص يختار الأفلام التي أعجبته، والتطبيق يجد الفيلم المتفق عليه', join: 'انضم إلى Party', codePh: 'رمز الـ Party', joinBtn: 'انضمام', code: 'الرمز', invite: 'ادعُ أصدقاءك: يُدخلون هذا الرمز في RIVORA+', share: 'مشاركة الرمز', members: 'الحاضرون', host: 'المضيف', chat: 'الدردشة', msgPh: 'اكتب شيئاً…', send: 'إرسال', leave: 'مغادرة', end: 'إنهاء الـ Party', ended: 'انتهت الـ Party', notFound: 'هذه الـ Party غير موجودة', full: 'الـ Party ممتلئة', needPrem: 'Watch Party متوفرة في Premium و Max+', limitUsed: 'استعملت 5 Parties الخاصة بـ Premium. انتقل إلى Max+ لتصبح بلا حدود', startHere: 'ابدأ Watch Party بهذا الفيلم', waitHost: 'في انتظار أن يختار المضيف الفيلم…', hostCtl: 'المضيف هو من يتحكم في التشغيل', joined: 'انضم {0}', left: 'غادر {0}', swipe: 'Movie Match', like: 'أعجبني', nope: 'لا', match: 'Match!', matchTxt: 'كلكم تريدون هذا الفيلم', pick: 'اختر هذا الفيلم', deckDone: 'أنهيت الأفلام، انتظر الآخرين', matches: 'الأفلام المتفق عليها', pickSrc: 'اختر المصدر الآن وسيبدأ عند الجميع', playing: 'يُعرض الآن', people: '{0}/{1} أشخاص', copy: 'تم النسخ', start: 'ابدأ', moods: 'ماذا تريدون أن تشاهدوا؟' },
  fr: { party: 'Watch Party', hub: 'Regardez ensemble, en même temps, même à distance', create: 'Créer une Party', withMatch: 'Créer une Party avec Movie Match', matchSub: "Chacun choisit les films qu'il aime, l'app trouve celui sur lequel vous êtes d'accord", join: 'Rejoindre une Party', codePh: 'Code de la Party', joinBtn: 'Rejoindre', code: 'Code', invite: 'Invitez vos amis : ils entrent ce code dans RIVORA+', share: 'Partager le code', members: 'Présents', host: 'Hôte', chat: 'Discussion', msgPh: 'Écrivez…', send: 'Envoyer', leave: 'Quitter', end: 'Terminer la Party', ended: 'La Party est terminée', notFound: 'Party introuvable', full: 'La Party est complète', needPrem: 'Watch Party est inclus dans Premium et Max+', limitUsed: 'Vous avez utilisé les 5 Parties de Premium. Passez à Max+ pour l’illimité', startHere: 'Lancer une Watch Party avec ce film', waitHost: "On attend que l'hôte choisisse le film…", hostCtl: "C'est l'hôte qui contrôle la lecture", joined: '{0} a rejoint', left: '{0} est parti', swipe: 'Movie Match', like: "J'aime", nope: 'Non', match: 'Match !', matchTxt: 'Vous voulez tous ce film', pick: 'Choisir ce film', deckDone: 'Fini ! Attendez les autres', matches: 'Films en commun', pickSrc: 'Choisissez la source, la lecture démarre chez tout le monde', playing: 'En cours', people: '{0}/{1} personnes', copy: 'Copié', start: 'Démarrer', moods: 'Vous voulez regarder quoi ?' },
  en: { party: 'Watch Party', hub: 'Watch together, in sync, wherever you are', create: 'Start a Party', withMatch: 'Start a Party with Movie Match', matchSub: 'Everyone swipes the films they like, the app finds the one you all agree on', join: 'Join a Party', codePh: 'Party code', joinBtn: 'Join', code: 'Code', invite: 'Invite friends: they enter this code in RIVORA+', share: 'Share code', members: 'Here now', host: 'Host', chat: 'Chat', msgPh: 'Say something…', send: 'Send', leave: 'Leave', end: 'End Party', ended: 'The Party has ended', notFound: 'Party not found', full: 'The Party is full', needPrem: 'Watch Party comes with Premium and Max+', limitUsed: 'You used the 5 Premium Parties. Upgrade to Max+ for unlimited', startHere: 'Start a Watch Party with this film', waitHost: 'Waiting for the host to pick the film…', hostCtl: 'The host controls playback', joined: '{0} joined', left: '{0} left', swipe: 'Movie Match', like: 'Like', nope: 'Nope', match: "It's a Match!", matchTxt: 'You all want this one', pick: 'Pick this film', deckDone: 'Done! Waiting for the others', matches: 'Films you agree on', pickSrc: 'Pick the source now and it starts for everyone', playing: 'Now playing', people: '{0}/{1} people', copy: 'Copied', start: 'Start', moods: 'What are you in the mood for?' },
  es: { party: 'Watch Party', hub: 'Mirad juntos, sincronizados, estéis donde estéis', create: 'Crear Party', withMatch: 'Crear Party con Movie Match', matchSub: 'Cada uno elige las películas que le gustan y la app encuentra la que coincide', join: 'Unirse a una Party', codePh: 'Código de la Party', joinBtn: 'Unirse', code: 'Código', invite: 'Invita a tus amigos: escriben este código en RIVORA+', share: 'Compartir código', members: 'Presentes', host: 'Anfitrión', chat: 'Chat', msgPh: 'Escribe algo…', send: 'Enviar', leave: 'Salir', end: 'Terminar Party', ended: 'La Party ha terminado', notFound: 'Party no encontrada', full: 'La Party está llena', needPrem: 'Watch Party viene con Premium y Max+', limitUsed: 'Usaste las 5 Parties de Premium. Pasa a Max+ para ilimitado', startHere: 'Empezar una Watch Party con esta película', waitHost: 'Esperando a que el anfitrión elija…', hostCtl: 'El anfitrión controla la reproducción', joined: '{0} se unió', left: '{0} salió', swipe: 'Movie Match', like: 'Me gusta', nope: 'No', match: '¡Match!', matchTxt: 'Todos queréis esta', pick: 'Elegir esta película', deckDone: '¡Listo! Esperando a los demás', matches: 'Películas en común', pickSrc: 'Elige la fuente y empieza para todos', playing: 'Reproduciendo', people: '{0}/{1} personas', copy: 'Copiado', start: 'Empezar', moods: '¿Qué os apetece ver?' },
  tr: { party: 'Watch Party', hub: 'Nerede olursanız olun, birlikte ve senkron izleyin', create: 'Party başlat', withMatch: 'Movie Match ile Party başlat', matchSub: 'Herkes sevdiği filmleri seçer, uygulama ortak filmi bulur', join: 'Party’ye katıl', codePh: 'Party kodu', joinBtn: 'Katıl', code: 'Kod', invite: 'Arkadaşlarını davet et: bu kodu RIVORA+’ta girsinler', share: 'Kodu paylaş', members: 'Buradakiler', host: 'Ev sahibi', chat: 'Sohbet', msgPh: 'Bir şey yaz…', send: 'Gönder', leave: 'Ayrıl', end: 'Party’yi bitir', ended: 'Party bitti', notFound: 'Party bulunamadı', full: 'Party dolu', needPrem: 'Watch Party, Premium ve Max+ ile gelir', limitUsed: 'Premium’un 5 Party hakkını kullandın. Sınırsız için Max+’a geç', startHere: 'Bu filmle Watch Party başlat', waitHost: 'Ev sahibinin film seçmesi bekleniyor…', hostCtl: 'Oynatmayı ev sahibi kontrol eder', joined: '{0} katıldı', left: '{0} ayrıldı', swipe: 'Movie Match', like: 'Beğen', nope: 'Hayır', match: 'Eşleşme!', matchTxt: 'Hepiniz bunu istiyorsunuz', pick: 'Bu filmi seç', deckDone: 'Bitti! Diğerleri bekleniyor', matches: 'Ortak filmler', pickSrc: 'Kaynağı seç, herkeste başlasın', playing: 'Oynatılıyor', people: '{0}/{1} kişi', copy: 'Kopyalandı', start: 'Başlat', moods: 'Ne izlemek istersiniz?' },
  de: { party: 'Watch Party', hub: 'Gemeinsam schauen, synchron, egal wo ihr seid', create: 'Party starten', withMatch: 'Party mit Movie Match starten', matchSub: 'Jeder wischt die Filme, die er mag, die App findet euren gemeinsamen Film', join: 'Party beitreten', codePh: 'Party-Code', joinBtn: 'Beitreten', code: 'Code', invite: 'Lade Freunde ein: Sie geben diesen Code in RIVORA+ ein', share: 'Code teilen', members: 'Dabei', host: 'Gastgeber', chat: 'Chat', msgPh: 'Schreib etwas…', send: 'Senden', leave: 'Verlassen', end: 'Party beenden', ended: 'Die Party ist vorbei', notFound: 'Party nicht gefunden', full: 'Die Party ist voll', needPrem: 'Watch Party gibt es mit Premium und Max+', limitUsed: 'Du hast die 5 Premium-Partys genutzt. Mit Max+ unbegrenzt', startHere: 'Watch Party mit diesem Film starten', waitHost: 'Warten, bis der Gastgeber den Film wählt…', hostCtl: 'Der Gastgeber steuert die Wiedergabe', joined: '{0} ist dabei', left: '{0} ist gegangen', swipe: 'Movie Match', like: 'Mag ich', nope: 'Nein', match: 'Match!', matchTxt: 'Ihr wollt alle diesen Film', pick: 'Diesen Film wählen', deckDone: 'Fertig! Warten auf die anderen', matches: 'Gemeinsame Filme', pickSrc: 'Wähle die Quelle, dann startet es bei allen', playing: 'Läuft gerade', people: '{0}/{1} Personen', copy: 'Kopiert', start: 'Start', moods: 'Worauf habt ihr Lust?' }
};
const tx = (k, ...a) => { let s = (TX[RV.LANG] || TX.en)[k] ?? TX.en[k] ?? k; a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };
const e2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const ts = () => firebase.firestore.FieldValue.serverTimestamp();
const tms = v => v && v.toMillis ? v.toMillis() : +v || 0;
const me = () => (FB.auth && FB.auth.currentUser && FB.auth.currentUser.uid) || ACC.uid;
const myName = () => (RV.curProfile() || {}).name || 'Guest';
const myColor = () => (RV.curProfile() || {}).color || '#ff3b30';
const IC = {
  party: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M13.5 18.5a4.5 4.5 0 0 1 8 0"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.5-9.4C1 7.8 3.5 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4 20.5 4 23 7.8 21.5 11.6 19.5 16.4 12 21 12 21z"/></svg>',
  fire: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1 3.5-2 5-2 8a2.5 2.5 0 0 0 5 0c0-1.2-.4-2-.4-2C17.5 10 19 12.6 19 15a7 7 0 0 1-14 0c0-4.5 4-6.8 7-13z"/></svg>',
  laugh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 13.5a4.5 4.5 0 0 0 8 0zM8.5 9.5h.01M15.5 9.5h.01"/></svg>',
  wow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="15.5" r="2"/><path d="M8.5 9.5h.01M15.5 9.5h.01"/></svg>',
  clap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11 4.5 8.5a1.5 1.5 0 0 1 2-2L11 11M9 8 7.5 6.5a1.5 1.5 0 0 1 2-2L14 9M12 6.5l-.5-.5a1.5 1.5 0 0 1 2-2l5 5c2.5 2.5 2.5 6.5 0 9s-6.5 2.5-9 0L5 13.5a1.5 1.5 0 0 1 2-2L9 13.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const REACT = ['heart', 'fire', 'laugh', 'wow', 'clap'];
const genCode = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join('');
const say = m => { if (P.open && !P.mini) RV.ptoast(m); else RV.toast(m); };

/* ---------- state ---------- */
const PT = { code: null, host: false, doc: null, unsub: [], members: {}, offset: 0, applying: false, lastPush: 0, pending: false, deck: [], swipes: {}, myLikes: new Set(), idx: 0, chatOpen: false, lastMsg: 0 };
const pRef = c => FB.db.doc('parties/' + (c || PT.code));

function canHost() {
  const r = window.RVP ? RVP.partyRules() : { can: false };
  if (!r.can) { say(RV.LANG==='en'?'Hosting is unavailable for this account':'إنشاء الغرف غير متاح لهاد الحساب'); if (window.RVP) RVP.plansSheet(); return false; }
  if (r.used >= r.parties) { say(RV.LANG==='en'?'Room limit reached':'وصلتي للحد ديال الغرف'); if (window.RVP) RVP.plansSheet(); return false; }
  return true;
}
const loc=(ar,en)=>['dar','ar'].includes(RV.LANG)?ar:en;
function roomError(e){
  const reason=String(e?.code||'').split('/').pop();
  say(reason==='permission-denied'?loc('Firebase رفض الصلاحيات ديال الغرفة.','Room permission denied.'):
    reason==='unavailable'?loc('الاتصال بالغرفة تقطع. عاود المحاولة.','Room offline. Retry.'):
    loc('تعذر الاتصال بالغرفة. عاود المحاولة.','Could not connect. Please retry.'));
}
function accountReady(){
  if(FB.ready&&ACC.uid&&me())return true;
  say(loc('دخل لحسابك باش تستعمل Watch Party.','Sign in to use Watch Party.'));return false;
}
function catalog(m){
  return m && ['movie','tv'].includes(m.t) && Number.isSafeInteger(m.id) && m.id>0 &&
    (m.t==='movie'||(Number.isSafeInteger(m.s)&&m.s>=0&&Number.isSafeInteger(m.e)&&m.e>0));
}
function identity(m){
  return catalog(m)?RV.pkey(m):(m?.t==='movie'&&m.id===0?'manual':'');
}
// Each member resolves a source locally. Never persist a stream URL, magnet, header or local token.
function mediaFor(m){
  if(!identity(m))return null;
  const meta={t:m.t,id:m.id,s:m.s||0,e:m.e||0,title:catalog(m)?String(m.title||'').slice(0,160):'Video',
    poster:catalog(m)&&/^\/[a-z0-9_-]+\.(jpg|png|webp)$/i.test(m.poster)?m.poster:null};
  return {version:2,meta,s:{}};
}
function matchesRoom(){
  const key=identity(PT.doc?.media?.meta);
  return !!key&&P.open&&P.s&&!P.el.classList.contains('yt')&&key===identity(P.meta);
}
function unsupported(){
  say(loc('اختار فيلم أو حلقة من الكتالوج باش تزامن المشاهدة.','Choose a movie or episode from the catalog.'));
  return false;
}
function dismissLobby(){
  if(q('#layer.open #rpp-lobby'))history.back();
}
// Source credentials stay in memory on the device that selected them.
let queued=null, picking=null, launching=false, aligning=false;
const staged=()=>queued&&queued.code===PT.code&&queued.round===PT.doc?.round&&identity(queued.meta)===identity(PT.doc?.media?.meta);
function allowed(d,t){
  const gate=RV.gateOf(d,t), m=RV.norm(d,t);
  if(!gate&&RV.okItem(m))return true;
  say(gate==='kids'?RV.t('kidsBlocked'):gate?RV.t('notForProfile'):loc('العنوان مخفي فهاد البروفايل','Hidden on this profile'));
  return false;
}
function searchBox(){
  const form=document.createElement('form');
  form.className='rpp-find';
  form.innerHTML='<div><input maxlength="90" type="search" required><button class="btn w sm">'+e2(RV.t('search'))+'</button></div><section aria-live="polite"></section>';
  const input=q('input',form), results=q('section',form);
  input.placeholder=loc('قلب على فيلم فالغرفة…','Search for a movie…');
  input.setAttribute('aria-label',input.placeholder);
  let seq=0;
  form.onsubmit=async ev=>{
    ev.preventDefault();
    const query=input.value.trim(),id=++seq;
    if(!query||!PT.host||!waiting())return;
    results.textContent=RV.t('searching');
    try{
      const response=await RV.api('/search/movie',{query,include_adult:'false'});
      if(!form.isConnected||seq!==id)return;
      results.replaceChildren();
      for(const item of response.results.filter(x=>!x.adult).map(x=>RV.norm(x,'movie')).filter(RV.okItem).slice(0,8)){
        const btn=document.createElement('button');
        btn.type='button';btn.className='rpp-result';
        if(item.poster){const img=new Image();img.alt='';img.src=RV.imx(item.poster,'w154');btn.append(img)}
        btn.append(document.createTextNode(item.title+'  '+String(item.date||'').slice(0,4)));
        btn.onclick=async()=>{
          const code=PT.code,key=PT.doc?.round;
          if(!PT.host||!waiting()||form.busy||PT.starting)return;
          form.busy=btn.disabled=true;
          try{
            const detail=await RV.details('movie',item.id);
            if(!allowed(detail,'movie'))return;
            const meta=await RV.buildMeta('movie',item.id,0,0);
            if(!meta.imdb)return say(RV.t('noImdb'));
            if(!form.isConnected||!waiting()||key!==PT.doc.round||code!==PT.code||!PT.host)return;
            await pRef().update({media:mediaFor(meta),round:round(),state:{p:false,t:0,at:ts()},waiting:true});
            results.replaceChildren();input.value='';
          }catch(err){roomError(err)}finally{form.busy=btn.disabled=false}
        };
        results.append(btn);
      }
      if(!results.children.length)results.textContent=loc('ما لقينا حتى فيلم','No movies found');
    }catch{if(seq===id)results.textContent=RV.t('errInfo')}
  };
  return form;
}
function launch(){
  if(!staged()||waiting()||launching)return;
  const {s,a,meta}=queued;
  queued=null;launching=true;
  try{RV.startPlayback(s,a,meta).catch(roomError)}finally{launching=false}
}
async function chooseSource(){
  const keyRound=PT.doc?.round,room=PT.code,meta=PT.doc?.media?.meta,key=identity(meta);
  if(!room||!key)return unsupported();
  if(matchesRoom()){dismissLobby();applyState(PT.doc.state);return}
  if(!catalog(meta)){
    dismissLobby();location.hash='#/settings/link';return;
  }
  if(PT.choosing)return;
  PT.choosing=true;
  try{
    const d=await RV.details(meta.t,meta.id);
    if(!allowed(d,meta.t))return;
    const local=await RV.buildMeta(meta.t,meta.id,meta.s,meta.e);
    if(!local.imdb){say(RV.t('noImdb'));return}
    if(room!==PT.code||identity(PT.doc?.media?.meta)!==key||!q('#layer.open #rpp-lobby'))return;
    const show=()=>{if(PT.code===room&&identity(PT.doc?.media?.meta)===key&&keyRound===PT.doc?.round){picking={local,room,keyRound};RV.openSources(local)}};
    addEventListener('popstate',show,{once:true});
    history.back();
  }catch{say(RV.t('errInfo'))}finally{PT.choosing=false}
}
let entering=false;
async function enter(fn){
  if(!accountReady()||entering)return;
  if(PT.code){lobby();return}
  entering=true;
  try{await fn()}catch(e){detach(true);roomError(e)}finally{entering=false}
}
function createParty(opt={}){return enter(()=>createRoom(opt))}
async function createRoom(opt) {
  if(opt.s&&(!identity(opt.meta)||opt.s.ytId))return unsupported();
  if(!canHost())return;
  const r=RVP.partyRules(), code=genCode();
  const room=pRef(code),account=FB.db.doc('users/'+ACC.uid);
  const doc={waiting:true,listed:false,round:round(),host:me(),hostName:myName(),created:ts(),active:true,max:r.people,media:null,state:{p:false,t:0,at:ts()}};
  if(opt.s&&opt.meta){
    doc.media=mediaFor(opt.meta);
    doc.state={p:false,t:opt.t||0,at:ts()};
  }
  if(opt.match)doc.deck=await buildDeck(opt.mood);
  const count=await FB.db.runTransaction(async tx=>{
    const existing=await tx.get(room),user=await tx.get(account);
    if(existing.exists)throw Error('Code taken');
    const used=Number(user.data()?.partiesUsed||0);
    if(used>=r.parties)return null;
    tx.set(room,doc);
    tx.set(account,{partiesUsed:used+1},{merge:true});
    tx.set(room.collection('m').doc(me()),{n:myName(),c:myColor(),host:true,at:ts()});
    return used+1;
  });
  if(count===null){say(RV.LANG==='en'?'Room limit reached':'وصلتي للحد ديال الغرف');return}
  ACC.partiesUsed=count;
  if(opt.s)RV.V?.pause();
  await attach(code,true,true);
  lobby();
}
async function buildDeck(mood) {
  const g = mood && window.RVD ? RVD.moodParams(mood) : {};
  const pages = await Promise.all([1, 2].map(p => RV.api('/discover/movie', Object.assign({ sort_by: 'popularity.desc', 'vote_count.gte': 300, page: p, include_adult: 'false' }, g)).catch(() => ({ results: [] }))));
  return pages.flatMap(x => x.results).filter(x => x.poster_path).slice(0, 24).map(x => ({ id: x.id, t: 'movie', title: x.title, poster: x.poster_path, y: (x.release_date || '').slice(0, 4), v: Math.round((x.vote_average || 0) * 10) / 10 }));
}
function joinParty(code){return enter(()=>joinRoom(code))}
async function joinRoom(code,publicOnly=false) {
  const upper=String(code||'').trim().toUpperCase();
  code=upper.match(/(?:^|[^A-Z0-9])([A-Z2-9]{6})$/)?.[1]||upper.replace(/[\s-]+/g,'');
  if(!/^[A-Z2-9]{6}$/.test(code)){say(tx('notFound'));return}
  const d=await pRef(code).get({source:'server'});
  if (!d.exists || d.data().active === false) { say(tx('notFound')); return; }
  const data = d.data();
  if(publicOnly&&(!data.listed||RV.KIDS()))return say(tx("notFound"));
  if (data.host !== me()) {
    let n = 0; try { (await pRef(code).collection('m').get()).forEach(x => { const m = x.data(), t0 = tms(m.seen || m.at); if (x.id !== me() && t0 > Date.now() + PT.offset - 90000) n++; }); } catch (e) {roomError(e);return}
    if (n >= (data.max || 2)) { say(tx('full')); return; }
  }
  await attach(code, data.host === me());
  lobby();
}
async function attach(code, host, present=false) {
  detach(true);
  PT.code = code; PT.host = host; PT.account=ACC.uid; PT.identity=me(); PT.offset=0; wireVideo();
  // presence + clock offset
  const mref = pRef().collection('m').doc(me());
  const mark=Date.now();
  if(!present)await mref.set({ n: myName(), c: myColor(), host, ready:'', at: ts() });
  try { const md = await mref.get(); const at = tms(md.data().at); if (at) PT.offset = at - (mark+Date.now())/2; } catch (e) {}
  if(PT.code!==code)return;
  RV.store.set('party.'+ACC.uid,code);
  PT.unsub.push(pRef().onSnapshot(s=>{if(PT.code===code&&!(s.metadata?.fromCache&&!s.exists))onParty(s)},e=>{if(PT.code===code){dismissLobby();detach(true);roomError(e)}}));
  PT.unsub.push(pRef().collection('m').onSnapshot(s => {
    if(PT.code!==code)return;
    const old = PT.members; PT.members = {};
    s.forEach(d => { const m = d.data(), t0 = tms(m.seen || m.at); if (!t0 || t0 > now() - 90000 || d.id === me()) PT.members[d.id] = m; });
    Object.keys(PT.members).forEach(k => { if (!old[k] && Object.keys(old).length && k !== me()) say(tx('joined', PT.members[k].n)); });
    Object.keys(old).forEach(k => { if (!PT.members[k] && k !== me()) say(tx('left', old[k].n)); });
    renderLobby(); renderBar(); computeMatches();
  },roomError));
  PT.unsub.push(pRef().collection('c').orderBy('at', 'desc').limit(40).onSnapshot(s => {if(PT.code===code)onChat(s)},roomError));
  PT.unsub.push(pRef().collection('sw').onSnapshot(s => { PT.swipes = {}; s.forEach(d => { PT.swipes[d.id] = d.data().likes || []; }); computeMatches(); }));
  PT.heart = setInterval(() => { if (PT.host){pushState(true);announce()}renderLobby(); mref.set({ seen: ts() }, { merge: true }).catch(() => {}); }, 15000);
  document.body.classList.add('in-party');
  if(q('.rpp-hub'))pParty();
}
function detach(silent) {
  queued=picking=null;aligning=false;
  PT.unsub.forEach(u => { try { u(); } catch (e) {} }); PT.unsub = [];
  clearTimeout(startTimer);clearInterval(clockTimer);
  PT.prompted=PT.nativeReady=null;PT.kick=false;PT.starting=false;
  clearInterval(PT.heart);clearTimeout(PT.snapT);clearTimeout(PT.applyTimer);PT.applying=false;PT.lastMsg=0;lastMatchCount=0;
  if (PT.code && !silent) { try { pRef().collection('m').doc(me()).delete().catch(()=>{}); } catch (e) {} }
  Object.assign(PT, { code: null, host: false, doc: null, members: {}, deck: [], swipes: {}, myLikes: new Set(), idx: 0, chatOpen: false });
  if(PT.account)RV.store.set('party.'+PT.account,null);PT.account=null;PT.identity=null;
  document.body.classList.remove('in-party'); if(q('.rpp-hub'))pParty();
  const b = q('#rpp-bar'); if (b) b.remove(); const c = q('#rpp-chat'); if (c) c.remove();
}
async function leave() {
  if (!PT.code) return;
  if(PT.host){try{await pRef().update({active:false,listed:false});directory().doc(me()).delete().catch(()=>{})}catch(e){roomError(e);return}}
  if(PT.code){dismissLobby();detach(false)}
}

/* ---------- sync ---------- */
const now=()=>Date.now()+PT.offset;
// Public discovery uses a reserved, non-joinable directory. Only the host's
// own presence record is writable. Verify ownership and visibility on read.
const directory=()=>pRef('_directory_v1').collection('m');
const activeMember=m=>!tms(m.seen||m.at)||tms(m.seen||m.at)>now()-75000;
const members=()=>Object.entries(PT.members).filter(([,m])=>activeMember(m));
const waiting=()=>!!PT.doc?.waiting;
const startTime=st=>st?.delay?(tms(st.at)?tms(st.at)+st.delay:Infinity):0;
const countdown=()=>startTime(PT.doc?.state)>now();
const locked=()=>waiting()||countdown();
const buffered=()=>staged()||matchesRoom()&&(P.s?.decoding?PT.nativeReady===P.s:RV.V?.readyState>=2);
const readyMember=m=>!!PT.doc?.round&&m?.ready===PT.doc.round;
const everyone=()=>buffered()&&members().length>0&&members().every(([,m])=>readyMember(m))&&readyMember(PT.members[me()]);
const round=()=>Array.from(crypto.getRandomValues(new Uint32Array(3))).join('-');
function announce(){
  if(!PT.host||!PT.code||!PT.doc?.listed)return;
  return directory().doc(me()).set({code:PT.code,seen:ts(),count:members().length}).catch(roomError);
}
async function visibility(){
  if(!PT.host||!PT.doc||RV.KIDS())return;
  const listed=!PT.doc.listed;
  await pRef().update({listed});
  if(listed)await announce();else await directory().doc(me()).delete();
}
let stopPublic;
function publicRooms(){
  stopPublic?.();stopPublic=null;
  const box=q('#rpp-public');
  if(!box||RV.KIDS()||PT.code)return;
  if(!FB.ready||!me()){
    box.textContent=loc('دخل لحسابك باش تشوف الغرف','Sign in to see public rooms');return;
  }
  let version=0;
  const empty=()=>box.textContent=loc('ما كايناش غرف عمومية دابا','No public rooms right now');
  stopPublic=directory().orderBy('seen','desc').limit(20).onSnapshot(async snap=>{
    const token=++version,checks=[];
    snap.forEach(row=>{
      const item=row.data(),code=item.code;
      if(!/^[A-Z2-9]{6}$/.test(code)||!activeMember(item))return;
      checks.push((async()=>{
        const doc=(await pRef(code).get()).data();
        if(!doc?.active||!doc.listed||doc.host!==row.id||!activeMember(item))return '';
        return '<button class="rpp-big gl" data-rpp="publicjoin" data-code="'+code+'">'+IC.party+'<span><b dir="ltr">'+code+'</b><small>'+e2(tx('people',Number(item.count)||1,Number(doc.max)||2))+' · '+e2(loc('دخل للغرفة','Join room'))+'</small></span></button>';
      })().catch(()=>''));
    });
    const html=(await Promise.all(checks)).join('');
    if(!box.isConnected||token!==version)return;
    if(html)box.innerHTML=html;else empty();
  },()=>{box.textContent=loc('تعذّر تحميل الغرف','Cannot load rooms')});
}
new MutationObserver(()=>{if(!q('#rpp-public')){stopPublic?.();stopPublic=null}}).observe(RV.view,{childList:true});
async function readyUp(){
  if(!waiting()||!buffered())return;
  const ready=readyMember(PT.members[me()])?'':PT.doc.round;
  await pRef().collection('m').doc(me()).set({ready,seen:ts()},{merge:true});
}
async function begin(){
  if(!PT.host||!waiting()||!everyone()||PT.starting||q('.rpp-find')?.busy)return;
  PT.starting=true;
  const code=PT.code,key=PT.doc.round,ref=pRef();
  try{
    const people=await ref.collection('m').get({source:'server'});
    let all=true,count=0;
    people.forEach(row=>{if(activeMember(row.data())){count++;if(row.data().ready!==key)all=false}});
    if(!all||!count||PT.code!==code||!everyone()||key!==PT.doc.round)return;
    await ref.update({waiting:false,state:{p:true,t:PT.doc.state.t||0,at:ts(),delay:3000}});
  }finally{PT.starting=false}
}
let startTimer,clockTimer;
function schedule(st){
  clearTimeout(startTimer);clearInterval(clockTimer);
  const code=PT.code;
  function run(){
    if(PT.code!==code||PT.doc?.state!==st)return;
    if(countdown()){startTimer=setTimeout(run,Math.max(1,startTime(st)-now()));return}
    clearInterval(clockTimer);if(staged()){launch();return}dismissLobby();
    if(P.s?.decoding){PT.kick=true;syncDecoder()}else {aligning=true;alignPlayer()}
  }
  if(!Number.isFinite(startTime(st)))return;
  renderLobby();
  clockTimer=setInterval(()=>{const el=q('#rpp-clock');if(el)el.textContent=Math.max(0,Math.ceil((startTime(st)-now())/1000))},160);
  run();
}
function stageUI(){
  if(countdown())return '<strong id="rpp-clock">'+(Number.isFinite(startTime(PT.doc.state))?Math.ceil((startTime(PT.doc.state)-now())/1000):'…')+'</strong>';
  if(!waiting()||!PT.doc.media)return '';
  const yes=readyMember(PT.members[me()]);
  return '<div class="rpp-stage"><button class="btn '+(yes?'g':'w')+'" data-rpp="ready" aria-pressed="'+yes+'" '+(buffered()?'':'disabled')+'>'+(yes?'✓ ':'')+'Ready</button>'+
    (PT.host?'<button class="btn w" data-rpp="start" '+(everyone()?'':'disabled')+'>▶ Start</button>':'')+
    '<small>'+e2(!buffered()?loc('اختار المصدر ديالك عاد ضغط Ready','Choose your source before Ready'):loc('البداية ملي يوجدو الجميع','Everyone must be ready'))+'</small></div>';
}
function inviteReady(){
  if(!waiting()||staged()||!buffered()||P.s?.decoding||PT.prompted===PT.doc.round)return;
  if(q('#layer.open'))return;
  PT.prompted=PT.doc.round;lobby();
}

function target(st){
  const at=tms(st.at),age=at&&st.p?Math.max(0,now()-at-(st.delay||0))/1000:0;
  return Math.max(0,Number(st.t)||0)+age;
}
function onParty(s){
  if(!s.exists||s.data().active===false){
    dismissLobby();say(tx('ended'));detach(false);return;
  }
  const d=s.data(),prev=PT.doc;
  PT.doc=d;
  if(prev&&d.round!==prev.round){queued=null;aligning=false;PT.kick=false}
  if(!d.waiting&&staged()){schedule(d.state);return}
  if(d.deck&&!PT.deck.length)PT.deck=d.deck;
  const changed=identity(d.media?.meta)!==identity(prev?.media?.meta);
  if(!prev||changed||prev.waiting!==d.waiting||prev.listed!==d.listed||prev.round!==d.round)renderLobby();
  if(d.waiting&&matchesRoom()){RV.V?.pause();inviteReady()}
  if(!d.waiting&&d.state?.delay&&matchesRoom()){schedule(d.state);return}
  if(!d.state?.delay){clearTimeout(startTimer);clearInterval(clockTimer)}
  if(!q('#rpp-bar'))renderBar();
  if(PT.host||!d.media)return;
  if(matchesRoom()){applyState(d.state);return}
  if(changed){
    if(P.open)RV.V?.pause();
    if(!entering&&!q('#layer.open'))lobby();
    else if(!q('#rpp-lobby'))say(tx('pickSrc'));
  }
}
function alignPlayer(){
  if(!aligning||locked()||!matchesRoom()||P.s.decoding||RV.V.readyState<2||RV.V.seeking)return;
  aligning=false;
  applyState(PT.doc.state,true);
}
function applyState(st,force=false){
  const v=RV.V;
  if(P.s?.decoding||!st||!v||!PT.code||(PT.host&&!force)||!matchesRoom()||v.readyState<1||v.seeking)return;
  const tg=target(st);
  PT.applying=true;
  clearTimeout(PT.applyTimer);
  if(Number.isFinite(tg)&&Math.abs(v.currentTime-tg)>(st.p ? .65 : .25)){
    try{v.currentTime=Number.isFinite(v.duration)?Math.min(tg,v.duration):tg}catch{}
  }
  if(st.p&&!locked()&&v.paused&&!v.ended)v.play().catch(()=>{if(!PT.warned){PT.warned=true;say(loc('ضغط على التشغيل باش تدخل للمزامنة','Press play to sync'))}});
  else if((!st.p||locked())&&!v.paused)v.pause();
  PT.applyTimer=setTimeout(()=>{PT.applying=false},550);
}
function pushState(beat){
  const v=RV.V;
  if(aligning||locked()||P.s?.decoding||!PT.host||!PT.code||!v||!P.open||!matchesRoom()||v.readyState<1||v.seeking)return;
  if(beat&&v.paused)return;
  pRef().update({state:{p:!v.paused&&!v.ended&&v.readyState>=3,t:v.currentTime||0,at:ts()}}).catch(roomError);
}
let polling=false,lastNative=null;
async function syncDecoder(){
  if(!PT.code||!P.s?.decoding||!matchesRoom()||document.hidden){
    lastNative=null;return;
  }
  if(polling||!PT.doc?.state||!P.bridge?.partyState)return;
  const code=PT.code,media=P.s,st=PT.doc.state;
  polling=true;
  try{
    const kick=PT.kick;
    const options={url:media.url,follow:!PT.host||locked()||kick,
      lobby:waiting(),leader:PT.host,ready:readyMember(PT.members[me()]),canStart:everyone(),
      people:members().length,seconds:countdown()&&Number.isFinite(startTime(st))?Math.ceil((startTime(st)-now())/1000):0};
    if(options.follow){
      options.playing=!!st.p&&!locked();
      options.position=Math.max(0,Math.min(2147483647,Math.round(target(st)*1000)));
    }
    const result=await P.bridge.partyState(options);
    if(!result?.ready||code!==PT.code||media!==P.s)return;
    PT.nativeReady=media;
    if(result.action==='ready')await readyUp();
    if(result.action==='start')await begin();
    if(kick){PT.kick=false;aligning=false;}
    if(!PT.host||locked()||kick)return;
    const at=Date.now(),pos=result.position/1000;
    const elapsed=lastNative?(at-lastNative.at)/1000:0;
    if(!lastNative||result.playing!==lastNative.playing||elapsed>10||
       Math.abs(pos-lastNative.pos-(lastNative.playing?elapsed:0))>1.2){
      await pRef().update({state:{p:result.playing,t:pos,at:ts()}});
      lastNative={at,pos,playing:result.playing};
    }
  }catch(e){if(e?.code==='permission-denied')roomError(e)}
  finally{polling=false}
}
setInterval(syncDecoder,850);
function wireVideo(){
  const v=RV.V;if(!v||v._rpp)return;v._rpp=1;
  for(const ev of ['loadedmetadata','canplay','playing','pause','waiting','seeked','ended']){
    v.addEventListener(ev,()=>{
      if(v!==RV.V||!PT.code||!matchesRoom())return;
      if(locked()){
        if(!v.paused)v.pause();
        if(ev==='canplay'||ev==='loadedmetadata'){inviteReady();renderLobby()}
        if(!PT.host)applyState(PT.doc.state);
        return;
      }
      if(aligning){alignPlayer();return}
      if(PT.host){pushState();return}
      if(!PT.doc?.state)return;
      if(ev==='loadedmetadata'||ev==='canplay'){applyState(PT.doc.state);return}
      if(PT.applying||ev==='waiting')return;
      clearTimeout(PT.snapT);
      PT.snapT=setTimeout(()=>{if(!PT.host&&PT.doc)applyState(PT.doc.state)},300);
    });
  }
}
setInterval(()=>{
  wireVideo();
  if(!PT.code)return;
  if(!ACC.uid||PT.account!==ACC.uid||PT.identity!==me()){detach(true);return}
  inviteReady();alignPlayer();
  if(PT.host&&locked()&&matchesRoom()&&!RV.V?.paused)RV.V?.pause();
  if(!PT.host&&PT.doc?.state&&matchesRoom()&&!PT.applying)applyState(PT.doc.state);
},1200);
window.RVH=window.RVH||{};
const prevBefore=window.RVH.beforePlay;
window.RVH.beforePlay=(s,a,meta)=>{
  if(prevBefore&&prevBefore(s,a,meta)===false)return false;
  if(!PT.code)return;
  if(!s||s.ytId||!identity(meta))return unsupported();
  PT.prompted=PT.nativeReady=null;
  if(picking?.local===meta){
    const ticket=picking;picking=null;
    if(ticket.room!==PT.code||ticket.keyRound!==PT.doc?.round||identity(meta)!==identity(PT.doc?.media?.meta)){
      say(loc('تبدل الفيلم، رجع للغرفة','Movie changed. Return to the room.'));return false;
    }
    if(waiting()){
      queued={code:PT.code,round:PT.doc.round,s,a,meta};
      if(readyMember(PT.members[me()]))pRef().collection('m').doc(me()).set({ready:''},{merge:true}).catch(roomError);
      addEventListener('popstate',()=>{if(staged())lobby()},{once:true});
      history.back();return false;
    }
    launching=true;
    queueMicrotask(()=>{launching=false});
  }
  if(launching){
    aligning=true;PT.kick=true;PT.warned=false;lastNative=null;
    wireVideo();return;
  }
  if(!PT.host){
    if(identity(meta)!==identity(PT.doc?.media?.meta)){
      say(loc('اختار نفس الفيلم أو الحلقة ديال المضيف.','Choose the host’s title and episode.'));return false;
    }
    PT.warned=false;
    if(waiting())pRef().collection('m').doc(me()).set({ready:''},{merge:true}).catch(roomError);
  }else{
    pRef().update({waiting:true,round:round(),media:mediaFor(meta),state:{p:false,t:0,at:ts()}}).catch(roomError);
  }
  wireVideo();
};
const prevClose=window.RVH.close;
window.RVH.close=()=>{
  aligning=false;PT.kick=false;
  if(prevClose)prevClose();
  PT.prompted=PT.nativeReady=null;
  if(PT.code&&waiting())pRef().collection('m').doc(me()).set({ready:''},{merge:true}).catch(roomError);
  if(PT.host&&PT.code&&matchesRoom())pRef().update({state:{p:false,t:P.s?.decoding?(lastNative?.pos||0):(RV.V?.currentTime||0),at:ts()}}).catch(roomError);
};
/* ---------- chat & reactions ---------- */
function onChat(s) {
  const list = []; s.forEach(d => list.push({ id: d.id, ...d.data() }));
  list.reverse();
  const box = q('#rpp-msgs');
  if (box) { box.innerHTML = list.filter(m => m.txt).map(m => `<div class="rpp-m${m.u === me() ? ' me' : ''}"><b style="color:${e2(m.c || '#fff')}">${e2(m.n)}</b><span>${e2(m.txt)}</span></div>`).join(''); box.scrollTop = box.scrollHeight; }
  list.filter(m => m.r && tms(m.at) > PT.lastMsg && m.u !== me()).forEach(m => fly(m.r));
  list.forEach(m => { const t0 = tms(m.at); if (t0 > PT.lastMsg) PT.lastMsg = t0; });
  if (!PT.chatOpen && list.length && list[list.length - 1].txt && list[list.length - 1].u !== me()) { const b = q('#rpp-bar [data-rpp=chat]'); if (b) b.classList.add('dot'); }
}
function send(txt, r) {
  if (!PT.code) return;
  pRef().collection('c').add({ u: me(), n: myName(), c: myColor(), txt: txt || '', r: r || '', at: ts() }).catch(roomError);
  if (r) fly(r);
}
function fly(r) {
  const host = P.open && !P.mini ? P.el : document.body;
  const el = document.createElement('i'); el.className = 'rpp-fly rpp-' + r; el.innerHTML = IC[r] || IC.heart;
  el.style.left = (65 + Math.random() * 28) + '%';
  host.appendChild(el); setTimeout(() => el.remove(), 2600);
}

/* ---------- player bar (inside the player) ---------- */
function renderBar() {
  if (!P.el) return;
  let b = q('#rpp-bar');
  if (!PT.code) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'rpp-bar'; P.el.appendChild(b); }
  const n = members().length;
  b.innerHTML = `<button class="rpp-pill" data-rpp="lobby">${IC.party}<span>${n}</span><em>${e2(PT.code)}</em></button>${REACT.map(r => `<button class="rpp-r rpp-${r}" data-rpp-r="${r}">${IC[r]}</button>`).join('')}<button class="rpp-r" data-rpp="chat">${IC.chat}</button>`;
}
function toggleChat() {
  PT.chatOpen = !PT.chatOpen;
  let c = q('#rpp-chat');
  if (!PT.chatOpen) { if (c) c.remove(); return; }
  const bb = q('#rpp-bar [data-rpp=chat]'); if (bb) bb.classList.remove('dot');
  c = document.createElement('div'); c.id = 'rpp-chat';
  c.innerHTML = `<div class="rpp-ch"><b>${e2(tx('chat'))}</b><button data-rpp="chat">${IC.x}</button></div><div id="rpp-msgs"></div><form id="rpp-f"><input maxlength="200" placeholder="${e2(tx('msgPh'))}"><button class="btn w sm">${e2(tx('send'))}</button></form>`;
  (P.open && !P.mini ? P.el : document.body).appendChild(c);
  q('#rpp-f', c).onsubmit = e => { e.preventDefault(); const i = q('input', c); const v = i.value.trim(); if (v) send(v); i.value = ''; };
  pRef().collection('c').orderBy('at', 'desc').limit(40).get().then(onChat).catch(() => {});
}

/* ---------- lobby sheet ---------- */
let qrLib = null;
const loadQR = () => qrLib || (qrLib = RV.loadScript('lib/qrcode.js'));
async function qrSvg(text) { try { await loadQR(); const qr = window.qrcode(0, 'M'); qr.addData(text); qr.make(); return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ''; } }
function lobby() {
  if (!PT.code) return;
  if(q('#layer.open #rpp-lobby')){renderLobby();return}
  if(document.fullscreenElement===P.el)document.exitFullscreen().catch(()=>{});
  RV.sheet(`<div class="rpp-lobby" id="rpp-lobby"></div>`, () => { renderLobby(); qrSvg('RIVORA-PARTY:' + PT.code).then(svg => { const z = q('#rpp-qr'); if (z && svg) z.innerHTML = svg; }); });
}
function renderLobby() {
  const L = q('#rpp-lobby'); if (!L || !PT.code) return;
  const d = PT.doc || {}, n = members().length;
  const focused=L.contains(document.activeElement)?document.activeElement.dataset.rpp:null;
  const keepQR = q('#rpp-qr', L) ? q('#rpp-qr', L).innerHTML : '';
  const search=PT.host&&waiting()?(q('.rpp-find',L)||searchBox()):null;
  const focus=search?.contains(document.activeElement)?document.activeElement:null;
  L.innerHTML = `<div class="rpp-top"><div><small>${e2(tx('party'))}</small><h3>${e2(tx('code'))}: <span class="rpp-code" dir="ltr">${e2(PT.code)}</span></h3><p>${e2(tx('invite'))}</p>
    <div class="rpp-acts"><button class="btn g sm" data-close>${e2(RV.t('close'))}</button><button class="btn g sm" data-rpp="share">${e2(tx('share'))}</button>${PT.host ? `<button class="btn g sm dn" data-rpp="end">${e2(tx('end'))}</button>` : `<button class="btn g sm" data-rpp="leave">${e2(tx('leave'))}</button>`}</div></div><div id="rpp-qr" class="rpp-qr">${keepQR}</div></div>
  ${PT.host&&!RV.KIDS()?'<button class="btn g sm" data-rpp="visibility">'+e2(d.listed?loc('عمومية · ردها خاصة','Public · Make private'):loc('خاصة بالكود · خليها عمومية','Code only · Make public'))+'</button>':''}
  <h4>${e2(tx('members'))} <small>${e2(tx('people', n, d.max || 2))}</small></h4>
  <div class="rpp-mem">${members().map(([k, m]) => `<div><span class="rpp-av" style="background:${/^#[a-f0-9]{6}$/i.test(m.c)?m.c:'#ff3b30'}">${e2(String(m.n || '?')[0].toUpperCase())}</span><b>${e2(m.n)}</b>${waiting()?'<small class="rpp-status '+(readyMember(m)?'yes':'')+'">'+(readyMember(m)?'✓ Ready':e2(loc('كيتسنى','Waiting')))+'</small>':''}${k===d.host ? `<em>${e2(tx('host'))}</em>` : ''}</div>`).join('')}</div>
  ${d.media ? `<div class="rpp-now"><img src="${e2(RV.imx(d.media.meta.poster, 'w154'))}" alt=""><div><small>${e2(waiting()?loc('الفيلم المختار','Selected title'):tx('playing'))}</small><b>${e2(d.media.meta.title)}</b></div>${matchesRoom() ? '' : `<button class="btn w sm" data-rpp="watch">${e2(!waiting()?loc('التحق بالمشاهدة','Join live'):staged()?loc('✓ بدّل المصدر','✓ Change source'):loc('اختار المصدر ديالك','Choose your source'))}</button>`}</div>` : (PT.deck.length ? matchHTML() : `<p class="rpp-wait">${e2(PT.host ? loc('قلب على فيلم واختار المصدر من جهازك','Search for a title and choose your own source') : tx('waitHost'))}</p>`)}`;
  if(search){q('.rpp-top',L).after(search);focus?.focus({preventScroll:true})}
  if(buffered())PT.prompted=d.round;
  L.insertAdjacentHTML('beforeend',stageUI());
  if(focused)qa('[data-rpp]',L).find(x=>x.dataset.rpp===focused)?.focus({preventScroll:true});
}

/* ---------- Movie Match ---------- */
function matchHTML() {
  const done = PT.idx >= PT.deck.length, m = PT.deck[PT.idx];
  const mt = matches();
  return `<h4>${e2(tx('swipe'))}</h4>${done ? `<p class="rpp-wait">${e2(tx('deckDone'))}</p>` : `<div class="rpp-deck"><div class="rpp-card" id="rpp-card"><img src="${e2(RV.im(m.poster, 'w342'))}" alt=""><div><b>${e2(m.title)}</b><small>${e2(m.y)} · ${e2(m.v)}</small></div></div>
    <div class="rpp-sw"><button class="rpp-no" data-rpp="nope">${IC.x}<span>${e2(tx('nope'))}</span></button><button class="rpp-yes" data-rpp="like">${IC.heart}<span>${e2(tx('like'))}</span></button></div></div>`}
    ${mt.length ? `<h4>${e2(tx('matches'))}</h4><div class="rpp-mt">${mt.map(x => `<button data-rpp-pick="${x.id}"><img src="${e2(RV.im(x.poster, 'w185'))}" alt=""><b>${e2(x.title)}</b></button>`).join('')}</div>` : ''}`;
}
function matches() {
  const ids = Object.keys(PT.members); if (ids.length < 2) return [];
  return PT.deck.filter(m => ids.every(u => (PT.swipes[u] || []).includes(m.id)));
}
let lastMatchCount = 0;
function computeMatches() {
  const mt = matches();
  if (mt.length > lastMatchCount) { const m = mt[mt.length - 1]; showMatch(m); }
  lastMatchCount = mt.length;
}
function showMatch(m) {
  const d = document.createElement('div'); d.className = 'rpp-match';
  d.innerHTML = `<div class="rpp-mcard"><h2>${e2(tx('match'))}</h2><img src="${e2(RV.im(m.poster, 'w342'))}" alt=""><b>${e2(m.title)}</b><p>${e2(tx('matchTxt'))}</p>${PT.host ? `<button class="btn w" data-rpp-pick="${m.id}">${e2(tx('pick'))}</button>` : ''}<button class="btn g sm" data-rpp="mclose">OK</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
}
async function swipe(like) {
  const m = PT.deck[PT.idx]; if (!m) return;
  const card = q('#rpp-card'); if (card) card.classList.add(like ? 'go-r' : 'go-l');
  if (like) PT.myLikes.add(m.id);
  PT.idx++;
  pRef().collection('sw').doc(me()).set({ likes: [...PT.myLikes], n: PT.idx }).catch(() => {});
  setTimeout(renderLobby, 260);
}
function pickMovie(id) {
  qa('.rpp-match').forEach(x => x.remove());
  try { RV.closeSheetUI(); } catch (e) {}
  say(tx('pickSrc'));
  setTimeout(() => { location.hash = '#/movie/' + id; }, 120);
}

/* ---------- party hub page (#/party) ---------- */
async function pParty() {
  RV.setTop(tx('party')); RV.setAmb('');
  const view = RV.view;
  const moods = window.RVD ? RVD.MOODS : [];
  view.innerHTML = `<div class="ph"><h1>${e2(tx('party'))}</h1></div>
  <div class="rpp-hub"><div class="rpp-hero gl"><i>${IC.party}</i><p>${e2(tx('hub'))}</p></div>
    ${PT.code ? `<button class="rpp-big gl" data-rpp="lobby">${IC.party}<span><b>${e2(tx('code'))}: ${e2(PT.code)}</b><small>${e2(tx('members'))}: ${Object.keys(PT.members).length}</small></span></button>` : ''}
    <button class="rpp-big gl" data-rpp="create">${IC.party}<span><b>${e2(tx('create'))}</b><small>${e2(tx('pickSrc'))}</small></span></button>
    <div class="rpp-big gl col"><span><b>${e2(tx('withMatch'))}</b><small>${e2(tx('matchSub'))}</small></span>
      ${moods.length ? `<small class="rpp-ml">${e2(tx('moods'))}</small><div class="chips">${moods.map(m => `<button class="chip" data-rpp-mood="${m.id}">${e2(RVD.moodName(m.id))}</button>`).join('')}</div>` : `<button class="btn w sm" data-rpp-mood="">${e2(tx('start'))}</button>`}</div>
    ${!PT.code&&!RV.KIDS()?'<section class="rpp-public"><h3>'+e2(loc('غرف عمومية','Public rooms'))+'</h3><div id="rpp-public"></div></section>':''}
    <form class="rpp-join gl" id="rpp-jf"><b>${e2(tx('join'))}</b><div><input dir="ltr" maxlength="180" placeholder="${e2(tx('codePh'))}" autocapitalize="characters"><button class="btn w" type="submit">${e2(tx('joinBtn'))}</button></div></form></div>`;
  publicRooms();
  q('#rpp-jf', view).onsubmit = e => { e.preventDefault(); joinParty(q('#rpp-jf input', view).value); };
}
RV.R.push([/^\/party$/, pParty, 'deep']);

const intercept=e=>{
  if(!PT.code||!matchesRoom()||(PT.host&&!locked()))return;
  if(!e.target.closest?.('#player [data-p="toggle"],#player [data-p="b10"],#player [data-p="f10"],#pseek,#player [data-p="skip"]'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.type==='click'){if(locked())lobby();else say(loc('التحكم عند المضيف','Playback controlled by host'))}
};
for(const event of ['pointerdown','click'])document.addEventListener(event,intercept,true);
const skin=document.createElement('style');
skin.textContent=`
.rpp-find{margin:14px 0}.rpp-find>div{display:flex;gap:8px}.rpp-find input{flex:1;min-width:0;background:#ffffff0d;color:white;border:1px solid #ffffff30;border-radius:18px;padding:12px;font-size:16px}
.rpp-find section{max-height:25vh;overflow:auto}.rpp-result{display:flex;align-items:center;gap:12px;color:white;background:none;text-align:start;border:0;border-bottom:1px solid #ffffff18;width:100%;padding:9px;min-height:48px}.rpp-result img{width:34px;height:48px;object-fit:cover;border-radius:7px}
.rpp-stage{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0}
.rpp-stage button{flex:1}.rpp-stage button:disabled{opacity:.4}
.rpp-stage small{width:100%;text-align:center;color:#b5b6c0}
.rpp-mem .rpp-status{font-size:11px;color:#aaa}.rpp-status.yes{color:#66efb2}
.rpp-public{padding:16px;background:#ffffff08;border-radius:20px}
#rpp-public{display:grid;gap:10px;margin-top:12px;font-size:14px}
#rpp-clock{display:block;text-align:center;color:#ff5169;font-size:46px}
#rpp-lobby{max-height:84dvh;overflow:auto}
.rpp-mem b{max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:490px){.rpp-qr{width:78px;height:78px}.rpp-top{gap:6px}.rpp-code{letter-spacing:.07em}.rpp-top h3{font-size:16px}.rpp-top>div:first-child{min-width:0}.rpp-now{flex-wrap:wrap}.rpp-now div{min-width:90px}}
@media(max-height:480px){.rpp-stage{position:sticky;bottom:0;background:#191b21;padding:8px;border-radius:16px;margin:8px 0}.rpp-stage small{display:none}}
`;document.head.append(skin);
/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-rpp],[data-rpp-r],[data-rpp-pick],[data-rpp-mood]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const d = b.dataset;
  if (d.rppR) { send('', d.rppR); return; }
  if (d.rppPick) { pickMovie(+d.rppPick); return; }
  if (d.rppMood !== undefined) { createParty({ match: true, mood: d.rppMood }); return; }
  const a = d.rpp;
  if(a==='ready')return readyUp().catch(roomError);
  if(a==='start')return begin().catch(roomError);
  if(a==='visibility')return visibility().catch(roomError);
  if(a==='publicjoin')return enter(()=>joinRoom(d.code,true));
  if (a === 'create') createParty();
  else if (a === 'host') { if (P.s && P.meta) createParty({ s: P.s, meta: P.meta, t: RV.V ? RV.V.currentTime : 0, playing: RV.V && !RV.V.paused }); }
  else if (a === 'lobby') lobby();
  else if (a === 'chat') toggleChat();
  else if (a === 'leave' || a === 'end') leave();
  else if (a === 'like') swipe(true);
  else if (a === 'nope') swipe(false);
  else if (a === 'mclose') qa('.rpp-match').forEach(x => x.remove());
  else if (a === 'watch') chooseSource();
  else if (a === 'share') { const txt = `${tx('party')} RIVORA+ · ${tx('code')}: ${PT.code}`; if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else navigator.clipboard.writeText(PT.code).then(() => say(tx('copy'))); }
}, true);

/* party button in the player top bar */
function playerBtn() {
  const g = q('#player .ptop .grp2'); if(!g)return;
  const old=q('[data-rpp=host]',g);
  if(PT.code){old?.remove();return}
  if(old)return;
  const b = document.createElement('button'); b.className = 'pb psq'; b.dataset.rpp = 'host'; b.title = tx('startHere'); b.innerHTML = IC.party;
  g.prepend(b);
}
setInterval(() => { playerBtn(); if (PT.code && P.open && !q('#rpp-bar')) renderBar(); }, 1500);

/* resume a party after a reload */
setTimeout(async () => { const c=RV.store.get('party.'+ACC.uid,null); if(!entering&&!PT.code&&c&&FB.ready&&ACC.uid) { try {const d=await pRef(c).get();if(!PT.code&&!entering&&d.exists&&d.data().active!==false)await joinParty(c);else if(!d.exists||d.data().active===false)RV.store.set('party.'+ACC.uid,null)}catch{} } }, 6000);

window.RVParty = { createParty, joinParty, leave, state: PT, tx };
})();
