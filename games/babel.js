/* 11. Tower of Babel: Put It in Order. The blocks of Babel's tower each carry one item of a Bible list, stacked out of order.
   The team takes the blocks off the tower and sets them in the right order in the box beside it, so the tower comes down as the list is built.
   Score = blocks in the right place, plus a bonus for the seconds saved. */
REG[10]={mount(root,G){
 G.css('css-babel',`
.bo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:stretch}
.bo .sky{position:relative;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;overflow:hidden;background:linear-gradient(#ffd89a,#ffb36b 62%,#d98a4e 62%,#c97a40);min-height:clamp(340px,64vh,680px);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:12px 12px 9%}
.bo .sun{position:absolute;top:6%;right:8%;width:13%;aspect-ratio:1;border-radius:50%;background:#fff3c4;border:4px solid var(--ink)}
.bo .tower{display:flex;flex-direction:column-reverse;align-items:center;width:100%;position:relative}
.bo .tower button{display:block;margin-top:-3px;background:#c98a4a;border:3px solid var(--ink);border-radius:8px;box-shadow:none;font:800 clamp(14px,1.45vw,22px)/1.1 var(--body);color:#fff;text-shadow:0 1px 0 rgba(29,42,77,.7);padding:.36em .5em;cursor:grab;touch-action:none;user-select:none;text-align:center}
.bo .tower button:nth-child(odd){background:#b9763a}
.bo .tower button:hover{background:#e0a25e;transform:none;box-shadow:none}
.bo .cap{position:absolute;left:0;right:0;bottom:1.5%;text-align:center;font:400 clamp(15px,1.6vw,24px) var(--display);color:#fff;text-shadow:0 2px 0 var(--ink)}
.bo .sky.over{box-shadow:0 8px 0 var(--ink),0 0 0 5px var(--hot)}
.bo .rubble{font:400 clamp(22px,2.6vw,40px) var(--display);color:#fff;text-shadow:0 2px 0 var(--ink);margin-bottom:14%}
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
.bo li .slot.full{border:3px solid var(--ink);background:#c98a4a;color:#fff;text-shadow:0 1px 0 rgba(29,42,77,.7);cursor:grab;touch-action:none;user-select:none;box-shadow:0 3px 0 var(--ink)}
.bo li .slot.over{border-color:var(--hot);border-style:solid;background:var(--gold);color:var(--ink);text-shadow:none}
.bo li .slot.ok{background:#c5f5d6;color:var(--ink);text-shadow:none;border:3px solid var(--ok);box-shadow:none;cursor:default}
.bo li .slot.no{background:#ffd9de;color:var(--ink);text-shadow:none;border:3px solid var(--bad);box-shadow:none;cursor:default;flex-direction:column;align-items:flex-start}
.bo li small{display:block;font-weight:800;font-size:.72em;opacity:.8}
.bo .lift{opacity:.25}
.boghost{position:fixed;z-index:60;pointer-events:none;font:800 clamp(15px,1.6vw,25px)/1.12 var(--body);padding:.34em .7em;background:#e0a25e;color:#fff;text-shadow:0 1px 0 rgba(29,42,77,.7);border:3px solid var(--ink);border-radius:10px;box-shadow:0 10px 0 rgba(29,42,77,.35);transform:rotate(-3deg);max-width:38vw}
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
 <div class="bo"><div class="sky" data-drop="tower"><div class="sun"></div><div class="tower"></div><div class="cap"></div></div><div class="list"></div></div>`;
 const q=s=>root.querySelector(s);
 /* tower: the items still on the tower, bottom block first. slots: what the team has set in each place, or -1. */
 let t=G.first||0,turn=0,cur=null,tower=[],slots=[],phase='ready',secs=0,par=60,iv=0,res=null;
 function sky(){
  const N=cur?cur[2].length:9,T=q('.tower');
  if(phase==='ready')T.innerHTML=Array.from({length:9},(_,i)=>`<button type="button" disabled style="width:${96-i*6}%;cursor:default">&nbsp;</button>`).join('');
  else T.innerHTML=tower.length?tower.map((it,i)=>`<button type="button" data-a="block" data-src="t" data-it="${it}" ${phase==='done'?'disabled':''} style="width:${Math.round(100-i*(26/Math.max(1,N-1)))}%">${G.esc(cur[2][it])}</button>`).join(''):'<div class="rubble">The tower is down!</div>';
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
