// 左文右人。保留律版的冲击曲线、扫屏、双快门和机械轮盘。
// 全部图形均由路径即时生成。姓名、编号和各处标志均只读取当前工程。
function layoutSceneR(canvas,kit,index){
const V=canvas,ctx=V.getContext('2d',{alpha:false}),W=1920,H=1080;
const {sin,cos,PI}=Math,tau=PI*2,frac=x=>x-Math.floor(x);
const cfg={motion:{}};
const COL={cyanBright:'#a5f5ff',paperWhite:'#f4f1ea'};
const night={paper:'#0c172a',ink:'#e8faf7',red:'#ff5150',ice:'#a0f7ff',petrol:'#49d5eb',cyan:'#a0f7ff',pink:'#fc454c',bright:'#ffffff'};
let day,pattern,inkKey,images;
function wrapPhase(p) {
  return ((p % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutExpo(t) {
  t = clamp(t, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutExpo(t) {
  t = clamp(t, 0, 1);
  if (t === 0 || t === 1) return t;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

function easeInOutQuint(t) {
  t = clamp(t, 0, 1);
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function easeOutQuart(t) {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 4);
}

function beatPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return Math.sin(easeOutQuart(u) * (Math.PI * 0.5));
  }
  const u = (p - peak) / (t1 - peak);
  return 1 - easeInOutQuint(u);
}

function sharpPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return easeOutExpo(u) * Math.sin(u * Math.PI * 0.5);
  }
  const u = (p - peak) / (t1 - peak);
  return (1 - easeInOutQuint(u)) * Math.cos(u * Math.PI * 0.5);
}

function computeKineticState(pRaw) {
  const p = wrapPhase(pRaw);

  const surge = cfg.motion.surge ? sharpPulse(p, 0.13, 0.172, 0.26) : 0;
  const slashIntensity = cfg.motion.sweep ? beatPulse(p, 0.35, 0.445, 0.55) : 0;
  const splitIntensity = cfg.motion.split ? sharpPulse(p, 0.62, 0.658, 0.73) : 0;
  const counterIntensity = cfg.motion.reverse ? beatPulse(p, 0.80, 0.855, 0.93) : 0;

  let shakeX = 0;
  let shakeY = 0;
  let zoomKick = 0;

  if (surge > 0) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const osc = Math.sin(u * Math.PI * 6);
    const osc2 = Math.cos(u * Math.PI * 9);
    shakeX += surge * (5.5 * osc + 2.5 * osc2);
    shakeY += surge * (-4.0 * osc2 + 2.0 * Math.sin(u * Math.PI * 11));
    zoomKick += surge * 0.016;
  }

  if (slashIntensity > 0) {
    const u = (p - 0.35) / (0.55 - 0.35);

    const whip = Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 8);
    shakeX += slashIntensity * (9.5 * whip + 3.2 * crisp);
    shakeY += slashIntensity * (7.0 * whip - 2.6 * Math.cos(u * Math.PI * 7));
    zoomKick += slashIntensity * 0.028;
  }

  if (splitIntensity > 0) {
    const u = (p - 0.62) / (0.73 - 0.62);

    const snap = Math.sin(u * Math.PI * 5);
    shakeX += splitIntensity * (8.5 * snap);
    shakeY += splitIntensity * (-2.2 * Math.sin(u * Math.PI * 8));
    zoomKick += splitIntensity * 0.014;
  }

  if (counterIntensity > 0) {
    const u = (p - 0.80) / (0.93 - 0.80);

    const whip = -Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 7);
    shakeX += counterIntensity * (7.5 * whip + 2.4 * crisp);
    shakeY += counterIntensity * (5.8 * whip + 2.0 * Math.cos(u * Math.PI * 6));
    zoomKick += counterIntensity * 0.020;
  }

  return {
    surge,
    slashIntensity,
    splitIntensity,
    counterIntensity,
    shakeX,
    shakeY,
    zoomKick,
  };
}
function traceDiagonalStrip(ctx, topX, width) {
  ctx.beginPath();
  ctx.moveTo(topX, 0);
  ctx.lineTo(topX + width, 0);
  ctx.lineTo(topX + width - H, H);
  ctx.lineTo(topX - H, H);
  ctx.closePath();
}

