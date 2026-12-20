(() => {
  'use strict';
  const r=window.RV,view=document.querySelector('#view');
  if(!r||!view||window.RIVORA_TV||window.RVTVLink?.isTV)return;
  const mobile=matchMedia('(max-width: 760px)');
  const q=s=>view.querySelector(s), esc=r.esc, t=k=>esc(r.t(k));
  const tr=(ar,en,fr)=>['ar','dar'].includes(r.LANG)?ar:r.LANG==='fr'?fr:en;
  const logo='<a class="ci-logo" href="#/" dir="ltr"><img src="mark.webp" alt="">RIVORA<span>+</span></a>';
  function render(){
    const header=q(':scope > .hdr'),ph=q(':scope > .ph'),cf=q('#cf');
    const explore=ph?.querySelector('.seg a[href="#/movies"]');
    const home=!!header&&!!q('.ttabs');
    const active=mobile.matches;
    document.body.classList.toggle('ci-explore',!!explore);
    document.body.dataset.ciPage=(location.hash.split(/[?#]/).filter(Boolean)[0]||'/').split('/')[1]||'home';
    document.body.classList.toggle('cinema',active);
    if(!active)return;
    if(home&&!header.querySelector('.ci-logo')){
      header.insertAdjacentHTML('afterbegin',logo);
      header.insertAdjacentHTML('afterend','<a class="ci-search" href="#/search">'+r.I.search+t('search')+'…</a>');
    }
    if(ph&&!document.body.classList.contains('deep')&&!q('.ci-head')){
      const pf=r.curProfile();
      const quick=q('.sbox')?'<a href="#/list" aria-label="'+t('mylist')+'">'+r.I.heart+'</a>':'<a href="#/search" aria-label="'+t('search')+'">'+r.I.search+'</a>';
      ph.insertAdjacentHTML('beforebegin','<div class="ci-head">'+logo+quick+'<button data-profiles aria-label="'+t('switchProfile')+'">'+esc((pf?.name||'R')[0].toUpperCase())+'</button></div>');
    }
    if(!home&&!explore||!cf||cf.dataset.cinema)return;
    const list=[...cf.querySelectorAll('.cfi .pp')].map(b=>{
      const key=b.dataset.play||b.getAttribute('href')?.slice(2).replace('/',':');
      return r.ITEMS.get(key);
    }).filter(Boolean);
    if(!list.length)return;
    cf.dataset.cinema='1';
    const wrapper=cf.parentElement;
    const url=m=>'#/'+m.type+'/'+m.id;
    const info=m=>[r.t(m.type==='movie'?'movie':'show'),r.yr(m.date),r.gname(m.genres[0])].filter(Boolean).map(esc).join(' · ');
    const poster=m=>'<img src="'+esc(r.im(m.poster,'w500'))+'" alt="" loading="lazy">';
    if(home){
      const cards=list.map(m=>'<article><a href="'+url(m)+'">'+poster(m)+'<span class="ci-rate">'+(m.vote?'★ '+m.vote.toFixed(1):t(m.type==='movie'?'movie':'show'))+'</span><span class="ci-caption"><small>'+info(m)+'</small><b dir="auto">'+esc(m.title)+'</b></span></a><button class="ic" data-list="'+m.type+':'+m.id+'" aria-label="'+t('mylist')+'">'+(r.inList(m.type,m.id)?r.I.check:r.I.plus)+'</button></article>').join('');
      const more=r.S.hf==='tv'?'#/tv':'#/movies';
      const title=r.S.hf==='all'?tr('اختيارات اليوم', 'Today’s picks', 'Sélection du jour'):q('.ttabs .on')?.textContent||r.t('popular');
      wrapper.insertAdjacentHTML('beforebegin','<section class="ci-selection"><div class="sh"><h3>'+esc(title)+'</h3><a class="more" href="'+more+'">'+t('seeAll')+'</a></div><div class="ci-row">'+cards+'</div><a class="ci-party" href="#/challenge"><span><b>'+esc(r.quizName())+'</b><small>'+tr('خمّن 5 أفلام كل نهار','Guess 5 movies every day','Devine 5 films par jour')+'</small></span><i>'+r.I.play+'</i></a></section>');
    }else{
      wrapper.insertAdjacentHTML('beforebegin','<section class="ci-showcase"><h3>'+tr('تحت الأضواء','In the spotlight','À la une')+'</h3><div class="ci-stage"><img class="ci-bg" alt=""><a class="ci-title"><b dir="auto"></b><small></small></a><div class="ci-thumbs">'+list.map(m=>'<button aria-label="'+esc(m.title)+'">'+poster(m)+'</button>').join('')+'</div></div><div class="ci-dots">'+list.map(()=>'<i></i>').join('')+'</div></section>');
      const box=q('.ci-showcase'),rail=q('.ci-thumbs'),buttons=[...rail.children];
      let activeIndex=-1;
      function select(i,center){
        if(i===activeIndex)return;
        activeIndex=i;
        const m=list[i],a=q('.ci-title');
        a.href=url(m);a.firstChild.textContent=m.title;a.lastChild.textContent=[r.t(m.type==='movie'?'movie':'show'),r.yr(m.date),m.vote?'★ '+m.vote.toFixed(1):''].filter(Boolean).join(' · ');
        q('.ci-bg').src=r.im(m.back||m.poster,'w780');
        buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));box.lastElementChild.children[j].classList.toggle('on',i===j)});
        if(center)rail.scrollBy({left:buttons[i].getBoundingClientRect().left-rail.getBoundingClientRect().left+(buttons[i].offsetWidth-rail.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
      buttons.forEach((b,i)=>b.onclick=()=>{if(activeIndex===i)location.hash=url(list[i]);else select(i,true)});
      select(0,false);
      rail.addEventListener('scroll',()=>{
        const rect=rail.getBoundingClientRect(),pos=buttons[activeIndex].getBoundingClientRect();
        if(pos.right>rect.left+20&&pos.left<rect.right-20)return;
        const nearest=buttons.reduce((best,b,i)=>{
          const d=Math.abs(b.getBoundingClientRect().left-rect.left+0.5*(b.offsetWidth-rect.width));
          return d<best.d?{d,i}:best;
        },{d:Infinity});
        select(nearest.i,false);
      },{passive:true});
    }
  }
  new MutationObserver(render).observe(view,{childList:true});
  mobile.addEventListener('change',render);
  render();
})();

// Living Interface. Keep the original artwork visible even when canvas access is unavailable.
(()=>{
  'use strict';
  const view=document.querySelector('#view'),body=document.body,r=window.RV;
  if(!view||!r)return;
  const key='rivora.living',cache=new Map();
  let enabled=true;
  try{enabled=localStorage.getItem(key)!=='off'}catch{}
  const sky=document.createElement('div');
  sky.id='rv-sky';sky.setAttribute('aria-hidden','true');
  sky.innerHTML='<div></div><div></div>';
  document.querySelector('#amb').after(sky);
  const cards='.ci-row article,.ci-thumbs button,.cfi,.pc,.wc,.rpp-result,.rpp-now';
  let current='',selected=null,timer,railTimer,frame=0,slot=0;
  function palette(pic){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=28;
    const ctx=canvas.getContext('2d');
    ctx.drawImage(pic,0,0,28,28);
    const pixels=ctx.getImageData(0,0,28,28).data;
    const bins=Array(24).fill(0);
    for(let i=0;i<pixels.length;i+=4){
      const a=pixels[i],b=pixels[i+1],c=pixels[i+2];
      const hi=Math.max(a,b,c),lo=Math.min(a,b,c),d=hi-lo;
      if(d<18||hi<40||lo>222||pixels[i+3]<150)continue;
      const hue=hi===a?(b-c)/d:hi===b?2+(c-a)/d:4+(a-b)/d;
      bins[Math.round((hue+6)*4)%24]+=d*(1+d/255);
    }
    const first=bins.indexOf(Math.max(...bins));
    const second=bins.map((x,i)=>Math.min(Math.abs(i-first),24-Math.abs(i-first))>2?x:0);
    if(!bins[first])return [217,249,14];
    return [first*15,Math.max(...second)>bins[first]*.14?second.indexOf(Math.max(...second))*15:first*15+29,74];
  }
  async function sample(url){
    if(cache.has(url))return cache.get(url);
    if(cache.size>=40)cache.delete(cache.keys().next().value);
    const task=(async()=>{
      const u=new URL(url,location.href);
      if(u.hostname!=='image.tmdb.org'||u.protocol!=='https:')return null;
      const pic=new Image();pic.crossOrigin='anonymous';
      pic.src=url.replace(/\/t\/p\/(original|w\d+)\//,'/t/p/w185/');
      await pic.decode();
      return palette(pic);
    })().catch(()=>null);
    cache.set(url,task);
    return task;
  }
  function reset(){
    clearTimeout(timer);current='';selected=null;
    body.classList.remove('rv-living');
    for(const layer of sky.children){layer.classList.remove('on');layer.replaceChildren()}
  }
  function show(el){
    if(!enabled||!el||!el.isConnected)return;
    const img=el.matches('img')?el:el.querySelector('img');
    const url=img?.currentSrc||img?.src;
    if(!url)return;
    selected=el;
    if(url===current&&body.classList.contains('rv-living')&&sky.querySelector('.on img')?.src===url)return;
    clearTimeout(timer);current=url;
    timer=setTimeout(async()=>{
      if(!enabled||url!==current||!selected?.isConnected)return;
      const art=new Image();art.alt='';art.src=url;
      const colors=await Promise.race([sample(url),new Promise(resolve=>setTimeout(resolve,900))]);
      if(!enabled||url!==current||!selected?.isConnected)return;
      const [h,k,s]=colors||[223,277,34];
      body.style.setProperty('--rv-a',h+' '+s+'%');
      body.style.setProperty('--rv-b',k+' '+s+'%');
      body.classList.add('rv-living');
      const old=sky.children[slot],next=sky.children[slot^=1];
      next.style.setProperty('--rv-a',h+' '+s+'%');
      next.style.setProperty('--rv-b',k+' '+s+'%');
      next.replaceChildren(art);
      old.classList.remove('on');next.classList.add('on');
    },100);
  }
  function setting(){
    const group=view.querySelector('.pref-options .sgrp:last-child');
    if(!group||group.querySelector('#rv-appearance'))return;
    const button=document.createElement('button');
    button.id='rv-appearance';button.className='srow';button.setAttribute('role','switch');
    const ar=['ar','dar'].includes(r.LANG),fr=r.LANG==='fr';
    button.innerHTML='<span class="ic">'+r.I.star+'</span><span class="tx"><b>'+(ar?'الواجهة الحيّة':fr?'Interface dynamique':'Living Interface')+'</b><small>'+(ar?'ألوان وحركة على حساب الفيلم':fr?'Couleurs et mouvement selon le film':'Match colors and motion to the movie')+'</small></span><i></i>';
    if(!r.I.star)button.firstElementChild.innerHTML=r.I.play;
    const update=()=>button.setAttribute('aria-checked',String(enabled));
    button.onclick=()=>{
      enabled=!enabled;update();
      try{localStorage.setItem(key,enabled?'on':'off')}catch{}
      if(!enabled)reset();else refresh();
    };
    update();group.prepend(button);
  }
  function refresh(){
    frame=0;setting();
    if(!enabled)return;
    if(selected?.isConnected&&selected.getClientRects().length&&selected.matches('.pc,.wc,.ci-row article,.rpp-now,.rpp-result'))return;
    if(document.activeElement?.matches('.pc,.wc')&&view.contains(document.activeElement)){show(document.activeElement);return}
    const candidates=view.querySelectorAll('.dh .bg,.ci-thumbs [aria-pressed=true],.ci-row article:first-child,.cfi.on,.pc img,.wc img');
    for(const el of candidates){
      if(el.getClientRects().length){show(el);return}
    }
    reset();
  }
  function request(){if(!frame)frame=requestAnimationFrame(refresh)}
  new MutationObserver(changes=>{
    if(changes.some(c=>c.type==='childList'||c.target.matches('.cfi,.ci-thumbs button,.dh .bg')))request();
  }).observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-pressed','src']});
  function interact(e){
    const el=e.target.closest?.(cards);
    if(el&&(view.contains(el)||el.closest('#rpp-lobby')))show(el);
  }
  document.addEventListener('focusin',interact);
  document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')interact(e)});
  document.addEventListener('pointerdown',interact,{passive:true});
  view.addEventListener('scroll',e=>{
    const rail=e.target;
    if(!enabled||!rail.matches?.('.ci-row,.rail,.shelf,.row'))return;
    clearTimeout(railTimer);
    railTimer=setTimeout(()=>{
      if(!rail.isConnected)return;
      const rect=rail.getBoundingClientRect(),center=rect.left+rect.width/2;
      let best,dist=Infinity;
      for(const card of rail.querySelectorAll('article,.pc,.wc')){
        const b=card.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-center);
        if(d<dist){dist=d;best=card}
      }
      show(best);
    },90);
  },{capture:true,passive:true});
  addEventListener('resize',()=>{selected=null;request()});
  request();
})();
