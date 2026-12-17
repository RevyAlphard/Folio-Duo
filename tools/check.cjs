#!/usr/bin/env node
// 用法 node tools/check.cjs examples/Ritsu.html examples/Maki.html
const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 const reports=[];
 try{
  const args=process.argv.slice(2);
  for(const file of args.length?args:['examples/Ritsu.html','examples/Maki.html']){
   const page=await browser.newPage({offline:true,serviceWorkers:'block'});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message.slice(0,250)));
   await page.goto(pathToFileURL(path.resolve(file)).href+'?paused=1',{timeout:90000});
   await page.waitForFunction(()=>!!window.duo,null,{timeout:60000});
   const info=await page.evaluate(()=>{
    const {canvas,seek,duration,fps}=window.duo,{width,height}=canvas;
    const c=Object.assign(document.createElement('canvas'),{width,height});
    const g=c.getContext('2d',{willReadFrequently:true,alpha:false});
    function full(t){seek(t);g.drawImage(canvas,0,0);return g.getImageData(0,0,width,height).data}
    const sample=Object.assign(document.createElement('canvas'),{width:160,height:90});
    const mini=sample.getContext('2d',{willReadFrequently:true,alpha:false});
    const first=full(0),times=[0,1.45,2.58,6.72,9.9,12.9,13.4,14.08,14.81,15,17.5,21.73,24.9,28.43,29.08,29.8,duration-1/fps],black=[];
    const frames=new Set();
    for(const t of times){
     seek(t);mini.drawImage(canvas,0,0,160,90);
     const d=mini.getImageData(0,0,160,90).data;
     let sum=0,hash=0;for(let j=0;j<d.length;j+=4){const v=d[j]+d[j+1]+d[j+2];sum+=v;hash=Math.imul(hash^v,16777619)}
     if(sum<160*90*9)black.push(t);
     frames.add(hash)
    }
    const end=full(duration);let different=0,maxChannelError=0;
    for(let j=0;j<first.length;j+=4){
     const m=Math.max(Math.abs(first[j]-end[j]),Math.abs(first[j+1]-end[j+1]),Math.abs(first[j+2]-end[j+2]));
     if(m){different++;maxChannelError=Math.max(maxChannelError,m)}
    }
    return {width,height,duration,fps,samples:times.length,distinct:frames.size,black,endpointDifferentPixels:different,maxChannelError};
   });
   reports.push({file:path.basename(file),...info,errors});
   if(errors.length||info.duration!==30||info.black.length||info.distinct<2||info.endpointDifferentPixels)process.exitCode=1;
   await page.close()
  }
 }finally{await browser.close()}
 console.log(JSON.stringify(reports,null,2));
})().catch(e=>{console.error(e);process.exitCode=1})
