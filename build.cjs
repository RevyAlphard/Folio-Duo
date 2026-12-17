'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {withCredits}=require('./tools/credits.cjs');
const get=file=>fs.readFileSync(path.resolve(__dirname,file),'utf8').replace(/\r/g,'');
const files={shell:withCredits(get('src/wall.html')),core:['project','paint','lettering','fx','runtime'].map(k=>get('src/'+k+'.js')).join('\n'),player:get('src/player.js'),packaging:get('src/package.js')};
const keys=['r','m','r4','m4','b','br','bm'];
for(const k of keys){
 const layout=k[0]==='b'&&k[1];
 files['engine-'+k]=layout?get('src/layout-'+layout+'.js')+'\n'+get('src/layout-cuts-'+layout+'.js'):get('src/engine-'+k+'.js');
 files['pack-'+k]=k[0]==='b'?'{}':get('assets/'+k+'.json');
}
function script(key,type='text/javascript'){
 const str=files[key];
 if(/<\/script/i.test(str))throw Error(key);
 if(type==='text/javascript')new vm.Script(str);
 return '<script id="'+key+'" type="'+type+'">\n'+str+'\n</script>\n'
}
function studio(){
 files.thumbs=get('assets/thumbs.json');files.marks=get('assets/marks.json');files.editor=get('src/editor.js');
 const scripts=script('core')+script('packaging')+script('player','text/plain')+script('shell','text/plain')+
  keys.map(k=>script('engine-'+k)+script('pack-'+k,'application/json')).join('')+script('thumbs','application/json')+script('marks','application/json')+script('editor');
 return withCredits(get('src/studio.html')).replace('/*STYLE*/',()=>get('src/studio.css')).replace('<!--SCRIPTS-->',()=>scripts)
}
const context=vm.createContext({});
vm.runInContext(files.core+'\n'+files.packaging+'\nObject.assign(globalThis,{newProject,makeWall,readDuo})',context);
const [mode,output]=process.argv.slice(2);
if(!mode){
 const dest=path.join(__dirname,'Folio-Duo.html');
 fs.writeFileSync(dest,studio());console.log(dest);
}else{
 if(!output)throw Error('请指定输出文件名');
 const def=mode.match(/^([rmb]|br|bm)(4)?$/);
 const p=def?context.newProject(def[1][0],def[1][1]):context.readDuo(get(path.resolve(mode)));
 if(def?.[2])p.width=3840;
 const parts=context.makeWall(p,k=>files[k]);
 fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});
 fs.writeFileSync(output,parts.join(''),{flag:'wx'});console.log(output)
}
