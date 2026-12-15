// Twin Lanterns scenes. Every scene is drawn twice from the same code;
// variant 1 flips exactly the seven listed differences. Coordinates are
// in a 560x420 logical space shared by both panels.
export const W=560,H=420;
const TAU=Math.PI*2;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function ell(c,x,y,rx,ry,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))c.lineTo(p[0],p[1]);c.closePath();c.fill()}
function line(c,x1,y1,x2,y2,col,w=3){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function grad(c,stops,y0=0,y1=H){const g=c.createLinearGradient(0,y0,0,y1);for(const[s,col]of stops)g.addColorStop(s,col);c.fillStyle=g;c.fillRect(0,y0,W,y1-y0)}
function cloud(c,x,y,s,col='rgba(255,255,255,.92)'){ell(c,x,y,42*s,17*s,col);ell(c,x-28*s,y+5*s,28*s,13*s,col);ell(c,x+30*s,y+5*s,30*s,14*s,col);ell(c,x+2*s,y-11*s,27*s,16*s,col)}
function star(c,x,y,r,col='#ffe9a3'){c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill()}
function tree(c,x,y,s,leaf='#2e7d5b',trunk='#6b4632'){c.fillStyle=trunk;c.fillRect(x-5*s,y-42*s,10*s,44*s);circ(c,x,y-72*s,34*s,leaf);circ(c,x-28*s,y-50*s,24*s,leaf);circ(c,x+28*s,y-50*s,25*s,leaf)}
function pine(c,x,y,s,col='#1f5c46'){c.fillStyle='#5d4030';c.fillRect(x-4*s,y-18*s,8*s,20*s);for(let i=0;i<3;i++)poly(c,[[x,y-(92-i*24)*s],[x-(34-i*7)*s,y-(34-i*22)*s],[x+(34-i*7)*s,y-(34-i*22)*s]],col)}
function gull(c,x,y,s=1,col='#33566b'){c.strokeStyle=col;c.lineWidth=2.6*s;c.lineCap='round';c.beginPath();c.arc(x-9*s,y,9*s,Math.PI*1.15,Math.PI*1.85);c.stroke();c.beginPath();c.arc(x+9*s,y,9*s,Math.PI*1.15,Math.PI*1.85);c.stroke()}
function flower(c,x,y,col,s=1){line(c,x,y,x,y+22*s,'#3c7a4a',3*s);for(let i=0;i<6;i++){const a=i*TAU/6;ell(c,x+Math.cos(a)*8*s,y+Math.sin(a)*8*s,7*s,5*s,col,a)}circ(c,x,y,5*s,'#ffd166')}
function cat(c,x,y,s,col='#3b3550',tailUp=true){ell(c,x,y,26*s,16*s,col);circ(c,x+24*s,y-13*s,14*s,col);poly(c,[[x+14*s,y-24*s],[x+18*s,y-36*s],[x+24*s,y-25*s]],col);poly(c,[[x+27*s,y-25*s],[x+34*s,y-35*s],[x+36*s,y-22*s]],col);c.strokeStyle=col;c.lineWidth=6*s;c.lineCap='round';c.beginPath();c.moveTo(x-24*s,y-2*s);c.quadraticCurveTo(x-42*s,y-(tailUp?30:2)*s,x-34*s,y-(tailUp?44:-12)*s);c.stroke();circ(c,x+29*s,y-14*s,2.2*s,'#ffd166')}
function lantern(c,x,y,col,s=1){line(c,x,y-26*s,x,y-12*s,'#2b2440',2);ell(c,x,y,16*s,19*s,col);c.strokeStyle='rgba(90,40,20,.35)';c.lineWidth=1.4;for(const dx of[-9,0,9]){c.beginPath();c.ellipse(x,y,Math.abs(dx)*s+2,18*s,0,0,TAU);c.stroke()}c.fillStyle='#8a5a2b';c.fillRect(x-7*s,y-22*s,14*s,5*s);c.fillRect(x-7*s,y+17*s,14*s,5*s);line(c,x,y+22*s,x,y+34*s,'#d64545',2.5)}
function book(c,x,y,w,h,col){c.fillStyle=col;rr(c,x,y,w,h,3);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x+4,y+8,w-8,3);c.fillRect(x+4,y+h-13,w-8,3)}
function fish(c,x,y,s,col,dir=1){ell(c,x,y,26*s,13*s,col);poly(c,[[x-dir*22*s,y],[x-dir*40*s,y-13*s],[x-dir*40*s,y+13*s]],col);circ(c,x+dir*14*s,y-3*s,3*s,'#123');c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.arc(x+dir*4*s,y,10*s,-1,1);c.stroke()}

