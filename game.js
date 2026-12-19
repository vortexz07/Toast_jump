/* Toast Jump – Spiel (Gameplay, Levels, Shop, Menüs) */
const W=360,$=id=>document.getElementById(id),cv=$("c"),ctx=cv.getContext("2d"),wrap=$("wrap");
const SK=[{n:"Normaler Toast"},{n:"Nutella-Toast",c:"#5b2b15",h:"rgba(255,255,255,.2)"},{n:"Marmeladen-Toast",c:"#c21e32",h:"rgba(255,255,255,.5)",seeds:1},{n:"Honig-Toast",c:"#f0a020",h:"rgba(255,255,255,.55)"},{n:"Party-Hut-Toast",hat:1},{n:"Weihnachts-Toast",santa:1},{n:"Cooler Toast",shades:1},{n:"Spiegelei-Toast",egg:1},{n:"Pizza-Toast",pizza:1},{n:"Guacamole-Toast",guac:1},{n:"Super-Toast",hero:1},{n:"Rainbow-Toast",rainbow:1},{n:"Käse-Toast",cheese:1},{n:"Verschimmelter Toast",mold:1}];
const SHOP=[1,2,3,6,7,8,9,10,11,12],PR=i=>i<4?100:i==11?1000:400,CD={release26:[4,"Party-Hut-Toast"],christmas26:[5,"Weihnachts-Toast"]},TR=[{n:"Konfetti-Spur"},{n:"Schneeflocken-Spur"},{n:"Rote Spur"}];
const LV=[{n:10,k:1,t:0,sp:.15,r:50},{n:14,k:2,t:1,sp:.25,r:50},{n:18,k:2,t:1,sp:.3,r:50},{n:22,k:3,t:2,sp:.35,r:50},{n:26,k:3,t:2,sp:.4,r:50},{n:30,k:3,t:3,sp:.45,r:75,o:1},{n:34,k:4,t:3,sp:.5,r:100,o:1},{n:38,k:4,t:4,sp:.55,r:125,o:1},{n:42,k:5,t:4,sp:.6,r:150,o:1},{n:46,k:5,t:5,sp:.65,r:200,o:1},{n:50,k:6,t:5,sp:.66,r:225,o:2},{n:54,k:6,t:5,sp:.68,r:250,o:2},{n:58,k:7,t:6,sp:.7,r:275,o:2},{n:62,k:7,t:6,sp:.72,r:300,o:2},{n:66,k:8,t:7,sp:.74,r:325,o:2},{n:70,k:8,t:7,sp:.76,r:350,o:2},{n:74,k:9,t:8,sp:.78,r:375,o:2},{n:78,k:9,t:8,sp:.8,r:400,o:2},{n:82,k:10,t:9,sp:.82,r:450,o:2},{n:86,k:10,t:9,sp:.85,r:500,o:2}];

let sc=1,H=640,dpr=1,T,cp,B,SH,SP,TS,KT,KN,lv=0,playing=false,started=false,drag=null,last=0,gt=0,cy=0,msg=0,parts=[],goalY=0,lt=0,runOn=false,hiY=0,msgT="Autsch!",idle=0,ck=null,SN=[],OC=document.createElement("canvas");OC.width=OC.height=240;

