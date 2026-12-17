// Blank left portrait layout. The wipe, aperture and time warp use the original scene coordinates.
function engine_bm(screen,pack,kit){
const V=screen,ctx=V.getContext("2d",{alpha:false});
const first=layoutSceneM(V,kit,0),last=layoutSceneM(V,kit,1);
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
const g=ctx,W=1920,H=1080;let P='#E9E4DA',K='#11202c',N='#081c2c',R='#c72e2a',D='#074556',C='#97eee1',A='#d9fff8',Verm='#fa5147',Gold='#edbb73';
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
 const q=new Path2D();q.moveTo(W-a-6,-6);q.lineTo(W-b-6,-6);q.lineTo(W-b+H+6,H+6);q.lineTo(W-a+H+6,H+6);q.closePath();return q;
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
 g.save();g.globalAlpha=.97;g.fillStyle=first.grain;g.fillRect(0,0,W,H);g.restore()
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

function tinyArrow(x,y,r,ang,c){
 pivot(x,y,ang,r,()=>{g.beginPath();g.moveTo(0,0);g.lineTo(-.62,-1);g.lineTo(.62,-1);g.closePath();g.fillStyle=c;g.fill()})
}
function teamLockup(x,y,c,sc=1){
  pivot(x,y,0,sc,()=>{
    crestAt(0,0,83);
    label('team',74,400,2,42,c,2.1,'left','black',-12);
    label('teamLine',69,400,39,17,c,12.7)
  })
}
function tickRail(x,y,w,n,c,ang=0){
 pivot(x,y,ang,1,()=>{
   rule(0,0,w,0,c,1.4);
   g.beginPath();for(let i=0;i<=n;i++){
     const q=i*w/n,l=i%10===0?15:i%5===0?9:4;
     g.moveTo(q,0);g.lineTo(q,l)
   }
   stroke(c,1.6)
 })
}
function pointer(x,y,r,angle,hue){
 pivot(x,y,angle,1,()=>{
   rule(r,0,r+47,0,hue,1.5);
   marker(r+48,0,6,hue)
 })
}

// The transition and the pit-wall chart share the same sample positions.
function sector(u){
 const x0=1232,y0=700,dx=3.23,k=1.38;
 const chartY=(j,i)=>y0+(first.cfg.laps[j][i]-110)*k;
 const x=x0+(32+80*s(.332,.668,u))*dx,at=(x-x0)/dx|0;
 const strokes=[D,'#155491',R];
 for(let i=0;i<7;i++)rule(1178,676+42*i,1870,676+42*i,'#0c4e622b');
 for(let i=0;i<17;i++)rule(1184+i*42,676,1184+i*42,928,'#0c586125');
 for(const j of [0,2,1]){
   g.beginPath();
   for(let i=0;i<=193;i++)g.lineTo(x0+dx*i,chartY(j,i));
   stroke(strokes[j],j===1?4.4:2.35);
 }
 rule(x,671,x,928,D,1.6);
 tinyArrow(x,675,15,0,D);
 for(let i=0;i<3;i++){
  const y=mix(chartY(i,at),chartY(i,at+1),(x-x0)/dx-at);
  disk(x,y,6.7,strokes[i]);disk(x,y,2.8,P)
 }
 const q=x0+dx*72,r=chartY(1,72);
 arc(q,r,43,'#165696',2.4,2+u,8+u);arc(q-2,r,46,'#165696',1,4.4,7.68);
 rule(q+31,r-31,1578,757,D,1.7);rule(1578,757,1634,757,D,1.7);
 for(let i=0;i<3;i++){
   const xx=1617+83*i;
   fill(strokes[i],xx,694,20,3.6);
 }
 tickRail(1431,934,423,60,D);
 label('role',1376,1854,996,21,K,3.2,'right','mono');
}
function soundField(u,centerX,centerY){
  const r=467+18*(u-.5);
  for(let i=0;i<7;i++)arc(centerX,centerY,r-144+i*36,'#15566a',i===2?3:1.1,.13,6.32);
  arc(centerX,centerY,r-13,'#104354',48);
  speedTicks(centerX,centerY,r+20,200,u*.87,26,'#4ba3a5',C);
  arc(centerX,centerY,r-26,Verm,8,.11-u,1.75-u);
  arc(centerX,centerY,r-26,C,6,-4.34-u,-2.14-u);
  for(let m=0;m<5;m++){
    let a=(m/5+u*.44)*T;
    pointer(centerX,centerY,r-8,a,m===3?Verm:'#68d5dd')
  }
  for(let i=0;i<31;i++){
    const phase=(i*.318247+u*(1.32+.17*(i%4)))%1;
    const x=1590-2220*phase,y=-430+(i*359%1514)+x*.6;
    const len=(i%7?92:230)*(.55+phase*.45);
    g.globalAlpha=sin(PI*phase)**2*.55;
    rule(x,y,x+len,y+len*.6,[C,'#027c9a',P,Verm][i%4],i%6?1.3:3.6)
  }
  g.globalAlpha=1;
}
// Concentric anamorphic wave envelopes use the same moving centre as the
// optional image. Keep the centre open for the user's art.
function echoGauge(u){
 const phase=u*T;
 const radius=198;
 disk(0,0,218,'#081a2ce3');
 for(const r of [92,146,154,163,194,208,216])arc(0,0,r,r===146?P:'#4292a5',r===154?2.4:.8);
 speedTicks(0,0,190,120,-phase*.3,14,'#74cfca',P);
 for(let i=0;i<96;i++){
  const a=i*T/96;
  const d=.5+.5*sin(a*6+phase*2)*cos(a*3-phase*2);
  const r=radius+d*d*48;
  const col=i%12===0?Verm:i%4===0?C:'#339dac';
  rule(radius*cos(a),radius*sin(a),r*cos(a),r*sin(a),col,i%4===0?3:1.05)
 }
 for(let j=0;j<3;j++){
   const a=phase+j*T/3;
   arc(0,0,213,C,3.5,a,a+.81);
   arc(0,0,242,'#87d2d9',.95,a-.08,a+1.74);
   disk(242*cos(a),242*sin(a),3,P);
   arc(0,0,160,j===2?Verm:C,3.8,j*T/3-phase-.27,j*T/3-phase+.67)
 }
 for(let k=0;k<6;k++){
  g.beginPath();
  for(let i=0;i<=216;i++){
    const a=i*T/216;
    const d=107+20*sin(a*4+phase*3+k*.42)+9*cos(a*9-phase*2+k*.48);
    g.lineTo(d*cos(a),d*sin(a))
  }
  g.closePath();stroke(k===0?C:k===5?Verm:'#66becf',k%5?.61:1.65)
 }
 disk(0,0,73,'#112c43');arc(0,0,73,'#4b93aa',.97);
 if(kit.images.corporate)accent('corporate',0,0,107,62);
 else{
   for(let j=0;j<5;j++){
    const v=(j*.2+u*2)%1;
    g.save();g.globalAlpha=sin(PI*v)**2;
    arc(0,0,14+46*v,j%2?P:C,1.4);g.restore()
   }
   disk(0,0,7,Verm)
 }
 accent('auxiliary',0,251,109,34)
}
function instrument(u){
 const f=u-.5,enter=1-s(.134,.413,u),exit=s(.595,.891,u);
 const x=509-118*f+302*enter-376*exit,y=533+77*f-246*enter+248*exit;
 const split=1513+89*f-35*enter+110*exit;
 const scale=1.562-.115*f+.3*enter+.17*exit;
 const hue=g.createRadialGradient(420,550,60,530,530,760);
 hue.addColorStop(0,'#165568');hue.addColorStop(.67,'#0d3447');hue.addColorStop(1,'#081927');
 fill(hue);drafting(true);
 g.save();
 g.beginPath();g.rect(0,0,W,979);g.clip();
 soundField(u,470+40*f,537-67*f);
 const fog=g.createRadialGradient(208,58,152,208,58,247);
 fog.addColorStop(0,'#0a2435f7');fog.addColorStop(1,'#0a243500');fill(fog,0,0,462,320);
 g.restore();
 // Green enamel, the mirrored 45-degree measuring scale and its registration marks.
 const screen=g.createLinearGradient(860,1080,1820,0);
 screen.addColorStop(0,kit.changed?C:'#66cfc4');screen.addColorStop(.68,kit.changed?C:'#98e6d8');screen.addColorStop(1,kit.changed?C:'#a4efe2');
 bar(-60,split+60,screen);
 inside(slash(-62,split),()=>{
   drafting(false);
   arc(1453,465,576,'#459a9c77',1.7);arc(1453,465,548,'#45818a44',1.6);
   speedTicks(1453,465,569,178,.73*u,15,'#377b893d','#07455680');
   g.save();g.beginPath();g.rect(0,0,W,575);g.clip();
   for(let j=0;j<5;j++)bar(split-177-j*29,12,j===0?K:'#2263753b');
   bar(split-188,3,R);
   g.restore();
   teamLockup(1452,103,K,1);
   reg(1871,44,14,K);
   rule(945,189,1851,189,'#125166',1.6);reg(1147,189,6,D);
   label('surname',1008,1320,136,28,K,11);
   for(let j=0;j<3;j++)pivot(1003+j*24,86,PI/4,1,()=>fill([R,K,K][j],0,-5,17,9));
   const numX=1190+67*f+81*enter-26*exit,numY=224+20*f,sz=1.92-.083*f;
   number(numX-62,numY+47,sz,'#08495566',P,1.5);
   number(numX-11,numY+13,sz,P,P);
   number(numX,numY,sz,K,D);
   sector(u)
 });
 bar(split,13,K);bar(split+13,28,P);bar(split+43,7,Verm);bar(split+58,2,C);
 pivot(W-split-13,0,PI*.25,1,()=>{
    for(let i=-1;i<111;i++){
      let t=i*14+u*210%14;
      fill(D,t,0,i%5?1.15:2.1,i%5?7:14)
    }
 });
 // A custom insert takes the moving instrument position.
 pivot(x,y,-.065+.135*f,scale,()=>{
   if(kit.insert(g,0,-12,577,580,u))return;
   echoGauge(u)
 });
 reg(43,41,12,C);reg(44,1038,12,C);
 fill(C,77,76,68,11);fill(Verm,150,76,17,11);
 label('project',187,454,92,26,P,4.6);
 label('local',76,401,139,20,C,3.2,'left','jp');
 tickRail(73,166,178,30,'#81cbcc');
 for(let j=0;j<3;j++)for(let i=0;i<8;i++)if((i+j)%2===0)fill(i<4?C:P,74+i*14,929+j*14,14.3,14.3);
 const mx=x+204*scale,my=y+97*scale;
 const bx=945-91*f;
 rule(mx,my+28,bx,797,C,1.4);rule(bx,797,bx+129,797,C,1.4);marker(bx,797,5.2,C);
 label('number',bx+18,bx+114,779,25,P,3.6,'left','mono');
 rule(73,991,1243,991,'#69c7c3',1.45);
 label('track',78,414,1037,25,P,6.3);
 for(let i=0;i<22;i++){
   let v=sin(i*.67+u*19);
   fill(i%7?i%4?'#329396':C:Verm,445+i*19,1019-4*v,10,12+8*v)
 }
 label('date',892,1035,1034,22,C,2.6,'right','mono');
 label('year',1045,1108,1034,22,C,2.6,'right','mono');
 if(duoSessionPair(kit.project.text))rule(1165,1018,1156,1037,C,2.5);
 label('session',1180,1240,1034,22,C,2.6,'right','mono');
 label('title',888,1240,1064,17,C,2.6,'right');
 duoRaceDetails(g,kit,'headset',C);
 grain()
}

function radioWave(u,drift){
 const x=960,y=540;
 // Mirrored waveforms are timed to the same phase as the aperture.
 for(let i=-74;i<=74;i++){
   const d=i*12,side=Math.sign(i),l=abs(d),v=i*.19+u*11;
   const peak=(z,w)=>Math.exp(-(((l-z)/w)**2));
   const amp=(43+145*peak(552+drift*side,78)+57*peak(420,54)+85*peak(743-130*u,126)+78*peak(838,38))*s(900,825,l);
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
  for(let j=60;j<=W-60;j+=4){
   const v=(j-x)*.014,T0=u*14-n*.45,o=sin(v+T0)+.43*sin(2.28*v-T0*.73);
   const r=sin(v*.19+u*3)*.29+.67,Y=y+o*(82-13*n)*r*s(900,799,abs(j-x));
   if(j===60)g.moveTo(j,Y);else g.lineTo(j,Y)
  }
  stroke(['#42c6be',P,K][n],[5.5,2.4,1.3][n])
 }
}
// Align the expanding aperture with the scene’s return anchor.
function polarOrigin(u){
 const k=1-s(.075,.373,u),b=kit.scene(1);return {cx:960+((b.prop?946:b.fxX)-960)*k,cy:540+((b.prop?854:b.fxY)-540)*k}
}
function paperGrid(){
 fill(kit.changed?P:'#ece8dc');
 drafting(false);
 g.beginPath();
 for(let i=0;i<=W;i+=32){g.moveTo(i,0);g.lineTo(i,H)}
 for(let j=0;j<=H;j+=32){g.moveTo(0,j);g.lineTo(W,j)}
 stroke('#084b5916',.82);
 for(let i=0;i<2;i++){
  pivot(i?W:0,i?H:0,i?PI:0,1,()=>{
   fill(K,0,0,23,H);
   fill(D,23,0,9,358);fill(R,23,728,9,352);
   for(let j=0;j<17;j++){
     const y=27+64*j;
     disk(24,y,11,K);disk(27,y-1,7,'#436068');disk(27,y,5.5,N);
     rule(0,y,28,y,K,8);rule(0,y-1,28,y,'#889b97',2.5)
   }
  })
 }
 for(const [x,y] of [[69,62],[1851,62],[69,1018],[1851,1018]])reg(x,y,13,D);
 tickRail(90,118,1740,160,D);tickRail(1830,962,1740,160,D,PI);
 fill(R,112,76,74,13);fill(D,191,76,24,13);
 radioText(91,1013,1650,23);
 for(let i=0;i<14;i++)fill(i<4?R:D,1626+i*13,106,8,9);
 accent('auxiliary',1743,991,125,38);
}
function badge(u){
 const f=u-.472,jump=1-s(.065,.418,u),lift=s(.575,.85,u);
 const {cx,cy}=polarOrigin(u),k=.988+.20*jump-.11*lift-.064*f;
 paperGrid();
 for(let i=0;i<4;i++){
   const radius=417+i*112+246*f;
   arc(cx,cy,radius,'#1d687b59',1.45,.61-f*.34+i*.76,4.33-f*.34+i*.76);
   arc(cx,cy,radius+4,'#c72e2a80',1.3,4.45+i*.86-f,4.78+i*.86-f)
 }
 radioWave(u,37*sin(u*11));
 // A pair of moving playheads marks the two sides of the exchange.
 for(let i=0;i<2;i++){
   const x=i?1480+802*f:302+683*f, c=i?rightWave:leftWave;
   rule(x,307,x,773,c,1.45);
   tinyArrow(x,305,14,0,c);
   disk(x,540,7,c);disk(x,540,3,P);
   for(let j=0;j<5;j++)fill(c,x-11,756+j*4,j%2?7:13,1.25);
 }
 pivot(cx,cy,0,k,()=>{
   disk(0,0,396,P);arc(0,0,395,D,2);
   arc(0,0,405,R,2.4,-.25+f*4,1.64+f*4);
   arc(0,0,404,D,4,2.46+f*4,4.6+f*4);
   arc(0,0,389,D,1.4);
   speedTicks(0,0,380,180,1.03*f,19,'#698687',D);
   arc(0,0,348,D,1.3);
   for(let i=0;i<4;i++){
     const v=PI*.25+PI/2*i;
     pointer(0,0,372,v,i%2?'#25959a':R);
   }
   arc(0,0,314,K,53);
   arc(0,0,314,D,48,PI/2,3*PI/2);
   for(const j of [0,PI]){
     arc(0,0,314,j?D:R,47,f*2.6-.76+j,f*2.6+.83+j);
     arc(0,0,314,j?'#40acb1':C,10,f*2.6+.9+j,f*2.6+1.36+j);
     pivot(0,0,j+f*2.6,1,()=>{
       for(let n=-4;n<=4;n++)pivot(0,0,n*PI/32,1,()=>fill(P,294+n*n*.33,-1,n%2?12:23,2.25));
       marker(314,0,12,P);
     })
   }
   for(const n of [-1,1])pivot(0,0,n*PI/2+f*2.6,1,()=>{
     for(let j=-3;j<=3;j++)pivot(0,0,j*PI/16,1,()=>fill(P,296,-1.6,j===0?37:22,3.1))
   });
   disk(0,0,285,P);arc(0,0,269,D,1.7);
   tinyArrow(0,-347,19,0,R);tinyArrow(0,347,19,PI,D);
   for(let j of [-1,1]){
     fill(K,j*225-7,-7,14,14);fill(R,j*199-4,-4,8,8)
   }
   crestAt(0,0,326+36*jump-12*lift)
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
 bar(at+(d<0?8:-30),22,Verm);bar(at+(d<0?-57:51),6,K);
 bar(at+(d<0?-73:71),2,A);
 for(let i=0;i<39;i++){
  const y=(i*33+(-d*u*802)%33+33)%1287-90,x=W-at+y-d*25;
  const len=i%5===0?22:10;rule(x+len*.5,y-len*.5,x-len*.5,y+len*.5,D,i%5===0?3:1.6)
 }
}
function clipBlue(path,scene,t){inside(path,()=>scene.drawAt(t,true))}
function passHeadset(u,t){
 // The leading and trailing shutters never share unmasked character artwork.
 const entering=u<.50,seq=entering?first:last;
 const pos=entering?mix(-484,3120,pass(.07,.434,u)):mix(-135,3464,pass(.56,.955,u));
 if(entering&&pos<3020||!entering&&pos>-20){
  seq.drawAt(t);
  const a=entering?pos:pos-402;
  if(a+402>=0&&a<=3000)clipBlue(slash(a,a+402),seq,t)
 }
 if(entering?pos>=3010:pos<=-10)instrument(u);
 else if(entering?pos>0:pos<3000)inside(entering?slash(-10,pos):slash(pos,3010),()=>instrument(u));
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
 if(u<.36)bolts(s(.015,.32,u),kit.scene(0).fxX,kit.scene(0).fxY,C,s(.01,.13,u)*s(.36,.17,u));
 if(u>.73)bolts(s(.73,.99,u),948,854,C,s(.73,.84,u)*s(1,.84,u))
}
function returnRadio(u,t){
 if(u<.5){
   const e=pass(.065,.468,u),r=1450*e,env=s(.0,.105,u);
   const {cx:x,cy:y}=polarOrigin(u);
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
    if(r>54){g.save();g.globalAlpha=s(54,144,r);speedTicks(x,y,r+79,120,u*.88,20,C,P);g.restore()}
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
 if(clock<15)passHeadset(u,t);else returnRadio(u,t);
 g.restore()
}

return {prepare,drawAt,first,last};
}
