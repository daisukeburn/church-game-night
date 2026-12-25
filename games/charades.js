/* 10. Bible Charades Spinner: spin for a category, act it out, beat the clock. */
REG[9]={mount(root,G){
 G.css('css-charades',`
.ch{display:flex;flex-wrap:wrap;gap:28px;align-items:center}
.wheelbox{position:relative;width:min(340px,80vw);aspect-ratio:1;flex:none}
.wheelbox::before{content:"";position:absolute;left:50%;top:-6px;transform:translateX(-50%);border:16px solid transparent;border-top:28px solid var(--gold);z-index:2}
.wheel{position:absolute;inset:0;border-radius:50%;border:6px solid var(--gold);overflow:hidden;transition:transform 3.5s cubic-bezier(.15,.8,.2,1)}
.wheel svg{display:block;width:100%;height:100%}
.chcard{flex:1;min-width:280px;display:flex;flex-direction:column;gap:14px}
.chcard h3{font-size:clamp(24px,3.4vw,44px)}
.chcard .secret{font:400 clamp(26px,4vw,52px)/1.15 var(--display);color:var(--gold);min-height:2.4em}
.chcard .time{font:400 clamp(48px,8vw,96px)/1 var(--display);font-variant-numeric:tabular-nums}`);
 const CATS=[
  ['People',['Noah building the ark','Moses parting the sea','David with his sling','Samson pushing the pillars','Jonah inside the fish','Daniel praying in the lions\u2019 den','Zacchaeus climbing the tree','Peter walking on the water']],
  ['Miracles',['Water turned into wine','Feeding the five thousand','Jesus calming the storm','A blind man receives his sight','Lazarus comes out of the grave','The walls of Jericho fall down','Manna from heaven','The fiery furnace']],
  ['Parables',['The good Samaritan','The prodigal son','The lost sheep','The sower','The wise man who built on a rock','The lost piece of silver']],
  ['Animals',['A lion','A sheep','A dove','A camel','A serpent','A great fish','A raven','A donkey']],
  ['Old Testament',['Adam and Eve and the serpent','Jacob\u2019s ladder','Joseph and his coat of many colours','Ruth gleaning in the field','Elijah and the fire from heaven','David playing the harp','Baby Moses in the bulrushes']],
  ['Actor\u2019s choice',['Any Bible story you choose']]
 ];
 /* The wheel is one drawing: six wedges, each with its own label down the middle, so a label can never sit on the wrong colour. Wedge i is centred i*60+30 degrees clockwise from the top. */
 const WCOL=['#e2504c','#2f8fe0','#e39a1c','#27a877','#9a63e6','#d9578f'],pt=a=>(150*Math.sin(a*Math.PI/180)).toFixed(1)+' '+(-150*Math.cos(a*Math.PI/180)).toFixed(1);
 const wheelSvg=`<svg viewBox="-152 -152 304 304" xmlns="http://www.w3.org/2000/svg">${CATS.map((c,i)=>`<path d="M0 0L${pt(i*60)}A150 150 0 0 1 ${pt(i*60+60)}Z" fill="${WCOL[i]}" stroke="#1d2a4d" stroke-width="3"/><text transform="rotate(${i*60+30-90}) translate(90 0)" text-anchor="middle" dominant-baseline="central" font-family="Nunito,Segoe UI,sans-serif" font-weight="900" font-size="16" fill="#fff" stroke="#1d2a4d" stroke-width="3.5" paint-order="stroke">${G.esc(c[0])}</text>`).join('')}<circle r="15" fill="#fff" stroke="#1d2a4d" stroke-width="4"/></svg>`;
 let t=G.first||0,rot=0,phase='spin',cat=0,secret='',left=60,iv=0,to=0,used={},turns=0,LIMIT=G.n*3;
 const secs=()=>[60,50,40,30][Math.min(3,Math.floor(turns/G.n))];
 root.innerHTML=`<div class="gbar"><span class="note"></span><button type="button" data-a="more" title="Make the game longer"></button></div><div class="ch">
  <div class="wheelbox"><div class="wheel">${wheelSvg}</div></div>
  <div class="chcard"><h3></h3><div class="secret"></div><div class="time" hidden></div><div class="gbar">
   <button type="button" class="gold" data-a="spin">Spin the wheel</button>
   <button type="button" data-a="peek">Actor: press and hold to see</button>
   <button type="button" class="gold" data-a="start">Start the clock</button>
   <button type="button" class="gold" data-a="got">They got it (+200)</button>
   <button type="button" data-a="miss">Not guessed</button></div></div></div>`;
 const q=s=>root.querySelector(s),B=a=>q(`[data-a=${a}]`);
 function draw(){
  q('.note').innerHTML=`${G.who(t)} sends up an actor. ${secs()} seconds this round. Turn ${Math.min(turns+1,LIMIT)} of ${LIMIT}.`;q('[data-a=more]').textContent=`+${G.n} turns`;
  q('h3').textContent=phase==='spin'?'Spin for a category':phase==='spinning'?'Spinning\u2026':CATS[cat][0];
  if(phase!=='peek')q('.secret').textContent=phase==='spin'||phase==='spinning'?'':phase==='act'?'Act it out. No words!':secret;
  B('spin').hidden=phase!=='spin';B('peek').hidden=B('start').hidden=phase!=='peek';
  B('got').hidden=B('miss').hidden=phase!=='act';q('.time').hidden=phase!=='act';q('.time').textContent=left;
  G.turn(t);
 }
 const peek=B('peek');
 peek.onpointerdown=()=>{q('.secret').textContent=secret};
 peek.onpointerup=peek.onpointerleave=peek.onpointercancel=()=>{if(phase==='peek')q('.secret').textContent='Everyone else, eyes closed while the actor looks.'};
 function end(ok){clearInterval(iv);if(ok){G.add(t,200);G.good()}else G.bad();phase='done';draw();q('.secret').textContent=secret;to=setTimeout(()=>{turns++;if(turns>=LIMIT){G.finish();return}t=(t+1)%G.n;phase='spin';draw()},2500)}
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='spin'||phase==='peek'){t=i;draw()}else t=(i+G.n-1)%G.n};
 G.on(root,{
  /* a longer game: one more turn for each team */
  more(){LIMIT+=G.n;G.beep(660,.1);draw()},
  spin(){if(phase!=='spin')return;phase='spinning';cat=Math.floor(Math.random()*6);
   rot=Math.ceil(rot/360)*360+1440+(360-(cat*60+30));q('.wheel').style.transform=`rotate(${rot}deg)`;draw();
   to=setTimeout(()=>{const list=CATS[cat][1];used[cat]=(used[cat]||G.shuffle(list.map((_,i)=>i)));if(!used[cat].length)used[cat]=G.shuffle(list.map((_,i)=>i));
    secret=list[used[cat].pop()];phase='peek';draw();q('.secret').textContent='Everyone else, eyes closed while the actor looks.'},3700)},
  start(){if(phase!=='peek')return;phase='act';left=secs();draw();iv=setInterval(()=>{left--;q('.time').textContent=left;if(left<=10)G.beep(700,.05);if(left<=0)end(false)},1000)},
  got(){if(phase==='act')end(true)},
  miss(){if(phase==='act')end(false)}
 });
 draw();
 this.stop=()=>{clearInterval(iv);clearTimeout(to)};
},unmount(){this.stop&&this.stop()}};
