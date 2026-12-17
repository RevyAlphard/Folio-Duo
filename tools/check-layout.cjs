#!/usr/bin/env node
'use strict';
// Offline round-trip test for blank projects. No shipped character / brand art is used.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const studio=path.resolve(__dirname,'../Folio-Duo.html');
const out=process.argv[2]&&path.resolve(process.argv[2]);
if(out)fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const ctx=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:1440,height:936},acceptDownloads:true});
  const errors=[];
  const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push(e.message.slice(0,150)));
  const click=sel=>page.locator(sel).click({timeout:10000});
  const button=key=>'[data-layout="'+key+'"]';
  const go=key=>click('[data-tab='+key+']');
  const wait=()=>page.waitForSelector('#loading',{state:'hidden',timeout:24000});
  const input=key=>page.locator('[data-key="'+key+'"]');
  const screenshot=async name=>{
   if(!out)return;
   await page.waitForTimeout(170);
   await page.screenshot({path:path.join(out,name+'.png'),style:'#toast{visibility:hidden}'})
  };
  const save=async (sel='#save',file)=>{
   const [download]=await Promise.all([page.waitForEvent('download'),click(sel)]);
   const data=fs.readFileSync(await download.path());
   if(file&&out)fs.writeFileSync(path.join(out,file),data,{flag:'wx'});
   return sel==='#save'?JSON.parse(data):data
  };
  const choose=async (sel,name,buffer,mimeType)=>{
   const [fc]=await Promise.all([page.waitForEvent('filechooser'),click(sel)]);
   await fc.setFiles({name,mimeType,buffer});
  };
  const layout=async k=>{
   await click(button(k));await wait();
   await page.waitForSelector(button(k)+'[aria-pressed="true"]',{timeout:10000});
  };
  const open=async(name,buffer,expect)=>{
   await choose('#open',name,buffer,name.endsWith('html')?'text/html':'application/json');
   await page.waitForSelector(button(expect)+'[aria-pressed="true"]',{timeout:10000});await wait()
  };
  const results=[];
  await page.goto(pathToFileURL(studio).href,{timeout:65000});await page.waitForSelector('#strip button',{timeout:30000});
  await click('[data-design=b]');await wait();
  assert.equal(await page.locator('[data-layout]').count(),3);
  await page.waitForSelector('#emptyGuide');await screenshot('plain');
  const raw=await save();
  assert.equal(raw.layout,'b');assert.deepEqual(raw.assets,{});
  await page.evaluate(()=>{
   window.usedText=[];
   for(const method of ['fillText','strokeText']){
    const fn=CanvasRenderingContext2D.prototype[method];
    CanvasRenderingContext2D.prototype[method]=function(s,...args){
     if(String(s).trim())window.usedText.push(String(s).slice(0,70));return fn.call(this,s,...args)
    }
   }
  });
  for(const k of ['r','m']){
   await layout(k);await screenshot(k+'-empty');
   assert.equal(await page.locator('#emptyGuide').isVisible(),false);
   assert.equal(await page.locator('[data-tab=scene]').getAttribute('aria-pressed'),'true');
   await go('theme');
   assert.equal(await page.locator('input[data-key^="text."]').count(),k==='r'?14:15);
   for(const key of ['date','session'])assert.equal(await input('text.'+key).count(),k==='m'?1:0);
   assert.equal(await input('text.corporateName').count(),k==='r'?1:0);
   assert.equal(await page.locator('[data-drop] img').count(),0);
   const fields=await page.locator('input[data-key^="text."]').evaluateAll(els=>els.map(el=>el.value));
   assert(fields.every(x=>!x));await go('cut');
   for(const i of [1,2,3,0]){
    await click('[data-jump="'+i+'"]');
    if(i===1||i===3)await screenshot(k+'-cut-'+i)
   }
   await go('scene');
   const q=await save();
   assert(!q.name&&q.scenes.every(s=>!s.name));assert.deepEqual(q.assets,{});assert.equal(q.layout,k);
   await click('#export');const html=await save('#html',k+'-empty.html');
   const doc=html.toString('utf8');
   const pack=doc.split('data-engine="b'+k+'">')[1].split('</script>')[0];
   assert.deepEqual(JSON.parse(pack),{});assert(!doc.includes('data:image/'));
   assert(!/MINASE|SAEKI|GRAND PRIX|SUZUKA|SILVERSTONE|半拍之间|笑话之后|APEX GHOST|白波精機|JPN|GBR|08 JUL/.test(doc));
   assert(!doc.includes('function engine_'+(k==='r'?'bm':'br')+'('));
   results.push({layout:k,unfilledHTML:html.length});
  }
  const used=await page.evaluate(()=>window.usedText);assert.equal(used.length,0,used.slice(0,5).join(', '));
  await layout('r');await input('name').fill('Track Test');
  await input('scenes.0.name').fill('First');await go('theme');
  await input('text.corporateName').fill('星海精工');
  await input('text.country').fill('CAN');await input('text.grandPrix').fill('CANADIAN GRAND PRIX');await input('text.year').fill('2031');
  for(const [key,value] of Object.entries({title:'NOVA',surname:'YURI',team:'NORTH',teamLine:'RACING',number:'82',local:'北原 望',role:'PILOT',project:'SPRINT',quote:'Stand by',track:'TOKYO'}))
   await input('text.'+key).fill(value);
  async function add(key){
   const src=await page.evaluate(k=>{
    const c=document.createElement('canvas');c.width=k.startsWith('hero')?186:144;c.height=k.startsWith('hero')?381:90;
    const g=c.getContext('2d');g.fillStyle=k==='hero0'?'#af229b':'#fa8106';
    g.fillRect(0,0,c.width,c.height);g.clearRect(10,10,30,25);
    return c.toDataURL()
   },key);
   await choose('[data-file="'+key+'"]',key+'.png',Buffer.from(src.split(',')[1],'base64'),'image/png');
   await page.waitForSelector('[data-clear="'+key+'"]');await wait()
  }
  for(const key of ['logo','corporate','auxiliary'])await add(key);
  await go('scene');await add('hero0');await click('[data-do=copy]');await wait();
  await go('cut');await add('insert');await click('[data-jump="3"]');
  const current=await page.textContent('#now'),original=await save();
  assert.equal(Object.keys(original.assets).length,6);
  await layout('m');assert.equal(await page.textContent('#now'),current);
  const m=await save();
  const {corporateName,...shared}=original.text;
  assert.deepEqual([shared.country,shared.grandPrix,shared.year],['CAN','CANADIAN GRAND PRIX','2031']);
  assert.equal(corporateName,'星海精工');assert.deepEqual(m.text,{...shared,date:'',session:''});assert.equal(m.layoutPrefs.r.corporateName,corporateName);
  for(const key of ['name','assets','motion','cut'])assert.deepEqual(m[key],original[key]);
  assert.equal(m.scenes[0].name,'First');assert.equal(m.layout,'m');
  await click('#undo');await wait();assert.equal((await save()).layout,'r');
  await click('#redo');await wait();assert.equal((await save()).layout,'m');
  await go('theme');await input('text.date').fill('16 SEP');await input('text.session').fill('Q3');
  await go('scene');await click('[data-jump="0"]');
  async function center(){
   return page.locator('#stage').evaluate(c=>{
    const g=c.getContext('2d'),{data}=g.getImageData(0,0,c.width,c.height);
    let total=0,sum=0;
    for(let i=0;i<data.length;i+=16)if(data[i]>131&&data[i]<198&&data[i+1]<75&&data[i+2]>116){sum+=(i>>2)%c.width;total++}
    if(total<100)return -1;return Math.round(sum/total)
   })
  }
  const left=await center();assert(left>250&&left<750);
  await input('scenes.0.front').uncheck();await layout('r');assert(await input('scenes.0.front').isChecked());
  const right=await center();assert(right>1050&&right<1650);
  const r=await save();assert(!('date' in r.text||'session' in r.text));
  assert.deepEqual([r.layoutPrefs.m.date,r.layoutPrefs.m.session],['16 SEP','Q3']);
  await layout('m');assert(!(await input('scenes.0.front').isChecked()));
  assert.deepEqual((await save()).text,{...shared,date:'16 SEP',session:'Q3'});
  await click('#export');await click('[data-val="3840"]');
  const html=await save('#html','custom.html');
  await click('#export');const png=await save('#png');assert.equal(png.readUInt32BE(16),3840);assert.equal(png.readUInt32BE(20),2160);
  const saved=await save();
  await layout('b');await open('restore.html',html,'m');
  assert.deepEqual(await save(),saved);
  await layout('r');assert.equal((await save()).text.corporateName,corporateName);
  await open('m.duo.json',Buffer.from(JSON.stringify(saved)),'m');assert.deepEqual(await save(),saved);
  delete raw.layout;delete raw.layoutPrefs;
  await open('old.duo.json',Buffer.from(JSON.stringify(raw)),'b');await page.waitForSelector('#emptyGuide');
  assert.equal((await save()).layout,'b');
  await layout('m');await go('theme');await click('[data-do=preset1]');const palette=(await save()).colors;
  await go('scene');await layout('r');assert.deepEqual((await save()).colors,palette);
  for(const width of [1280,1024,390]){
   await page.setViewportSize({width,height:width>600?768:840});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#inspector').scrollWidth<=document.querySelector('#inspector').clientWidth+1));
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({results,emptyTextDraws:used.length,customHeroX:{r:right,m:left},preservedAssets:Object.keys(m.assets).length,undoRedo:true,restoredJSON:true,restoredHTML:true,legacy:true,errors}));
 }finally{await browser.close()}
})().catch(error=>{console.error(String(error.stack||error).slice(0,750));process.exitCode=1})

