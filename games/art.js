/* Cartoon art kit. Every picture in the games is drawn here as SVG: people, animals, props, and the full scenes
   used for the menu cards and for Guess the Scene. window.DRAW is the only thing this file exports. */
(()=>{
const K='#1d2a4d',S=`stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const W=w=>S.replace('stroke-width="3"','stroke-width="'+w+'"');
const T=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const flip=inner=>`<g transform="scale(-1 1)">${inner}</g>`;
const SK=['#f6cfa4','#e3ad7e','#c98d5e'];
const R=(x,y,w,h,f,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const C=(x,y,r,f,extra=S)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const E=(x,y,rx,ry,f,extra=S)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P=(d,f,extra=S)=>`<path d="${d}" fill="${f}" ${extra}/>`;
const tube=(d,c,w)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+5.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eyes=(x,y,r=3.2)=>C(-x,y,r,K,'')+C(x,y,r,K,'')+C(-x+1,y-1.1,r/3,'#fff','')+C(x+1,y-1.1,r/3,'#fff','');

/* ---------- people (origin at the feet, about 108 tall) ---------- */
const ARMS={down:[[-14,-40,-21,-22],[14,-40,21,-22]],up:[[-14,-42,-28,-62],[14,-42,28,-62]],out:[[-14,-40,-33,-42],[14,-40,33,-42]],
 pray:[[-14,-40,-3,-33],[14,-40,3,-33]],run:[[-14,-40,-28,-30],[14,-40,29,-48]],sling:[[-14,-40,-21,-22],[14,-42,27,-64]]};
function person(o={}){
 const robe=o.robe||'#2f9bff',skin=o.skin||SK[0],hair=o.hair||'#5a3a22';
 const arm=p=>tube(`M${p[0]} ${p[1]}L${p[2]} ${p[3]}`,robe,6.5)+C(p[2],p[3],5,skin);
 return E(-8,0,8,4.5,'#7a4a2a')+E(8,0,8,4.5,'#7a4a2a')+
  P('M-18 -2L-14 -42Q0 -50 14 -42L18 -2Z',robe)+
  (o.sash?`<path d="M-16.5 -20L16.5 -20" stroke="${o.sash}" stroke-width="5"/>`:'')+
  (o.armor?`<path d="M-15 -31L15 -31M-16 -20L16 -20M-17 -9L17 -9" stroke="${K}" stroke-width="2"/>`:'')+
  ARMS[o.arms||'down'].map(arm).join('')+
  (o.cover?P('M-27 -60Q-30 -96 0 -94Q30 -96 27 -60L25 -42Q0 -52 -25 -42Z',o.cover):'')+
  C(0,-66,24,skin)+
  (o.beard?P('M-22 -61Q-19 -35 0 -33Q19 -35 22 -61Q0 -47 -22 -61Z',hair):'')+
  (o.cover?P('M-24 -70Q-20 -94 0 -92Q20 -94 24 -70Q0 -84 -24 -70Z',o.cover)
   :o.helmet?P('M-26 -67Q-25 -98 0 -96Q25 -98 26 -67Q0 -79 -26 -67Z','#b3bccb')+`<path d="M0 -96L0 -105" ${W(5)}/>`+C(0,-108,4.5,'#e8384f')
   :P('M-24 -70Q-22 -94 0 -92Q22 -94 24 -70Q8 -84 -24 -70Z',hair))+
  (o.sleep?`<path d="M-13 -65Q-9 -61 -5 -65M5 -65Q9 -61 13 -65" fill="none" ${W(2.5)}/>`:eyes(9,-64,3.4))+
  C(-16,-57,4,'#ff8a8a','opacity=".55"')+C(16,-57,4,'#ff8a8a','opacity=".55"')+
  (o.angry?`<path d="M-15 -73L-5 -69M15 -73L5 -69" ${S}/><path d="M-5 -53Q0 -57 5 -53" fill="none" ${W(2.5)}/>`
   :`<path d="M-5 -56Q0 -51 5 -56" fill="none" ${W(2.5)}/>`);
}

/* ---------- animals (centred on 0,0, fit inside about 90 x 90) ---------- */
const ring=(n,rx,ry,r,f,dy=0)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return C((rx*Math.cos(a)).toFixed(1),(ry*Math.sin(a)+dy).toFixed(1),r,f)}).join('');
const AN={
 lion:sleep=>ring(10,33,33,12,'#d9771e')+C(0,0,31,'#d9771e','')+C(-20,-22,8,'#f6c15a')+C(20,-22,8,'#f6c15a')+C(0,0,26,'#f6c15a')+
  (sleep?`<path d="M-14 -5Q-9 0 -4 -5M4 -5Q9 0 14 -5" fill="none" ${W(2.5)}/>`:eyes(9,-5))+
  P('M-5 5L5 5L0 11Z','#7a3b1a',S.replace('3','2'))+`<path d="M0 11Q-1 17 -8 15M0 11Q1 17 8 15" fill="none" ${W(2.5)}/>`,
 elephant:()=>E(-30,-4,17,24,'#c9d6e6')+E(30,-4,17,24,'#c9d6e6')+C(0,0,27,'#9fb3c8')+tube('M0 6Q-2 33 11 35','#9fb3c8',9.5)+eyes(11,-6),
 giraffe:()=>`<path d="M-8 -24L-10 -40M8 -24L10 -40" ${W(4)}/>`+C(-10,-41,4,'#8a5a2a')+C(10,-41,4,'#8a5a2a')+
  `<g transform="rotate(-20 -24 -18)">${E(-24,-18,10,6,'#f4c84a')}</g><g transform="rotate(20 24 -18)">${E(24,-18,10,6,'#f4c84a')}</g>`+
  E(0,0,19,27,'#f4c84a')+C(-9,-15,4,'#c9862a','')+C(10,-18,3,'#c9862a','')+C(12,2,3,'#c9862a','')+E(0,17,15,11,'#fbe6a6')+eyes(9,-4)+C(-5,16,1.8,K,'')+C(5,16,1.8,K,''),
 sheep:()=>ring(8,24,22,13,'#fff',-4)+C(0,-4,25,'#fff','')+`<g transform="rotate(25 -23 2)">${E(-23,2,9,5,'#f2c9b0')}</g><g transform="rotate(-25 23 2)">${E(23,2,9,5,'#f2c9b0')}</g>`+
  E(0,6,15,19,'#f2c9b0')+eyes(7,2,2.8)+`<path d="M-3 13Q0 16 3 13" fill="none" ${W(2)}/>`,
 dove:()=>P('M24 2L42 -8L40 14Z','#fff')+E(4,6,25,15,'#fff')+C(-20,-6,11,'#fff')+P('M-30 -8L-40 -4L-30 0Z','#ff9f1c')+
  P('M-6 4Q8 -26 28 -12Q14 -2 8 12Z','#dfe9fb')+C(-23,-9,2.6,K,'')+`<g transform="rotate(-25 -46 0)">${E(-46,0,8,4,'#3fae5a')}</g>`,
 camel:()=>tube('M-16 12L-16 34M-4 14L-4 34M12 14L12 34M24 12L24 34','#d9a868',5)+C(-6,-6,12,'#d9a868')+C(14,-6,12,'#d9a868')+E(4,8,29,14,'#d9a868')+
  C(-6,-4,10,'#d9a868','')+C(14,-4,10,'#d9a868','')+tube('M-24 4L-33 -20','#d9a868',8)+E(-38,-26,11,8,'#d9a868')+C(-41,-28,2.2,K,'')+`<path d="M-30 -34L-27 -40" ${S}/>`,
 bear:()=>C(-20,-22,10,'#8a5a3a')+C(20,-22,10,'#8a5a3a')+C(0,0,28,'#8a5a3a')+E(0,9,13,10,'#e9c9a0')+E(0,5,5,3.5,K,'')+eyes(10,-6)+`<path d="M-4 12Q0 15 4 12" fill="none" ${W(2)}/>`,
 monkey:()=>C(-28,-2,10,'#e9c9a0')+C(28,-2,10,'#e9c9a0')+C(0,0,27,'#8a5a3a')+C(-9,-6,11,'#e9c9a0','')+C(9,-6,11,'#e9c9a0','')+E(0,10,17,13,'#e9c9a0','')+
  eyes(8,-6)+C(-3,8,1.5,K,'')+C(3,8,1.5,K,'')+`<path d="M-7 14Q0 20 7 14" fill="none" ${W(2.5)}/>`,
 deer:()=>`<path d="M-9 -22L-15 -42M-13 -34L-24 -38M-12 -30L-5 -41M9 -22L15 -42M13 -34L24 -38M12 -30L5 -41" fill="none" ${W(4)}/>`+
  `<g transform="rotate(-25 -24 -14)">${E(-24,-14,10,6,'#c98d5e')}</g><g transform="rotate(25 24 -14)">${E(24,-14,10,6,'#c98d5e')}</g>`+
  E(0,2,18,24,'#c98d5e')+E(0,16,11,9,'#f2dcc0')+E(0,12,5,3.5,K,'')+eyes(9,-3),
 turtle:()=>E(-14,17,7,8,'#7bc96f')+E(16,17,7,8,'#7bc96f')+C(-31,4,10,'#7bc96f')+P('M-24 12Q-22 -24 4 -24Q30 -24 32 12Z','#2f9e5a')+
  `<path d="M-10 -14L-4 12M6 -22L8 12M20 -14L18 12" fill="none" stroke="${K}" stroke-width="2"/>`+C(-34,2,2.4,K,'')+`<path d="M-38 8Q-34 11 -30 8" fill="none" ${W(2)}/>`
};
const BODY={lion:'#f6c15a',elephant:'#9fb3c8',giraffe:'#f4c84a',sheep:'#fff',bear:'#8a5a3a',monkey:'#8a5a3a',deer:'#c98d5e'};
const critter=k=>E(0,30,24,15,BODY[k])+AN[k]();
const fish=c=>P('M22 0L42 -15L40 15Z',c)+E(0,0,27,16,c)+P('M-4 -15Q6 -29 14 -14Z',c)+C(-14,-4,5.5,'#fff')+C(-15,-4,2.4,K,'')+`<path d="M-24 5Q-19 9 -14 6" fill="none" ${W(2.5)}/><path d="M4 -6Q10 0 4 6" fill="none" stroke="${K}" stroke-width="2" opacity=".5"/>`;
const whale=P('M70 0L100 -26L94 26Z','#3b82c4')+P('M-74 8Q-74 -44 -10 -44Q52 -44 74 2Q52 46 -10 46Q-74 46 -74 8Z','#3b82c4')+
 P('M-70 20Q-30 46 40 34Q-4 50 -44 42Q-66 36 -70 20Z','#cfe6fb','')+C(-46,-8,6,'#fff')+C(-47,-8,2.6,K,'')+`<path d="M-72 12Q-50 24 -30 16" fill="none" ${S}/>`+
 `<path d="M-14 -46Q-26 -66 -36 -56M-10 -46Q2 -68 12 -56" fill="none" stroke="#9fd3ff" stroke-width="5" stroke-linecap="round"/>`;

/* ---------- props ---------- */
const wave=(y,c,amp=9)=>{let d=`M-10 ${y}`;for(let x=-10;x<330;x+=20)d+=`q10 ${-amp} 20 0`;return P(d+'L330 210L-10 210Z',c)};
const cloud=(x,y,s=1,f='#fff')=>T(x,y,s,C(-16,2,12,f)+C(14,2,13,f)+C(0,-6,15,f)+R(-18,0,34,13,f));
const sun=(x,y,r=22)=>Array.from({length:8},(_,i)=>`<path d="M${x} ${y}L${(x+Math.cos(i*Math.PI/4)*(r+12)).toFixed(1)} ${(y+Math.sin(i*Math.PI/4)*(r+12)).toFixed(1)}" stroke="#ffcf33" stroke-width="5" stroke-linecap="round"/>`).join('')+C(x,y,r,'#ffcf33');
const star=(x,y,r,f='#ffcf33')=>P('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=i%2?r*.42:r;return (x+q*Math.sin(a)).toFixed(1)+' '+(y-q*Math.cos(a)).toFixed(1)}).join('L')+'Z',f);
const txt=(x,y,s,t,f='#ffcf33')=>`<text x="${x}" y="${y}" font-family="Lilita One,Arial Black,sans-serif" font-size="${s}" fill="${f}" stroke="${K}" stroke-width="2.5" paint-order="stroke">${t}</text>`;
const horn=tube('M27 -64Q40 -68 46 -86','#f4e2b0',6);
const boat=(x,y,s)=>T(x,y,s,`<path d="M0 0L0 -64" ${W(4)}/>`+P('M4 -60L4 -8L46 -8Z','#fff')+P('M-58 0L58 0L44 28L-44 28Z','#b9743a')+`<path d="M-52 10L52 10" stroke="${K}" stroke-width="2"/>`);
const tomb=(x,y)=>T(x,y,1,P('M-60 0Q-56 -84 0 -84Q60 -84 62 0Z','#c2bcae')+P('M-16 0L-16 -36Q0 -56 16 -36L16 0Z','#3a3440')+C(-36,-22,24,'#d8d2c4')+`<path d="M-44 -30Q-36 -38 -28 -32" fill="none" stroke="${K}" stroke-width="2" opacity=".4"/>`);
const flame=(x,y,s,f)=>T(x,y,s,P('M0 0Q-15 -18 -4 -34Q-2 -24 4 -30Q0 -46 6 -52Q20 -26 0 0Z',f));
const bush=(x,y,f='#3fae5a')=>C(x-18,y,16,f)+C(x+18,y,16,f)+C(x,y-12,19,f)+R(x-20,y-4,40,20,f);
const giant=()=>flip(person({robe:'#8a93a6',armor:true,helmet:true,beard:true,angry:true,hair:'#3a2a1a',skin:SK[1]}));
const lionFull=sleep=>E(4,26,34,17,'#f6c15a')+tube('M36 24Q52 20 48 6','#f6c15a',4)+C(48,5,5,'#d9771e')+T(-10,2,.9,AN.lion(sleep));

/* ---------- full scenes, all on a 320 x 200 board ---------- */
const PIC={
quiz:()=>R(0,0,320,200,'#6b4bd6')+P('M50 0L90 0L130 200L10 200Z','#fff','opacity=".13"')+P('M230 0L270 0L310 200L190 200Z','#fff','opacity=".13"')+R(0,152,320,48,'#4a2fb0')+
 txt(24,58,44,'?')+txt(268,64,52,'?','#ff9f1c')+txt(150,44,34,'?','#fff')+
 T(72,184,1,person({robe:'#ff5a5f',arms:'up'}))+T(248,184,1,person({robe:'#22b86b',arms:'up',hair:'#2a1c10',skin:SK[1]}))+
 P('M118 112L202 112L196 186L124 186Z','#ffcf33')+star(160,150,17,'#fff')+P('M160 106L126 98L126 70L160 80Z','#fff')+P('M160 106L194 98L194 70L160 80Z','#fff')+`<path d="M133 80L153 86M133 88L153 94M167 86L187 80M167 94L187 88" stroke="${K}" stroke-width="2"/>`,
journey:()=>R(0,0,320,200,'#8fd3ff')+sun(40,36,18)+E(270,122,90,44,'#6cc04a')+E(190,128,70,30,'#8fd45f')+R(0,118,320,82,'#f2d08a')+E(60,122,90,18,'#f7dca0','')+
 `<path d="M-10 196Q110 150 170 168T330 116" fill="none" stroke="#e0b25a" stroke-width="18" stroke-linecap="round"/>`+
 T(232,112,1,C(0,0,13,'#fff')+C(-6,-18,14,'#fff')+C(6,-36,15,'#fff')+C(-4,-56,16,'#fff')+C(8,-76,18,'#fff')+R(-8,-70,16,70,'#fff'))+
 T(60,184,.62,person({arms:'run',robe:'#c0563a',beard:true,cover:'#f4e2b0'}))+T(104,176,.56,person({arms:'run',robe:'#8b5cf6',cover:'#ffcf33'}))+T(140,180,.42,person({arms:'run',robe:'#22b86b'})),
jericho:()=>R(0,0,320,200,'#8fd3ff')+cloud(60,30)+cloud(250,24,.8)+R(0,158,320,42,'#e9c27a')+
 R(44,66,232,94,'#d99a5b',S)+`<path d="M44 88L276 88M44 112L276 112M44 136L276 136M84 66L84 88M150 66L150 88M216 66L216 88M110 88L110 112M190 88L190 112M250 88L250 112M70 112L70 136M230 112L230 136M100 136L100 160M210 136L210 160" stroke="${K}" stroke-width="2" opacity=".55"/>`+
 [48,84,120,156,192,228,260].map(x=>R(x,54,16,14,'#d99a5b',S)).join('')+R(26,44,40,116,'#c98347',S)+R(254,44,40,116,'#c98347',S)+R(24,34,44,14,'#c98347',S)+R(252,34,44,14,'#c98347',S)+
 P('M142 160L142 126Q160 108 178 126L178 160Z','#6b3d1e')+`<path d="M200 66L190 86L206 98L194 118L208 134L198 158" fill="none" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`+
 [70,128,186].map((x,i)=>T(x,194,.6,person({arms:'sling',robe:['#fff','#2f9bff','#fff'][i],beard:true,cover:['#8b5cf6','#ffcf33','#e8384f'][i]})+horn)).join(''),
tiles:()=>R(0,0,320,200,'#ffe39a')+R(52,22,216,150,'#8fd3ff',`stroke="#b9743a" stroke-width="10" stroke-linejoin="round"`)+R(47,17,226,160,'none',S)+
 sun(96,58,13)+E(160,176,120,34,'#6cc04a','')+R(206,96,10,44,'#8a5a2a',S)+C(211,88,24,'#2f9e5a')+
 [0,1,2,3,4,5,6,7,8,9,10,11].filter(i=>![1,6,11].includes(i)).map(i=>R(57+(i%4)*51.5,27+Math.floor(i/4)*46.7,51.5,46.7,['#ff5a5f','#8b5cf6','#22b86b','#ff9f1c','#2f9bff'][i%5],S)).join('')+
 txt(70,64,30,'1','#fff')+txt(223,110,30,'8','#fff')+T(292,196,.7,person({arms:'up',robe:'#ff5a5f'}))+T(28,196,.7,person({arms:'up',robe:'#22b86b',skin:SK[2],hair:'#2a1c10'})),
race:()=>R(0,0,320,200,'#ffd98a')+C(70,132,44,'#fff3b0','')+C(70,132,30,'#ffcf33')+R(0,130,320,70,'#7cc04a')+P('M-10 204L130 204L300 148L250 142Z','#e9c98a','')+
 tomb(262,152)+bush(196,152,'#4fb86a')+`<path d="M24 150L52 150M14 164L46 164M96 132L118 132" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`+
 T(100,188,.82,person({arms:'run',robe:'#2f9bff',beard:true}),10)+T(170,172,.7,person({arms:'run',robe:'#22b86b',hair:'#2a1c10'}),10),
goliath:()=>R(0,0,320,200,'#8fd3ff')+cloud(70,34)+E(60,150,120,46,'#6cc04a')+E(280,150,110,52,'#5cb04a')+R(0,146,320,54,'#a5d86a')+
 `<path d="M318 192L300 22" ${W(5)}/>`+P('M300 8L292 30L309 28Z','#b3bccb')+T(232,192,1.62,giant())+
 T(62,190,.72,person({arms:'sling',robe:'#e8a04a',hair:'#a5521e',sash:'#7a4a2a'}))+`<path d="M82 144Q104 118 92 104Q76 112 82 144" fill="none" stroke="#7a4a2a" stroke-width="3"/>`+C(93,105,6,'#8d8d95')+T(22,186,.36,critter('sheep')),
fishers:()=>R(0,0,320,200,'#8fd3ff')+sun(276,34,18)+cloud(60,36)+wave(112,'#4fb0ff')+
 T(118,128,.5,person({beard:true,robe:'#ff9f1c',arms:'out',cover:'#fff'}))+T(176,128,.5,person({robe:'#22b86b',arms:'up',hair:'#2a1c10',skin:SK[1]}))+boat(148,122,1.05)+
 P('M206 126Q244 126 256 170Q230 186 208 168Z','#fff',S+' fill-opacity=".35"')+`<path d="M214 130L226 176M228 130L242 178M208 142L250 150M208 156L254 164" stroke="${K}" stroke-width="1.5"/>`+
 T(228,152,.42,fish('#ff5a5f'))+T(238,168,.36,flip(fish('#ffcf33')))+wave(160,'#2f9bff',8)+T(60,176,.5,fish('#ff9f1c'))+T(290,186,.4,flip(fish('#22b86b'))),
lions:()=>R(0,0,320,200,'#c9b08a')+[[10,14],[92,8],[214,18],[270,60],[20,84],[250,120]].map(p=>R(p[0],p[1],54,26,'#d8c2a0',`rx="6" stroke="${K}" stroke-width="2" opacity=".7"`)).join('')+
 P('M132 0L188 0L236 200L84 200Z','#fff3c0','opacity=".6"')+R(0,166,320,34,'#a88c66')+
 T(250,84,.62,lionFull(true))+T(56,150,.95,flip(lionFull(true)))+T(266,152,.95,lionFull(true))+T(160,186,.95,person({arms:'pray',robe:'#2f9bff',beard:true,sleep:true,sash:'#ffcf33'}))+
 txt(86,112,18,'z','#fff')+txt(98,98,24,'z','#fff'),
ark:()=>R(0,0,320,200,'#a9cbe8')+cloud(70,30,1.3,'#dfe6f0')+cloud(190,22,1.5,'#cfd8e6')+cloud(288,40,1.1,'#dfe6f0')+
 `<path d="M50 52L44 68M80 54L74 70M170 50L164 66M210 52L204 68M280 62L274 78M130 46L124 62" stroke="#4fb0ff" stroke-width="3.5" stroke-linecap="round"/>`+R(0,150,320,50,'#7cc04a')+
 T(176,64,.34,AN.giraffe())+T(232,64,.34,AN.giraffe())+tube('M176 74L176 84','#f4c84a',5)+tube('M232 74L232 84','#f4c84a',5)+
 P('M146 82L204 56L262 82Z','#8a4a22')+R(156,82,96,32,'#c98a4a',S)+R(196,90,16,14,'#3a2a1a',S)+
 P('M114 112L296 112Q292 156 262 156L146 156Q118 156 114 112Z','#a8672e')+`<path d="M118 126L292 126M124 141L286 141" stroke="${K}" stroke-width="2" opacity=".6"/>`+R(186,122,30,34,'#3a2a1a',S)+
 P('M186 156L66 190L86 198L216 156Z','#c98a4a')+T(128,170,.36,critter('elephant'))+T(92,180,.36,critter('elephant'))+T(34,186,.34,critter('sheep'))+T(60,172,.3,critter('sheep'))+
 T(286,196,.72,person({beard:true,hair:'#eeeeee',robe:'#8b5cf6',arms:'up',cover:'#f4e2b0'})),
charades:()=>R(0,0,320,200,'#ffe3ef')+R(0,152,320,48,'#c98a4a')+`<path d="M0 168L320 168M0 184L320 184" stroke="${K}" stroke-width="1.5" opacity=".4"/>`+
 P('M0 0L52 0Q64 84 30 152L0 152Z','#e8384f')+P('M320 0L268 0Q256 84 290 152L320 152Z','#e8384f')+P('M0 0L320 0L320 16Q300 30 280 16Q260 30 240 16Q220 30 200 16Q180 30 160 16Q140 30 120 16Q100 30 80 16Q60 30 40 16Q20 30 0 16Z','#c0223a')+
 `<path d="M238 136L238 164" ${W(6)}/>`+['#ff5a5f','#2f9bff','#ffcf33','#22b86b','#8b5cf6','#ff9f1c'].map((c,i)=>{const a=i*Math.PI/3,b=a+Math.PI/3;return P(`M238 92L${(238+44*Math.sin(a)).toFixed(1)} ${(92-44*Math.cos(a)).toFixed(1)}A44 44 0 0 1 ${(238+44*Math.sin(b)).toFixed(1)} ${(92-44*Math.cos(b)).toFixed(1)}Z`,c)}).join('')+C(238,92,7,'#fff')+P('M238 52L230 36L246 36Z','#fff')+
 T(124,186,1.05,person({arms:'up',robe:'#ffcf33',hair:'#a5521e'}))+txt(70,70,26,'!','#ff9f1c')+txt(166,60,26,'?','#2f9bff'),
babel:()=>R(0,0,320,200,'#8fd3ff')+sun(40,34,16)+R(0,172,320,28,'#e9c27a')+
 [[0,120,'#ff5a5f'],[6,108,'#ffcf33'],[-5,98,'#22b86b'],[8,88,'#2f9bff'],[-7,76,'#8b5cf6'],[10,66,'#ff9f1c'],[2,54,'#ff5a5f'],[12,44,'#22b86b']].map((b,i)=>R(160+b[0]-b[1]/2,152-i*20,b[1],20,b[2],S)).join('')+
 cloud(96,40,1.1)+cloud(232,28,1.3)+cloud(170,8,.9)+T(52,194,.72,person({arms:'up',robe:'#c0563a',cover:'#f4e2b0'}))+T(272,194,.72,person({robe:'#22b86b',arms:'out',beard:true,hair:'#2a1c10',skin:SK[2]}))+R(256,140,26,14,'#ff9f1c',S),
redsea:()=>R(0,0,320,200,'#f2d08a')+R(0,0,320,46,'#8fd3ff')+cloud(160,22,.9)+
 P('M-6 26Q62 14 96 52Q116 118 74 206L-6 206Z','#2f9bff')+P('M326 26Q258 14 224 52Q204 118 246 206L326 206Z','#2f9bff')+
 `<path d="M8 60Q40 50 70 70M6 110Q40 100 78 120M252 70Q282 50 312 62M244 120Q282 100 314 110" fill="none" stroke="#bfe6ff" stroke-width="5" stroke-linecap="round"/>`+
 T(36,150,.42,fish('#ffcf33'))+T(288,96,.42,flip(fish('#ff5a5f')))+T(280,168,.36,fish('#22b86b'))+
 T(196,112,.42,person({arms:'up',beard:true,robe:'#c0563a',cover:'#f4e2b0'}))+`<path d="M212 76L214 112" ${W(3.5)}/>`+
 T(160,150,.56,person({arms:'run',robe:'#8b5cf6',cover:'#ffcf33'}),8)+T(126,190,.78,person({arms:'run',robe:'#22b86b',beard:true}),8)+T(190,188,.6,person({arms:'run',robe:'#ff5a5f',hair:'#2a1c10'}),8),
emoji:()=>R(0,0,320,200,'#ffe39a')+[[46,'#fff'],[128,'#fff'],[210,'#fff']].map(b=>R(b[0],46,64,64,b[1],S+' rx="14"')).join('')+
 T(78,80,.62,fish('#2f9bff'))+flame(160,102,.95,'#ff9f1c')+flame(160,100,.5,'#ffcf33')+T(242,78,.6,AN.lion())+txt(114,90,30,'+','#f2542d')+txt(196,90,30,'+','#f2542d')+txt(280,92,40,'?','#8b5cf6')+
 T(60,196,.74,person({arms:'up',robe:'#22b86b',hair:'#2a1c10',skin:SK[1]}))+T(160,196,.74,person({arms:'pray',robe:'#ff5a5f'}))+T(260,196,.74,person({arms:'up',robe:'#2f9bff',beard:true})),
who:()=>R(0,0,320,200,'#d9c7ff')+C(98,78,44,'#4a3a8a')+P('M40 200Q44 126 98 126Q152 126 156 200Z','#4a3a8a')+txt(80,98,60,'?','#ffcf33')+
 [[178,30,'#ff5a5f'],[178,84,'#ff9f1c'],[178,138,'#22b86b']].map((c,i)=>R(c[0],c[1],124,42,'#fff',S+' rx="12"')+R(c[0]+8,c[1]+8,30,26,c[2],S+' rx="8"')+`<path d="M${c[0]+48} ${c[1]+15}L${c[0]+112} ${c[1]+15}M${c[0]+48} ${c[1]+28}L${c[0]+94} ${c[1]+28}" stroke="${K}" stroke-width="3.5" stroke-linecap="round" opacity="${1-i*.3}"/>`).join(''),
truth:()=>R(0,0,320,200,'#ffe3ec')+R(40,34,240,104,'#fff9ea',S+' rx="14"')+`<path d="M62 62L258 62M62 84L150 84M196 84L258 84M62 106L230 106" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity=".4"/>`+R(154,73,38,22,'#ffd9de',S+' rx="6"')+`<path d="M158 84L188 84" stroke="#e8384f" stroke-width="5" stroke-linecap="round"/>`+`<circle cx="92" cy="164" r="26" fill="#c5f5d6" ${S}/><path d="M79 164L89 175L106 153" fill="none" stroke="#22b86b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="228" cy="164" r="26" fill="#ffd9de" ${S}/><path d="M216 152L240 176M240 152L216 176" stroke="#e8384f" stroke-width="8" stroke-linecap="round"/>`,
verse:()=>R(0,0,320,200,'#c9f0ff')+P('M160 180L44 166L44 70L160 86Z','#fff')+P('M160 180L276 166L276 70L160 86Z','#fff')+`<path d="M160 86L160 180" ${S}/><path d="M60 96L144 108M60 114L144 126M60 132L120 141M176 108L260 96M176 126L260 114" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`+
 [[30,18,70,'#ffcf33',-8],[112,10,54,'#ff5a5f',5],[178,20,84,'#22b86b',-4],[236,52,60,'#8b5cf6',9],[20,58,48,'#ff9f1c',6]].map(w=>`<g transform="rotate(${w[4]} ${w[0]+w[2]/2} ${w[1]+13})">${R(w[0],w[1],w[2],26,w[3],S+' rx="9"')}<path d="M${w[0]+10} ${w[1]+13}L${w[0]+w[2]-10} ${w[1]+13}" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`).join('')+
 R(180,136,72,24,'#ffcf33',S+' rx="9"')+`<path d="M190 148L242 148" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`+T(292,198,.6,person({arms:'up',robe:'#ff5a5f'})),
jonah:()=>R(0,0,320,200,'#8aa9c9')+cloud(230,34,1.9,'#55628a')+cloud(90,26,1.4,'#6b789e')+P('M236 52L222 84L236 84L226 110L252 74L238 74L248 52Z','#ffcf33')+
 wave(92,'#4fb0ff',10)+boat(56,96,.62)+T(118,84,.42,person({arms:'up',beard:true,robe:'#ff9f1c'}),-28)+T(196,140,1.05,whale)+wave(168,'#2f9bff',9),
nativity:()=>R(0,0,320,200,'#26306e')+[[30,30],[70,60],[110,22],[250,30],[290,66],[210,18],[24,96],[300,110]].map(p=>C(p[0],p[1],2.5,'#fff3b0','')).join('')+star(160,30,24)+
 R(0,160,320,40,'#c9a55c')+R(88,86,144,76,'#5a3d22',S)+`<path d="M88 162L88 82M232 162L232 82" ${W(7)}/>`+P('M64 88L160 46L256 88Z','#a8672e')+
 C(160,138,34,'#fff3b0','opacity=".45"')+E(160,150,26,7,'#ffcf33')+P('M134 152L186 152L178 174L142 174Z','#b9743a')+E(162,144,15,8,'#fff')+C(148,142,6,SK[0])+
 T(114,176,.62,person({cover:'#2f9bff',robe:'#8fd3ff',arms:'pray',sleep:true}))+T(208,176,.68,person({beard:true,robe:'#8a5a3a',cover:'#e0b25a'}))+T(46,180,.44,critter('sheep'))+T(278,180,.44,critter('sheep')),
bush:()=>R(0,0,320,200,'#ffd9a0')+sun(40,36,16)+P('M196 152L262 44L330 152Z','#b98a6a')+P('M262 44L246 70L262 64L276 72Z','#fff')+R(0,150,320,50,'#e9c27a')+
 bush(204,150)+flame(190,138,1,'#ff9f1c')+flame(216,140,1.1,'#ff9f1c')+flame(204,128,1.2,'#f2542d')+flame(203,134,.7,'#ffcf33')+flame(218,146,.5,'#ffcf33')+
 `<path d="M124 196L128 92" ${W(4)}/>`+T(92,192,.95,person({beard:true,robe:'#c0563a',arms:'up',cover:'#f4e2b0'}))+E(150,190,9,4.5,'#7a4a2a')+E(170,193,9,4.5,'#7a4a2a')+T(34,186,.42,critter('sheep')),
loaves:()=>R(0,0,320,200,'#8fd3ff')+cloud(60,30)+cloud(262,40,.9)+E(160,214,240,112,'#7cc04a')+
 Array.from({length:22},(_,i)=>{const x=18+(i%11)*28+(i>10?14:0),y=i>10?122:108;return E(x,y+12,10,9,['#ff5a5f','#2f9bff','#ffcf33','#8b5cf6','#22b86b','#ff9f1c'][i%6])+C(x,y,8,SK[i%3])}).join('')+
 T(144,128,.36,fish('#9fb3c8'))+T(182,128,.36,flip(fish('#9fb3c8')))+[[122,146],[146,140],[172,140],[198,146],[160,150]].map(p=>E(p[0],p[1],14,8,'#d99a4b')).join('')+
 P('M108 152L212 152L198 194L122 194Z','#c98a4a')+`<path d="M112 164L208 164M116 178L204 178M136 152L140 194M160 152L160 194M184 152L180 194" stroke="${K}" stroke-width="1.8" opacity=".6"/>`+T(262,196,.74,person({arms:'up',robe:'#ffcf33',hair:'#2a1c10',skin:SK[1]})),
eden:()=>R(0,0,320,200,'#bfe9a8')+sun(280,34,16)+R(0,150,320,50,'#6cc04a')+T(84,170,.78,person({hair:'#3a2a1a',arms:'up'}))+T(242,170,.78,person({cover:'#7a3b1a',skin:SK[1],robe:'#ff9f1c'}))+
 bush(84,172,'#4fb86a')+bush(242,172,'#4fb86a')+R(150,92,22,70,'#8a5a2a',S)+C(118,84,30,'#2f9e5a')+C(204,84,30,'#2f9e5a')+C(161,62,44,'#2f9e5a')+
 [[130,84],[150,50],[186,60],[204,90],[166,88]].map(p=>C(p[0],p[1],7,'#e8384f')).join('')+tube('M178 156Q140 142 176 126Q202 112 172 100','#8fd45f',7)+C(170,99,8,'#8fd45f')+C(167,97,1.8,K,'')+`<path d="M162 102L154 104" stroke="#e8384f" stroke-width="2.5" stroke-linecap="round"/>`+
 C(30,176,5,'#fff')+C(302,180,5,'#ffcf33')+C(138,186,5,'#ff5a5f')
};
const X='xmlns="http://www.w3.org/2000/svg"';
window.DRAW={
 cards:['quiz','journey','jericho','tiles','who','goliath','emoji','lions','ark','charades','babel','verse','truth'],
 pic:k=>`<svg ${X} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style="display:block">${PIC[k]()}</svg>`,
 animal:(k,size='100%')=>`<svg ${X} viewBox="-50 -50 100 100" width="${size}" height="${size}" style="display:block">${AN[k]()}</svg>`,
 fish:(c='#ff9f1c')=>`<svg ${X} viewBox="-32 -32 78 52" width="100%" style="display:block">${fish(c)}</svg>`,
 runner:(robe,o={})=>`<svg ${X} viewBox="-42 -114 84 124" height="100%" style="display:block">${T(0,0,1,person({arms:'run',robe,...o}),8)}</svg>`,
 priest:(robe,cover)=>`<svg ${X} viewBox="-34 -114 90 124" height="100%" style="display:block">${person({arms:'sling',robe,cover,beard:true})+horn}</svg>`,
 lion:size=>`<svg ${X} viewBox="-50 -50 100 100" width="${size}" height="${size}" style="display:inline-block;vertical-align:middle">${AN.lion(true)}</svg>`,
 david:()=>`<svg ${X} viewBox="-40 -114 80 124" width="80" height="124">${person({arms:'sling',robe:'#e8a04a',hair:'#a5521e',sash:'#7a4a2a'})}</svg>`,
 giant:()=>`<svg ${X} viewBox="-40 -114 80 124" width="296" height="459">${giant()}</svg>`,
 url:svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
};
})();