// ---------- 1 Harbor Dawn ----------
function harbor(c,v){
 grad(c,[[0,'#8fd0e8'],[.55,'#f7d9a8'],[1,'#f2a97e']],0,270);
 circ(c,92,74,34,'#ffdf7e');circ(c,92,74,46,'rgba(255,223,126,.25)');
 cloud(c,210,62,1);cloud(c,430,48,.8);if(!v)cloud(c,330,105,.65);
 gull(c,180,120);gull(c,250,95,.8);if(v)gull(c,390,128,.9);
 // distant hills + town
 poly(c,[[0,270],[90,205],[190,270]],'#7aa7a0');poly(c,[[360,270],[470,200],[560,270]],'#6d9a94');
 for(const[x,y,col]of[[28,238,'#e8e3d5'],[62,228,'#d9e6ec'],[486,232,'#e8e3d5'],[518,222,'#f2d5c4']]){c.fillStyle=col;c.fillRect(x,y,26,34);poly(c,[[x-3,y],[x+13,y-14],[x+29,y]],'#b5563c')}
 // lighthouse
 c.fillStyle='#e9e2d0';poly(c,[[452,272],[462,150],[492,150],[502,272]],'#efe8d8');
 poly(c,[[459,196],[495,196],[497,224],[457,224]],v?'#2a9d8f':'#d64545');
 poly(c,[[462,158],[492,158],[493,176],[461,176]],'#d64545');
 c.fillStyle='#33566b';c.fillRect(458,132,38,20);circ(c,477,142,8,'#ffe9a3');poly(c,[[452,132],[477,112],[502,132]],'#33566b');
 c.fillStyle=v?'#33566b':'#ffd166';rr(c,468,238,18,24,8);c.fill();
 // sea
 grad(c,[[0,'#3d8fa8'],[1,'#1f5f7a']],270,420);
 c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2.5;
 for(let i=0;i<26;i++){const x=(i*83)%540+10,y=288+(i*37)%112;c.beginPath();c.arc(x,y,14,Math.PI*1.1,Math.PI*1.7);c.stroke()}
 // boat
 line(c,235,318,235,218,'#6b4632',5);
 poly(c,[[240,224],[240,310],[292,310]],v?'#f4a261':'#ffffff');
 poly(c,[[230,238],[230,310],[196,310]],'#f7e8c9');
 if(!v)poly(c,[[235,218],[262,226],[235,236]],'#d64545');
 poly(c,[[178,318],[306,318],[284,348],[200,348]],'#8a4b32');c.fillStyle='#a85f3f';c.fillRect(178,314,128,8);
 circ(c,222,332,7,'#ffe9a3');circ(c,252,332,7,'#ffe9a3');
 // buoy + rocks + crab
 poly(c,[[70,392],[120,362],[170,392],[170,420],[70,420]],'#5b6b73');
 ell(c,392,368,20,12,v?'#ffd166':'#d64545');c.fillStyle='#fff';c.fillRect(374,362,36,7);circ(c,392,350,6,'#d64545');line(c,392,368,392,356,'#33566b',3);
 circ(c,112,378,11,'#e76f51');circ(c,98,368,7,'#e76f51');circ(c,126,368,7,'#e76f51');circ(c,108,374,2,'#123');circ(c,116,374,2,'#123');
 flower(c,520,352,'#ef6f9c',.9);flower(c,38,330,'#ffffff',.8);
}

