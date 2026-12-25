/* 4. Guess the Scene: tiles come off a hidden picture; fewer tiles used, more points. */
REG[3]={mount(root,G){
 G.css('css-scene',`
.sc{position:relative;width:min(100%,960px);aspect-ratio:3/2;overflow:hidden;container-type:inline-size;background:#fff}
.sc>img,.sc>svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.sc .cover{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr)}
.sc .cover button{border-radius:0;box-shadow:none;border:2px solid var(--ink);font:400 clamp(20px,4cqw,44px) var(--display);color:#fff;transition:transform .35s,opacity .35s}
.sc .cover button:hover:not(.off){transform:scale(.94);box-shadow:none}
.sc .cover button.off{transform:scale(.2) rotate(40deg);opacity:0;pointer-events:none}`);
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
  const [ans,ref,key]=SCENES[order[at]],left=16-open.length;
  if(shown!==at){shown=at;q('.sc').innerHTML=`<img src="images/${key}.jpg" alt="">`+`<div class="cover">${Array.from({length:16},(_,i)=>`<button type="button" data-a="tile" data-i="${i}" style="background:${TILE[(i+Math.floor(i/4))%5]}">${i+1}</button>`).join('')}</div>`}
  const pic=q('.sc>img');if(pic&&!pic.dataset.w){pic.dataset.w=1;pic.addEventListener('error',()=>{const d=document.createElement('div');d.innerHTML=DRAW.pic(key);pic.replaceWith(d.firstChild)})}
  q('.sc').querySelectorAll('.cover button').forEach((b,i)=>b.classList.toggle('off',solved||open.includes(i)));
  const bz=G.buzzMode();
  q('.note').innerHTML=solved?`${G.esc(ans)} <span class="log">${ref}</span>`:bz?(picked?`${G.who(t)} buzzed in. Guess the scene!`:'Host removes a tile. Buzz in to guess.'):`${G.who(t)}: ${picked?'guess the scene, or pass':'pick one tile to remove'}`;
  q('[data-a=pass]').textContent=bz?'Wrong guess':'No guess, next team';
  q('.log').textContent=solved?'':`Scene ${played+1} of ${ROUNDS}. Worth ${left*50} points now`;
  q('[data-a=next]').textContent=played+1>=ROUNDS?'See the results':'Next scene';
  q('[data-a=right]').hidden=q('[data-a=pass]').hidden=solved||!picked;
  q('[data-a=next]').hidden=!solved;
  G.turn(solved?-1:t);
 }
 const hear=()=>{if(G.buzzMode())G.listen(team=>{if(solved||picked||!open.length){hear();return}t=team;picked=true;draw()})};
 function fresh(){open=[];picked=false;solved=false;hear();draw()}
 G.on(root,{
  tile(b){if(picked||solved)return;open.push(+b.dataset.i);if(!G.buzzMode())picked=true;G.beep(520,.1);draw()},
  right(){G.unlisten();G.add(t,(16-open.length)*50);G.good();solved=true;draw()},
  pass(){picked=false;if(G.buzzMode())hear();else t=(t+1)%G.n;if(open.length>=16)solved=true;draw()},
  next(){played++;if(played>=ROUNDS){G.finish();return}at=(at+1)%order.length;t=(t+1)%G.n;fresh()}
 });
 fresh();
},unmount(){BUZ.cb=null}};
