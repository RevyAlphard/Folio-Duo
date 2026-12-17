// All drawing coordinates are in 1920 × 1080 design units.
// The outlined and solid registration passes share exactly the same geometry.
function duoNumber(g, value, x, y, w, h, color, outline = 0) {
  const chars = Array.from(String(value ?? '').trim()).slice(0, 3);
  if (!chars.length || !(w > 0 && h > 0)) return;
  const dies = duoNumber.dies || (duoNumber.dies = [
    'M13 0H62L75 13V87L62 100H13L0 87V13ZM25 21V79H50V21Z',
    'M0 17L30 0H55V80H75V100H0V80H28V25L0 41Z',
    'M0 0H64L75 11V48L64 59L25 68V79H75V100H0V59L12 47L50 38V21H0Z',
    'M0 0H64L75 11V41L66 50L75 59V89L64 100H0V79H49V60H14V40H49V21H0Z',
    'M34 0H62V59H75V79H62V100H38V79H0V57ZM19 59H38V26Z',
    'M0 0H75V21H25V38H63L75 50V88L63 100H0V79H50V59H0Z',
    'M13 0H75V21H25V38H63L75 50V88L63 100H13L0 87V13ZM25 59V79H50V59Z',
    'M0 0H75V21L33 100H5L47 21H0Z',
    'M11 0H64L75 11V40L65 50L75 60V89L64 100H11L0 89V60L10 50L0 40V11ZM25 20V40H50V20ZM25 60V80H50V60Z',
    'M12 0H62L75 13V87L62 100H0V79H50V62H12L0 50V12ZM25 21V41H50V21Z'
  ].map(d => new Path2D(d)));
  const span = 82 * chars.length - 7, tilt = 22, sx = w / (span + tilt), sy = h / 100;
  g.save();
  g.translate(x + tilt * sx, y);
  g.transform(sx, 0, -tilt * sx / 100, sy, 0, 0);
  g.fillStyle = g.strokeStyle = color;
  g.lineJoin = 'round';
  g.lineWidth = outline > 0 ? outline / Math.sqrt(sx * sy) : 1;
  g.font = '900 140px "Arial Black", Arial, "Microsoft YaHei", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  for (const c of chars) {
    const d = dies[c];
    if (d) {
      if (outline > 0) g.stroke(d);
      else g.fill(d, 'evenodd');
    } else {
      const a = g.measureText(c), ah = a.actualBoundingBoxAscent + a.actualBoundingBoxDescent;
      if (ah > 0) {
        g.save();
        g.scale(1, 100 / ah);
        if (outline > 0) g.strokeText(c, 37.5, a.actualBoundingBoxAscent, 75);
        else g.fillText(c, 37.5, a.actualBoundingBoxAscent, 75);
        g.restore();
      }
    }
    g.translate(82, 0);
  }
  g.restore();
}