// ---------- 2 Night Market ----------
function market(c,v){
 grad(c,[[0,'#1d2447'],[.7,'#3a3566'],[1,'#57406b']],0,420);
 for(let i=0;i<40;i++)star(c,(i*97)%550+5,(i*53)%150+8,3,'rgba(255,233,163,.8)');
 circ(c,492,58,26,'#f7ead0');circ(c,v?504:482,50,22,'#232a52');
 // rooftops
 poly(c,[[0,150],[120,96],[250,150]],'#2b2440');poly(c,[[300,150],[430,92],[560,150]],'#2b2440');
 c.fillStyle='#3d3358';c.fillRect(0,148,560,272);
 // string lights
 c.strokeStyle='rgba(255,220,150,.5)';c.lineWidth=2;
 c.beginPath();c.moveTo(0,120);c.quadraticCurveTo(280,180,560,115);c.stroke();
 for(let i=0;i<13;i++){const t=i/12,x=t*560,y=120+Math.sin(t*Math.PI)*38-t*5;circ(c,x,y+8,9,(v&&i===3)?'rgba(87,204,153,.35)':'rgba(255,209,102,.25)');circ(c,x,y+8,5.5,(v&&i===3)?'#57cc99':'#ffd166')}
 // stalls
 for(const[x,aw]of[[36,'#d64545'],[212,'#2a9d8f'],[388,'#e9a13b']]){
  c.fillStyle='#6b4632';c.fillRect(x,252,136,112);c.fillStyle='#8a5a3b';c.fillRect(x-6,246,148,12);
  for(let i=0;i<6;i++)poly(c,[[x-8+i*25,246],[x+4+i*25,206],[x+17+i*25,246]],i%2?aw:'#f7ead0');
  line(c,x+8,258,x+8,364,'#4a2f22',5);line(c,x+128,258,x+128,364,'#4a2f22',5);
 }
 // goods: jars, fruit, fabrics
 for(let i=0;i<5;i++){c.fillStyle=['#e76f51','#ffd166','#57cc99','#6fb7d6','#ef6f9c'][i];rr(c,52+i*24,292,18,30,5);c.fill()}
 for(let i=0;i<6;i++)circ(c,238+(i%3)*26,306-Math.floor(i/3)*20,12,i%2?'#f4a261':'#e63946');
 c.fillStyle='#8a5a3b';c.fillRect(228,318,84,26);
 for(let i=0;i<4;i++){c.fillStyle=['#7b5ea7','#2a9d8f','#ef6f9c','#4361ee'][i];c.fillRect(404+i*28,282,22,58)}
 if(!v)lantern(c,104,196,'#e63946');lantern(c,280,190,'#f4a261');lantern(c,456,196,v?'#57cc99':'#e63946');
 // sign
 c.fillStyle='#f7ead0';rr(c,238,158,84,34,6);c.fill();c.fillStyle='#8a3b2e';c.font='bold 20px Georgia';c.textAlign='center';c.fillText(v?'TEA':'NOODLE',280,182);
 // ground + cat + crates
 c.fillStyle='#2b2440';c.fillRect(0,364,560,56);
 for(let i=0;i<9;i++)ell(c,34+i*62,392,26,7,'rgba(255,220,150,.14)');
 cat(c,150,388,.9,'#191426',!!v);if(v){poly(c,[[168,368],[184,360],[184,376]],'#e63946');poly(c,[[168,368],[154,360],[154,376]],'#e63946');circ(c,168,368,5,'#ffd166')}
 c.fillStyle='#8a5a3b';c.fillRect(470,336,58,34);for(let i=0;i<4;i++)circ(c,484+(i%2)*26,332-Math.floor(i/2)*16,11,v?'#57cc99':'#e63946');
 lantern(c,52,330,'#ffd166',.75);
}

