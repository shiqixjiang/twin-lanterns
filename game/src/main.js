import {SCENES,W,H} from './scenes.js';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
let save={stars:{},best:{}};
try{save=Object.assign(save,JSON.parse(localStorage.getItem('twin-lanterns')||'{}'))}catch{}
const persist=()=>{try{localStorage.setItem('twin-lanterns',JSON.stringify(save))}catch{}};

// --- tiny synth ---
let AC=null,muted=false;
function tone(f,d=.14,type='sine',g=.12,when=0){if(muted)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();
 const o=AC.createOscillator(),v=AC.createGain(),t=AC.currentTime+when;o.type=type;o.frequency.value=f;
 v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d)}catch{}}
const sfx={find(){tone(880,.12);tone(1318,.18,'sine',.12,.07)},bad(){tone(160,.22,'sawtooth',.07)},
 hint(){tone(1174,.2,'triangle',.1)},win(){[523,659,784,1046].forEach((f,i)=>tone(f,.28,'triangle',.13,i*.11))},
 lose(){[392,330,262].forEach((f,i)=>tone(f,.3,'triangle',.1,i*.14))}};

// --- state ---
let scene=null,found=new Set(),hearts=3,hints=3,score=0,combo=0,lastFind=0,
    t0=0,elapsed=0,timer=null,paused=false,over=false,marks=[],hintMark=null;
const cvs=[$('cv0'),$('cv1')];

