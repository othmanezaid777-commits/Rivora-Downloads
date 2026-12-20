// Read existing account limits without selling plans, starting trials or changing account permissions.
(()=>{
const RV=window.RV,{ACC,FB}=RV,DAY=86400000;
const tms=v=>v&&v.toMillis?v.toMillis():+v||0;
async function compute(uid, d) {
  const now = Date.now(); const cand = [];
  if (!uid) { ACC.plan = 'free'; ACC.planUntil = 0; ACC.planSrc = ''; return; }
  d = d || {};
  ACC.partiesUsed = +d.partiesUsed || 0;
  const trial=+d.trialUntil||0;
  if (trial > now) cand.push({ lv: 'premium', until: trial, src: 'trial' });
  const legacy = d.plan === 'premium' && !d.planUntil && d.premiumUntil ? d.premiumUntil : 0;
  if (RV.LV[d.plan] > 0) { const u = +d.planUntil || legacy || 0; if (!u || u > now) cand.push({ lv: d.plan, until: u, src: 'admin' }); }
  else if (d.premiumUntil > now) cand.push({ lv: 'premium', until: d.premiumUntil, src: 'admin' });
  const rev = +d.revokedAt || 0;
  try {
    (await FB.db.collection(`users/${uid}/claims`).get()).forEach(x => {
      const c = x.data(), at = tms(c.at); if (!(c.days > 0) || at <= rev) return;
      const u = at + c.days * DAY; if (u > now) cand.push({ lv: c.plan && RV.LV[c.plan] ? c.plan : 'premium', until: u, src: c.src === 'c' ? 'code' : 'gift' });
    });
  } catch (e) {}
  cand.sort((a, b) => (RV.LV[b.lv] - RV.LV[a.lv]) || ((b.until || 9e15) - (a.until || 9e15)));
  const best = cand[0];
  ACC.plan = best ? best.lv : 'free'; ACC.planUntil = best ? best.until : 0; ACC.planSrc = best ? best.src : '';
  ACC.trialUntil = trial; ACC.trialUsed = !!trial;
  try { RV.store.set('plan', ACC.plan); } catch (e) {}
}

async function refresh(){
 if(!ACC.uid||!FB.ready)return;
 const uid=ACC.uid;
 const doc=await FB.db.doc('users/'+uid).get();
 if(uid===ACC.uid)await compute(uid,doc.data());
}
window.RVH=window.RVH||{};
window.RVH.account=(u,d)=>compute(u.uid,d);
window.RVP={refresh,plansSheet:()=>{},partyRules:()=>({can:RV.PLV()>=2,people:RV.PLV()>=3?20:2,parties:RV.PLV()>=3?Infinity:5,used:ACC.partiesUsed||0})};
})();
