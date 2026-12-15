// Twin Lanterns tests: scene/difference integrity + a pixel-level proof
// that every listed difference really changes the drawing.
// Run: node test.mjs   (pixel proof needs the headless shell; skipped if absent)
import {SCENES,W,H} from './game/src/scenes.js';
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
let checks=0;const ok=(c,m)=>{checks++;if(!c){console.error('FAIL',m);process.exit(1)}};
ok(SCENES.length===6,'six scenes');
const ids=new Set();
for(const s of SCENES){
 ok(!ids.has(s.id),'unique id '+s.id);ids.add(s.id);
 ok(s.diffs.length===7,s.id+' has 7 diffs');
 ok(typeof s.draw==='function',s.id+' draw fn');
 s.diffs.forEach((d,i)=>{
  const[x,y,r,label]=d;
  ok(x>0&&x<W&&y>0&&y<H,`${s.id} diff ${i} in bounds`);
  ok(r>=28&&r<=56,`${s.id} diff ${i} radius sane`);
  ok(label&&label.length>8,`${s.id} diff ${i} labelled`);
  s.diffs.forEach((e,j)=>{if(j>i)ok(Math.hypot(x-e[0],y-e[1])>36,`${s.id} diffs ${i}/${j} not overlapping`)});
 });
}
// Bot: a perfect player clicking each diff centre finds all 7 in every scene.
for(const s of SCENES){const found=new Set();
 for(const d of s.diffs){let best=-1,bd=1e9;s.diffs.forEach((e,i)=>{const dist=Math.hypot(d[0]-e[0],d[1]-e[1]);
  if(dist<=Math.max(e[2],30)&&dist<bd){bd=dist;best=i}});found.add(best)}
 ok(found.size===7,s.id+' bot solves scene')}
// Pixel proof via headless Chromium: render variant 0 and 1, diff the
// pixels inside each difference circle; each must change materially,
// and pixels far from every diff must be (nearly) identical.
const shell=fs.readdirSync(process.env.HOME+'/.cache/ms-playwright').find(d=>d.startsWith('chromium_headless_shell'));
if(shell){
 const bin=`${process.env.HOME}/.cache/ms-playwright/${shell}/chrome-headless-shell-linux64/chrome-headless-shell`;
 const html=`<!doctype"><canvas id=a width=560 height=420></canvas><canvas id=b width=560 height=420></canvas>
 <script type=module>import{SCENES}from'./game/src/scenes.js';const out=[];
 for(const s of SCENES){const A=document.getElementById('a'),B=document.getElementById('b');
  s.draw(A.getContext('2d'),0);s.draw(B.getContext('2d'),1);
  const pa=A.getContext('2d').getImageData(0,0,560,420).data,pb=B.getContext('2d').getImageData(0,0,560,420).data;
  const per=s.diffs.map(d=>{let n=0;for(let y=0;y<420;y++)for(let x=0;x<560;x++){
    if(Math.hypot(x-d[0],y-d[1])>d[2])continue;const k=(y*560+x)*4;
    if(Math.abs(pa[k]-pb[k])+Math.abs(pa[k+1]-pb[k+1])+Math.abs(pa[k+2]-pb[k+2])>60)n++}return n});
  let stray=0;for(let y=0;y<420;y++)for(let x=0;x<560;x++){
   if(s.diffs.some(d=>Math.hypot(x-d[0],y-d[1])<=d[2]+14))continue;const k=(y*560+x)*4;
   if(Math.abs(pa[k]-pb[k])+Math.abs(pa[k+1]-pb[k+1])+Math.abs(pa[k+2]-pb[k+2])>60)stray++}
  out.push({id:s.id,per,stray})}
 document.title='RESULT'+JSON.stringify(out);</script>`;
 fs.writeFileSync(new URL('./.pixeltest.html',import.meta.url),html);
 const dom=execFileSync(bin,['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--virtual-time-budget=5000','--dump-dom',
  'file://'+new URL('./.pixeltest.html',import.meta.url).pathname],{encoding:'utf8',timeout:60000});
 const m=dom.match(/RESULT(\[.*?\])</s);ok(!!m,'pixel test ran');
 for(const r of JSON.parse(m[1])){
  r.per.forEach((n,i)=>ok(n>120,`${r.id} diff ${i} changes pixels (${n})`));
  ok(r.stray<2500,`${r.id} no unlisted changes (stray ${r.stray})`);
  console.log(r.id,'changed px per diff:',r.per.join(','),'| stray:',r.stray);
 }
 fs.unlinkSync(new URL('./.pixeltest.html',import.meta.url));
}else console.log('headless shell absent; pixel proof skipped');
console.log(`All ${checks} checks passed.`);