// ---------- 3 Alpine Cabin ----------
function alpine(c,v){
 grad(c,[[0,'#a8d8ea'],[.6,'#dff2f7'],[1,'#ffffff']],0,420);
 circ(c,70,62,28,'#fff3b0');if(v){circ(c,70,62,17,'#ffd166');for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,70+Math.cos(a)*22,62+Math.sin(a)*22,70+Math.cos(a)*32,62+Math.sin(a)*32,'#f4a261',4)}}cloud(c,430,60,.9);cloud(c,250,44,.65);
 poly(c,[[0,260],[150,110],[300,260]],'#7fa8c9');poly(c,[[108,158],[150,110],[194,158],[168,146],[150,162],[132,146]],'#ffffff');
 poly(c,[[240,260],[400,90],[560,260]],'#6d97bd');poly(c,[[352,142],[400,90],[450,142],[422,128],[400,148],[378,128]],'#ffffff');
 c.fillStyle='#f4fbff';c.fillRect(0,258,560,162);
 pine(c,52,320,1.1);pine(c,508,326,1.2);pine(c,462,300,.8);pine(c,96,296,.75);
 // cabin
 c.fillStyle='#8a5a3b';c.fillRect(190,238,180,104);
 c.strokeStyle='rgba(70,40,20,.4)';for(let y=256;y<340;y+=16)line(c,190,y,370,y,'rgba(70,40,20,.35)',2);
 poly(c,[[172,244],[280,176],[388,244]],'#6b4632');poly(c,[[172,244],[280,176],[388,244],[370,244],[280,192],[190,244]],'#ffffff');
 c.fillStyle='#7a4a34';c.fillRect(330,186,24,44);
 if(!v){ell(c,342,168,13,10,'rgba(255,255,255,.85)');ell(c,354,146,17,13,'rgba(255,255,255,.75)');ell(c,370,120,21,16,'rgba(255,255,255,.6)')}
 c.fillStyle=v?'#33566b':'#ffd166';rr(c,214,268,42,42,4);c.fill();line(c,235,268,235,310,'#6b4632',4);line(c,214,289,256,289,'#6b4632',4);
 c.fillStyle='#5d3a28';rr(c,298,272,44,70,16);c.fill();circ(c,332,308,4,'#ffd166');
 star(c,320,252,10,'#ffd166');
 // snowman
 circ(c,120,352,34,'#ffffff');circ(c,120,302,24,'#ffffff');circ(c,112,296,3,'#223');circ(c,128,296,3,'#223');
 poly(c,[[120,302],[142,308],[120,312]],'#f4842c');
 if(v){c.fillStyle='#22304a';c.fillRect(98,262,44,8);c.fillRect(106,238,28,26)}else{c.fillStyle='#d64545';c.fillRect(98,262,44,8);c.fillRect(106,238,28,26)}
 c.fillStyle=v?'#2a9d8f':'#d64545';rr(c,98,322,44,12,6);c.fill();
 line(c,92,340,64,316,'#6b4632',4);line(c,148,340,176,320,'#6b4632',4);
 circ(c,120,344,3.5,'#223');circ(c,120,360,3.5,'#223');
 // sled + footprints + icicle star
 c.strokeStyle='#b5563c';c.lineWidth=6;c.beginPath();c.moveTo(408,384);c.lineTo(486,384);c.quadraticCurveTo(506,384,502,364);c.stroke();
 line(c,420,384,420,366,'#8a4b32',5);line(c,472,384,472,366,'#8a4b32',5);c.fillStyle=v?'#2a9d8f':'#d64545';c.fillRect(410,356,74,12);
 for(let i=0;i<5;i++)ell(c,250+i*26,382+(i%2)*14,9,5,'rgba(140,180,205,.55)');
 if(!v)star(c,486,196,11);star(c,160,84,8);star(c,520,120,7);
}

// ---------- 4 Garden Tea ----------
function garden(c,v){
 grad(c,[[0,'#bfe8d8'],[.55,'#eaf7d8'],[1,'#cdeac0']],0,420);
 circ(c,500,58,30,'#ffdf7e');cloud(c,110,58,.9);cloud(c,320,42,.7);
 tree(c,66,250,1.35,'#3f9d63');tree(c,502,244,1.2,'#57ab6e');tree(c,430,210,.8,'#2e7d5b');
 c.fillStyle='#8fd18b';ell(c,280,452,380,120,'#8fd18b');
 // fence
 c.fillStyle='#f2e6cf';for(let x=8;x<560;x+=44){c.fillRect(x,238,16,58);poly(c,[[x,238],[x+8,224],[x+16,238]],'#f2e6cf')}c.fillRect(0,254,560,8);c.fillRect(0,278,560,8);
 // umbrella
 line(c,280,150,280,300,'#8a5a3b',5);
 for(let i=0;i<6;i++){const a=Math.PI+(i/6)*Math.PI;poly(c,[[280,150],[280+Math.cos(a)*118,150+Math.sin(a)*54],[280+Math.cos(a+Math.PI/6)*118,150+Math.sin(a+Math.PI/6)*54]],i%2?(v?'#57cc99':'#ef6f9c'):'#fff6e8')}
 // table
 ell(c,280,318,150,26,'#ffffff');c.fillStyle='#e8dcc4';c.fillRect(268,318,24,58);ell(c,280,380,62,10,'#d9c9a8');
 // teapot + cups + cake
 ell(c,222,292,34,26,'#6fb7d6');circ(c,222,264,9,'#6fb7d6');poly(c,[[252,284],[278,272],[254,300]],'#6fb7d6');
 c.strokeStyle='#6fb7d6';c.lineWidth=7;c.beginPath();c.arc(190,292,16,Math.PI*.6,Math.PI*1.5);c.stroke();
 star(c,222,292,9,'#ffffff');
 for(const x of[308,352]){c.fillStyle='#ffffff';rr(c,x,292,34,22,6);c.fill();ell(c,x+17,294,15,5,'#b5714a')}
 if(v){circ(c,325,284,9,'#e63946');line(c,325,276,333,264,'#3c7a4a',3)}
 c.fillStyle='#f7c8d8';rr(c,150,296,52,24,5);c.fill();c.fillStyle='#fff';rr(c,150,290,52,12,5);c.fill();
 if(!v)circ(c,176,284,8,'#e63946');line(c,176,284,182,272,'#3c7a4a',2.5);
 // butterfly / bee / flowers / cat
 const bx=118,by=150;ell(c,bx-13,by,15,9,v?'#7b5ea7':'#f4a261',-.5);ell(c,bx+13,by,15,9,v?'#7b5ea7':'#f4a261',.5);ell(c,bx,by+4,4,13,'#3b3550');
 if(!v){ell(c,452,150,13,10,'#ffd166');line(c,448,142,448,158,'#3b3550',4);line(c,456,142,456,158,'#3b3550',4);ell(c,452,136,11,6,'rgba(255,255,255,.8)')}
 const cols=['#ef6f9c','#ffd166','#ffffff','#b388eb','#f4842c'];
 for(let i=0;i<12;i++)flower(c,34+i*46,382+(i%3)*10,cols[i%5],.95);
 flower(c,470,330,v?'#4361ee':'#ef6f9c',1.15);
 cat(c,452,388,.85,v?'#8a8a9a':'#f2a65a');
}

