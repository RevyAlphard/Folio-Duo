'use strict';
(()=>{
const $=sel=>document.querySelector(sel),$$=sel=>[...document.querySelectorAll(sel)],by=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3c-1 .7-2 1.2-2 2.7M12 17v.3',
 folder:'M3 19V5h6l3 3h8v3M3 19h16l3-8H6Z',save:'M3 3h14l4 4v14H3ZM8 3v6h8V3M7 21v-8h10v8',
 download:'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',redo:'M15 5l6 6-6 6m6-6H10q-7 0-7 8',
 wire:'M12 2 22 8v9l-10 5L2 17V8ZM2 8l10 5 10-5M12 13v9M7 5l10 5',full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3m4 4 3 3-3 3M9 19l3 3 3-3M5 9l-3 3 3 3',
 target:'M20 12a8 8 0 1 1-16 0a8 8 0 1 1 16 0M12 1v6m0 10v6M1 12h6m10 0h6M11 12h2',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',palette:'M12 2C0 2-2 20 11 22c9 0-1-6 6-7q5 0 5-5c0-4-5-8-10-8M7 11h.4M10 7h.4M15 7h.4M18 11h.4',
 spark:'M10 3q0 10 9 10-9 0-9 9 0-9-9-9 9 0 9-10ZM19 2v6m-3-3h6',cut:'M3 5h12L3 19Zm18 14H9L21 5Z',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 play:'M7 4l13 8-13 8Z',pause:'M6 5h4v14H6Zm8 0h4v14h-4Z',close:'M5 5l14 14M5 19 19 5',image:'M3 4h18v16H3ZM3 16l5-5 4 4 3-3 6 6M15 8h1',flip:'M12 2v20M9 5 2 19h7ZM15 5l7 14h-7Z',reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',copy:'M9 9h12v12H9ZM15 6V3H3v12h3'};
const icon=k=>'<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>';
$$('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)));
const board=$('#stage'),panel=$('#inspector'),modal=$('#modal'),thumbs=JSON.parse($('#thumbs').textContent);
const presets={r:newProject('r'),m:newProject('m'),b:newProject('b')},engines={},history={r:[[],[]],m:[[],[]],b:[[],[]]};
const marks=JSON.parse($('#marks').textContent);
const blankThumb=makeCanvas(16,9);blankThumb.getContext('2d').fillStyle=BASE.b[0];blankThumb.getContext('2d').fillRect(0,0,16,9);
thumbs.b=Array(4).fill(blankThumb.toDataURL());
let p=presets.r,cam=0,tab='scene',tool='move',blue=false,playing=false,point=0,start=0,last=0,speed=1,id=0,app=null,busy=false,toastId=0,drag=null;
let seg=-1,groupKey='',groupAt=0;
let previewTimer=0,thumbsDirty=false;
function scheduleThumbs(now=false){
 clearTimeout(previewTimer);thumbsDirty=true;
 function render(){
  if(playing||busy||!app||drag)return;
  const c=makeCanvas(336,189),g=c.getContext('2d',{willReadFrequently:true});
  const times=[0,14.98-p.cut[0]/2,15,29.98-p.cut[1]/2];
  try{
   $$('#strip img').forEach((el,i)=>{
    app.draw(times[i]);g.drawImage(board,0,0,c.width,c.height);
    el.src=thumbs[p.design][i]=c.toDataURL('image/webp',.89)
   });
   thumbsDirty=false
  }finally{app.draw(point,blue)}
 }
 if(now===true)render();else previewTimer=setTimeout(render,400)
}
const scene=()=>p.scenes[cam],def=()=>newProject(p.design,p.layout);
const raceFields={country:'国家缩写',grandPrix:'大奖赛名称',year:'年份'};
const which=(q=p)=>q.design==='r'?'水濑律':q.design==='m'?'佐伯真纪':q.name.trim()||'空白项目';
function nameTab(){
 const name=which(presets.b);
 $('#blankName').textContent=name;
 $('#blankName').parentElement.title=name;
 $('#rename').hidden=p.design!=='b'
}
const clone=q=>({...q,colors:[...q.colors],assets:{...q.assets},text:{...q.text},cut:[...q.cut],motion:{...q.motion},scenes:structuredClone(q.scenes),
 ...(q.layoutPrefs?{layoutPrefs:structuredClone(q.layoutPrefs)}:{})});
const pathGet=key=>key.split('.').reduce((o,k)=>o[k],p);
function set(key,v){const a=key.split('.'),k=a.pop();a.reduce((o,k)=>o[k],p)[k]=v}
function toast(msg){clearTimeout(toastId);$('#toast').textContent=msg;$('#toast').hidden=false;toastId=setTimeout(()=>$('#toast').hidden=true,3600)}
function err(e){console.error(e);toast(e.message||String(e))}
function active(e,b){e.classList.toggle('active',!!b);e.setAttribute('aria-pressed',String(!!b))}
function historyUI(){const [u,r]=history[p.design];$('#undo').disabled=!u.length;$('#redo').disabled=!r.length}
function mark(key=''){
 const now=performance.now(),[undo,redo]=history[p.design];
 if(!key||key!==groupKey||now-groupAt>650){undo.push(clone(p));if(undo.length>25)undo.shift()}
 groupKey=key;groupAt=now;redo.length=0;historyUI();scheduleThumbs()
}
function block(status,msg='正在准备图层…'){busy=status;$('#loading').hidden=!status;$('#loading span').textContent=msg;$('header').inert=status;$('aside').inert=status;$('#transport').inert=status;$('.toprow').inert=status;$('.tools').inert=status}
const clock=()=>playing?(point+(performance.now()-start)*speed/1000)%30:point;
function draw(t=clock()){
 if(!app||busy)return;
 app.draw(t,blue);
 $('#seek').value=t;$('#now').textContent=t.toFixed(2).padStart(5,'0');
 const phase=t<15?0:2,now=phase+Number((t%15)>=14.98-p.cut[phase/2]);
 if(now!==seg){seg=now;$$('#strip button').forEach((b,i)=>active(b,i===now))}
 const target=$('#target');
 target.hidden=tool!=='point'||Math.floor(t/15)!==cam||now%2===1;
 $('#emptyGuide').hidden=projectLayout(p)!=='b'||playing||tool==='point'||now%2===1||!!p.assets['hero'+cam]||!!p.assets['bg'+cam]||
  scene().prop||scene().front||['logo','corporate','auxiliary'].some(key=>p.assets[key])||
  SLOTS.some(key=>scene().fx[key].enabled)||Object.entries(p.text).some(([key,value])=>!(key in raceFields)&&value.trim());
 target.style.left=(scene().fxX/19.2)+'%';target.style.top=(scene().fxY/10.8)+'%';
}
function step(now){
 if(!playing)return;
 if(now-last>=1000/p.fps-1){draw();last=now}
 id=requestAnimationFrame(step)
}
function pause(){
 cancelAnimationFrame(id);point=clock();playing=false;
 if(thumbsDirty)scheduleThumbs();
 $('#play').innerHTML=icon('play');$('#play').title='播放 · 空格';$('#play').setAttribute('aria-label','播放')
}
function play(){
 if(busy)return;
 if(playing){pause();const i=+(point>=15&&point<30);if(i!==cam){cam=i;inspect(true)}draw();return}
 if(blue){blue=false;active($('#blue'),false)}
 if(point>=30)point=0;
 start=performance.now();playing=true;$('#play').innerHTML=icon('pause');$('#play').title='暂停 · 空格';$('#play').setAttribute('aria-label','暂停');id=requestAnimationFrame(step)
}
function at(t,wire=false){
 pause();point=clamp(t,0,30);blue=wire;active($('#blue'),blue);draw()
}
function jump(i,t,wire=false){
 const changed=cam!==i;cam=i;at(t,wire);
 if(changed&&['scene','fx'].includes(tab))inspect()
}
function select(i){jump(i,i*15);inspect()}
function pin(){if(playing||point<cam*15||point>=cam*15+14.98-p.cut[cam])at(cam*15,blue)}
function chooseTool(value){
 tool=value;active($('#move'),tool==='move');active($('#locate'),tool==='point');board.classList.toggle('point',tool==='point');
 $('#cue').textContent=tool==='move'?'拖动立绘调整位置，拖入图片可替换':'点击画面放置特效';
 if(tool==='point')pin();draw()
}
function updateLayout(){
 $$('[data-design]').forEach(el=>active(el,p.design===el.dataset.design));
 nameTab();
 $('#spec').textContent=p.width+' × '+p.width*9/16+'　'+p.fps+' FPS';
 const titles=[sceneName(0),p.design==='b'?layouts[p.layout].out:p.design==='r'?'赛车蓝图':'耳机遥测',sceneName(1),p.design==='b'?layouts[p.layout].back:'无线电回环'];
 $('#strip').innerHTML=thumbs[p.design].map((u,i)=>'<button data-jump="'+i+'" title="定位到'+esc(titles[i])+'"><img alt="" src="'+u+'"><span>'+esc(titles[i])+'<small>'+['A　00.00','A → B　'+(14.98-p.cut[0]).toFixed(2),'B　15.00','B → A　'+(29.98-p.cut[1]).toFixed(2)][i]+'</small></span></button>').join('');
 $('#mark').innerHTML=[0,1].map(i=>[['surge',1.95,1.95],['sweep',5.25,3],['split',9.3,1.65],['reverse',12,1.95],['pass',14.98-p.cut[i],p.cut[i]]].map(([k,a,w])=>k!=='pass'&&!p.motion[k]?'':'<i class="'+k+'" style="left:'+(15*i+a)/.3+'%;width:'+w/.3+'%"></i>').join('')).join('');
 seg=-1;historyUI()
}
const sceneName=i=>p.scenes[i].name||('镜头 '+(i?'B':'A'));
async function install(project,t=0,keep=false){
 if(busy)return;
 pause();block(true,'正在加载'+which(project)+'…');
 try{
  const design=project.design,key=engineId(project,true);
  let next=engines[design];
  if(!next||next.engineKey!==key){
   await new Promise(r=>setTimeout(r,25));
   // Blank layouts keep their own renderer but reuse decoded user media.
   next=await mountDuo(board,project,window['engine_'+key],JSON.parse(by('pack-'+key).textContent),next?.kit.images);
   next.engineKey=key;engines[design]=next
  }else await next.kit.load(project);
  app=next;p=presets[design]=project;groupKey='';
  if(!keep){cam=0;tab='scene';blue=false;tool='move'}
  block(false);updateLayout();inspect(keep);at(t,blue);chooseTool(tool);scheduleThumbs(design==='b');
 }catch(e){block(false);err(e);if(app)draw();else $('#cue').textContent='载入失败，请刷新重试'}
}
async function recall(i){
 const pair=history[p.design];if(!pair[i].length||busy)return;
 const q=pair[i].pop();pair[1-i].push(clone(p));groupKey='';
 await install(q,clock(),true);
}
function section(title,content,extra=''){return '<section class="block"><div class="head"><h3>'+title+'</h3>'+extra+'</div>'+content+'</section>'}
const link=(label,action)=>'<button class="link" data-do="'+action+'">'+label+'</button>';
const btn=(label,action,g='')=>'<button class="small outline" data-do="'+action+'">'+(g?icon(g):'')+label+'</button>';
function field(label,key,limit=24){return '<label class="field"><span>'+label+'</span><input type="text" maxlength="'+limit+'" data-key="'+key+'" value="'+esc(pathGet(key))+'"></label>'}
const tick=(label,key)=>'<label class="tick">'+label+'<input type="checkbox" data-key="'+key+'" '+(pathGet(key)?'checked':'')+'></label>';
function fmt(v,unit){return unit==='%'?Math.round(v*100)+'%':unit==='s'?v.toFixed(2)+' s':unit==='×'?v.toFixed(2)+'×':v+unit}
function slide(label,key,min,max,step=1,unit=''){
 const v=pathGet(key);return '<label class="setting"><span>'+label+'</span><input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" data-unit="'+unit+'" style="--fill:'+100*(v-min)/(max-min)+'%"><output>'+fmt(v,unit)+'</output></label>'
}
function file(key,label,sub='',fallback=''){
 const item=p.assets[key],mark=p.design!=='b'&&marks[key],src=item?.url||fallback||mark;
 const clear=p.design==='b'?'移除图片':'恢复默认素材';
 return '<div class="file '+(key.startsWith('hero')?'hero':'')+'" data-drop="'+key+'" title="拖放图片到此栏">'+
 (src?'<img class="'+(!item&&mark?'default-mark':'')+'" src="'+src+'" alt="" draggable="false">':'<div class="empty">'+icon('image')+'</div>')+
 '<div class="spacer"><strong>'+esc(label)+'</strong><small>'+esc(item?.name||sub||'点击上传或拖入图片')+'</small></div><button class="outline small" data-file="'+key+'">'+(src?'替换':'上传')+'</button>'+
 (item?'<button class="icon" title="'+clear+'" aria-label="'+clear+' · '+esc(label)+'" data-clear="'+key+'">'+icon(p.design==='b'?'close':'reset')+'</button>':'')+'</div>'
}
const switcher=()=>'<div class="group">'+[0,1].map(i=>'<button class="'+(i===cam?'active':'')+'" data-cam="'+i+'">'+(p.scenes[i].name?(i?'B':'A')+'　':'')+esc(sceneName(i))+'</button>').join('')+'</div>';
const note=str=>'<p class="note">'+str+'</p>';
const actions=(...a)=>'<div class="actions">'+a.join('')+'</div>';
const options=(key,array,v)=>'<div class="group">'+array.map(([x,t])=>'<button data-opt="'+key+'" data-val="'+x+'" class="'+(x===v?'active':'')+'">'+t+'</button>').join('')+'</div>';
const schemes=[['原版',null],['霓虹',['#f5f2ed','#191a33','#584bc3','#3ae1ef','#b3278b']],['松石',['#f3eadc','#102c32','#087a73','#98f5d6','#bb4d30']],['暮樱',['#fff1e9','#2b1d30','#a43560','#ffc68b','#633456']]];
const fxNames={arc:'中心光效',spark:'飞散粒子',star:'悬浮星芒'};
const layouts={
 b:{name:'自由画布',out:'去程转场',back:'回程转场',desc:'从纯色画布开始。切换版式会保留已添加的文字和图片。'},
 r:{name:'水濑律',out:'斜向扫入',back:'电台回环',desc:'左侧标题，右侧立绘。机械转盘与斜向扫入，回程切到无线电波形。'},
 m:{name:'佐伯真纪',out:'反向斜切',back:'方格回环',desc:'左侧立绘，右侧标题。遥测曲线与反向斜切，回程切到方格笔记纸。'}
};
// The thumbnails are diagrams of the composition, never crops from a preset.
const layoutArt={
 b:'<rect width="160" height="90" fill="#f1eee7"/><path d="M22 32V17H42M118 17H138V32M22 58V73H42M118 73H138V58" fill="none" stroke="#a5a9aa" stroke-width="2.5"/><path d="M68 45H92M80 33V57" stroke="#91999d" stroke-width="3"/>',
 r:'<rect width="160" height="90" fill="#e9e4da"/><path d="M0 71H38L19 90H0Z M83 0H99L76 23V7Z" fill="#c72e2a"/><circle cx="111" cy="44" r="44" stroke="#185e6a" fill="none" stroke-dasharray="1 3" stroke-width="4"/><circle cx="111" cy="44" r="40" fill="#c72e2a"/><path d="M113 90L160 43V90" fill="#074556"/><path d="M128 90L160 58V63L133 90Z" fill="#66d1d7"/><path d="M12 26H37V29H12ZM12 33H62V44H12ZM12 57H61V58H12Z" fill="#161b24"/><path d="M12 48H41V52H12Z" fill="#c72e2a"/>',
 m:'<rect width="160" height="90" fill="#122430"/><path d="M0 0H42L132 90H0Z" fill="#105867"/><path d="M0 15H57M0 30H72M0 45H87M0 60H102M0 75H117M15 0V90M30 0V90M45 3V90M60 18V90M75 33V90M90 48V90" stroke="#96f3e9" stroke-opacity=".25"/><path d="M42 0L132 90M0 36L12 32L19 47L24 40L28 62L34 49L42 48L61 27" stroke="#97eee1" stroke-width="2" fill="none"/><path d="M50 0L140 90" stroke="#fa5248" stroke-width="2"/><path d="M94 20H120V23H94ZM94 27H148V38H94ZM94 52H148V53H94Z" fill="#f1ebde"/><path d="M94 42H122V46H94Z" fill="#97eee1"/>'
};
function layoutPicker(compact=false){
 const buttons=BLANK_LAYOUTS.map(k=>'<button data-layout="'+k+'" aria-pressed="'+(p.layout===k)+'" title="'+layouts[k].desc+'">'+
  (compact?'':'<svg aria-hidden="true" viewBox="0 0 160 90">'+layoutArt[k]+'</svg>')+'<span>'+layouts[k].name+'</span></button>').join('');
 return '<div class="layout-picker'+(compact?' compact':'')+'" role="group" aria-label="版式选择">'+buttons+'</div>'+
  note(compact?'版式同时控制两幕的构图、动效与转场。':layouts[p.layout].desc)
}
function inspect(stay=false){
 const scroll=stay?panel.scrollTop:0,k='scenes.'+cam+'.',s=scene(),style=projectLayout(p),r=style==='r',blank=p.design==='b',own=!!p.assets['hero'+cam];
 $$('[data-tab]').forEach(el=>active(el,el.dataset.tab===tab));
 let html='';
 if(tab==='scene'){
  const rig=cam?app.renderer.last:app.renderer.first;
  const src=(rig.TA?.ritsu||rig.A?.portrait)?.img;
  let preview='';
  if(!own&&src){const c=makeCanvas(154,Math.round(154*src.height/src.width));c.getContext('2d').drawImage(src,0,0,c.width,c.height);preview=c.toDataURL('image/webp',.87)}
  if(blank)html+=section('项目设置',field('项目名称','name',30)+'<div class="layout-title">版式选择</div>'+layoutPicker());
  html+=section('双幕立绘',switcher()+file('hero'+cam,own?'自定义立绘':blank?'立绘 '+(cam?'B':'A'):which()+' · '+NAMES[p.design][cam],blank?'拖入透明 PNG 或 WebP':'内置分层动作',preview)+
   (own?file('wire'+cam,'蓝图立绘','留空自动生成')+file('blink'+cam,'闭眼立绘','可选，同尺寸、同位置')+note('建议使用透明 PNG。闭眼图需包含整个人物，蓝图会跟随立绘的构图。'):note('替换为透明立绘后自动生成蓝图，可另配闭眼图。')),link('定位到本幕','goto'))+
  section('构图',slide('缩放',k+'scale',.25,2.5,.01,'%')+slide('水平位移',k+'x',-1920,1920)+slide('垂直位移',k+'y',-1080,1080)+slide('旋转',k+'rotate',-45,45,.5,'°')+tick('水平翻转',k+'flip')+(own?slide('呼吸摆动',k+'drift',0,2,.05,'×'):''),
  link('重置构图','pose'))+
  section('场景图层',tick(style==='b'?'几何底纹':r?(blank?'机械刻度与斜纹':'SG-26 赛车'):cam?'通话耳机':'无线电控制台',k+'prop')+tick(style!=='m'?'前景斜切条':cam?'笔记与计时屏':'笔记与钢笔',k+'front')+file('bg'+cam,'背景底图','建议 16∶9，可拖入图片'))+
  section('镜头信息',field('镜头名',k+'name',14)+actions(btn('将此幕立绘用于另一幕','copy','copy')).replace('<button ',own?'<button ':'<button disabled ')+note('两幕共用主题文字与配色。自定义立绘可复制到另一幕，再独立调整。'))+
  section('当前方案',actions(btn(blank?'重置为空白项目':'恢复'+which()+'原版','restore','reset'))+note('同时恢复两个镜头、主题与转场。可按 Ctrl + Z 撤销。'))
 }
 if(tab==='theme'){
  html=section('主题配色','<div class="colrow">'+p.colors.map((color,i)=>'<label><input type="color" value="'+color+'" data-key="colors.'+i+'">'+['纸色','深墨','主色','高光','辅色'][i]+'<input type="text" maxlength="7" aria-label="HEX 色值 '+(i+1)+'" data-hex="'+i+'" value="'+color.toUpperCase()+'"></label>').join('')+'</div>'+
   actions(...schemes.map(([name,pal],i)=>'<button class="chip outline" data-do="preset'+i+'"><i style="background:linear-gradient(100deg,'+(pal||BASE[style]).join(',')+')"></i>'+name+'</button>')),link('从立绘取色','sample'))+
   section('主视觉文字',Object.entries({title:'主标题',surname:'副标题',local:'本地姓名',project:'项目',team:'车队',teamLine:'车队副标',...(r?{corporateName:'企业名称'}:{}),number:'编号',role:'车型 / 职位',track:'赛道',...(style!=='b'?raceFields:{}),...(style==='m'?{date:'月日',session:'赛段'}:{}),quote:'电台短句'})
    .map(([key,label])=>field(label,'text.'+key,({number:3,quote:42,teamLine:28,country:6,grandPrix:42,year:8,date:14,session:10})[key]||18)).join('')+
   note('车队副标位于车队名下方。'+(r?'企业名称位于两幕右上角的标志下方。':'')+(style!=='b'?'赛事信息会同步到两幕和转场。':'')+'留空隐藏，长文字自动缩排。'),link(blank?'清空文字':'恢复原文字','text'))+
   section('品牌标志',file('logo','队徽','车队名旁与转场中心')+file('corporate','企业标志',blank?'独立角标':'白波精机 · 双翼')+
   file('auxiliary','视觉辅助标志',blank?'电台短句旁':'辅助声纹 · 三线波形')+
   note('可将图片拖到对应栏，三个标志可以分别替换。'+(blank?'推荐透明 PNG。':'原画衣物和器材上的固定印花会保留。')))
 }
 if(tab==='fx'){
  html=section('特效锚点',switcher()+slide('水平位置',k+'fxX',0,1920)+slide('垂直位置',k+'fxY',0,1080)+actions(btn('在画面中定位','pick','target'),btn('复制到另一幕','copyfx','copy'))+note('两幕共用贴图，数量、大小与启用状态独立设置。'),link('重置','fxreset'));
  if(style==='m')html+=section('通话声纹',tick('两幕设备粒子','signal'));
  html+=SLOTS.map(slot=>{
   const f=k+'fx.'+slot+'.',on=s.fx[slot].enabled;
   return section(fxNames[slot],file(slot,fxNames[slot]+'素材',blank?'可拖入透明图片或序列图':r?'内置赛车图形':'内置几何图形')+(on?slide('大小',f+'size',.15,3,.05,'×')+slide(slot==='arc'?'层数':'数量',f+'count',1,slot==='arc'?8:48)+tick('跟随主题着色',f+'tint')+(p.assets[slot]?'<label class="mini">横向序列帧数<input type="number" min="1" max="32" step="1" data-key="'+f+'frames" value="'+s.fx[slot].frames+'"></label>':''):''),tick('',f+'enabled').replace('<input','<input aria-label="启用'+fxNames[slot]+'"'))
  }).join('')
 }
 if(tab==='cut'){
  if(blank)html+=section('版式选择',layoutPicker(true));
  html+=section('去程 · A → B',slide('时长','cut.0',1,2.4,.05,'s')+file('insert',blank?'去程主图':r?'赛车蓝图':'耳机蓝图','可拖入透明主视觉图')+actions(btn('观看去程','pass'),btn('查看定格','stillA')))+
   section('回程 · B → A',slide('时长','cut.1',1,2.4,.05,'s')+options('wave',!blank&&p.colors.join('').toLowerCase()===BASE[p.design].join('')?[[false,'左蓝 · 右红'],[true,'左红 · 右蓝']]:[[false,'左辅色 · 右主色'],[true,'左主色 · 右辅色']],p.wave)+file('logo','电台中心队徽','同时用于主视觉字版')+actions(btn('观看回程','return'),btn('查看定格','stillB')))+
   section('每幕动效',slide('镜头冲击','motion.camera',0,1.5,.05,'×')+Object.entries({surge:'冲击',sweep:'蓝图正扫',split:'局部快门',reverse:'反向扫屏'}).map(([key,name],j)=>'<div class="row">'+link(name+'　'+[2.58,6.72,9.9,12.95][j].toFixed(2)+' s','event'+j)+'<span class="spacer"></span>'+tick('','motion.'+key).replace('<input','<input aria-label="启用'+name+'"')+'</div>').join('')+note('点击事件可定位到当前幕的对应时刻。调整转场时长不会改变 30 秒总长。'),link('恢复默认','timing'))
 }
 panel.innerHTML=html;panel.scrollTop=scroll
}
function slideSync(el){
 const v=pathGet(el.dataset.key);el.value=v;
 el.style.setProperty('--fill',100*(v-el.min)/(el.max-el.min)+'%');el.nextElementSibling.textContent=fmt(v,el.dataset.unit)
}
function refresh(){updateLayout();inspect(true);draw()}
panel.oninput=e=>{
 const el=e.target,key=el.dataset.key;if(!key||busy)return;
 const [group,n,field]=key.split('.');
 if(group==='scenes'&&field!=='name')pin();else if(playing)pause();
 const value=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.type==='number'?clamp(Math.round(+el.value),1,32):el.value;
 mark(key);set(key,value);
 if(key==='name')nameTab();
 if(el.type==='range')slideSync(el);
 if(el.type==='color'){$('[data-hex="'+n+'"]').value=value.toUpperCase();return}
 if(field==='name')$$('[data-cam]').forEach(b=>{const i=+b.dataset.cam;b.textContent=(p.scenes[i].name?(i?'B':'A')+'　':'')+sceneName(i)});
 if(group==='cut'){at((n==='0'?14.98:29.98)-value/2)}
 if(key.endsWith('enabled'))inspect(true);
 if(group==='cut'||field==='name'||group==='motion')updateLayout();
 draw()
};
panel.onchange=e=>{
 const el=e.target,i=el.dataset.hex;
 if(i!==undefined){
  const v='#'+el.value.trim().replace(/^#/,'');if(swatch(v)){mark();p.colors[i]=v.toLowerCase()}else toast('请输入 6 位 HEX 颜色');refresh()
 }else if(el.type==='color')draw();
 else if(el.type==='number')el.value=pathGet(el.dataset.key)
};
function sample(){
 const rig=cam?app.renderer.last:app.renderer.first,im=app.kit.images['hero'+cam]?.img||rig.TA?.ritsu?.img||rig.A?.portrait?.img;
 if(!im)return toast('请先在当前幕上传立绘');
 const g=makeCanvas(120,120).getContext('2d');g.drawImage(im,0,0,120,120);
 const d=g.getImageData(0,0,120,120).data,bins=new Map();
 for(let j=0;j<d.length;j+=4)if(d[j+3]>198){
  const [r,g,b]=d.slice(j,j+3),v=(r+g+b)/3,sat=Math.max(r,g,b)-Math.min(r,g,b),key=(r>>5)*64+(g>>5)*8+(b>>5);
  if(v<26||v>225)continue;
  const rec=bins.get(key)||[0,r,g,b];rec[0]+=(sat+3)**2;bins.set(key,rec)
 }
 const picks=[];
 for(const [,r,g,b] of [...bins.values()].sort((a,b)=>b[0]-a[0])){
  if(!picks.some(x=>Math.hypot(x[0]-r,x[1]-g,x[2]-b)<80))picks.push([r,g,b]);if(picks.length===2)break
 }
 if(!picks.length)return toast('立绘缺少可用色彩，请手动选择');
 const mix=(v,a)=>'#'+v.map(c=>Math.round(a<0?c*(1+a):c+(255-c)*a).toString(16).padStart(2,'0')).join('');
 const [a,b=a]=picks;
 mark();p.colors=[mix(a,.92),mix(a,-.77),mix(a,0),mix(b,.59),mix(b,-.34)];refresh()
}
async function reimage(q,msg,position){
 pause();block(true,'正在准备可替换图层…');
 try{
  await app.kit.load(q);mark();p=presets[p.design]=q;
  if(position){point=position.t;blue=position.blue;active($('#blue'),blue)}
  block(false);refresh();if(msg)toast(msg)
 }catch(e){block(false);draw();err(e)}
}
function clearAsset(q,key){
 delete q.assets[key];
 if(key.startsWith('hero')){
  const i=+key.at(-1);delete q.assets['blink'+i];delete q.assets['wire'+i];
  const old=q.scenes[i];q.scenes[i]={...def().scenes[i],name:old.name,fx:old.fx,fxX:old.fxX,fxY:old.fxY,prop:old.prop,front:old.front}
 }
 if(SLOTS.includes(key))for(const s of q.scenes){s.fx[key].frames=1;if(q.design==='b')s.fx[key].enabled=false}
}
async function upload(key,f){
 if(!f||busy||!ASSET_NAMES.includes(key))return;
 const ext=/\.(png|jpe?g|webp)$/i.exec(f.name)?.[1].toLowerCase();
 if(!ext||(f.type&&!['image/png','image/jpeg','image/webp'].includes(f.type)))throw Error('请选择 PNG、JPG 或 WebP 静态图片');
 if(f.size>32*1024*1024)throw Error('单个素材请控制在 32 MB 以内');
 const source=f.type?f:f.slice(0,f.size,'image/'+(ext==='jpg'?'jpeg':ext));
 pause();block(true,'正在读取图片…');
 try{
  const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('读取失败'));reader.readAsDataURL(source)});
  const q=clone(p);
  if(!SLOTS.includes(key))clearAsset(q,key);
  q.assets[key]={name:f.name,url};
  if(SLOTS.includes(key)){
   for(const s of q.scenes)s.fx[key].frames=1;
   q.scenes[cam].fx[key].enabled=true
  }
  const t=key==='insert'?14.98-p.cut[0]*.5:key==='logo'&&tab==='cut'?29.98-p.cut[1]*.5:15*cam;
  await reimage(q,'已更新素材',{t,blue:key.startsWith('wire')})
 }finally{if(busy)block(false)}
}
function pick(key){
 const input=$('#file');input.value='';input.accept=key==='project'?'.json,.html,.htm':'image/png,image/jpeg,image/webp';
 input.onchange=async()=>{const f=input.files[0];if(!f)return;
 try{if(key==='project'){
   const q=readDuo(await f.text()),[undo,redo]=history[q.design];undo.push(clone(presets[q.design]));redo.length=0;
   await install(q);if(p===q)toast('工程已打开')
  }else await upload(key,f)}catch(e){err(e)}};
 input.click()
}
panel.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const d=b.dataset,a=d.do,k=scene(),base=def();
 if(d.layout&&p.design==='b'){
  if(d.layout===p.layout)return;
  const resume=playing;pause();
  const q=clone(p);switchLayout(q,d.layout);mark();
  return install(q,point,true).then(()=>{
   panel.querySelector('[data-layout="'+p.layout+'"]')?.focus({preventScroll:true});
   if(resume)play()
  })
 }
 if(d.cam!==undefined)return select(+d.cam);
 if(d.file)return pick(d.file);
 if(d.clear){const q=clone(p);clearAsset(q,d.clear);return reimage(q,p.design==='b'?'已移除图片':'已恢复默认素材')}
 if(d.opt==='wave'){mark();p.wave=d.val==='true';at(29.98-p.cut[1]*.5);refresh();return}
 if(a==='goto')return select(cam);
 if(a==='pick'){chooseTool('point');return}
 if(a==='sample')return sample();
 if(a==='restore'){mark();return install(newProject(p.design))}
 if(a==='pass'||a==='return'){const i=Number(a==='return');jump(i,14.8+15*i-p.cut[i]);play();return}
 if(a==='stillA'||a==='stillB'){const i=Number(a==='stillB');jump(i,14.98+15*i-p.cut[i]/2);return}
 if(a?.startsWith('event')){at(15*cam+[2.58,6.72,9.9,12.95][+a.at(-1)]);return}
 if(a==='copy'){
  const q=clone(p);
  for(const slot of ['hero','blink','wire']){const item=q.assets[slot+cam];if(item)q.assets[slot+(1-cam)]=item;else delete q.assets[slot+(1-cam)]}
  const other=q.scenes[1-cam];q.scenes[1-cam]={...q.scenes[cam],fx:other.fx,name:other.name};
  return reimage(q,'立绘已复制到镜头 '+(cam?'A':'B'))
 }
 if(a==='text'){mark();p.text=base.text;refresh();return}
 if(!a)return;
 mark();pause();
 if(a.startsWith('preset'))p.colors=[...(schemes[+a.at(-1)][1]||BASE[projectLayout(p)])];
 if(a==='pose'){pin();for(const key of ['x','y','scale','rotate','flip','drift'])k[key]=base.scenes[cam][key]}
 if(a==='copyfx'){Object.assign(p.scenes[1-cam],{fx:structuredClone(k.fx),fxX:k.fxX,fxY:k.fxY});toast('特效设置已复制到另一幕')}
 if(a==='fxreset'){const {fx,fxX,fxY}=base.scenes[cam];Object.assign(k,{fx,fxX,fxY})}
 if(a==='timing'){p.motion=base.motion;p.cut=base.cut;p.wave=base.wave}
 refresh()
};
function dragpoint(e){
 if(!drag)return;
 const {left,top,width,height}=board.getBoundingClientRect(),x=(e.clientX-left)*1920/width,y=(e.clientY-top)*1080/height;
 const s=scene();
 if(tool==='point'){s.fxX=Math.round(clamp(x,0,1920));s.fxY=Math.round(clamp(y,0,1080))}
 else{s.x=clamp(Math.round(drag.x+(e.clientX-drag.px)*1920/width),-1920,1920);s.y=clamp(Math.round(drag.y+(e.clientY-drag.py)*1080/height),-1080,1080)}
 $$('#inspector input[type=range]').forEach(slideSync);draw()
}
board.onpointerdown=e=>{
 if(busy||document.fullscreenElement||e.button!==0)return;
 const camera=point>=15&&point<30?1:0;
 if(playing||cam!==camera){pause();cam=point>=15&&point<30?1:0;inspect(true)}
 pin();mark();drag={px:e.clientX,py:e.clientY,x:scene().x,y:scene().y};board.setPointerCapture(e.pointerId);dragpoint(e);
};
board.onpointermove=dragpoint;board.onlostpointercapture=()=>{drag=null;scheduleThumbs()};
// 拖到缩略图、名称或按钮都属于同一素材栏。拦住栏外的文件，避免浏览器打开它导致编辑丢失。
let over=null;
function showDrop(el){
 if(over===el)return;
 over?.classList.remove('drop-zone');over=el;over?.classList.add('drop-zone')
}
function dropArea(e){return busy||modal.open?null:e.target.closest?.('[data-drop],#frame')||null}
function hoverFile(e){
 if(!e.dataTransfer?.types.includes('Files'))return;
 e.preventDefault();showDrop(dropArea(e));e.dataTransfer.dropEffect=over?'copy':'none'
}
document.addEventListener('dragenter',hoverFile);
document.addEventListener('dragover',hoverFile);
document.addEventListener('dragleave',e=>{if(over&&!over.contains(e.relatedTarget))showDrop(null)});
document.addEventListener('dragend',()=>showDrop(null));
window.addEventListener('blur',()=>showDrop(null));
document.addEventListener('drop',e=>{
 const transfer=e.dataTransfer;
 if(!transfer?.files.length&&!transfer?.types.includes('Files'))return;
 e.preventDefault();showDrop(null);
 const area=dropArea(e);
 if(!area)return;
 if(transfer.files.length!==1)return toast('请一次拖入一张图片');
 if(area.id==='frame'&&playing){pause();cam=+(point>=15&&point<30);inspect(true)}
 upload(area.dataset.drop||'hero'+cam,transfer.files[0]).catch(err)
});
$('#emptyGuide').onclick=()=>{if(!busy)pick('hero'+cam)};
$('#rename').onclick=()=>{
 tab='scene';inspect();
 const el=panel.querySelector('[data-key="name"]');el?.focus();el?.select()
};
$('#design').onclick=e=>{const k=e.target.closest('button')?.dataset.design;if(k&&k!==p.design)install(presets[k])};
$('nav').onclick=e=>{const k=e.target.closest('button')?.dataset.tab;if(k){tab=k;inspect()}};
$('#strip').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.jump,c=i>>1;jump(c,c*15+(i%2?14.98-p.cut[c]/2:0))};
$('#play').onclick=play;
$('#seek').oninput=e=>{const t=+e.target.value;jump(t>=15&&t<30?1:0,t)};
$('#speed').onchange=e=>{const go=playing;pause();speed=+e.target.value;if(go)play()};
$('#blue').onclick=()=>{const t=clock();jump(t>=15&&t<30?1:0,t,!blue)};
$('#move').onclick=()=>chooseTool('move');$('#locate').onclick=()=>chooseTool('point');
$('#undo').onclick=()=>recall(0);$('#redo').onclick=()=>recall(1);
$('#full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await board.requestFullscreen()};
$('#open').onclick=()=>pick('project');
const slug=()=>((p.name.trim()||p.text.title||'Folio').replace(/[^a-zA-Z0-9_\u3000-\u9fff-]/g,'_')+'-Duo-30s');
function download(blob,name){
 if(!blob)throw Error('无法读取画面');
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#save').onclick=()=>{download(new Blob([serialize(p)],{type:'application/json'}),slug()+'.duo.json');toast('工程已包含全部导入素材')};
function show(title,html){
 pause();modal.innerHTML='<div class="head"><h2>'+title+'</h2><button class="icon" aria-label="关闭" id="done">'+icon('close')+'</button></div>'+html;
 $('#done').onclick=()=>modal.close();if(!modal.open)modal.showModal()
}
const credits=by('duo-credits');
$('#credits-button').onclick=()=>{pause();credits.showModal();credits.scrollTop=0};
$('#help').onclick=()=>show('斜映 · 双幕工作室',
 '<h3>01　选择项目</h3><p>左上可切换水濑律、佐伯真纪或空白项目。空白项目可点铅笔改名，项目名称不显示在壁纸上。三份方案分别记录编辑与撤销。</p>'+
 '<h3>空白项目的版式</h3><p>在「镜头」或「转场」选择自由画布、水濑律或佐伯真纪。切换版式会同时改变构图、动效和转场，保留已填的文字与自有素材。可在同一时间点来回对照。</p>'+
 '<h3>02　添加图片与文字</h3><p>将图片拖入对应的上传栏，拖到画面上可替换当前幕立绘。立绘支持另配蓝图和闭眼图。「主题」里可以改车队副标、分别上传三种标志。原画上不可分离的印花会保留。</p>'+
 '<h3>03　检查蓝图与转场</h3><p>在「特效」更换光效、飞散粒子和星芒。点击特效中心可在画面上定位。在「转场」预览去程与回程，分别调整持续时间。</p>'+
 '<h3>04　保存与交付</h3><p>离开前请保存工程。工程和导出的双幕 HTML 都可用「打开工程」重新编辑。导出时仅打包当前预设，4K 使用高清素材。</p>'+
 '<h3>05　署名与许可</h3><p>通用模板采用 CC BY-NC 4.0。AI 辅助创作的示例立绘和标志另有条款。请从工作室底部查看全文，分享 PNG 或视频时随附署名、条款或链接及改动说明。</p>'+
 '<p class="note">空格 播放 / 暂停　　B 蓝图　　F 全屏　　1 / 2 切幕<br>← / → 逐帧　　Ctrl + Z 撤销　　Ctrl + S 保存工程</p>');
$('#export').onclick=()=>{
 show('导出壁纸','<p>'+esc(which())+'　/　'+esc(sceneName(0))+' × '+esc(sceneName(1))+'　·　30 秒循环</p><h3>画面尺寸</h3>'+
 options('width',[[1280,'720p'],[1920,'1080p'],[2560,'1440p'],[3840,'4K']],p.width)+'<h3>播放帧率上限</h3>'+options('fps',[[30,'30 FPS'],[60,'60 FPS']],p.fps)+
 '<p id="details"></p><div class="actions"><button id="png" class="outline">'+icon('image')+'当前帧 PNG</button><button class="primary" id="html">'+icon('download')+'导出 HTML</button></div>'+note('HTML 可离线运行和重新编辑。固定帧率 MP4 可用源码包中的 tools/render.cjs 生成。'));
 const details=()=>$('#details').textContent=p.width+' × '+p.width*9/16+'　·　'+p.fps+' FPS　·　'+(p.design==='b'?'仅包含本项目中添加的素材。':p.width>1920?'高清图层，需要 WebGL 2。':'标准图层，支持软件绘制。')+'实际帧率取决于设备。';
 details();$$('#modal [data-opt]').forEach(b=>b.onclick=()=>{
  p[b.dataset.opt]=+b.dataset.val;[...b.parentNode.children].forEach(e=>active(e,e===b));details();updateLayout();draw()
 });
 $('#html').onclick=()=>{
  try{
   const parts=makeWall(p,k=>by(k).textContent);
   download(new Blob(parts,{type:'text/html;charset=utf-8'}),slug()+'-'+p.width+'x'+p.width*9/16+'.html');modal.close();toast('已生成独立壁纸，可用「打开工程」重新编辑')
  }catch(e){modal.close();err(e)}
 };
 $('#png').onclick=async()=>{
  modal.close();block(true,'正在渲染当前帧…');
  try{
   let v=board;
   if(p.width!==1920){
    const id=engineId(p);v=makeCanvas(p.width,p.width*9/16);
    const a=await mountDuo(v,p,window['engine_'+id],JSON.parse(by('pack-'+id).textContent));a.draw(point,blue)
   }
   const png=await new Promise(r=>v.toBlob(r));download(png,slug()+'-'+point.toFixed(2)+'s.png')
  }catch(e){err(e)}finally{block(false)}
 }
};
document.addEventListener('keydown',e=>{
 if(modal.open||credits.open||busy||e.target.matches('input:not([type=range]),textarea,select'))return;
 const key=e.code,cmd=e.ctrlKey||e.metaKey;
 if(cmd&&!['KeyS','KeyZ','KeyY'].includes(key))return;
 const action=cmd?{KeyZ:()=>recall(+e.shiftKey),KeyY:()=>recall(1),KeyS:$('#save').onclick}:
 {KeyF:$('#full').onclick,KeyB:$('#blue').onclick,Space:play,Digit1:()=>select(0),Digit2:()=>select(1),
 ArrowLeft:()=>{const t=(clock()-1/p.fps+30)%30;jump(+(t>=15),t)},ArrowRight:()=>{const t=(clock()+1/p.fps)%30;jump(+(t>=15),t)}};
 if(action[key]){e.preventDefault();action[key]()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
install(p);
})();
