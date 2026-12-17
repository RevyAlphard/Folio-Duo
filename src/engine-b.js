// 空白工程不读取预设图包。镜头、标志和文字只引用当前工程的内容。
window.engine_b=function(canvas,pack,kit){
 const g=canvas.getContext('2d',{alpha:false}),W=1920,H=1080,tau=2*Math.PI;
 const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const pulse=(t,a,b,c)=>ease((t-a)/(b-a))*ease((c-t)/(c-b));
 let paper,ink,red,ice,teal;

 function rect(x,y,w,h,color){
  g.fillStyle=color;g.fillRect(x,y,w,h)
 }
 function logo(key,x,y,w,h){
  const src=kit.images[key]?.img;
  if(src)fitImage(g,src,x,y,w,h)
 }
 // 每个输入框独占一块位置，清空其余栏不会导致相邻项目重排。
 function word(key,box,y,size,color,gap=0,font='sans',weight=700,align='left',skew=0){
  const value=kit.project.text[key];if(!value?.trim())return;
  const x=align==='center'?(box[0]+box[2])*.5:align==='right'?box[2]:box[0];
  duoText(g,box,value,x,y,size,color,gap,font,weight,align,skew)
 }
 function header(color,sub,badge=true){
  if(badge)logo('logo',124,103,96,100);
  word('team',[194,46,752,108],100,47,color,-1.5,'black',900,'left',-11);
  word('teamLine',[195,111,752,153],139,20,sub,7,'black',900);
  logo('corporate',1732,100,224,98)
 }
 function nameplate(color,accent,sub,hit){
  word('project',[77,240,426,304],292,26,color,8,'black',900);
  word('local',[442,240,747,304],293,32,sub,4,'jp',800,'right');
  if(kit.project.text.title.trim()){
   const title=c=>word('title',[74,309,752,494],473,194,c,1,'black',900);
   title(color);
   g.save();g.beginPath();
   g.moveTo(70,318);g.lineTo(760,316);g.lineTo(760,344+22*hit);g.lineTo(70,397+22*hit);
   g.closePath();g.clip();title(accent);g.restore()
  }
  word('surname',[77,500,453,576],557,56,accent,10,'black',900);
  word('role',[470,504,747,575],554,23,color,3,'mono',700,'right');
  word('track',[77,602,744,662],642,21,sub,4,'mono')
 }
 function number(x,y,h,col){
  const v=kit.project.text.number.trim();if(!v)return;
  const width=h*(.89*Math.min(3,Array.from(v).length)+.23);
  duoNumber(g,v,x-width,y,width,h,col)
 }

 // 用斜向带控制扫描和转场。反向遮罩仅镜像裁切边界，画面和标志保持正向。
 function band(l,r,reverse,color){
  const x=a=>reverse?W-a:a;
  g.beginPath();g.moveTo(x(l+360),0);g.lineTo(x(r+360),0);
  g.lineTo(x(r-360),H);g.lineTo(x(l-360),H);g.closePath();
  if(color){g.fillStyle=color;g.fill()}else g.clip()
 }
 function dial(x,y,r,a,c,accent){
  g.save();g.translate(x,y);g.rotate(a);
  g.strokeStyle=c;g.lineWidth=1.6;
  for(const k of [.91,1,1.065]){
   g.beginPath();g.arc(0,0,r*k,0,tau);g.stroke()
  }
  for(let i=0;i<120;i++){
   const len=i%10===0?28:i%5===0?17:7;
   rect(r-len-3,-1,len,i%10===0?5:1.5,i%10===0?accent:c);
   g.rotate(tau/120)
  }
  g.lineWidth=8;g.strokeStyle=accent;
  for(const start of [0,Math.PI]){
   g.beginPath();g.arc(0,0,r*1.04,start,start+.39);g.stroke()
  }
  g.restore()
 }
 function geometry(i,a,c,highlight){
  g.save();g.globalAlpha=.14;g.strokeStyle=c;g.lineWidth=1;g.beginPath();
  for(let x=80;x<W;x+=80){g.moveTo(x,0);g.lineTo(x,H)}
  for(let y=60;y<H;y+=80){g.moveTo(0,y);g.lineTo(W,y)}
  g.stroke();
  g.globalAlpha=.23;band(1100,1590,false,highlight);
  g.globalAlpha=.77;
  dial(1320,541,462,i?-a:a,c,highlight);
  g.restore();
  rect(79,585,663,2,c);rect(79+437*(.5-.5*Math.cos(a*3)),583,226,6,highlight);
  for(let j=0;j<6;j++)rect(80+16*j,989,9,9,j<i+2?highlight:c)
 }
 function front(a,c,accent){
  const q=1682+10*Math.sin(3*a);
  band(q-80,q-69,false,accent);band(q-62,q-25,false,c);band(q-21,q-16,false,accent);
  band(q,2360,false,c)
 }
 function scene(i,t,blue,kin){
  const s=kit.scene(i),p=t/15,a=tau*p;
  const field=blue?ink:paper,c=blue?paper:ink,accent=blue?ice:red,sub=blue?ice:teal;
  rect(-36,-36,W+72,H+72,field);
  kit.background(i,g,blue);
  if(s.prop)geometry(i,a,c,accent);
  if(kit.replaced(i))kit.actor(i,g,p,blue,kin);
  if(s.front)front(a,c,accent);
  header(c,sub);nameplate(c,accent,sub,kin.surge);
  logo('auxiliary',203,788,248,88);
  word('quote',[78,842,750,948],912,34,c,1.4,'mono');
  number(1843,851,114,s.front?field:c);
  kit.effects(i,g,p,blue,kin)
 }
 function exposure(i,t,wire){
  const m=kit.project.motion;
  const surge=m.surge?pulse(t,2.13,2.58,3.51):0;
  const splitIntensity=m.split?pulse(t,9.32,9.9,10.9):0;
  const kin={surge,splitIntensity};
  const z=1+m.camera*(.003*(1-Math.cos(2*tau*t/15))+.022*surge+.009*splitIntensity);
  g.save();
  g.translate(W/2+8*m.camera*surge*Math.sin(t*47),H/2+5*m.camera*surge*Math.cos(t*38));
  g.scale(z,z);g.translate(-W/2,-H/2);
  scene(i,t,wire,kin);
  if(!wire&&splitIntensity>0){
   g.save();g.beginPath();
   for(const y of [370,483,688])g.rect(-40,y,W+80,46*splitIntensity);
   g.clip();g.translate(-25*splitIntensity,0);scene(i,t,true,kin);g.restore()
  }
  const reverse=t>=12,u=reverse?(t-12)/1.95:(t-5.25)/3;
  if(!wire&&u>0&&u<1&&(reverse?m.reverse:m.sweep)){
   const x=-1140+4200*ease(u),half=680;
   g.save();band(x-half,x+half,reverse);scene(i,t,true,kin);g.restore();
   for(const line of [x-half,x+half]){
    band(line-4,line+4,reverse,ice);band(line+10,line+13,reverse,red)
   }
  }
  g.restore()
 }
 function outgoing(u){
  rect(0,0,W,H,ink);
  g.save();g.globalAlpha=.48;
  band(1380,2500,false,teal);dial(1322,534,359,u*tau*.31,paper,ice);
  g.restore();
  header(paper,ice);nameplate(paper,ice,ice,0);
  number(408,701,115,red);
  logo('auxiliary',204,946,248,90);
  kit.insert(g,1330,539,1100,733,u)
 }
 function returning(u){
  rect(0,0,W,H,paper);
  const a=tau*u;
  header(ink,teal,false);
  logo('auxiliary',204,946,248,90);
  word('track',[1360,923,1840,1000],975,25,teal,5,'mono',700,'right');
  word('quote',[386,916,1334,1004],970,34,ink,1.6,'mono',700,'center');
  g.save();g.globalAlpha=.72;
  dial(960,534,320,-a*.36,ink,red);g.restore();
  for(let j=0;j<2;j++){
   const direction=j?1:-1;
   const color=kit.project.wave?(j?teal:red):(j?red:teal);
   for(let k=0;k<=64;k++){
    const t=k/64;
    const envelope=Math.sin(Math.PI*t)*(.68+.32*Math.cos(11*t-3*a));
    const h=4+envelope*(64+52*Math.sin(43*t+a*5+j)+34*Math.cos(75*t-6*a));
    rect(957+direction*(371+k*8),534-Math.abs(h),6,2*Math.abs(h),color)
   }
  }
  kit.logo(g,960,534,365)
 }
 function drawAt(seconds,wire=false){
  const q=kit.project,i=seconds<15?0:1,t=seconds%15;
  [paper,ink,red,ice,teal]=q.colors;
  g.save();g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  const filled=Object.keys(kit.images).length||Object.values(q.text).some(v=>v.trim())||
    q.scenes.some(s=>s.prop||s.front||SLOTS.some(key=>s.fx[key].enabled));
  const u=(t-14.98+q.cut[i])/q.cut[i];
  if(!filled)rect(0,0,W,H,paper);
  else if(wire||u<=0)exposure(i,t,wire);
  else if(u>=1)exposure(1-i,t,false);
  else{
   // 在幕交界前已经露出下一幕，15 秒处自然接回相同的周期相位。
   const start=-450,end=2370,reverse=!!i;
   const edge=p=>start+(end-start)*ease(p/.31);
   const l=edge(u-.69),r=edge(u);
   if(r<end||l>start)exposure(u<.5?i:1-i,t,false);
   g.save();band(l,r,reverse);
   if(i)returning(u);else outgoing(u);
   g.restore();
   for(const x of [l,r]){
    band(x-30,x-9,reverse,red);band(x-5,x+2,reverse,ice);band(x+7,x+11,reverse,teal)
   }
  }
  g.restore()
 }
 return {first:{},last:{},prepare:async()=>{},drawAt}
};
