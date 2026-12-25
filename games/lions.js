/* 8. Daniel in the Lions' Den: everyone answers at once; a wrong answer wakes a lion. Last one standing wins. */
REG[7]={mount(root,G){
 G.css('css-lions',`
.den{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;padding:14px;border-radius:14px;background:linear-gradient(#3a3046,#221c2c);border:2px solid var(--line);min-height:160px}
.den button{font-size:19px;font-weight:800;padding:.7em .5em;background:#f2d9a0;color:#2a1c05;border-color:#b98a4a}
.den button.out{background:#2a2233;color:#7d7390;border-color:#3d3350;text-decoration:line-through}
`);
 const KEY='church-game-night-den';
 let names='Daniel\nHannah\nCaleb\nEsther\nJoshua\nRuth\nSamuel\nMiriam',P=[],round=0;
 try{names=localStorage.getItem(KEY)||names}catch(e){}
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="ask">Next question</button><button type="button" data-a="fill">Put everyone back in</button></div>
  <div class="banner" hidden></div><div class="den"></div>
  <label class="names" for="denNames">Players, one name per line. The names here are examples, so replace them with yours.<textarea id="denNames"></textarea></label>`;
 const q=s=>root.querySelector(s),ta=q('textarea');ta.value=names;
 function fill(){P=ta.value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,80).map(n=>({n,out:false}));round=0;draw()}
 function draw(){
  const alive=P.filter(p=>!p.out);
  q('.den').innerHTML=P.map((p,i)=>`<button type="button" data-a="tap" data-i="${i}" class="${p.out?'out':''}">${p.out?DRAW.lion(30)+' ':''}${G.esc(p.n)}</button>`).join('');
  q('.log').textContent=`${alive.length} of ${P.length} still standing`;
  q('.note').textContent=round?'Tap everyone who answered wrong. Tap again to undo.':'Everyone starts in the den.';
  const b=q('.banner');b.hidden=alive.length!==1||P.length<2;
  if(!b.hidden){b.textContent=`${alive[0].n} is the last one standing!`}
  if(!alive.length&&P.length)q('.note').textContent='No one is left. Tap a name to bring someone back.';
 }
 ta.oninput=()=>{try{localStorage.setItem(KEY,ta.value)}catch(e){}fill()};
 G.on(root,{fill,
  ask(){if(P.filter(p=>!p.out).length<2)return;G.ask(null,()=>{round++;draw()},round<2?1:round<5?2:3)},
  tap(b){const p=P[+b.dataset.i];p.out=!p.out;if(p.out)G.bad();draw();if(P.filter(x=>!x.out).length===1)G.good()}
 });
 fill();
},unmount(){}};
