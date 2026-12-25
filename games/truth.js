/* 13. True or Twisted: a verse is shown. Is it the exact King James wording, or has it been quietly changed?
   Calling a twisted verse right earns the chance to tap the changed word for a bonus. Right calls in a row build a streak. */
REG[12]={mount(root,G){
 G.css('css-truth',`
.tt{background:#fff9ea;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(16px,2.6vw,34px);display:flex;flex-direction:column;gap:14px;align-items:center;min-height:clamp(300px,54vh,540px);justify-content:center;text-align:center}
.tt .ref{font:400 clamp(20px,2.2vw,32px) var(--display);color:var(--hot)}
.tt .vs{font:800 clamp(24px,3.3vw,50px)/1.3 var(--body);max-width:24em}
.tt .vs span{display:inline-block;border-radius:10px;padding:0 .12em;border:3px solid transparent}
.tt .vs.tap span{cursor:pointer;border-color:#cfd8e6;background:#fff;margin:.08em .04em}
.tt .vs.tap span:hover{background:var(--gold)}
.tt .vs span.bad{background:#ffd9de;border-color:var(--bad);text-decoration:line-through;text-decoration-thickness:3px}
.tt .vs span.fix{background:#c5f5d6;border-color:var(--ok)}
.tt .vs span.miss{background:#ffe9b0;border-color:var(--ink)}
.tt .stamp{font:400 clamp(26px,3.6vw,56px) var(--display);padding:.1em .7em;border:5px solid currentColor;border-radius:16px;transform:rotate(-4deg);animation:pop .3s}
.tt .stamp.t{color:var(--ok)}.tt .stamp.f{color:var(--bad)}
.tt .true{font:800 clamp(18px,2vw,30px)/1.3 var(--body);color:var(--mute);max-width:30em}
.tt .true b{display:block;font:900 13px var(--body);text-transform:uppercase;letter-spacing:.08em}
.tt .calls{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}
.tt .calls button{font:400 clamp(24px,3vw,44px) var(--display);padding:.35em 1.1em}
.tt .calls .yes{background:#c5f5d6}.tt .calls .no{background:#ffd9de}
.tt .bar{width:100%;height:16px;border:3px solid var(--ink);border-radius:9px;background:var(--soft);overflow:hidden}
.tt .bar i{display:block;height:100%;background:var(--hot);width:0}
.tt .streak{font:400 clamp(18px,1.8vw,26px) var(--display);color:var(--hot);min-height:1.2em}`);
 /* [true King James text, twisted text or '' when the verse is shown as it is, reference, level] */
 const V=[
  ['In the beginning God created the heaven and the earth.','In the beginning God created the heavens and the earth.','Genesis 1:1',2],
  ['The LORD is my shepherd; I shall not want.','','Psalm 23:1',1],
  ['For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.','For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have eternal life.','John 3:16',2],
  ['Thou shalt not kill.','','Exodus 20:13',1],
  ['For the love of money is the root of all evil:','For money is the root of all evil:','1 Timothy 6:10',1],
  ['Pride goeth before destruction, and an haughty spirit before a fall.','Pride goeth before a fall, and an haughty spirit before destruction.','Proverbs 16:18',2],
  ['Trust in the LORD with all thine heart; and lean not unto thine own understanding.','','Proverbs 3:5',1],
  ['And ye shall know the truth, and the truth shall make you free.','And ye shall know the truth, and the truth shall set you free.','John 8:32',2],
  ['Blessed are the meek: for they shall inherit the earth.','','Matthew 5:5',1],
  ['Honour thy father and thy mother: that thy days may be long upon the land which the LORD thy God giveth thee.','Honour thy mother and thy father: that thy days may be long upon the land which the LORD thy God giveth thee.','Exodus 20:12',1],
  ['This is the day which the LORD hath made; we will rejoice and be glad in it.','This is the day which the LORD hath made; we will rejoice and be happy in it.','Psalm 118:24',1],
  ['Jesus wept.','','John 11:35',1],
  ['For all have sinned, and come short of the glory of God;','For all have sinned, and fall short of the glory of God;','Romans 3:23',2],
  ['Thy word is a lamp unto my feet, and a light unto my path.','Thy word is a light unto my feet, and a lamp unto my path.','Psalm 119:105',2],
  ['Train up a child in the way he should go: and when he is old, he will not depart from it.','','Proverbs 22:6',1],
  ['I can do all things through Christ which strengtheneth me.','','Philippians 4:13',2],
  ['Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.','Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they protect me.','Psalm 23:4',2],
  ['For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.','','Romans 6:23',2],
  ['For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:','For by faith are ye saved through grace; and that not of yourselves: it is the gift of God:','Ephesians 2:8',3],
  ['And now abideth faith, hope, charity, these three; but the greatest of these is charity.','And now abideth faith, hope, love, these three; but the greatest of these is love.','1 Corinthians 13:13',3],
  ['For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.','','Jeremiah 29:11',3],
  ['Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:','Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit:','Matthew 28:19',3],
  ['But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,','But the fruits of the Spirit are love, joy, peace, longsuffering, gentleness, goodness, faith,','Galatians 5:22',3],
  ['He that spareth his rod hateth his son: but he that loveth him chasteneth him betimes.','He that spareth his rod spoileth his son: but he that loveth him chasteneth him betimes.','Proverbs 13:24',3],
  ['And we know that all things work together for good to them that love God, to them who are the called according to his purpose.','And we know that all things work together for good to them that serve God, to them who are the called according to his purpose.','Romans 8:28',3],
  ['But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.','But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall walk, and not be weary; and they shall run, and not faint.','Isaiah 40:31',3],
  ['Now faith is the substance of things hoped for, the evidence of things not seen.','','Hebrews 11:1',2],
  ['Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.','','John 14:6',2],
  ['But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.','','Matthew 6:33',2],
  ['Glory to God in the highest, and on earth peace, good will toward men.','','Luke 2:14',2],
  ['Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.','','Psalm 46:10',3],
  ['If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.','','1 John 1:9',3],
  ['Submit yourselves therefore to God. Resist the devil, and he will flee from you.','','James 4:7',3],
  ['In the beginning was the Word, and the Word was with God, and the Word was God.','','John 1:1',1],
  ['Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:','Ask, and it shall be given you; knock, and ye shall find; seek, and it shall be opened unto you:','Matthew 7:7',2],
  ['Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.','','Revelation 3:20',3],
  ['And as ye would that men should do to you, do ye also to them likewise.','','Luke 6:31',3]
 ];
 const PER=5,TIME=40,n=G.n;let TURNS=PER*n;
 /* which words of a differ from b: the words left out of their longest common run */
 function odd(a,b){const m=a.length,k=b.length,L=Array.from({length:m+1},()=>Array(k+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=k-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];let i=0,j=0,gap=-1;
  while(i<m&&j<k){if(a[i]===b[j]){i++;j++}else if(L[i+1][j]>=L[i][j+1]){out.push(i);i++}else{if(gap<0)gap=i;j++}}
  while(i<m)out.push(i++);
  /* words were only taken out: point at the word where they are missing */
  if(!out.length)out.push(Math.min(gap<0?m-1:gap,m-1));
  return out}
 /* a deck that climbs in level, with exact and twisted verses mixed at every level */
 const deck=[];
 for(let k=0;k<TURNS;k++){const lv=Math.min(3,1+Math.floor(k/Math.max(1,Math.ceil(TURNS/3))));
  const want=Math.random()<.5,free=V.filter(v=>!deck.includes(v));
  const c=free.filter(v=>v[3]===lv&&!!v[1]===want);const d=c.length?c:free.filter(v=>v[3]===lv);const e=d.length?d:free;
  deck.push(e[Math.floor(Math.random()*e.length)])}
 let t=G.first||0,turn=0,cur=null,shown=[],bad=[],phase='ready',left=TIME,iv=0,streak=Array(n).fill(0),call=null,right=false,found=null,msg='';
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="next">Show the verse</button><button type="button" data-a="more" title="Make the game longer"></button></div><div class="tt"><div class="bar"><i></i></div><div class="ref"></div><div class="vs"></div><div class="out"></div><div class="calls"><button type="button" class="yes" data-a="exact">Exact</button><button type="button" class="no" data-a="twisted">Twisted</button></div><div class="streak"></div></div>`;
 const q=s=>root.querySelector(s);
 function draw(){
  const twisted=cur&&!!cur[1];
  q('.ref').textContent=cur?cur[2]:'King James Version';
  q('.vs').className='vs'+(phase==='find'?' tap':'');
  q('.vs').innerHTML=!cur?'Is the verse on the screen the exact King James wording, or has it been twisted?':shown.map((w,i)=>`<span data-a="word" data-i="${i}" class="${phase==='done'&&twisted&&bad.includes(i)?'bad':phase==='done'&&found===i?'miss':''}">${G.esc(w)}</span>`).join(' ');
  let out='';
  if(phase==='done'){out=`<div class="stamp ${twisted?'f':'t'}">${twisted?'Twisted':'Exact'}</div>`;
   if(twisted){const tw=cur[0].split(' '),fix=odd(tw,shown);out+=`<div class="true"><b>The King James wording</b>${tw.map((w,i)=>fix.includes(i)?`<span class="fix" style="display:inline-block;border-radius:8px;padding:0 .15em;background:#c5f5d6">${G.esc(w)}</span>`:G.esc(w)).join(' ')}</div>`}}
  q('.out').innerHTML=out;
  q('.calls').hidden=phase!=='ask';
  q('.bar i').style.width=(phase==='ask'?Math.max(0,left/TIME*100):0)+'%';
  q('.streak').textContent=phase==='ready'?'':streak[phase==='done'?(t+n-1)%n:t]>1?`${G.name(phase==='done'?(t+n-1)%n:t)}: ${streak[phase==='done'?(t+n-1)%n:t]} right in a row`:'';
  q('.note').innerHTML=phase==='ask'?`${G.who(t)}: exact or twisted?`:phase==='find'?`Right, it is twisted. ${G.who(t)}: tap the word that was changed for 200 more.`:phase==='done'?msg:`${G.who(t)} is up next.`;
  q('.log').textContent=`Verse ${Math.min(turn+1,TURNS)} of ${TURNS}`+(phase==='ask'?`. ${Math.ceil(left)} seconds`:'');
  {const m=q('[data-a=more]'),add=Math.min(n,V.length-TURNS);m.textContent=`+${add} verses`;m.hidden=add<1||phase==='ask'||phase==='find'}
  const b=q('[data-a=next]');b.hidden=phase==='ask'||phase==='find';b.textContent=turn>=TURNS?'See the results':phase==='ready'?'Show the verse':'Next verse';
  G.turn(phase==='ask'||phase==='find'?t:-1);
 }
 function close(points,text){clearInterval(iv);if(points>0)G.add(t,points);msg=text;phase='done';turn++;t=(t+1)%n;draw()}
 function judge(saidTwisted){
  if(phase!=='ask')return;clearInterval(iv);const twisted=!!cur[1],who=G.esc(G.name(t));
  if(saidTwisted===null){streak[t]=0;G.bad();close(0,`Out of time. No points for ${who}.`);return}
  if(saidTwisted!==twisted){streak[t]=0;G.bad();close(0,twisted?`${who} called it exact, but it was twisted. No points.`:`${who} called it twisted, but it is the exact wording. No points.`);return}
  streak[t]++;const bonus=Math.min(200,(streak[t]-1)*50);
  if(!twisted){G.good();close(200+bonus,`${who} is right, it is exact. +${200+bonus}`+(bonus?` (streak bonus ${bonus})`:''));return}
  G.beep(880,.2);right=true;call=100+bonus;phase='find';draw();
 }
 const H={
  /* a longer game: one more verse for each team, drawn from the hardest verses not yet used */
  more(){const add=Math.min(n,V.length-TURNS);for(let k=0;k<add;k++){const free=V.filter(v=>!deck.includes(v)),hard=free.filter(v=>v[3]===3),p=hard.length?hard:free;deck.push(p[Math.floor(Math.random()*p.length)])}TURNS+=add;G.beep(660,.1);draw()},
  next(){
   if(turn>=TURNS){G.finish();return}
   cur=deck[turn];shown=(cur[1]||cur[0]).split(' ');bad=cur[1]?odd(shown,cur[0].split(' ')):[];found=null;
   phase='ask';left=TIME;clearInterval(iv);
   iv=setInterval(()=>{left-=.25;if(left<=0){left=0;judge(null)}else{q('.bar i').style.width=left/TIME*100+'%';q('.log').textContent=`Verse ${turn+1} of ${TURNS}. ${Math.ceil(left)} seconds`}},250);
   draw()},
  exact(){judge(false)},
  twisted(){judge(true)},
  word(b){
   if(phase!=='find')return;const i=+b.dataset.i,who=G.esc(G.name(t)),hit=bad.includes(i);found=hit?null:i;
   if(hit){G.good();close(call+200,`${who} found the changed word. +${call+200}`)}else{G.bad();close(call,`${who} called it right but tapped the wrong word. +${call}`)}
  }
 };
 G.on(root,H);
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='find')return false;t=i;draw()};
 draw();
 this.stop=()=>clearInterval(iv);
},unmount(){this.stop&&this.stop()}};
