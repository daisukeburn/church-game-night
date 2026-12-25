/* 6. David vs Goliath: a team duel. One team slings stones at Goliath's head while the other team races through a Bible task.
   A member of the defending team is Goliath and moves him at the keyboard. The round lasts only as long as the task takes. */
REG[5]={mount(root,G){
 G.css('css-goliath',`
.gt{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(260px,1fr);gap:16px;align-items:start}
.gtask{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:22px;padding:clamp(12px,1.6vw,22px);display:flex;flex-direction:column;gap:10px}
.gtask small{font-weight:900;color:var(--mute);text-transform:uppercase;letter-spacing:.06em;font-size:14px}
.gtask h3{font-size:clamp(20px,2.2vw,32px);line-height:1.15}
.gtask p{margin:0;font-size:clamp(16px,1.4vw,21px);font-weight:700}
.gtask .big{font:400 clamp(40px,5.5vw,84px)/1 var(--display);color:var(--hot);font-variant-numeric:tabular-nums}
.gtask .row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:6px 12px;border:3px solid var(--ink);border-radius:14px;border-left:12px solid var(--c);font-weight:900;font-size:clamp(17px,1.6vw,24px)}
.gtask .row b{font:400 1.3em var(--display)}
.gtask details{font-weight:700;font-size:16px}
.gtask summary{cursor:pointer;font-weight:900}
.gtask kbd{font:900 .9em var(--body);background:var(--soft);border:2px solid var(--ink);border-bottom-width:4px;border-radius:6px;padding:0 6px}
@media (max-width:900px){.gt{grid-template-columns:1fr}}`);
 /* [task, how many right answers finish it, answer key] */
 const TASKS=[
  ['Name the twelve sons of Jacob.',12,'Reuben, Simeon, Levi, Judah, Dan, Naphtali, Gad, Asher, Issachar, Zebulun, Joseph, Benjamin (Genesis 35:23\u201326)'],
  ['Name the ten plagues of Egypt.',10,'Water turned to blood, frogs, lice, flies, murrain of cattle, boils, hail, locusts, darkness, death of the firstborn (Exodus 7\u201312)'],
  ['Name the twelve apostles.',12,'Simon Peter, Andrew, James the son of Zebedee, John, Philip, Bartholomew, Thomas, Matthew, James the son of Alphaeus, Lebbaeus Thaddaeus, Simon the Canaanite, Judas Iscariot (Matthew 10:2\u20134)'],
  ['Say the books of the New Testament in order.',27,'Matthew, Mark, Luke, John, Acts, Romans, 1 and 2 Corinthians, Galatians, Ephesians, Philippians, Colossians, 1 and 2 Thessalonians, 1 and 2 Timothy, Titus, Philemon, Hebrews, James, 1 and 2 Peter, 1, 2 and 3 John, Jude, Revelation'],
  ['Name the nine parts of the fruit of the Spirit.',9,'Love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance (Galatians 5:22\u201323)'],
  ['Say the first seventeen books of the Old Testament in order.',17,'Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Joshua, Judges, Ruth, 1 and 2 Samuel, 1 and 2 Kings, 1 and 2 Chronicles, Ezra, Nehemiah, Esther'],
  ['Name the seven churches of Asia in Revelation.',7,'Ephesus, Smyrna, Pergamos, Thyatira, Sardis, Philadelphia, Laodicea (Revelation 1:11)'],
  ['Say the ten commandments.',10,'No other gods; no graven image; not take the name of the LORD in vain; remember the sabbath day; honour thy father and thy mother; not kill; not commit adultery; not steal; not bear false witness; not covet (Exodus 20:3\u201317)'],
  ['Name the twelve minor prophets.',12,'Hosea, Joel, Amos, Obadiah, Jonah, Micah, Nahum, Habakkuk, Zephaniah, Haggai, Zechariah, Malachi']
 ];
 root.innerHTML=`<div class="gbar"><span class="note"></span><button type="button" class="gold" data-a="start">Start the round</button><button type="button" class="gold" data-a="plus">+1 right answer</button><button type="button" data-a="done">Task finished</button></div><div class="gt"><canvas class="play" width="1000" height="520"></canvas><div class="gtask"></div></div>`;
 const q=s=>root.querySelector(s),cv=q('canvas'),cx=cv.getContext('2d');
 const O={x:143,y:383},GR=460,GV=900,CAP=150,n=G.n;
 const mk=s=>{const i=new Image();i.src=DRAW.url(s);return i},imD=mk(DRAW.david()),imG=mk(DRAW.giant()),ready=i=>i.complete&&i.naturalWidth>0;
 const deck=G.shuffle(TASKS.map((_,i)=>i));
 let round=0,phase='ready',task=TASKS[deck[0]],count=0,elapsed=0,hits=0,total=Array(n).fill(0),gx=770,keys={},meter=1,lock=false,up=false,ball=null,drag=null,reload=0,flash=0,clang=0,raf=0,last=performance.now(),tick=0;
 const att=()=>round%n,def=()=>(round+1)%n;
 function panel(){
  const A=G.esc(G.name(att())),D=G.esc(G.name(def())),tally=total.map((v,i)=>`<div class="row" style="--c:${G.color(i)}"><span>${G.esc(G.name(i))} head hits</span><b>${v+(phase==='play'&&i===att()?hits:0)}</b></div>`).join('');
  let h=`<small>Round ${Math.min(round+1,n)} of ${n}</small>`;
  if(phase==='ready')h+=`<h3>${A} sling the stones. ${D} defend.</h3><p>${D}: send one player to the keyboard to be Goliath. The rest of the team does this task out loud:</p><h3>${G.esc(task[0])}</h3><p>Goliath moves with <kbd>\u2190</kbd> <kbd>\u2192</kbd> and holds <kbd>Space</kbd> to raise the shield.</p>`;
  else if(phase==='play')h+=`<p>${D}\u2019s task. The round ends when it is finished.</p><h3>${G.esc(task[0])}</h3><div class="big">${count} of ${task[1]}</div><p>Time: ${Math.floor(elapsed)} seconds</p>`;
  else h+=`<h3>${A} struck Goliath\u2019s head ${hits} ${hits===1?'time':'times'} in ${Math.floor(elapsed)} seconds.</h3><details><summary>Answer key for the task</summary>${G.esc(task[2])}</details>`;
  q('.gtask').innerHTML=h+tally;
  q('.note').innerHTML=phase==='ready'?`${G.who(att())} attack, ${G.who(def())} defend.`:phase==='play'?`${G.who(att())}: sling! ${G.who(def())}: finish the task to stop them.`:phase==='over'?'Every team has attacked.':`Next: ${G.who((round+1)%n)} attack.`;
  const s=q('[data-a=start]');s.hidden=phase==='play'||phase==='over';s.textContent=phase==='between'?'Next round':'Start the round';
  q('[data-a=plus]').hidden=q('[data-a=done]').hidden=phase!=='play';
  G.turn(phase==='play'||phase==='ready'?att():-1);
 }
 function endRound(){
  if(phase!=='play')return;
  total[att()]+=hits;G.add(att(),hits*100);ball=null;drag=null;
  phase=round+1>=n?'over':'between';G.beep(880,.3);panel();
  if(phase==='over')setTimeout(()=>{if(raf)G.finish()},2200);
 }
 function start(){
  if(phase==='between'){round++;task=TASKS[deck[round%deck.length]];phase='ready';hits=0;count=0;elapsed=0;panel();return}
  if(phase!=='ready')return;
  phase='play';hits=0;count=0;elapsed=0;gx=770;meter=1;lock=false;ball=null;reload=0;panel();G.beep(660,.2);
 }
 function plus(){if(phase!=='play')return;count++;G.beep(520+count*20,.08);if(count>=task[1])endRound();else panel()}
 const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*520/r.height}};
 const pull=p=>{let dx=O.x-p.x,dy=O.y-p.y;const d=Math.hypot(dx,dy)||1,m=Math.min(d,160);return{x:dx/d*m,y:dy/d*m}};
 cv.onpointerdown=e=>{if(phase!=='play'||ball||reload>0)return;drag=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}};
 cv.onpointermove=e=>{if(drag)drag=pt(e)};
 cv.onpointerup=cv.onpointercancel=()=>{if(!drag)return;const v=pull(drag);drag=null;if(phase!=='play'||Math.hypot(v.x,v.y)<25)return;ball={x:O.x,y:O.y,vx:v.x*7,vy:v.y*7};G.beep(400,.08)};
 const KEY={ArrowLeft:'left',ArrowRight:'right',' ':'shield',Spacebar:'shield',ArrowUp:'shield'};
 const kd=e=>{const k=KEY[e.key];if(k&&phase==='play'){keys[k]=true;e.preventDefault()}else if(e.key==='Enter'&&phase==='play'&&!/BUTTON|INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')){plus();e.preventDefault()}};
 const ku=e=>{const k=KEY[e.key];if(k)keys[k]=false};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 function step(dt){
  if(flash>0)flash-=dt;if(clang>0)clang-=dt;if(reload>0)reload-=dt;
  if(phase!=='play')return;
  elapsed+=dt;tick+=dt;if(tick>.25){tick=0;panel()}
  if(elapsed>=CAP){endRound();return}
  gx=Math.max(540,Math.min(860,gx+((keys.right?1:0)-(keys.left?1:0))*360*dt));
  /* the shield can be held up for about two seconds, then needs a rest */
  up=!!keys.shield&&!lock&&meter>0;
  if(up){meter-=dt/2;if(meter<=0){meter=0;lock=true}}else{meter=Math.min(1,meter+dt/3.5);if(lock&&meter>.4)lock=false}
  if(!ball)return;
  for(let i=0;i<4;i++){
   const h=dt/4;ball.vy+=GV*h;ball.x+=ball.vx*h;ball.y+=ball.vy*h;
   if(up&&Math.abs(ball.x-(gx-112))<34&&Math.abs(ball.y-205)<100){clang=.5;G.beep(240,.12);ball=null;reload=.45;return}
   if(Math.hypot(ball.x-gx,ball.y-216)<86){hits++;flash=.6;G.beep(990,.18);ball=null;reload=.45;panel();return}
   if(Math.abs(ball.x-gx)<66&&ball.y>300&&ball.y<GR){clang=.4;G.beep(200,.1);ball=null;reload=.45;return}
   if(ball.y>GR||ball.x>1010||ball.x<-10){ball=null;reload=.3;return}
  }
 }
 function draw(){
  const sky=cx.createLinearGradient(0,0,0,GR);sky.addColorStop(0,'#6fc3ff');sky.addColorStop(1,'#d9f3ff');
  cx.fillStyle=sky;cx.fillRect(0,0,1000,GR);
  cx.fillStyle='#6cc04a';cx.beginPath();cx.ellipse(220,GR+30,380,120,0,0,7);cx.fill();cx.fillStyle='#5cb04a';cx.beginPath();cx.ellipse(820,GR+30,360,140,0,0,7);cx.fill();
  cx.fillStyle='#a5d86a';cx.fillRect(0,GR,1000,60);
  if(ready(imD))cx.drawImage(imD,111-48,GR-136.8,96,148.8);
  let px=O.x,py=O.y;
  if(drag){const v=pull(drag);px=O.x-v.x;py=O.y-v.y;
   cx.fillStyle='rgba(255,255,255,.8)';let x=O.x,y=O.y,vx=v.x*7,vy=v.y*7;
   for(let i=0;i<4;i++){vy+=GV*.06;x+=vx*.06;y+=vy*.06;cx.beginPath();cx.arc(x,y,4,0,7);cx.fill()}
   cx.strokeStyle='#4a2f1a';cx.lineWidth=3;cx.beginPath();cx.moveTo(O.x,O.y);cx.lineTo(px,py);cx.stroke()}
  if(phase==='play'&&!ball&&reload<=0){cx.fillStyle='#555';cx.beginPath();cx.arc(px,py,9,0,7);cx.fill()}
  cx.save();cx.translate(gx,GR);if(flash>0)cx.rotate(Math.sin(flash*30)*.05);
  cx.strokeStyle='#1d2a4d';cx.lineWidth=8;cx.beginPath();cx.moveTo(132,-330);cx.lineTo(132,0);cx.stroke();
  cx.fillStyle='#b3bccb';cx.beginPath();cx.moveTo(132,-372);cx.lineTo(114,-326);cx.lineTo(150,-326);cx.closePath();cx.fill();cx.lineWidth=5;cx.stroke();
  if(ready(imG))cx.drawImage(imG,-148,-421.8,296,459);
  const shy=up?-255:-95;cx.lineWidth=7;cx.strokeStyle='#1d2a4d';cx.fillStyle=clang>0?'#ffe08a':'#c98a4a';cx.beginPath();cx.ellipse(-112,shy,34,100,0,0,7);cx.fill();cx.stroke();
  cx.fillStyle='#ffcf33';cx.beginPath();cx.ellipse(-112,shy,13,40,0,0,7);cx.fill();cx.lineWidth=4;cx.stroke();
  cx.restore();
  /* shield strength */
  cx.fillStyle='#1d2a4d';cx.fillRect(gx-62,34,124,18);cx.fillStyle=lock?'#e8384f':'#22b86b';cx.fillRect(gx-59,37,118*meter,12);
  cx.fillStyle='#1d2a4d';cx.font='900 16px Nunito,sans-serif';cx.textAlign='center';cx.fillText('SHIELD',gx,28);
  if(ball){cx.fillStyle='#444';cx.beginPath();cx.arc(ball.x,ball.y,8,0,7);cx.fill()}
  if(flash>0){cx.font='400 70px "Lilita One",sans-serif';cx.fillStyle='#f2542d';cx.strokeStyle='#1d2a4d';cx.lineWidth=6;cx.strokeText('HIT!',gx,110);cx.fillText('HIT!',gx,110)}
  cx.textAlign='left';cx.font='400 40px "Lilita One",sans-serif';cx.lineWidth=6;cx.strokeStyle='#1d2a4d';cx.fillStyle='#ffcf33';
  if(phase!=='ready'){cx.strokeText('Head hits: '+hits,20,48);cx.fillText('Head hits: '+hits,20,48)}
 }
 function loop(now){const dt=Math.min(.04,(now-last)/1000);last=now;step(dt);draw();raf=requestAnimationFrame(loop)}
 G.onTap(()=>{});
 G.on(root,{start,plus,done:endRound});
 panel();raf=requestAnimationFrame(loop);
 this.stop=()=>{cancelAnimationFrame(raf);raf=0;removeEventListener('keydown',kd);removeEventListener('keyup',ku);G.offTap()};
},unmount(){this.stop&&this.stop()}};
