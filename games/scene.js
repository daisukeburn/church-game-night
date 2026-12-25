/* 4. Guess the Scene: irregular pieces come off a hidden picture; fewer pieces used, more points. */
REG[3]={mount(root,G){
 G.css('css-scene',`
.sc{position:relative;width:min(100%,960px);aspect-ratio:3/2;overflow:hidden;container-type:inline-size;background:#fff}
.sc>img,.sc>svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.sc>svg.cover{z-index:1}
.sc .cover g{cursor:pointer;transition:transform .4s,opacity .4s;transform-box:fill-box;transform-origin:center}
.sc .cover polygon{stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.sc .cover text{font:400 9px var(--display);fill:#fff;stroke:var(--ink);stroke-width:1.6;paint-order:stroke fill;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.sc .cover g:hover:not(.off) polygon{filter:brightness(1.18)}
.sc .cover g.off{transform:scale(.2) rotate(40deg);opacity:0;pointer-events:none}`);
 /* The cover is a 6 by 4 mesh with its corners pushed about, and 8 of the cells cut in two: 32 uneven pieces, new for every scene. */
 const N=32,PTS=25;
 function shards(){
  const C=6,R=4,cw=300/C,rh=200/R,r=()=>Math.random()-.5,V=[];
  for(let y=0;y<=R;y++)for(let x=0;x<=C;x++)V.push([x*cw+(x>0&&x<C?r()*cw*.62:0),y*rh+(y>0&&y<R?r()*rh*.62:0)]);
  const cut=new Set(G.shuffle(Array.from({length:C*R},(_,i)=>i)).slice(0,N-C*R)),P=[];
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){
   const a=V[y*(C+1)+x],b=V[y*(C+1)+x+1],c=V[(y+1)*(C+1)+x+1],d=V[(y+1)*(C+1)+x];
   if(!cut.has(y*C+x))P.push([a,b,c,d]);else if(Math.random()<.5)P.push([a,b,c],[a,c,d]);else P.push([a,b,d],[b,c,d]);
  }
  return P;
 }
 /* [answer, reference, picture] */
 const SCENES=[['Noah and the ark','Genesis 6\u20137','ark'],['David and Goliath','1 Samuel 17','goliath'],['Daniel in the lions\u2019 den','Daniel 6','lions'],['Jonah and the great fish','Jonah 1\u20132','jonah'],
  ['The birth of Jesus','Luke 2','nativity'],['Moses and the burning bush','Exodus 3','bush'],['Crossing the Red sea','Exodus 14','redsea'],['Feeding the five thousand','Matthew 14','loaves'],
  ['Adam and Eve in the garden','Genesis 3','eden'],['The walls of Jericho','Joshua 6','jericho'],['The tower of Babel','Genesis 11','babel'],['The great catch of fishes','Luke 5','fishers']];
 const TILE=['#ff5a5f','#2f9bff','#22b86b','#ff9f1c','#8b5cf6'];
 const ROUNDS=6;
 let played=0,order=G.shuffle(SCENES.map((_,i)=>i)),at=0,open,t=0,picked,solved,shown=-1;
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="right">Guessed it</button><button type="button" data-a="pass">No guess, next team</button><button type="button" data-a="next">Next scene</button></div><div class="sc"></div>`;
 const q=s=>root.querySelector(s);
 function draw(){
  const [ans,ref,key]=SCENES[order[at]],left=N-open.length;
  if(shown!==at){shown=at;q('.sc').innerHTML=`<img src="images/${key}.jpg" alt="">`+`<svg class="cover" viewBox="0 0 300 200" preserveAspectRatio="none">${shards().map((p,i)=>{const m=p.reduce((s,v)=>[s[0]+v[0]/p.length,s[1]+v[1]/p.length],[0,0]);return `<g data-a="tile" data-i="${i}"><polygon points="${p.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ')}" fill="${TILE[(i*3+Math.floor(i/5))%5]}"/><text x="${m[0].toFixed(1)}" y="${m[1].toFixed(1)}">${i+1}</text></g>`}).join('')}</svg>`}
  const pic=q('.sc>img');if(pic&&!pic.dataset.w){pic.dataset.w=1;pic.addEventListener('error',()=>{const d=document.createElement('div');d.innerHTML=DRAW.pic(key);pic.replaceWith(d.firstChild)})}
  q('.sc').querySelectorAll('.cover g').forEach((b,i)=>b.classList.toggle('off',solved||open.includes(i)));
  const bz=G.buzzMode();
  q('.note').innerHTML=solved?`${G.esc(ans)} <span class="log">${ref}</span>`:bz?(picked?`${G.who(t)} buzzed in. Guess the scene!`:'Host removes a piece. Buzz in to guess.'):`${G.who(t)}: ${picked?'guess the scene, or pass':'pick one piece to remove'}`;
  q('[data-a=pass]').textContent=bz?'Wrong guess':'No guess, next team';
  q('.log').textContent=solved?'':`Scene ${played+1} of ${ROUNDS}. Worth ${left*PTS} points now`;
  q('[data-a=next]').textContent=played+1>=ROUNDS?'See the results':'Next scene';
  q('[data-a=right]').hidden=q('[data-a=pass]').hidden=solved||!picked;
  q('[data-a=next]').hidden=!solved;
  G.turn(solved?-1:t);
 }
 const hear=()=>{if(G.buzzMode())G.listen(team=>{if(solved||picked||!open.length){hear();return}t=team;picked=true;draw()})};
 function fresh(){open=[];picked=false;solved=false;hear();draw()}
 G.on(root,{
  tile(b){if(picked||solved)return;open.push(+b.dataset.i);if(!G.buzzMode())picked=true;G.beep(520,.1);draw()},
  right(){G.unlisten();G.add(t,(N-open.length)*PTS);G.good();solved=true;draw()},
  pass(){picked=false;if(G.buzzMode())hear();else t=(t+1)%G.n;if(open.length>=N)solved=true;draw()},
  next(){played++;if(played>=ROUNDS){G.finish();return}at=(at+1)%order.length;t=(t+1)%G.n;fresh()}
 });
 fresh();
},unmount(){BUZ.cb=null}};
