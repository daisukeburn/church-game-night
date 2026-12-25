/* 6. David vs Goliath: teams take turns with the sling. No questions, only aim. */
REG[5]={mount(root,G){
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span></div><canvas class="play" width="1000" height="520"></canvas>`;
 const q=s=>root.querySelector(s),cv=q('canvas'),cx=cv.getContext('2d');
 const O={x:143,y:383},GR=460,GV=900;
 const mk=s=>{const i=new Image();i.src=DRAW.url(s);return i},imD=mk(DRAW.david()),imG=mk(DRAW.giant()),ready=i=>i.complete&&i.naturalWidth>0;
 let t=0,phase='aim',drag=null,ball=null,time=0,fall=0,raf=0,last=performance.now(),msg='',hits=0,ph=0,wind=0,falls=0,shots=0;
 const gx=()=>770+85*Math.sin(ph),sy=()=>258+88*Math.sin(time*(1.5+hits*.15)+1);
 function note(){q('.note').innerHTML=phase==='wait'?`${G.who(t)} is up. Answer right to earn a shot.`:phase==='aim'?`${G.who(t)}: drag back from the sling and let go.`:msg;q('.log').textContent=`Down ${falls} of 3. Shot ${Math.min(shots+1,G.n*5)} of ${G.n*5}. Forehead 300, face 100. Shield, helmet and armour block. Giant speed ${Math.min(9,1+hits)}`+(wind?`, wind ${wind>0?'pushes right':'pushes left'} ${Math.abs(wind)/10}`:'');G.turn(t)}
 function done(pts,text){if(pts){hits++;G.add(t,pts);G.good()}else G.bad();msg=text;phase='show';ball=null;shots++;note();setTimeout(()=>{if(!raf)return;if(falls>=3||shots>=G.n*5){phase='over';msg=falls>=3?'Goliath is defeated!':'Every team has used its five shots.';note();G.finish(falls>=3?'Goliath is defeated!':'');return}t=(t+1)%G.n;phase='aim';wind=hits>=2?Math.round((Math.random()*2-1)*26)*10:0;note()},1700)}
 function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*520/r.height}}
 function pull(p){let dx=O.x-p.x,dy=O.y-p.y;const d=Math.hypot(dx,dy)||1,m=Math.min(d,160);return{x:dx/d*m,y:dy/d*m}}
 cv.onpointerdown=e=>{if(phase!=='aim')return;drag=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}};
 cv.onpointermove=e=>{if(drag)drag=pt(e)};
 cv.onpointerup=cv.onpointercancel=e=>{if(!drag)return;const v=pull(drag);drag=null;if(Math.hypot(v.x,v.y)<25)return;ball={x:O.x,y:O.y,vx:v.x*7,vy:v.y*7};phase='fly';G.beep(400,.12);note()};
 function step(dt){
  time+=dt;ph+=dt*Math.min(3.6,1.3+hits*.3);if(fall>0)fall=Math.max(0,fall-dt);
  if(!ball)return;
  for(let i=0;i<4;i++){
   const h=dt/4;ball.vy+=GV*h;ball.vx+=wind*h;ball.x+=ball.vx*h;ball.y+=ball.vy*h;
   const g=gx();
   if(fall>0)continue;
   if(Math.abs(ball.x-(g-150))<30&&Math.abs(ball.y-sy())<82)return done(0,'Clang! The shield stops it.');
   if(Math.hypot(ball.x-g,ball.y-216)<86){
    /* On reaching the head, a stone whose line of flight passes within 26 of the forehead centre is a forehead hit. */
    const sp=Math.hypot(ball.vx,ball.vy)||1,off=Math.abs((g-ball.x)*ball.vy-(202-ball.y)*ball.vx)/sp,toward=(g-ball.x)*ball.vx+(202-ball.y)*ball.vy>0;
    if(toward&&off<26){fall=1.6;falls++;return done(300,`Right in the forehead! ${G.name(t)} +300`)}
    return ball.y>200?done(100,`It strikes his face, but the giant still stands. ${G.name(t)} +100`):done(0,'It glances off the helmet.');
   }
   if(Math.abs(ball.x-g)<66&&ball.y>300&&ball.y<GR)return done(0,'It bounces off the armour.');
   if(ball.y>GR||ball.x>1010||ball.x<-10)return done(0,'Missed. The giant laughs.');
  }
 }
 function draw(){
  const sky=cx.createLinearGradient(0,0,0,GR);sky.addColorStop(0,'#6fc3ff');sky.addColorStop(1,'#d9f3ff');
  cx.fillStyle=sky;cx.fillRect(0,0,1000,GR);cx.fillStyle='#6cc04a';cx.beginPath();cx.ellipse(220,GR+30,380,120,0,0,7);cx.fill();cx.fillStyle='#5cb04a';cx.beginPath();cx.ellipse(820,GR+30,360,140,0,0,7);cx.fill();
  cx.fillStyle='#a5d86a';cx.fillRect(0,GR,1000,60);
  /* David */
  if(ready(imD))cx.drawImage(imD,111-48,GR-136.8,96,148.8);
  /* sling */
  let px=O.x,py=O.y;
  if(drag){const v=pull(drag);px=O.x-v.x;py=O.y-v.y;
   cx.fillStyle='rgba(255,255,255,.75)';let x=O.x,y=O.y,vx=v.x*7,vy=v.y*7;
   for(let i=0;i<4;i++){vy+=GV*.06;x+=vx*.06;y+=vy*.06;cx.beginPath();cx.arc(x,y,4,0,7);cx.fill()}
   cx.strokeStyle='#4a2f1a';cx.lineWidth=3;cx.beginPath();cx.moveTo(O.x,O.y);cx.lineTo(px,py);cx.stroke()}
  if(phase==='aim'){cx.fillStyle='#555';cx.beginPath();cx.arc(px,py,9,0,7);cx.fill()}
  /* Goliath */
  const g=gx();cx.save();cx.translate(g,GR);if(fall>0)cx.rotate(Math.min(1.45,(1.6-fall)*1.6));
  cx.strokeStyle='#1d2a4d';cx.lineWidth=8;cx.beginPath();cx.moveTo(132,-330);cx.lineTo(132,0);cx.stroke();
  cx.fillStyle='#b3bccb';cx.beginPath();cx.moveTo(132,-372);cx.lineTo(114,-326);cx.lineTo(150,-326);cx.closePath();cx.fill();cx.lineWidth=5;cx.stroke();
  if(ready(imG))cx.drawImage(imG,-148,-421.8,296,459);
  /* the shield he raises and lowers */
  const shy=sy()-GR;cx.lineWidth=7;cx.strokeStyle='#1d2a4d';cx.fillStyle='#c98a4a';cx.beginPath();cx.ellipse(-150,shy,32,82,0,0,7);cx.fill();cx.stroke();
  cx.fillStyle='#ffcf33';cx.beginPath();cx.ellipse(-150,shy,13,34,0,0,7);cx.fill();cx.lineWidth=4;cx.stroke();
  cx.restore();
  if(ball){cx.fillStyle='#444';cx.beginPath();cx.arc(ball.x,ball.y,8,0,7);cx.fill()}
 }
 function loop(now){const dt=Math.min(.04,(now-last)/1000);last=now;step(dt);draw();raf=requestAnimationFrame(loop)}
 note();raf=requestAnimationFrame(loop);
 this.stop=()=>{cancelAnimationFrame(raf);raf=0};
},unmount(){this.stop&&this.stop()}};
