/* 9. Ark Memory Match: pair the animals two by two before the flood meter fills. */
REG[8]={mount(root,G){
 G.css('css-memory',`
.ark{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding:14px;border-radius:14px;border:2px solid var(--line);background:#6b4a2a;overflow:hidden;max-width:900px}
.ark button{position:relative;z-index:1;aspect-ratio:4/3;font-size:clamp(30px,5vw,60px);background:#c9a55c;border-color:#8a6a2a;color:#8a6a2a;font-family:var(--display);padding:0}
.ark button svg{width:auto;height:94%;margin:auto}
.ark button.up{background:#fff;color:inherit;animation:flip .3s}
@keyframes flip{from{transform:rotateY(90deg)}}
.ark button.done{background:#c5f5d6;border-color:var(--ok);color:inherit}
.ark .water{position:absolute;left:0;right:0;bottom:0;background:rgba(47,143,224,.55);border-top:4px solid #bfe3ff;transition:height .6s;pointer-events:none;z-index:2}`);
 const AN=['lion','elephant','giraffe','sheep','dove','camel','bear','monkey','deer','turtle'],MAX=12;
 let cards,sel,lock,miss,t,over,timer=0;
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span></div><div class="banner" hidden></div><div class="ark"></div>`;
 const q=s=>root.querySelector(s);
 function draw(){
  q('.ark').innerHTML=cards.map((c,i)=>`<button type="button" data-a="flip" data-i="${i}" class="${c.done?'done':c.up?'up':''}" aria-label="Card ${i+1}">${c.done||c.up?DRAW.animal(c.a):'?'}</button>`).join('')+`<div class="water" style="height:${miss/MAX*100}%"></div>`;
  q('.note').innerHTML=over?'':`${G.who(t)} flips two cards. A pair scores 100 and another turn.`;
  q('.log').textContent=`Flood: ${miss} of ${MAX}`;
  G.turn(over?-1:t);
 }
 function finish(text){over=true;q('.banner').hidden=false;q('.banner').textContent=text;draw();G.finish()}
 function reset(){clearTimeout(timer);cards=G.shuffle([...AN,...AN]).map(a=>({a,up:false,done:false}));sel=[];lock=false;miss=0;t=G.first||0;over=false;q('.banner').hidden=true;draw()}
 G.on(root,{reset,flip(b){
  const i=+b.dataset.i,c=cards[i];
  if(over||lock||c.up||c.done)return;
  c.up=true;sel.push(i);G.beep(520,.08);draw();
  if(sel.length<2)return;
  const [x,y]=sel.map(k=>cards[k]);sel=[];
  if(x.a===y.a){x.done=y.done=true;G.add(t,100);G.good();
   if(cards.every(k=>k.done))return finish('All aboard, two and two. The door is shut!');
   draw();return}
  lock=true;G.bad();
  timer=setTimeout(()=>{x.up=y.up=false;lock=false;miss++;
   if(miss>=MAX)return finish(`The flood came. ${cards.filter(k=>!k.done).length/2} pairs were left outside.`);
   t=(t+1)%G.n;draw()},1200);
 }});
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(over||lock)return false;t=i;draw()};
 reset();
 this.stop=()=>clearTimeout(timer);
},unmount(){this.stop&&this.stop()}};