// ---------- 5 Library Cat ----------
function library(c,v){
 grad(c,[[0,'#5b4636'],[1,'#3e2f26']],0,420);
 c.fillStyle='#6d5340';c.fillRect(0,340,560,80);c.strokeStyle='rgba(0,0,0,.25)';for(let x=0;x<560;x+=56)line(c,x,340,x-30,420,'rgba(0,0,0,.22)',2);
 // shelves
 for(const sx of[28,356]){
  c.fillStyle='#4a3428';c.fillRect(sx,54,176,286);
  for(let s=0;s<3;s++){const y=76+s*88;c.fillStyle='#5d4232';c.fillRect(sx+8,y+62,160,10);
   let x=sx+14;const cols=['#b5563c','#2a7f7f','#e0a458','#5b6abf','#7fae5a','#9b5de5','#d64545'];
   for(let i=0;i<7;i++){const w=16+(i*7+s*3)%10,h=48+(i*11)%14;book(c,x,y+62-h,w,h,(v&&sx===28&&s===0&&i===3)?'#57cc99':cols[(i+s)%7]);x+=w+3}}
 }
 // window + moon + picture
 c.fillStyle='#24304f';rr(c,232,58,96,132,42);c.fill();c.strokeStyle='#8a6a4a';c.lineWidth=7;rr(c,232,58,96,132,42);c.stroke();
 circ(c,298,96,17,'#f7ead0');for(let i=0;i<8;i++)star(c,248+(i*37)%66,76+(i*29)%92,3.5);
 line(c,280,58,280,190,'#8a6a4a',5);
 c.fillStyle='#e8dcc4';c.fillRect(238,214,84,62);c.fillStyle=v?'#57ab6e':'#6fb7d6';c.fillRect(246,222,68,46);
 circ(c,296,236,9,'#ffdf7e');poly(c,[[246,268],[276,240],[300,268]],'#3f7a52');poly(c,[[282,268],[304,248],[314,268]],'#2e5c46');
 // clock
 circ(c,280,34,0,'#000');circ(c,116,34,24,v?'#ffd9a0':'#f2e6cf');c.strokeStyle='#6b4632';c.lineWidth=4;c.beginPath();c.arc(116,34,24,0,TAU);c.stroke();
 line(c,116,34,116,20,'#3b3550',3.5);line(c,116,34,v?104:130,v?40:34,'#3b3550',3.5);
 // desk, lamp, globe, plant
 c.fillStyle='#5d4232';c.fillRect(196,316,190,14);c.fillRect(210,330,12,52);c.fillRect(360,330,12,52);
 line(c,228,316,244,268,'#2b2440',5);poly(c,[[222,272],[262,272],[252,244],[232,244]],v?'#3b3550':'#ffd166');
 if(!v)circ(c,242,282,26,'rgba(255,209,102,.28)');
 circ(c,330,288,27,'#6fb7d6');ell(c,318,278,13,8,'#57ab6e',.4);ell(c,342,298,12,7,'#57ab6e',-.4);c.strokeStyle='#8a6a4a';c.lineWidth=4;c.beginPath();c.arc(330,288,30,Math.PI*.2,Math.PI*.9);c.stroke();line(c,330,318,330,330,'#8a6a4a',5);
 book(c,268,300,44,12,'#b5563c');book(c,272,288,38,12,'#2a7f7f');
 c.fillStyle='#b5563c';poly(c,[[452,382],[486,382],[480,348],[458,348]],'#b5563c');
 for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.42;line(c,469,350,469+Math.cos(a)*42,350+Math.sin(a)*42,'#3f9d63',5);ell(c,469+Math.cos(a)*46,350+Math.sin(a)*46,13,7,'#57ab6e',a)}
 if(v)ell(c,469,300,13,7,'#57ab6e',-.4);
 // rug + cat + mouse toy
 ell(c,280,392,150,24,'#8a3b4a');ell(c,280,392,112,16,'#a84a5c');
 cat(c,150,386,1,'#2e2a3a');if(v){c.strokeStyle='#d64545';c.lineWidth=5;c.beginPath();c.arc(174,374,11,.3,2.4);c.stroke();circ(c,174,386,5,'#ffd166')}
 circ(c,392,392,9,v?'#ffd166':'#b8b8c8');poly(c,[[400,392],[414,386],[414,398]],v?'#ffd166':'#b8b8c8');c.strokeStyle='#8a8a9a';c.lineWidth=2;c.beginPath();c.moveTo(384,392);c.quadraticCurveTo(368,384,362,394);c.stroke();
}

