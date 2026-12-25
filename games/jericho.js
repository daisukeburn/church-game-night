/* 3. Walls of Jericho: a tapping race. Hammer the buzzer to march seven laps, and stand still when the horn says halt. */
REG[2]={mount(root,G){
 G.css('css-jericho2',`
.jsig{font:400 clamp(30px,5vw,70px)/1.1 var(--display);text-align:center;padding:.15em .5em;border:5px solid var(--ink);border-radius:22px;box-shadow:0 8px 0 var(--ink);background:#fff}
.jsig.go{background:#22b86b;color:#fff}
.jsig.halt{background:var(--bad);color:#fff;animation:shake .4s}
.jw{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px}
.jw section{background:linear-gradient(#f2b76b,#d98a3a 70%,#a5672a);padding:12px;border-top:12px solid var(--c);min-height:clamp(260px,46vh,440px);display:flex;flex-direction:column;justify-content:flex-end;gap:5px;color:#2a1605;overflow:hidden}
.jw h3{font-size:24px;margin-bottom:auto}
.jw h3 small{display:block;font:900 17px var(--body)}
.jw .row{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.jw .row i{height:clamp(14px,3vh,26px);background:#8c5a3c;border-radius:4px;border:2px solid #5b3722}
.jw .lapbar{height:16px;border:3px solid var(--ink);border-radius:9px;background:#fff;overflow:hidden;margin-top:6px}
.jw .lapbar i{display:block;height:100%;background:var(--c);width:0}
.jw .march{display:flex;height:clamp(50px,8vh,80px)}
.jw .march span{height:100%}
.jw section.oops{animation:shake .35s;filter:brightness(.8)}
.jw button{font-size:clamp(18px,2vw,26px);background:var(--c);color:#fff;margin-top:6px}`);
 const LAPS=7,STEPS=10,KEY=['A','L','F','J'];
 let steps,phase='ready',halt=false,haltAt=0,to=0,els=[];
 root.innerHTML=`<div class="gbar"><span class="note"></span><button type="button" class="gold" data-a="start">Start the march</button></div><div class="jsig">Get ready</div><div class="jw"></div>`;
 const q=s=>root.querySelector(s),sig=q('.jsig'),row='<div class="row"><i></i><i></i><i></i><i></i><i></i></div>';
 function build(){
  q('.jw').innerHTML=steps.map((_,k)=>`<section style="--c:${G.color(k)}"><h3>${G.esc(G.name(k))}<small></small></h3><div class="rows"></div><div class="march">${['#8b5cf6','#ffcf33','#e8384f'].map(c=>`<span>${DRAW.priest('#fff',c)}</span>`).join('')}</div><div class="lapbar"><i></i></div><button type="button" data-a="tap" data-i="${k}">MARCH (key ${KEY[k]})</button></section>`).join('');
  els=[...q('.jw').children].map(s=>({s,lap:s.querySelector('small'),rows:s.querySelector('.rows'),bar:s.querySelector('.lapbar i'),laps:-1}));
  steps.forEach((_,k)=>upd(k));
 }
 function upd(k){
  const e=els[k],laps=Math.min(LAPS,Math.floor(steps[k]/STEPS));
  if(laps!==e.laps){e.laps=laps;e.lap.textContent=laps>=LAPS?'The wall fell down flat':`Lap ${laps+1} of ${LAPS}`;e.rows.innerHTML=row.repeat(LAPS-laps)}
  e.bar.style.width=(laps>=LAPS?100:(steps[k]%STEPS)/STEPS*100)+'%';
 }
 function setSig(text,cls){sig.textContent=text;sig.className='jsig '+(cls||'')}
 function cycle(){
  if(phase!=='go')return;
  halt=false;setSig('MARCH!','go');G.beep(700,.12);
  to=setTimeout(()=>{if(phase!=='go')return;halt=true;haltAt=performance.now();setSig('HALT! Stand still','halt');G.beep(180,.4);to=setTimeout(cycle,1200+Math.random()*1300)},2200+Math.random()*3000);
 }
 function tap(k){
  if(phase!=='go'||!(k>=0&&k<steps.length))return;
  if(halt){if(performance.now()-haltAt<300)return;steps[k]=Math.max(0,steps[k]-5);const s=els[k].s;s.classList.remove('oops');void s.offsetWidth;s.classList.add('oops');G.beep(140,.08)}
  else steps[k]++;
  upd(k);
  if(steps[k]>=LAPS*STEPS){
   phase='over';clearTimeout(to);setSig('SHOUT! The wall is down','go');
   steps.forEach((v,i)=>G.add(i,i===k?500:Math.floor(v/STEPS)*50));
   q('.note').innerHTML=`${G.who(k)} brought the wall down!`;G.finish(`${G.name(k)} brought the wall down!`);
  }
 }
 function start(){
  clearTimeout(to);steps=Array(G.n).fill(0);build();phase='count';q('[data-a=start]').hidden=true;
  q('.note').textContent='Tap fast to march. Tapping during a halt costs you half a lap.';
  let c=3;const tick=()=>{if(c>0){setSig(String(c));G.beep(440,.1);c--;to=setTimeout(tick,800)}else{phase='go';cycle()}};tick();
 }
 steps=Array(G.n).fill(0);build();
 q('.note').textContent='Each team taps its buzzer, its key, or its MARCH button.';
 G.onTap(tap);
 G.on(root,{start,tap(b){tap(+b.dataset.i)}});
 this.stop=()=>{clearTimeout(to);G.offTap();phase='over'};
},unmount(){this.stop&&this.stop()}};
