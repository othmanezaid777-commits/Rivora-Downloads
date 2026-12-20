(() => {
'use strict';
const r=window.RV;if(!r)return;
const strings={
 dar:'تحدّي السينما|خمّن الفيلم من اللقطة|صحيح!|الجواب الصحيح|اللقطة الجاية|النتيجة|أيام متتابعة|رجع غدا لتحدّي جديد|تعذّر تحميل اللقطات|عاود جرّب|الرئيسية',
 ar:'تحدّي السينما|ما اسم الفيلم؟|صحيح!|الإجابة الصحيحة|اللقطة التالية|النتيجة|أيام متتالية|عد غداً لتحدّ جديد|تعذر تحميل اللقطات|إعادة المحاولة|الرئيسية',
 en:'Cinema Challenge|Name the movie|Correct!|Correct answer|Next scene|Results|Day streak|Come back tomorrow for a new challenge|Scenes unavailable|Try again|Home',
 fr:'Défi cinéma|Devine le film|Bravo !|Bonne réponse|Scène suivante|Résultat|Jours de suite|Nouveau défi demain|Images indisponibles|Réessayer|Accueil',
 es:'Reto de cine|Adivina la película|¡Correcto!|Respuesta correcta|Siguiente escena|Resultado|Días seguidos|Nuevo reto mañana|Imágenes no disponibles|Reintentar|Inicio',
 tr:'Sinema testi|Filmi tahmin et|Doğru!|Doğru cevap|Sonraki sahne|Sonuç|Gün serisi|Yarın yeni bir test var|Görüntüler yüklenemedi|Tekrar dene|Ana sayfa',
 de:'Filmquiz|Wie heißt der Film?|Richtig!|Richtige Antwort|Nächste Szene|Ergebnis|Tage in Folge|Morgen gibt es ein neues Quiz|Bilder nicht verfügbar|Erneut versuchen|Startseite'
};
const words=()=>(strings[r.LANG]||strings.en).split('|');
r.quizName=()=>words()[0];
const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
const style=document.createElement('style');
style.textContent=`
.cq{width:min(92%,680px);margin:0 auto;padding:20px 0 calc(120px + env(safe-area-inset-bottom));color:white}
.cq header,.cq nav{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cq header strong{font-size:clamp(20px,4vw,30px)}
.cq header span,.cq small{font-size:15px;color:#d5cfdb}
.cq nav{gap:6px;margin:15px 0}.cq nav i{height:5px;flex:1;border-radius:6px;background:#37343c}.cq nav .now,.cq .go{background:linear-gradient(115deg,#99ead9,#ffd38c,#ff90aa,#dba5ff);color:#15131a}
.cq img{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#0c0d10;border-radius:22px;max-height:42vh}
.cq h2{font-size:20px;margin:16px 0}.cq .choices{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cq button,.cq a{display:flex;align-items:center;justify-content:center;text-align:center;border:1px solid #ffffff24;background:#24242b;color:#fff;min-height:58px;border-radius:17px;padding:12px;font-size:16px;font-weight:650;overflow-wrap:anywhere;cursor:pointer}
.cq button:focus-visible,.cq a:focus-visible{outline:3px solid #fff;outline-offset:2px}
.cq .good{background:#123b35;border-color:#75e4bd;color:#aefce1}.cq .bad{background:#482530;border-color:#ff859a}
.cq .go{width:100%;margin-top:18px}.cq .score{text-align:center;background:radial-gradient(ellipse at top,#624354,transparent 80%),#1e1c23;border:1px solid #ffffff20;padding:36px 18px;border-radius:24px}.cq .score b{display:block;font-size:64px;line-height:1.4;color:#ffe1b3}
@media(orientation:landscape) and (min-width:740px){.cq{width:88%;max-width:1150px}.cq article{display:grid;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center}.cq img{max-height:62vh}.cq button{font-size:clamp(16px,1.5vw,23px)}}
`;
document.head.append(style);
async function quiz(alive){
 if(r.KIDS()){location.hash="#/";return}
 const w=words(),esc=r.esc,view=r.view;
 const identity=()=>JSON.stringify([r.ACC.uid||'local',r.PID]);
 const id=identity(),key='quiz.v1.'+id,today=day();
 const active=()=>alive()&&id===identity()&&view.querySelector('.cq main')===box;
 r.setTop(w[0]);r.setAmb('');
 view.innerHTML='<section class="cq"><header><strong>'+w[0]+'</strong><span></span></header><main aria-live="polite">…</main></section>';
 const box=view.querySelector('.cq main'),count=view.querySelector('.cq header span');
 let state=r.store.get(key,null);
 function save(){r.store.set(key,state)}
 function retry(){
  if(!active())return;
  box.innerHTML='<h2>'+w[8]+'</h2><button class="go">'+w[9]+'</button>';
  box.querySelector('button').onclick=()=>quiz(alive);
 }
 function allowed(m){return m&&m.back&&m.title&&!m.adult&&r.okItem(m)}
 if(state?.day!==today||state?.rounds?.length!==5||!state.rounds.every(q=>q.options.every(allowed))){
  const page=1+today%8;
  let pool=[];
  try{
   const data=await r.api('/discover/movie',{sort_by:'popularity.desc',include_adult:'false',page,with_genres:'16|10751','vote_count.gte':300});
   if(!active())return;
   for(const raw of data.results){
    const m=r.norm(raw,'movie');
    if(allowed(m)&&!pool.some(x=>x.id===m.id||x.title===m.title||x.back===m.back))pool.push(m);
   }
  }catch{return retry()}
  if(pool.length<5)return retry();
  let seed=today;
  function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  const rounds=mix(pool).slice(0,5).map(m=>({answer:m.id,options:mix([m,...mix(pool.filter(x=>x.id!==m.id)).slice(0,3)])}));
  state={day:today,rounds,index:0,last:state?.last,streak:state?.streak||0};save();
 }
 function draw(){
  if(!active())return;
  const i=state.index,q=state.rounds[i],score=state.rounds.filter(x=>x.choice===x.answer).length;
  count.textContent=Math.min(5,i+1)+' / 5';
  const rail='<nav>'+state.rounds.map((x,n)=>'<i class="'+(x.choice!=null?(x.choice===x.answer?'good':'bad'):n===i?'now':'')+'"></i>').join('')+'</nav>';
  if(!q){
   box.innerHTML=rail+'<div class="score"><small>'+w[5]+'</small><b dir="ltr">'+score+' / 5</b><h2>'+w[6]+' · '+state.streak+'</h2><small>'+w[7]+'</small><a class="go" href="#/">'+w[10]+'</a></div>';return;
  }
  const movie=q.options.find(m=>m.id===q.answer),done=q.choice!=null;
  box.innerHTML=rail+'<article><img alt=""><div><h2>'+w[1]+'</h2><div class="choices">'+q.options.map(m=>'<button disabled dir="auto" class="'+(done&&q.answer===m.id?'good':q.choice===m.id?'bad':'')+'">'+esc(m.title)+'</button>').join('')+'</div><div class="feedback"></div></div></article>';
  const pic=box.querySelector('img'),buttons=box.querySelectorAll('button');
  function feedback(){
   buttons.forEach((b,n)=>{b.disabled=true;const m=q.options[n];b.className=m.id===q.answer?'good':m.id===q.choice?'bad':''});
   const f=box.querySelector('.feedback');
   f.innerHTML='<h2>'+(q.choice===q.answer?w[2]:w[3]+' · '+esc(movie.title))+'</h2><button class="go">'+w[i===4?5:4]+'</button>';
   const next=f.querySelector('button');next.onclick=()=>{if(!active()||state.index!==i)return;state.index++;save();draw()};next.focus();
  }
  buttons.forEach((b,n)=>b.onclick=()=>{
   if(!active()||q.choice!=null||i!==state.index)return;
   if(day()!==today)return quiz(alive);
   q.choice=q.options[n].id;
   if(i===4&&state.last!==today){state.streak=state.last===today-1?state.streak+1:1;state.last=today}
   save();feedback();
  });
  pic.onload=()=>{if(active()&&box.contains(pic)&&!done){buttons.forEach(b=>b.disabled=false);buttons[0].focus({preventScroll:true})}};
  pic.onerror=()=>{if(!active()||!box.contains(pic)||done)return; if(!pic.dataset.retry){pic.dataset.retry='1';pic.src=r.im(movie.back,'w1280')}else retry()};
  pic.src=r.im(movie.back,'w780');if(done)feedback();
 }
 draw();
}
r.R.push([/^\/challenge$/,quiz,'deep']);
})();
