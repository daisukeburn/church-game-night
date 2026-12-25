/* 11. Tower of Babel Stack: teams take turns dropping blocks that shrink and speed up. Topple it and you lose. */
REG[10]={mount(root,G){
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="drop">Drop the block</button></div><canvas class="play" width="1000" height="560"></canvas>`;
 const q=s=>root.querySelector(s),cv=q('canvas'),cx=cv.getContext('2d');
 const H=34,BASE=520,COL=['#ff6b6b','#35c9b4','#ffa63d','#b792ff'];
 let stack,blk,phase,t,raf=0,last=performance.now(),msg,bits;
 function note(){q('.note').innerHTML=phase==='slide'?`${G.who(t)}: drop it when it is over the tower.`:msg||'';
  q('.log').textContent=`${stack.length-1} blocks high`;q('[data-a=drop]').hidden=phase!=='slide';G.turn(phase==='over'?-1:t)}
 function reset(){stack=[{x:500,w:280,c:'#8a6a2a'}];blk=null;bits=[];t=G.first||0;msg='';spawn()}
 function spawn(){const n=stack.length;blk={x:110+Math.random()*780,y:40,w:Math.max(64,190-n*10),v:(230+n*22)*(Math.random()<.5?-1:1)};phase='slide';note()}
 const cam=()=>Math.max(0,stack.length-9)*H;
 function drop(){if(phase==='slide'){phase='fall';note()}}
 function land(){
  const top=stack[stack.length-1];
  if(Math.abs(blk.x-top.x)>top.w/2){
   phase='over';G.bad();bits=stack.slice(1).concat(blk).map((b,i)=>({...b,y:BASE-H*(i+1),vx:(Math.random()-.3)*400*(blk.x>top.x?1:-1),vy:-Math.random()*200,r:0,vr:(Math.random()-.5)*8}));
   bits[bits.length-1].y=blk.y;stack=[stack[0]];
   for(let i=0;i<G.n;i++)if(i!==t)G.add(i,200);
   msg=`The tower fell on ${G.esc(G.name(t))}'s turn. Every other team +200.`;blk=null;note();G.finish(`The tower fell on ${G.name(t)}\u2019s turn!`);return}
  stack.push({x:blk.x,w:blk.w,c:COL[t]});G.add(t,50);G.beep(300,.1);t=(t+1)%G.n;spawn();
 }
 function step(dt){
  if(blk&&phase==='slide'){blk.x+=blk.v*dt;if(blk.x<110){blk.x=110;blk.v=Math.abs(blk.v)}if(blk.x>890){blk.x=890;blk.v=-Math.abs(blk.v)}}
  if(blk&&phase==='fall'){blk.y+=900*dt;const ly=BASE-H*(stack.length+1)+cam();if(blk.y>=ly){blk.y=ly;land()}}
  bits.forEach(b=>{b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt});
 }
 function brick(x,y,w,c){cx.fillStyle=c;cx.fillRect(x-w/2,y,w,H-3);cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(x-w/2,y,w,5)}
 function draw(){
  const sky=cx.createLinearGradient(0,0,0,560);sky.addColorStop(0,'#1b2a6b');sky.addColorStop(1,'#e8a25a');cx.fillStyle=sky;cx.fillRect(0,0,1000,560);
  cx.fillStyle='#b98a4a';cx.fillRect(0,BASE+cam(),1000,80);
  stack.forEach((b,i)=>brick(b.x,BASE-H*(i+1)+cam(),b.w,b.c));
  if(blk)brick(blk.x,blk.y,blk.w,COL[t]);
  bits.forEach(b=>{cx.save();cx.translate(b.x,b.y+cam());cx.rotate(b.r);brick(0,0,b.w,b.c);cx.restore()});
 }
 function loop(now){const dt=Math.min(.04,(now-last)/1000);last=now;step(dt);draw();raf=requestAnimationFrame(loop)}
 cv.onpointerdown=drop;
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase!=='slide')return false;t=i;note()};
 G.on(root,{reset,drop});
 reset();raf=requestAnimationFrame(loop);
 this.stop=()=>{cancelAnimationFrame(raf);raf=0};
},unmount(){this.stop&&this.stop()}};