// ---------- 6 Coral Reef ----------
function reef(c,v){
 grad(c,[[0,'#7fd4e8'],[.6,'#2a9db8'],[1,'#16697f']],0,420);
 for(let i=0;i<5;i++)poly(c,[[60+i*105,0],[110+i*105,0],[60+i*105,300]],'rgba(255,255,255,.10)');
 c.fillStyle='#f2dfae';ell(c,280,452,380,105,'#f2dfae');
 // rocks / coral / seaweed
 ell(c,70,382,78,42,'#5b7a8a');ell(c,500,386,84,44,'#5b7a8a');
 for(const[x,col]of[[96,'#ef6f9c'],[452,'#f4842c'],[150,'#b388eb']]){
  c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';
  for(const[dx,dy]of[[-24,-38],[0,-54],[24,-40],[-10,-70],[14,-72]]){c.beginPath();c.moveTo(x,392);c.quadraticCurveTo(x+dx*.4,392+dy*.6,x+dx,392+dy);c.stroke();circ(c,x+dx,392+dy,6,col)}}
 for(const x of[196,368,528]){c.strokeStyle='#2e9d6b';c.lineWidth=7;c.beginPath();c.moveTo(x,404);c.bezierCurveTo(x-16,360,x+18,330,x-4,292);c.stroke()}
 if(!v){c.strokeStyle='#2e9d6b';c.lineWidth=7;c.beginPath();c.moveTo(34,404);c.bezierCurveTo(18,364,50,334,32,300);c.stroke()}
 // turtle
 ell(c,392,150,52,34,'#57ab6e');ell(c,392,146,38,24,'#3f8a52');
 for(const[dx,dy]of[[-18,-8],[8,-12],[20,6],[-6,10]])ell(c,392+dx,146+dy,11,8,'#2e6b42');
 circ(c,452,142,15,'#7fc98a');circ(c,457,138,3,'#123');
 ell(c,356,182,20,9,'#7fc98a',.6);ell(c,428,182,20,9,'#7fc98a',-.6);
 if(v)star(c,392,146,10,'#ffd166');
 // fish school
 fish(c,120,110,1,'#f4a261');fish(c,186,76,.8,'#ffd166');fish(c,96,176,.85,'#ef6f9c');
 fish(c,262,128,.9,v?'#7b5ea7':'#ffd166');fish(c,300,210,.75,'#57cc99',-1);
 if(!v)fish(c,486,238,.8,'#f4842c',-1);
 // octopus
 circ(c,238,330,30,'#9b5de5');ell(c,238,348,32,18,'#9b5de5');
 c.strokeStyle='#9b5de5';c.lineWidth=9;c.lineCap='round';
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(216+i*15,358);c.quadraticCurveTo(208+i*18,384,224+i*14,392);c.stroke()}
 circ(c,228,326,4,'#fff');circ(c,248,326,4,'#fff');circ(c,228,326,2,'#123');circ(c,248,326,2,'#123');
 ell(c,216,338,6,4,'#ef6f9c');ell(c,260,338,6,4,'#ef6f9c');
 // chest
 c.fillStyle='#8a5a3b';rr(c,300,356,84,42,5);c.fill();
 if(v){c.save();c.translate(300,356);c.rotate(-.5);c.fillStyle='#a8734a';rr(c,0,-24,84,26,12);c.fill();c.restore();
  for(let i=0;i<7;i++)circ(c,316+i*10,352-(i%2)*7,7,'#ffd166')}
 else{c.fillStyle='#a8734a';rr(c,300,334,84,26,12);c.fill()}
 c.fillStyle='#ffd166';rr(c,334,362,16,20,3);c.fill();circ(c,342,370,4,'#8a5a2b');
 // starfish, shell, bubbles
 star(c,150,392,17,v?'#57cc99':'#f4842c');circ(c,150,392,3,'#fff3');
 ell(c,486,330,20,14,'#f7c8d8');c.strokeStyle='#d98aa8';for(let i=-2;i<3;i++)line(c,486,342,486+i*8,320,'#d98aa8',2);
 for(let i=0;i<9;i++){const x=70+(i*61)%430,y=250-(i*43)%190;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.arc(x,y,5+(i%3)*3,0,TAU);c.stroke()}
 if(v){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=2.5;c.beginPath();c.arc(474,96,11,0,TAU);c.stroke()}
}

