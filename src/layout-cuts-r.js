// Blank right portrait layout. The wipe, aperture and time warp use the original scene coordinates.
function engine_br(screen,pack,kit){
const V=screen,ctx=V.getContext("2d",{alpha:false});
const first=layoutSceneR(V,kit,0),last=layoutSceneR(V,kit,1);
const g=ctx,W=1920,H=1080;let P='#E9E4DA',K='#151C27',N='#0c192b',R='#C72E2A',D='#093f51',C='#67e6f4',A='#aff7fc';
const original=[P,K,R,C,D];let leftWave,rightWave;
const {sin,cos,PI,min,max,abs,sqrt,pow}=Math,T=2*PI;
const sat=t=>min(1,max(0,t)),lin=(a,b,x)=>sat((x-a)/(b-a)),s=(a,b,x)=>{let z=lin(a,b,x);return z*z*(3-2*z)};
const pass=(a,b,x)=>{let q=lin(a,b,x);return .15*q+.85*(.5-.5*cos(PI*q))},mix=(a,b,u)=>a+u*(b-a);
function inside(path,fn){g.save();g.clip(path);fn();g.restore()}
function pivot(x,y,theta,scale,fn){g.save();g.translate(x,y);g.rotate(theta);g.scale(scale,scale);fn();g.restore()}
function fill(color,x=0,y=0,w=W,h=H){g.fillStyle=color;g.fillRect(x,y,w,h)}
function stroke(color,w){g.lineWidth=w;g.strokeStyle=color;g.stroke()}
function rule(x,y,X,Y,c,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w)}
function arc(x,y,r,c,w=1,a=0,b=T){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,a,b);stroke(c,w)
}
function disk(x,y,r,c){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()
}
function slash(a,b){
 const q=new Path2D();q.moveTo(a+6,-6);q.lineTo(b+6,-6);q.lineTo(b-H-6,H+6);q.lineTo(a-H-6,H+6);q.closePath();return q;
}
function bar(a,w,c){g.fillStyle=c;g.fill(slash(a,a+w))}
function reg(x,y,r,c){
 rule(x-r,y,x+r,y,c,1.2);rule(x,y-r,x,y+r,c,1.2)
}
function marker(x,y,r,c){pivot(x,y,PI*.25,1,()=>{g.lineWidth=1.7;g.strokeStyle=c;g.strokeRect(-r,-r,2*r,2*r)})}
// Every label is keyed to the user's content. Empty fields have no caption or punctuation.
function label(key,left,right,y,size,col,tracking,align='left',face='black',skew=0){
 const val=kit.project.text[key].trim();if(!val)return;
 const x=align==='right'?right:left;
 duoText(g,[left,y-size*1.16,right,y+size*.34],val,x,y,size,col,tracking,face,900,align,skew)
}
function radioText(yTop,yBase,trackEnd,scale){
 const v=kit.project.text;
 label('quote',235,860,yTop,24,D,3.5);
 label('title',1070,1550,yTop,scale,K,4.2,'right');
 label('surname',1613,1812,yTop,scale,K,4.2);
 if(v.title.trim()&&v.surname.trim())rule(1587,yTop-scale*.78,1579,yTop+1,K,2);
 label('team',111,333,yBase,22,K,4.3);
 label('number',391,486,yBase,22,K,4.3);
 if(v.team.trim()&&v.number.trim())rule(365,yBase-18,357,yBase+1,K,2);
 duoRadioTrack(g,v,trackEnd,yBase,D);
 duoRaceDetails(g,kit,'radio',D)
}
function grain(){
 g.save();g.globalAlpha=.064;g.globalCompositeOperation='multiply';g.fillStyle=first.grain;g.fillRect(0,0,W,H);g.restore()
}
function speedTicks(cx,cy,r,n,angle,thick,mist,ink){
 pivot(cx,cy,angle,1,()=>{
   for(let i=0;i<n;i++){
     const major=i%10===0,l=major?thick*1.42:i%5===0?thick:thick*.42;
     fill(major?ink:mist,r-l,major?-1.65:-.7,l,major?3.3:1.4);g.rotate(T/n)
   }
 })
}
function crestAt(x,y,sz){kit.logo(g,x,y,sz)}
function accent(key,x,y,w,h){
 const mark=kit.images[key];
 if(mark)fitImage(g,mark.img,x,y,w,h)
}
function number(x,y,sz,color,edge,thin){
 duoNumber(g,kit.project.text.number,x-34*sz,y,320*sz,179*sz,color,thin||0)
}
const fieldGrids=[];
function drafting(blue){
 const id=+blue;
 if(!fieldGrids[id]){
  const v=Object.assign(document.createElement('canvas'),{width:160,height:160}),k=v.getContext('2d');
  k.fillStyle=blue?'#8aefff1b':'#153c4a18';k.fillRect(0,0,1.5,160);k.fillRect(0,0,160,1.5);
  k.fillStyle=blue?'#8ceedb2b':'#23536a25';
  for(let j=0;j<8;j++)for(let i=0;i<8;i++)k.fillRect(i*20,j*20,2,2);
  fieldGrids[id]=g.createPattern(v,'repeat')
 }
 g.fillStyle=fieldGrids[id];g.fillRect(0,0,W,H);
}
function velocityLines(u,bright){
 // Projected wheel wake. Every stroke has a fixed lane and an analytical origin.
 const slopes=[.59,.63,.62,.59,.7];
 for(let i=0;i<46;i++){
  const q=(i*.618033+u*(1.47+.085*(i%4)))%1,k=slopes[i%5],x=2190-2810*q;
  const y=-238+(i*197%1461)+(1300-x)*k,l=(i%3===0?353:143)*(1-q*.68);
  g.globalAlpha=(.13+.55*bright)*pow(sin(q*PI),2);
  rule(x,y,x+l,y-k*l,[C,P,R,'#2b9cad',A][i%5],i%7?1:4)
 }
 g.globalAlpha=1
}
// Unbranded drafting pass. A projected wire gauge fills the space of the insert
// while the opening and closing blades travel through their original paths.
function flowGauge(u){
 g.save();g.rotate(-.52);
 const phase=u*4.2;
 const x0=70,y0=-2;
 for(let i=0;i<9;i++){
   const y=(i-4)*41;
   const x=-632+145*((i%3)/2),end=158+14*i;
   rule(x,y,end,y,i%3===1?'#6ee1f088':'#43bbcb55',i%3===1?2.4:1.3);
   const q=(u*2.7+i*.241)%1;
   const pos=mix(x,end-90,q);
   rule(pos,y,pos+36+i*6,y,[C,'#6fcdd6',P,R][i%4],i%3?3:6)
 }
 for(let i=0;i<21;i++){
   const p=i/20;
   g.save();g.translate(x0+146-385*p,y0);
   g.scale(.71,1);
   arc(0,0,212-18*p,'#4299b16b',1.4,.56+phase*.25,2.84+phase*.25);
   arc(0,0,218-28*p,'#97eef84d',1.15,3.41+phase*.25,4.52+phase*.25);g.restore()
 }
 pivot(x0+146,y0,0,1,()=>{
   g.scale(.71,1);
   disk(0,0,234,'#08192be5');
   for(const r of [116,153,160,182,216,239])arc(0,0,r,r===182?C:'#2693a6',r===216?3:1.4);
   speedTicks(0,0,212,120,phase,14,'#72cada',A);
   for(const a of [0,PI]){
    arc(0,0,241,C,5.4,phase+a-.51,phase+a+.65);
    arc(0,0,172,R,9.6,a-phase*.77-.61,a-phase*.77+.12);
    arc(0,0,131,A,2.1,a+phase*.3+.38,a+phase*.3+2.61)
   }
   reg(0,0,101,'#37889c');
   arc(0,0,94,'#57adc1',1.8);
   disk(0,0,87,'#102838');
   for(let i=0;i<32;i++){
    const a=i*T/32+.4*phase;
    const length=i%4?4:10;
    rule(77*cos(a),77*sin(a),(77-length)*cos(a),(77-length)*sin(a),C,i%4?1.2:3)
   }
   if(!kit.images.corporate)reg(0,0,15,P);
   for(let i=0;i<3;i++){
    const a=phase+i*T/3;
    disk(239*cos(a),239*sin(a),6,P);
    disk(239*cos(a),239*sin(a),3,D)
   }
 });
 rule(-361,-204,-334,-235,C,1.6);rule(-334,-235,8,-235,C,1.6);marker(-361,-204,5,P);
 rule(-207,221,23,221,'#69c4d6',1.6);reg(-207,221,5,P);
 accent('auxiliary',130,324,174,49);
 accent('corporate',x0+146,y0,86,58);
 g.restore()
}
function race(u){
 const t=u-.5,snap=s(.145,.415,u),push=s(.60,.88,u),q=.29+1.74*t;
 fill(N);drafting(true);
 const hubX=1443-110*t,hubY=545+29*t;
 // The instrument face follows the moving shutter.
 arc(hubX,hubY,517,'#135569',1.6);
 arc(hubX,hubY,527,'#1a7c88',8,.42-u*1.5,1.45-u*1.5);
 arc(hubX,hubY,501,'#0e364d',44);
 arc(hubX,hubY,405,'#2b6074',1.4);arc(hubX,hubY,450,'#18445a',1.6);
 speedTicks(hubX,hubY,518,180,-u*.64,22,'#307384',C);
 arc(hubX,hubY,492,R,9,2.17+u*.86,4.61+u*.86);
 velocityLines(u,.64);
 const corner=1473+105*t-56*(1-snap)-70*push;
 bar(-80,corner+80,R);bar(corner,18,P);bar(corner+24,4,C);bar(corner+49,1.6,R);
 inside(slash(-40,corner-1),()=>{
  g.save();g.globalAlpha=.33;drafting(false);g.restore();
  arc(418+58*t,501,545,'#e35245',1.5);
  arc(418+58*t,501,561,'#962d31',1.4,1.4,6.1);
  speedTicks(418+58*t,501,558,160,.69*u,13,'#f4a39666','#ffba9f99');
  for(let i=0;i<7;i++)bar(1158+i*25,9,i===6?K:'#971e23');
  const numX=193+80*t-41*(1-snap),numY=283-49*t,scale=2.09+.14*t;
  number(numX-56,numY+51,scale,'#ffb39b88',K,1.55);
  number(numX+9,numY-8,scale,K,K);
  number(numX,numY,scale,P,K);
  crestAt(128,103,81);
  label('team',192,746,105,42,P,2,'left','black',-12);
  label('teamLine',192,746,141,16,K,10.4);

  for(const y of [190,784,833])rule(73,y,y===190?802:648,y,'#ef9182',1.3);
  label('surname',96,667,233,20,P,9.6);
  for(let i=0;i<15;i++)fill(i<9?K:P,77+14*i,805,10,8);
  reg(43,43,12,P);reg(632,190,8,P);
 });
 // Continuous diagonal travel with a short hold near the centre.
 const slide=367*(1-snap)-716*push-405*t,scale=1.13+.15*t+.19*push;
 const x=1304+slide,y=542-slide*.585;
 const xl=1245-q*101;
 rule(xl,916,xl+93,823,C,1.4);rule(xl+93,823,xl+228,823,C,1.4);
 marker(xl+228,823,5.5,A);
 fill('#0c192bf5',781,941,1069,86);
 rule(798,941,1840,941,'#629fab',1.4);
 label('role',805,1032,1004,44,P,5.8);
 const {track,country}=kit.project.text;
 label('track',1495,1695,995,18,C,6.8,'right');
 if(track.trim()&&country.trim())rule(1721,981,1715,996,C,1.8);
 label('country',1737,1817,995,18,C,5.4,'right');
 duoRaceDetails(g,kit,'car',C);
 for(let i=0;i<23;i++){
   const z=(i*18.12+145*u)%418;
   fill(i<4?R:i%4===0?C:'#1d6278',1055+z,974,10,18)
 }
 // Keep the projected rulers under the text rail and inside the blueprint.
 if(!kit.images.insert)inside(slash(corner+55,3010),()=>{
   g.beginPath();g.rect(0,0,W,939);g.clip();
   pivot(x,y,-.027+.041*t,scale,()=>flowGauge(u))
 });
 else pivot(x,y,-.027+.041*t,scale,()=>kit.insert(g,-131,26,1200,680,u));
 pivot(1847,57,0,1,()=>{
  for(let i=0;i<4;i++)for(let j=0;j<12;j++)if((i+j)%2===0)fill(j<7?C:P,-j*15,i*15,15.3,15.3)
 });
 reg(1877,1034,12,P);grain()
}