function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fit(){
  dpr=window.devicePixelRatio||1;
  const w=Math.min(wrap.clientWidth,520),h=wrap.clientHeight;
  cv.style.width=w+"px";cv.style.height=h+"px";cv.width=w*dpr;cv.height=h*dpr;sc=w/W;H=h/sc;
}
function build(i){
  const d=LV[i],R=rng(i*977+13),R2=rng(i*131+7),n=d.n;
  B=[{x:-100,y:0,w:W+200,h:400,fl:1}];SH=[];SP=[];TS=[];KT=[];KN=[];
  const role=Array(n+1).fill("n");
  (d.o==2?[.12,.24,.36,.48,.6,.72,.84]:d.o?[.18,.34,.5,.66,.82]:[.3,.58,.85]).map(f=>Math.round(n*f)).forEach((k,j)=>role[k]=["mv","kn","bl"][(i+j)%3]);
  const pick=(c,r)=>{for(let g=0,m=0;m<c&&g<300;g++){const k=2+Math.floor(R()*(n-3));if(role[k]=="n"&&role[k-1]=="n"&&role[k+1]=="n"){role[k]=r;m++}}};
  pick(d.t,"t");pick(d.k,"k");
  let y=0,px=W/2;
  for(let k=1;k<=n;k++){
    const pr=role[k-1];
    let dy=105+R()*45+Math.min(i,14)*3,x=px+(R()-.5)*300,w=Math.max(70,126-i*7-R()*14);
    if(pr=="k"){dy=330;x=px+(R()-.5)*30}
    else if(pr=="t"){dy=260+R()*80;x=px+(R()<.5?-1:1)*(70+R()*70)}
    else if(pr=="kn")dy=160;else if(pr=="bl")dy=170;
    if(pr!="k"&&pr!="t"){dy=Math.min(dy,145);x=Math.max(px-90,Math.min(px+90,x))}
    if(role[k]=="k"||role[k]=="t"||pr=="k")w=Math.max(w,130);
    if(role[k]=="mv")w=Math.min(w,100);
    if(k==n){w=150;x=W/2}
    x=Math.max(w/2+8,Math.min(W-w/2-8,x));
    if(pr=="bl"){const cx=x<W/2?x+75:x-75;B.push({x:Math.max(0,Math.min(W-90,cx-45)),y:y-dy/2-15,w:90,h:30,bk:k%3})}
    const py=y;y-=dy;
    const h={x,y,w,bx:x,ox:x,goal:k==n,r:role[k],pr};
    if(role[k]=="mv"){h.bx=h.x=h.ox=W/2+(R()-.5)*40;h.mv={a:Math.min(80,(W-w-16)/2)}}
    if(role[k]=="k")KT.push({x,y});
    if(role[k]=="t")TS.push({x,y,sh:0});
    if(role[k]=="kn")KN.push({y:y-86,p:R()*6,r:W/2-60});
    if(role[k]=="n"&&pr=="n"&&k<n&&w>=(i>=5?66:88)&&R()<d.sp){const l=Math.min(36+R()*14,i>=5?w-40:99);h.sp=[{a:R()<.5?6:w-6-l,l}]}
    if(i==4&&k==17&&h.sp){h.sp[0].a=6;h.sp[0].l=24}
    if(i==6&&k==27&&h.sp)h.sp=[];
    if(role[k]=="n"&&pr=="n"&&k<n&&!h.sp){const q=R2();let c=0;if(i>=1&&q<(c+=.09))h.hn=1;else if(i>=1&&q<(c+=.09))h.so=1;else if(i>=2&&w>=66&&q<(c+=.09))h.pl=1;else if(i>=3&&w>=66&&q<(c+=.09))h.st=1}
    SH.push(h);px=x;
  }
  SH.forEach((h,j)=>{
    if(h.sp&&h.sp.length){const l=Math.min(h.sp[0].l,36),left=h.sp[0].a<=6.5;h.w=Math.max(h.w,130);h.sp=[{a:left?6:h.w-6-l,l}];if(j>0&&(SH[j-1].st||SH[j-1].pl))h.sp=[]}
    if(h.pl||h.st)h.w=Math.max(h.w,96);
    h.bx=h.x=h.ox=Math.max(h.w/2+8,Math.min(W-h.w/2-8,h.x));
  });
  const ens=(f,lvl,cnt)=>{if(i<lvl)return;const ok=h=>h.r=="n"&&h.pr!="k"&&h.pr!="t"&&!h.goal&&!h.sp&&!h.pl&&!h.st&&h.w>=66;while(SH.filter(h=>h[f]).length<cnt){let el=SH.filter(h=>ok(h)&&!h.hn&&!h.so);if(!el.length&&!SH.some(h=>h[f]))el=SH.filter(ok);if(!el.length)break;const h=el[Math.floor(R2()*el.length)];h.hn=h.so=0;h[f]=1}};const xn=i>=10?1+Math.floor((i-6)/4):1;ens("pl",2,xn);ens("st",3,xn);ens("hn",1,1);ens("so",1,1);
  {const el=SH.filter(h=>(h.r=="n"||h.r=="kn"||h.r=="bl")&&!h.goal&&!h.sp&&!h.pl&&!h.st&&!h.hn&&!h.so);let py=0;[.33,.66,.99].forEach((f,j)=>{const t=y*f;let b=null;for(const h of el)if(!h.cpn&&h.y<py-100&&(!b||Math.abs(h.y-t)<Math.abs(b.y-t)))b=h;if(b){b.cpn=j+1;py=b.y}})}
  goalY=y;
}
function startLevel(i){
  lv=i;build(i);T={x:W/2,y:0,vx:0,vy:0,g:true,sq:0,lx:0,ly:-.3,inT:null,on:null,cool:0};cp={x:W/2,y:0,h:null,dx:0};
  parts=[];CF=[];gt=0;lt=0;runOn=false;hiY=0;msgT="Autsch!";idle=0;ck=null;cy=100-H;playing=true;started=true;home=false;hideOv();$("lvl").textContent="Level "+(i+1);hud();
}
function hud(){$("co").innerHTML="<i class=cr></i> "+S.coins;$("hh").textContent=Math.max(0,Math.round(-T.y/20))+" / "+Math.round(-goalY/20)+" m";$("tm").textContent=fmt(lt)}
function crumbs(n){for(let i=0;i<n;i++)parts.push({x:T.x+(Math.random()-.5)*40,y:T.y-4,vx:(Math.random()-.5)*4,vy:-Math.random()*4,l:1,c:Math.random()<.5?"#d79a4a":"#5b2b15"})}
function die(){msg=60;msgT="Autsch!";T.x=cp.h?cp.h.x+cp.dx:cp.x;T.y=cp.y;T.vx=T.vy=0;T.g=true;T.on=cp.h;T.inT=null;T.cool=0}
function land(h){
  const pvx=T.vx;T.vx=T.vy=0;T.g=true;T.sq=1;T.lx=0;T.ly=-.3;T.on=(h.mv||h.pl||h.st||h.so)?h:null;hiY=Math.min(hiY,T.y);if(h.st&&hot()){kill("burn");return}if(h.so)T.vx=pvx*.5;if(h.hn)T.stick=60;
  for(const p of h.sp||[]){const x0=h.x-h.w/2+p.a;if(T.x+16>x0&&T.x-16<x0+p.l){die();return}}
  crumbs(7);
  if(T.y<=cp.y&&!h.pl&&!h.st)cp={x:T.x,y:T.y,h:h.mv?h:null,dx:T.x-h.x};
  if(h.cpn&&!h.cpOn){h.cpOn=true;ck=h;msg=100;msgT="Checkpoint "+h.cpn+"/3"}
  if(h.goal)finish(h);
}
let CF=[];
function finish(h){T.fin={h,t:0,x0:T.x,y0:T.y};T.g=false;T.on=null;T.vx=T.vy=0;T.sc=1;T.rot=0;drag=null}
function fin(s){
  const f=T.fin,h=f.h;f.t+=s;
  if(f.t<75){
    const p=f.t/75,e=p*p*(3-2*p);
    T.x=f.x0+(h.x-f.x0)*e;T.y=f.y0+(h.y-26-f.y0)*e;T.rot=p*p*12;T.sc=1-p*.9;T.lx=0;T.ly=-.3;
    parts.push({x:h.x+(Math.random()-.5)*60,y:h.y-46+(Math.random()-.5)*90,vx:(h.x-T.x)*.02,vy:0,l:.7,c:"#b58cff"});
  }else if(!f.c){
    f.c=1;T.hide=1;
    for(let i=0;i<140;i++)CF.push({x:h.x,y:h.y-46,vx:(Math.random()-.5)*14,vy:-4-Math.random()*11,a:Math.random()*6,va:(Math.random()-.5)*.5,l:150+Math.random()*60,c:["#e63946","#f4a261","#ffd23f","#2a9d8f","#4cc9f0","#b5179e","#ffffff"][i%7]});
  }else if(f.t>185)win();
  for(const q of parts){q.x+=q.vx*s;q.y+=q.vy*s;q.l-=.03*s}parts=parts.filter(q=>q.l>0);
  cy+=((h.y-H*.6)-cy)*Math.min(1,.08*s);cy=Math.min(cy,100-H);
}
function conf(s){if(!SN.length)for(let i=0;i<70;i++)SN.push({x:Math.random()*W,y:Math.random()*H,r:1.4+Math.random()*2.4,v:.25+Math.random()*.7,p:Math.random()*6});if(S.snow!==false)for(const f of SN){f.y+=f.v*s;f.p+=.02*s;f.x+=Math.sin(f.p)*.35*s;if(f.y>H+8){f.y=-8;f.x=Math.random()*W}}for(const q of CF){q.vy+=.28*s;q.vx*=.99;q.x+=q.vx*s;q.y+=q.vy*s;q.a+=q.va*s;q.l-=s}CF=CF.filter(q=>q.l>0)}
function win(){
  playing=false;clearRun();$("tm").style.display="none";const rw=Math.min(500,LV[lv].r);S.coins+=rw;S.done=Math.max(S.done,lv+1);const prevB=S.best[lv],isB=prevB==null||lt<prevB;if(isB)S.best[lv]=Math.round(lt);save();hud();
  const last=lv>=LV.length-1;
  $("ov").innerHTML='<div class="box"><h1>'+(last?"Alle Level geschafft!":"Level "+(lv+1)+" geschafft!")+'</h1><p><b>Zeit: '+fmt(lt)+'</b><br>'+(isB?"🏆 Neue Bestzeit!":"Bestzeit: "+fmt(prevB))+'<br><b>+'+rw+' Crunchies!</b> Du hast jetzt '+S.coins+' <i class=cr></i>. Im Menü kannst du neue Toasts kaufen.</p><p id="sb" class="sbm">Trage Zeit ein…</p>'+(last?'':'<button class="go" id="nx">Level '+(lv+2)+'</button>')+'<button class="go alt" id="me">Menü</button></div>';
  $("ov").style.display="flex";if(!last)$("nx").onclick=()=>startLevel(lv+1);$("me").onclick=()=>menu();submitTime(lv,lt).then(r=>{const e=$("sb");if(e)e.textContent=r});
}
let home=true;
function show(html,hm){msg=0;if(shopTimer){clearInterval(shopTimer);shopTimer=0}const o=$("ov");o.className=hm?"home":"";o.innerHTML=html;o.style.display="flex";$("hud").style.display="none";$("tm").style.display="none";playing=false}
function hideOv(){$("ov").style.display="none";$("hud").style.display="flex";$("tm").style.display=runOn?"block":"none"}
function bind(fn){document.querySelectorAll(".slot").forEach(b=>{const i=+b.dataset.i,c=b.querySelector("canvas").getContext("2d");c.save();c.translate(48,94);c.scale(1.05,1.05);toast(c,SK[i],1,1,0,-.3);c.restore();b.onclick=()=>fn(i)})}
let shopTimer=0;
const dayKey=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const untilMidnight=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n};
function daily(){const r=rng(dayKey()),pool=SHOP.slice(),out=[];while(out.length<3&&pool.length)out.push(pool.splice(Math.floor(r()*pool.length),1)[0]);return out}
const GT='<svg class="lkv" viewBox="0 0 120 100"><path d="M16 38C4 34 4 12 26 9H94C116 12 116 34 104 38V82C104 90 100 94 92 94H28C20 94 16 90 16 82Z" fill="#8c8c8c" stroke="#2a2a2a" stroke-width="5" stroke-linejoin="round"/><text x="60" y="76" text-anchor="middle" font-size="40" font-weight="900" fill="#4a4a4a" font-family="Fraunces,Georgia,serif">???</text></svg>';
const GB='<svg class="lkv" viewBox="0 0 100 110"><path d="M30 26L22 10L40 20L50 8L60 20L78 10L70 26C92 44 96 80 80 100C66 108 34 108 20 100C4 80 8 44 30 26Z" fill="#8c8c8c" stroke="#2a2a2a" stroke-width="5" stroke-linejoin="round"/><path d="M30 30Q50 40 70 30" fill="none" stroke="#2a2a2a" stroke-width="6" stroke-linecap="round"/><text x="50" y="88" text-anchor="middle" font-size="52" font-weight="900" fill="#4a4a4a" font-family="Fraunces,Georgia,serif">?</text></svg>';
function trailIcon(c,i,w,h){
  const cl=["#e63946","#f4a261","#ffd23f","#2a9d8f","#4cc9f0","#b5179e","#ffffff"];
  for(let k=0;k<16;k++){
    const t=k/15,x=w*(.1+.8*t),y=h*(.7-.4*t)+Math.sin(k*1.9)*h*.07;
    if(i==0){c.save();c.translate(x,y);c.rotate(k*1.3);c.fillStyle=cl[k%7];c.fillRect(-w*.03,-w*.02,w*.06,w*.04);c.restore()}
    else if(i==1){c.fillStyle="#fff";c.strokeStyle="#9fc3e0";c.lineWidth=1;c.beginPath();c.arc(x,y,w*(.015+.03*t),0,6.3);c.fill();c.stroke()}
    else{c.fillStyle=k%2?"#e0242f":"#ff5a5f";c.globalAlpha=.35+.65*t;c.beginPath();c.arc(x,y,w*(.02+.04*t),0,6.3);c.fill();c.globalAlpha=1}
  }
}
function reveal(kind,fin){
  show('<div class="box"><h1>'+(kind=="t"?"Lucky Toast":"Lucky Aura Bag")+'</h1><canvas id="rv" width="144" height="150"></canvas><p id="rn"><b>…</b></p><button class="go" id="ok" disabled>Super!</button></div>');
  const c=$("rv").getContext("2d"),pool=kind=="t"?SK:TR,ids=kind=="t"?SK.map((_,i)=>i).filter(i=>i!=4&&i!=5&&i!=13):TR.map((_,i)=>i);let n=0;
  const tick=()=>{
    n++;const last=n>=14,i=last?fin:ids[Math.floor(Math.random()*ids.length)];
    c.clearRect(0,0,144,150);c.save();
    if(kind=="t"){c.translate(72,138);c.scale(1.5,1.5);toast(c,SK[i],1,1,0,-.3)}else trailIcon(c,i,144,150);
    c.restore();
    $("rn").innerHTML=last?"<b>"+pool[i].n+"!</b>":"<b>…</b>";
    if(last){$("ok").disabled=false;return}
    setTimeout(tick,60+n*14);
  };
  tick();$("ok").onclick=()=>shop();
}
function shop(note){
  const d=daily(),dk=dayKey(),pr=i=>PR(i)+' <i class=cr></i>';
  show('<div class="box"><h1>Shop</h1><p><b>Dein Guthaben: '+S.coins+' <i class=cr></i></b></p><div class="srow">'+d.map(i=>'<button class="sc" data-i="'+i+'"><canvas width="96" height="100"></canvas><br>'+SK[i].n+'<br>'+(S.own[i]?"Gekauft":pr(i))+'</button>').join("")+'</div><div class="rf" id="rf"></div>'+(note?'<p class="sn"><b>'+note+'</b></p>':'')+'<div class="lrow"><button class="sc lk" id="lt"><span class="lh">Lucky Toast</span>'+GT+'<span class="pr">500 <i class=cr></i></span></button><button class="sc lk" id="la"><span class="lh">Lucky Aura Bag</span>'+GB+'<span class="pr">500 <i class=cr></i></span></button></div><button class="go alt" id="bk">Zurück</button></div>');
  document.querySelectorAll(".srow .sc").forEach(b=>{
    const i=+b.dataset.i,c=b.querySelector("canvas").getContext("2d");c.save();c.translate(48,94);c.scale(1.05,1.05);toast(c,SK[i],1,1,0,-.3);c.restore();
    b.onclick=()=>{
      if(S.own[i])shop(SK[i].n+" gehört dir schon.");
      else if(S.coins>=PR(i)){S.coins-=PR(i);S.own[i]=1;S.skin=i;save();hud();shop(SK[i].n+" gekauft!")}
      else shop("Zu wenig Crunchies. Schaffe Level, um mehr zu verdienen.");
    };
  });
  $("lt").onclick=()=>{
    const un=SK.map((_,i)=>i).filter(i=>!S.own[i]&&i!=4&&i!=5&&i!=13);
    if(!un.length)return shop("Du besitzt schon alle Toasts, die man ziehen kann!");
    if(S.coins<500)return shop("Zu wenig Crunchies. Der Lucky Toast kostet 500.");
    S.coins-=500;const rest=un.filter(i=>i!=11);let w;if(un.includes(11)&&(!rest.length||Math.random()<.05))w=11;else w=rest[Math.floor(Math.random()*rest.length)];S.own[w]=1;S.skin=w;save();hud();reveal("t",w);
  };
  $("la").onclick=()=>{
    const un=TR.map((_,i)=>i).filter(i=>!S.trails[i]);
    if(!un.length)return shop("Du hast schon alle Spuren!");
    if(S.coins<500)return shop("Zu wenig Crunchies. Die Lucky Aura Bag kostet 500.");
    S.coins-=500;const w=un[Math.floor(Math.random()*un.length)];S.trails[w]=1;S.trail=w;save();hud();reveal("a",w);
  };
  $("bk").onclick=menu;
  const rf=$("rf"),tick=()=>{
    const r=untilMidnight();if(dayKey()!=dk){shop();return}
    const t=Math.floor(r/1000);rf.textContent="Refresh in "+[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,"0")).join(":")+" Std.";
  };
  tick();shopTimer=setInterval(tick,1000);
}
function inv(){
  const own=SK.map((_,i)=>i).filter(i=>S.own[i]),tr=TR.map((_,i)=>i).filter(i=>S.trails[i]);
  show('<div class="box"><h1>Inventar</h1><p>Tippe auf einen Toast, um ihn auszuwählen.'+(own.length<2?' Neue Toasts kaufst du im Shop.':'')+'</p><div class="grid">'+own.map(i=>'<button class="slot'+(i==S.skin?' on':'')+'" data-i="'+i+'"><canvas width="96" height="100"></canvas><br>'+SK[i].n+'<br>'+(i==S.skin?"Ausgewählt":"Auswählen")+'</button>').join("")+'</div><p><b>Spuren</b></p><div class="grid"><button class="tcard'+(S.trail<0?' on':'')+'" data-t="-1"><canvas width="96" height="100"></canvas><br>Keine Spur<br>'+(S.trail<0?"Ausgewählt":"Auswählen")+'</button>'+tr.map(i=>'<button class="tcard'+(i==S.trail?' on':'')+'" data-t="'+i+'"><canvas width="96" height="100"></canvas><br>'+TR[i].n+'<br>'+(i==S.trail?"Ausgewählt":"Auswählen")+'</button>').join("")+'</div>'+(tr.length?'':'<p>Spuren bekommst du aus der Lucky Aura Bag im Shop.</p>')+'<button class="go alt" id="bk">Zurück</button></div>');
  bind(i=>{S.skin=i;save();inv()});
  document.querySelectorAll(".tcard").forEach(b=>{
    const t=+b.dataset.t,c=b.querySelector("canvas").getContext("2d");
    if(t>=0)trailIcon(c,t,96,100);else{c.strokeStyle="#8f7a63";c.lineWidth=4;c.lineCap="round";c.beginPath();c.moveTo(30,70);c.lineTo(66,30);c.moveTo(66,70);c.lineTo(30,30);c.stroke()}
    b.onclick=()=>{S.trail=t;save();inv()};
  });
  $("bk").onclick=menu;
}
function levels(){
  show('<div class="box"><h1>Level</h1><p>Level 1 bis 5 geben 50 <i class=cr></i>, danach 75 bis 500 <i class=cr></i> (maximal 500 pro Level).</p><div class="lv">'+LV.map((_,i)=>'<button class="lb" data-l="'+i+'"'+(i>S.done?' disabled':'')+'>'+(i>S.done?"🔒":i+1)+'</button>').join("")+'</div><button class="go alt" id="bk">Zurück</button></div>');
  document.querySelectorAll(".lb").forEach(b=>b.onclick=()=>startLevel(+b.dataset.l));
  $("bk").onclick=menu;
}
function askName(note){
  show('<div class="box"><h1>Willkommen!</h1><p>Wie möchtest du heißen? Unter diesem Namen stehst du auf dem Leaderboard.</p><input id="nm" class="nmi" maxlength="14" placeholder="Dein Name" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Name"><p id="ne">'+(note||"")+'</p><button class="go" id="ok">Los geht’s</button></div>');
  const go=async()=>{const v=$("nm").value.trim().replace(/\s+/g," ");if(v.length<2){$("ne").textContent="Bitte mindestens 2 Zeichen.";return}$("ok").disabled=true;$("ne").textContent="Prüfe Namen…";const r=await claimName(v);$("ok").disabled=false;if(r=="taken"){$("ne").textContent="Dieser Name ist schon vergeben. Wähle einen anderen.";return}S.name=v;save();syncBest();flushQueue();menu()};
  $("ok").onclick=go;$("nm").onkeydown=e=>{if(e.key=="Enter")go()};
}
function applyTheme(){document.body.classList.toggle("dk",!!S.dark)}
function settings(){
  show('<div class="box"><h1>Einstellungen</h1><p>Darstellung</p><div class="grid"><button class="slot'+(!S.dark?' on':'')+'" id="m0"><span class="mi">☀️</span><br>Heller Modus</button><button class="slot'+(S.dark?' on':'')+'" id="m1"><span class="mi">🌙</span><br>Dark Modus</button></div><p>Schneeflocken</p><div class="grid"><button class="slot'+(S.snow!==false?' on':'')+'" id="s1"><span class="mi">❄️</span><br>Schnee an</button><button class="slot'+(S.snow===false?' on':'')+'" id="s0"><span class="mi">🚫</span><br>Schnee aus</button></div><button class="go alt" id="bk">Zurück</button></div>');
  $("s1").onclick=()=>{S.snow=true;save();settings()};
  $("s0").onclick=()=>{S.snow=false;save();settings()};
  $("m0").onclick=()=>{S.dark=false;save();applyTheme();settings()};
  $("m1").onclick=()=>{S.dark=true;save();applyTheme();settings()};
  $("bk").onclick=menu;
}
function showIndex(){
  const card=i=>'<div class="slot ix" data-i="'+i+'"><canvas width="96" height="100"></canvas><br>'+SK[i].n+'<br>'+(S.own[i]?"Freigeschaltet ✓":(i==13?"Geheim":i==4||i==5?"Nur per Code":PR(i)+" <i class=cr></i> im Shop"))+'</div>';
  show('<div class="box"><h1>Index</h1><p>Alle Toasts im Spiel.</p><p><b>Kaufbare Toasts</b></p><div class="grid">'+[0,1,2,3,6,7,8,9,10,11,12].map(card).join("")+'</div><p><b>Code-Toasts</b></p><div class="grid">'+[4,5].map(card).join("")+'</div><p><b>Geheime Toasts</b></p><div class="grid">'+[13].map(card).join("")+'</div><button class="go alt" id="bk">Zurück</button></div>');
  document.querySelectorAll(".slot").forEach(b=>{const i=+b.dataset.i,c=b.querySelector("canvas").getContext("2d");c.save();c.translate(48,94);c.scale(1.05,1.05);toast(c,SK[i],1,1,0,-.3);c.restore();if(!S.own[i]){c.globalCompositeOperation="source-atop";c.fillStyle="rgba(20,10,5,.78)";c.fillRect(0,0,96,100)}});
  $("bk").onclick=menu;
}
function menu(){
  clearRun();home=true;started=false;build(0);T={x:W/2,y:0,vx:0,vy:0,g:true,sq:0,lx:0,ly:-.3,inT:null,on:null,cool:0};cp={x:W/2,y:0,h:null,dx:0};parts=[];CF=[];cy=-H*.4;
  show('<div class="hm"><h1 class="ttl">Toast Jump</h1><div class="top"><span class="pill" id="hc"><i class=cr></i> '+S.coins+'</span><button class="gear" id="bg" aria-label="Einstellungen"><svg width="26" height="26" viewBox="0 0 24 24"><path fill="#fff" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg></button></div><button class="side l" id="bs"><svg class="ic" viewBox="0 0 64 64"><path d="M12 26C5 24 5 11 18 9H46C59 11 59 24 52 26V50C52 54 50 57 46 57H18C14 57 12 54 12 50Z" fill="#f3d9a6" stroke="#8a5a2b" stroke-width="3.5" stroke-linejoin="round"/><path d="M17 27V50C17 52 18 52 19 52H45C46 52 47 52 47 50V27C54 25 54 14 44 14H20C10 14 10 25 17 27Z" fill="none" stroke="#e7bd78" stroke-width="3" stroke-linejoin="round"/></svg><span>Shop</span></button><button class="side r" id="bi"><svg class="ic" viewBox="0 0 64 64"><path d="M20 22C14 20 15 8 25 7H39C49 8 50 20 44 22V30H20Z" fill="#f3d9a6" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M12 60C4 50 6 36 16 29C22 26 42 26 48 29C58 36 60 50 52 60Z" fill="#c98a43" stroke="#6b3f1d" stroke-width="3.5" stroke-linejoin="round"/><path d="M17 31C26 35 38 35 47 31" fill="none" stroke="#6b3f1d" stroke-width="3" stroke-linecap="round"/><rect x="42" y="42" width="12" height="13" rx="4" fill="#e0a45e" stroke="#6b3f1d" stroke-width="2.5"/><path d="M16 44C17 38 20 35 24 34" fill="none" stroke="#e8b878" stroke-width="3" stroke-linecap="round"/></svg><span>Inventar</span></button><button class="idx" id="bx"><svg class="ic" viewBox="0 0 64 64"><path d="M3 15V52Q18 46 32 53Q46 46 61 52V15" fill="#d9944a" stroke="#6b3f1d" stroke-width="3" stroke-linejoin="round"/><path d="M7 14Q19 10 31 17V50Q19 44 7 47Z" fill="#f7e8c0" stroke="#6b3f1d" stroke-width="3" stroke-linejoin="round"/><path d="M57 14Q45 10 33 17V50Q45 44 57 47Z" fill="#f7e8c0" stroke="#6b3f1d" stroke-width="3" stroke-linejoin="round"/><path d="M12 22Q18 20 25 24M12 30Q18 28 25 32M39 24Q46 20 52 22M39 32Q46 28 52 30" fill="none" stroke="#c9a060" stroke-width="2.5" stroke-linecap="round"/></svg><span>Index</span></button><div class="pw"><button class="play" id="bp"><svg width="30" height="30" viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z" fill="#fff"/></svg>Play</button><button class="lbb" id="bl">🏆 Leaderboard</button></div><div class="cm" id="cm"></div><div class="code"><input id="ci" placeholder="Code eingeben" maxlength="20" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Code"><button id="cc">Claim</button></div></div>',1);
  $("bs").onclick=()=>shop();$("bi").onclick=inv;$("bp").onclick=levels;$("bx").onclick=showIndex;$("bg").onclick=settings;$("bl").onclick=()=>board(S.lbLv==null?Math.min(S.done,LV.length-1):S.lbLv);
  const ci=$("ci"),cc=$("cc"),m=$("cm");
  ci.oninput=()=>{cc.style.display=ci.value.trim()?"block":"none";m.textContent=""};
  cc.onclick=()=>{
    const cd=CD[ci.value.trim().toLowerCase()];if(cd){
      if(S.own[cd[0]])m.textContent="Diesen Code hast du schon eingelöst.";
      else{S.own[cd[0]]=1;S.skin=cd[0];save();m.textContent=cd[1]+" bekommen! Er ist ausgewählt."}
      ci.value="";cc.style.display="none";
    }else m.textContent="Dieser Code ist ungültig.";
  };
}
function vec(dx,dy,m){const l=Math.hypot(dx,dy),k=Math.min(l,100)/(l||1);return{vx:dx*k/100*12*m,vy:dy*k/100*17*m,l}}
function step(s){
  gt+=s*16.7;if(T.fin){fin(s);return}if(T.dead){dying(s);return}if(runOn)lt+=s*16.7;else if(T.g&&!T.inT){idle+=s*16.7;if(idle>=15000&&!S.own[13]){S.own[13]=1;S.skin=13;save();msg=150;msgT="Schimmel-Toast!"}}T.cool-=s;T.stick-=s;T.sq*=Math.pow(.85,s);
  for(const o of TS)o.sh=Math.max(0,o.sh-s);
  for(const h of SH)if(h.mv){h.ox=h.x;h.x=h.bx+Math.sin(gt*.0014)*h.mv.a}
  if(T.g&&T.on&&T.on.mv)T.x+=T.on.x-T.on.ox;
  if(!T.inT){
    let st=false;const on=gt%4000<3200;
    for(const k of KT)if(on&&Math.abs(T.x-k.x)<40&&T.y-20<k.y-50&&T.y-20>k.y-350)st=true;
    if(st&&T.g){T.g=false;T.on=null;T.vy=-1}
    if(T.stick>0)T.sq=Math.max(T.sq,.55);
    if(T.g&&T.on&&T.on.so&&Math.abs(T.vx)>.05){const h=T.on;T.x+=T.vx*s;T.vx*=Math.pow(.965,s);if(T.x<30||T.x>W-30){T.x=Math.max(30,Math.min(W-30,T.x));T.vx*=-.5}if(Math.abs(T.x-h.x)>h.w/2+18){T.g=false;T.on=null}}
    if(T.g&&T.on&&T.on.pl&&!T.on.gone){const h=T.on;h.t=(h.t||0)+s;if(h.t>=120){h.gone=true;T.g=false;T.on=null;for(let i=0;i<12;i++)parts.push({x:h.x+(Math.random()-.5)*h.w,y:h.y,vx:(Math.random()-.5)*5,vy:-Math.random()*3,l:1,c:i%2?"#fff":"#9fb7c9",z:6})}}
    if(T.g&&T.on&&T.on.st&&hot()){kill("burn");return}
    if(T.cool<=0)for(const o of TS){
      const dx=o.x-T.x,dy=(o.y-50)-(T.y-20),d=Math.hypot(dx,dy)||1;
      if(d<34||(T.g&&Math.abs(dx)<36&&Math.abs(T.y-o.y)<3)){T.inT=o;o.sh=20;T.x=o.x;T.y=o.y-38;T.vx=T.vy=0;T.g=true;T.on=null;break}
      if(!T.g&&d<95){T.vx+=dx/d*.55*s;T.vy+=dy/d*.55*s}
    }
    if(!T.g&&!T.inT){
      T.vy+=.5*s;if(st){T.vy-=1*s;if(T.vy<-8)T.vy=-8}
      {const tr=S.trail>=0?S.trail:(S.skin==5?1:-1);if(tr>=0)for(let n=0;n<2;n++){const x=T.x+(Math.random()-.5)*14,y=T.y-18+(Math.random()-.5)*14;if(tr==1)parts.push({x,y,vx:(Math.random()-.5)*.5,vy:.2+Math.random()*.4,l:1,c:"#fff",sn:1});else if(tr==0)parts.push({x,y,vx:(Math.random()-.5)*1.6,vy:-Math.random()*.8,l:1.1,c:["#e63946","#f4a261","#ffd23f","#2a9d8f","#4cc9f0","#b5179e"][Math.floor(Math.random()*6)],z:4});else parts.push({x,y,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,l:1,c:Math.random()<.5?"#e0242f":"#ff5a5f",sn:1})}}
      const py=T.y;let ld=null;
      T.x+=T.vx*s;
      for(const b of B)if(T.x+24>b.x&&T.x-24<b.x+b.w&&T.y>b.y+1&&T.y-40<b.y+b.h){if(T.vx>0)T.x=b.x-24;else T.x=b.x+b.w+24;T.vx*=-.5}
      if(T.x<30){T.x=30;T.vx=Math.abs(T.vx)*.8}else if(T.x>W-30){T.x=W-30;T.vx=-Math.abs(T.vx)*.8}
      T.y+=T.vy*s;
      for(const b of B)if(T.x+24>b.x&&T.x-24<b.x+b.w&&T.y>b.y&&T.y-40<b.y+b.h){
        if(T.vy>=0&&py<=b.y+1){T.y=b.y;ld=b}else if(T.vy<0){T.y=b.y+b.h+40;T.vy=0}
      }
      if(!ld&&T.vy>0)for(const h of SH)if(!h.gone&&py<=h.y+2&&T.y>=h.y&&T.x+20>h.x-h.w/2&&T.x-20<h.x+h.w/2){T.y=h.y;ld=h;break}
      if(ld)land(ld);
      else{const m=Math.hypot(T.vx,T.vy)||1;T.lx=T.vx/m;T.ly=T.vy/m}
    }
    if(T.fin||T.dead)return;if(T.y>hiY+380){toStart();msgT="Runtergefallen!";return}{const gh=SH[SH.length-1];if(!T.g&&Math.hypot(T.x-gh.x,(T.y-20)-(gh.y-46))<34){finish(gh);return}}for(const kn of KN){const kx=W/2+Math.sin(gt*.0022+kn.p)*kn.r;if(Math.abs(T.x-kx)<55&&T.y>kn.y&&T.y-40<kn.y+12){kill("cut");break}}
  }
  for(const q of parts){q.vy+=(q.sn?.02:.3)*s;q.x+=q.vx*s;q.y+=q.vy*s;q.l-=(q.sn?.015:.03)*s}
  parts=parts.filter(q=>q.l>0);if(msg>0)msg-=s;
  cy+=((T.y-H*.6)-cy)*Math.min(1,.1*s);cy=Math.min(cy,100-H);hud();
}
function P(c){c.beginPath();c.moveTo(-25,0);c.lineTo(25,0);c.quadraticCurveTo(29,0,28,-8);c.lineTo(26,-24);c.quadraticCurveTo(34,-26,33,-34);c.quadraticCurveTo(31,-42,18,-42);c.lineTo(-18,-42);c.quadraticCurveTo(-31,-42,-33,-34);c.quadraticCurveTo(-34,-26,-26,-24);c.lineTo(-28,-8);c.quadraticCurveTo(-29,0,-25,0);c.closePath()}
function tp(c,s){c.save();c.translate(0,-21);c.scale(s,s);c.translate(0,21);P(c);c.restore()}
function toast(c,k,sx,sy,lx,ly,mp){
  c.save();c.scale(sx,sy);c.lineJoin="round";
  if(k.hero){c.fillStyle="#d62828";c.strokeStyle="#3b1f0e";c.lineWidth=2.5;for(const d of[-1,1]){c.beginPath();c.moveTo(d*27,-34);c.bezierCurveTo(d*40,-32,d*47,-16,d*44,-1);c.bezierCurveTo(d*38,-8,d*32,-6,d*27,-9);c.closePath();c.fill();c.stroke()}}
  tp(c,1);c.fillStyle="#cf8a36";c.fill();c.strokeStyle="#3b1f0e";c.lineWidth=3.5;c.stroke();
  tp(c,.84);c.fillStyle="#f3d8a0";c.fill();
  if(k.egg){tp(c,.77);c.fillStyle="#b4b4ae";c.fill();tp(c,.73);c.fillStyle="#eeeee8";c.fill();c.fillStyle="rgba(255,255,255,.8)";c.beginPath();c.ellipse(10,-30,12,4,-.2,0,6.3);c.fill();c.fillStyle="#e39a0a";c.beginPath();c.ellipse(-12,-33,9,6.4,-.25,0,6.3);c.fill();c.fillStyle="#fbbf24";c.beginPath();c.ellipse(-12.5,-34,7.6,5.2,-.25,0,6.3);c.fill();c.fillStyle="#ffd95a";c.beginPath();c.ellipse(-15,-36,3.3,1.7,-.25,0,6.3);c.fill()}
  if(k.pizza){tp(c,.77);c.fillStyle="#e2a92b";c.fill();tp(c,.73);c.fillStyle="#f8d94f";c.fill();c.fillRect(-19,-8,7,11);c.beginPath();c.arc(-15.5,3,3.5,0,Math.PI);c.fill();c.fillRect(11,-8,6,7);c.beginPath();c.arc(14,-1,3,0,Math.PI);c.fill();c.strokeStyle="#8f2c24";c.lineWidth=1.2;c.fillStyle="#c4473a";for(const[a,b,r]of[[-14,-9,4.6],[13,-8,4.2],[0,-38,4],[-24,-33,3.2],[24,-31,3.2]]){c.beginPath();c.arc(a,b,r,0,6.3);c.fill();c.stroke()}c.fillStyle="#eadfce";c.strokeStyle="#a89878";c.lineWidth=1;c.beginPath();c.ellipse(0,-9,5,3.5,0,Math.PI,0);c.fill();c.stroke();c.fillRect(-1.8,-9,3.6,5);c.fillStyle="#4a9a3a";for(const[a,b]of[[-7,-6],[8,-36],[-26,-22],[26,-20]]){c.beginPath();c.ellipse(a,b,2.6,1.4,.6,0,6.3);c.fill()}}
  if(k.guac){tp(c,.77);c.fillStyle="#6f9f33";c.fill();tp(c,.73);c.fillStyle="#9dcf49";c.fill();c.fillStyle="#b7e060";for(const[a,b,r]of[[-16,-12,6],[11,-11,6.5],[-4,-37,6],[21,-30,5],[-23,-31,4.5],[1,-7,5]]){c.beginPath();c.arc(a,b,r,0,6.3);c.fill()}c.fillStyle="#1c2a10";for(const[a,b]of[[-10,-10],[6,-36],[14,-8],[-22,-24],[22,-24],[-2,-9],[18,-33],[-14,-36]]){c.fillRect(a,b,1.6,1.6)}c.fillStyle="#d42a1a";for(const[a,b]of[[-6,-35],[12,-14],[-18,-12],[20,-20]]){c.fillRect(a,b,2.2,1.4)}}
  if(k.hero){c.save();tp(c,.97);c.clip();c.fillStyle="#2f66d0";c.fillRect(-40,-13,80,20);c.fillStyle="#f2c230";c.fillRect(-40,-5,80,4);c.fillStyle="#d62828";c.strokeStyle="#f2c230";c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-13);c.lineTo(8,-13);c.lineTo(8,-8);c.lineTo(0,-3);c.lineTo(-8,-8);c.closePath();c.fill();c.stroke();c.fillStyle="#f2c230";c.font="900 8px Georgia,serif";c.textAlign="center";c.fillText("t",0,-8);c.restore()}
  if(k.rainbow){c.save();tp(c,1);c.clip();const cols=["#c94fe8","#4a6bf0","#6fd0f5","#59d84a","#f7e34b","#f08a2c","#e63329"];for(let i=0;i<7;i++){const u0=-38+i*15.6,u1=u0+15.6;c.fillStyle=cols[i];c.beginPath();c.moveTo(u0-40,-50);c.lineTo(u1-40,-50);c.lineTo(u1+8,10);c.lineTo(u0+8,10);c.closePath();c.fill()}c.restore();tp(c,.84);c.fillStyle="rgba(255,255,255,.14)";c.fill();tp(c,1);c.strokeStyle="#3a0f3f";c.lineWidth=3.5;c.stroke()}
  if(k.cheese){c.fillStyle="#f7cf4a";c.strokeStyle="#c9951a";c.lineWidth=2;c.beginPath();c.moveTo(10,-7);c.lineTo(24,-7);c.lineTo(24,3);c.quadraticCurveTo(22,7,18,3);c.lineTo(10,-3);c.closePath();c.fill();c.stroke();c.beginPath();c.roundRect(-25,-38,50,32,5);c.fill();c.stroke();c.fillStyle="#e0a526";for(const[a,b,rx,ry]of[[-17,-32,3.4,2.6],[15,-33,2.8,2.2],[-4,-10,3.2,2.6],[20,-14,3,2.4],[-21,-13,2.6,2],[6,-37,2,1.6],[-9,-35,1.8,1.4],[22,-27,2,1.6]]){c.beginPath();c.ellipse(a,b,rx,ry,0,0,6.3);c.fill()}c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.ellipse(-12,-36,7,1.6,0,0,6.3);c.fill()}
  if(k.c){
    tp(c,.72);c.fillStyle=k.c;c.fill();
    c.fillStyle=k.h;c.beginPath();c.ellipse(-16,-35,9,3.5,-.25,0,6.3);c.fill();
    if(k.seeds){c.fillStyle="#7d0f1d";for(const[a,b]of[[-8,-14],[6,-33],[14,-20],[-20,-24],[2,-12]]){c.beginPath();c.ellipse(a,b,1.8,1,.5,0,6.3);c.fill()}}
    c.fillStyle=k.c;c.fillRect(14,-14,9,14);c.beginPath();c.arc(18.5,0,4.5,0,Math.PI);c.fill();
  }
  for(const ex of[-11,11]){
    c.fillStyle="#fff";c.strokeStyle="#1c0d06";c.lineWidth=2;c.beginPath();c.arc(ex,-25,8.2,0,6.3);c.fill();c.stroke();
    const px=ex+lx*2.8,py=-25+ly*2.8;
    c.fillStyle="#1c0d06";c.beginPath();c.arc(px,py,4.2,0,6.3);c.fill();
    c.fillStyle="#fff";c.beginPath();c.arc(px-1.4,py-1.6,1.4,0,6.3);c.fill();
  }
  c.strokeStyle=k.c?"#fff3d6":"#3b1f0e";c.lineWidth=2;c.lineCap="round";c.beginPath();if(k.shades){c.moveTo(-6,-15);c.quadraticCurveTo(1,-11,8,-19);c.moveTo(8,-19);c.lineTo(10,-21.5)}else c.arc(0,-17,5,.15*Math.PI,.85*Math.PI);c.stroke();
  if(k.hat){c.save();c.translate(2,-40);c.rotate(.14);c.fillStyle="#e83e8c";c.strokeStyle="#3b1f0e";c.lineWidth=2.5;c.beginPath();c.moveTo(-15,0);c.lineTo(15,0);c.lineTo(0,-40);c.closePath();c.fill();c.stroke();c.fillStyle="#ffd23f";for(const[a,b]of[[-6,-10],[5,-16],[-1,-26]]){c.beginPath();c.arc(a,b,2.6,0,6.3);c.fill()}c.fillStyle="#fff";c.beginPath();c.arc(0,-42,5,0,6.3);c.fill();c.stroke();c.restore()}
  if(k.santa){c.save();c.translate(0,-39);c.rotate(-.1);c.fillStyle="#d62828";c.strokeStyle="#3b1f0e";c.lineWidth=2.5;c.lineJoin="round";c.beginPath();c.moveTo(-19,-3);c.bezierCurveTo(-19,-20,-12,-36,4,-40);c.bezierCurveTo(16,-43,27,-36,30,-25);c.bezierCurveTo(22,-28,20,-16,19,-3);c.closePath();c.fill();c.stroke();c.strokeStyle="rgba(255,255,255,.3)";c.lineCap="round";c.beginPath();c.moveTo(-13,-12);c.quadraticCurveTo(-12,-28,-3,-34);c.stroke();c.strokeStyle="#3b1f0e";c.fillStyle="#fff";c.beginPath();c.roundRect(-23,-9,46,13,6.5);c.fill();c.stroke();c.beginPath();c.arc(31,-23,6.5,0,6.3);c.fill();c.stroke();c.restore()}
  if(k.shades){c.fillStyle="#111";c.strokeStyle="#000";c.lineWidth=2;for(const ex of[-11,11]){c.beginPath();c.ellipse(ex,-25,10.5,8,0,0,6.3);c.fill()}c.beginPath();c.moveTo(-21,-27);c.lineTo(-30,-31);c.moveTo(21,-27);c.lineTo(30,-31);c.stroke();c.fillStyle="rgba(255,255,255,.35)";c.fillRect(-16,-29,5,2);c.fillRect(6,-29,5,2)}
  {const m=k.mold?1:(mp||0);if(m>0)moldFx(c,m)}
  c.restore();
}
function moldFx(c,m){
  c.save();c.beginPath();c.rect(-60,-60,120,80);c.moveTo(-2.6,-25);c.arc(-11,-25,8.4,0,6.3);c.moveTo(19.4,-25);c.arc(11,-25,8.4,0,6.3);c.clip("evenodd");tp(c,1);c.fillStyle="rgba(100,135,45,"+(.4*m)+")";c.fill();
  const D=[[-22,-8,3.2],[-10,-38,2.6],[6,-9,3.6],[18,-38,3],[24,-14,2.4],[-28,-26,2.8],[0,-31,2.2],[27,-5,2.8],[-4,-4,2.4],[20,-27,2.2],[-26,-2,2.6],[12,-4,2.2],[-18,-8,2.4],[28,-20,2]],n=Math.ceil(D.length*m);
  for(let i=0;i<n;i++){const[a,b,r]=D[i];c.fillStyle="#6aa84f";c.beginPath();c.arc(a,b,r,0,6.3);c.fill();c.fillStyle="#3f7a2a";c.beginPath();c.arc(a+r*.2,b+r*.2,r*.45,0,6.3);c.fill()}
  c.restore();
}
const moldP=()=>(!runOn&&idle>12000)?Math.min(1,(idle-12000)/3000):0;
function toaster(o){
  const x=o.x+(o.sh>0?Math.sin(o.sh*2)*2.5:0),y=o.y;
  ctx.lineWidth=3;ctx.strokeStyle="#3b3f46";ctx.fillStyle="#cfd3d8";
  ctx.beginPath();ctx.roundRect(x-38,y-56,76,56,12);ctx.fill();ctx.stroke();
  ctx.fillStyle="#e9ecef";ctx.fillRect(x-30,y-50,12,34);
  ctx.fillStyle="#222";ctx.fillRect(x-26,y-60,52,9);
  ctx.fillStyle="#c4161c";ctx.fillRect(x+38,y-38,7,16);
  ctx.fillStyle="#3b3f46";ctx.fillRect(x-30,y,12,5);ctx.fillRect(x+18,y,12,5);
}
const fmt=ms=>{const t=Math.floor(ms/100)/10,m=Math.floor(t/60);return m+":"+(t%60).toFixed(1).padStart(4,"0")};
const hot=()=>gt%5000>=3000;
function toStart(){msg=60;const c=ck;T.x=c?c.x:W/2;T.y=c?c.y:0;T.vx=T.vy=0;T.g=true;T.on=null;T.inT=null;T.cool=0;T.stick=0;T.dead=null;T.hide=0;cp={x:T.x,y:T.y,h:null,dx:0};hiY=T.y;cy=Math.min(T.y-H*.6,100-H);for(const h of SH)if(h.pl){h.gone=false;h.t=0}}
function kill(k){
  if(T.dead||T.fin)return;
  T.dead={k,t:0,end:k=="burn"?120:55};T.vx=T.vy=0;drag=null;
  if(k=="cut"){T.hide=1;T.dead.b=1;const k2=SK[S.skin],cl=["#cf8a36","#f3d8a0",k2.c||"#f3d8a0"];for(let i=0;i<10;i++)parts.push({x:T.x+(Math.random()-.5)*30,y:T.y-10-Math.random()*30,vx:(Math.random()-.5)*6,vy:-2-Math.random()*4,l:1.6,c:cl[i%3],z:7})}
}
function dying(s){
  const d=T.dead;d.t+=s;
  if(d.k=="burn"&&d.t<70){if(Math.random()<.5)parts.push({x:T.x+(Math.random()-.5)*30,y:T.y-30,vx:(Math.random()-.5)*.6,vy:-1-Math.random(),l:.9,c:"#555",sn:1})}
  else if(!d.b){d.b=1;T.hide=1;for(let i=0;i<16;i++)parts.push({x:T.x+(Math.random()-.5)*40,y:T.y-5-Math.random()*35,vx:(Math.random()-.5)*5,vy:-1-Math.random()*4,l:1.4,c:i%2?"#141414":"#3a2a1a",z:6})}
  else if(d.t>d.end){const k=d.k;T.dead=null;T.hide=0;if(k=="burn"){toStart();msgT="Verbrannt!"}else{die();msgT="Zerschnitten!"}}
  for(const q of parts){q.vy+=(q.sn?.02:.3)*s;q.x+=q.vx*s;q.y+=q.vy*s;q.l-=(q.sn?.015:.03)*s}parts=parts.filter(q=>q.l>0);hud();
}
function plate(h){
  const t=Math.min(1,(h.t||0)/120),x=h.x+(t>.75?Math.sin(gt/25)*1.5:0),y=h.y,r=h.w/2;
  ctx.fillStyle="#fff";ctx.strokeStyle="#7f93a6";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y+6,r,9,0,0,6.3);ctx.fill();ctx.stroke();
  ctx.strokeStyle="#c9d6e2";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+6,r-10,5,0,0,6.3);ctx.stroke();
  ctx.strokeStyle="#3b1f0e";ctx.lineWidth=2;ctx.beginPath();
  if(t>.15){ctx.moveTo(x-6,y);ctx.lineTo(x-2,y+6);ctx.lineTo(x-9,y+12)}
  if(t>.45){ctx.moveTo(x+8,y-1);ctx.lineTo(x+4,y+7);ctx.lineTo(x+14,y+13);ctx.moveTo(x+4,y+7);ctx.lineTo(x-2,y+6)}
  if(t>.75){ctx.moveTo(x-r+8,y+6);ctx.lineTo(x-r/2,y+4);ctx.lineTo(x-r/3,y+10);ctx.moveTo(x+r-8,y+6);ctx.lineTo(x+r/2,y+9);ctx.lineTo(x+r/3,y+3)}
  ctx.stroke();
}
function stove(h){
  const x=h.x-h.w/2,y=h.y,ht=hot(),warn=!ht&&gt%5000>=2100&&((gt%5000)-2100)%300<150;
  ctx.fillStyle="#1d1d21";ctx.strokeStyle="#000";ctx.lineWidth=2.5;ctx.fillRect(x,y,h.w,22);ctx.strokeRect(x,y,h.w,22);
  ctx.fillStyle=ht?"#e8281c":warn?"#ff5a2a":"#2e2e34";ctx.fillRect(x,y-3,h.w,7);
  if(ht){ctx.fillStyle="rgba(255,90,40,.35)";ctx.fillRect(x,y-14,h.w,12)}
  ctx.strokeStyle=ht?"#ffd0a0":"#555";ctx.lineWidth=2;for(const f of[.28,.72]){ctx.beginPath();ctx.ellipse(x+h.w*f,y-1,13,3,0,0,6.3);ctx.stroke()}
  ctx.fillStyle="#bbb";for(const f of[.3,.5,.7]){ctx.beginPath();ctx.arc(x+h.w*f,y+14,3,0,6.3);ctx.fill()}
}
function honey(h){
  const x=h.x-h.w/2,y=h.y;ctx.fillStyle="#f2a31b";ctx.strokeStyle="#9a5b08";ctx.lineWidth=1.5;
  ctx.beginPath();ctx.roundRect(x-1,y-5,h.w+2,8,4);ctx.fill();ctx.stroke();
  for(const f of[.18,.45,.8]){ctx.beginPath();ctx.roundRect(x+h.w*f,y,6,12+f*10,3);ctx.fill()}
  ctx.fillStyle="rgba(255,255,255,.5)";ctx.fillRect(x+8,y-3,h.w*.3,2);
}
function soap(h){
  const x=h.x-h.w/2,y=h.y;ctx.fillStyle="#cdeeff";ctx.strokeStyle="#7fb7dc";ctx.lineWidth=1.5;
  ctx.beginPath();ctx.roundRect(x-1,y-4,h.w+2,7,3.5);ctx.fill();ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x+h.w*(.2+.3*i),y-7-Math.sin(gt/400+i*2)*2,3+i%2*2,0,6.3);ctx.fill();ctx.stroke()}
}
function cpFlag(h){
  const x=h.x-h.w/2+10,y=h.y,on=h.cpOn;
  ctx.strokeStyle="#3b1f0e";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-46);ctx.stroke();
  ctx.fillStyle=on?"#2fa24a":"#9aa0a6";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-46);ctx.lineTo(x+26,y-38);ctx.lineTo(x,y-30);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle="#fff";ctx.font="800 10px Nunito,sans-serif";ctx.textAlign="left";ctx.fillText(h.cpn,x+5,y-35);
}
function kettle(k){
  const x=k.x,y=k.y;ctx.lineWidth=3;ctx.strokeStyle="#2c3a44";
  ctx.fillStyle="#8cc3de";ctx.beginPath();ctx.roundRect(x-22,y-52,44,44,10);ctx.fill();ctx.stroke();
  ctx.fillStyle="#2c3a44";ctx.fillRect(x-26,y-8,52,8);
  ctx.beginPath();ctx.arc(x,y-52,10,Math.PI,0);ctx.fill();
  ctx.beginPath();ctx.moveTo(x-22,y-44);ctx.lineTo(x-34,y-52);ctx.lineTo(x-22,y-34);ctx.fillStyle="#8cc3de";ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(x+24,y-30,12,-1.2,1.2);ctx.stroke();
  if(gt%4000<3200){
    for(let i=0;i<10;i++){
      const f=((gt/12+i*30)%300)/300;
      ctx.globalAlpha=.55*(1-f);ctx.fillStyle="#fff";
      ctx.beginPath();ctx.arc(x+Math.sin(f*9+i)*14,y-62-f*280,9+f*14,0,6.3);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
}
function draw(){
  ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);
  ctx.fillStyle="#ece5c6";ctx.fillRect(0,0,W,H);
  ctx.translate(0,-cy);
  ctx.strokeStyle="#d5ceac";ctx.lineWidth=2;ctx.beginPath();
  for(let x=0;x<=W;x+=56){ctx.moveTo(x,cy);ctx.lineTo(x,cy+H)}
  for(let y=Math.floor(cy/56)*56;y<cy+H+56;y+=56){ctx.moveTo(0,y);ctx.lineTo(W,y)}
  ctx.stroke();
  ctx.fillStyle="#e6d08c";ctx.fillRect(0,0,W,40);ctx.fillStyle="#9c8e7b";ctx.fillRect(0,40,W,22);ctx.fillStyle="#7c4122";ctx.fillRect(0,62,W,H);
  if(S.dark){ctx.save();ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);ctx.fillStyle="rgba(10,14,40,.55)";ctx.fillRect(0,0,W,H);ctx.restore()}
  ctx.save();ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);ctx.fillStyle="rgba(255,255,255,.95)";ctx.strokeStyle="rgba(110,150,190,.5)";ctx.lineWidth=1;if(S.snow!==false)for(const f of SN){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.3);ctx.fill();ctx.stroke()}ctx.restore();
  const bt=["#8f3b2e","#2f6b4f","#31507c"];
  for(const b of B){
    if(b.fl)continue;
    ctx.fillStyle=bt[b.bk];ctx.strokeStyle="#2a1409";ctx.lineWidth=3;ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeRect(b.x,b.y,b.w,b.h);
    ctx.strokeStyle="rgba(255,255,255,.45)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x+4,b.y+b.h/2);ctx.lineTo(b.x+b.w-4,b.y+b.h/2);ctx.stroke();
  }
  for(const h of SH){
    if(h.gone||h.y>cy+H+40||h.y<cy-120)continue;if(h.pl){plate(h);continue}if(h.st){stove(h);continue}
    const x=h.x-h.w/2,y=h.y;ctx.fillStyle=h.mv?"#8d5a2b":"#b85f2a";ctx.strokeStyle="#5e2c10";ctx.lineWidth=2.5;
    ctx.beginPath();ctx.rect(x,y,h.w,20);ctx.fill();ctx.stroke();
    ctx.fillStyle="#d9d1ae";ctx.fillRect(x+6,y+7,h.w-12,8);ctx.strokeRect(x+6,y+7,h.w-12,8);
    ctx.fillStyle="#d98340";ctx.fillRect(x+1,y+1.2,h.w-2,3.5);if(h.hn)honey(h);if(h.so)soap(h);if(h.cpn)cpFlag(h);
    ctx.fillStyle="#c9ccd2";ctx.strokeStyle="#3b3f46";ctx.lineWidth=2;
    for(const p of h.sp||[])for(let sx=x+p.a;sx<x+p.a+p.l-4;sx+=12){ctx.beginPath();ctx.moveTo(sx,y);ctx.lineTo(sx+6,y-22);ctx.lineTo(sx+12,y);ctx.closePath();ctx.fill();ctx.stroke()}
    if(h.goal){
      ctx.fillStyle="#fff";ctx.strokeStyle="#9a9a9a";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x,y-6,50,9,0,0,6.3);ctx.fill();ctx.stroke();
      ctx.strokeStyle="#3b1f0e";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(h.x+44,y-6);ctx.lineTo(h.x+44,y-100);ctx.stroke();
      ctx.fillStyle="#c4161c";ctx.beginPath();ctx.moveTo(h.x+44,y-100);ctx.lineTo(h.x+8,y-87);ctx.lineTo(h.x+44,y-74);ctx.fill();
      const pc=y-46;ctx.globalAlpha=.25;ctx.fillStyle="#b58cff";ctx.beginPath();ctx.ellipse(h.x,pc,22,44,0,0,6.3);ctx.fill();
      for(let r=0;r<4;r++){const a=gt/300*(r%2?1:-1);ctx.strokeStyle=["#7b2ff7","#2fd4f7","#f72fb4","#ffd32f"][r];ctx.lineWidth=4-r*.6;ctx.globalAlpha=.9-r*.12;ctx.beginPath();ctx.ellipse(h.x,pc,24-r*5,46-r*9,0,a,a+4.4);ctx.stroke()}
      ctx.globalAlpha=1;
    }
  }
  for(const kn of KN){
    const x=W/2+Math.sin(gt*.0022+kn.p)*kn.r,y=kn.y;
    ctx.fillStyle="#dfe3e8";ctx.strokeStyle="#3b3f46";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x-35,y);ctx.lineTo(x+22,y);ctx.lineTo(x+35,y+12);ctx.lineTo(x-35,y+12);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#5b2b15";ctx.fillRect(x-35,y-2,22,14);ctx.strokeRect(x-35,y-2,22,14);
  }
  for(const k of KT)kettle(k);
  for(const o of TS)toaster(o);
  if(drag&&T.g){
    const v=vec(drag.x-drag.cx,drag.y-drag.cy,T.inT?1.6:1);
    if(v.l>12){
      let x=T.x,y=T.y-20,vx=v.vx,vy=v.vy;const m=Math.hypot(vx,vy)||1;T.lx=vx/m;T.ly=vy/m;
      ctx.fillStyle="rgba(59,31,14,.75)";
      for(let i=0;i<30;i++){vy+=.5;x+=vx;y+=vy;if(x<30){x=30;vx=Math.abs(vx)*.8}else if(x>W-30){x=W-30;vx=-Math.abs(vx)*.8}if(i%2==0){ctx.beginPath();ctx.arc(x,y,3.2-i*.06,0,6.3);ctx.fill()}}
    }
  }
  let sx=1+.2*T.sq,sy=1-.25*T.sq;
  if(!T.g){const s2=Math.min(.12,Math.abs(T.vy)/120);sy=1+s2;sx=1-s2*.6}
  if(!T.hide){ctx.save();ctx.translate(T.x,T.y);if(T.fin){ctx.translate(0,-20);ctx.rotate(T.rot||0);ctx.scale(T.sc,T.sc);ctx.translate(0,20)}if(T.dead&&T.dead.k=="burn"){const o=OC.getContext("2d");o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,240,240);o.save();o.translate(120,180);o.scale(2,2);toast(o,SK[S.skin],sx,sy,T.lx,T.ly,moldP());o.restore();o.globalCompositeOperation="source-atop";o.fillStyle="rgba(12,6,3,"+Math.min(.93,T.dead.t/70)+")";o.fillRect(0,0,240,240);o.globalCompositeOperation="source-over";ctx.drawImage(OC,-60,-90,120,120)}else toast(ctx,SK[S.skin],sx,sy,T.lx,T.ly,moldP());ctx.restore()}
  if(T.inT)toaster(T.inT);
  for(const q of parts){ctx.globalAlpha=Math.min(1,Math.max(0,q.l));ctx.fillStyle=q.c;if(q.sn){ctx.strokeStyle="rgba(110,150,190,.6)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(q.x,q.y,q.c=="#fff"?2.8:4,0,6.3);ctx.fill();if(q.c=="#fff")ctx.stroke()}else{const z=q.z||3.5;ctx.fillRect(q.x-z/2,q.y-z/2,z,z)}}
  ctx.globalAlpha=1;
  if(S.dark){ctx.save();ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);ctx.fillStyle="rgba(10,14,40,.2)";ctx.fillRect(0,0,W,H);ctx.restore()}for(const q of CF){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);ctx.globalAlpha=Math.min(1,q.l/30);ctx.fillStyle=q.c;ctx.fillRect(-4,-2.5,8,5);ctx.restore()}ctx.globalAlpha=1;if(msg>0){ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);ctx.globalAlpha=Math.min(1,msg/30);ctx.fillStyle="#c4161c";ctx.font="800 34px Fraunces,Georgia,serif";ctx.textAlign="center";ctx.fillText(msgT,W/2,110);ctx.globalAlpha=1}
}
function loop(t){const s=Math.min(2,(t-last)/16.67||1);last=t;if(home){gt+=s*16.7;T.lx=Math.sin(gt/700);T.ly=-.25;cy=-H*.4}if(playing)step(s);conf(s);draw();requestAnimationFrame(loop)}
wrap.addEventListener("pointerdown",e=>{
  if(!playing||!T.g||T.dead||T.fin||e.target.closest("button"))return;
  drag={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY};
});
wrap.addEventListener("pointermove",e=>{if(drag){drag.cx=e.clientX;drag.cy=e.clientY}});
function release(e,ok){
  if(!drag)return;
  const v=vec(drag.x-e.clientX,drag.y-e.clientY,T.inT?1.6:1);drag=null;
  if(ok&&playing&&T.g&&!T.dead&&!(T.stick>0)&&v.l>12){
    if(!runOn){runOn=true;$("tm").style.display="block"}
    if(T.inT){T.y=T.inT.y-60;T.inT=null;T.cool=40}
    T.vx=v.vx;T.vy=v.vy;T.g=false;T.on=null;T.sq=0;
  }
}
wrap.addEventListener("pointerup",e=>release(e,true));
wrap.addEventListener("pointercancel",e=>release(e,false));
$("mn").onclick=()=>menu();
addEventListener("resize",fit);
fit();build(0);T={x:W/2,y:0,vx:0,vy:0,g:true,sq:0,lx:0,ly:-.3,inT:null,on:null,cool:0};cp={x:W/2,y:0,h:null,dx:0};cy=100-H;
applyTheme();
{const run=S.name?loadRun():null;
 if(run&&restoreRun(run)){hud();resumeScreen()}else{clearRun();hud();menu();if(!S.name)askName()}}
setInterval(saveRun,1000);
if(S.name){claimName(S.name).then(r=>{if(r=="taken"){S.name="";S.lbSynced=false;save();clearRun();askName("Dieser Name ist schon vergeben. Wähle bitte einen neuen.")}else{syncBest();flushQueue()}})}
document.addEventListener("visibilitychange",()=>{if(document.hidden)saveRun()});
addEventListener("pagehide",saveRun);
wrap.addEventListener("contextmenu",e=>e.preventDefault());
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
requestAnimationFrame(loop);
