// 编辑器和命令行共用的独立 HTML 打包函数。仅装入当前方案用到的渲染器与图层。
function makeWall(project,source){
 const p=validate(project),id=engineId(p);
 // No preset art, stock copy, decal tables or fallback caption templates in blank exports.
 const core=p.design==='b'?source('core').replace(/\/\/ @example-art\b[\s\S]*?\/\/ @end-example-art\b/g,''):source('core');
 let bank=p.design==='b'?'{}':source('pack-'+id);
 if(p.design!=='b'&&(p.assets.hero0||p.assets.hero1)){
  const o=JSON.parse(bank);
  for(let i=0;i<2;i++)if(p.assets['hero'+i]){
   for(const key of ['ritsu','ritsuX','ritsuCore','portrait','blueprint'])delete o['cam'+i][key]
  }
  bank=serialize(o);
 }
 const end='</scr'+'ipt>\n';
 // Blank layouts contain only the general template and the user's own imports.
 const shell=source('shell');
 const header=p.design==='b'?shell.replace(/<!--BEGIN-ASSET-TERMS-->[\s\S]*?<!--END-ASSET-TERMS-->/g,''):shell;
 return [header,'\n<script type="application/json" id="duo-project">',serialize(p),end,
   '<script type="application/json" id="duo-art" data-engine="'+id+'">',bank,end,
   '<script>\n"use strict";\n',core,'\n',source('engine-'+id),'\n',source('player'),'\n',end,'</body></html>'];
}
