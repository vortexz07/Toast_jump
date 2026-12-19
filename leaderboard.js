/* Toast Jump – Bestenliste
   Online: Das Spiel spricht mit /api (Netlify-Funktion in netlify/functions/api.mjs, Speicher: Netlify Blobs).
   Ohne diese Funktion (anderer Webspace, kein Internet) läuft das Spiel mit der lokalen Liste weiter
   und lädt gespeicherte Zeiten später automatisch hoch. */
const LB_API="/api";
const LB_KEY="toastjump.lb.v1",LBQ_KEY="toastjump.lbq.v1";
const JSONH={"Content-Type":"application/json"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---- lokale Liste (Fallback) ---- */
const lbLocal={
  all(){try{return JSON.parse(localStorage.getItem(LB_KEY))||{}}catch(e){return{}}},
  top(i){return(this.all()[i+1]||[]).slice(0,25)},
  add(i,e){const a=this.all(),l=a[i+1]||[];l.push(e);l.sort((x,y)=>x.t-y.t);a[i+1]=l.slice(0,25);try{localStorage.setItem(LB_KEY,JSON.stringify(a))}catch(x){}}
};

/* ---- Server-Zugriff ---- */
async function api(path,opt){
  const r=await fetch(LB_API+path,Object.assign({cache:"no-store"},opt||{}));
  if(r.status==409){const e=new Error("taken");e.taken=true;throw e}
  if(!r.ok)throw new Error("http "+r.status);
  return r.json();
}
const qGet=()=>{try{return JSON.parse(localStorage.getItem(LBQ_KEY))||[]}catch(e){return[]}};
const qSet=a=>{try{localStorage.setItem(LBQ_KEY,JSON.stringify(a.slice(-60)))}catch(e){}};
let flushing=false;
async function flushQueue(){
  if(flushing)return;const q=qGet();if(!q.length)return;
  flushing=true;const keep=[];
  for(const it of q){
    try{await api("/score",{method:"POST",headers:JSONH,body:JSON.stringify(it)})}
    catch(e){if(!e.taken)keep.push(it)}
  }
  qSet(keep);flushing=false;
}
/* Name reservieren: "taken", wenn ein anderer Spieler ihn schon hat. Ohne Server wird der Name akzeptiert. */
async function claimName(n){
  try{await api("/name",{method:"POST",headers:JSONH,body:JSON.stringify({n,p:S.pid})});return"ok"}
  catch(e){return e.taken?"taken":"ok"}
}
/* Bestzeiten, die schon auf dem Gerät liegen, einmalig in die Warteschlange legen */
function syncBest(){
  if(!S.name||S.lbSynced)return;
  const q=qGet();
  for(const k of Object.keys(S.best||{}))q.push({level:+k+1,n:S.name,t:S.best[k],p:S.pid});
  qSet(q);S.lbSynced=true;save();
}
/* Zeit eintragen. Gibt einen Text für die Anzeige zurück. */
async function submitTime(i,t){
  const e={n:S.name,t:Math.round(t),d:Date.now(),p:S.pid},top=lbLocal.top(i),isNew=!top.length||e.t<top[0].t;
  lbLocal.add(i,e);
  const it={level:i+1,n:e.n,t:e.t,p:e.p};
  try{
    const r=await api("/score",{method:"POST",headers:JSONH,body:JSON.stringify(it)});
    flushQueue();
    const pl=r.rank?" Platz "+r.rank+" von "+r.total+".":"";
    return r.improved?"🏆 Neue Bestzeit!"+pl:"Deine Bestzeit ist schneller."+pl;
  }catch(x){
    if(x.taken)return"Dieser Name gehört einem anderen Spieler. Die Zeit wurde nicht eingetragen.";
    const q=qGet();q.push(it);qSet(q);
    return(isNew?"🏆 Neue Bestzeit! ":"")+"Du bist offline. Die Zeit wird später hochgeladen.";
  }
}
async function board(i){
  S.lbLv=i;
  show('<div class="box lbs"><h1>🏆 Leaderboard</h1><div class="chips">'+LV.map((_,j)=>'<button class="chip'+(j==i?' on':'')+'" data-l="'+j+'">'+(j+1)+'</button>').join("")+'</div><p class="lbh" id="lbh">Level '+(i+1)+' · Top 25 nach Zeit</p><div class="rows" id="rows">Lädt…</div><button class="go alt" id="bk">Zurück</button></div>');
  document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>board(+b.dataset.l));
  $("bk").onclick=menu;
  const on=document.querySelector(".chip.on");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest",inline:"center"});
  const rows=$("rows");let list,online=true;
  try{if(qGet().length)await flushQueue();list=await api("/top?level="+(i+1))}catch(e){online=false;list=lbLocal.top(i)}
  if(S.lbLv!==i)return;
  $("lbh").textContent="Level "+(i+1)+" · Top 25 nach Zeit"+(online?"":" · offline (dieses Gerät)");
  if(!list.length){rows.textContent="Noch keine Zeiten. Schaffe das Level, um dich einzutragen!";return}
  rows.innerHTML=list.slice(0,25).map((d,k)=>'<div class="row'+(d.n==S.name?' me':'')+'"><span class="rk">'+(k<3?["🥇","🥈","🥉"][k]:k+1)+'</span><span class="nm">'+esc(d.n)+'</span><span class="tm">'+fmt(d.t)+'</span></div>').join("");
}
