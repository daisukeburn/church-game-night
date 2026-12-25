/* 5. Who Am I?: clues appear one at a time. The fewer a team needs, the more it scores. */
REG[4]={mount(root,G){
 G.css('css-whoami',`
.wa{background:#fff;border:5px solid var(--ink);box-shadow:0 8px 0 var(--ink);border-radius:26px;padding:clamp(16px,3vw,36px);display:flex;flex-direction:column;gap:14px;min-height:clamp(280px,50vh,500px);justify-content:center}
.wa ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px}
.wa li{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;font-size:clamp(20px,2.6vw,38px);font-weight:800;line-height:1.2;padding:.4em .7em;border:3px solid var(--ink);border-radius:18px;background:var(--soft)}
.wa li b{font:400 1em var(--display);color:#fff;background:var(--hot);border:3px solid var(--ink);border-radius:12px;padding:0 .5em;white-space:nowrap}
.wa li.hid{color:transparent;background:repeating-linear-gradient(45deg,#dbe6f5 0 12px,#eef6ff 12px 24px)}
.wa li.hid b{background:#b9cae2}
.wa li.new{animation:pop .4s cubic-bezier(.2,1.6,.4,1)}
.wa .ans{font:400 clamp(30px,5vw,66px)/1.1 var(--display);color:var(--ok);text-align:center;animation:pop .4s cubic-bezier(.2,1.6,.4,1)}
.wa .ans small{display:block;font:800 18px var(--body);color:var(--mute);margin-top:6px}`);
 let TOTAL=8;const VAL=[300,200,100];
 let opts=[],dead=[];
 let t=G.first||0,round=0,cur=null,shown=0,fresh=-1,phase='ready',who=-1,out=[],steal=false,msg='',iv=0,ansUp=false,frozen=0;
 root.innerHTML=`<div class="gbar"><span class="note"></span><span class="log"></span><button type="button" class="gold" data-a="next">Next person</button><button type="button" data-a="more" title="Make the game longer"></button><button type="button" data-a="clue">Next clue</button><button type="button" class="gold" data-a="check">Check the answer</button><button type="button" class="gold" data-a="right">Correct</button><button type="button" data-a="wrong">Wrong</button><button type="button" data-a="show">Show the answer</button></div><div class="wa"><ol></ol><div class="ans" hidden></div></div>`;
 const q=s=>root.querySelector(s),B=a=>q(`[data-a=${a}]`);
 const listen=()=>G.listen(team=>{who=team;draw()},out);
 const EX=[['I kept the flock of Jethro my father in law.','I was drawn out of the water.','I led Israel out of Egypt.']];
 function draw(){
  const open=phase==='open',cl=cur?cur[0]:EX[0],n=cur?shown:3;
  q('.wa ol').innerHTML=cl.map((c,i)=>`<li class="${i<n?(i===fresh?'new':''):'hid'}"><b>${VAL[i]}</b><span>${i<n?G.esc(c):'Hidden clue'}</span></li>`).join('');fresh=-1;
  const a=q('.ans');a.hidden=phase!=='shown'&&!ansUp;if(!a.hidden)a.innerHTML=`${G.esc(cur[1])}<small>${G.esc(cur[2])}</small>`;
  q('.note').innerHTML=phase==='ready'?'Example clues for Moses. Press Next person to begin.':phase==='shown'?msg:ansUp?`Was ${G.who(who)} right? Worth ${frozen}.`:who>=0?`${G.who(who)} answers out loud${steal?' to steal for 100':''}. Then press Check the answer.`:'Buzz in as soon as you know who it is!';
  q('.log').textContent=cur?`Person ${round} of ${TOTAL}`+(open?`. Worth ${steal?100:VAL[shown-1]} now`:''):'';
  B('more').textContent=`+${G.n} people`;B('more').hidden=open;B('next').hidden=open;B('next').textContent=round>=TOTAL?'See the results':'Next person';
  B('clue').hidden=!open||shown>=3||steal||ansUp||G.buzzMode();B('check').hidden=!open||who<0||ansUp;B('right').hidden=B('wrong').hidden=!open||who<0||!ansUp;B('show').hidden=!open||ansUp;
  G.turn(open&&who>=0?who:-1);
 }
 function reveal(m){clearInterval(iv);G.unlisten();ansUp=false;phase='shown';shown=3;msg=m;if(!G.buzzMode())t=(t+1)%G.n;draw()}
 const H={
  /* a longer game: one more person for each team */
  more(){TOTAL+=G.n;G.beep(660,.1);draw()},
  /* the host taps the name the team said; the game judges it */
  check(){if(phase!=='open'||who<0||ansUp)return;G.pick(who,opts,opts.indexOf(cur[1]),dead,(ok,i)=>{if(ok==null)return;if(ok)H.right();else{if(i>=0)dead.push(i);H.wrong()}})},
  next(){clearInterval(iv);if(round>=TOTAL){G.finish();return}
   cur=G.riddle('who',round<3?1:round<6?2:3);round++;opts=[cur[1]].concat(G.shuffle(RIDDLES.who.map(x=>x[1]).filter(n=>n!==cur[1])).slice(0,5)).sort();dead=[];shown=1;fresh=0;phase='open';out=[];steal=false;ansUp=false;who=G.buzzMode()?-1:t;
   if(G.buzzMode()){listen();iv=setInterval(()=>{if(phase==='open'&&who<0&&shown<3){fresh=shown;shown++;G.beep(520,.1);draw()}},8000)}
   draw()},
  clue(){if(shown<3){fresh=shown;shown++;G.beep(520,.1);draw()}},
  right(){if(who<0)return;const p=ansUp?frozen:steal?100:VAL[shown-1];G.add(who,p);G.good();reveal(`${G.esc(G.name(who))} +${p}`)},
  wrong(){if(who<0)return;G.bad();if(ansUp){reveal('No points this time.');return}
   if(G.buzzMode()){out.push(who);who=-1;if(out.length>=G.n)reveal('No one got it.');else{listen();draw()}}
   else if(!steal){steal=true;shown=3;who=(t+1)%G.n;draw()}
   else reveal('No points this time.')},
  /* the host may look at the answer first and then judge the team that is answering */
  show(){if(phase!=='open')return;if(who<0){reveal('No points this time.');return}frozen=steal?100:VAL[shown-1];clearInterval(iv);G.unlisten();ansUp=true;draw()}
 };
 /* the host may hand the turn to any team */
 G.setTurn=i=>{if(phase==='open'){who=i;if(!steal)t=i}else t=i;draw()};
 G.on(root,H);
 draw();
 this.stop=()=>{clearInterval(iv);G.unlisten()};
},unmount(){this.stop&&this.stop()}};