export const SCENES=[
 {id:'harbor',name:'Harbor Dawn',sub:'Lighthouse, sailboat & gulls',draw:harbor,diffs:[
  [330,105,42,'A cloud is missing'],[477,210,34,'The lighthouse stripe changed colour'],[266,268,38,'The sail changed colour'],
  [248,227,30,'The boat flag is gone'],[390,128,32,'An extra gull appeared'],[477,250,30,'The lighthouse door went dark'],[392,362,34,'The buoy changed colour']]},
 {id:'market',name:'Night Market',sub:'Lanterns, stalls & a cat',draw:market,diffs:[
  [104,196,38,'A red lantern is missing'],[280,175,44,'The sign changed'],[140,146,34,'A string light turned green'],
  [456,196,38,'A lantern changed colour'],[150,386,42,'The cat raised its tail and wore a bow'],[492,330,38,'The crate apples turned green'],[492,58,36,'The moon flipped']]},
 {id:'alpine',name:'Alpine Cabin',sub:'Snowman, pines & cocoa light',draw:alpine,diffs:[
  [356,142,44,'The chimney smoke is gone'],[235,289,38,'The cabin window went dark'],[120,252,36,'The snowman’s hat changed colour'],
  [120,328,36,'The scarf changed colour'],[486,196,32,'A star is missing'],[446,372,44,'The sled changed colour'],[70,62,36,'The sun grew rays']]},
 {id:'garden',name:'Garden Tea',sub:'Teapot, cake & butterflies',draw:garden,diffs:[
  [280,122,56,'The umbrella changed colour'],[176,284,32,'The cake cherry is gone'],[118,150,38,'The butterfly changed colour'],
  [452,150,36,'The bee flew away'],[470,330,36,'A flower changed colour'],[325,286,30,'A cherry appeared in the cup'],[452,386,42,'The cat changed colour']]},
 {id:'library',name:'Library Cat',sub:'Books, lamplight & a mouse',draw:library,diffs:[
  [92,96,40,'A book changed colour'],[116,34,34,'The clock shows a new time'],[242,262,40,'The lamp went out'],
  [280,245,44,'The painting changed'],[469,300,36,'A new leaf sprouted'],[392,392,34,'The toy mouse changed colour'],[150,386,44,'The cat got a collar and bell']]},
 {id:'reef',name:'Coral Reef',sub:'Turtle, octopus & treasure',draw:reef,diffs:[
  [34,350,40,'A strand of seaweed is gone'],[392,146,40,'A star appeared on the turtle'],[262,128,38,'A fish changed colour'],
  [486,238,38,'A fish swam away'],[342,350,46,'The treasure chest opened'],[150,392,34,'The starfish changed colour'],[474,96,32,'A big bubble appeared']]},
];
