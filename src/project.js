// 斜映 · DUO  /  工程协议。坐标以 1920 × 1080 为基准。
const BASE = {
 r:['#e9e4da','#161b24','#c72e2a','#67e6f4','#074556'],
 m:['#f1ebde','#0b1c2b','#fa5248','#9af5e8','#125266'],
 b:['#f1eee7','#13212d','#db4238','#5acfc3','#0d5666']
};
const NAMES={b:['','']};
const TITLES = {
 b:{title:'',surname:'',local:'',project:'',number:'',team:'',teamLine:'',role:'',quote:'',track:'',country:'',grandPrix:'',year:''},
 // @example-art
 r:{title:'RITSU',surname:'MINASE',local:'水瀬 律',project:'APEX GHOST',number:'37',team:'SHIRANAMI',teamLine:'GRAND PRIX',corporateName:'白波精機',role:'SG–26',quote:'Check. One.',track:'SUZUKA',country:'JPN',grandPrix:'JAPANESE GRAND PRIX',year:'2026'},
 m:{title:'MAKI',surname:'SAEKI',local:'佐伯 真紀',project:'APEX GHOST',number:'37',team:'SHIRANAMI',teamLine:'GRAND PRIX',role:'LEAD RACE ENGINEER',quote:'Loud and clear, Ritsu.',track:'SILVERSTONE',country:'GBR',grandPrix:'',year:'2023',date:'08 JUL',session:'Q2'}
 // @end-example-art
};
// @example-art
NAMES.r=['半拍之间','把这一圈留下'];NAMES.m=['应答','笑话之后'];
// @end-example-art
const LAYOUT_TEXT={b:{},r:{corporateName:''},m:{date:'',session:''}};
const BLANK_LAYOUTS=Object.keys(LAYOUT_TEXT);
function projectLayout(q){return q.design==='b'?(q.layout||'b'):q.design}
function engineId(q,preview=false){
 if(q.design==='b')return projectLayout(q)==='b'?'b':'b'+q.layout;
 return q.design+(!preview&&q.width>1920?'4':'')
}
const SLOTS = ['arc','spark','star'];
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
const swatch=(v)=>/^#[a-f0-9]{6}$/i.test(v);
function newProject(design='r',layout=design){
 if(design!=='b')layout=design;
 if(!BLANK_LAYOUTS.includes(layout))throw Error('空白项目版式应为 b、r 或 m');
 const r=layout==='r',bare=layout==='b';
 return {format:'Folio-Duo/1',textLayout:2,design,...(design==='b'?{layout,layoutPrefs:{}}:{}),
  name:'',width:1920,fps:60,colors:[...BASE[layout]],text:{...TITLES[design],...(design==='b'?LAYOUT_TEXT[layout]:{})},
  cut:[1.8,1.8],wave:!r,signal:!bare, motion:{camera:1,surge:true,sweep:true,split:true,reverse:true},
  scenes:[0,1].map(i=>({name:NAMES[design][i],x:0,y:0,scale:1,rotate:0,flip:false,prop:!bare,front:!bare,
    fxX:(r?[849,874]:[385,948])[i],fxY:(r?[370,277]:[311,854])[i],drift:1,
    fx:{
     arc:{enabled:r,size:r?(i?.65:.79):.65,count:1,frames:1,tint:false},
     spark:{enabled:r,size:1.1,count:10,frames:1,tint:false},
     star:{enabled:r,size:i?.83:.94,count:i?2:3,frames:1,tint:false}
    }})),assets:{}};
}
// Media and shared text stay on the project. Keep layout-specific fields
// with their layout while another one is active.
function layoutPrefs(q){
 const local=Object.fromEntries(Object.keys(LAYOUT_TEXT[q.layout]).map(k=>[k,q.text[k]]));
 return {...local,
  wave:q.wave,signal:q.signal,scenes:q.scenes.map(({prop,front,fxX,fxY,fx})=>({
  prop,front,fxX,fxY,fx:Object.fromEntries(SLOTS.map(k=>{
   const {enabled,count,size}=fx[k];return [k,{enabled,count,size}]
  }))
 }))}
}
function switchLayout(q,layout){
 if(q.design!=='b'||!BLANK_LAYOUTS.includes(layout)||q.layout===layout)return;
 const old=projectLayout(q),defaults=newProject('b',layout);
 const saved=q.layoutPrefs[layout],next=saved||layoutPrefs(defaults);
 q.layoutPrefs[old]=layoutPrefs(q);
 delete q.layoutPrefs[layout];
 if(q.colors.join('').toLowerCase()===BASE[old].join(''))q.colors=defaults.colors;
 q.layout=layout;q.wave=next.wave;q.signal=next.signal;
 for(const key of Object.keys(LAYOUT_TEXT[old]))delete q.text[key];
 for(const key of Object.keys(LAYOUT_TEXT[layout]))q.text[key]=next[key]??'';
 for(const [i,scene] of q.scenes.entries()){
  const {fx,...layers}=next.scenes[i];Object.assign(scene,layers);
  for(const k of SLOTS)if(saved||!q.assets[k])Object.assign(scene.fx[k],fx[k])
 }
}
const ASSET_NAMES = ['hero0','hero1','wire0','wire1','blink0','blink1','bg0','bg1','logo','corporate','auxiliary','insert',...SLOTS];
function validate(src){
 if(src?.format!=='Folio-Duo/1'||!['r','m','b'].includes(src.design))throw Error('请选择本工作室保存的双幕工程或导出的壁纸 HTML');
 const out=newProject(src.design,src.layout);
 const bounds={x:[-1920,1920],y:[-1080,1080],fxX:[0,1920],fxY:[0,1080],camera:[0,1.5],rotate:[-45,45],scale:[.25,2.5],drift:[0,2],count:[1,48],size:[.15,3],frames:[1,32]};
 function pick(to,from){
  for(const k of Object.keys(to)){
   const v=from?.[k];
   if(v===undefined)continue;
   if(typeof to[k]==='object')pick(to[k],v);
   else if(typeof to[k]==='number' && Number.isFinite(v)){
    to[k]=clamp(v,...(bounds[k]||[0,4096]));
    if(k==='count'||k==='frames')to[k]=Math.round(to[k])
   }else if(typeof to[k]==='boolean'&&typeof v==='boolean')to[k]=v;
   else if(typeof to[k]==='string'&&typeof v==='string')to[k]=Array.from(v).slice(0,k==='number'?3:60).join('')
  }
 }
 pick(out,src);
 if(out.design==='b'){
  for(const key of BLANK_LAYOUTS){
   if(key===out.layout||!src.layoutPrefs?.[key])continue;
   const prefs=layoutPrefs(newProject('b',key));
   pick(prefs,src.layoutPrefs[key]);out.layoutPrefs[key]=prefs
  }
 }
 // @example-art
 // 旧版三个输入框的初始值与原画不一致。只迁移仍为原初始值的字段。
 if(src.design==='r'&&src.textLayout===undefined){
  const legacy={local:'水濑 律',role:'SG-26',quote:'今の一周を残して。'};
  for(const k of Object.keys(legacy))if(out.text[k]===legacy[k])out.text[k]=TITLES.r[k]
 }
 // @end-example-art
 out.textLayout=2;
 if(![1280,1920,2560,3840].includes(out.width)||![30,60].includes(out.fps)||!out.colors.every(swatch))throw Error('工程里有无效的输出规格或色值');
 out.cut=out.cut.map(v=>clamp(v,1,2.4));
 for(const k of ASSET_NAMES){
  const item=src.assets?.[k];if(!item)continue;
  if(typeof item.url!=='string'||!/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(item.url))throw Error('工程图片格式无效');
  out.assets[k]={url:item.url,name:String(item.name||k).slice(0,96)}
 }
 return out;
}
function readDuo(str){
 const tag='<script type="application/json" id="duo-project">',at=str.indexOf(tag);
 if(at!==-1)str=str.slice(at+tag.length,str.indexOf('</scr'+'ipt>',at));
 let src;try{src=JSON.parse(str)}catch{throw Error('无法读取该文件，请选择双幕工程或已导出的双幕 HTML')}
 return validate(src);
}
const serialize=src=>JSON.stringify(src).replaceAll('<','\\u003c');
const makeCanvas=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
async function imageFor(url){
 const img=new Image();img.src=url;await img.decode();
 if(!img.width||img.width*img.height>32000000)throw Error('请使用 3200 万像素以内的图片');
 return typeof createImageBitmap==='function'?createImageBitmap(img):img;
}
function fitImage(g,img,x,y,w,h,cover=false){
 const f=(cover?Math.max:Math.min)(w/img.width,h/img.height);
 const dx=f*img.width,dy=f*img.height;
 g.drawImage(img,x-dx*.5,y-dy*.5,dx,dy);
}
function activeBounds(img){
 const f=240/Math.max(img.width,img.height),w=Math.max(1,Math.round(img.width*f)),h=Math.max(1,Math.round(img.height*f));
 const g=makeCanvas(w,h).getContext('2d');g.drawImage(img,0,0,w,h);
 const d=g.getImageData(0,0,w,h).data;
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[4*(w*y+x)+3]>28){
  x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)
 }
 if(x1<0)throw Error('立绘没有可见像素');
 return [x0/w,y0/h,(x1+1-x0)/w,(y1+1-y0)/h];
}
// 一次性提取明暗边界与透明轮廓。与用户上传的精描蓝图共用同一设计框。
function blueprint(img){
 const f=Math.min(1,2440/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*f)),h=Math.max(1,Math.round(img.height*f));
 const c=makeCanvas(w,h),g=c.getContext('2d');g.drawImage(img,0,0,w,h);
 const pixels=g.getImageData(0,0,w,h),d=pixels.data,b=new Float32Array(w*h),a=new Uint8Array(w*h);
 for(let i=0;i<b.length;i++){const j=i*4;a[i]=d[j+3];b[i]=(.24*d[j]+.64*d[j+1]+.12*d[j+2])*(a[i]/255)}
 for(let i=0;i<b.length;i++){
  const j=i*4,x=i%w,L=x?i-1:i,R=x<w-1?i+1:i,U=i>=w?i-w:i,B=i<b.length-w?i+w:i;
  const dx=(b[R]-b[L])*2+b[U+R-i]-b[U+L-i]+b[B+R-i]-b[B+L-i];
  const dy=(b[B]-b[U])*2+b[B+R-i]-b[U+R-i]+b[B+L-i]-b[U+L-i];
  const edge=Math.max(Math.abs(a[L]-a[R]),Math.abs(a[U]-a[B]))/130;
  const line=clamp(Math.max(edge,(Math.sqrt(dx*dx+dy*dy)-41)/192),0,1);
  const k=Math.floor(b[i]/39);
  d[j]=6+k*2+line*124;d[j+1]=25+k*9+line*187;d[j+2]=44+k*10+line*182;
  d[j+3]=Math.max(a[i],Math.min(245,edge*190));
 }
 g.putImageData(pixels,0,0);return c;
}