function radioWave(u,drift){
 const x=960,y=540;
 // Mirrored waveforms are timed to the same phase as the aperture.
 for(let i=-80;i<=80;i++){
   const d=i*12,side=Math.sign(i),l=abs(d),v=i*.19+u*11;
   const peak=(z,w)=>Math.exp(-(((l-z)/w)**2));
   const amp=(43+145*peak(552+drift*side,78)+57*peak(420,54)+85*peak(743-130*u,126)+78*peak(838,38))*sat((1032-l)/163);
   const h=4+amp*(.39+.61*pow(.5+.5*cos(v+.33*side),2))*(.72+.28*sin(i*1.925+u*22));
   const main=side<0?leftWave:rightWave,offset=8*sin(v*.29);
   const center=y+offset;
   fill(main,x+d-2.4,center-h,4.8,h*2);
   if(i%3===0){
    fill(side<0?rightWave:leftWave,x+d-2.4,center-h-12,4.8,4);
    fill(side<0?rightWave:leftWave,x+d-2.4,center+h+7,4.8,4)
   }
 }
 for(let n=0;n<3;n++){
  g.beginPath();
  for(let j=0;j<=W;j+=4){
   const v=(j-x)*.014,T0=u*14-n*.45,o=sin(v+T0)+.43*sin(2.28*v-T0*.73);
   const r=sin(v*.19+u*3)*.29+.67,Y=y+o*(82-13*n)*r;
   if(!j)g.moveTo(j,Y);else g.lineTo(j,Y)
  }
  stroke([C,P,K][n],[5,2.4,1.3][n])
 }
}
function badge(u){
 const f=u-.47,jump=1-s(.055,.446,u),lift=s(.57,.86,u);
 const cx=960+53*jump,cy=540-105*jump;
 const r=1+.26*jump-.12*lift-.045*f;
 fill(P);drafting(false);
 // Alignment punches, right and left counterweights from the original scan rail.
 for(const [i,j] of [[64,63],[1856,63],[64,1017],[1856,1017]])reg(i,j,15,K);
 for(const y of [128,953]){
  rule(82,y,1838,y,'#46676b',1.4);
  for(let i=0;i<37;i++)fill(i<10?R:D,96+i*48,y-3,1.65,6)
 }
 for(let j=0;j<2;j++){
  pivot(j?1920:0,j?1080:0,j?PI:0,1,()=>{
   fill(K,0,0,27,1080);fill(R,27,0,7,311);fill(D,27,772,7,308);
   fill(R,105,75,80,17);fill(D,193,75,25,17);
   for(let m=0;m<11;m++)fill(m%4===0?R:D,93+m*12,961,7,12)
  })
 }
 radioText(88,1006,1685,21);
 for(let i=0;i<4;i++){
   const radius=(i*128+528*u+30)%543+346;
   arc(cx,cy,radius,'#55787b66',1.3,radius*.004+f*.52,radius*.004+f*.52+3.9);
   arc(cx,cy,radius+6,'#c72e2a88',1,.15*i-f,.15*i-f+.67)
 }
 radioWave(u,37*sin(u*11));
 pivot(cx,cy,0,r,()=>{
   disk(0,0,399,P);
   arc(0,0,397,D,2.5);arc(0,0,408,R,2,-.25+f*4,1.67+f*4);
   arc(0,0,409,K,4,2.46+f*4,4.52+f*4);
   pivot(0,0,f*1.17,1,()=>{
    arc(0,0,368,K,1.3);arc(0,0,380,K,1.4);
    speedTicks(0,0,380,144,0,10,'#23475499',D);
    arc(0,0,385,R,3.4,3.44,4.72);
    arc(0,0,385,C,5.8,5.73,6.63);
    for(let i=0;i<12;i++)pivot(0,0,i*PI/6,1,()=>fill(i%3?R:D,353,-2,32,4))
   });
   speedTicks(0,0,354,120,-u*.85,20,'#073e51aa',D);
   arc(0,0,306,K,51);arc(0,0,306,R,46,f*2.6-.71,f*2.6+.86);
   arc(0,0,306,C,11,f*2.6+.9,f*2.6+1.57);
   arc(0,0,306,R,46,PI+f*2.6-.71,PI+f*2.6+.86);
   for(const n of [-1,1])pivot(0,0,f*2.6,1,()=>marker(305*n,0,15,P));
   for(let i=0;i<30;i++){
    pivot(0,0,i*T/30+f*2.6,1,()=>{
      if(Math.abs(sin(i*T/30))>.8)fill(P,289,-1.5,32,3)
    })
   }
   disk(0,0,279,P);arc(0,0,265,D,1.7);
   // Keep this zone open for a user-supplied emblem.
   crestAt(0,0,319+28*jump-13*lift);
   for(let i=0;i<2;i++)pivot(0,0,-PI*.25+PI*i,1,()=>{
    fill(C,337,-2,130,4);fill(K,461,-2,44,4);marker(466,0,9,R)
   });
   for(let j of [-1,1]){
     fill(K,j*219-6,-7,13,14);fill(R,j*196-4,-4,8,8)
   }
 });
 grain()
}
function bolts(u,x,y,hue,alpha){
 if(alpha<=.001)return;
 g.save();g.globalAlpha=alpha;
 for(let i=0;i<14;i++){
  const r=16+u*(67+13*(i%4)),k=i*T/14+.12,L=r+11+(i%3)*21;
  rule(x+cos(k)*r,y+sin(k)*r,x+cos(k)*L,y+sin(k)*L,i%3?hue:P,i%4?1.9:4);
 }
 for(let j=0;j<2;j++)pivot(x,y,PI*.25-.22+.54*u+j*.42,1,()=>{
  const r=22+(j?70:102)*u;g.lineWidth=j?2:4;g.strokeStyle=j?R:hue;g.strokeRect(-r,-r,2*r,2*r)
 });
 g.restore()
}
function registerCut(at,direction,u){
 // Cyan leading blade, dark hairline, timing punches and 45-degree print echoes.
 const d=direction;
 bar(at-4,8,P);bar(at+(d<0?-42:5),37,C);
 bar(at+(d<0?8:-30),22,R);bar(at+(d<0?-57:51),6,K);
 bar(at+(d<0?-73:71),2,A);
 for(let i=0;i<39;i++){
  const y=(i*33+(-d*u*802)%33+33)%1287-90,x=at-y+d*25;
  const len=i%5===0?22:10;rule(x-len*.5,y-len*.5,x+len*.5,y+len*.5,D,i%5===0?3:1.6)
 }
}
function clipBlue(path,scene,t){inside(path,()=>scene.drawAt(t,true))}
function passCar(u,t){
 // The leading and trailing shutters never share unmasked character artwork.
 const entering=u<.50,seq=entering?first:last;
 const pos=entering?mix(-484,3120,pass(.07,.434,u)):mix(-135,3464,pass(.56,.955,u));
 if(entering&&pos<3020||!entering&&pos>-20){
  seq.drawAt(t);
  const a=entering?pos:pos-402;
  if(a+402>=0&&a<=3000)clipBlue(slash(a,a+402),seq,t)
 }
 if(entering?pos>=3010:pos<=-10)race(u);
 else if(entering?pos>0:pos<3000)inside(entering?slash(-10,pos):slash(pos,3010),()=>race(u));
 if(pos>-476&&pos<3470){
  registerCut(pos,entering?1:-1,u);
  const b=pos+402*(entering?1:-1);
  bar(b-3,6,C);bar(b+18,7,R);
  for(let i=0;i<6;i++){
    const y=104+i*160+40*sin(u*12+i),d=entering?1:-1;
    g.save();g.beginPath();g.rect(0,y,W,3+i%3*4);g.clip();
    bar(b-(d<0?96:2),98,i%2?C:K);g.restore()
  }
 }
 if(u<.36)bolts(s(.015,.32,u),852,356,C,s(.01,.13,u)*s(.36,.17,u));
 if(u>.73)bolts(s(.73,.99,u),1015,441,C,s(.73,.84,u)*s(1,.84,u))
}
function returnRadio(u,t){
 if(u<.5){
   const e=pass(.065,.468,u),r=1450*e,env=s(.0,.105,u);
   const x=1015-55*s(.17,.47,u),y=438+102*s(.17,.47,u);
   if(e<.88){
    last.drawAt(t);
    const m=new Path2D();m.arc(x,y,r+185*env,0,T);
    if(env>.01)clipBlue(m,last,t);
   }
   if(r>=1215)badge(u);
   else if(r>0){
     const disc=new Path2D();disc.arc(x,y,r,0,T);inside(disc,()=>badge(u))
   }
   if(env>.002&&r<1290){
    arc(x,y,r+5,C,10*env);arc(x,y,r+27,R,22*env);
    arc(x,y,r+45,P,3*env);
    arc(x,y,r+185*env,C,6*env);arc(x,y,r+196*env,R,2*env);
    if(r>54)speedTicks(x,y,r+79,120,u*.88,20,C,P)
   }
   if(u<.25)bolts(s(0,.25,u),x,y,C,s(0,.075,u)*s(.25,.095,u))
 }else{
   const reach=pass(.545,.966,u),h=2110*reach;
   if(h<1508)badge(u);
   if(h>0){
     if(h>1900)first.drawAt(t);
     else{
      const slit=slash(1500-h,1500+h);
      inside(slit,()=>first.drawAt(t));
      const size=min(h,340);
      let twin=slash(1500-h,1500-h+size);twin.addPath(slash(1500+h-size,1500+h));clipBlue(twin,first,t);
     }
     g.save();g.globalAlpha=s(0,58,h);
     registerCut(1500-h,1,u);registerCut(1500+h,-1,u);
     for(let sign of [-1,1])bar(1500+sign*(h-min(h,340))-3,6,C);
     g.restore()
   }
 }
}
async function prepare(){await Promise.all([first.prepare(),last.prepare()])}
// The last reverse scan completes before the new shutter crosses the portrait.
// Smoothly move from the shutter speed to a quieter drift and back.
// An integrated smoothstep keeps both velocity and acceleration continuous.
const startCut=13.18,cutLength=1.80;
function rampIntegral(x){
 const w=.103;
 if(x<=-w)return 0;
 if(x>=w)return x;
 const k=(x+w)/(2*w);
 return w*k*k*k*(2-k)
}
function cutTime(elapsed,outbound){
 if(elapsed<=0)return 0;
 if(elapsed>=cutLength)return 1;
 // The radio aperture fills the canvas earlier than the diagonal race shutter.
 const inPoint=outbound ? .425 : .398, outPoint=outbound ? .575 : .536;
 const travel=1.29, a=inPoint*travel, b=cutLength-(1-outPoint)*travel;
 const drift=(outPoint-inPoint)/(b-a);
 return elapsed/travel+(drift-1/travel)*(rampIntegral(elapsed-a)-rampIntegral(elapsed-b))
}
function drawAt(seconds,wire=false){
 
 const palette=kit.project.colors;[P,K,R,C,D]=kit.changed ? palette : original;[leftWave,rightWave]=kit.project.wave?[R,D]:[D,R];
 if(wire){(seconds<15?first:last).drawAt(seconds%15,true);return}
 const clock=(seconds%30+30)%30,t=clock%15,scene=clock<15?first:last;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,V.width,V.height);
 const len=kit.project.cut[clock<15?0:1];
 const u=cutTime(len===1.8?t-startCut:(t-14.98+len)*1.8/len,clock<15);
 if(u<=0){scene.drawAt(t);return}
 if(u>=1){(clock<15?last:first).drawAt(t);return}
 g.save();g.setTransform(V.width/W,0,0,V.height/H,0,0);
 if(clock<15)passCar(u,t);else returnRadio(u,t);
 g.restore()
}

return {prepare,drawAt,first,last};
}
