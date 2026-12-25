/* 7. Emoji Bible Riddles: read the emoji, name the Bible story. Faster answers score more. */
REG[6]={mount(root,G){
 G.css('css-emoji',`
.er{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(16px,3vw,36px);display:flex;flex-direction:column;align-items:center;gap:14px;min-height:clamp(280px,52vh,520px);justify-content:center;text-align:center}
.er .em{font-size:clamp(64px,13vw,190px);line-height:1.15;letter-spacing:.06em}
.er .eg{font-weight:800;color:var(--mute)}
.er .ans{font:400 clamp(28px,4.4vw,60px)/1.1 var(--display);color:var(--ok);animation:pop .4s cubic-bezier(.2,1.6,.4,1)}
.er .ans small{display:block;font:800 18px var(--body);color:var(--mute);margin-top:6px}
.er .why{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px;font:800 clamp(16px,1.6vw,24px)/1.2 var(--body);color:var(--ink)}
.er .why b{width:100%;font:900 13px var(--body);text-transform:uppercase;letter-spacing:.08em;color:var(--mute)}
.er .why span{display:flex;align-items:center;gap:8px;border:3px solid var(--ink);border-radius:14px;padding:.25em .7em;background:var(--soft);text-align:left}
.er .why i{font-style:normal;font-size:1.7em;line-height:1}
.er .bar{width:min(100%,720px);height:18px;border:3px solid var(--ink);border-radius:9px;background:var(--soft);overflow:hidden}
.er .bar i{display:block;height:100%;background:var(--gold);transition:width .25s linear}
.er .pts{font:400 clamp(24px,3vw,40px) var(--display)}`);
 let TOTAL=10;
 let opts=[],dead=[];
 let t=G.first||0,round=0,cur=null,phase='ready',who=-1,out=[],start=0,iv=0,hint=false,steal=false,msg='',ansUp=false,frozen=null;
 root.innerHTML=`<div class="gbar"><span class="note"></span><button type="button" class="gold" data-a="next">Next riddle</button><button type="button" data-a="more" title="Make the game longer"></button><button type="button" data-a="hint">Hint (costs 100)</button><button type="button" class="gold" data-a="check">Check the answer</button><button type="button" class="gold" data-a="right">Correct</button><button type="button" data-a="wrong">Wrong</button><button type="button" data-a="show">Show the answer</button></div>
  <div class="er"><div class="em"></div><div class="eg"></div><div class="pts"></div><div class="bar"><i></i></div><div class="ans" hidden></div></div>`;
 const q=s=>root.querySelector(s),B=a=>q(`[data-a=${a}]`);
 const secs=()=>(performance.now()-start)/1000;
 const pts=()=>frozen!=null?frozen:steal?100:Math.max(50,(secs()<10?300:secs()<20?200:100)-(hint?100:0));
 const listen=()=>G.listen(team=>{who=team;draw()},out);
 function tick(){if(phase!=='open')return;q('.pts').textContent=`Riddle ${round} of ${TOTAL}. Worth ${pts()}`;q('.bar i').style.width=Math.max(0,100-secs()/30*100)+'%'}
 function draw(){
  const open=phase==='open';
  q('.em').textContent=cur?cur[0]:'🧔 ✋ 🌊';
  q('.eg').textContent=cur?(hint&&open?`Hint: look in ${cur[2].replace(/\s[\d:\u2013;,\s]+$/,'')}`:G.testament(cur[2])+'. Name the story.'):'Example: Moses stretches out his hand and the Red sea is divided';
  q('.pts').hidden=q('.bar').hidden=!open;
  const a=q('.ans');a.hidden=phase!=='shown'&&!ansUp;if(!a.hidden){const em=cur[0].split(' ');a.innerHTML=`${G.esc(cur[1])}<small>${G.esc(cur[2])}</small>`+(cur[4]?`<div class="why"><b>Why these emoji</b>${cur[4].map((w,i)=>`<span><i>${em[i]||''}</i>${G.esc(w)}</span>`).join('')}</div>`:'')}
  q('.note').innerHTML=phase==='ready'?'Read the emoji and name the Bible story.':phase==='shown'?msg:ansUp?`Was ${G.who(who)} right? Worth ${pts()}.`:who>=0?`${G.who(who)} answers out loud${steal?' to steal for 100':''}. Then press Check the answer.`:'Buzz in as soon as you know it!';
  B('more').textContent=`+${G.n} riddles`;B('more').hidden=open;B('next').hidden=open;B('next').textContent=round>=TOTAL?'See the results':'Next riddle';B('hint').hidden=!open||hint||steal||ansUp;B('check').hidden=!open||who<0||ansUp;B('right').hidden=B('wrong').hidden=!open||who<0||!ansUp;B('show').hidden=!open||ansUp;q('.pts').hidden=q('.bar').hidden=!open||ansUp;
  G.turn(open&&who>=0?who:-1);tick();
 }
 function reveal(m){clearInterval(iv);G.unlisten();ansUp=false;phase='shown';msg=m;if(!G.buzzMode())t=(t+1)%G.n;draw()}
 const H={
  /* a longer game: one more riddle for each team */
  more(){TOTAL+=G.n;G.beep(660,.1);draw()},
  /* the host taps the story the team said; the game judges it. The points stop falling while the host looks. */
  check(){if(phase!=='open'||who<0||ansUp)return;frozen=pts();G.pick(who,opts,opts.indexOf(cur[1]),dead,(ok,i)=>{if(ok==null){frozen=null;return}if(ok){H.right();return}frozen=null;if(i>=0)dead.push(i);H.wrong()})},
  next(){clearInterval(iv);if(round>=TOTAL){G.finish();return}cur=G.riddle('emoji',round<1?1:round<4?2:3);round++;{const same=RIDDLES.emoji.filter(x=>x[1]!==cur[1]&&G.testament(x[2])===G.testament(cur[2])).map(x=>x[1]);opts=[cur[1]].concat(G.shuffle(same).slice(0,5)).sort();dead=[]}phase='open';out=[];hint=false;steal=false;ansUp=false;frozen=null;start=performance.now();who=G.buzzMode()?-1:t;if(G.buzzMode())listen();iv=setInterval(tick,250);draw()},
  hint(){hint=true;draw()},
  right(){if(who<0)return;const p=pts();G.add(who,p);G.good();reveal(`${G.esc(G.name(who))} +${p}`)},
  wrong(){if(who<0)return;G.bad();if(ansUp){reveal('No points this time.');return}
   if(G.buzzMode()){out.push(who);who=-1;if(out.length>=G.n)reveal('No one got it.');else{listen();draw()}}
   else if(!steal){steal=true;who=(t+1)%G.n;draw()}
   else reveal('No points this time.')},
  /* the host may look at the answer first and then judge the team that is answering */
  show(){if(phase!=='open')return;if(who<0){reveal('No points this time.');return}frozen=pts();clearInterval(iv);G.unlisten();ansUp=true;draw()}
 };
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='open'){who=i;if(!steal)t=i}else t=i;draw()};
 G.on(root,H);
 draw();
 this.stop=()=>{clearInterval(iv);G.unlisten()};
},unmount(){this.stop&&this.stop()}};