// @example-art
// All interlude labels use original advances. Edit only a marked token.
// A literal separator, country code or unedited name never reflows.
const DUO_CAPTIONS = {
 'SHIRANAMI':[['SHIRANAMI','team']],
 'G R A N D   P R I X':[['G R A N D   P R I X','teamLine',true]],
 'GRAND PRIX':[['GRAND PRIX','teamLine']],
 'M I N A S E':[['M I N A S E','surname',true]],
 'SAEKI':[['SAEKI','surname']],
 'RITSU   /   MINASE':[['RITSU','title'],['   /   '],['MINASE','surname']],
 'MAKI   /   SAEKI':[['MAKI','title'],['   /   '],['SAEKI','surname']],
 'SHIRANAMI   /   37':[['SHIRANAMI','team'],['   /   '],['37','number']],
 'SHIRANAMI    /    37':[['SHIRANAMI','team'],['    /    '],['37','number']],
 'CH  37':[['CH  '],['37','number']],
 'S U Z U K A    /    J P N':[['S U Z U K A','track',true],['    /    '],['J P N','country',true]],
 'SUZUKA  •  JPN':[['SUZUKA','track'],['  •  '],['JPN','country']],
 'SILVERSTONE    •    GBR':[['SILVERSTONE','track'],['    •    '],['GBR','country']],
 '08 JUL 2023   /   Q2':[['08 JUL','date'],[' '],['2023','year'],['   /   '],['Q2','session']],
 'SILVERSTONE':[['SILVERSTONE','track']],
 'SG–26':[['SG–26','role']]
};
function duoCaption(g,kit,str,x,y,size,col,tracking,align,font,weight){
 g.save();g.font=weight+' '+size+'px '+font;g.fillStyle=col;
 const advances=Array.from(str,c=>g.measureText(c).width);
 const total=advances.reduce((a,b)=>a+b,0)+(advances.length-1)*tracking;
 if(align==='center')x-=total*.5;else if(align==='right')x-=total;
 let i=0;
 const tokens=DUO_CAPTIONS[str]||[[str]];
 const v=kit.project.text;
 const omitSeparator=(tokens[2]?.[1]==='country'&&(!v.track.trim()||!v.country.trim()))||
  (tokens[4]?.[1]==='session'&&!duoSessionPair(v));
 for(const [sample,field,spaced] of tokens){
  const start=x,edit=field&&kit.edits[field];
  for(const c of sample){
   if(!edit&&!(omitSeparator&&!field))g.fillText(c,x,y);
   x+=advances[i++]+tracking;
  }
  if(!edit)continue;
  const value=kit.project.text[field].trim();
  if(!value)continue;
  const w=x-start-tracking,chars=Array.from(spaced?Array.from(value).join(' '):value);
  const widths=chars.map(c=>g.measureText(c).width);
  const natural=widths.reduce((a,b)=>a+b,0);
  const gap=Math.min(tracking,Math.max(0,(w-natural)/Math.max(1,chars.length-1)));
  const length=natural+(chars.length-1)*gap,scale=Math.min(1,w/Math.max(1,length));
  // Right-anchored labels can grow into the empty gutter on their outer edge.
  const right=align==='right',outer=right&&i===sample.length;
  const extra=field==='date'?56:field==='session'?32:outer?Math.min(195,Math.max(0,start-(spaced?1490:1020))):0;
  const sx=extra?Math.min(1,(w+extra)/Math.max(1,length)):scale;
  g.save();g.translate(right?start+w-length*sx:start,y);g.scale(sx,1);
  let cursor=0;
  for(let j=0;j<chars.length;j++){g.fillText(chars[j],cursor,0);cursor+=widths[j]+gap}
  g.restore();
 }
 g.restore()
}

// The supplied car and headset SVGs use separate vector paths for their
// decals. Keep the untouched drawing and rasterize just the exposed areas
// beneath the decals. A replacement then follows the object's own motion.
async function duoPrepareDecals(kit,src){
 const car=kit.project.design==='r';
 // Asset, SVG selector, clean tile, centre / fit box / rotation in SVG units.
 const parts=car?[
  ['logo','#sidepod > path[d^="M913 268"],#sidepod > path[d^="M915 286"],#sidepod > path[d^="M919 308"]',[910,242,59,78],[940,281,49,60,-7]],
  ['corporate','#tail > path[d^="M1214 46"],#tail > path[d^="M1169 94"]',[1166,43,51,54],[1191.5,70,44,30,-27]],
  ['auxiliary','#sidepod > g[transform^="translate"]',[988,292,112,69],[1042,326,115,23,-26.5]]
 ]:[
  ['corporate','path[d^="M144 161"],path[d^="M155 166"]',[140,146,49,28],[164,159,45,29,-10]],
  ['auxiliary','g[transform^="translate(148 405)"]',[148,392,97,48],[191,415,78,31,-10]]
 ];
 const bytes=Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0));
 const svg=new DOMParser().parseFromString(new TextDecoder().decode(bytes),'image/svg+xml').documentElement;
 const scale=Number(svg.getAttribute('width'))/svg.viewBox.baseVal.width;
 for(const [,selector] of parts)svg.querySelectorAll(selector).forEach(node=>node.remove());
 const tiles=await Promise.all(parts.map(([,,box])=>{
  svg.setAttribute('viewBox',box.join(' '));
  svg.setAttribute('width',box[2]*scale);svg.setAttribute('height',box[3]*scale);
  return imageFor('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg)))
 }));
 let cached,previous;
 return source=>{
  const marks=parts.map(([key])=>kit.images[key]?.img);
  if(!marks.some(Boolean)){cached=previous=null;return source}
  if(cached&&marks.every((mark,i)=>mark===previous[i]))return cached;
  const c=makeCanvas(source.width,source.height),g=c.getContext('2d');
  g.drawImage(source,0,0);g.scale(scale,scale);
  for(const [i,mark] of marks.entries()){
   if(!mark)continue;
   const [,,box,[x,y,w,h,angle]]=parts[i];
   g.clearRect(...box);g.drawImage(tiles[i],...box);
   g.save();g.translate(x,y);g.rotate(angle*Math.PI/180);
   fitImage(g,mark,0,0,w,h);g.restore()
  }
  previous=marks;cached=c;return cached
 }
}

