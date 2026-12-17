(async()=>{
 const $=s=>document.querySelector(s),canvas=$('#screen'),msg=$('#msg'),nav=$('nav'),bar=$('#bar');
 try{
  const project=validate(JSON.parse($('#duo-project').textContent)),params=new URLSearchParams(location.search);
  const pack=JSON.parse($('#duo-art').textContent);
  document.title=[project.name||project.text.title,...project.scenes.map(s=>s.name)].filter(Boolean).join(' · ')||'斜映 · 双幕壁纸';
  canvas.width=project.width;canvas.height=project.width*9/16;
  const app=await mountDuo(canvas,project,window['engine_'+$('#duo-art').dataset.engine],pack);
  let pos=0,playing=false,last=0,anchor=0,rid,timer;
  const time=()=>playing?(pos+(performance.now()-anchor)*.001)%30:pos;
  function paint(t){app.draw(t);if(!nav.hidden){bar.value=t;$('output').textContent=t.toFixed(2).padStart(5,'0')+' / 30'}}
  function step(now){
   if(!playing)return;
   if(now-last>=1000/project.fps-1){paint(time());last=now}
   rid=requestAnimationFrame(step)
  }
  function seek(seconds,run=false){
   cancelAnimationFrame(rid);pos=((seconds%30)+30)%30;playing=run;
   paint(pos);anchor=performance.now();$('#run').textContent=run?'暂停':'播放';
   if(run)rid=requestAnimationFrame(step);wake()
  }
  function wake(){document.body.classList.remove('quiet');clearTimeout(timer);if(playing&&nav.hidden)timer=setTimeout(()=>document.body.classList.add('quiet'),1550)}
  const toggle=()=>seek(time(),!playing),show=()=>{nav.hidden=!nav.hidden;paint(time());wake()};
  const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  $('#run').onclick=toggle;$('#ab').onclick=()=>seek(14.83-project.cut[0],true);$('#ba').onclick=()=>seek(29.83-project.cut[1],true);
  $('#fit').onclick=()=>{$('#fit').textContent=document.body.classList.toggle('fill')?'适应':'铺满'};
  $('#fx').onclick=()=>{app.kit.particles=!app.kit.particles;$('#fx').textContent='粒子 '+(app.kit.particles?'开':'关');paint(time())};
  $('#full').onclick=full;$('#hide').onclick=show;bar.oninput=()=>seek(+bar.value);canvas.ondblclick=full;canvas.onclick=show;
  const credits=$('#duo-credits');
  $('#credits-button').onclick=()=>{credits.showModal();credits.scrollTop=0};
  document.onpointermove=wake;
  document.onkeydown=e=>{
   if(credits.open)return;
   const actions={Space:toggle,KeyF:full,KeyH:show,KeyP:$('#fx').onclick,Digit1:()=>seek(0,true),Digit2:()=>seek(15,true),ArrowLeft:()=>seek(time()-1/project.fps),ArrowRight:()=>seek(time()+1/project.fps)};
   if(actions[e.code]){e.preventDefault();actions[e.code]()}
  };
  msg.remove();seek(0,!params.has('paused'));
  window.duo={canvas,duration:30,fps:project.fps,seek:t=>seek(t),play:()=>seek(time(),true),pause:()=>seek(time()),get time(){return time()}};
  window.shiranami=Object.assign({at:t=>seek(t)},window.duo);
 }catch(e){console.error(e);msg.textContent='无法启动壁纸。'+e.message+'。请尝试在开启硬件加速的 Edge 或 Chrome 中打开，或改用 1080p 导出。'}
})();
