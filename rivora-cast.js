(() => {
  'use strict';
  const R=window.RV;
  if(!R) return;
  const {P,FB,ACC}=R;
  const tv=()=>window.RVTVLink?.isTV || window.RIVORA_TV===true;
  const tr=(ar,en,fr)=>['ar','dar'].includes(R.LANG)?ar:R.LANG==='fr'?fr:en;
  const tell=x=>P.open?R.ptoast(x):R.toast(x);
  const failure=()=>tell(tr('تعذّر الاتصال بالتلفاز','TV connection failed','Connexion TV impossible'));
  function native(){
    const c=window.Capacitor;
    if(c?.Plugins?.RivoraCast?.send)return c.Plugins.RivoraCast;
    if(c?.isPluginAvailable?.('RivoraCast')&&c.nativePromise)return {
      send:opts=>c.nativePromise('RivoraCast','send',opts),
      disconnect:()=>c.nativePromise('RivoraCast','disconnect',{})
    };
  }
  const valid=m=>m && Number.isSafeInteger(m.id) && m.id>0 &&
    (m.t==='movie'||(m.t==='tv'&&Number.isInteger(m.s)&&m.s>=0&&Number.isInteger(m.e)&&m.e>0));
  const ref=()=>FB.db.doc('users/'+ACC.uid);
  const current=()=>FB.auth?.currentUser?.uid;
  function panel(title,subtitle){
    R.sheet('<div style="padding:24px;display:grid;gap:14px" id="rv-cast"><h3>'+R.esc(title)+'</h3><p style="opacity:.78;line-height:1.6">'+R.esc(subtitle)+'</p></div>');
    return document.getElementById('rv-cast');
  }
  function action(box,label,fn,primary=false){
    const b=document.createElement('button');
    b.className='btn '+(primary?'p':'g');
    b.textContent=label;
    b.onclick=()=>{
      addEventListener('popstate',()=>Promise.resolve().then(fn).catch(failure),{once:true});
      history.back();
    };
    box.append(b);
    return b;
  }
  function direct(src){
    try {
      const u=new URL(src.url);
      return !src.nativeStream&&!src.viaTorrent&&!src.infoHash&&
        u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.')&&
        !/^[\d.]+$|\.(local|localhost)$/.test(u.hostname)&&!src.behaviorHints?.proxyHeaders;
    }catch{return false}
  }
  let webPass=false, connected=false, cancelWait=()=>{};
  async function choose(button){
    if(R.PLV()<1)return tell(R.t('premiumLocked')+' · '+R.t('castTv'));
    const m=P.meta,src=P.s,token=P.tok,owner=ACC.uid;
    const active=()=>P.open&&P.tok===token&&owner===ACC.uid;
    const ok=direct(src);
    const box=panel(R.t('castTv'),ok?
      tr('اختار التلفاز باش تكمل المشاهدة','Choose where to continue','Choisissez un écran'):
      tr('هاد المصدر خاصو تطبيق Rivora مفتوح فالتلفاز ومربوط بالحساب.','Open Rivora on a linked TV for this source.','Ouvrez Rivora sur une TV associée pour cette source.'));
    if(ok && native())action(box,'Google Cast',async()=>{
      if(!active())return;
      const mime=src.behaviorHints?.contentType||(/\.m3u8(\?|$)/i.test(src.url)?'application/x-mpegURL':'video/mp4');
      try{
        await native().send({url:src.url,title:m?.title||'Rivora',mime,ms:Math.round((R.V.currentTime||0)*1000)});
        connected=true;
        if(active()){R.V.pause();tell(R.t('castTv'))}
      }catch(e){if(e.message!=='cancel')failure()}
    },true);
    if(connected)action(box,tr('قطع البث','Disconnect Cast','Arrêter Cast'),async()=>{
      await native().disconnect();connected=false;
    });
    if(!native()&&(ok||(!src?.nativeStream&&!src?.viaTorrent&&/^http:\/\//i.test(src?.url)&&!/^http:\/\/(127\.|localhost|\[::1\])/i.test(src.url)))){
      // Keep browser picker inside the original user gesture.
      const b=action(box,'Cast / AirPlay',()=>{});
      b.onclick=()=>{webPass=true;try{button.click()}finally{webPass=false;history.back()}};
    }
    if(!valid(m)||!owner||!FB.db||current()!==owner){
      if(!box.querySelector('button'))box.querySelector('p').textContent=R.t('castNo');
      return;
    }
    const data=(await ref().get()).data()||{};
    if(!box.isConnected||!active())return;
    (data.tvs||[]).forEach((id,i)=>action(box,'Rivora TV · '+(i+1),()=>{
      if(!active())return;
      cancelWait();
      const doc=ref(),key=crypto.getRandomValues(new Uint32Array(4)).join('-');
      const media={t:m.t,id:m.id,s:m.s||0,e:m.e||0};
      const addon=P.a?.id;
      const req={key,media,at:Date.now(),position:Math.floor(R.V.currentTime||0),
        addon:typeof addon==='string'&&/^[\w.-]{1,128}$/.test(addon)?addon:''};
      const field='castTo_'+id,reply='castReply_'+id;
      tell(tr('وافق فالتلفاز باش تكمل','Accept on your TV','Confirmez sur la TV'));
      const timer=setTimeout(()=>{cancelWait();if(active())failure()},120000);
      const stop=doc.onSnapshot(s=>{
        const result=s.data()?.[reply];
        if(!active())return cancelWait();
        if(s.data()?.[field]?.key!==key)return;
        if(result?.key!==key)return;
        cancelWait();
        if(result.playing){R.V.pause();tell('Rivora TV ✓')}
        else failure();
      },()=>{cancelWait();failure()});
      cancelWait=()=>{clearTimeout(timer);stop();cancelWait=()=>{}};
      return doc.update({[field]:req}).catch(()=>{cancelWait();failure()});
    },true));
    if(window.RVTVLink?.linkSheet)action(box,'+ '+tr('ربط التلفاز','Link a TV','Associer une TV'),()=>window.RVTVLink.linkSheet());
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('#player [data-p="cast"]');
    if(!b||webPass||tv())return;
    e.preventDefault();e.stopImmediatePropagation();
    choose(b).catch(failure);
  },true);

  let subscription='',off,latest,receiving;
  function watch(){
    const id=current(),owner=ACC.uid,link=R.store.get('tvLink',null);
    const identity=tv()&&id&&owner&&FB.db&&R.PID&&link?.tv===id&&link.owner===owner?owner+'/'+id:'';
    if(subscription===identity)return;
    off?.();off=null;subscription=identity;latest=receiving=null;
    if(!identity)return;
    const doc=ref();
    off=doc.onSnapshot(s=>{
      const d=s.data(),req=d?.['castTo_'+id];
      if(!d?.tvs?.includes(id)||!req){latest=receiving=null;return}
      if(latest===req.key||!req.key||!valid(req.media)||!(Math.abs(Date.now()-req.at)<90000))return;
      latest=req.key;receiving=null;
      if(R.store.get('lastCast','')===latest)return;
      R.store.set('lastCast',latest);
      const live=()=>subscription===identity&&current()===id&&owner===ACC.uid&&latest===req.key&&
        R.PLV()>=1&&Math.abs(Date.now()-req.at)<120000;
      const reply=playing=>doc.update({['castReply_'+id]:{key:req.key,playing}}).catch(failure);
      if(!live()||document.querySelector('#layer.open,#gate.on,.rx-block,.rx-pop.in'))return reply(false);
      const m=req.media;
      R.details(m.t,m.id).then(d=>{
        if(!live()||R.gateOf(d,m.t)||!R.okItem(R.norm(d,m.t))||document.querySelector('#layer.open,#gate.on'))return reply(false);
        const box=panel(tr('نكملو المشاهدة هنا؟','Continue on this TV?','Continuer sur cette TV ?'),
          (d.name||d.title||'Rivora')+(m.t==='tv'?' · S'+m.s+' E'+m.e:''));
        action(box,tr('شغّل','Play','Lire'),async()=>{
          if(!live())return reply(false);
          const local=await R.buildMeta(m.t,m.id,m.s,m.e);
          if(!live()||!local.imdb)return reply(false);
          receiving={live,reply,position:req.position,key:R.pkey(m),old:P.tok};
          if(req.addon)await R.play(m.t,m.id,m.s,m.e,{auto:true,addon:req.addon});
          else R.openSources(local);
        },true).focus();
        action(box,tr('إلغاء','Cancel','Annuler'),()=>reply(false));
      }).catch(()=>reply(false));
    },()=>{subscription='';latest=receiving=null});
  }
  if(tv())setInterval(watch,2000);
  function receive(e){
    const r=receiving,v=R.V;
    if(!r||e.target!==v||!r.live()||!P.meta||P.tok===r.old||R.pkey(P.meta)!==r.key)return;
    if(e.type==='loadedmetadata'){
      if(Number.isFinite(r.position)&&r.position>=0&&r.position<v.duration){
        P.resumed=true;v.currentTime=r.position;
      }
    }else{receiving=null;r.reply(true)}
  }
  document.addEventListener('loadedmetadata',receive,true);
  document.addEventListener('playing',receive,true);
})();
