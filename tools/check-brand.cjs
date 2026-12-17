#!/usr/bin/env node
// node tools/check-brand.cjs [--4k]
// 按设计坐标验证标志和车队副标，各自的所有落点都要更新，其余区域保留原画。
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const core = ['project','paint','lettering','fx','runtime'].map(s=>read('src/'+s+'.js')).join('\n');
async function inspect({design,id,scale}){
 const r=design==='r', w=1920*scale,h=1080*scale;
 const p=newProject(design),c=makeCanvas(w,h);p.width=w;
 const app=await mountDuo(c,p,window['engine_'+id],JSON.parse(document.getElementById('pack').textContent));
 const dbg=makeCanvas(w,h),g=dbg.getContext('2d',{alpha:false,willReadFrequently:true});
 const slots=r?{logo:[71,34,152,124],corporate:[1737,50,1839,109],auxiliary:[76,666,270,733],teamLine:[152,88,412,118]}:
 {logo:[1497,39,1587,133],corporate:[1327,49,1414,99],auxiliary:[1661,567,1850,638],teamLine:[1590,89,1862,131]};
 const mk=(key,color,w,h)=>{const q=makeCanvas(w,h),ctx=q.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,w,h);return {name:key+'.png',url:q.toDataURL()}};
 const marks={logo:mk('logo','#ff00c0',96,120),corporate:mk('corporate','#15ff80',90,48),auxiliary:mk('auxiliary','#d0ff07',280,66)};
 const failures=[];let checks=0,max=0;
 function image(t=0,b=false){
  app.draw(t,b);g.drawImage(c,0,0);return g.getImageData(0,0,w,h).data
 }
 function check(before,after,t,b,key,mode,areas){
  const boxes=areas||(slots[key]?[slots[key]]:[]),inside=boxes.map(()=>0);
  let outside=0,peak=0,bbox=[1920,1080,-1,-1];
  for(let i=0;i<before.length;i+=4){
   const diff=Math.max(Math.abs(before[i]-after[i]),Math.abs(before[i+1]-after[i+1]),Math.abs(before[i+2]-after[i+2]));
   if(!diff)continue;
   const x=(i>>>2)%w/scale,y=Math.floor((i>>>2)/w)/scale;
   const hit=boxes.findIndex(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b);
   if(hit>=0){if(diff>4)inside[hit]++;continue}
   peak=Math.max(peak,diff);
   if(diff<=4)continue;
   outside++;bbox=[Math.min(bbox[0],x),Math.min(bbox[1],y),Math.max(bbox[2],x),Math.max(bbox[3],y)];
  }
  if(inside.some(n=>n<10)||outside)failures.push({t,b,key,mode,inside,outside,peak,bbox});
  checks++;max=Math.max(max,peak)
 }
 for(const [t,b] of [[0,false],[15,false],[0,true],[15,true]]){
  const base=image(t,b);
  for(const key of Object.keys(slots)){
   if(key==='teamLine')p.text[key]='速光电台 / MAGIC';else p.assets[key]=marks[key];
   await app.kit.load(p);check(base,image(t,b),t,b,key,'change');
   if(key==='teamLine')p.text[key]='GRAND PRIX';else delete p.assets[key];
  }
  await app.kit.load(p);check(base,image(t,b),t,b,'restore','restore');
 }
 const outBounds=r?{teamLine:[[187,114,500,156]],logo:[[80,47,175,155],[1429,432,1585,578]],corporate:[[1710,182,1860,358]],auxiliary:[[1490,448,1725,610]]}:{teamLine:[[1510,120,1840,158]],logo:[[1382,48,1507,162]],corporate:[[221,243,358,347]],auxiliary:[[208,625,464,828]]};
 const radioBounds={logo:[[746,299,1176,775]],auxiliary:r?[]:[[1674,964,1817,1028]],corporate:[],teamLine:[]};
 for(const [t,boxes] of [[14.08,outBounds],[29.08,radioBounds]]){
  const base=image(t);
  for(const key of Object.keys(slots)){
   if(key==='teamLine')p.text.teamLine='开拓者 2026 RACING CLUB';else p.assets[key]=marks[key];
   await app.kit.load(p);check(base,image(t),t,false,key,'cut',boxes[key]);
   p.text.teamLine='GRAND PRIX';p.assets={};
   await app.kit.load(p);check(base,image(t),t,false,key,'restore',[])
  }
 }
 const insert=mk('insert','#2549db',400,280);
 p.assets={insert};await app.kit.load(p);
 const custom=image(14.08);
 for(const key of Object.keys(marks)){
  p.assets={insert,[key]:marks[key]};await app.kit.load(p);
  check(custom,image(14.08),14.08,false,key,'insert',key==='logo'?[outBounds.logo[0]]:[])
 }
 p.assets={...marks};p.text.teamLine='THE GRAND CIRCUIT';
 await app.kit.load(p);
 const all=image();
 for(const key of Object.keys(marks)){
  delete p.assets[key];await app.kit.load(p);check(all,image(),0,false,key,'remove');
  p.assets[key]=marks[key]
 }
 await app.kit.load(p);
 for(const wire of [true,false]){
  p.colors=[...BASE[design]];
  const natural=image(0,wire);
  p.colors=['#f5f2ed','#191a33','#584bc3','#3ae1ef','#b3278b'];
  const now=image(0,wire);
  const points=r?[[112,81],[1786,79],[169,699]]:[[1542,84],[1369,74],[1756,602]];
  const orig=[[255,0,192],[21,255,128],[208,255,7]];
  for(const [idx,[x,y]] of points.entries()){
   const pos=4*(y*scale*w+x*scale),actual=Array.from(now.slice(pos,pos+3));
   // Maki adds grain above all artwork. Check colour before it is composited.
   let sampled=actual;
   if(!r){
    const k=idx===2?'voice':'team',s=app.renderer.first.A[k];
    const layer=app.kit.plate(k,s);
    sampled=Array.from(layer.getContext('2d').getImageData((x-s.x)*layer.width/s.w,(y-s.y)*layer.height/s.h,1,1).data).slice(0,3);
   }
   if(orig[idx].some((v,j)=>Math.abs(sampled[j]-v)>3))failures.push({idx,x,y,expected:orig[idx],sampled,wire});
   if(actual.some((v,j)=>Math.abs(natural[pos+j]-v)>3))failures.push({idx,x,y,natural:Array.from(natural.slice(pos,pos+3)),actual,wire});
   checks++
  }
 }
 if(r){
  p.assets.bg0=mk('bg','#f34211',80,45);
  await app.kit.load(p);const now=image(0,false);
  const pos=4*(79*scale*w+1786*scale),actual=Array.from(now.slice(pos,pos+3));
  if([21,255,128].some((v,j)=>Math.abs(actual[j]-v)>3))failures.push({key:'bg',actual});
  checks++
 }
 return {design,id,checks,max,failures}
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  for(const id of (process.argv.includes("--4k")?["r4","m4"]:["r","m"])){
   const page=await browser.newPage({offline:true,serviceWorkers:'block'});const url='http://duo.test/';
   page.on('pageerror',e=>console.log('page',e.message.slice(0,140)));
   await page.route(url,route=>route.fulfill({contentType:'text/html;charset=utf-8',body:'<!doctype html><script type="application/json" id="pack">'+read('assets/'+id+'.json')+'</script><script>\n"use strict";\n'+core+'\n'+read('src/engine-'+id+'.js')+'\n</script>'}));
   await page.goto(url,{timeout:60000});
   const result=await page.evaluate(inspect,{design:id[0],id,scale:id.length});
   console.log(JSON.stringify(result));if(result.failures.length)process.exitCode=1;
   await page.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.log(String(e.stack).slice(0,390));process.exitCode=1})
