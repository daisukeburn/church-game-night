/* 11. Tower of Babel: Put It in Order. The blocks of Babel's tower each carry one item of a Bible list, stacked out of order.
   The team takes the blocks off the tower and sets them in the right order in the box beside it, so the tower comes down as the list is built.
   Score = blocks in the right place, plus a bonus for the seconds saved. */
REG[10]={mount(root,G){
 G.css('css-babel',`
.bo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:stretch}
.bo .sky{position:relative;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;overflow:hidden;background:#f6b26b;min-height:clamp(340px,64vh,680px);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:12px 16px 0}
.bo .sky>svg.scene{position:absolute;inset:0;width:100%;height:100%;display:block}
.bo .tower{display:flex;flex-direction:column-reverse;align-items:center;width:92%;position:relative;z-index:1}
/* every block is a course of baked brick: mortar lines, a lit top edge and a shaded underside */
.bo .tower button{display:block;margin-top:-3px;border:3px solid var(--ink);border-radius:7px;font:800 clamp(14px,1.45vw,22px)/1.1 var(--body);color:#fff;text-shadow:0 2px 0 rgba(60,28,8,.85),0 0 6px rgba(60,28,8,.6);padding:.42em .5em;cursor:grab;touch-action:none;user-select:none;text-align:center;
 background:
  linear-gradient(rgba(255,235,190,.45),rgba(255,235,190,0) 28%,rgba(70,30,5,0) 70%,rgba(70,30,5,.38)),
  repeating-linear-gradient(90deg,rgba(90,42,12,.34) 0 2px,transparent 2px 46px),
  linear-gradient(#cf8f4f,#b8763a);
 box-shadow:inset 0 3px 0 rgba(255,240,205,.5),inset 0 -4px 0 rgba(70,30,5,.3),0 4px 0 rgba(60,28,8,.35)}
.bo .tower button:nth-child(odd){background:
  linear-gradient(rgba(255,235,190,.4),rgba(255,235,190,0) 28%,rgba(70,30,5,0) 70%,rgba(70,30,5,.4)),
  repeating-linear-gradient(90deg,transparent 0 23px,rgba(90,42,12,.34) 23px 25px,transparent 25px 46px),
  linear-gradient(#c07f42,#a96a31)}
.bo .tower button:hover:not(:disabled){filter:brightness(1.14);transform:translateY(-2px)}
.bo .tower button:disabled{cursor:default;opacity:1}
.bo .plinth{position:relative;z-index:1;width:100%;height:clamp(26px,5vh,48px);margin-top:-3px;border:3px solid var(--ink);border-bottom:0;border-radius:10px 10px 0 0;
 background:linear-gradient(rgba(255,235,190,.4),rgba(70,30,5,.25)),repeating-linear-gradient(90deg,rgba(90,42,12,.3) 0 2px,transparent 2px 58px),linear-gradient(#9c6230,#84501f);display:flex;justify-content:center;align-items:flex-end}
.bo .plinth i{display:block;width:13%;height:78%;background:#3b2412;border:3px solid var(--ink);border-bottom:0;border-radius:99px 99px 0 0}
.bo .cap{position:absolute;left:0;right:0;top:10px;text-align:center;font:400 clamp(15px,1.6vw,24px) var(--display);color:#fff;text-shadow:0 2px 0 var(--ink);z-index:2}
.bo .sky.over{box-shadow:0 8px 0 var(--ink),0 0 0 5px var(--hot)}
.bo .rubble{font:400 clamp(24px,2.8vw,44px) var(--display);color:#fff;text-shadow:0 3px 0 var(--ink);margin-bottom:10%;animation:pop .4s}
.bo .list{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(12px,1.6vw,22px);display:flex;flex-direction:column;gap:8px}
.bo h3{font-size:clamp(20px,2.3vw,34px);line-height:1.15}
.bo .sub{font-weight:800;color:var(--mute);font-size:clamp(14px,1.3vw,19px)}
.bo .bar{height:16px;border:3px solid var(--ink);border-radius:9px;background:var(--soft);overflow:hidden}
.bo .bar i{display:block;height:100%;background:var(--ok);width:100%}
.bo ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.bo ol.two{grid-template-columns:1fr 1fr;grid-auto-flow:column}
.bo li{display:flex;align-items:center;gap:8px;min-width:0}
.bo li b{font:400 clamp(16px,1.6vw,24px) var(--display);width:1.5em;text-align:right;color:var(--mute);flex:none}
.bo li .slot{flex:1;min-width:0;min-height:2.3em;display:flex;align-items:center;border:3px dashed #b8c4d6;border-radius:12px;font:800 clamp(15px,1.6vw,25px)/1.12 var(--body);padding:.3em .6em;color:#9aa7bb;background:var(--soft)}
.bo li .slot.full{border:3px solid var(--ink);border-radius:8px;color:#fff;text-shadow:0 2px 0 rgba(60,28,8,.85);cursor:grab;touch-action:none;user-select:none;box-shadow:inset 0 3px 0 rgba(255,240,205,.5),inset 0 -4px 0 rgba(70,30,5,.3),0 3px 0 var(--ink);background:repeating-linear-gradient(90deg,rgba(90,42,12,.34) 0 2px,transparent 2px 46px),linear-gradient(#cf8f4f,#b8763a)}
.bo li .slot.over{border-color:var(--hot);border-style:solid;background:var(--gold);color:var(--ink);text-shadow:none}
.bo li .slot.ok{background:#c5f5d6;color:var(--ink);text-shadow:none;border:3px solid var(--ok);box-shadow:none;cursor:default}
.bo li .slot.no{background:#ffd9de;color:var(--ink);text-shadow:none;border:3px solid var(--bad);box-shadow:none;cursor:default;flex-direction:column;align-items:flex-start}
.bo li small{display:block;font-weight:800;font-size:.72em;opacity:.8}
.bo .lift{opacity:.25}
.boghost{position:fixed;z-index:60;pointer-events:none;font:800 clamp(15px,1.6vw,25px)/1.12 var(--body);padding:.42em .8em;color:#fff;text-shadow:0 2px 0 rgba(60,28,8,.85);border:3px solid var(--ink);border-radius:8px;box-shadow:inset 0 3px 0 rgba(255,240,205,.5),inset 0 -4px 0 rgba(70,30,5,.3),0 12px 0 rgba(29,42,77,.3);transform:rotate(-3deg);max-width:38vw;background:repeating-linear-gradient(90deg,rgba(90,42,12,.34) 0 2px,transparent 2px 46px),linear-gradient(#e3a565,#c98a4a)}
.bo .calc{font:800 clamp(15px,1.5vw,22px)/1.35 var(--body);background:var(--soft);border:3px solid var(--ink);border-radius:14px;padding:.5em .8em}
.bo .calc b{font:400 1.25em var(--display);color:var(--hot)}
.bo .big{font:400 clamp(40px,6vw,90px) var(--display);color:var(--hot);text-align:center;margin:auto}
@media (max-width:820px){.bo{grid-template-columns:1fr}.bo .sky{min-height:240px}}`);
 /* [title, what the order is, the items in the right order, reference, level] */
 const SETS=[
  ['The seven days of creation','What God did, from the first day to the seventh',['Light','The firmament, called Heaven','Dry land, seas and plants','Sun, moon and stars','Fish and fowl','Beasts and man','God rested'],'Genesis 1:1\u20132:3',1],
  ['The first books of the Old Testament','The order they come in the Bible',['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth'],'Old Testament',1],
  ['The first books of the New Testament','The order they come in the Bible',['Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians'],'New Testament',1],
  ['The life of Jesus','From first to last',['Born in Bethlehem','Baptized in Jordan','Tempted in the wilderness','Feeds the five thousand','Transfigured on the mount','Rides into Jerusalem on an ass','Crucified','Rises the third day'],'The four Gospels',1],
  ['The ten commandments','The order God spoke them',['No other gods before me','No graven image','Not take the name of the LORD in vain','Remember the sabbath day','Honour thy father and thy mother','Thou shalt not kill','Thou shalt not commit adultery','Thou shalt not steal','Thou shalt not bear false witness','Thou shalt not covet'],'Exodus 20:3\u201317',2],
  ['The ten plagues of Egypt','From the first plague to the last',['Water turned to blood','Frogs','Lice','Flies','Murrain of cattle','Boils','Hail','Locusts','Darkness','Death of the firstborn'],'Exodus 7\u201312',2],
  ['Old Testament history','From first to last',['The flood','The tower of Babel','God calls Abram','Joseph is sold into Egypt','Israel crosses the Red sea','The walls of Jericho fall','David becomes king','Solomon builds the temple','Judah is carried away to Babylon'],'Genesis to 2 Kings',2],
  ['The whole armour of God','The order Paul lists it',['Loins girt about with truth','The breastplate of righteousness','Feet shod with the gospel of peace','The shield of faith','The helmet of salvation','The sword of the Spirit'],'Ephesians 6:14\u201317',2],
  ['Letters of Paul','The order they come in the Bible',['Romans','1 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','1 Timothy','Titus','Philemon'],'New Testament',2],
  ['The beatitudes','The order Jesus spoke them: Blessed are\u2026',['the poor in spirit','they that mourn','the meek','they which do hunger and thirst after righteousness','the merciful','the pure in heart','the peacemakers','they which are persecuted for righteousness\u2019 sake'],'Matthew 5:3\u201310',3],
  ['Books of the prophets','The order they come in the Bible',['Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah'],'Old Testament',3],
  ['The last books of the New Testament','The order they come in the Bible',['Hebrews','James','1 Peter','2 Peter','1 John','Jude','Revelation'],'New Testament',3],
  ['The fruit of the Spirit','The order Paul writes it',['Love','Joy','Peace','Longsuffering','Gentleness','Goodness','Faith','Meekness','Temperance'],'Galatians 5:22\u201323',3]
 ];
 const PLACE=50,SEC=3,n=G.n;
 let LIMIT=Math.min(SETS.length,n*3);
 const used=[];
 const pick=l=>{let p=SETS.filter(s=>!used.includes(s)&&s[4]===l);if(!p.length)p=SETS.filter(s=>!used.includes(s));const s=p[Math.floor(Math.random()*p.length)];used.push(s);return s};
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="start">Start</button><button type="button" class="gold" data-a="done">Done (Space)</button><button type="button" data-a="more"></button></div>
 <div class="bo"><div class="sky" data-drop="tower"><svg class="scene" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4b8a"/><stop offset=".3" stop-color="#e2788a"/><stop offset=".55" stop-color="#ffb46b"/><stop offset=".74" stop-color="#ffe3a3"/></linearGradient>
 <radialGradient id="bsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8dc"/><stop offset=".55" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffb46b" stop-opacity="0"/></radialGradient>
 <linearGradient id="bsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b071"/><stop offset="1" stop-color="#c78646"/></linearGradient></defs>
 <rect width="400" height="520" fill="url(#bsky)"/>
 <circle cx="318" cy="212" r="120" fill="url(#bsun)"/><circle cx="318" cy="212" r="38" fill="#fff6d2"/>
 <g fill="#fff" opacity=".55"><ellipse cx="74" cy="92" rx="52" ry="11"/><ellipse cx="112" cy="82" rx="34" ry="10"/><ellipse cx="300" cy="62" rx="60" ry="10"/><ellipse cx="262" cy="72" rx="30" ry="8"/><ellipse cx="180" cy="150" rx="46" ry="7"/></g>
 <g fill="#3a2a55" opacity=".5"><path d="M40 60l6 4 6-4M62 72l5 3 5-3M330 120l6 4 6-4M352 108l5 3 5-3" fill="none" stroke="#3a2a55" stroke-width="2.5" stroke-linecap="round"/></g>
 <path d="M0 372L48 330L96 356L150 316L214 352L268 322L330 350L400 318L400 520L0 520Z" fill="#b88a8f" opacity=".7"/>
 <path d="M0 396C60 372 110 384 170 396S300 376 400 392L400 520L0 520Z" fill="#d99a63"/>
 <g fill="#8a5a36" opacity=".8"><rect x="18" y="372" width="26" height="24"/><rect x="48" y="364" width="18" height="32"/><rect x="70" y="378" width="30" height="18"/><path d="M48 364l9-9 9 9z"/><rect x="330" y="370" width="22" height="26"/><rect x="356" y="362" width="16" height="34"/><rect x="376" y="376" width="20" height="20"/></g>
 <g stroke="#4f7a3a" stroke-width="4" stroke-linecap="round" fill="none"><path d="M118 398C116 384 119 374 122 364"/><path d="M122 364c-10-6-18-4-24 2M122 364c10-6 18-4 24 2M122 364c-4-10-12-12-18-12M122 364c4-10 12-12 18-12"/><path d="M298 398c2-12 0-20-3-28"/><path d="M295 370c-9-5-16-3-21 2M295 370c9-5 16-3 21 2M295 370c-3-9-10-10-15-10M295 370c3-9 10-10 15-10"/></g>
 <path d="M0 412C80 398 150 420 230 410S340 398 400 410L400 520L0 520Z" fill="url(#bsand)"/>
 <path d="M0 462C70 448 160 470 250 458S360 450 400 458L400 520L0 520Z" fill="#b97a3f"/>
 <g fill="#8a5a2c" opacity=".55"><ellipse cx="40" cy="486" rx="26" ry="5"/><ellipse cx="366" cy="494" rx="30" ry="5"/><ellipse cx="96" cy="506" rx="18" ry="4"/></g>
</svg><div class="tower"></div><div class="plinth"><i></i></div><div class="cap"></div></div><div class="list"></div></div>`;
 const q=s=>root.querySelector(s);
 /* tower: the items still on the tower, bottom block first. slots: what the team has set in each place, or -1. */
 let t=G.first||0,turn=0,cur=null,tower=[],slots=[],phase='ready',secs=0,par=60,iv=0,res=null;
 function sky(){
  const N=cur?cur[2].length:9,T=q('.tower');
  if(phase==='ready')T.innerHTML=Array.from({length:9},(_,i)=>`<button type="button" disabled style="width:${98-i*7}%">&nbsp;</button>`).join('');
  else T.innerHTML=tower.length?tower.map((it,i)=>`<button type="button" data-a="block" data-src="t" data-it="${it}" ${phase==='done'?'disabled':''} style="width:${Math.round(100-i*(30/Math.max(1,N-1)))}%">${G.esc(cur[2][it])}</button>`).join(''):'<div class="rubble">The tower is down!</div>';
  q('.cap').textContent=phase==='ready'?'The tower of Babel':tower.length?`${tower.length} ${tower.length===1?'block':'blocks'} left on the tower`:'';
 }
 function list(){
  const L=q('.list');
  if(phase==='ready'){L.innerHTML=`<h3>${turn>=LIMIT?'All turns played':`${G.esc(G.name(t))}, get ready`}</h3><div class="sub">${turn>=LIMIT?'Press See the results.':'One member takes the mouse and the team calls out the order. Press Start when you are ready.'}</div><div class="big">${turn>=LIMIT?'\u2713':'?'}</div>`;return}
  const done=phase==='done',N=cur[2].length,two=N>6;
  L.innerHTML=`<h3>${G.esc(cur[0])}</h3><div class="sub">${G.esc(cur[1])}${done?'. '+G.esc(cur[3]):'. Drag each block off the tower into its place.'}</div>${done?'':'<div class="bar"><i></i></div>'}
  <ol class="${two?'two':''}" style="${two?`grid-template-rows:repeat(${Math.ceil(N/2)},auto)`:''}">${slots.map((it,i)=>{
   if(done){const ok=it===i;return `<li><b>${i+1}</b><div class="slot ${ok?'ok':'no'}">${it<0?'(left empty)':G.esc(cur[2][it])}${ok?'':`<small>Right answer: ${G.esc(cur[2][i])}</small>`}</div></li>`}
   return `<li><b>${i+1}</b><div class="slot ${it<0?'':'full'}" data-drop="slot" data-i="${i}" ${it<0?'':`data-a="unslot" data-src="s" data-it="${it}"`}>${it<0?'drop here':G.esc(cur[2][it])}</div></li>`}).join('')}</ol>
  ${done?`<div class="calc">In the right place: ${res.right} of ${res.total} \u00d7 ${PLACE} = <b>${res.place}</b><br>Time: ${res.secs} of ${res.par} seconds. Saved ${res.saved} \u00d7 ${SEC} = ${res.saved*SEC}, shared by ${res.right} of ${res.total} right = <b>${res.bonus}</b><br>Total for ${G.esc(G.name(res.team))}: <b>${res.place+res.bonus}</b></div>`:''}`;
  bar();
 }
 function bar(){const i=q('.bo .bar i');if(i){const f=Math.max(0,1-secs/par);i.style.width=f*100+'%';i.style.background=f>.5?'var(--ok)':f>.2?'var(--gold)':'var(--bad)'}}
 function draw(){
  sky();list();
  q('.note').innerHTML=phase==='go'?`${G.who(t)}: take the tower down in the right order, then press Space.`:phase==='done'?`${G.who(res.team)} scores ${res.place+res.bonus}.`:turn>=LIMIT?'Every team has played.':`${G.who(t)} is up next.`;
  q('.log').textContent=`Turn ${Math.min(turn+1,LIMIT)} of ${LIMIT}`+(phase==='go'?`. ${Math.floor(secs)} seconds`:'');
  const s=q('[data-a=start]');s.hidden=phase==='go';s.textContent=turn>=LIMIT&&phase!=='go'?'See the results':phase==='done'?'Next team':'Start';
  q('[data-a=done]').hidden=phase!=='go';
  const add=Math.min(n,SETS.length-LIMIT),m=q('[data-a=more]');m.textContent=`+${add} turns`;m.hidden=add<1||phase==='go';
  G.turn(phase==='go'||phase==='ready'&&turn<LIMIT?t:-1);
 }
 function finish(){
  if(phase!=='go')return;clearInterval(iv);endDrag();
  const total=slots.length,right=slots.filter((it,i)=>it===i).length,place=right*PLACE,used=Math.floor(secs),saved=Math.max(0,par-used),bonus=Math.round(saved*SEC*right/total);
  res={team:t,total,right,place,bonus,saved,par,secs:used};
  G.add(t,place+bonus);if(right===total)G.good();else if(right*2>=total)G.beep(660,.25);else G.bad();
  phase='done';turn++;t=(t+1)%n;draw();
 }
 /* moving a block: from the tower (t) or a place (s), to a place or back to the tower */
 function move(it,to){
  const from=slots.indexOf(it);
  if(to==='tower'){if(from>=0){slots[from]=-1;tower.push(it)}}
  else{const there=slots[to];if(there===it)return;
   if(from>=0){slots[from]=there;slots[to]=it}
   else{tower.splice(tower.indexOf(it),1);if(there>=0)tower.push(there);slots[to]=it}}
  G.beep(to==='tower'?300:700,.06);draw();
 }
 const H={
  start(){
   if(phase==='go')return;
   if(turn>=LIMIT){G.finish();return}
   if(phase==='done'){phase='ready';cur=null;draw();return}
   cur=pick(Math.min(3,1+Math.floor(turn/n)));const N=cur[2].length;
   do{tower=G.shuffle(cur[2].map((_,i)=>i))}while(tower.filter((it,i)=>it===N-1-i).length>1);
   slots=Array(N).fill(-1);secs=0;par=N*10;phase='go';clearInterval(iv);
   iv=setInterval(()=>{secs+=.25;bar();q('.log').textContent=`Turn ${turn+1} of ${LIMIT}. ${Math.floor(secs)} seconds`;if(secs>=par*2)finish()},250);
   G.beep(660,.15);draw()},
  /* a plain tap: a tower block goes to the first empty place, and a placed block goes back on the tower */
  block(b){if(phase!=='go'||skipClick)return;const i=slots.indexOf(-1);if(i>=0)move(+b.dataset.it,i)},
  unslot(b){if(phase!=='go'||skipClick)return;move(+b.dataset.it,'tower')},
  done(){finish()},
  /* a longer game: one more turn for each team, while there are lists left */
  more(){LIMIT=Math.min(SETS.length,LIMIT+n);G.beep(660,.1);draw()}
 };
 /* drag and drop with the mouse or a finger */
 let drag=null,skipClick=false;
 const dropAt=(x,y)=>{const el=document.elementFromPoint(x,y),d=el&&el.closest?el.closest('.bo [data-drop]'):null;return !d?null:d.dataset.drop==='tower'?'tower':+d.dataset.i};
 const mark=to=>{root.querySelectorAll('.bo .over').forEach(e=>e.classList.remove('over'));if(to===null||!drag)return;
  if(to==='tower'){if(slots.includes(drag.it))q('.sky').classList.add('over')}else{const e=root.querySelector(`.bo .slot[data-i="${to}"]`);if(e&&slots[to]!==drag.it)e.classList.add('over')}};
 function endDrag(){if(drag&&drag.ghost)drag.ghost.remove();drag=null;root.querySelectorAll('.bo .over').forEach(e=>e.classList.remove('over'))}
 const pd=e=>{if(phase!=='go'||e.button>0)return;const b=e.target.closest?e.target.closest('.bo [data-src]'):null;if(!b)return;drag={it:+b.dataset.it,x:e.clientX,y:e.clientY,on:false,ghost:null,el:b,text:b.textContent}};
 const pm=e=>{if(!drag)return;
  if(!drag.on){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;drag.on=true;
   const g=document.createElement('div');g.className='boghost';g.textContent=drag.text;document.body.appendChild(g);drag.ghost=g;drag.el.classList.add('lift')}
  drag.ghost.style.left=e.clientX+14+'px';drag.ghost.style.top=e.clientY-18+'px';mark(dropAt(e.clientX,e.clientY));e.preventDefault()};
 const pu=e=>{if(!drag)return;const d=drag;endDrag();if(!d.on)return;
  skipClick=true;setTimeout(()=>{skipClick=false},0);
  const to=dropAt(e.clientX,e.clientY);
  if(phase==='go'&&to!==null)move(d.it,to);else draw()};
 addEventListener('pointerdown',pd);addEventListener('pointermove',pm,{passive:false});addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
 G.on(root,H);
 /* the space bar says "we are done" */
 const key=e=>{if(e.code==='Space'&&phase==='go'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')){e.preventDefault();finish()}};
 addEventListener('keydown',key);
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='go')return false;t=i;if(phase==='done'){phase='ready';cur=null}draw()};
 draw();
 this.stop=()=>{clearInterval(iv);endDrag();removeEventListener('keydown',key);removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu)};
},unmount(){this.stop&&this.stop()}};
