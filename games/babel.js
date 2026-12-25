/* 11. Tower of Babel: Put It in Order. A team arranges a shuffled list into its Bible order against the clock.
   Behind them Babel's tower stands twelve blocks high, and a block is taken off as the seconds pass.
   Score = cards in the right place, plus a bonus for every block still standing. */
REG[10]={mount(root,G){
 G.css('css-babel',`
.bo{display:grid;grid-template-columns:minmax(200px,.8fr) minmax(0,1.7fr);gap:16px;align-items:stretch}
.bo .sky{position:relative;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;overflow:hidden;background:linear-gradient(#ffd89a,#ffb36b 55%,#d98a4e 55%,#c97a40);min-height:clamp(320px,62vh,640px);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:9%}
.bo .sun{position:absolute;top:7%;right:12%;width:17%;aspect-ratio:1;border-radius:50%;background:#fff3c4;border:4px solid var(--ink)}
.bo .tower{display:flex;flex-direction:column-reverse;align-items:center;gap:0;width:100%}
.bo .tower i{display:block;height:clamp(18px,3.6vh,36px);background:#c98a4a;border:3px solid var(--ink);border-radius:6px;margin-top:-3px;transition:transform .7s ease-in,opacity .7s}
.bo .tower i:nth-child(odd){background:#b9763a}
.bo .tower i.gone{transform:translate(120%,220%) rotate(70deg);opacity:0}
.bo .cap{position:absolute;left:0;right:0;bottom:1.5%;text-align:center;font:400 clamp(15px,1.6vw,24px) var(--display);color:#fff;text-shadow:0 2px 0 var(--ink)}
.bo .list{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(12px,1.6vw,22px);display:flex;flex-direction:column;gap:8px}
.bo h3{font-size:clamp(20px,2.3vw,34px);line-height:1.15}
.bo .sub{font-weight:800;color:var(--mute);font-size:clamp(14px,1.3vw,19px)}
.bo ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.bo ol.two{grid-template-columns:1fr 1fr;grid-auto-flow:column}
.bo li{display:flex;align-items:center;gap:10px}
.bo li b{font:400 clamp(16px,1.6vw,24px) var(--display);width:1.6em;text-align:right;color:var(--mute)}
.bo li button{flex:1;text-align:left;font:800 clamp(16px,1.75vw,27px)/1.15 var(--body);padding:.34em .7em;background:var(--soft);box-shadow:0 3px 0 var(--ink);border-width:3px}
.bo li button.sel{background:var(--gold);transform:translateX(8px)}
.bo ol.live li button{cursor:grab;touch-action:none;user-select:none}
.bo li button.lift{opacity:.25}
.bo li button.over{background:var(--gold);box-shadow:0 3px 0 var(--ink),0 0 0 4px var(--hot)}
.boghost{position:fixed;z-index:60;pointer-events:none;font:800 clamp(16px,1.75vw,27px)/1.15 var(--body);padding:.34em .7em;background:var(--gold);border:3px solid var(--ink);border-radius:14px;box-shadow:0 10px 0 rgba(29,42,77,.35);transform:rotate(-2deg);cursor:grabbing;max-width:40vw}
.bo li button.ok{background:#c5f5d6}.bo li button.no{background:#ffd9de}
.bo li small{display:block;font-weight:800;font-size:.72em;color:var(--ink);opacity:.75}
.bo .calc{font:800 clamp(15px,1.5vw,22px)/1.35 var(--body);background:var(--soft);border:3px solid var(--ink);border-radius:14px;padding:.5em .8em}
.bo .calc b{font:400 1.25em var(--display);color:var(--hot)}
.bo .big{font:400 clamp(40px,6vw,90px) var(--display);color:var(--hot);text-align:center;margin:auto}
@media (max-width:820px){.bo{grid-template-columns:1fr}.bo .sky{min-height:200px}}`);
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
 const BLOCKS=12,PLACE=50,BLOCK=25,n=G.n;
 let LIMIT=Math.min(SETS.length,n*3);
 const used=[];
 const pick=l=>{let p=SETS.filter(s=>!used.includes(s)&&s[4]===l);if(!p.length)p=SETS.filter(s=>!used.includes(s));const s=p[Math.floor(Math.random()*p.length)];used.push(s);return s};
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="start">Start</button><button type="button" class="gold" data-a="done">Done (Space)</button><button type="button" data-a="more"></button></div>
 <div class="bo"><div class="sky"><div class="sun"></div><div class="tower"></div><div class="cap"></div></div><div class="list"></div></div>`;
 const q=s=>root.querySelector(s);
 let t=G.first||0,turn=0,cur=null,order=[],sel=-1,phase='ready',secs=0,par=60,blocks=BLOCKS,iv=0,res=null;
 const widths=Array.from({length:BLOCKS},(_,i)=>82-i*4.6);
 function tower(){q('.tower').innerHTML=widths.map((w,i)=>`<i style="width:${w}%" class="${i>=blocks?'gone':''}"></i>`).join('');q('.cap').textContent=phase==='ready'?'The tower of Babel':`${blocks} of ${BLOCKS} blocks standing`}
 function list(){
  const L=q('.list');
  if(phase==='ready'){L.innerHTML=`<h3>${turn>=LIMIT?'All turns played':`${G.esc(G.name(t))}, get ready`}</h3><div class="sub">${turn>=LIMIT?'Press See the results.':'One member takes the mouse. The team calls out the order. Press Start when you are ready.'}</div><div class="big">${turn>=LIMIT?'\u2713':'?'}</div>`;return}
  const done=phase==='done',two=cur[2].length>6;
  L.innerHTML=`<h3>${G.esc(cur[0])}</h3><div class="sub">${G.esc(cur[1])}${done?'. '+G.esc(cur[3]):'. Drag each card to its place.'}</div>
  <ol class="${two?'two':''}${done?'':' live'}" style="${two?`grid-template-rows:repeat(${Math.ceil(cur[2].length/2)},auto)`:''}">${order.map((it,i)=>{const ok=done&&it===i;return `<li><b>${i+1}</b><button type="button" data-a="card" data-i="${i}" class="${done?(ok?'ok':'no'):i===sel?'sel':''}">${G.esc(cur[2][it])}${done&&!ok?`<small>Belongs at ${it+1}. Here: ${G.esc(cur[2][i])}</small>`:''}</button></li>`}).join('')}</ol>
  ${done?`<div class="calc">In the right place: ${res.right} of ${res.total} \u00d7 ${PLACE} = <b>${res.place}</b><br>Tower bonus: ${res.blocks} blocks standing \u00d7 ${BLOCK} = ${res.blocks*BLOCK}, shared by ${res.right} of ${res.total} right = <b>${res.bonus}</b><br>Time: ${res.secs} seconds. Total for ${G.esc(G.name(res.team))}: <b>${res.place+res.bonus}</b></div>`:''}`;
 }
 function draw(){
  tower();list();
  q('.note').innerHTML=phase==='go'?`${G.who(t)}: put them in order, then press Space.`:phase==='done'?`${G.who(res.team)} scores ${res.place+res.bonus}.`:turn>=LIMIT?'Every team has played.':`${G.who(t)} is up next.`;
  q('.log').textContent=`Turn ${Math.min(turn+1,LIMIT)} of ${LIMIT}`+(phase==='go'?`. ${Math.floor(secs)} seconds`:'');
  const s=q('[data-a=start]');s.hidden=phase==='go';s.textContent=turn>=LIMIT&&phase!=='go'?'See the results':phase==='done'?'Next team':'Start';
  q('[data-a=done]').hidden=phase!=='go';
  const add=Math.min(n,SETS.length-LIMIT),m=q('[data-a=more]');m.textContent=`+${add} turns`;m.hidden=add<1||phase==='go';
  G.turn(phase==='go'||phase==='ready'&&turn<LIMIT?t:-1);
 }
 function finish(){
  if(phase!=='go')return;clearInterval(iv);
  const total=order.length,right=order.filter((it,i)=>it===i).length,place=right*PLACE,bonus=Math.round(blocks*BLOCK*right/total/5)*5;
  res={team:t,total,right,place,bonus,blocks,secs:Math.floor(secs)};
  G.add(t,place+bonus);if(right===total)G.good();else if(right*2>=total)G.beep(660,.25);else G.bad();
  phase='done';sel=-1;turn++;t=(t+1)%n;draw();
 }
 const H={
  start(){
   if(phase==='go')return;
   if(turn>=LIMIT){G.finish();return}
   if(phase==='done'){phase='ready';cur=null;blocks=BLOCKS;draw();return}
   cur=pick(Math.min(3,1+Math.floor(turn/n)));const N=cur[2].length;
   do{order=G.shuffle(cur[2].map((_,i)=>i))}while(order.filter((it,i)=>it===i).length>1);
   sel=-1;secs=0;par=N*10;blocks=BLOCKS;phase='go';clearInterval(iv);
   /* one block comes off for every twelfth of the par time, which is ten seconds a card */
   iv=setInterval(()=>{secs+=.25;const left=Math.max(0,BLOCKS-Math.floor(secs/(par/BLOCKS)));if(left!==blocks){blocks=left;tower();G.beep(180,.08)}
    q('.log').textContent=`Turn ${turn+1} of ${LIMIT}. ${Math.floor(secs)} seconds`;if(secs>=par*2)finish()},250);
   G.beep(660,.15);draw()},
  card(b){
   if(phase!=='go'||skipClick)return;const i=+b.dataset.i;
   if(sel<0){sel=i;G.beep(520,.05)}else if(sel===i)sel=-1;else{[order[sel],order[i]]=[order[i],order[sel]];sel=-1;G.beep(700,.06)}
   list()},
  done(){finish()},
  /* a longer game: one more turn for each team, while there are lists left */
  more(){LIMIT=Math.min(SETS.length,LIMIT+n);G.beep(660,.1);draw()}
 };
/* Drag and drop: lift a card and drop it on a place. The card goes into that place and the cards between move along by one.
    A plain tap still works: tap one card, then another, to swap them. */
 let drag=null,skipClick=false;
 const cardAt=(x,y)=>{const el=document.elementFromPoint(x,y),b=el&&el.closest?el.closest('.bo li button[data-a=card]'):null;return b?+b.dataset.i:-1};
 const mark=i=>{root.querySelectorAll('.bo li button.over').forEach(b=>b.classList.remove('over'));if(i>=0&&drag&&i!==drag.from){const b=root.querySelector(`.bo li button[data-i="${i}"]`);if(b)b.classList.add('over')}};
 const pd=e=>{if(phase!=='go'||e.button>0)return;const b=e.target.closest?e.target.closest('.bo li button[data-a=card]'):null;if(!b)return;drag={from:+b.dataset.i,x:e.clientX,y:e.clientY,on:false,ghost:null,to:-1,text:b.textContent}};
 const pm=e=>{if(!drag)return;
  if(!drag.on){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;drag.on=true;sel=-1;
   const g=document.createElement('div');g.className='boghost';g.textContent=drag.text;document.body.appendChild(g);drag.ghost=g;
   const src=root.querySelector(`.bo li button[data-i="${drag.from}"]`);if(src){src.classList.remove('sel');src.classList.add('lift')}}
  drag.ghost.style.left=e.clientX+14+'px';drag.ghost.style.top=e.clientY-18+'px';drag.to=cardAt(e.clientX,e.clientY);mark(drag.to);e.preventDefault()};
 const pu=e=>{if(!drag)return;const d=drag;drag=null;if(d.ghost)d.ghost.remove();if(!d.on)return;
  skipClick=true;setTimeout(()=>{skipClick=false},0);
  const to=cardAt(e.clientX,e.clientY);
  if(phase==='go'&&to>=0&&to!==d.from){const it=order.splice(d.from,1)[0];order.splice(to,0,it);G.beep(700,.06)}
  list()};
 addEventListener('pointerdown',pd);addEventListener('pointermove',pm,{passive:false});addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
 G.on(root,H);
 /* the space bar says "we are done" */
 const key=e=>{if(e.code==='Space'&&phase==='go'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')){e.preventDefault();finish()}};
 addEventListener('keydown',key);
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='go')return false;t=i;if(phase==='done'){phase='ready';cur=null;blocks=BLOCKS}draw()};
 draw();
 this.stop=()=>{clearInterval(iv);removeEventListener('keydown',key);removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);if(drag&&drag.ghost)drag.ghost.remove();drag=null};
},unmount(){this.stop&&this.stop()}};
