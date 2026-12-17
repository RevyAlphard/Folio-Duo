// 双幕适配层。只在换图或修改色板时生成位图缓存。
class DuoKit{
 constructor(project){this.project=project;this.images={};this.particles=true;this.paint=new WeakMap();this.sheets=new WeakMap();this.palette=''}
 scene(i){return this.project.scenes[i]}
 replaced(i){return !!this.images['hero'+i]}
 async load(project,previous=this.images){
  const images={};
  await Promise.all(Object.keys(project.assets).map(async key=>{
   const item=project.assets[key],old=previous[key];
   if(old&&old.item.url===item.url){images[key]=old;return}
   let img=await imageFor(item.url);
   // 标志在角标和转场间反复大幅缩放。使用同一张透明画布固定纹理采样。
   if(['logo','corporate','auxiliary'].includes(key)){
    const c=makeCanvas(img.width,img.height);
    c.getContext('2d',{willReadFrequently:false}).drawImage(img,0,0);img=c
   }
   const layer={img,item};
   if(key.startsWith('hero'))layer.bounds=activeBounds(img);
   if(key.startsWith('hero')||key.startsWith('bg'))layer.blue=blueprint(img);
   images[key]=layer;
  }));
  this.badges=images.logo||images.corporate||images.auxiliary?new WeakMap():null;
  this.corporateMatte=null;
  this.images=images;this.project=project;this.sync()
 }
 sync(){
  const {colors,text,design}=this.project;
  const fields=Object.keys(TITLES[design]);
  const signature=JSON.stringify(fields.map(k=>text[k]));
  if(signature!==this.lastText){
   this.lastText=signature;
   this.edits=Object.fromEntries(fields.map(k=>[k,text[k]!==TITLES[design][k]]));
   this.plates=new WeakMap();
  }
  const next=colors.join('').toLowerCase();
  if(next!==this.palette){this.palette=next;this.changed=next!==BASE[projectLayout(this.project)].join('');this.paint=new WeakMap()}
 }
 // @example-art
 plate(key,s){
  if(!this.plates.has(s.img))this.plates.set(s.img,duoEditPlate(this,key,s));
  let img=this.plates.get(s.img);
  if(this.changed){
   if(!this.paint.has(img))this.paint.set(img,duoRecolor(img,this.project.design,key,this.project.colors));
   img=this.paint.get(img)
  }
  if(this.project.design==='r'&&(key==='base'||key==='baseX'))this.corporateMatte=img;
  if(this.badges){
   if(!this.badges.has(img))this.badges.set(img,duoBadge(s,img,this.images,key));
   img=this.badges.get(img)
  }
  return img
 }
 // @end-example-art
 background(i,g,blue){
  // Ritsu's symbol and caption are printed into the same flat corner.
  // Erase each independently, sampling the current palette and wire pass.
  const b=this.images['bg'+i],matte=this.corporateMatte;
  const mark=matte&&this.images.corporate,caption=matte&&this.edits.corporateName;
  if(mark)g.drawImage(matte,Math.floor(matte.width*1740/1920),Math.floor(matte.height*78/1080),1,1,1740,54,94,50);
  if(caption)g.drawImage(matte,Math.floor(matte.width*1740/1920),Math.floor(matte.height*117/1080),1,1,1757,111,74,21);
  if(b){
   g.save();g.beginPath();g.rect(0,0,1920,1080);g.clip();
   fitImage(g,blue?b.blue:b.img,960,540,1920,1080,true);g.restore()
  }
  if(mark)fitImage(g,mark.img,1786.5,79,89,46);
  if(caption)duoCorporateName(g,this.project.text.corporateName,blue?'#0c172a':this.project.colors[0])
 }
 coord(i,xy){
  const s=this.scene(i),[x,y]=i?[500,603]:[515,575];
  if(!s.x&&!s.y&&!s.rotate&&!s.flip&&s.scale===1)return xy;
  const a=s.rotate*Math.PI/180,u=(xy[0]-x)*s.scale*(s.flip?-1:1),v=(xy[1]-y)*s.scale;
  return [x+s.x+u*Math.cos(a)-v*Math.sin(a),y+s.y+u*Math.sin(a)+v*Math.cos(a)]
 }
 actor(i,g,p,blue,k,paint){
  const r=projectLayout(this.project)!=='m',s=this.scene(i),user=this.images['hero'+i];
  const x=r?[1328.625,1301][i]:[515,500][i],y=r?[584.625,613.5][i]:[575,603][i];
  g.save();g.translate(x+s.x,y+s.y);g.rotate(s.rotate*Math.PI/180);g.scale((s.flip?-1:1)*s.scale,s.scale);g.translate(-x,-y);
  if(!user)paint();
  else{
   const [bx,by,bw,bh]=user.bounds,src=user.img;
   const factor=Math.min(1070/(src.width*bw),1120/(src.height*bh));
   const w=src.width*factor,h=src.height*factor,a=p*Math.PI*2;
   const sway=s.drift,breath=.0038*sway*Math.sin(a*4);
   const kick=Math.max(k.surge||0,k.splitIntensity||0),dx=sway*(Math.cos(a)-1)*4;
   const view=blue?(this.images['wire'+i]?.img||user.blue):src;
   // 保持重心在画面下缘，留出头顶的安全距离。
   g.translate(x+dx,1090+sway*Math.sin(2*a)*4);g.rotate(.004*sway*Math.sin(a));g.scale(1+breath,1+breath);
   const ox=-w*(bx+bw/2),oy=38-1090-h*by;
   if(kick>.03&&!blue){
    g.globalAlpha=.4*kick;g.drawImage(user.blue,ox+kick*18,oy-5*kick,w,h);g.globalAlpha=1;
   }
   g.drawImage(view,ox,oy,w,h);
   if(!blue&&this.images['blink'+i]){
    const peak=Math.max(...[1.48,4.65,8.65,11.53,14.29].map(t=>clamp((.14-Math.abs(t-p*15))/.079,0,1)));
    if(peak>0){g.globalAlpha=peak;g.drawImage(this.images['blink'+i].img,ox,oy,w,h)}
   }
  }
  g.restore()
 }
 logo(g,x,y,size){const mark=this.images.logo;if(!mark)return false;fitImage(g,mark.img,x,y,size,size);return true}
 insert(g,x,y,w,h,u){
  const asset=this.images.insert;if(!asset)return false;
  g.save();g.translate(x,y);g.rotate(.055*(u-.5));fitImage(g,asset.img,0,0,w,h);g.restore();return true
 }
 sprite(img,frames,p){
  if(!img||frames<=1)return img;
  let sheet=this.sheets.get(img);
  if(!sheet||sheet.n!==frames){sheet={n:frames,cache:[]};this.sheets.set(img,sheet)}
  const i=Math.floor(((p*6)%1)*frames),w=img.width/frames;
  if(!sheet.cache[i]){
   const c=makeCanvas(Math.max(1,Math.round(w)),img.height);
   c.getContext('2d').drawImage(img,w*i,0,w,c.height,0,0,c.width,c.height);sheet.cache[i]=c;
  }
  return sheet.cache[i]
 }
 effects(i,g,p,b,k,geo,images={},colors){
  if(!this.particles)return;
  const s=this.scene(i),fx=s.fx,media={};
  if(!SLOTS.some(x=>fx[x].enabled))return;
  for(const slot of SLOTS)media[slot]=this.sprite(this.images[slot]?.img||images[slot],fx[slot].frames,p);
  const [paper,ink,red,ice,petrol]=this.project.colors;
  const C=colors&&!this.changed?colors:{cyan:ice,pink:red,bright:paper,ink:b?paper:ink};
  const box=geo||{torch:{x:s.fxX,y:s.fxY},charRect:{y:11*Math.sin(p*2*Math.PI),h:1080},halo:{cx:477,cy:91,rx:164}};
  drawStudioFX(g,p,box,k,b,{fx},media,C)
 }
}
async function mountDuo(canvas,project,engine,pack,previous){
 const kit=new DuoKit(project),renderer=engine(canvas,pack,kit);
 await Promise.all([kit.load(project,previous),renderer.prepare()]);
 function draw(t,wire=false){kit.sync();renderer.drawAt(((t%30)+30)%30,wire)}
 // 在可见首帧之前建立粒子纹理采样与两套角色缓存。
 draw(2.58);draw(17.58);draw(0);
 if(project.design==='m'){
  // 等首帧提交给浏览器，再建立声纹叠加层的彩稿和蓝图采样。
  await new Promise(done=>{
   const timeout=setTimeout(done,160);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(timeout);done()}))
  });
  draw(1.45);draw(6.72);draw(0)
 }
 return {draw,kit,renderer,canvas}
}
