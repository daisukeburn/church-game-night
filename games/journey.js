/* 2. Journey Board Race: name it from the clue, roll the die, first team to the Promised Land wins. */
REG[1]={mount(root,G){
 G.css('css-journey',`
.jr{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}
.jr div{position:relative;min-height:clamp(64px,12vh,112px);border-radius:10px;background:#c9a55c;color:#2a1c05;padding:6px 8px;font-weight:800;font-size:14px;line-height:1.15;border:3px solid #8a6a2a}
.jr .up{background:#27a877;color:#fff;border-color:#157a52}
.jr .dn{background:#e2504c;color:#fff;border-color:#a12b28}
.jr .end{background:var(--gold);border-color:#fff}
.jr .st{background:#6b7280;color:#fff;border-color:#444}
.jr b{display:block;font:400 20px var(--display);opacity:.6}
.jr .tok{position:absolute;right:6px;bottom:6px;display:flex;gap:4px}
.jr .tok{right:2px;bottom:0;gap:0;align-items:flex-end}
.jr .tok span{height:clamp(44px,8.5vh,80px);display:block;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}
.jr .tok span+span{margin-left:-18px}
.jr .tok span.me{animation:hop .3s}
@keyframes hop{50%{transform:translateY(-14px) rotate(-6deg)}}
.dicebox{position:fixed;inset:0;display:grid;place-items:center;background:rgba(29,42,77,.45);z-index:6}
.dice{--s:min(42vh,340px);box-sizing:border-box;width:var(--s);height:var(--s);background:#fff;border:8px solid var(--ink);border-radius:18%;box-shadow:0 14px 0 var(--ink);display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:calc(var(--s)*.13);gap:calc(var(--s)*.045)}
.dice i{border-radius:50%;width:100%;height:100%}
.dice i.on{background:var(--hot);border:5px solid var(--ink)}
.dice.roll{animation:tumble .28s infinite linear}
.dice.land{animation:thud .45s cubic-bezier(.2,1.8,.4,1)}
@keyframes tumble{0%{transform:rotate(-14deg) translate(-18px,8px)}25%{transform:rotate(11deg) translate(16px,-14px)}50%{transform:rotate(-8deg) translate(10px,14px)}75%{transform:rotate(15deg) translate(-14px,-8px)}100%{transform:rotate(-14deg) translate(-18px,8px)}}
@keyframes thud{from{transform:scale(1.5) rotate(20deg)}}
.dicebox p{position:absolute;bottom:12vh;margin:0;font:400 clamp(28px,5vw,60px) var(--display);color:#fff;-webkit-text-stroke:2px var(--ink);paint-order:stroke fill;text-shadow:0 4px 0 var(--ink)}`);
 const N=31,SP={4:['Manna from heaven',2],9:['The golden calf',-3],13:['Water out of the rock',2],18:['Murmuring in the camp',-2],22:['The spies bring an evil report',-3],26:['Jordan is parted',2]};
 const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},face=n=>Array.from({length:9},(_,i)=>`<i class="${PIPS[n].includes(i)?'on':''}"></i>`).join('');
 const COL=['#ff5a5f','#10b3a3','#ff9f1c','#8b5cf6'];
 let pos,t,over,log,busy=false,moved=-1,iv=0,to=0;
 /* walk the team's character one space at a time */
 function walk(target,cb){const stepf=()=>{if(pos[t]===target){cb();return}pos[t]+=pos[t]<target?1:-1;G.beep(380+pos[t]*9,.05);draw();to=setTimeout(stepf,340)};stepf()}
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="ask">Show the clue</button></div><div class="jr"></div><div class="banner" hidden></div><div class="dicebox" hidden><div class="dice"></div><p></p></div>`;
 const q=s=>root.querySelector(s);
 function draw(){
  let h='';
  for(let i=0;i<=N;i++){
   const r=Math.floor(i/8),c=r%2?7-i%8:i%8,s=SP[i];
   h+=`<div class="${i===0?'st':i===N?'end':s?(s[1]>0?'up':'dn'):''}" style="grid-row:${4-r};grid-column:${c+1}"><b>${i===0?'':i}</b>${i===0?'Egypt':i===N?'The Promised Land':s?`${s[0]} (${s[1]>0?'+':''}${s[1]})`:''}<span class="tok">${pos.map((p,k)=>p===i?`<span class="${k===moved?'me':''}">${DRAW.runner(COL[k],{beard:k%2===0,hair:k>1?'#2a1c10':'#5a3a22'})}</span>`:'').join('')}</span></div>`;
  }
  q('.jr').innerHTML=h;
  q('.note').innerHTML=over?'':busy?`${G.who(t)} rolls the die`:`${G.who(t)} is up. Name it from the clue to roll.`;
  q('.log').textContent=log;
  q('[data-a=ask]').hidden=over||busy;
  G.turn(over?-1:t);
 }
 function rollDie(cb){
  const box=q('.dicebox'),die=q('.dice'),p=box.querySelector('p');
  box.hidden=false;die.className='dice roll';p.textContent='';
  iv=setInterval(()=>{const n=1+Math.floor(Math.random()*6);die.innerHTML=face(n);G.beep(260+n*45,.04)},90);
  to=setTimeout(()=>{clearInterval(iv);const roll=1+Math.floor(Math.random()*6);die.innerHTML=face(roll);die.className='dice land';p.textContent=`${roll}!`;G.beep(880,.25);
   to=setTimeout(()=>{box.hidden=true;cb(roll)},1300)},1700);
 }
 function reset(){clearInterval(iv);clearTimeout(to);q('.dicebox').hidden=true;pos=Array(G.n).fill(0);t=G.first||0;over=false;busy=false;moved=-1;log='';q('.banner').hidden=true;draw()}
 G.on(root,{reset,ask(){
  if(over||busy)return;
  G.ask(t,(ok,help)=>{
   const name=G.name(t);moved=-1;
   if(!ok){log=`${name} stays put.`;t=(t+1)%G.n;draw();return}
   busy=true;draw();
   rollDie(rolled=>{
    const roll=help?Math.ceil(rolled/2):rolled;
    log=help?`${name} rolled ${rolled} and used the letters, so moves ${roll}.`:`${name} moves ${roll}.`;moved=t;
    const done=()=>{
     if(pos[t]>=N){over=true;G.add(t,500);G.good();q('.banner').hidden=false;q('.banner').textContent=`${name} reached the Promised Land! +500`;G.finish(`${name} reached the Promised Land!`)}
     busy=false;moved=-1;if(!over)t=(t+1)%G.n;draw();
    };
    walk(Math.min(N,pos[t]+roll),()=>{
     const sp=SP[pos[t]];
     if(!sp){done();return}
     log+=` ${sp[0]}: ${sp[1]>0?'forward':'back'} ${Math.abs(sp[1])}.`;sp[1]>0?G.beep(990,.2):G.bad();draw();
     to=setTimeout(()=>walk(Math.max(0,pos[t]+sp[1]),done),800);
    });
   });
  },pos[t]<11?1:pos[t]<22?2:3,'ana');
 }});
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(over||busy)return false;t=i;draw()};
 reset();
 this.stop=()=>{clearInterval(iv);clearTimeout(to)};
},unmount(){this.stop&&this.stop()}};