function drawDiagonalBlade(ctx, topX, width, color, alpha = 1) {
  if (width <= 0.5 || alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  traceDiagonalStrip(ctx, topX, width);
  ctx.fill();
  ctx.restore();
}

function drawDiamondShockwave(ctx, cx, cy, rx, ry, rot, lineWidth, color, alpha) {
  if (alpha <= 0.005 || rx <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "miter";
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawChoreographedOverlays(
  ctx,
  pRaw,
  kineticState,
  drawInvertedWorldFn,
  torchPos
) {
  const p = wrapPhase(pRaw);
  const tx = torchPos && typeof torchPos.x === "number" ? torchPos.x : 1120;
  const ty = torchPos && typeof torchPos.y === "number" ? torchPos.y : 420;

  if (cfg.motion.surge && p > 0.13 && p < 0.26) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const surge = kineticState ? kineticState.surge : sharpPulse(p, 0.13, 0.172, 0.26);
    const expand = easeOutExpo(u);
    const fadeOut = 1 - easeInOutQuint(clamp((u - 0.35) / 0.65, 0, 1));

    ctx.save();

    const rayCount = 24;
    for (let i = 0; i < rayCount; i++) {
      const baseAngle = (i / rayCount) * Math.PI * 2 + 0.18;

      const tier = i % 3;
      const rInner = lerp(34, 240 + tier * 55, expand);
      const len = (180 + tier * 170) * (0.35 + 0.85 * surge);
      const rOuter = rInner + len;
      const lw = tier === 0 ? 4.5 : tier === 1 ? 2.4 : 1.5;

      ctx.strokeStyle =
        tier === 0 ? COL.cyanBright : tier === 1 ? COL.magenta : COL.indigo;
      ctx.globalAlpha = (tier === 0 ? 0.92 : 0.72) * fadeOut * clamp(surge * 1.4, 0, 1);
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(tx + Math.cos(baseAngle) * rInner, ty + Math.sin(baseAngle) * rInner);
      ctx.lineTo(tx + Math.cos(baseAngle) * rOuter, ty + Math.sin(baseAngle) * rOuter);
      ctx.stroke();
    }

    const r1 = lerp(24, 620, expand);
    const lw1 = lerp(10, 2, u);
    drawDiamondShockwave(
      ctx,
      tx,
      ty,
      r1 * 1.18,
      r1 * 0.86,
      Math.PI / 9,
      lw1,
      COL.cyan,
      0.92 * fadeOut
    );

    const u2 = clamp((u - 0.12) / 0.88, 0, 1);
    if (u2 > 0) {
      const expand2 = easeOutExpo(u2);
      const r2 = lerp(18, 490, expand2);
      const fade2 = 1 - easeInOutQuint(clamp((u2 - 0.3) / 0.7, 0, 1));
      drawDiamondShockwave(
        ctx,
        tx,
        ty,
        r2 * 0.92,
        r2 * 1.15,
        -Math.PI / 7,
        lerp(7, 1.5, u2),
        COL.magenta,
        0.88 * fade2
      );
    }

    const barReach = easeOutExpo(clamp(u * 2.1, 0, 1)) * (1 - easeInOutQuint(clamp((u - 0.42) / 0.58, 0, 1)));
    const marginBars = [
      { y: 124, h: 6, maxW: 360, side: "left", col: COL.cyan },
      { y: 142, h: 2.5, maxW: 240, side: "left", col: COL.magenta },
      { y: 894, h: 5, maxW: 410, side: "left", col: COL.magenta },
      { y: 196, h: 5, maxW: 380, side: "right", col: COL.cyanBright },
      { y: 214, h: 2.5, maxW: 260, side: "right", col: COL.indigo },
      { y: 928, h: 6, maxW: 340, side: "right", col: COL.cyan },
    ];
    for (let i = 0; i < marginBars.length; i++) {
      const b = marginBars[i];
      const bw = b.maxW * barReach;
      if (bw < 1) continue;
      ctx.fillStyle = b.col;
      ctx.globalAlpha = 0.92 * fadeOut;
      const bx = b.side === "left" ? 0 : W - bw;
      ctx.fillRect(bx, b.y, bw, b.h);
    }

    ctx.restore();
  }

  if (cfg.motion.sweep && p > 0.35 && p < 0.55) {
    const u = (p - 0.35) / (0.55 - 0.35);
    const e = easeInOutExpo(u);
    const env = Math.sin(u * Math.PI);

    const pos = lerp(-780, W + H + 920, e);
    const mainHalfW = 290 * env + 70 * Math.pow(env, 0.45);

    if (drawInvertedWorldFn && mainHalfW > 2 && pos + mainHalfW > 0 && pos - mainHalfW < W+H) {
      ctx.save();
      traceDiagonalStrip(ctx, pos - mainHalfW, mainHalfW * 2);
      ctx.clip();
      drawInvertedWorldFn(ctx);
      ctx.restore();
    }

    const uTrail = clamp((u - 0.055) / 0.945, 0, 1);
    if (drawInvertedWorldFn && uTrail > 0 && uTrail < 1) {
      const eTrail = easeInOutExpo(uTrail);
      const trailPos = lerp(-960, W + H + 760, eTrail);
      const trailW = 116 * Math.sin(uTrail * Math.PI);
      if (trailW > 3 && trailPos + trailW*.5 > 0 && trailPos - trailW*.5 < W+H) {
        ctx.save();
        traceDiagonalStrip(ctx, trailPos - trailW * 0.5, trailW);
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();

        drawDiagonalBlade(ctx, trailPos + trailW * 0.5, 5, COL.cyanBright, 0.9);
      }
    }

    const bladeScale = 0.35 + 0.65 * env;
    drawDiagonalBlade(ctx, pos + mainHalfW + 10, 62 * bladeScale, COL.cyan, 0.97);
    drawDiagonalBlade(ctx, pos + mainHalfW + 84, 18 * bladeScale, COL.magenta, 0.96);
    drawDiagonalBlade(ctx, pos + mainHalfW - 4, 4.5, COL.paperWhite, 0.98);
    drawDiagonalBlade(ctx, pos - mainHalfW - 46 * bladeScale - 10, 42 * bladeScale, COL.indigo, 0.94);
    drawDiagonalBlade(ctx, pos - mainHalfW - 96 * bladeScale - 18, 13 * bladeScale, COL.ink, 0.90);
  }

  if (cfg.motion.split && p > 0.62 && p < 0.73) {
    const u = (p - 0.62) / (0.73 - 0.62);

    let openAmt = 0;
    if (u < 0.28) {
      openAmt = easeOutExpo(u / 0.28);
    } else if (u < 0.68) {
      openAmt = 1;
    } else {
      openAmt = 1 - easeInOutExpo((u - 0.68) / 0.32);
    }

    if (openAmt > 0.005) {
      const skew = 76;

      const urMaxW = 790;
      const urW = urMaxW * openAmt;
      const urX = W - urW;
      const urY = 128;
      const urH = 228;

      if (drawInvertedWorldFn && urW > 4) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(urX + skew, urY);
        ctx.lineTo(W + 4, urY);
        ctx.lineTo(W + 4, urY + urH);
        ctx.lineTo(urX, urY + urH);
        ctx.closePath();
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = COL.cyan;
      ctx.fillRect(urX + skew - 18, urY - 8, urW - skew + 22, 8);
      ctx.fillStyle = COL.magenta;
      ctx.fillRect(urX - 10, urY + urH, urW + 14, 6);

      ctx.fillStyle = COL.paperWhite;
      ctx.beginPath();
      ctx.moveTo(urX + skew - 6, urY);
      ctx.lineTo(urX + skew + 4, urY);
      ctx.lineTo(urX + 4, urY + urH);
      ctx.lineTo(urX - 6, urY + urH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const llMaxW = 820;
      const llW = llMaxW * openAmt;
      const llY = 696;
      const llH = 224;

      if (drawInvertedWorldFn && llW > 4) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-4, llY);
        ctx.lineTo(llW, llY);
        ctx.lineTo(llW - skew, llY + llH);
        ctx.lineTo(-4, llY + llH);
        ctx.closePath();
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = COL.magenta;
      ctx.fillRect(0, llY - 7, llW + 12, 7);
      ctx.fillStyle = COL.cyan;
      ctx.fillRect(0, llY + llH, Math.max(0, llW - skew + 18), 8);

      ctx.fillStyle = COL.cyanBright;
      ctx.beginPath();
      ctx.moveTo(llW - 4, llY);
      ctx.lineTo(llW + 6, llY);
      ctx.lineTo(llW - skew + 6, llY + llH);
      ctx.lineTo(llW - skew - 4, llY + llH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  if (cfg.motion.reverse && p > 0.80 && p < 0.93) {
    const u = (p - 0.80) / (0.93 - 0.80);
    const e = easeInOutExpo(u);
    const env = Math.sin(u * Math.PI);

    const pos = lerp(W + H + 320, -420, e);
    const sliverW = 165 * env;

    if (drawInvertedWorldFn && sliverW > 3 && pos + sliverW*.5 > 0 && pos - sliverW*.5 < W+H) {
      ctx.save();
      traceDiagonalStrip(ctx, pos - sliverW * 0.5, sliverW);
      ctx.clip();
      drawInvertedWorldFn(ctx);
      ctx.restore();
    }

    const s = 0.4 + 0.6 * env;
    drawDiagonalBlade(ctx, pos - sliverW * 0.5 - 30 * s, 26 * s, COL.cyan, 0.96);
    drawDiagonalBlade(ctx, pos - sliverW * 0.5 - 52 * s, 7 * s, COL.cyanBright, 0.92);
    drawDiagonalBlade(ctx, pos + sliverW * 0.5 + 8, 16 * s, COL.magenta, 0.95);
    drawDiagonalBlade(ctx, pos + sliverW * 0.5 + 32, 4, COL.paperWhite, 0.92);
  }
}

async function prepare(){
 const film=makeCanvas(200,200),g=film.getContext('2d'),f=g.createImageData(200,200);let seed=12062026;
 for(let i=0;i<f.data.length;i+=4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;const v=213+(seed%43);
  f.data.set([v,v-2,v-6,255],i);
 }
 g.putImageData(f,0,0);pattern=ctx.createPattern(film,'repeat');
}
function tintRect(g,t,x,y,w,h){g.fillStyle=t;g.fillRect(x,y,w,h)}
function edge(g,t,w,x,y,u,v){
 g.strokeStyle=t;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
}
function local(g,x,y,theta,scale,draw){
 g.save();g.translate(x,y);if(theta)g.rotate(theta);if(scale!==1)g.scale(scale,scale);g.translate(-x,-y);draw();g.restore()
}
function sign(g,x,y,r,a,c){
 g.save();g.translate(x,y);g.rotate(a);g.lineWidth=1.5;g.strokeStyle=c;g.strokeRect(-r/2,-r/2,r,r);g.restore()
}
function lane(g,x,y,travel,step,span,t,kind){
 g.save();g.translate(x,y);g.rotate(-PI/4);
 g.beginPath();g.rect(-42,-14,span,28);g.clip();
 g.strokeStyle=g.fillStyle=t;g.lineWidth=kind===1?2:2.5;g.beginPath();
 const d=kind===1?8:9;
 for(let at=(frac(travel)-1)*step;at<span;at+=step) {
  if(kind===2)g.rect(at,-4,15,8);
  else{g.moveTo(at,-d);g.lineTo(at+11,0);g.lineTo(at,d)}
 }
 if(kind===2)g.fill();else g.stroke();
 g.restore();
}
const paths=new Map();
function shape(g,path,color,stroke=0){
 if(!paths.has(path))paths.set(path,new Path2D(path));
 const geom=paths.get(path);
 if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke(geom)}
 else{g.fillStyle=color;g.fill(geom)}
}
function ring(g,x,y,r,c,w=0,start=0,end=tau){
 g.beginPath();g.arc(x,y,r,start,end);
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 else{g.fillStyle=c;g.fill()}
}
function slash(g,sum,width,bottom,top,color,alpha=1){
 g.save();g.globalAlpha=alpha;g.fillStyle=color;g.beginPath();
 g.moveTo(sum-bottom,bottom);g.lineTo(sum-top,top);
 g.lineTo(sum-top+width,top);g.lineTo(sum-bottom+width,bottom);g.fill();g.restore()
}
function cross(g,x,y,r,c,w){
 edge(g,c,w,x-r,y,x+r,y);edge(g,c,w,x,y-r,x,y+r)
}
// 按原版几何生成亮点与飞散图形。用户上传的序列帧始终优先。
function particles({paper:P,ink:K,red:R,ice:C,petrol:T}){
 const arc=makeCanvas(512,512),spark=makeCanvas(256,64),star=makeCanvas(256,256);
 function flare(g,angle,shadow){
  const starPath='M0 -108 L19 -20 L89 0 L18 16 L0 108 L-18 19 L-89 0 L-19 -16Z';
  g.save();g.rotate(angle*PI/180);
  if(shadow){g.save();g.translate(9,10);shape(g,starPath,R);g.restore()}
  shape(g,starPath,P);
  shape(g,'M0 -108V0L-19 -16Z M89 0H0L19 -20Z M0 108V0L18 16Z M-89 0H0L-18 19Z',C);
  shape(g,starPath,K,6);
  shape(g,'M0 -41L9 -9 37 0 8 7 0 41 -8 7 -37 0 -9 -9Z',K);
  g.restore()
 }
 let g=star.getContext('2d');
 g.translate(128,128);flare(g,9,true);
 g=arc.getContext('2d');g.translate(256,256);
 g.setLineDash([91,20,15,31]);ring(g,0,0,193,K,4);g.setLineDash([]);
 ring(g,0,0,177,C,4);
 for(let i=0;i<36;i++){
  tintRect(g,i%3?T:K,-2,-196,4,i%3?11:32);g.rotate(tau/36)
 }
 const shell='M0 -164L142 -82V82L0 164L-142 82V-82Z';
 shape(g,shell,P);shape(g,shell,K,6);
 for(let i=0;i<6;i++){
  shape(g,'M-103 -111 L0 -171 104 -111 103 -96 0 -154 -80 -108Z',i%2?T:R);g.rotate(tau/6)
 }
 ring(g,0,0,115,K);ring(g,0,0,101,P,3);
 g.setLineDash([45,6,10,6]);ring(g,0,0,87,C,6);g.setLineDash([]);
 g.save();g.scale(1.1,1.1);flare(g,13,false);g.restore();
 for(let i=0;i<4;i++){shape(g,'M-10 -201V-219L0 -239 10 -219V-201L0 -213Z',i%2?R:K);g.rotate(PI/2)}
 g=spark.getContext('2d');
 shape(g,'M6 27L192 7 251 32 184 54 9 41 161 32Z',K);
 shape(g,'M25 30L183 15 223 29 167 34Z',R);
 shape(g,'M57 40L158 35 232 32 188 47Z',C);
 shape(g,'M134 22L191 17 214 26 169 29Z',P);
 return {arc,star,spark}
}
function palette(){
 const key=kit.project.colors.join('');
 if(key===inkKey)return;
 const [paper,ink,red,ice,petrol]=kit.project.colors;
 day={paper,ink,red,ice,petrol,cyan:ice,pink:petrol,bright:'#fffefa'};
 Object.assign(COL,{paper,ink,indigo:red,cyan:ice,magenta:petrol});
 images=particles(day);inkKey=key
}
// 线网和刻度使用固定路径，换色不必重建。
const grid=new Path2D(),crosses=new Path2D(),specks=new Path2D(),ruler=new Path2D();
for(let x=60;x<W;x+=120){grid.moveTo(x,0);grid.lineTo(x,H)}
for(let y=60;y<H;y+=120){grid.moveTo(0,y);grid.lineTo(W,y)}
for(let y=60;y<H;y+=240)for(let x=60;x<W;x+=240){
 crosses.moveTo(x-5.5,y);crosses.lineTo(x+5.5,y);crosses.moveTo(x,y-5.5);crosses.lineTo(x,y+5.5)
}
for(const [left,top,rows] of [[60,871,9],[1560,60,6]])for(let j=0;j<rows;j++)for(let i=0;i<10;i++){
 const x=left+i*16,y=top+j*16;specks.moveTo(x+1.65,y);specks.arc(x,y,1.65,0,tau)
}
for(let i=0;i<67;i++)ruler.rect(i*12,-2,1.4,i%5?8:16);
const gutter=new Path2D('M0 850H401L554 697L554 667H704V0H1920V1080H0Z');
const ticks=[new Path2D(),new Path2D(),new Path2D(),new Path2D(),new Path2D()];
for(let i=0;i<144;i++){
 const a=tau*i/144,j=i%12===0?0:i%3===0?1:2;
 function segment(d,b,e){
  ticks[d].moveTo(b*sin(a),-b*cos(a));ticks[d].lineTo(e*sin(a),-e*cos(a))
 }
 segment(j,427,[398,410,420][j]);
 if(i%2===0)segment(i%6===0?3:4,341,i%6===0?320:333)
}
function background(g,C,b){
 tintRect(g,C.paper,-60,-60,W+120,H+120);
 if(kit.images['bg'+index])kit.background(index,g,b);
 else{
  g.save();g.globalAlpha=.077;g.strokeStyle=b?C.petrol:C.ink;g.lineWidth=.85;g.stroke(grid);
  g.globalAlpha=.27;g.strokeStyle=C.red;g.lineWidth=1.25;g.stroke(crosses);
  g.fillStyle=C.petrol;g.fill(specks);g.restore()
 }
}
function printWatermark(g,x,C){
 const v=kit.project.text;
 g.save();g.translate(x,0);g.globalAlpha=.09;
 duoText(g,[0,93,1899,315],v.project,-21,275,247,C.ink,-12,'black',900,'left',0,1.35);
 g.globalAlpha=.08;
 duoText(g,[627,735,1899,1067],v.surname,634,1060,303,C.ink,-10,'black',900,'left',0,1.5);
 g.restore()
}
function stripes(g,C,b){
 const {paper:P,ink,petrol:T,ice}=C,K=b?'#174255':ink,R=b?'#94253b':C.red;
 g.save();g.clip(gutter);
 slash(g,1125,52,1100,875,K);slash(g,1183,10,1110,822,R);slash(g,1206,2,1080,785,T);
 slash(g,1260,49,1080,688,R);slash(g,1316,10,1080,633,T);
 slash(g,1100,7,1080,0,R,.15);slash(g,1116,34,1040,0,R,.064);
 slash(g,1161,4,825,0,R,.48);slash(g,1184,10,661,0,T,.26);slash(g,1184,10,590,0,P,.4);
 g.restore();
 slash(g,1429,80,1100,0,K);slash(g,1519,18,1100,0,R);slash(g,1545,4,1100,0,R);slash(g,1563,2,1100,0,T);
 slash(g,1615,26,1080,0,T,.10);slash(g,1658,1.8,1080,0,K);
 slash(g,1707,6,490,0,K);slash(g,1720,18,490,0,T);slash(g,1744,4,490,0,ice);
 shape(g,'M1780 0H1920V740L1580 1080H1192L1690 582V90Z',K);
 shape(g,'M1846 0H1920V357H1708V265L1846 127Z',R);
 tintRect(g,R,1708,326,212,120);
 g.save();g.globalAlpha=.42;tintRect(g,b?P:ink,1708,326,212,120);g.restore();
 duoTrackRail(g,kit.project.text,b?ice:P);
}
// 两层反向旋转的刻度共享轴心，吊舱绕轮公转并始终保持竖直。
function wheel(g,C,b,a,impact){
 const {paper:P,ink:K,red:R,petrol:T,ice}=C;
 const marker=b?T:P;
 function segment(radius,from,to,c,w){ring(g,0,0,radius,c,w,from*PI/180,to*PI/180)}
 function scaleMarks(i,color,width,alpha){
  g.strokeStyle=color;g.lineWidth=width;g.globalAlpha=alpha;g.stroke(ticks[i])
 }
 g.save();
 if(index){g.translate(1263,476);g.scale(.98,.98)}else g.translate(1159,471);
 local(g,0,0,a,1+.029*impact,()=>{
  g.globalAlpha=.47;ring(g,0,0,427,K,1.3);g.globalAlpha=.3;ring(g,0,0,410,K,.75);
  scaleMarks(0,R,3,.9);scaleMarks(1,K,1,.9);scaleMarks(2,K,1,.44);g.globalAlpha=1;
  segment(437,-86,-57,T,4);segment(437,-56,-42,R,4);segment(437,-39,-22,T,4);
  segment(437,144,228,T,3);segment(442,174,207,R,1);
  segment(449,235,265,R,1.5);segment(448,-35,24,ice,5);
  shape(g,'M-10 -424H10L0 -405Z',R);
  g.translate(0,-427);g.rotate(-a);
  edge(g,K,2,0,0,0,-13);ring(g,0,0,3.2,P);ring(g,0,0,3.2,K,1.5);
  shape(g,'M-8 -23 H8L11 -18V-9L6 -6H-6L-11 -9V-18Z',R);
  tintRect(g,P,-7,-19,5.5,6);tintRect(g,P,1.5,-19,5.5,6)
 });
 local(g,0,0,0,1+.011*impact,()=>{
  ring(g,0,0,343,b?'#183b52':R);
  g.globalAlpha=.52;ring(g,0,0,321,marker,.85);
  g.globalAlpha=.37;g.setLineDash([2,5]);ring(g,0,0,303,marker,1);g.setLineDash([]);
  scaleMarks(3,marker,2,.77);scaleMarks(4,marker,1,.77);
  g.globalAlpha=.16;shape(g,'M-344 32L-163 285H139L333 66L206 270H-210Z',b?T:K)
 });
 local(g,0,0,-2*a,1+.019*impact,()=>{
  g.setLineDash([84,12,17,10,38,33]);ring(g,0,0,366,R,13);g.setLineDash([]);
  segment(365,190,213,T,14);segment(365,-50,-20,b?ice:K,14);
  g.globalAlpha=.85;ring(g,0,0,353,T,1.5);g.globalAlpha=1;
  for(let i=0;i<4;i++)local(g,0,0,(-63+i*44)*PI/180,1,()=>{
   edge(g,P,1.6,0,-319,0,-378);edge(g,T,1.1,0,-377,0,-406);
   g.translate(0,-377);g.rotate(PI/4);tintRect(g,P,-4.5,-4.5,9,9);g.lineWidth=1.5;g.strokeStyle=T;g.strokeRect(-4.5,-4.5,9,9)
  })
 });
 g.restore();
 const text=kit.project.text;
 if(index===0&&(text.number||text.surname)){
  const fg=b?K:P;
  g.save();g.translate(-6*sin(a)-8*impact,4*sin(a));
  const short=Array.from(text.surname).slice(0,3).join(' ');
  duoText(g,[1013,321,1066,336],short,1039.92,331.82,8.64,fg,2.484,'black',900,'center');
  tintRect(g,fg,984,328,23,1);tintRect(g,fg,1072,328,23,1);
  duoNumber(g,text.number,920,342,232,115,fg);g.restore()
 }
}
function environment(g,p,k,b,C,impact){
 const a=tau*p,active=kit.scene(index).prop;
 background(g,C,b);
 if(active)stripes(g,C,b);
 printWatermark(g,20*sin(a),C);
 const corporate=kit.images.corporate;
 if(corporate)fitImage(g,corporate.img,1786.5,79,89,46);
 duoCorporateName(g,kit.project.text.corporateName,active?C.paper:C.ink);
 if(!active)return;
 g.save();g.clip(gutter);
 g.globalAlpha=.4;lane(g,123,1010,p*8,47,1470,C.red,1);
 g.globalAlpha=.48;lane(g,538,651,p*12,32,1020,C.petrol,2);g.restore();
 // Animated meter on the pit board.
 const bh=74+sin(2*a)*27+impact*34;
 tintRect(g,C.red,1682,0,10,bh);tintRect(g,C.petrol,1682,bh+6,10,13);tintRect(g,C.ice,1682,bh+25,10,6);
 for(let i=0;i<5;i++){
  const s=(i-15*p+5*6)%5,glow=Math.max(0,1-Math.min(Math.abs(s-.5),Math.abs(s-5.5))/1.5);
  g.globalAlpha=.42+.58*Math.min(1,glow*1.55+impact*.22);
  tintRect(g,glow>.24?C.ice:'#F6EAE4',1746+i*26,348,19,6);
 }
 g.globalAlpha=1;
 g.save();g.translate(0,10*sin(2*a)-11*impact);
 shape(g,'M736 126h111L736 237Z',C.red);tintRect(g,C.petrol,854,126,9,54);tintRect(g,C.red,869,126,5,33);
 g.globalAlpha=.22;shape(g,'M755 149h46L755 195Z',C.paper);g.restore();
 sign(g,619+10*sin(a),211+8*sin(2*a),14,a+PI/4,C.petrol);
 sign(g,692-7*sin(2*a),565+10*sin(a),11,PI/4-a,C.red);
 sign(g,1585-7*sin(a),67+6*sin(2*a),12,PI/4-2*a,C.petrol);
 wheel(g,C,b,a,impact);
 g.save();g.beginPath();g.rect(0,844,730,240);g.clip();
 for(let j=0;j<5;j++){
  const u=frac(p*(3+(j%2))+.2*j),x=380-270*u+38*j,y=1080-x+65+j*88,L=(46+32*j)*(1+impact);
  g.globalAlpha=(.45+.46*impact)*sin(PI*u)**2;
  edge(g,[C.ice,C.petrol,C.ink,C.red,C.ice][j],j%2?1.5:3,x,y,x+L,y-L)
 }
 g.restore();
}
function radio(g,p,k,C,impact){
 const a=tau*p;
 for(let i=0;i<54;i++){
   const gap=(o,w)=>Math.exp(-(((i-o)/w)**2));
   const env=51*gap(11,4)+34*gap(19,3)+28*gap(36,5)+15*gap(43,2);
   const beat=.37+.63*(.5+.5*cos(10*a-i*.44))**2;
   const shape=1+(.5-.5*cos(a*4))*(beat-.58)*1.5;
   const h=4+Math.abs(sin(i*.8+.36*sin(a*6)))*env*shape*(1+.4*impact);
   tintRect(g,i===11||i>46?C.red:C.petrol,296+4*i,710-h/2,2,h)
 }
 g.fillStyle=C.red;g.beginPath();g.arc(85,759,5,0,tau);g.fill();
 g.globalAlpha=.45*(1-frac(p*6))**2;g.strokeStyle=C.red;g.lineWidth=1.5;
 g.beginPath();g.arc(85,759,5+frac(p*6)*14,0,tau);g.stroke();g.globalAlpha=1;
 tintRect(g,C.petrol,82,548,593,3);
 g.save();g.beginPath();g.rect(82,546,593,10);g.clip();
 const d=frac(p*4)*593;
 for(const dx of [d,d-593]){tintRect(g,C.red,82+dx,548,217,6);tintRect(g,C.ink,299+dx,548,48,6)}
 g.restore();
}
function identity(g,p,k,b,C,impact){
 const {ink:K,red:R,petrol:T}=C,v=kit.project.text;
 const {logo,auxiliary}=kit.images;
 if(logo)fitImage(g,logo.img,112.5,81,73,81);
 if(auxiliary)fitImage(g,auxiliary.img,169,698.5,176,53);
 duoText(g,[154,43,410,89],v.team,153,78,33,K,-1.4,'black',900,'left',-12);
 duoText(g,[154,89,410,115],v.teamLine,156,104,14,T,6,'sans',800);
 duoText(g,[440,90,489,113],Array.from(v.surname).slice(0,3).join(' '),442,105,13,K,1.4);
 duoText(g,[490,90,546,113],Array.from(v.number).join(' '),493.3,105,13,K,1.4);
 cross(g,37,37,8,K,1.6);edge(g,K,1.2,37,58,37,112);
 g.save();g.globalAlpha=.44;edge(g,K,1,418,56,418,108);edge(g,T,1.15,276,687,276,730);
 edge(g,T,.9,296,710,512,710);edge(g,K,1.1,82,787,443,787);g.restore();
 for(let j=0;j<20;j++)tintRect(g,[2,11,13].includes(j)?R:K,442+j*5.5,61,[1.3,3,1.4,4,1.2,2.4,3.5][j%7],24);
 g.save();g.translate(409,267);g.transform(1,0,-.532,1,0,0);
 for(let j=0;j<3;j++)tintRect(g,R,j*12,0,6,18);g.restore();
 g.save();g.translate(423,752);g.transform(1,0,-.577,1,0,0);
 for(let j=0;j<5;j++)tintRect(g,[R,K,T,R,K][j],15*j,0,10,13);g.restore();
 duoText(g,[79,254,394,299],v.project,82,285,25,K,12,'sans',800);
 duoText(g,[448,254,676,298],v.local,675,284,30,T,5.4,'jp',750,'right');
 duoText(g,[79,464,486,538],v.surname,81,520,49,R,14.8,'black',900);
 duoText(g,[492,473,676,537],v.role,677,518,24,K,4,'mono',700,'right');
 duoText(g,[79,562,198,600],v.track,82,590,17,K,4.3);
 if(v.track.trim()&&v.grandPrix.trim())duoText(g,[200,562,218,600],'/',203,590,17,R,1);
 duoText(g,[225,562,594,600],v.grandPrix,232,590,17,K,3.3);
 duoText(g,[602,562,674,600],v.year,611,590,17,T,4);
 duoText(g,[98,735,406,778],v.quote,102,765,19,K,1.2);
 radio(g,p,k,C,impact);
 if(!v.title.trim())return;
 const hit=Math.max(k.surge,k.splitIntensity);
 const print=(pass,x,y=0)=>{
  g.save();g.translate(x,y);duoLayoutWord(g,kit,'r',b,pass);g.restore()
 };
 if(hit>.001&&!b){
  g.save();g.globalAlpha=.56*hit;print('echoC',-hit*10,-hit*3);print('echoR',hit*8,hit*2);g.restore()
 }
 print('word',hit*4*sin(p*tau*8));
 if(hit>.18&&!b){
  g.save();g.beginPath();g.rect(56,351,650,7);g.rect(55,409,674,4);g.clip();print('word',-11*hit);g.restore()
 }
}
function front(g,p,k,b,C,impact){
 const {paper:P,ink:K,red:R,petrol:T,ice}=C;
 const s=1+.032*sin(tau*p)+.028*impact;
 local(g,1920,1080,0,s,()=>{
  shape(g,'M1920 591V1080H1431Z',K);
  slash(g,2421,29,1080,596,R);slash(g,2458,6,1080,580,T);
  slash(g,2478,60,1080,530,T);slash(g,2538,9,1080,534,ice);slash(g,2557,3,1080,536,T);
  g.save();g.translate(1401,1068);g.rotate(-PI/4);g.fillStyle=K;g.fill(ruler);g.restore();
  slash(g,2603,3,1080,632,P);slash(g,2617,10,1080,590,R);
  g.save();g.globalAlpha=.88;
   g.beginPath();g.moveTo(1398,1080);g.lineTo(1920,558);g.lineTo(1920,618);g.lineTo(1458,1080);g.closePath();g.clip();
   lane(g,1441,1068,10*p,49,800,b?C.ink:C.paper,0);g.restore();
 });
 shape(g,'M1920 716V1080H1556Z',P);
 shape(g,'M1920 702V714L1554 1080H1542Z M1920 648V702L1542 1080H1488Z',K);
 const v=kit.project.text;
 g.save();g.translate(1541,1049);g.rotate(-PI/4);
 duoText(g,[32,-11,246,9],Array.from(v.team).join(' '),38,4,15,P,3.7);
 duoText(g,[294,-11,409,9],Array.from(v.role).join(' '),301,4,15,P,3.7);
 if(v.team&&v.role){edge(g,P,1.8,257,6,264,-6);edge(g,P,1.8,275,6,282,-6)}
 g.restore();
 duoText(g,[1739,887,1861,960],v.number,1835,951,81,K,-5.6,'black',900,'right',-12);
 tintRect(g,R,1780,969,71,4);tintRect(g,T,1851,969,15,4);
 edge(g,T,1.25,1870,1033,1677,1033);tintRect(g,R,1699+(1-cos(tau*p))*78,1030,7,7);cross(g,1888,1046,7,K,1.6)
}
function drawWorld(g,p,k,b,geo){
 const impact=Math.max(k.surge,k.slashIntensity,k.splitIntensity,k.counterIntensity),C=b?night:day;
 g.save();
 environment(g,p,k,b,C,impact);
 kit.actor(index,g,p,b,k,()=>{});
 if(kit.scene(index).front)front(g,p,k,b,C,impact);
 identity(g,p,k,b,C,impact);
 kit.effects(index,g,p,b,k,geo,images,C);
 g.restore()
}
function drawAt(seconds,wire=false){
 palette();
 Object.assign(cfg.motion,kit.project.motion);
 const p=wrapPhase(seconds/15),a=tau*p,k=computeKineticState(p);
 const dx=5*(cos(a)-1),dy=11*sin(a);
 const geo={charRect:{y:dy,h:H},
  torch:{x:kit.scene(index).fxX+dx*.40,y:kit.scene(index).fxY+dy*.60},
  halo:{cx:(index?1441:1480)+dx,cy:.084*H+dy,rx:154*1080/1020}};
 const z=1+k.zoomKick*.9*kit.project.motion.camera;
 ctx.setTransform(V.width/W,0,0,V.height/H,0,0);ctx.save();
 ctx.translate(W/2+k.shakeX*.9*kit.project.motion.camera,H/2+k.shakeY*.9*kit.project.motion.camera);ctx.scale(z,z);ctx.translate(-W/2,-H/2);
 drawWorld(ctx,p,k,wire,geo);
 if(!wire)drawChoreographedOverlays(ctx,p,k,g=>drawWorld(g,p,k,true,geo),geo.torch);
 ctx.restore();
 ctx.save();ctx.globalAlpha=.042;ctx.globalCompositeOperation='multiply';ctx.fillStyle=pattern;ctx.fillRect(0,0,W,H);ctx.restore();
}
return {prepare,drawAt,get grain(){return pattern}}
}
