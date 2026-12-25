/* 4. Guess the Scene: irregular pieces come off a hidden picture; fewer pieces used, more points. */
REG[3]={mount(root,G){
 G.css('css-scene',`
.sc{position:relative;width:min(100%,960px);aspect-ratio:3/2;overflow:hidden;container-type:inline-size;background:#fff}
.sc>img,.sc>svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.sc>svg.cover{z-index:1}
.sc .cover>g{cursor:pointer;transition:transform .4s,opacity .4s;transform-box:fill-box;transform-origin:center}
.sc .cover .fill polygon{stroke-width:.5;stroke-linejoin:round}
.sc .cover .rim line{stroke:var(--ink);stroke-width:1.2;stroke-linecap:round}
.sc .cover text{font:400 9px var(--display);fill:#fff;stroke:var(--ink);stroke-width:1.6;paint-order:stroke fill;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.sc .cover>g:hover:not(.off) .fill{filter:brightness(1.18)}
.sc .cover>g.off{transform:scale(.2) rotate(40deg);opacity:0;pointer-events:none}`);
 /* The cover is 32 pieces of equal size and uneven shape, cut differently for every scene.
    A 12 by 8 grid of small squares is tiled at random with three-square pieces (bars and corners), then the grid corners are pushed about
    so the edges are crooked. Every piece is three squares, so no piece uncovers more than another. */
 const N=32,PTS=25,C=12,R=8;
 const SHAPES=[[[1,0],[2,0]],[[0,1],[0,2]],[[1,0],[0,1]],[[1,0],[1,1]],[[0,1],[1,1]],[[0,1],[-1,1]]];
 function tiling(){
  const own=Array(C*R).fill(-1),mid=[];
  (function fill(n){
   const at=own.indexOf(-1);if(at<0)return true;
   const x=at%C,y=(at-x)/C;
   for(const sh of G.shuffle(SHAPES.slice())){
    const cells=[[x,y],[x+sh[0][0],y+sh[0][1]],[x+sh[1][0],y+sh[1][1]]];
    if(cells.some(c=>c[0]<0||c[0]>=C||c[1]>=R||own[c[1]*C+c[0]]>=0))continue;
    cells.forEach(c=>own[c[1]*C+c[0]]=n);
    /* the middle square is the one that touches both of the others */
    mid[n]=cells.find(c=>cells.every(o=>Math.abs(o[0]-c[0])+Math.abs(o[1]-c[1])<=1));
    if(fill(n+1))return true;
    cells.forEach(c=>own[c[1]*C+c[0]]=-1);
   }
   return false;
  })(0);
  return{own,mid};
 }
 function cover(){
  const {own,mid}=tiling(),cw=300/C,rh=200/R,r=()=>Math.random()-.5,f=v=>v[0].toFixed(1)+','+v[1].toFixed(1);
  /* push the corners about 40 times over and keep the cut whose pieces are closest in size */
  let V=null,best=9;
  for(let k=0;k<40;k++){
   const W=[];for(let y=0;y<=R;y++)for(let x=0;x<=C;x++)W.push([x*cw+(x>0&&x<C?r()*cw*.44:0),y*rh+(y>0&&y<R?r()*rh*.44:0)]);
   const ar=Array(N).fill(0),w=(x,y)=>W[y*(C+1)+x];
   for(let y=0;y<R;y++)for(let x=0;x<C;x++){const p=[w(x,y),w(x+1,y),w(x+1,y+1),w(x,y+1)];let a=0;for(let i=0;i<4;i++){const q2=p[(i+1)%4];a+=p[i][0]*q2[1]-q2[0]*p[i][1]}ar[own[y*C+x]]+=Math.abs(a)/2}
   const sp=Math.max(...ar)/Math.min(...ar);if(sp<best){best=sp;V=W}
  }
  const v=(x,y)=>V[y*(C+1)+x],fillOf=[],edge=[];
  for(let n=0;n<N;n++){fillOf[n]='';edge[n]=''}
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){
   const n=own[y*C+x],a=v(x,y),b=v(x+1,y),c=v(x+1,y+1),d=v(x,y+1);
   fillOf[n]+=`<polygon points="${f(a)} ${f(b)} ${f(c)} ${f(d)}"/>`;
   [[a,b,x,y-1],[b,c,x+1,y],[d,c,x,y+1],[a,d,x-1,y]].forEach(([p,q,nx,ny])=>{
    if(nx<0||nx>=C||ny<0||ny>=R||own[ny*C+nx]!==n)edge[n]+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`;
   });
  }
  /* colour each piece differently from the pieces it touches */
  const col=[];
  for(let n=0;n<N;n++){
   const near=new Set();
   own.forEach((o,i)=>{if(o!==n)return;const x=i%C,y=(i-x)/C;[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].forEach(([nx,ny])=>{if(nx>=0&&nx<C&&ny>=0&&ny<R&&own[ny*C+nx]<n)near.add(col[own[ny*C+nx]])})});
   const free=TILE.map((_,i)=>i).filter(i=>!near.has(i));col[n]=free.length?free[Math.floor(Math.random()*free.length)]:n%5;
  }
  return fillOf.map((p,n)=>{const m=mid[n],a=v(m[0],m[1]),c=v(m[0]+1,m[1]+1),b=v(m[0]+1,m[1]),d=v(m[0],m[1]+1);
   return `<g data-a="tile" data-i="${n}"><g class="fill" fill="${TILE[col[n]]}" stroke="${TILE[col[n]]}">${p}</g><g class="rim">${edge[n]}</g><text x="${((a[0]+b[0]+c[0]+d[0])/4).toFixed(1)}" y="${((a[1]+b[1]+c[1]+d[1])/4).toFixed(1)}">${n+1}</text></g>`}).join('');
 }
 /* [answer, reference, picture] */
 const SCENES=[['Noah and the ark','Genesis 6\u20137','ark'],['David and Goliath','1 Samuel 17','goliath'],['Daniel in the lions\u2019 den','Daniel 6','lions'],['Jonah and the great fish','Jonah 1\u20132','jonah'],
  ['The birth of Jesus','Luke 2','nativity'],['Moses and the burning bush','Exodus 3','bush'],['Crossing the Red sea','Exodus 14','redsea'],['Feeding the five thousand','Matthew 14','loaves'],
  ['Adam and Eve in the garden','Genesis 3','eden'],['The walls of Jericho','Joshua 6','jericho'],['The tower of Babel','Genesis 11','babel'],['The great catch of fishes','Luke 5','fishers']];
 const TILE=['#ff5a5f','#2f9bff','#22b86b','#ff9f1c','#8b5cf6'];
 let ROUNDS=6;
 const LIST=SCENES.map(x=>x[0]).sort();
 let worth=0,judge=false,result='';
 let dead=[],played=0,order=G.shuffle(SCENES.map((_,i)=>i)),at=0,open,t=G.first||0,picked,solved,shown=-1;
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="show">Show the answer</button><button type="button" class="gold" data-a="right">Correct</button><button type="button" data-a="wrong">Wrong</button><button type="button" data-a="pass">No guess, next team</button><button type="button" data-a="next">Next scene</button><button type="button" data-a="more" title="Make the game longer"></button></div><div class="sc"></div>`;
 const q=s=>root.querySelector(s);
 function draw(){
  const [ans,ref,key]=SCENES[order[at]],left=N-open.length;
  if(shown!==at){shown=at;q('.sc').innerHTML=`<img src="${window.IMG&&window.IMG[key]||`images/${key}.jpg`}" alt="">`+`<svg class="cover" viewBox="0 0 300 200" preserveAspectRatio="none">${cover()}</svg>`}
  const pic=q('.sc>img');if(pic&&!pic.dataset.w){pic.dataset.w=1;pic.addEventListener('error',()=>{const d=document.createElement('div');d.innerHTML=DRAW.pic(key);pic.replaceWith(d.firstChild)})}
  q('.sc').querySelectorAll('.cover>g').forEach((b,i)=>b.classList.toggle('off',solved||open.includes(i)));
  const bz=G.buzzMode();
  q('.note').innerHTML=solved?`${G.esc(ans)} <span class="log">${ref}</span>`+(judge?` Was ${G.who(t)} right? Worth ${worth}.`:result?` ${result}`:''):bz?(picked?`${G.who(t)} buzzed in. Guess the scene!`:'Host removes a piece. Buzz in to guess.'):`${G.who(t)}: ${picked?'say your guess out loud, or pass':'pick one piece to remove'}`;
  q('[data-a=pass]').textContent=bz?'Wrong guess':'No guess, next team';
  q('.gbar>.log').textContent=solved?'':`Scene ${played+1} of ${ROUNDS}. Worth ${left*PTS} points now`;
  {const m=q('[data-a=more]'),add=Math.min(G.n,SCENES.length-ROUNDS);m.textContent=`+${add} scenes`;m.hidden=add<1||judge}
  q('[data-a=next]').textContent=played+1>=ROUNDS?'See the results':'Next scene';
  q('[data-a=show]').hidden=q('[data-a=pass]').hidden=solved||!picked;
  q('[data-a=right]').hidden=q('[data-a=wrong]').hidden=!judge;
  q('[data-a=next]').hidden=!solved||judge;
  G.turn(solved&&!judge?-1:t);
 }
 const hear=()=>{if(G.buzzMode())G.listen(team=>{if(solved||picked||!open.length){hear();return}t=team;picked=true;draw()})};
 function fresh(){dead=[];open=[];picked=false;solved=false;judge=false;result='';hear();draw()}
 const H={
  /* a longer game: one more scene for each team, up to all twelve pictures */
  more(){ROUNDS=Math.min(SCENES.length,ROUNDS+G.n);G.beep(660,.1);draw()},
  tile(b){if(picked||solved)return;open.push(+b.dataset.i);if(!G.buzzMode())picked=true;G.beep(520,.1);draw()},
  /* The team has said its guess. The whole picture and its name are shown, then the host marks the guess right or wrong.
     No list of scenes is put on the screen, so nothing is given away about the scenes still to come. */
  show(){if(solved||!picked)return;G.unlisten();worth=(N-open.length)*PTS;solved=true;judge=true;G.beep(660,.15);draw()},
  right(){if(!judge)return;judge=false;G.add(t,worth);G.good();result=`${G.esc(G.name(t))} +${worth}`;draw()},
  wrong(){if(!judge)return;judge=false;G.bad();result='Wrong guess. No points for this scene.';draw()},
  pass(){picked=false;if(G.buzzMode())hear();else t=(t+1)%G.n;if(open.length>=N)solved=true;draw()},
  next(){played++;if(played>=ROUNDS){G.finish();return}at=(at+1)%order.length;t=(t+1)%G.n;fresh()}
 };
 G.on(root,H);
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(judge){t=i;draw();return}if(solved){t=(i+G.n-1)%G.n;return}t=i;draw()};
 fresh();
},unmount(){BUZ.cb=null}};
