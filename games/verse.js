/* 12. Verse Builder: the words of a KJV verse are shuffled. Tap them back into order before the clock runs out. */
REG[11]={mount(root,G){
 G.css('css-verse',`
.vb{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(14px,2.4vw,30px);display:flex;flex-direction:column;gap:16px;min-height:clamp(280px,50vh,500px)}
.vb .line{min-height:3.2em;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;padding:12px;border:3px dashed var(--ink);border-radius:18px;background:var(--soft);font-size:clamp(20px,2.6vw,38px);font-weight:900}
.vb .line span{background:#c5f5d6;border:3px solid var(--ok);border-radius:12px;padding:.05em .45em;animation:pop .25s}
.vb .line em{font-style:normal;color:var(--mute);font-weight:800;font-size:.7em;align-self:center}
.vb .pool{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.vb .pool button{font-size:clamp(20px,2.6vw,38px);padding:.15em .6em;background:var(--gold)}
.vb .pool button.used{visibility:hidden}
.vb .pool button.no{animation:shake .35s;background:#ffd9de}
.vb .bar{height:18px;border:3px solid var(--ink);border-radius:9px;background:var(--soft);overflow:hidden}
.vb .bar i{display:block;height:100%;background:var(--gold);transition:width .25s linear}
.vb .ref{font-weight:900;color:var(--mute);text-align:right}`);
 /* [verse, reference, level] */
 const V=[
  ['Pray without ceasing.','1 Thessalonians 5:17',1],
  ['The LORD is my shepherd; I shall not want.','Psalm 23:1',1],
  ['Be still, and know that I am God','Psalm 46:10',1],
  ['In the beginning God created the heaven and the earth.','Genesis 1:1',1],
  ['Casting all your care upon him; for he careth for you.','1 Peter 5:7',1],
  ['I can do all things through Christ which strengtheneth me.','Philippians 4:13',1],
  ['Jesus Christ the same yesterday, and to day, and for ever.','Hebrews 13:8',2],
  ['Thy word is a lamp unto my feet, and a light unto my path.','Psalm 119:105',2],
  ['Let every thing that hath breath praise the LORD. Praise ye the LORD.','Psalm 150:6',2],
  ['Create in me a clean heart, O God; and renew a right spirit within me.','Psalm 51:10',2],
  ['Trust in the LORD with all thine heart; and lean not unto thine own understanding.','Proverbs 3:5',2],
  ['This is the day which the LORD hath made; we will rejoice and be glad in it.','Psalm 118:24',2],
  ['Now faith is the substance of things hoped for, the evidence of things not seen.','Hebrews 11:1',3],
  ['The fear of the LORD is the beginning of wisdom: and the knowledge of the holy is understanding.','Proverbs 9:10',3],
  ['For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.','Romans 6:23',3],
  ['For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.','John 3:16',3]
 ];
 const decks={};
 const pick=l=>{let d=decks[l];if(!d||!d.length)d=decks[l]=G.shuffle(V.map((_,i)=>i).filter(i=>V[i][2]===l));return V[d.pop()]};
 let extra=0,t=G.first||0,turn=0,cur=null,words=[],tiles=[],next=0,left=0,limit=1,iv=0,phase='ready',msg='';
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="start">Start</button><button type="button" data-a="more" title="Make the game longer"></button></div><div class="vb"><div class="bar"><i></i></div><div class="line"></div><div class="pool"></div><div class="ref"></div></div>`;
 const q=s=>root.querySelector(s),TURNS=()=>G.n*3+extra;
 function draw(){
  q('.line').innerHTML=phase==='ready'?'<em>The verse is built here, word by word.</em>':words.slice(0,phase==='done'?words.length:next).map(w=>`<span>${G.esc(w)}</span>`).join('')||'<em>Tap the first word.</em>';
  q('.pool').innerHTML=phase==='go'?tiles.map((x,i)=>`<button type="button" data-a="word" data-i="${i}" class="${x.used?'used':''}">${G.esc(x.w)}</button>`).join(''):'';
  q('.ref').textContent=phase==='done'?cur[1]:'';
  q('.bar i').style.width=(phase==='go'?Math.max(0,left/limit*100):0)+'%';
  q('.note').innerHTML=phase==='go'?`${G.who(t)} builds the verse`:phase==='done'?msg:`${G.who(t)} is up next.`;
  q('.log').textContent=`Turn ${Math.min(turn+1,TURNS())} of ${TURNS()}`+(phase==='go'?`. ${Math.ceil(left)} seconds`:'');
  {const m=q('[data-a=more]');m.textContent=`+${G.n} verses`;m.hidden=phase==='go'}
  const b=q('[data-a=start]');b.hidden=phase==='go';b.textContent=turn>=TURNS()?'See the results':phase==='ready'?'Start':'Next verse';
  G.turn(phase==='go'?t:-1);
 }
 function end(ok){
  clearInterval(iv);const p=ok?100+Math.ceil(left)*10:next*10;G.add(t,p);if(ok)G.good();else G.bad();
  msg=ok?`${G.esc(G.name(t))} built it with ${Math.ceil(left)} seconds left. +${p}`:`Out of time. ${G.esc(G.name(t))} placed ${next} of ${words.length} words. +${p}`;
  phase='done';turn++;t=(t+1)%G.n;draw();
 }
 G.on(root,{
  /* a longer game: one more verse for each team */
  more(){extra+=G.n;G.beep(660,.1);draw()},
  start(){
   if(turn>=TURNS()){G.finish();return}
   cur=pick(Math.min(3,1+Math.floor(turn/G.n)));words=cur[0].split(' ');
   do{tiles=G.shuffle(words.map(w=>({w,used:false})))}while(words.length>2&&tiles.every((x,i)=>x.w===words[i]));
   next=0;limit=left=20+words.length*3;phase='go';clearInterval(iv);
   iv=setInterval(()=>{left-=.25;if(left<=0){left=0;end(false)}else{q('.bar i').style.width=left/limit*100+'%';q('.log').textContent=`Turn ${turn+1} of ${TURNS()}. ${Math.ceil(left)} seconds`}},250);
   draw()},
  word(b){
   if(phase!=='go')return;const x=tiles[+b.dataset.i];if(x.used)return;
   if(x.w===words[next]){x.used=true;next++;G.beep(500+next*25,.07);if(next>=words.length){end(true);return}draw()}
   else{left=Math.max(0,left-3);G.beep(150,.15);b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}
  }
 });
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='go')return false;t=i;draw()};
 draw();
 this.stop=()=>clearInterval(iv);
},unmount(){this.stop&&this.stop()}};