// @end-example-art
const DUO_TYPE = {
 sans:'Arial, "Microsoft YaHei", sans-serif',
 black:'"Arial Black", Arial, "Microsoft YaHei", sans-serif',
 jp:'"Noto Sans JP", "Yu Gothic", "Microsoft YaHei", sans-serif',
 mono:'Consolas, "Microsoft YaHei", monospace'
};
// Geometry is expressed in the source artwork's 1920 × 1080 coordinate system.
// The same crop and the same motion are used on the standard and UHD passes.
function duoText(g,box,value,x,y,size,color,tracking,family='mono',weight=700,align='left',skew=0,outline=0){
 const text=String(value).trim();if(!text)return;
 const [l,t,r,b]=box;
 g.save();g.beginPath();g.rect(l,t,r-l,b-t);g.clip();
 g.fillStyle=g.strokeStyle=color;g.textAlign='left';g.textBaseline='alphabetic';
 g.font=weight+' '+size+'px '+DUO_TYPE[family];
 g.letterSpacing=tracking+'px';
 let m=g.measureText(text);
 const space=r-l-1;
 if(m.width>space&&tracking>0&&text.length>1){
  g.letterSpacing=Math.max(0,tracking-(m.width-space)/(text.length-1))+'px';
  m=g.measureText(text);
 }
 const sy=Math.min(1,(b-t-1)/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
 const slant=Math.tan(skew*Math.PI/180)*sy;
 const skewWidth=Math.abs(slant)*(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
 const sx=Math.min(1,Math.max(1,space-skewWidth)/Math.max(1,m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight));
 const baseline=clamp(y,t+m.actualBoundingBoxAscent*sy+.25,b-m.actualBoundingBoxDescent*sy-.25);
 const anchor=x-(align==='right'?m.width*sx:align==='center'?m.width*sx/2:0);
 const left=-m.actualBoundingBoxLeft*sx+Math.min(-slant*m.actualBoundingBoxAscent,slant*m.actualBoundingBoxDescent);
 const right=m.actualBoundingBoxRight*sx+Math.max(-slant*m.actualBoundingBoxAscent,slant*m.actualBoundingBoxDescent);
 const origin=clamp(anchor,l-left+.25,r-right-.25);
 g.translate(origin,baseline);g.transform(sx,0,slant,sy,0,0);
 if(outline){g.lineWidth=outline;g.strokeText(text,0,0)}else g.fillText(text,0,0);
 g.restore()
}
function duoCorporateName(g,value,color){
 if(value)duoText(g,[1710,107,1834,134],value,1829,127,14,color,3.2,'jp',700,'right')
}
function duoSessionPair(v){
 return v.session.trim()&&(v.date.trim()||v.year.trim())
}
// Maki's printed line has independent fixed advances. Keep the original
// pixels for each untouched slot, including the slash between date and session.
function duoMakiDate(g,v,color,edits){
 function slot(key,left,right,x){
  if(edits&&!edits[key])return;
  if(edits)g.clearRect(left,518,right-left,30);
  duoText(g,[left,518,right,548],v[key],x,539,17.2,color,2.65)
 }
 slot('date',1258,1340,1264);
 slot('year',1341,1403,1348.75);
 slot('session',1425,1463,1433.5);
 if(edits){
  if(!duoSessionPair(v))g.clearRect(1404,518,20,30)
 }else if(duoSessionPair(v))duoText(g,[1404,518,1424,548],'/',1409,539,17.2,color,2.65)
}
// Vertical type on the right pit board. Only replace the ink in the edited slot.
function duoTrackRail(g,v,color,edits,background){
 const spaced=s=>Array.from(s.trim()).join(' ');
 g.save();g.translate(1872,64);g.rotate(Math.PI/2);
 function slot(box,value,x,show){
  if(!show)return;
  if(background){
   g.fillStyle=background;g.fillRect(box[0],box[1],box[2]-box[0],box[3]-box[1])
  }
  duoText(g,box,value,x,0,15,color,1.9)
 }
 const pair=v.track.trim()&&v.country.trim();
 slot([-4,-18,116,9],spaced(v.track),0,!edits||edits.track);
 slot([118,-18,134,9],pair?'/':'',121,!edits||!pair);
 slot([137,-18,196,9],spaced(v.country),142,!edits||edits.country);
 g.restore()
}
function duoCountryMargin(g,value,erase){
 g.save();g.translate(23,160);g.rotate(Math.PI/2);
 if(erase)g.clearRect(-4,-14,value.trim()?32:46,20);
 duoText(g,[-4,-14,28,6],value,0,0,11.5,'#92afba',2);
 g.restore()
}
// Keep the original rail intact when a cut has no printed slot for a field.
// Extra event details appear only for values supplied by the editor.
function duoRaceDetails(g,kit,cut,color){
 const v=kit.project.text;
 function slot(key,left,right,y,size,gap,align='right'){
  if(!kit.edits[key]||!v[key].trim())return;
  duoText(g,[left,y-size-3,right,y+5],v[key],align==='right'?right:left,y,size,color,gap,'mono',700,align)
 }
 if(cut==='radio'){
  const edge=projectLayout(kit.project)==='r'?1685:1650;
  slot('grandPrix',edge-480,edge-89,1043,17,2.3);
  slot('year',edge-70,edge,1043,17,3)
 }else if(cut==='car'){
  slot('grandPrix',1490,1750,1019,14,1.65);
  slot('year',1763,1817,1019,14,2.5)
 }else{
  slot('country',78,162,1064,17,3,'left');
  slot('grandPrix',182,625,1064,17,2.5,'left')
 }
}
function duoRadioTrack(g,v,edge,y,color){
 const country=v.country.trim(),track=v.track.trim();
 if(track&&country){
  g.fillStyle=color;g.beginPath();g.arc(edge-98,y-8,3.5,0,Math.PI*2);g.fill()
 }
 duoText(g,[1090,y-27,edge-124,y+7],track,edge-124,y,23,color,4.85,'black',900,'right');
 duoText(g,[edge-78,y-27,edge,y+7],country,edge,y,23,color,4.2,'black',900,'right')
}
// @example-art
// Apply only supplied marks, after the colour pass. The audio bars, divider,
// team lettering and the other marks stay on the original transparent plate.
function duoBadge(s,source,images,key){
 let c,g;
 function place(item,l,t,w,h,cx,cy,ww,hh){
  if(!item)return;
  if(!c){
   c=makeCanvas(source.width,source.height);g=c.getContext('2d');
   g.drawImage(source,0,0);g.scale(c.width/s.w,c.height/s.h);g.translate(-s.x,-s.y)
  }
  g.clearRect(l,t,w,h);fitImage(g,item.img,cx,cy,ww,hh)
 }
 if(key==='header'||key==='headerX'){
  place(images.logo,74,39,78,84,112.5,81,73,81)
 }else if(key==='team'){
  place(images.logo,1501,40,82,90,1541.5,84,73,82);
  place(images.corporate,1330,50,79,48,1369.5,73.5,69,36)
 }else if(key==='tx'||key==='txX'){
  place(images.auxiliary,80,671,184,60,169,698.5,176,53)
 }else if(key==='voice'){
  place(images.auxiliary,1664,569,184,67,1756,602,172,56)
 }
 return c||source
}
function duoEditPlate(kit,key,s){
 const {text:v,design}=kit.project,e=kit.edits;
 const r=design==='r',blue=key.endsWith('X'),name=blue?key.slice(0,-1):key;
 const P=blue?'#101c34':'#e9e4da',K=blue?'#f0f6f5':'#161b24',T=blue?'#49d5eb':'#074556';
 const M=blue?'#b1f9f2':'#e9e4da',mint=blue?'#b1f9f2':'#97eee1';
 const source=s.img,sx=source.width/s.w,sy=source.height/s.h;
 let c,g;
 function edit(){
  if(!c){
   c=makeCanvas(source.width,source.height);g=c.getContext('2d');
   g.drawImage(source,0,0);g.scale(sx,sy);g.translate(-s.x,-s.y)
  }
  return g
 }
 function clear(box,fill){
  const [l,t,right,bottom]=box;
  edit();
  if(fill){g.fillStyle=fill;g.fillRect(l,t,right-l,bottom-t)}
  else g.clearRect(l,t,right-l,bottom-t)
 }
 function text(k,box,...metrics){
  if(!e[k])return;
  clear(box);duoText(g,box,v[k],...metrics)
 }
 const code=Array.from(v.surname).slice(0,3).join(' ');
 const digits=Array.from(v.number).join(' ');
 if(r){
  if(name==='base'&&(e.country||e.track)){
   duoTrackRail(edit(),v,blue?'#0c172a':P,e,blue?'#94253b':'#c72e2a');
   if(e.track){
    // Four small track labels are printed over the diagonal grid. Borrow
    // a clean cell one grid pitch away so the grid and slashes stay intact.
    const grid=g.getTransform();
    for(let i=0;i<4;i++){
     g.save();g.translate(571,1058);g.rotate(-Math.PI/4);g.translate(403*i,0);
     g.save();g.beginPath();g.rect(39,-7,58,15);g.clip();g.setTransform(grid);
     const offset=i===3?120:-120;
     g.drawImage(source,offset,-offset,1920,1080);g.restore();
     duoText(g,[39,-7,97,8],v.track,42.8,5,13,T,1.4);g.restore()
    }
   }
  }else if(name==='word'||name==='echoC'||name==='echoR'){
   if(e.title){clear([0,290,710,465]);duoWord(g,s,v.title,r,blue,name)}
  }else if(name==='tag'){
   text('project',[79,254,394,299],82,285,25,K,12,'sans',800);
   text('local',[448,254,676,298],675,284,30,T,5.4,'jp',750,'right');
   text('surname',[79,464,486,538],81,520,49,blue?'#ff5150':'#c72e2a',14.8,'black',900);
   text('role',[492,473,676,537],677,518,24,K,4,'mono',700,'right');
   text('track',[79,562,198,594],82,590,17,K,4.3);
   if(!v.track.trim()||!v.grandPrix.trim())clear([200,562,218,594]);
   text('grandPrix',[225,562,594,594],232,590,17,K,3.3);
   text('year',[602,562,674,594],611,590,17,T,4);
  }else if(name==='water'){
   if(e.project){
    clear([0,80,1920,320]);g.save();g.globalAlpha=.09;
    duoText(g,[0,93,1899,315],v.project,-21,275,247,K,-12,'black',900,'left',0,1.35);g.restore()
   }
   if(e.surname){
    clear([0,720,1920,1080]);g.save();g.globalAlpha=.08;
    duoText(g,[627,735,1899,1067],v.surname,634,1060,303,K,-10,'black',900,'left',0,1.5);g.restore()
   }
  }else if(name==='header'){
   text('team',[154,43,410,89],153,78,33,K,-1.4,'black',900,'left',-12);
   text('teamLine',[154,89,410,115],156,104,14,T,6,'sans',800);
   if(e.surname){
    const box=[440,90,489,113];clear(box);duoText(g,box,code,442,105,13,K,1.4)
   }
   if(e.number){
    const box=[490,90,546,113];clear(box);duoText(g,box,digits,493.3,105,13,K,1.4)
   }
  }else if(name==='tx'){
   text('quote',[98,735,290,778],102,765,19,K,1.2);
  }else if(name==='no37'){
   const ink=blue?'#eafeff':P;
   if(e.surname){
    const box=[1013,321,1066,336];clear(box);
    duoText(g,box,code,1039.92,331.82,8.64,ink,2.484,'black',900,'center')
   }
   if(e.number){
    clear([915,338,1156,463]);duoNumber(g,v.number,920,342,232,115,ink)
   }
  }else if(name==='foot'){
   const ink=blue?'#e8faf7':K;
   if(e.number){
    const box=[1739,887,1861,960];clear(box,P);
    duoText(g,box,v.number,1835,951,81,ink,-5.6,'black',900,'right',-12)
   }
   if(e.team||e.role){
    edit().save();g.translate(1541,1049);g.rotate(-Math.PI/4);
    for(const [key,l,h,x] of [['team',32,246,38],['role',294,409,301]]){
     if(!e[key])continue;
     const box=[l,-11,h,9];clear(box,ink);
     duoText(g,box,Array.from(v[key]).join(' '),x,4,15,P,3.7)
    }
    g.restore()
   }
  }
 }else if(name==='legend'&&e.country){
  duoCountryMargin(edit(),v.country,true)
 }else if(name==='n37'&&e.number){
  // The translucent telemetry numeral rides the same layer as the original.
  clear([s.x,s.y,s.x+s.w,s.y+s.h]);
  g.save();g.translate(161,177);g.scale(1.68,1.68);
  g.save();g.transform(1,0,-Math.tan(11*Math.PI/180),1,0,0);
  g.strokeStyle='#97eee152';g.lineWidth=.42;g.setLineDash([4,4]);g.beginPath();
  for(const [y,right] of [[0,387],[203,339],[100,329]]){g.moveTo(-8,y);g.lineTo(right,y)}
  g.stroke();g.restore();
  const ink=(dx,dy,color,stroke)=>duoNumber(g,v.number,dx-39.5,dy,382.5,203,color,stroke);
  ink(0,0,'#06354659');ink(0,0,'#52a8af29');
  g.save();g.beginPath();
  for(let i=0;i<203;i+=4)g.rect(-48,i,400,1.25);
  g.clip();ink(0,0,'#97eee136');g.restore();
  ink(-6,5,'#97eee14a',.6);ink(0,0,'#83c8c6ad',1);
  g.strokeStyle='#97eee1cc';g.lineWidth=.8;g.beginPath();
  for(const x of [0,156,166,343]){g.moveTo(x-4.5,0);g.lineTo(x+4.5,0);g.moveTo(x,-4.5);g.lineTo(x,4.5)}
  g.stroke();g.restore()
 }else if(name==='team'){
  text('team',[1594,47,1859,89],1598,81,37,M,1.7,'black',900,'left',-13);
  text('teamLine',[1594,91,1859,126],1599,114,16,mint,10.18,'black',900);
  if(e.surname){
   const box=[1143,82,1190,101];clear(box);duoText(g,box,code,1146,95,12.5,'#92afba',1.2)
  }
  if(e.number){
   const box=[1206,82,1250,101];clear(box);duoText(g,box,digits,1210,95,12.5,'#92afba',1.2)
  }
 }else if(name==='title'||name==='icy'||name==='hot'){
  if(e.title){clear([1151,220,1849,398]);duoWord(g,s,v.title,r,blue,name)}
  if(name==='title'){
   text('project',[1152,164,1426,200],1158,192,23.5,M,10,'sans',850);
   text('local',[1494,150,1850,204],1843,192,33,M,6.4,'jp',800,'right');
   text('surname',[1149,411,1500,482],1156,468,54,mint,17,'black',900);
   text('role',[1510,431,1846,482],1841,464,22.5,M,3.55,'sans',700,'right');
   if(e.date||e.year||e.session)duoMakiDate(edit(),v,blue?M:'#92afba',e);
   text('grandPrix',[1465,515,1662,553],1563.5,539,15.5,blue?M:'#d5ded8',1.8,'mono',700,'center');
   text('track',[1666,512,1845,555],1839,539,16.5,blue?M:'#d5ded8',4.5,'sans',700,'right')
  }
 }else if(name==='voice'){
  text('quote',[1438,642,1849,694],1843,677,30,'#e9e4da',1.15,'mono',600,'right')
 }
 return c||source
}

// @end-example-art
function duoLayoutWord(g,kit,style,blue,pass){
 // The unbranded layouts draw letters from outlines only. No preset artwork is sampled.
 const value=kit.project.text.title.trim();if(!value)return;
 g.save();g.textAlign='left';g.letterSpacing='0px';
 duoWord(g,null,value,style==='r',blue,pass,kit.changed?kit.project.colors:null);
 g.restore()
}
// If an original letter sheet is available use its native ink and echo passes.
function duoWord(g,s,value,r,blue,pass,palette=null){
 const str=value.trim();if(!str)return;
  const face = duoWord.face || (duoWord.face = Object.fromEntries(Object.entries({
    A: [97,'M0 100L41 0H56L97 100H81L71 75H26L16 100ZM31 62H66L48.5 18Z'],
    B: [78,'M0 0H44Q75 0 75 26Q75 41 62 48Q78 54 78 72Q78 100 46 100H0ZM14 13V42H44Q60 42 60 27Q60 13 43 13ZM14 55V87H46Q63 87 63 71Q63 55 45 55Z'],
    C: [92,'M92 24L80 32C64 1 15 10 15 50C15 90 64 99 80 68L92 76C70 117 0 105 0 50C0 -5 70 -17 92 24Z'],
    D: [89,'M0 0H36C107 0 107 100 36 100H0ZM14 14V86H36C87 86 87 14 36 14Z'],
    E: [72,'M0 0H72V14H14V43H65V56H14V86H72V100H0Z'],
    F: [72,'M0 0H72V14H14V44H65V58H14V100H0Z'],
    G: [97,'M91 22L80 31C59 0 15 14 15 50C15 96 77 99 81 59H49V46H97C101 117 0 119 0 50C0 -2 65 -17 91 22Z'],
    H: [82,'M0 0H14V43H68V0H82V100H68V57H14V100H0Z'],
    I: [15,'M0 0H15V100H0Z'],
    J: [67,'M53 0H67V66C67 112 0 112 0 68H14C14 94 53 94 53 66Z'],
    K: [83,'M0 0H14V100H0ZM18 49L61 0H80L36 49L83 100H63L18 52Z'],
    L: [68,'M0 0H14V86H68V100H0Z'],
    M: [108,'M0 100V0H15L54 61L93 0H108V100H94V25L60 79H48L14 25V100Z'],
    N: [87,'M0 100V0H14L73 76V0H87V100H73L14 24V100Z'],
    O: [100,'M50 0A50 50 0 1 0 50 100A50 50 0 1 0 50 0ZM50 14A35.5 36 0 1 1 50 86A35.5 36 0 1 1 50 14Z'],
    P: [78,'M0 0H46C89 0 89 64 46 64H14V100H0ZM14 14V50H45C69 50 69 14 45 14Z'],
    Q: [100,'M50 0A50 50 0 0 1 90 80L100 91L90 100L80 90A50 50 0 1 1 50 0ZM50 14A36 36 0 1 0 70 80L55 65L65 56L80 70A36 36 0 0 0 50 14Z'],
    R: [84,'M0 0H46C85 0 90 55 54 62L84 100H66L28 50H45C70 50 70 14 45 14H14V100H0Z'],
    S: [78,'M77 26L63 28C61 8 17 7 17 27C17 47 78 34 78 70C78 110 3 111 0 73L14 71C17 92 63 92 63 72C63 48 2 64 2 28C2 -9 73 -10 77 26Z'],
    T: [86,'M0 0H86V14H50V100H36V14H0Z'],
    U: [84,'M0 0H14V58C14 95 70 95 70 58V0H84V58C84 114 0 114 0 58Z'],
    V: [96,'M0 0H16L48 81L80 0H96L56 100H40Z'],
    W: [135,'M0 0H15L37 80L60 0H75L98 80L120 0H135L106 100H90L67.5 24L45 100H29Z'],
    X: [92,'M0 0H18L46 38L74 0H92L55 50L92 100H74L46 62L18 100H0L37 50Z'],
    Y: [92,'M0 0H17L46 46L75 0H92L53 60V100H39V60Z'],
    Z: [80,'M0 0H80V12L19 86H80V100H0V88L61 14H0Z'],
    ' ': [25,''], '-': [44,'M0 43H44V56H0Z']
  }).map(([key,[width,path]]) => [key,[width,new Path2D(path)]])));

 const native=r?{R:[82,199],I:[228.3,246.1],T:[281.6,398.64],S:[416.9,526.65],U:[560.09,674]}:
   {M:[1158,1346],A:[1379,1566],K:[1601,1767],I:[1805,1839]};
 const [x,y,w,h]=r?[82,321,592,131.67]:[1158,229,681,160];
 const solid=(palette?{echoC:palette[3],echoR:palette[2],icy:palette[3],hot:palette[2]}:
  {echoC:'#67e6f4',echoR:'#c72e2a',icy:'#9af5e8',hot:'#c73c3b'})[pass];
 const base=solid||(palette?palette[r!==blue?1:0]:r?(blue?'#f0f6f5':'#161b24'):(blue?'#0d3447':'#e9e4da'));
 const accent=solid||(palette?palette[r?2:3]:r?(blue?'#ff5150':'#c72e2a'):(blue?'#92f8eb':'#97eee1'));
 const technical=blue&&!r,letters=Array.from(str);
 g.save();g.textBaseline='alphabetic';g.font=(r?700:900)+' 128px '+DUO_TYPE.sans;
 const items=letters.map(c=>{
  if(s&&native[c])return {crop:native[c][0],width:native[c][1]-native[c][0]};
  if(face[c])return {curve:face[c][1],width:(face[c][0]+(r?0:4))*h/100};
  const m=g.measureText(c);
  return {char:c,m,width:Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight)*h/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)}
 });
 const gap=r?30:34;
 const width=items.reduce((n,o)=>n+o.width+gap,-gap);
 const kx=Math.min(1.17,w/width),ky=Math.min(1,1.7*kx);
 g.translate(r?x:x+w-width*kx,y+(1-ky)*h/2);g.scale(kx,ky);
 const sx=s?s.img.width/s.w:1,sy=s?s.img.height/s.h:1;
 for(const [i,o] of items.entries()){
  g.save();
  if(o.crop!==undefined){
   const top=r?317.5:226,bottom=r?457:392;
   const l=Math.max(s.x,o.crop-2),right=Math.min(s.x+s.w,o.crop+o.width+2);
   g.drawImage(s.img,(l-s.x)*sx,(top-s.y)*sy,(right-l)*sx,(bottom-top)*sy,l-o.crop,top-y,right-l,bottom-top)
  }else if(o.curve||o.char){
   const paint=col=>{
    g.save();g.fillStyle=col;g.lineJoin='round';
    if(o.curve){
     const k=h/(r?100:104);
     g.scale(k,k);if(!r)g.translate(2,2);
     g.fill(o.curve,'evenodd');
     if(!r){g.strokeStyle=col;g.lineWidth=4;g.stroke(o.curve)}
     if(technical){g.strokeStyle='#b8fafa';g.lineWidth=1.45/k;g.stroke(o.curve)}
    }else{
     const m=o.m,scale=h/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
     g.scale(scale,scale);
     g.fillText(o.char,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
     if(technical){g.strokeStyle='#b8fafa';g.lineWidth=1.45/scale;g.strokeText(o.char,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)}
    }
    g.restore()
   };
   paint(base);
   if(!solid){
    g.beginPath();
    if(i%2)g.rect(-2,h*.74,o.width+4,h*.3);
    else{g.moveTo(-2,-2);g.lineTo(o.width+2,-2);g.lineTo(o.width+2,h*.23);g.lineTo(-2,h*.41);g.closePath()}
    g.clip();paint(accent)
   }
  }
  g.restore();g.translate(o.width+gap,0)
 }
 g.restore()
}
