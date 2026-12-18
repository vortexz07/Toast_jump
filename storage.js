/* Toast Jump – Speicherstand (localStorage)
   SAVE_KEY: Fortschritt (Crunchies, Toasts, Spuren, freigeschaltete Level, Name, Modus, Bestzeiten)
   RUN_KEY:  das laufende Level, damit man nach dem Neuladen genau dort weitermachen kann */
const SAVE_KEY="toastjump.save.v1",RUN_KEY="toastjump.run.v1";
function newPid(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
function loadSave(){
  let d={coins:0,own:[1,0,0,0,0,0,0,0,0,0,0,0,0,0],skin:0,done:0,name:"",pid:"",trails:[0,0,0],trail:-1,dark:false,snow:true,best:{}};
  try{const j=JSON.parse(localStorage.getItem(SAVE_KEY));if(j&&typeof j=="object")d=Object.assign(d,j)}catch(e){}
  if(!Array.isArray(d.own))d.own=[1];
  while(d.own.length<14)d.own.push(0);
  d.own[0]=1;
  if(!Array.isArray(d.trails))d.trails=[0,0,0];
  if(!d.best||typeof d.best!="object")d.best={};
  if(!d.pid)d.pid=newPid();
  return d;
}
let S=loadSave();
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}};
save();

/* ---- Laufendes Level speichern / fortsetzen ---- */
function saveRun(){
  if(!playing||home||!T||T.fin||T.dead)return;
  try{
    localStorage.setItem(RUN_KEY,JSON.stringify({v:1,lv,gt,lt,runOn,hiY,
      T:{x:T.x,y:T.y,vx:T.vx,vy:T.vy,g:T.g,lx:T.lx,ly:T.ly,stick:T.stick>0?T.stick:0},
      on:T.on?SH.indexOf(T.on):-1,inT:T.inT?TS.indexOf(T.inT):-1,
      cp:{x:cp.x,y:cp.y,dx:cp.dx,h:cp.h?SH.indexOf(cp.h):-1},
      pl:SH.map(h=>h.pl?[h.t||0,h.gone?1:0]:0),ck:ck?SH.indexOf(ck):-1,ckp:SH.reduce((a,h,i)=>h.cpOn?a.concat(i):a,[])}));
  }catch(e){}
}
function clearRun(){try{localStorage.removeItem(RUN_KEY)}catch(e){}}
function loadRun(){
  try{const r=JSON.parse(localStorage.getItem(RUN_KEY));return r&&r.v==1&&LV[r.lv]&&r.T&&r.cp?r:null}catch(e){return null}
}
function restoreRun(r){
  try{
    lv=r.lv;build(lv);gt=r.gt;
    for(const h of SH)if(h.mv){h.x=h.bx+Math.sin(gt*.0014)*h.mv.a;h.ox=h.x}
    T={x:r.T.x,y:r.T.y,vx:r.T.vx,vy:r.T.vy,g:r.T.g,sq:0,lx:r.T.lx,ly:r.T.ly,inT:null,on:null,cool:0,stick:r.T.stick||0};
    if(r.on>=0&&SH[r.on])T.on=SH[r.on];
    if(r.inT>=0&&TS[r.inT])T.inT=TS[r.inT];
    cp={x:r.cp.x,y:r.cp.y,dx:r.cp.dx,h:r.cp.h>=0&&SH[r.cp.h]?SH[r.cp.h]:null};
    (r.pl||[]).forEach((v,i)=>{if(v&&SH[i]){SH[i].t=v[0];SH[i].gone=!!v[1]}});
    (r.ckp||[]).forEach(i=>{if(SH[i])SH[i].cpOn=true});ck=r.ck>=0&&SH[r.ck]?SH[r.ck]:null;
    lt=r.lt;runOn=!!r.runOn;hiY=r.hiY;idle=0;parts=[];CF=[];msg=0;
    cy=Math.min(T.y-H*.6,100-H);home=false;started=true;
    $("lvl").textContent="Level "+(lv+1);
    return true;
  }catch(e){return false}
}
function resumeScreen(){
  show('<div class="box"><h1>Willkommen zurück!</h1><p>Du warst in <b>Level '+(lv+1)+'</b> unterwegs. Möchtest du dort weitermachen?</p><button class="go" id="rs">Weiter</button><button class="go alt" id="rm">Zum Menü</button></div>');
  $("rs").onclick=()=>{hideOv();playing=true};
  $("rm").onclick=menu;
}