function fmt(s){return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`}
function drawPanel(i){
 const c=cvs[i].getContext('2d');c.clearRect(0,0,W,H);scene.draw(c,i);
 for(const m of marks){
  if(m.kind==='found'){c.strokeStyle='#57cc99';c.lineWidth=4;c.beginPath();c.arc(m.x,m.y,m.r*.72,0,7);c.stroke();
   c.strokeStyle='rgba(87,204,153,.45)';c.lineWidth=9;c.beginPath();c.arc(m.x,m.y,m.r*.72,0,7);c.stroke();
   c.fillStyle='#57cc99';c.beginPath();c.arc(m.x+m.r*.5,m.y-m.r*.5,11,0,7);c.fill();
   c.strokeStyle='#0c2b1c';c.lineWidth=3;c.beginPath();c.moveTo(m.x+m.r*.5-5,m.y-m.r*.5);c.lineTo(m.x+m.r*.5-1,m.y-m.r*.5+5);c.lineTo(m.x+m.r*.5+6,m.y-m.r*.5-5);c.stroke()}
  else if(m.panel===i&&Date.now()-m.at<650){c.strokeStyle='#ff5d5d';c.lineWidth=5;c.lineCap='round';
   c.beginPath();c.moveTo(m.x-12,m.y-12);c.lineTo(m.x+12,m.y+12);c.moveTo(m.x+12,m.y-12);c.lineTo(m.x-12,m.y+12);c.stroke()}
 }
 if(hintMark&&Date.now()-hintMark.at<2600){const p=(Date.now()-hintMark.at)/2600;
  c.strokeStyle=`rgba(255,209,102,${1-p})`;c.lineWidth=4;c.beginPath();c.arc(hintMark.x,hintMark.y,16+p*46,0,7);c.stroke();
  c.strokeStyle='#ffd166';c.setLineDash([6,6]);c.beginPath();c.arc(hintMark.x,hintMark.y,34,0,7);c.stroke();c.setLineDash([])}
 if(paused&&!over){c.fillStyle='rgba(18,14,38,.78)';c.fillRect(0,0,W,H);c.fillStyle='#ffe9c9';
  c.font='bold 34px Georgia';c.textAlign='center';c.fillText('Paused',W/2,H/2)}
}
const drawAll=()=>{drawPanel(0);drawPanel(1)};
function hud(){
 $('sceneName').textContent=scene?scene.name:'';$('score').textContent=score;$('hints').textContent=hints;
 $('hearts').textContent='❤️'.repeat(hearts)+'🖤'.repeat(3-hearts);
 $('dots').innerHTML=scene.diffs.map((_,i)=>`<span class="dot${found.has(i)?' on':''}"></span>`).join('');
 $('combo').textContent=combo>1?`🔥 combo ×${combo}`:'';
 $('hintBtn').disabled=!hints||over;
}
function msg(t){$('msg').textContent=t}

function startScene(idx){
 scene=SCENES[idx];found=new Set();hearts=3;hints=3;score=0;combo=0;marks=[];hintMark=null;
 paused=false;over=false;elapsed=0;t0=Date.now();lastFind=Date.now();
 $('menu').hidden=true;$('play').hidden=false;$('hud').hidden=false;$('overlay').hidden=true;
 msg(`Find 7 differences in ${scene.name} — tap either picture.`);
 clearInterval(timer);timer=setInterval(()=>{if(!paused&&!over){elapsed=(Date.now()-t0)/1000;$('time').textContent=fmt(elapsed)}},250);
 $('time').textContent='0:00';hud();drawAll();
}
function toMenu(){clearInterval(timer);scene=null;$('play').hidden=true;$('hud').hidden=true;$('overlay').hidden=true;$('menu').hidden=false;renderMenu()}

function endScene(won){
 over=true;clearInterval(timer);
 const secs=Math.round(elapsed);
 let stars=0;
 if(won){stars=hearts===3&&secs<=150?3:(hearts>=2?2:1);
  score+=Math.max(0,300-secs)+hearts*50+hints*25;
  if(stars>(save.stars[scene.id]||0))save.stars[scene.id]=stars;
  if(!save.best[scene.id]||secs<save.best[scene.id])save.best[scene.id]=secs;persist();sfx.win()}
 else sfx.lose();
 hud();
 const idx=SCENES.indexOf(scene),next=SCENES[idx+1];
 $('sheet').innerHTML=won?`
  <div style="font-size:44px">🏮</div><h2>${scene.name} complete!</h2>
  <div class="bigStars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3-stars)}</span></div>
  <p>All 7 differences found in <b>${fmt(secs)}</b> · score <b>${score}</b><br>
  ${stars===3?'Flawless lantern-keeping.':stars===2?'Sharp eyes — one heart or a faster run earns 3 stars.':'Solved! Replay for a cleaner run.'}</p>
  <div class="btns">${next?`<button class="btn" id="nextBtn">Next: ${next.name} →</button>`:''}
  <button class="btn ghost" id="againBtn">↻ Replay</button><button class="btn ghost" id="homeBtn">☰ Scenes</button></div>`
 :`<div style="font-size:44px">🌫️</div><h2>Out of hearts</h2>
  <p>You found <b>${found.size} of 7</b> in ${scene.name}. The lanterns dim… this time.<br>
  Remaining secrets: ${scene.diffs.map((d,i)=>found.has(i)?null:d[3]).filter(Boolean).join(' · ')}</p>
  <div class="btns"><button class="btn" id="againBtn">↻ Try again</button><button class="btn ghost" id="homeBtn">☰ Scenes</button></div>`;
 $('overlay').hidden=false;
 const nb=$('nextBtn');if(nb)nb.onclick=()=>startScene(idx+1);
 $('againBtn').onclick=()=>startScene(idx);$('homeBtn').onclick=toMenu;
}

function tap(panel,ev){
 if(!scene||paused||over)return;
 const r=cvs[panel].getBoundingClientRect();
 const x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;
 if(scene.diffs.some((d,i)=>found.has(i)&&Math.hypot(x-d[0],y-d[1])<=Math.max(d[2],30))){msg('Already found that one ✔');return}
 let best=-1,bd=1e9;
 scene.diffs.forEach((d,i)=>{if(found.has(i))return;const dist=Math.hypot(x-d[0],y-d[1]);
  if(dist<=Math.max(d[2],30)&&dist<bd){bd=dist;best=i}});
 if(best>=0){
  found.add(best);const d=scene.diffs[best];marks.push({kind:'found',x:d[0],y:d[1],r:d[2]});
  const now=Date.now();combo=now-lastFind<9000?combo+1:1;lastFind=now;
  const pts=100+(combo-1)*25;score+=pts;sfx.find();
  msg(`✔ ${d[3]} (+${pts}) — ${found.size}/7`);
  if(found.size===scene.diffs.length){hud();drawAll();setTimeout(()=>endScene(true),650);return}
 }else{
  hearts--;combo=0;marks.push({kind:'wrong',x,y,panel,at:Date.now()});sfx.bad();
  cvs[panel].classList.remove('shake');void cvs[panel].offsetWidth;cvs[panel].classList.add('shake');
  msg(hearts>0?`✘ Nothing differs there — ${hearts} ${hearts===1?'heart':'hearts'} left.`:'✘ Last heart gone…');
  setTimeout(drawAll,700);
  if(hearts<=0){hud();drawAll();setTimeout(()=>endScene(false),700);return}
 }
 hud();drawAll();
}
cvs.forEach((cv,i)=>cv.addEventListener('pointerdown',e=>tap(i,e)));

function useHint(){
 if(!scene||paused||over||!hints)return;
 const left=scene.diffs.map((d,i)=>i).filter(i=>!found.has(i));if(!left.length)return;
 const i=left[Math.floor(Math.random()*left.length)],d=scene.diffs[i];
 hints--;score=Math.max(0,score-30);hintMark={x:d[0],y:d[1],at:Date.now()};sfx.hint();
 msg('💡 A lantern pulses near a secret… (−30)');
 const anim=setInterval(()=>{drawAll();if(Date.now()-hintMark.at>2600){clearInterval(anim);hintMark=null;drawAll()}},90);
 hud();drawAll();
}
$('hintBtn').onclick=useHint;
$('restartBtn').onclick=()=>scene&&startScene(SCENES.indexOf(scene));
$('menuBtn').onclick=toMenu;
$('pauseBtn').onclick=togglePause;
function togglePause(){if(!scene||over)return;paused=!paused;if(paused)elapsed=(Date.now()-t0)/1000;else t0=Date.now()-elapsed*1000;
 $('pauseBtn').textContent=paused?'▶':'❚❚';drawAll()}
$('soundBtn').onclick=()=>{muted=!muted;$('soundBtn').textContent=muted?'♪̸':'♪'};
document.addEventListener('keydown',e=>{
 if(e.key>='1'&&e.key<='6'&&!scene)startScene(+e.key-1);
 else if(e.key==='h'||e.key==='H')useHint();
 else if(e.key==='p'||e.key==='P')togglePause();
 else if(e.key==='m'||e.key==='M')$('soundBtn').click();
 else if(e.key==='Escape'&&scene)toMenu();
});

// --- menu ---
function renderMenu(){
 const total=Object.values(save.stars).reduce((a,b)=>a+b,0);
 $('heroStats').textContent=total?`⭐ ${total} / ${SCENES.length*3} stars collected`:'Six hand-drawn scenes · 42 differences in all';
 $('cards').innerHTML='';
 SCENES.forEach((s,i)=>{
  const b=document.createElement('button');b.className='card';
  const st=save.stars[s.id]||0,best=save.best[s.id];
  b.innerHTML=`<canvas width="560" height="420"></canvas><div class="row"><div><h3>${i+1}. ${s.name}</h3>
   <small>${s.sub}${best?` · best ${fmt(best)}`:''}</small></div>
   <div class="stars">${'★'.repeat(st)}<span class="off">${'★'.repeat(3-st)}</span></div></div>`;
  b.onclick=()=>startScene(i);$('cards').appendChild(b);
  s.draw(b.querySelector('canvas').getContext('2d'),0);
 });
}
renderMenu();

// --- screenshot / demo states (?shot=menu|play|market|win) ---
const shot=params.get('shot');
if(shot==='play'||shot==='market'||shot==='win'){
 startScene(shot==='market'?1:0);
 const n=shot==='win'?7:3;
 for(let i=0;i<n;i++){found.add(i);const d=scene.diffs[i];marks.push({kind:'found',x:d[0],y:d[1],r:d[2]})}
 score=n*125;elapsed=shot==='win'?96:54;$('time').textContent=fmt(elapsed);
 msg(shot==='win'?'All 7 differences found!':`✔ ${scene.diffs[n-1][3]} — ${n}/7`);
 hud();drawAll();clearInterval(timer);
 if(shot==='win')setTimeout(()=>endScene(true),60);
}
window.__twin={SCENES,startScene,get state(){return{found:[...found],hearts,score,over}}};
