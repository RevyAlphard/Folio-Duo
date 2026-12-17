function engine_r4(screen,pack,kit){
const V=screen,ctx=V.getContext('2d',{alpha:false,willReadFrequently:false});
const common=pack.common,pool=new Map();
function bitmapFor(name,source){
 if(common[name]&&pool.has(name))return pool.get(name);
 const r=(async()=>{const img=new Image();img.src=source;await img.decode();return typeof createImageBitmap==='function'?createImageBitmap(img):img})();
 if(common[name])pool.set(name,r);return r
}
const crest=["M627 60 L1125.8306 348 1125.8306 428 L820 428 C749.04 428 691.75 453.6602 644.6402 487.8531 570.8083 541.4413 517.9398 613.9231 458.8905 657.9225 421.389 685.866 383.2804 703 334 703 L128.1694 703 128.1694 348 Z","M128.1694 779 L334 779 C402.8796 779 458.4702 753.014 504.3003 718.8647 576.2006 665.2897 628.68 593.3459 689.2826 549.3597 727.722 521.4598 767.76 504 820 504 L1125.8306 504 1125.8306 748 L874 748 C812.1859 748 762.395 766.9377 721.4472 792.6525 657.2151 832.9896 613.0857 886.1945 562.0949 917.8951 529.7316 938.0152 495.2377 951 448 951 L174.9347 951 128.1694 924 Z","M306.5706 1027 L448 1027 C510.5223 1027 560.8572 1008.1544 602.2212 982.4387 667.0877 942.1117 711.4019 888.7043 761.8654 857.0137 793.9058 836.8927 827.7341 824 874 824 L1125.8306 824 1125.8306 924 627 1212 Z"].map(s=>new Path2D(s)),digits=["M0 10 L10 0H142L156 14V84L139 101L156 116V187L140 203H0V162H99L104 157V126L99 122H33V81H98L104 76V45L99 40H0Z","M166 0H343V35L267 203H208L286 41H166Z","M166 51H240L225 68H166Z","M166 73H221L211 84H166Z","M0 123H23V162H0Z"].map(s=>new Path2D(s));
const first=(()=>{
const index=0, textures={...common,...pack["cam"+index]};
 const cfg={"colors":["#E9E4DA","#161B24","#C72E2A","#67E6F4","#074556"],"width":2560,"fps":60,"seconds":15,"layout":{"x":960,"y":540,"height":1080,"flip":false,"ux":0.4421875,"uy":0.3425925925925926,"hx":0.7708333333333334,"hy":0.084,"radius":154},"text":{"title":"RITSU","project":"APEX GHOST","number":"37","subtitle":"MINASE / SG-26 / SUZUKA"},"motion":{"sway":1,"kick":0.9,"front":true,"halo":false,"grain":true,"text":true,"parallax":false,"glitch":true,"surge":true,"sweep":true,"split":true,"reverse":true},"fx":{"arc":{"enabled":true,"count":1,"size":0.79,"tint":false,"frames":1,"repeats":6},"spark":{"enabled":true,"count":10,"size":1.1,"tint":false,"frames":1,"repeats":6},"star":{"enabled":true,"count":3,"size":0.94,"tint":false,"frames":1,"repeats":6}}};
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

const SLICE_BANDS = [
  { yFrac: 0.11, hFrac: 0.055, dir: 1, weight: 1.0, phaseMul: 1.0 },
  { yFrac: 0.337, hFrac: 0.042, dir: -1, weight: 0.85, phaseMul: 1.3 },
  { yFrac: 0.44, hFrac: 0.068, dir: 1, weight: 1.12, phaseMul: 0.9 },
  { yFrac: 0.63, hFrac: 0.048, dir: -1, weight: 0.95, phaseMul: 1.45 },
  { yFrac: 0.79, hFrac: 0.052, dir: 1, weight: 0.78, phaseMul: 1.15 },
];

function drawCharacterWithKineticFX(
  ctx,
  charImg,
  fxBuffers,
  charRect,
  pRaw,
  kineticState,
  inverted = false
) {
  if (!charImg || !charRect) return;
  const p = wrapPhase(pRaw);
  const { x, y, w, h } = charRect;
  const surge = kineticState ? kineticState.surge : 0;
  const splitIntensity = kineticState ? kineticState.splitIntensity : 0;
  const fxPower = cfg.motion.glitch ? Math.max(surge, splitIntensity) : 0;
  const mainSource = inverted && fxBuffers && fxBuffers.invertCanvas
    ? fxBuffers.invertCanvas
    : charImg;

  if (!inverted && fxPower > 0.05 && fxBuffers) {
    const active = clamp((fxPower - 0.05) / 0.95, 0, 1);

    const shiftMag = lerp(8, 22, easeOutQuart(active));
    const microShift = Math.sin(p * Math.PI * 24) * 2.5 * active;
    const dx = shiftMag + microShift;
    const dy = shiftMag * 0.42;

    ctx.save();

    ctx.globalAlpha = 0.56 * active;
    ctx.drawImage(fxBuffers.cyanGhost, x - dx, y - dy, w, h);

    ctx.globalAlpha = 0.52 * active;
    ctx.drawImage(fxBuffers.magentaGhost, x + dx, y + dy * 0.85, w, h);
    ctx.restore();
  }

  const sliceActive = !inverted && fxPower > 0.12;
  if (!sliceActive) {
    ctx.drawImage(mainSource, x, y, w, h);
    return;
  }

  const sliceStrength = clamp((fxPower - 0.12) / 0.88, 0, 1);

  const bandCount = sliceStrength > 0.48 ? 5 : 3;
  const activeBands = SLICE_BANDS.slice(0, bandCount)
    .map((b, idx) => {
      const sy = Math.round(y + b.yFrac * h);
      const sh = Math.max(10, Math.round(b.hFrac * h));

      const pulseSign = Math.sin(p * Math.PI * 18 * b.phaseMul + idx * 1.7) >= -0.25 ? 1 : -1;
      const basePx = lerp(14, 32, sliceStrength) * b.weight;
      const shiftX = Math.round(b.dir * pulseSign * basePx * (0.45 + 0.55 * sliceStrength));
      return { sy, sh, shiftX, idx };
    })
    .sort((a, b) => a.sy - b.sy);

  ctx.save();
  ctx.beginPath();
  let curY = y - 2;
  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    if (b.sy > curY) {
      ctx.rect(x - 4, curY, w + 8, b.sy - curY);
    }
    curY = b.sy + b.sh;
  }
  if (curY < y + h + 2) {
    ctx.rect(x - 4, curY, w + 8, y + h + 2 - curY);
  }
  ctx.clip();
  ctx.drawImage(mainSource, x, y, w, h);
  ctx.restore();

  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 48, b.sy, w + 96, b.sh);
    ctx.clip();

    if (fxBuffers) {
      const ghost = i % 2 === 0 ? fxBuffers.cyanGhost : fxBuffers.magentaGhost;
      ctx.globalAlpha = 0.5 * sliceStrength;
      ctx.drawImage(ghost, x + b.shiftX * 1.38, y, w, h);
      ctx.globalAlpha = 1;
    }

    ctx.drawImage(mainSource, x + b.shiftX, y, w, h);

    ctx.fillStyle = i % 2 === 0 ? COL.cyanBright : COL.magentaBright;
    ctx.globalAlpha = 0.78 * sliceStrength;
    ctx.fillRect(x + b.shiftX + w * 0.12, b.sy, w * 0.76, 2);
    ctx.restore();
  }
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
// 三个槽独立计算。所有运动只依赖归一化相位，可倒放、跳帧和离线渲染。


// SHIRANAMI GRAND PRIX / 37 • tuning, camera and stage in 1920×1080 design units.
const W=1920,H=1080,tau=2*Math.PI,{sin,cos,PI}=Math;
const [paper,ink,red,ice,petrol]=cfg.colors;
const day={paper,ink,red,ice,petrol,cyan:ice,pink:petrol,bright:'#FFFEFA'};
const night={paper:'#0C172A',ink:'#E8FAF7',red:'#FF5150',ice:'#A0F7FF',petrol:'#49D5EB',cyan:'#A0F7FF',pink:'#FC454C',bright:'#FFFFFF'};
const COL={paper,ink,indigo:red,cyan:ice,magenta:petrol,cyanBright:'#A5F5FF',magentaBright:'#FA5853',paperWhite:'#F4F1EA'};
const TA=Object.create(null),images={},V=screen,ctx=V.getContext('2d',{alpha:false,willReadFrequently:false});
const blank=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
const gfx={};
let pattern;
function stain(image,color){
 const c=blank(image.width,image.height),b=c.getContext('2d');
 b.drawImage(image,0,0);b.globalCompositeOperation='source-in';b.fillStyle=color;b.fillRect(0,0,c.width,c.height);return c;
}
const windLines=[["body","M798 108C782 14 679 31 594 79C510 125 504 37 438 102","#3199B3",1.65],["body","M798 105C843 0 741 -3 662 44C575 93 510 14 497 93Q492 127 555 134","#3199B3",1.65],["right","M852 55C904 56 924 91 938 124Q965 196 981 230C1024 272 1015 309 995 313","#3199B3",1.65],["body","M652 111Q692 194 764 117","#3199B3",1.65],["right","M923 151Q1005 177 992 240","#3199B3",1.65],["tip","M450 373Q407 441 478 439","#3199B3",1.65],["body","M797 98C802 -24 638 -1 618 66","#59DFEF",2.25],["body","M798 96C826 6 784 -1 703 25","#59DFEF",2.25],["body","M818 78C865 1 789 6 752 17","#59DFEF",2.25],["crown","M705 48C579 104 511 4 476 67Q447 122 565 137","#59DFEF",2.25],["halo","M557 132C501 122 495 58 554 19","#59DFEF",2.25],["upper","M529 143Q429 100 387 173Q369 214 417 232","#59DFEF",2.25],["glint","M514 219C357 198 321 274 367 296","#59DFEF",2.25],["ribbon","M470 210Q391 262 429 317","#59DFEF",2.25],["wave","M501 294Q356 344 415 415","#59DFEF",2.25],["edge","M579 291Q456 348 518 442","#59DFEF",2.25],["right","M919 111Q997 106 978 170","#59DFEF",2.25],["right","M924 165Q1015 211 985 239","#59DFEF",2.25],["body","M798 80C818 10 697 -18 641 41","#27869D",1.65],["body","M817 66Q902 -7 916 104","#27869D",1.65],["body","M910 107C889 22 772 15 799 100","#27869D",1.65],["crown","M712 54Q555 -3 565 115","#27869D",1.65],["halo","M546 123Q501 144 473 94","#27869D",1.65],["crown","M641 86C544 49 456 95 522 132","#27869D",1.65],["upper","M533 168Q466 216 431 164","#27869D",1.65],["upper","M446 137Q370 149 407 205","#27869D",1.65],["ribbon","M558 147Q520 191 475 179","#27869D",1.65],["ribbon","M544 152C439 176 459 267 517 252","#27869D",1.65],["glint","M456 224Q353 242 368 289","#27869D",1.65],["fine","M493 216C373 213 290 253 345 293","#27869D",1.65],["curl","M478 247Q302 288 344 360","#27869D",1.65],["curl","M413 256C334 308 367 395 455 334","#27869D",1.65],["wave","M555 283Q389 336 401 409","#27869D",1.65],["tip","M463 358C424 393 446 429 474 438","#27869D",1.65],["right","M896 90Q981 115 971 204","#27869D",1.65],["right","M947 161Q1067 195 1024 263","#27869D",1.65],["right","M931 203C1002 240 1008 280 979 300","#27869D",1.65],["body","M777 84C730 6 633 6 554 101","#A8F5FF",1.95],["upper","M674 73Q560 164 438 135Q371 147 389 199","#A8F5FF",1.95],["ribbon","M611 123C485 174 456 215 419 180","#A8F5FF",1.95],["glint","M567 204Q471 247 410 215","#A8F5FF",1.95],["stream","M512 271Q407 303 387 272","#A8F5FF",1.95],["wave","M411 424C351 343 454 326 490 290","#A8F5FF",1.95],["fore","M636 278Q568 340 538 311","#A8F5FF",1.95],["fore","M731 167Q632 244 558 163","#A8F5FF",1.95],["right","M859 57Q914 74 946 142","#A8F5FF",1.95],["right","M841 101C921 101 943 184 982 165","#A8F5FF",1.95]];
// Damped elastic rods in a shared stream of air. Simulated once, then sampled at any phase.
// Columns: guide length, heading, depth tilt, compliance, response, lag, local eddy phase, weight.
function airflow(){
 const {sin,cos,exp,min,max,floor,abs,sqrt,PI}=Math,tau=PI*2,dt=1/120,N=1800,S=10,L=(S+1)*4;
 const sat=x=>max(0,min(1,x)),ramp=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t)};
 const spec={
   body:[349,.23,.13,.080,19,0,.6,0], back:[248,.62,-.1,.094,18,.115,1.4,0],
   crown:[312,-.22,.09,.099,25,-.10,1.13,0], halo:[270,-.36,-.16,.125,22,.01,3.3,0],
   upper:[365,.06,.23,.126,22,-.03,2.5,0], ribbon:[345,.15,.02,.104,20,.075,4.2,0],
   glint:[397,.14,.19,.135,23,.048,.4,0], curl:[334,.36,-.14,.133,21,.23,2.5,0],
   stream:[336,.4,.2,.127,25,.15,5.2,0], wave:[290,.58,.09,.121,21,.2,1.8,0],
   tip:[238,.89,-.21,.123,21,.34,3.6,0], edge:[252,.80,.21,.094,17,.18,.14,0],
   fore:[308,.36,-.02,.12,21,.02,4.2,0], fine:[345,.08,-.25,.145,26,.18,2.2,0],
   right:[173,.80,-.03,.062,21,.07,.2,0],
   upperHem:[276,.21,-.27,.119,13,.24,.72,1],
   midHem:[291,.39,.15,.147,14,.18,2.43,1],
   lowHem:[255,.83,.29,.157,12,.36,4.91,1],
   facing:[233,.76,-.21,.066,15,.29,2.28,1],
   zip:[118,1.45,.08,.113,12,.44,.86,1],
   seam:[160,.72,-.13,.032,12,.35,1.32,1]
 };
 const rods={};
 // Smooth, unequal gusts rather than reversing the wind. The 15 s seam is inside a gust.
 const gust=t=>{
   const a=t*tau/15;
   const pulse=(p,s)=>exp((cos(a-tau*p/15)-1)*s);
   return .68*pulse(1.62,8)+.41*pulse(2.67,17)+.91*pulse(5.35,6.5)+.25*pulse(7.52,19)
      +1.08*pulse(9.07,10)+.69*pulse(12.48,5.6)+.25*pulse(14.75,18)-.45;
 };
 // The light ends feel faster disturbances. Deeper panels receive a smoother pressure field.
 for(const [key,[length,bearing,elev,soft,k,lag,phase,mass]] of Object.entries(spec)){
   const rest=new Float64Array(S),bend=rest.slice(),vel=rest.slice(),twist=rest.slice(),spin=rest.slice();
   const data=new Float32Array((N+1)*L),pose=new Float32Array(L);
   rods[key]={pose,data};
   for(let j=0;j<S;j++)rest[j]=bearing+(.23+.13*mass)*((j+.5)/S-.56);
   for(let i=-400;i<N;i++){
     let x=0,y=0,z=0;
     const time=i*dt-lag;
     for(let j=0;j<S;j++){
       const u=(j+.5)/S,a=(time-u*(.26+mass*.13))*tau/15, w=k*(1.15-u*.23);
       const p=gust(time-u*(.14+mass*.09)), vortex=a*10+phase*.7-1.45*u;
       const free=(.52+.48*u)*(1-.54*mass);
       const sheet=sin(vortex)*.235+.139*sin(16*a+phase*1.89-2.85*u)+.086*sin(23*a+phase*.6-3.2*u);
       const line=sin(6*a-.26+phase*.43-1.82*u);
       const force=soft*((1.65*p+.255*line)+free*(sheet*(1.26+.43*sin(4*a))+.26*sin(7*a+1.5*phase-2.15*u)));
       const pressure=soft*(.74*sin(a*5+.85+phase*.47-u*.77)+.37*sin(9*a+phase-u*1.31)+.44*p+free*.32*sin(vortex-.55));
       const drive=j?.70*bend[j-1]+(.30+.115*u)*force:.39*force;
       const lift=j?.64*twist[j-1]+(.36+.12*u)*pressure:.49*pressure;
       const damping=.76+.055*mass+.03*u;
       vel[j]+=dt*((drive-bend[j])*w*w-2*damping*w*vel[j]);
       spin[j]+=dt*((lift-twist[j])*w*w-2*(damping+.04)*w*spin[j]);
       bend[j]+=dt*vel[j];twist[j]+=dt*spin[j];
       if(i<0)continue;
       const b=rest[j],e=elev+.23*(u-.5),b1=b-bend[j],e1=e+twist[j]*1.6;
       x+=length/S*(cos(b)*cos(e)-cos(b1)*cos(e1));
       y+=length/S*(sin(b1)*cos(e1)-sin(b)*cos(e));
       z+=length/S*(sin(e1)-sin(e));
       const index=i*L+(j+1)*4;
       // A traveling curvature change runs along the loose fabric. Its crest dies away before the next gust.
       const roll=key.endsWith('Hem'),stitch=mass&&!roll;
       const r=(j+1)/S;
       const wave=ramp(0,.56,r)*(.57+.43*r)*(roll?1:stitch?0:.57);
       const pressureWave=wave*(.69+.22*sin(3*a+phase*.22)+.22*p);
       const crest=(roll?8:12)*time*tau/15+phase*.9-6.2*r;
       const flap=pressureWave*(sin(crest)+.36*sin(crest*1.5+.64*phase+1));
       const torsion=pressureWave*cos(crest-.33);
       data[index]=x+2.1*torsion+1.3*flap;
       data[index+1]=y+(roll?7.25:8.6)*flap;
       data[index+2]=z+12*torsion;
       data[index+3]=twist[j]*(mass?.32:.18)+(roll?.025:.008)*torsion
     }
   }
   data.copyWithin(N*L,0,L);
 }
 function advance(p){
   let ft=(p*N+N)%N,i=floor(ft)*L,s=ft%1;
   for(const {data,pose} of Object.values(rods))for(let j=0;j<L;j++)pose[j]=data[i+j]+s*(data[i+L+j]-data[i+j]);
 }
 function map(name,x,y){
   const q=[];
   function add(id,u,mix=1,sense=1){
     if(mix<=0||u<=0)return;
     const t=sat(u)*S,n=min(S-1,floor(t)),a=t-n;
     q.push({p:rods[id].pose,j:n*4,l:mix*(1-a),r:mix*a,sense})
   }
   if(name==='body'&&x>720&&y>500&&x<1125){
     if(x>935&&y>845)add('seam',(y-870)/260,.93*ramp(921,1041,x)*ramp(1222,1110,y));
   }else if(name==='upperHem'||name==='midHem'||name==='lowHem'){
     const xt=334-98*ramp(813,1110,y);
     const d=xt-x, free=ramp(0,99,d),u=d/(xt-25);
     // The two seams transmit tension while the unstitched folds roll freely.
     const u1=(d+.17*(y-917))/291, u2=(d+.5*(y-1020))/222;
     const v=ramp(885,968,y-.33*(175-x)),v2=ramp(1035,1200,y-.16*(180-x));
     const bottom=name==='lowHem',mid=name==='midHem';
     const seam1=ramp(112,50,Math.hypot(x-54,1.03*(y-937))),seam2=ramp(115,44,Math.hypot(x-70,1.08*(y-1080)));
     let a=bottom?0:mid?.63+.37*v:.27*v,b=bottom?(.38+.62*v2)*(1-seam2):0;
     if(!bottom)a+=(.66-a)*seam1;
     if(!bottom)add('upperHem',u,free*(1-b)*(1-a));
     add('midHem',u1,free*(1-b)*a);
     if(bottom){add('midHem',u1,free*(1-b));add('lowHem',u2,free*b)}
   }else if(name==='facing'){
     add('facing',(.60*(461-x)+.65*(y-894))/235,ramp(450,335,x)*ramp(913,993,y)*ramp(1170,1092,y));
   }else if(name==='zip'){
     add('seam',(y-870)/260,.93*ramp(921,1041,x)*ramp(1222,1110,y));add('zip',(y-1112)/102,ramp(1118,1144,y));
   }else if(y<505&&x<810){
     const cap=ramp(203,364,y),root=740-cap*91,du=(root-x)/(root-355);
     const edge=ramp(416,535,x),lock=ramp(217,387,y-.24*(620-x)),joint=ramp(501-65*edge,404,y)*ramp(.0,.35,du);
     const u2=(.54*(667-x)+.72*(y-239))/248;
     const w=lock*ramp(683,572,x);
     let extra=0,u=0;
     if(name!=='body'){
       // Independent swept locks overlap their neighbours and are welded at the roots.
       if(name==='crown'||name==='halo'){u=(732-x)/257;extra=ramp(697,547,x)}
       if(name==='upper'||name==='ribbon'){u=(724-x)/337;extra=ramp(667,485,x)}
       if(name==='glint'||name==='fine'){u=(720-x)/387;extra=ramp(681,486,x)}
       if(name==='curl'||name==='stream'||name==='fore'){u=(.93*(718-x)+.29*(y-206))/346;extra=ramp(643,465,x)}
       if(name==='wave'||name==='tip'||name==='edge'){u=(.70*(674-x)+.62*(y-226))/253;extra=ramp(260,421,y)*ramp(659,545,x)}
       if(name==='fore')extra=ramp(736,470,x)*.83;
       if(name==='edge')extra*=.86;
       // Soft tissue near the bottom of the bob keeps the two coloured rim lights attached.
       if(name==='tip'||name==='wave'||name==='edge'){
         const lock=ramp(335,390,y);
         const share=(1-ramp(7,58,Math.min(abs(x-439),abs(x-493))))*lock;
         add('tip',(.70*(674-x)+.62*(y-226))/253,share*.7);
         extra*=1-share;
         const common=share*.3;
         add('back',u2,common);
         if(extra>0)add(name,u,extra);
         add('body',du,joint*(1-extra-share)*(1-w));add('back',u2,joint*(1-extra-share)*w);
         return q.length?q:null;
       }
     }
     if(extra>0)add(name,u,extra);
     add('body',du,joint*(1-extra)*(1-w));add('back',u2,joint*(1-extra)*w);
   }else if(x>880&&y<284){
     add('right',(x-886)/148,ramp(265,174,y)*ramp(897,957,x),-1);
   }
   return q.length?q:null;
 }
 function offset(list,d){
    let x=0,y=0,z=0,light=0;
    for(let k=0;k<list.length;k++){
      const {p,j,l,r,sense}=list[k];
      x+=sense*(l*p[j]+r*p[j+4]);y+=l*p[j+1]+r*p[j+5];z+=l*p[j+2]+r*p[j+6];light+=l*p[j+3]+r*p[j+7];
    }
    d[0]=x;d[1]=y;d[2]=z;d[3]=light;
 }
 return {map,advance,offset};
}

// The original blink, breathing, finger, jaw and cable curves remain on one master clock.
function makePerformance(){
 const tau=Math.PI*2,{sin,cos,min,max,sqrt,abs}=Math;
 const sq=v=>v*v,clip=v=>v<0?0:v>1?1:v,sm=(a,b,x)=>{let u=clip((x-a)/(b-a));return u*u*(3-2*u)};
 const flow=airflow(),delta=new Float64Array(4);
 const blinkSchedule=[
   [1.185,.086,.049,.144],[4.635,.082,.040,.155],
   [8.254,.079,.042,.137],[11.53,.094,.057,.168],[14.395,.077,.040,.139]
 ];
 let phase=-1,close=0,inhale=0,follow=0,lean=0,turn=0,breeze=0,flutter=0;
 const breath=t=>{let u=tau*(4*t+.057*sin(tau*t)+.04*sin(3*tau*t));return (.5-.5*cos(u+.192*(1-cos(u))))*(.95+.05*cos(tau*t))};
 const delayed=breath(-.0103);
 function update(p){
   if(p===phase)return;
   phase=p;const t=p*15,a=tau*p;close=0;
   for(const [peak,down,hold,up] of blinkSchedule){
    const r=t-peak;
    if(r>=-down&&r<hold+up){close=r<=0?sm(-down,0,r):1-sm(hold,hold+up,r);break}
   }
   inhale=breath(p);follow=breath(p-.0103)-delayed;
   lean=.65*sin(3*a)+.35*sin(2*a);turn=.6*sin(a*2)+.4*sin(a*4);
   breeze=sin(5*a)*.63+sin(a*9)*.27+.10*sin(a*15);
   flutter=.64*sin(7*a)+.36*sin(11*a);
   flow.advance(p);
 }
 // Each point is bound to a skeletal segment and optional hair or cloth guides in the rest pose.
 function bind(x,y,layer="body"){
  const x1=(x-774)/393, y1=(y-658)/421;
  const neck=sm(552,365,y)*sm(545,725,x),head=sm(475,373,y-.22*(x-850))*sm(1123,991,x);
  const hand=sm(1130,956,x)*sm(595,416,y)*sm(869,964,x);
  const h=max(head,hand,neck*.38);
  const spine=sm(1080,553,y)*sm(186,480,x)*sm(1377,1014,x);
  const shoulders=sm(965,572,y)*sm(127,473,x)*sm(1397,1012,x);
  const torso=sm(1032,717,y)*sm(400,667,x)*sm(1112,836,x)*(1-sm(589,442,y));
  const sleeve=(1-sm(788,935,y))*sm(194,386,x)*sm(648,498,x);
  const armR=sm(873,1061,x)*sm(913,729,y);
  const waist=sm(780,994,y)*sm(1076,977,y)*sm(461,671,x)*sm(991,805,x);
  const volume=178*sqrt(max(0,1-x1*x1-y1*y1))*(1-h)+h*(92+105*sqrt(max(0,1-sq((x-790)/202)-sq((y-268)/226))));
  const hairTop=sm(240,138,y)*sm(532,656,x)*sm(958,787,x);
  const bang=sm(143,216,y)*sm(309,235,y)*sm(55,19,abs(x-826));
  const wire=sm(15,4,abs(x-(758+46*sm(552,695,y)-54*sm(725,904,y)+24*sm(892,989,y))))*sm(510,660,y)*sm(1051,910,y);
  const drag=flow.map(layer,x,y);
  return {drag,x,y,h,spine,sleeve,torso,shoulders,armR,waist,volume,hairTop,bang,wire};
 }
 function project(q,d,i){
  const {x,y,h,spine,sleeve,torso,shoulders,armR,waist,volume,hairTop,bang,wire}=q;
  // Hip stays anchored, clavicles rotate out and up, with a short delay to the head and hand.
  const shoulderLift=(8.9*inhale+1.65*follow),angle=(.0056*turn-.0034*follow),pitch=.008*follow+.003*close;
  const headX=-2.1*follow+2.3*lean-(y-443)*angle+.0065*turn*(volume-162);
  const headY=-5.85*follow-.82*close+(x-784)*angle-pitch*(volume-145);
  const headZ=3*follow+(y-355)*pitch;
  let dx=(1-h)*((-1.4*inhale+1.05*lean)*spine+(x-767)*(.012*shoulders+.009*torso)*inhale-.75*inhale*sleeve+armR*1.1*follow)+h*headX;
  let dy=(1-h)*(-shoulderLift*shoulders-1.3*sleeve*inhale-1.8*torso*inhale-1.8*armR*follow+1.55*waist*inhale)+h*headY;
  let dz=(1-h)*(torso*10.2+shoulders*3.85+waist*4.3)*inhale+h*headZ,light=1;
  dx+=wire*2.65*breeze-bang*3.2*flutter-hairTop*3.4*breeze;
  dy+=hairTop*(1.75*breeze+1.1*flutter)+1.2*breeze*bang;
  if(q.drag){
   flow.offset(q.drag,delta);
   dx+=delta[0];dy+=delta[1];dz+=delta[2];light+=delta[3];
  }
  const perspective=1+dz/(3980-volume-dz);
  d[i]=754+(x+dx-754)*perspective;
  d[i+1]=571+(y+dy-571)*perspective;
  d[i+2]=volume+dz;d[i+3]=light;
 }
 return {bind,update,project,get blink(){return close},get lung(){return inhale},get phase(){return phase},get wind(){return breeze},get fly(){return flutter}};
}

/* 01A. Eyelids in 1321 × 1465 plate space. The open irises remain stationary underneath. */
function drawLids(ctx, close) {
 const t=Math.max(0,Math.min(1,close));
 if(!(t>0))return;
 const c=ctx,lerp=(l,r)=>l+(r-l)*t,shade=(a)=>{let x=Math.max(0,Math.min(1,a));return x*x*(3-2*x)};
 const ink='#171319';
 // Each eye has its own shear and lid arcs. Slower lower-lid lift and a rolling upper lid.
 for(let far=0;far<=1;far++){
  c.save();
  if(far)c.transform(-1,.41,0,1,893,272);else c.translate(724,307);
  const strength=shade(Math.min(1,t*9)),outer=lerp(.6,far?2.7:2.6);
  const fill=(color,a=1)=>{c.globalAlpha=a*strength;c.fillStyle=color;c.fill()};
  const line=(color,width,a=1)=>{c.globalAlpha=a*strength;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.stroke()};
  const move=(x,y)=>{c.beginPath();c.moveTo(x,y)},quad=(...q)=>c.quadraticCurveTo(...q),curve=(...q)=>c.bezierCurveTo(...q);
  const grad=(x0,y0,x1,y1,...stops)=>{const v=c.createLinearGradient(x0,y0,x1,y1); for(const [offset,color] of stops)v.addColorStop(offset,color);return v};
  const up=far?[13,lerp(-4.3,11),32,lerp(-13,12),48,lerp(3.5,4.3)]:[18,lerp(-5,11.1),44,lerp(-11.2,9.6),63,lerp(0,.3)];
  const low=far?[10,lerp(16,10.9),29,lerp(9,12),48,lerp(4.2,4.3)]:[18,lerp(14.5,11.1),37,lerp(11.3,9.6),63,lerp(.6,.3)];
  const edge=(arr,h=0)=>{move(0,outer+h);curve(arr[0],arr[1]+h,arr[2],arr[3]+h,arr[4],arr[5]+h)};
  // Curved skin mask beneath the eye keeps the cheek and beauty mark untouched.
  const lowerSkin=grad(-2,7,far?48:55,7,[0,far?'#b37562':'#ce856d'],[.35,far?'#ebaa93':'#eda78e'],[1,'#f4b29c']);
  edge(low,-.3*t);
  if(far){quad(49,5,51,7);curve(36,12,27,18,14,18);quad(4,17,-2.8,10);quad(-6,2,0,outer)}
  else {quad(58,4,50,6);curve(42,12,30,18,14,15.5);quad(4,10,-3,5);quad(-2,3,0,outer)}
  fill(lowerSkin,shade(t*2.8));
  edge(low,1.3);line('#c46550',2.9,.33);
  edge(low);line('#82463b',1.05+.7*t,.87);
  // Three fine lower lashes.
  for(const [x,travel] of [[6,4.8],[11,4.3],[15,3.9],[19,3.7],[23,3.3],[28,2.6],[33,1.6]]){
   const u=x/low[4],v=1-u,y=v*v*v*outer+3*v*v*u*low[1]+3*v*u*u*low[3]+u*u*u*low[5];
   move(x-1,y-.56);quad(x-1.2,y+1.2,x-travel*.8,y+travel);quad(x+.25,y+1.8,x+1.2,y-.1);fill('#4a2422',.9);
  }
  // Upper lid grows from the top lash line. Compressing highlight, moving crease.
  const skin=grad(0,-12,3,10,[0,'#b77663'],[.24,'#c5856e'],[.52,'#de9a83'],[.84,'#edaa8e'],[1,'#ca7960']);
  edge(up,0);
  if(far){
   quad(50,2,47,-1.5);curve(37,-12,30,-13,18,-11);quad(3,-9,-6,-4);quad(-10,1,-6,2.6);quad(-3,4,0,outer);
  }else{
   quad(64,-2,57,-5);curve(49,-12,34,-15,12,-11.9);quad(3,-11,-2,-8);quad(-5,-4,-7,1);quad(-5,4,0,outer);
  }
  fill(skin);
  c.save();c.clip();
  c.globalAlpha=.92*strength;c.fillStyle=grad(-6,0,far?51:62,1,[0,'#66362a'],[.31,'#94544244'],[.64,'#e3926c00'],[1,'#ffc3aa74']);c.fillRect(-12,-20,90,44);
  edge(up,-2.7);line('#8a4438',6.7,.3);
  edge(up,-3.7);line('#6c3930',2.5,.25);
  // Stay in the upper lid when blinking so the specular on the pupil is never painted over early.
  const z=lerp(-10,2.4);
  c.globalAlpha=strength*t*.67;c.fillStyle=grad(5,z,far?46:58,z,[0,'#ffc2a000'],[.47,'#ffdbb39a'],[1,'#f9ac8300']);
  c.beginPath();c.ellipse(far?22:30,z,far?15:19,1.7,0,0,6.284);c.fill();
  c.restore();
  if(far){move(1,-5);curve(20,-14+7*t,35,-17+9*t,46,-5+4*t)}
  else{move(1,-8);curve(20,-15+8*t,47,-19+9*t,58,-7+5*t)}
  line('#753d33',1.15,.79);line('#71392d',2.6,.19);
  // Swept upper lash and trailing tapered lashes.
  const lash=grad(-5,outer,up[4],0,[0,'#251b1c'],[.21,ink],[.53,'#10141a'],[.83,'#272126'],[1,'#774030']);
  edge(up,.8+.34*t);
  if(far){
   curve(33,up[3]-1.4,19,up[1]-5.9,2.8,outer-4.65);quad(-2,outer-4.0,-8.2,outer-7.5+t*9.2);quad(-5.7,outer+1.9,0,outer+.78)
  }else{
   curve(46,up[3]-1.5,23,up[1]-5.5,3,outer-4.9);quad(-2,outer-3.7,-8,outer-6+t*6.5);quad(-4,outer+2,0,outer+.78);
  }
  fill(lash);line('#211620',.55,.72);
  for(const [u,r,travel] of [[.002,8.6,4.5],[.069,8.2,6.2],[.13,6.8,6.9],[.21,5.9,5.6],[.29,5.4,5.2],[.39,3.9,4.35],[.51,3.5,3.15]]){
    const v=1-u;
    const x=3*v*v*u*up[0]+3*v*u*u*up[2]+u*u*u*up[4],y=v*v*v*outer+3*v*v*u*up[1]+3*v*u*u*up[3]+u*u*u*up[5];
    const end=y-3.4+travel*(2.2*t-1);
    const gutter=lerp(-3.4,.7);
    move(x+1.9,y-2.1);quad(x-2.1,y+gutter+.1,x-r,end);quad(x-r*.45,y+gutter-.95,x+.5,y-3.3);fill(ink,.96)
  }
  c.restore();
 }
}

// Separate swept jacket panels in the original 1321 x 1465 artwork coordinates.
// Paths respect the small differences between the hand-inked and full-color contours.
function hemShapes(ink){
 // Outer cutout lies behind the sleeve and left arm. The long edge stays sewn to the body.
 const tail=ink?
  'M0 757 H249 L274 783 C288 806 308 826 331.7 840.5 C326 861 319.8 879.8 307.6 901.5 C282 943.6 271 982 259.2 1032 C247.6 1084 238.1 1136 232.5 1186 L221 1191 L198 1221 L161 1260 H0 Z':
  'M0 757 H240 L264 791 Q265 797 272 799 Q282 802 292 805 C304.4 819.8 318 833.2 332.8 843 C328 858 323.8 879.2 310.5 901 C282.8 944.7 273.3 982.4 263.9 1032 Q254.1 1081 238.3 1185.6 L223 1185.5 L216 1199 L190 1224 L162 1260 H0 Z';
 // These two masks are cumulative from the highlighted edge down. Intersect each with tail.
 const middle=ink?
  'M0 961 L55 936 C138 882.1 179 869.8 256.5 883.5 Q288 866.9 328 856.4 L348 850 V1260 H0 Z':
  'M0 953 L45 940 L57.5 937.4 C121.7 897 162 867.9 256.5 884.6 Q289 868.1 328 857.6 L348 851 V1260 H0 Z';
 const lower=ink?
  'M0 1118 L70 1079 C130 1053.5 182 1040 260 1030.5 L343 1021 V1260 H0 Z':
  'M0 1115 L56 1083 L71 1080.3 C129.7 1055 183 1042.7 264 1031.5 L343 1021 V1260 H0 Z';
 // Front panel curls over the bare forearm. Include the underside to the return fold and the zipper teeth.
 const front=ink?
  'M399.3 910.2 C365.1 929 319.7 964.4 288.2 1000.6 L277.2 1096.1 C277.5 1120 292.7 1143.3 321.2 1160 L324 1112 L352 1048 Q389 1029 479 1011 Q532 965 568 910 L528 855 Q503 872 465 883 Q427 890.7 399.3 910.2 Z':
  'M400 911.7 C365 931.2 327 957.8 293.2 997.3 C286.3 1010.8 289.2 1040.5 296.8 1062.4 C289.3 1075.7 279.3 1092.8 279.6 1110.4 C280.5 1125.1 299.5 1144.4 321.3 1160 C335 1126 356.4 1083.6 380.4 1038.6 Q419 1020 479 1011 Q532 965 568 910 L528 855 C510 867 460.2 875.8 400 911.7 Z';
 // Hinge at the metal slider. Include the colored print offsets on both sides of the tab.
 const tag=ink?
  'M1021 1109 L1042 1106 L1045.5 1117 L1077 1208 L1075 1225 H1008 L1015 1128 L1021 1124 Z':
  'M1021.5 1107 L1042 1104.1 L1046 1113.5 L1056 1115 L1081 1209 L1072 1225 L1001 1227 L1003 1135 L1010.8 1131 L1011.5 1123.4 L1021.2 1120.7 Z';
 return {tail,lower,middle,front,tag};
}

// Layout of both paired atlases. Each tile has its own transparent border and depth order.
const AW=2048,AH=2048;
const panels=[
 ['upperHem',0,756,356,248,1326,1],['midHem',0,826,356,310,1326,254],['lowHem',0,1002,349,266,1326,570],
 ['body',0,0,1321,1465,0,0],['facing',267,840,320,335,1690,0],['zip',990,1091,105,148,1690,340],
 ['crown',416,0,404,154,1326,843],['halo',428,0,393,163,1326,1002],
 ['upper',353,77,338,164,1690,495],['ribbon',360,118,375,211,1326,1170],
 ['glint',292,157,410,195,1326,1370],['curl',298,185,319,212,1720,1168],
 ['stream',340,232,299,216,1741,1385],['wave',363,253,261,205,1690,665],
 ['tip',411,268,235,180,1740,877],['edge',482,263,188,185,2,1470],
 ['fore',366,100,446,276,198,1470],['fine',288,121,368,238,650,1470],
 ['right',837,20,231,305,1025,1470]
];
// Use the painted contours as cut lines. Extend the rolled under-sides only into the occluded region.
function printPlate(){
 const W=2642,H=2930,src=blank(W,H),out=blank(W,H),k=src.getContext('2d'),g=out.getContext('2d'),unit=8/3;
 const w=1229*1122/1402;k.imageSmoothingQuality='high';
 k.setTransform(unit,0,0,unit,unit*(1335-833.25),unit*(38-35.25));
 k.drawImage(TA.ritsu.img,-w/2,0,w,1229);
 g.drawImage(stain(src,red),unit*8,unit*2);
 g.drawImage(stain(src,ice),-unit*8,unit*4);
 g.clearRect(0,0,W,unit*(315-35.25));
 const key=stain(src,paper);
 for(let j=0;j<8;j++)g.drawImage(key,unit*1.25*Math.cos(j*PI/4),unit*1.25*Math.sin(j*PI/4));
 g.drawImage(src,0,0);
 return out;
}
function separate(ink){
 const pieces={},atlas=blank(2*AW,2*AH),stage=atlas.getContext('2d',{willReadFrequently:true});
 for(const [name,x,y,w,h,tx,ty] of panels){
    const can=blank(w*2,h*2),g=can.getContext('2d',{willReadFrequently:true});
    g.scale(2,2);g.translate(-x,-y);pieces[name]={x:x*2,y:y*2,w:w*2,h:h*2,tx:tx*2,ty:ty*2,g,can};
 }
 const original=ink?TA.ritsuCore.img:printPlate(),body=pieces.body.g;
 body.drawImage(original,0,0,1321,1465);
 const shapes=hemShapes(ink),path={};
 for(const [key,s] of Object.entries(shapes))path[key]=new Path2D(s);
 function clipped(p,yes,no){
   const g=pieces[p].g;g.save();
   for(const n of yes)g.clip(path[n]);
   g.drawImage(original,0,0,1321,1465);
   if(no){g.globalCompositeOperation='destination-out';g.fill(path[no])}
   g.restore();
 }
 clipped('upperHem',['tail'],'middle');clipped('midHem',['tail','middle'],'lower');clipped('lowHem',['tail','lower']);
 clipped('facing',['front']);clipped('zip',['tag']);
 body.save();body.globalCompositeOperation='destination-out';
 body.fill(path.tail);body.fill(path.tag);body.restore();
 // Extend the colour below an edge along the cloth grain. Paint no bright outline under the adjoining fold.
 for(const [key,lo,hi,dy] of [['upperHem',90,660,98],['midHem',112,524,92]]){
   const {w,h,x,y,g}=pieces[key],f=g.getImageData(0,0,w,h),v=f.data;
   const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
   for(let i=lo;i<hi;i++){
     let j=h-1;
     while(j>=0&&v[(j*w+i)*4+3]<155)j--;
     if(j<5)continue;
     const reach=6+Math.round(dy*smooth((i-lo)/90)*smooth((hi-i)/90));
     const end=Math.min(h,j+1+reach);
     // Rebuild the partially covered last texel too. An exposed anti-aliased mask edge
     // must not leave a faint hairline when the next panel lifts away from it.
     for(let b=reach>14?j:j+1;b<end;b++){
       const p=(b*w+i)*4,q=((j-4-Math.round((b-j)*.47))*w+i)*4;
       if(v[q+3]<60)continue;
       const dark=1-(ink?.025:.08)*smooth((b-j)/38);
       for(let c=0;c<3;c++)v[p+c]=v[q+c]*dark;
       v[p+3]=v[q+3];
     }
   }
   g.putImageData(f,0,0)
 }
 // The arm and sleeve stay behind the lifted jacket facing. Sample skin from the nearest visible column.
 {
   const smoothFront=t=>Math.min(1,Math.max(0,(1153-t)/40));
   const {x,y,w,h,g}=pieces.facing,a=g.getImageData(0,0,w,h).data,t=body.getImageData(x,y,w,h),u=t.data;
   for(let j=1;j<h;j++){
     let i=1;while(i<w&&a[(j*w+i)*4+3]<160)i++;
     if(i===w)continue;
     const Y=(y+j)*.5,bend=Y<931?0:Math.min(1,(Y-931)/39);
     for(let b=Math.max(i-4,0);b<w&&b<i+58;b++){
       const X=(x+b)*.5,p=(j*w+b)*4;if(!a[p+3]&&b>=i)continue;
       const depth=(b-i)*.5;
       const under=X<=(Y>1086?317:319+80*Math.max(0,(993-Y)/100))&&Y>919;
       let q=(j*w+Math.max(0,i-12-Math.round(Math.max(0,depth)*.62)))*4;
       if(!under||u[q+3]<240)q=(j*w+Math.min(w-1,b+128))*4;
       if(u[q+3]<240)continue;
       const ratio=Math.min(1,bend*Math.max(0,(443-X)/33),Math.max(0,(29-depth)/12))*smoothFront(Y);
       if(ink){
        const fill=[11,33,54];
        for(let c=0;c<3;c++)u[p+c]=u[p+c]*(1-ratio)+fill[c]*ratio;
        continue;
       }
       for(let c=0;c<3;c++)u[p+c]=u[p+c]*(1-ratio)+u[q+c]*ratio*.997;
     }
   }
   body.putImageData(t,x,y)
 }
 hairPieces(pieces,ink);
 for(const {can,tx,ty} of Object.values(pieces))stage.drawImage(can,tx,ty);
 return atlas;
}

// Segment in original plate space, before any motion. The line pass comes from the poster's authored SVG paths.
function hairPieces(pieces,ink){
 const {body}=pieces;
 if(ink){
  for(const [name,d,line,w] of windLines){
   let g=pieces[name].g;g.save();g.strokeStyle=line;g.lineWidth=w;g.lineCap=g.lineJoin='round';
   g.stroke(new Path2D(d));g.restore()
  }
 }else{
  // Re-establish each occluded crossing in the airy outer fringe as a continuous stroke.
  // The densely painted bob and lower spirals still use their original colour pixels.
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const W=760,H=892,xx=576,base=body.g.getImageData(xx,0,W,H);
  const fence=[[0,600],[50,602],[76,591],[110,552],[145,522],[173,502],[211,480],[251,475],[286,457],[306,440],[326,409],[343,386],[366,348],[445,349]];
  const springs=['wave','tip','edge'].map(n=>{const {x,y,w,h,g}=pieces[n];return {x,y,w,h,g,im:g.createImageData(w,h)}});
  for(let j=0;j<H;j++){
   let a=1;while(a<fence.length-1&&fence[a][0]<j*.5)a++;
   const [v0,u0]=fence[a-1],[v1,u1]=fence[a],b=2*(u0+(u1-u0)*(j*.5-v0)/(v1-v0));
   for(let i=0;i<W;i++){
     const p=(j*W+i)*4,u=xx+i,d=base.data;if(!d[p+3])continue;
     d[p+3]*=smooth((u-b+48)/104);
     if(j<602||j>886||u<734||u>1252)continue;
     const mix=smooth((j*.5-(302+29*smooth((u*.5-406)/88)))/52)*smooth((623-u*.5)/44)*smooth((444-j*.5)/6);
     for(let k=0;k<3;k++){
      const {x,y,w,h,im}=springs[k],q=((j-y)*w+u-x)*4;
      const overlay=k===0?smooth((448-u*.5)/15):k===1?smooth((u*.5-429)/16)*smooth((502-u*.5)/15):smooth((u*.5-484)/16);
      if(!overlay||u<x||u>=x+w||j<y||j>=y+h)continue;
      const f=im.data;f[q]=d[p];f[q+1]=d[p+1];f[q+2]=d[p+2];f[q+3]=mix*d[p+3]*Math.pow(overlay,.68);
     }
     d[p+3]=mix>=.999?0:d[p+3]*(1-mix)/(1-d[p+3]/255*mix);
   }
  }
  for(const {g,im} of springs)g.putImageData(im,0,0);
  body.g.putImageData(base,xx,0);
  // Traced in rest pose. The light border of the print is part of the filament and travels with it.
  const brush=[
   ['crown',1.9,.69,'M685 36 C625 116 545 3 483 64 Q469 78 477 98'],
   ['upper',2.2,.70,'M474 82 C424 99 477 174 569 125'],
   ['crown',2.6,.7,'M671 63 C607 119 473 44 495 122'],
   ['halo',3.9,.85,'M560 19 C485 38 491 179 660 118'],
   ['upper',4.5,.92,'M651 104 C538 191 451 91 397 164 Q378 198 396 212'],
   ['upper',1.6,.52,'M496 145 C444 117 368 162 411 211'],
   ['ribbon',2.5,.68,'M567 134 Q475 209 443 179'],
   ['ribbon',3.2,.72,'M590 123 Q493 149 486 220'],
   ['glint',4.2,.86,'M601 185 C548 227 437 233 416 178'],
   ['ribbon',2.5,.78,'M512 215 Q395 243 423 314'],
   ['ribbon',2,.64,'M561 210 Q449 232 482 286'],
   ['glint',3,.79,'M639 178 C549 260 412 177 356 244 Q331 272 356 294'],
   ['fine',1.6,.75,'M548 221 C394 206 295 236 332 288'],
   ['curl',2.4,.8,'M536 239 C425 251 299 304 347 360'],
   ['curl',2.7,.7,'M526 217 C381 207 351 333 389 347'],
   ['curl',1.9,.73,'M467 243 C364 286 350 394 474 299'],
   ['stream',2.7,.69,'M535 241 Q423 267 388 299'],
   ['stream',3.3,.76,'M543 265 C483 306 417 308 386 277'],
   ['stream',2,.63,'M510 268 Q438 307 410 267'],
   ['wave',3.7,.79,'M582 266 C467 332 414 301 385 360'],
   ['wave',2.4,.69,'M515 292 C412 350 384 349 376 312'],
   ['tip',2,.62,'M581 289 Q449 304 457 374']
  ];
  for(const [key,width,alpha,path] of brush){
    const g=pieces[key].g,curve=document.createElementNS('http://www.w3.org/2000/svg','path');
    curve.setAttribute('d',path);
    const length=curve.getTotalLength(),steps=Math.ceil(length/2.25),points=[];
    for(let i=0;i<=steps;i++){
      let t=i/steps,{x,y}=curve.getPointAtLength(t*length);
      const feather=Math.pow(Math.sin(Math.PI*t),.62),thick=width*.59*feather*(.93+.12*Math.sin(t*11+width));
      points.push({x,y,thick});
    }
    const sweep=g.createLinearGradient(348,0,630,0);
    sweep.addColorStop(0,'#986d70bc');sweep.addColorStop(.38,'#794f56b0');sweep.addColorStop(.62,'#533644');sweep.addColorStop(1,'#302432');
    g.save();g.lineJoin='round';
    for(const [k,o,c,shift] of [[4,.12,'#ffead7',0],[2.93,.18,'#ffede1',0],[2.18,.52,'#fff9ed',0],[1.29,.41,sweep,0],[.86,.84,sweep,0],[.25,.42,'#fff6eb',.46]]){
     g.globalAlpha=alpha*o;g.fillStyle=c;g.beginPath();
     for(let side of [1,-1])for(let n=0;n<=steps;n++){
       const i=side===1?n:steps-n,{x,y,thick}=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(steps,i+1)],
         vx=b.x-a.x,vy=b.y-a.y,r=(k*side+shift)*thick/(Math.hypot(vx,vy)||1);
       g.lineTo(x-vy*r,y+vx*r)
     }
     g.closePath();g.fill()
    }
    g.restore()
  }
  // Trace the two locks which arc over the rest of the bob. The interior shadow is extended beneath each lock.
  const clip=new Path2D('M684 148 Q647 179 599 210 C524 260 500 269 448 295 Q489 306 541 279 C605 255 657 236 713 193 Q658 206 633 209 Q663 180 684 148 Z M729 209 Q658 244 616 263 Q568 289 534 316 Q587 329 675 252 L722 235Z');
  const {x,y,w,h,g:f}=pieces.fore;
  f.save();f.clip(clip);f.drawImage(body.can,0,0,1321,1465);f.restore();
  const plate=body.g.getImageData(x,y,w,h),locks=f.getImageData(x,y,w,h),cm=plate.data,lm=locks.data;
  for(let i=0;i<w;i++){
    const X=(i+x)*.5;
    const a=smooth((X-485)/66)*smooth((709-X)/67);
    for(let j=40;j<h-40;j++){
     const p=(j*w+i)*4;if(!lm[p+3])continue;
     let n=1;
     while(n<32&&lm[p+n*w*4+3]>0&&lm[p-n*w*4+3]>0)n++;
     const offset=lm[p+n*w*4+3]>0?-n:n;
     const q=p+offset*w*4,r=Math.min(1,n*.225)*a;
     lm[p+3]*=a;
     if(cm[q+3]>206)for(let k=0;k<3;k++)cm[p+k]=cm[p+k]*(1-r)+r*cm[q+k]*.91;
    }
  }
  f.putImageData(locks,0,0);body.g.putImageData(plate,x,y);
 }
 // Fine tapered filaments belong to the same physical layers at all times. No alpha pulsing.
 if(!ink)for(const [name,d] of [
  ['upper','M644 117C565 174 442 87 390 190C440 83 568 173 644 117Z'],
  ['fine','M632 179C557 242 374 176 337 269C377 172 559 239 632 179Z'],
  ['glint','M686 165C613 224 453 256 406 189C454 253 613 221 686 165Z'],
  ['stream','M615 243C528 285 443 235 379 311C441 232 529 282 615 243Z'],
  ['wave','M588 267C463 311 379 368 428 421C376 366 462 308 588 267Z'],
  ['edge','M649 272Q526 342 591 427Q522 342 649 272Z'],
  ['fore','M775 115C712 205 547 230 462 193C548 227 714 203 775 115Z M713 167Q595 261 534 218Q597 258 713 167Z M739 215C697 232 610 309 521 321C612 310 698 235 739 215Z'],
  ['right','M893 135Q1088 223 998 292Q1084 223 893 135Z']
 ]){
  const g=pieces[name].g,z=new Path2D(d);g.fillStyle=name==='right'?'#433b47b3':'#604655a8';g.fill(z);
  g.lineWidth=.65;g.strokeStyle=name==='right'?'#ffdccb66':'#fff0ddba';g.stroke(z)
 }
}

// Orthographic 3D skinned surfaces. All vertices are evaluated in the same rest coordinates as the two painted passes.
function liveSurface(motion){
 const w=1321,h=1465,pad=40,ow=w+pad*2,oh=h+pad*2;
 const bx=700,by=240,bw=220,bh=105;
 // A 4 x 9 expression atlas is compiled before the performance. No GPU upload during blinks.
 const lids=blank(bw*8,bh*18),lg=lids.getContext('2d');
 for(let n=1;n<36;n++){
   lg.setTransform(2,0,0,2,2*(bw*(n%4)-bx),2*(bh*Math.floor(n/4)-by));
   drawLids(lg,n/35);
 }
 let lidFrame=0;
 // Compact the transparent space away before binding. Colour and line plates use identical topology.
 const colorMap=separate(false),lineMap=separate(true);
 const bindings=[],tex=[],tri=[],rest=[],slices=[];
 const occupancy=[colorMap,lineMap].map(c=>{const b=blank(AW,AH).getContext('2d',{willReadFrequently:true});b.drawImage(c,0,0,AW,AH);return b.getImageData(0,0,AW,AH).data});
 function has(x,y,r,t){
   for(let j=y;j<t;j++)for(let i=(j*AW+x)*4+3,e=(j*AW+r)*4+3;i<e;i+=4)if(occupancy[0][i]|occupancy[1][i])return true;
   return false;
 }
 for(const [name,x,y,mw,mh,tx,ty] of panels){
  const step=name==='body'?0:ty<610?12:9;
  const axis=(a,n,fn)=>{let t=[];for(let u=a;u<a+n;u+=fn(u))t.push(u);t.push(a+n);return t};
  const xx=axis(x,mw,x=>step||(x<550?16:x<1030?12:24)),yy=axis(y,mh,y=>step||(y<480?12:y<1230?18:28));
  const cols=xx.length,index=[],start=tri.length;
  function id(i,j){
    let k=i+j*cols;
    if(index[k]===undefined){
      const X=xx[i],Y=yy[j];index[k]=bindings.length;
      bindings.push(motion.bind(X,Y,name));tex.push(X-x+tx,Y-y+ty);rest.push(X,Y)
    }
    return index[k];
  }
  for(let j=0;j<yy.length-1;j++)for(let i=0;i<cols-1;i++){
    if(!has(Math.max(0,xx[i]-x+tx-1),Math.max(0,yy[j]-y+ty-1),xx[i+1]-x+tx+1,yy[j+1]-y+ty+1))continue;
    const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);
    if((i+j)%2===0)tri.push(a,b,c,c,b,d);else tri.push(a,b,d,a,d,c)
  }
  slices.push({name,start,end:tri.length});
 }
 occupancy.length=0;
 const uv=new Float32Array(tex),indices=new Uint16Array(tri),xyz=new Float32Array(4*bindings.length);
 function sample(p){
  if(p===motion.phase)return;
  motion.update(p);
  for(let i=0;i<bindings.length;i++)motion.project(bindings[i],xyz,i*4);
  lidFrame=Math.round(35*motion.blink)
 }
 function gpu(){
  const canvas=blank(ow*2,oh*2);
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl)return;
  const shader=(what,source)=>{
    const s=gl.createShader(what);gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;
  };
  const pr=gl.createProgram();
  gl.attachShader(pr,shader(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec4 position;
  layout(location=1) in vec2 texCoord;
  out vec2 vUV;
  out float fresnel;
  void main(){
   gl_Position=vec4((position.x+40.)/1401.*2.-1.,1.-(position.y+40.)/1545.*2.,-position.z/500.,1.);
   vUV=texCoord;fresnel=position.w;
  }`));
  gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec2 vUV;
  in float fresnel;
  uniform sampler2D artwork;
  uniform sampler2D eyelashes;
  uniform vec2 lidUV;
  uniform bool blueprint;
  out vec4 frag;
  void main(){
   
   vec2 a=floor(vUV*2.-.5)+.5,f=vUV*2.-a;
   vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),wm=w1+w2,mid=a+w2/wm;
   vec3 X=vec3(a.x-1.,mid.x,a.x+2.)/4096.,Y=vec3(a.y-1.,mid.y,a.y+2.)/4096.,wx=vec3(w0.x,wm.x,w3.x),wy=vec3(w0.y,wm.y,w3.y);
   vec4 color=vec4(0.);
   for(int j=0;j<3;j++)for(int i=0;i<3;i++)color+=texture(artwork,vec2(X[i],Y[j]))*wx[i]*wy[j];
   color.a=clamp(color.a,0.,1.);color.rgb=clamp(color.rgb,vec3(0.),vec3(color.a));
   if(vUV.x>700. && vUV.x<920. && vUV.y>240. && vUV.y<345.){
    vec4 lid=texture(eyelashes,(lidUV+(vUV-vec2(700.,240.))/vec2(220.,105.))/vec2(4.,9.));
    color=lid+color*(1.-lid.a);
   }
   if(!blueprint)color.rgb*=fresnel;
   frag=color;
  }`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  function attr(location,size,data,usage){
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,usage);
    gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,size,gl.FLOAT,false,0,0);return buf;
  }
  attr(1,2,uv,gl.STATIC_DRAW);attr(0,4,xyz,gl.DYNAMIC_DRAW);
  const ix=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  const tex2=(src)=>{
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    return t;
  };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const color=tex2(colorMap),blue=tex2(lineMap);
  gl.activeTexture(gl.TEXTURE1);tex2(lids);
  gl.uniform1i(gl.getUniformLocation(pr,'artwork'),0);gl.uniform1i(gl.getUniformLocation(pr,'eyelashes'),1);
  const lidUV=gl.getUniformLocation(pr,'lidUV'),blueprint=gl.getUniformLocation(pr,'blueprint');
  gl.activeTexture(gl.TEXTURE0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);
  let lost=false;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
  return (p,ink)=>{
   if(lost||gl.isContextLost())return null;
   gl.clear(gl.COLOR_BUFFER_BIT);
   const cell=ink?0:lidFrame;
   gl.uniform2f(lidUV,cell%4,Math.floor(cell/4));gl.uniform1i(blueprint,ink?1:0);
   gl.bindTexture(gl.TEXTURE_2D,ink?blue:color);gl.bufferSubData(gl.ARRAY_BUFFER,0,xyz);
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   return canvas
  };
 }
 // CPU renderer follows the very same triangle mesh on devices without WebGL. Fixed-point bilinear sampling.
 function software(){
  const size=typeof devicePixelRatio==='number'?Math.min(1,Math.max(.62,V.width/2560)):1;
  const canvas=blank(Math.round(ow*size),Math.round(oh*size)),g=canvas.getContext('2d',{willReadFrequently:true});
  const dw=canvas.width,dh=canvas.height,sx=dw/ow,sy=dh/oh;
  const pic=g.createImageData(dw,dh),dest=new Uint32Array(pic.data.buffer);
  const readSource=image=>{
    const c=blank(AW+1,AH+1),brush=c.getContext('2d',{willReadFrequently:true});brush.drawImage(image,0,0);
    return new Uint32Array(brush.getImageData(0,0,AW+1,AH+1).data.buffer);
  };
  const normal=readSource(colorMap),negative=readSource(lineMap),stride=AW+1;
  const tile=blank(bw,bh),tg=tile.getContext('2d',{willReadFrequently:true}),patch=[];
  for(let i=1;i<36;i++){
   tg.drawImage(TA.ritsu.img,bx,by,bw,bh,0,0,bw,bh);
   tg.drawImage(lids,(i%4)*bw*2,Math.floor(i/4)*bh*2,bw*2,bh*2,0,0,bw,bh);
   patch[i]=new Uint32Array(tg.getImageData(0,0,bw,bh).data.buffer);
  }
  function mix(a,b,k){
   const inv=256-k,m=16711935;
   return (((((a&m)*inv+(b&m)*k)>>>8)&m)|(((a>>>8&m)*inv+(b>>>8&m)*k)&0xff00ff00))>>>0;
  }
  function over(f,b){
   const top=f>>>24,back=b>>>24;
   if(top===255||!back)return f;if(!top)return b;
   const out=top+((back*(255-top)+127)/255|0);
   return (mix(b,f,Math.min(256,(top*256/out+.5)|0))&0xffffff)|(out<<24);
  }
  const mask=0xff000000;
  const xy=new Float32Array(uv.length);
  function raster(t,src){
    let ai=indices[t]*2,bi=indices[t+1]*2,ci=indices[t+2]*2;
    if(xy[bi+1]<xy[ai+1]){const k=ai;ai=bi;bi=k}
    if(xy[ci+1]<xy[ai+1]){const k=ai;ai=ci;ci=k}
    if(xy[ci+1]<xy[bi+1]){const k=bi;bi=ci;ci=k}
    const ax=xy[ai],ay=xy[ai+1],bx=xy[bi],by=xy[bi+1],cx=xy[ci],cy=xy[ci+1];
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay;
    let det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.000001)return;
    const u0=uv[ai]-.5,v0=uv[ai+1]-.5,du1=uv[bi]-uv[ai],du2=uv[ci]-uv[ai],dv1=uv[bi+1]-uv[ai+1],dv2=uv[ci+1]-uv[ai+1];
    const ux=(du1*dy2-du2*dy1)/det,uy=(du2*dx1-du1*dx2)/det,vx=(dv1*dy2-dv2*dy1)/det,vy=(dv2*dx1-dv1*dx2)/det;
    for(let y=Math.max(0,Math.ceil(ay));y<cy&&y<dh;y++){
     const r=ax+dx2*(y-ay)/dy2,l=y<by?ax+dx1*(y-ay)/dy1:bx+(cx-bx)*(y-by)/(cy-by);
     const left=Math.max(0,Math.ceil(Math.min(l,r))),right=Math.min(dw,Math.ceil(Math.max(l,r)));
     let u=u0+(left-ax)*ux+(y-ay)*uy,v=v0+(left-ax)*vx+(y-ay)*vy;
     for(let j=y*dw+left,end=y*dw+right;j<end;j++,u+=ux,v+=vx){
      const x0=u|0,y0=v|0,k=y0*stride+x0,fx=((u-x0)*256)|0,fy=((v-y0)*256)|0;
      const a=src[k],b=src[k+1],c=src[k+stride],d=src[k+stride+1];
      if(!((a|b|c|d)&mask))continue;
      if((a&b&c&d)>>>24===255)dest[j]=mix(mix(a,b,fx),mix(c,d,fx),fy);
      else{const fade=(a>>>24)?a:((b>>>24)?b:((c>>>24)?c:d));
       const bridge=n=>(n>>>24)?n:fade&0xffffff;
       dest[j]=over(mix(mix(bridge(a),bridge(b),fx),mix(bridge(c),bridge(d),fx),fy),dest[j])}
     }
    }
  }
  const orig=normal.slice(by*stride,(by+bh)*stride);
  let blinked=false;
  return (p,ink)=>{
    const src=ink?negative:normal;
    if(!ink&&(blinked||lidFrame>0)){
      normal.set(orig,by*stride);blinked=lidFrame>0;
      if(blinked){
       const a=patch[lidFrame];
       for(let v=0;v<bh;v++)normal.set(a.subarray(v*bw,(v+1)*bw),(by+v)*stride+bx);
      }
    }
    for(let i=0,k=0;i<xyz.length;i+=4,k+=2){xy[k]=(xyz[i]+pad)*sx-.5;xy[k+1]=(xyz[i+1]+pad)*sy-.5}
    dest.fill(0);
    for(let k=0;k<indices.length;k+=3)raster(k,src);
    g.putImageData(pic,0,0);return canvas;
  };
 }
 let engine=null,soft=false;
 engine=gpu();if(!engine)throw Error('A 4K WebGL2 device is required');
 if(!engine){engine=software();soft=true}
 const cache=[null,null],frames=[-1,-1],chan=[null,null];
 function render(p,ink){
    const n=ink?1:0;
    if(frames[n]===p&&cache[n])return cache[n];
    sample(p);
    let source=engine(p,ink);
    if(!source)throw Error('Surface lost');
    if(!cache[n]){
      cache[n]=blank(source.width,source.height);chan[n]=cache[n].getContext('2d');
    }
    const g=chan[n],plate=cache[n];
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(source,0,0,plate.width,plate.height);
    g.globalCompositeOperation='source-over';
    g.setTransform(plate.width/ow,0,0,plate.height/oh,plate.width*pad/ow,plate.height*pad/oh);

    frames[n]=p;
    return plate;
 }
 return {render,pad,w,h,ow,oh,get renderer(){return soft?'raster':'webgl2'}};
}

let cast;
function arrangeActor(){
 const motion=makePerformance(),rig=liveSurface(motion);
 const {w,h,pad,ow,oh}=rig;
 let ghosts=[],tintTime=-1;
 function echo(src,p){
  if(tintTime===p)return;
  for(let j=0;j<2;j++){
   const c=ghosts[j]||(ghosts[j]=blank(Math.round(ow*.54),Math.round(oh*.54)));
   const g=c.getContext('2d');
   g.globalCompositeOperation='copy';g.drawImage(src,0,0,c.width,c.height);
   g.globalCompositeOperation='source-in';g.fillStyle=j?red:ice;g.fillRect(0,0,c.width,c.height);
  }
  tintTime=p
 }
 // Match every drawImage call, including the original five kinetic slice bands, with transparent overscan.
 const g=ctx;
 const proxy={
   save:()=>g.save(),restore:()=>g.restore(),beginPath:()=>g.beginPath(),rect:(...v)=>g.rect(...v),clip:()=>g.clip(),
   fillRect:(...z)=>g.fillRect(...z),
   set globalAlpha(a){g.globalAlpha=a},set fillStyle(c){g.fillStyle=c},
   drawImage(img,x,y,dx,dy){
     const l=pad*dx/w,t=pad*dy/h;
     g.drawImage(img,x-l,y-t,dx+l+l,dy+t+t)
   }
 };
 function paint(g,p,k,b,geo){
   const src=rig.render(p,b);
   if(!b&&Math.max(k.surge,k.splitIntensity)>.05)echo(src,p);
   const passes={invertCanvas:src,cyanGhost:ghosts[0],magentaGhost:ghosts[1]};
   drawCharacterWithKineticFX(proxy,src,passes,geo.charRect,p,k,b)
 }
 return {paint,rig,motion};
}

async function prepare(){
 await Promise.all(Object.keys(textures).map(async name=>{
  const [x,y,w,h,u]=textures[name];
  TA[name]={x,y,w,h,img:await bitmapFor(name,u)};
 }));
 TA.echoC={...TA.word,img:stain(TA.word.img,ice)};TA.echoR={...TA.word,img:stain(TA.word.img,red)};
 for(const k of ['spark','star','arc'])images[k]=TA[k].img;
 // Stationary paper, seeded as in Folio. Composite as a low alpha sheet.
 const film=blank(200,200),g=film.getContext('2d'),f=g.createImageData(200,200);let seed=12062026;
 for(let i=0;i<f.data.length;i+=4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;const v=213+(seed%43);
  f.data.set([v,v-2,v-6,255],i);
 }
 g.putImageData(f,0,0);pattern=ctx.createPattern(film,'repeat');
 if(TA.ritsu)cast=arrangeActor();
}
const frac=x=>x-Math.floor(x);
function plate(g,layer,dx=0,dy=0){
 const s=TA[layer];g.drawImage(kit.plate(layer,s),s.x+dx,s.y+dy,s.w,s.h);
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
function environment(g,p,k,b,C,impact){
 const a=tau*p,X=b?'X':'';
 plate(g,'base'+X);kit.background(index,g,b);
 plate(g,'water'+X,20*sin(a),0);
 // Sliding tick tape under the dial, cropped along the title gutter.
 g.save();g.beginPath();g.moveTo(0,850);g.lineTo(401,850);g.lineTo(554,697);g.lineTo(554,667);g.lineTo(704,667);g.lineTo(704,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();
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
 plate(g,'flag'+X,0,10*sin(2*a)-11*impact);
 sign(g,619+10*sin(a),211+8*sin(2*a),14,a+PI/4,C.petrol);
 sign(g,692-7*sin(2*a),565+10*sin(a),11,PI/4-a,C.red);
 sign(g,1585-7*sin(a),67+6*sin(2*a),12,PI/4-2*a,C.petrol);
 // The red Suzuka gondola rotates with its pivot while remaining upright.
 const cx=1159,cy=471,zoom=1+.029*impact;
 local(g,cx,cy,a,zoom,()=>{
  plate(g,'rotor'+X);
  local(g,cx,cy-427,-a,1,()=>plate(g,'cabin'+X));
 });
 local(g,cx,cy,0,1+.011*impact,()=>plate(g,'core'+X));
 local(g,cx,cy,-2*a,1+.019*impact,()=>plate(g,'speed'+X));
 plate(g,'no37'+X,-6*sin(a)-8*impact,4*sin(a));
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
 const X=b?'X':'',hit=Math.max(k.surge,k.splitIntensity);
 plate(g,'header'+X);plate(g,'tag'+X);plate(g,'tx'+X);
 radio(g,p,k,C,impact);
 const dx=hit*4*sin(p*tau*8);
 if(hit>.001&&!b){
  g.save();g.globalAlpha=.56*hit;plate(g,'echoC',-hit*10,-hit*3);plate(g,'echoR',hit*8,hit*2);g.restore();
 }
 plate(g,'word'+X,dx,0);
 if(hit>.18&&!b){
  g.save();g.beginPath();g.rect(56,351,650,7);g.rect(55,409,674,4);g.clip();plate(g,'word',-11*hit,0);g.restore()
 }
}
function pit(g,p,k,b,C,impact){
 const a=p*tau,shove=8*(1-cos(a*2))+13*k.surge+8*k.slashIntensity+5*k.counterIntensity;
 const dx=-shove,dy=shove*.64;
 // Streaks run parallel to the livery. None crosses the type or radio.
 g.save();g.beginPath();g.rect(0,844,730,240);g.clip();
 for(let j=0;j<5;j++){
  const u=frac(p*(3+(j%2))+.2*j),x=380-270*u+38*j,y=1080-x+65+j*88,L=(46+32*j)*(1+impact);
  g.globalAlpha=(.45+.46*impact)*sin(PI*u)**2;
  edge(g,[C.ice,C.petrol,C.ink,C.red,C.ice][j],j%2?1.5:3,x,y,x+L,y-L)
 }
 g.restore();
 plate(g,b?'carX':'car',dx,dy);
}
function front(g,p,k,b,C,impact){
 const X=b?'X':'',s=1+(.032*sin(tau*p)+.028*impact);
 local(g,1920,1080,0,s,()=>{
   plate(g,'fin'+X);g.save();g.globalAlpha=.88;
   g.beginPath();g.moveTo(1398,1080);g.lineTo(1920,558);g.lineTo(1920,618);g.lineTo(1458,1080);g.closePath();g.clip();
   lane(g,1441,1068,10*p,49,800,b?C.ink:C.paper,0);g.restore();
 });
 plate(g,'foot'+X);tintRect(g,C.red,1699+(1-cos(tau*p))*78,1030,7,7);
}
function drawWorld(g,p,k,b,geo){
 const a=p*tau,impact=Math.max(k.surge,k.slashIntensity,k.splitIntensity,k.counterIntensity),C=b?night:day;
 const [pp,kk,rr,cc,dd]=kit.project.colors;Object.assign(day,{paper:pp,ink:kk,red:rr,ice:cc,petrol:dd,cyan:cc,pink:dd});
 g.save();
 environment(g,p,k,b,C,impact);
 if(kit.scene(index).prop)pit(g,p,k,b,C,impact);
 kit.actor(index,g,p,b,k,()=>cast.paint(g,p,k,b,geo));
 if(kit.scene(index).front)front(g,p,k,b,C,impact);
 identity(g,p,k,b,C,impact);
 kit.effects(index,g,p,b,k,{...geo,charRect:{y:11*sin(a),h:H}},images,C);
 g.restore();
}
function drawAt(seconds,wire=false){
 Object.assign(cfg.motion,kit.project.motion);
 const p=wrapPhase(seconds/15),a=tau*p,k=computeKineticState(p);
 const dx=5*(cos(a)-1),dy=11*sin(a);
 const r=TA.ritsu||{x:0,y:0,w:0,h:0},L=cfg.layout;
 const geo={charRect:{x:r.x+dx,y:r.y+dy,w:r.w,h:r.h},
  torch:{x:kit.scene(index).fxX+dx*.40,y:kit.scene(index).fxY+dy*.60},halo:{cx:L.hx*W+dx,cy:L.hy*H+dy,rx:L.radius*1080/1020}};
 const z=1+k.zoomKick*.9*kit.project.motion.camera;
 ctx.setTransform(V.width/W,0,0,V.height/H,0,0);ctx.save();
 ctx.translate(W/2+k.shakeX*.9*kit.project.motion.camera,H/2+k.shakeY*.9*kit.project.motion.camera);ctx.scale(z,z);ctx.translate(-W/2,-H/2);
 drawWorld(ctx,p,k,wire,geo);
 if(!wire)drawChoreographedOverlays(ctx,p,k,g=>drawWorld(g,p,k,true,geo),geo.torch);
 ctx.restore();
 ctx.save();ctx.globalAlpha=.042;ctx.globalCompositeOperation='multiply';ctx.fillStyle=pattern;ctx.fillRect(0,0,W,H);ctx.restore();
}



 return {prepare,drawAt,TA,cfg,get grain(){return pattern},get engine(){return cast?.rig.renderer || 'poster'}};
})();
const last=(()=>{
const index=1, textures={...common,...pack["cam"+index]};
 const cfg={"colors":["#E9E4DA","#161B24","#C72E2A","#67E6F4","#074556"],"width":2560,"fps":60,"seconds":15,"layout":{"x":960,"y":540,"height":1080,"flip":false,"ux":0.4552083333333333,"uy":0.2564814814814815,"hx":0.7505208333333333,"hy":0.084,"radius":154},"text":{"title":"RITSU","project":"APEX GHOST","number":"37","subtitle":"MINASE / SG-26 / SUZUKA"},"motion":{"sway":1,"kick":0.9,"front":true,"halo":false,"grain":true,"text":true,"parallax":false,"glitch":true,"surge":true,"sweep":true,"split":true,"reverse":true},"fx":{"arc":{"enabled":true,"count":1,"size":0.65,"tint":false,"frames":1,"repeats":6},"spark":{"enabled":true,"count":10,"size":1.1,"tint":false,"frames":1,"repeats":6},"star":{"enabled":true,"count":2,"size":0.83,"tint":false,"frames":1,"repeats":6}}};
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

const SLICE_BANDS = [
  { yFrac: 0.11, hFrac: 0.055, dir: 1, weight: 1.0, phaseMul: 1.0 },
  { yFrac: 0.337, hFrac: 0.042, dir: -1, weight: 0.85, phaseMul: 1.3 },
  { yFrac: 0.44, hFrac: 0.068, dir: 1, weight: 1.12, phaseMul: 0.9 },
  { yFrac: 0.63, hFrac: 0.048, dir: -1, weight: 0.95, phaseMul: 1.45 },
  { yFrac: 0.79, hFrac: 0.052, dir: 1, weight: 0.78, phaseMul: 1.15 },
];

function drawCharacterWithKineticFX(
  ctx,
  charImg,
  fxBuffers,
  charRect,
  pRaw,
  kineticState,
  inverted = false
) {
  if (!charImg || !charRect) return;
  const p = wrapPhase(pRaw);
  const { x, y, w, h } = charRect;
  const surge = kineticState ? kineticState.surge : 0;
  const splitIntensity = kineticState ? kineticState.splitIntensity : 0;
  const fxPower = cfg.motion.glitch ? Math.max(surge, splitIntensity) : 0;
  const mainSource = inverted && fxBuffers && fxBuffers.invertCanvas
    ? fxBuffers.invertCanvas
    : charImg;

  if (!inverted && fxPower > 0.05 && fxBuffers) {
    const active = clamp((fxPower - 0.05) / 0.95, 0, 1);

    const shiftMag = lerp(8, 22, easeOutQuart(active));
    const microShift = Math.sin(p * Math.PI * 24) * 2.5 * active;
    const dx = shiftMag + microShift;
    const dy = shiftMag * 0.42;

    ctx.save();

    ctx.globalAlpha = 0.56 * active;
    ctx.drawImage(fxBuffers.cyanGhost, x - dx, y - dy, w, h);

    ctx.globalAlpha = 0.52 * active;
    ctx.drawImage(fxBuffers.magentaGhost, x + dx, y + dy * 0.85, w, h);
    ctx.restore();
  }

  const sliceActive = !inverted && fxPower > 0.12;
  if (!sliceActive) {
    ctx.drawImage(mainSource, x, y, w, h);
    return;
  }

  const sliceStrength = clamp((fxPower - 0.12) / 0.88, 0, 1);

  const bandCount = sliceStrength > 0.48 ? 5 : 3;
  const activeBands = SLICE_BANDS.slice(0, bandCount)
    .map((b, idx) => {
      const sy = Math.round(y + b.yFrac * h);
      const sh = Math.max(10, Math.round(b.hFrac * h));

      const pulseSign = Math.sin(p * Math.PI * 18 * b.phaseMul + idx * 1.7) >= -0.25 ? 1 : -1;
      const basePx = lerp(14, 32, sliceStrength) * b.weight;
      const shiftX = Math.round(b.dir * pulseSign * basePx * (0.45 + 0.55 * sliceStrength));
      return { sy, sh, shiftX, idx };
    })
    .sort((a, b) => a.sy - b.sy);

  ctx.save();
  ctx.beginPath();
  let curY = y - 2;
  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    if (b.sy > curY) {
      ctx.rect(x - 4, curY, w + 8, b.sy - curY);
    }
    curY = b.sy + b.sh;
  }
  if (curY < y + h + 2) {
    ctx.rect(x - 4, curY, w + 8, y + h + 2 - curY);
  }
  ctx.clip();
  ctx.drawImage(mainSource, x, y, w, h);
  ctx.restore();

  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 48, b.sy, w + 96, b.sh);
    ctx.clip();

    if (fxBuffers) {
      const ghost = i % 2 === 0 ? fxBuffers.cyanGhost : fxBuffers.magentaGhost;
      ctx.globalAlpha = 0.5 * sliceStrength;
      ctx.drawImage(ghost, x + b.shiftX * 1.38, y, w, h);
      ctx.globalAlpha = 1;
    }

    ctx.drawImage(mainSource, x + b.shiftX, y, w, h);

    ctx.fillStyle = i % 2 === 0 ? COL.cyanBright : COL.magentaBright;
    ctx.globalAlpha = 0.78 * sliceStrength;
    ctx.fillRect(x + b.shiftX + w * 0.12, b.sy, w * 0.76, 2);
    ctx.restore();
  }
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
// 三个槽独立计算。所有运动只依赖归一化相位，可倒放、跳帧和离线渲染。


// SHIRANAMI GRAND PRIX / 37 • tuning, camera and stage in 1920×1080 design units.
const W=1920,H=1080,tau=2*Math.PI,{sin,cos,PI}=Math;
const [paper,ink,red,ice,petrol]=cfg.colors;
const day={paper,ink,red,ice,petrol,cyan:ice,pink:petrol,bright:'#FFFEFA'};
const night={paper:'#0C172A',ink:'#E8FAF7',red:'#FF5150',ice:'#A0F7FF',petrol:'#49D5EB',cyan:'#A0F7FF',pink:'#FC454C',bright:'#FFFFFF'};
const COL={paper,ink,indigo:red,cyan:ice,magenta:petrol,cyanBright:'#A5F5FF',magentaBright:'#FA5853',paperWhite:'#F4F1EA'};
const TA=Object.create(null),images={},V=screen,ctx=V.getContext('2d',{alpha:false,willReadFrequently:false});
const blank=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
const gfx={};
let pattern;
function stain(image,color){
 const c=blank(image.width,image.height),b=c.getContext('2d');
 b.drawImage(image,0,0);b.globalCompositeOperation='source-in';b.fillStyle=color;b.fillRect(0,0,c.width,c.height);return c;
}
const windLines=[[0,"M691 22Q729 -7 775 35C809 23 837 21 826 61","#3199B3",1.7,1],[0,"M730 28C811 69 844 -18 879 84","#59DFEF",1.85,1],[0,"M751 57Q886 17 883 113","#A8F5FF",2,1],[1,"M738 70C837 128 887 37 956 99Q991 133 955 178","#3199B3",1.8,1],[1,"M653 111C812 172 817 63 942 124Q1000 153 1051 125","#59DFEF",2.45,1],[1,"M695 124C755 157 841 78 919 130Q952 151 989 129","#A8F5FF",1.7,1],[1,"M749 140C824 190 1024 101 970 64","#27869D",1.65,1],[2,"M788 110Q836 148 927 139C1003 132 1058 228 921 230","#3199B3",1.85,1],[2,"M731 193C813 224 912 141 994 196Q1023 216 1041 166","#59DFEF",2.25,1],[2,"M716 193C829 210 770 148 960 194Q1004 205 1034 184","#A8F5FF",2,1],[2,"M758 138C856 236 970 109 1008 186","#27869D",1.55,1],[3,"M761 173C890 170 859 214 985 226C1055 233 1102 175 1050 151","#A8F5FF",2.3,1],[3,"M839 192C921 246 1052 255 1080 182","#59DFEF",1.65,1],[3,"M793 211C900 148 907 274 1033 237Q1081 222 1088 278","#3199B3",1.6,1],[4,"M821 183C903 256 1063 200 1057 310Q1055 326 1030 322","#59DFEF",2.3,1],[4,"M800 209C888 266 1017 189 1083 281","#27869D",1.7,1],[4,"M862 205C901 269 1088 205 1075 302","#A8F5FF",1.9,1],[4,"M829 236C893 222 988 311 1041 280Q1066 266 1050 247","#3199B3",1.6,1],[4,"M890 237Q1051 239 1002 332","#A8F5FF",1.65,1],[5,"M783 221C878 208 909 280 972 303C1005 315 1028 377 996 381","#59DFEF",2.4,1],[5,"M803 224C885 237 953 341 1011 349","#A8F5FF",1.9,1],[5,"M820 243C850 282 926 317 948 279","#3199B3",1.5,1],[5,"M877 236Q946 295 932 318Q927 348 992 359","#27869D",1.45,1],[5,"M883 274C944 258 986 394 930 379","#59DFEF",1.65,1],[6,"M842 244C913 300 942 318 921 363Q889 432 865 400","#59DFEF",1.9,1],[6,"M857 262C957 311 976 416 906 400","#3199B3",1.8,1],[6,"M916 284C928 357 837 390 888 430","#59DFEF",1.45,1],[6,"M856 333Q866 374 835 426Q824 440 807 444","#A8F5FF",1.8,1]];
// Damped elastic rods in a shared stream of air. Simulated once, then sampled at any phase.
// Columns: guide length, heading, depth tilt, compliance, response, lag, local eddy phase, weight.
function airflow(){
 const {sin,cos,exp,min,max,floor,abs,sqrt,PI}=Math,tau=PI*2,dt=1/120,N=1800,S=10,L=(S+1)*4;
 const sat=x=>max(0,min(1,x)),ramp=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t)};
 const spec={
   mass:[330,.125,.05,.076,18,.10,.48,0], under:[245,.78,.26,.098,18,.22,1.84,0],
   w0:[274,-.21,.04,.079,24,-.055,2.6,0],w1:[349,-.08,.02,.102,21,.08,4.35,0],
   w2:[369,.13,.12,.109,23,.01,.05,0],w3:[356,.24,-.14,.118,22,.18,2.56,0],
   w4:[324,.48,.16,.115,19,.12,1.2,0],w5:[273,.73,-.09,.119,20,.27,4.61,0],
   w6:[224,.89,.19,.096,21,.2,3.64,0],
   left:[181,.57,.05,.087,21,.21,2.7,0],rim:[193,.27,-.18,.116,24,.15,.84,0],
   leftHem:[158,.71,.03,.062,16,.26,1.24,1],rightHem:[179,.88,.24,.063,14.5,.32,3.1,1],
   knitHem:[199,.46,-.28,.042,15,.35,4.45,1],hem:[190,.68,.05,.108,13,.45,.37,1]
 };
 const rods={};
 // Smooth, unequal gusts rather than reversing the wind. The 15 s seam is inside a gust.
 const gust=t=>{
   const a=t*tau/15;
   const pulse=(p,s)=>exp((cos(a-tau*p/15)-1)*s);
   return .68*pulse(1.62,8)+.41*pulse(2.67,17)+.91*pulse(5.35,6.5)+.25*pulse(7.52,19)
      +1.08*pulse(9.07,10)+.69*pulse(12.48,5.6)+.25*pulse(14.75,18)-.45;
 };
 // The light ends feel faster disturbances. Deeper panels receive a smoother pressure field.
 for(const [key,[length,bearing,elev,soft,k,lag,phase,mass]] of Object.entries(spec)){
   const rest=new Float64Array(S),bend=rest.slice(),vel=rest.slice(),twist=rest.slice(),spin=rest.slice();
   const data=new Float32Array((N+1)*L),pose=new Float32Array(L);
   rods[key]={pose,data};
   for(let j=0;j<S;j++)rest[j]=bearing+(.23+.13*mass)*((j+.5)/S-.56);
   for(let i=-400;i<N;i++){
     let x=0,y=0,z=0;
     const time=i*dt-lag;
     for(let j=0;j<S;j++){
       const u=(j+.5)/S,a=(time-u*(.26+mass*.13))*tau/15, w=k*(1.15-u*.23);
       const p=gust(time-u*(.14+mass*.09)), vortex=a*10+phase*.7-1.45*u;
       const free=(.52+.48*u)*(1-.54*mass);
       const sheet=sin(vortex)*.235+.139*sin(16*a+phase*1.89-2.85*u)+.086*sin(23*a+phase*.6-3.2*u);
       const line=sin(6*a-.26+phase*.43-1.82*u);
       const force=soft*((1.65*p+.255*line)+free*(sheet*(1.26+.43*sin(4*a))+.26*sin(7*a+1.5*phase-2.15*u)));
       const pressure=soft*(.74*sin(a*5+.85+phase*.47-u*.77)+.37*sin(9*a+phase-u*1.31)+.44*p+free*.32*sin(vortex-.55));
       const drive=j?.70*bend[j-1]+(.30+.115*u)*force:.39*force;
       const lift=j?.64*twist[j-1]+(.36+.12*u)*pressure:.49*pressure;
       const damping=.76+.055*mass+.03*u;
       vel[j]+=dt*((drive-bend[j])*w*w-2*damping*w*vel[j]);
       spin[j]+=dt*((lift-twist[j])*w*w-2*(damping+.04)*w*spin[j]);
       bend[j]+=dt*vel[j];twist[j]+=dt*spin[j];
       if(i<0)continue;
       const b=rest[j],e=elev+.23*(u-.5),b1=b-bend[j],e1=e+twist[j]*1.6;
       x+=length/S*(cos(b)*cos(e)-cos(b1)*cos(e1));
       y+=length/S*(sin(b1)*cos(e1)-sin(b)*cos(e));
       z+=length/S*(sin(e1)-sin(e));
       const index=i*L+(j+1)*4;
       // A traveling curvature change runs along the loose fabric. Its crest dies away before the next gust.
       const roll=key.endsWith('Hem'),stitch=mass&&!roll;
       const r=(j+1)/S;
       const wave=ramp(0,.56,r)*(.57+.43*r)*(roll?1:stitch?0:.57);
       const pressureWave=wave*(.69+.22*sin(3*a+phase*.22)+.22*p);
       const crest=(roll?8:12)*time*tau/15+phase*.9-6.2*r;
       const flap=pressureWave*(sin(crest)+.36*sin(crest*1.5+.64*phase+1));
       const torsion=pressureWave*cos(crest-.33);
       data[index]=x+2.1*torsion+1.3*flap;
       data[index+1]=y+(roll?7.25:8.6)*flap;
       data[index+2]=z+12*torsion;
       data[index+3]=twist[j]*(mass?.32:.18)+(roll?.025:.008)*torsion
     }
   }
   data.copyWithin(N*L,0,L);
 }
 function advance(p){
   let ft=(p*N+N)%N,i=floor(ft)*L,s=ft%1;
   for(const {data,pose} of Object.values(rods))for(let j=0;j<L;j++)pose[j]=data[i+j]+s*(data[i+L+j]-data[i+j]);
 }
 function map(name,x,y){
   const q=[];
   function add(id,u,mix=1,sense=1){
     if(mix<=0||u<=0)return;
     const t=sat(u)*S,n=min(S-1,floor(t)),a=t-n;
     q.push({p:rods[id].pose,j:n*4,l:mix*(1-a),r:mix*a,sense})
   }
   if(y<=505&&x>346){
     // Air travels out toward camera right. The outer tips respond first, the shorter nape lags.
     const k=name==='faceLock'?2:name[0]==='w'?Number(name.slice(1)):-1;
     if(x>615){
       const clear=ramp(241,125,y),root=788-142*clear;
       const along=(x-root)/(1020-root);
       const mask=ramp(474,366,y)*ramp(-.03,.45,along)*ramp(781,851,x+clear*129);
       const low=ramp(179,387,y),g=k<0?0:ramp(root+9,root+142,x);
       const u=k===0?(x-636)/255:k<4?(x-656)/407:k===4?(.91*(x-709)+.34*(y-184))/319:(.67*(x-760)+.66*(y-206))/247;
       if(k>=0)add('w'+k,u,g,-1);
       add('mass',along,(1-g)*mask*(1-low),-1);
       add('under',(.60*(x-780)+.71*(y-211))/214,(1-g)*mask*low,-1);
     }else{
       const relative=x+.26*(y-219);
       const edge=ramp(572,455,relative)*ramp(466,372,y)*ramp(351,394,x)*ramp(0,62,y);
       add(name==='rim'?'rim':'left',(613-x+.035*y)/204,edge);
     }
   }
   if(name==='sleft')add('leftHem',(538-x+.14*(y-646))/152,ramp(538,389,x)*ramp(514,680,y)*(.61-.32*ramp(687,741,y)));
   if(name==='sright')add('rightHem',(x-923+.24*(y-618))/181,ramp(934,1078,x)*ramp(589,743,y)*(.73-.35*ramp(747,805,y)),-1);
   if(name==='knit')add('knitHem',(y-837)/211,ramp(869,1000,y)*ramp(844,756,x)*(.20+.31*ramp(665,482,x))*ramp(467,507,x));
   if(y>1138&&x<810)add('hem',(y-1136)/156,ramp(1135,1254,y)*ramp(795,490,x)*.87);
   return q.length?q:null;
 }
 function offset(list,d){
    let x=0,y=0,z=0,light=0;
    for(let k=0;k<list.length;k++){
      const {p,j,l,r,sense}=list[k];
      x+=sense*(l*p[j]+r*p[j+4]);y+=l*p[j+1]+r*p[j+5];z+=l*p[j+2]+r*p[j+6];light+=l*p[j+3]+r*p[j+7];
    }
    d[0]=x;d[1]=y;d[2]=z;d[3]=light;
 }
 return {map,advance,offset};
}

// 03A • joints in the native 1254 x 1254 pose. The smile and the closed eyelids are held.
function makePerformance(){
 const {max,min,abs,cos,sin,sqrt}=Math,sq=x=>x*x;
 const sm=(a,b,t)=>{const u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)};
 const flow=airflow(),offset=new Float64Array(4);
 let phase=-1,inhale=0,nod=0,turn=0,rock=0,breeze=0,light=0,elbow=0,wrist=0,lift=0,smile=0;
 const breath=t=>{let u=tau*(4*t+.057*sin(tau*t)+.04*sin(3*tau*t));return (.5-.5*cos(u+.192*(1-cos(u))))*(.95+.05*cos(tau*t))};
 function update(p){
   if(p===phase)return;phase=p;flow.advance(p);
   const a=p*tau;
   inhale=breath(p);nod=breath(p-.011)-breath(-.011);
   turn=.69*sin(2*a)+.31*sin(5*a);rock=.67*sin(3*a)+.33*sin(a);
   breeze=.55*sin(a*5)+.31*sin(9*a)+.14*sin(14*a);
   light=.45*sin(a*7)+.55*sin(11*a);
   // The upper arm rises a little with the shoulder. A soft wrist response steadies the recorder.
   elbow=.012*rock-.009*nod;
   wrist=.013*sin(2*a+.6)+.005*sin(5*a-1.3)+.005*nod;
   lift=breath(p-.019)*5.8;
   smile=.5-.5*cos(a*3+.75*sin(a*2));
 }
 function bind(x,y,name='body'){
   const head=sm(485,388,y-.09*(x-735))*sm(347,416,x);
   const throat=sm(611,440,y)*sm(506,663,x)*sm(948,805,x);
   const shoulder=sm(981,554,y)*sm(338,494,x)*sm(1134,995,x);
   const shoulderJoint=sm(451,548,y)*sm(913,587,y)*sm(307,443,x)*sm(1168,1034,x);
   const ribs=sm(1047,760,y)*sm(488,706,y)*sm(410,631,x)*sm(1056,878,x);
   const hem=sm(807,978,y)*sm(1086,980,y)*sm(436,541,x)*sm(973,823,x);
   const outside=sm(337,443,x)*sm(1135,1046,x);
   const hand=sm(395,322,x)*sm(1053,785,y);
   const forearm=sm(438,312,x)*sm(1094,891,y);
   const arm=sm(418,530,y)*sm(1019,640,y)*sm(510,405,x)*sm(308,390,x);
   const hips=sm(1160,938,y)*sm(766,923,x)*sm(1131,1034,x);
   const bang=sm(104,193,y)*sm(323,227,y)*sm(74,14,abs(x-599));
   const jaw=sm(118,17,abs(x-643))*sm(311,389,y)*sm(452,403,y);
   const depth=111+95*sqrt(max(0,1-sq((x-708)/315)-sq((y-720)/348)))+head*47+hand*88;
   const weight=flow.map(name,x,y);
   return {x,y,head,throat,shoulder,shoulderJoint,ribs,hem,outside,hand,forearm,arm,hips,bang,jaw,depth,weight};
 }
 function project(q,d,i){
   const {x,y,head,throat,shoulder,shoulderJoint,ribs,hem,outside,hand,forearm,arm,hips,bang,jaw,depth,weight}=q;
   const resp=inhale*9.1+1.35*nod;
   let dx=(x-727)*(.011*shoulder+.009*ribs)*inhale+1.83*rock*shoulder+.88*turn*outside*hem+.38*hips*rock;
   let dy=-resp*shoulder-1.6*inhale*ribs-1.67*inhale*arm-.75*hips*nod+1.12*hem*inhale;
   let dz=(4.6*shoulderJoint+8.25*ribs+2.65*hem)*inhale,shade=1;
   const tilt=.0117*turn+.0065*nod,headx=3.85*rock+1.4*nod-(y-478)*tilt,heady=-6.8*nod-1.5*inhale+(x-716)*tilt;
   const hf=max(head,throat*.64);
   dx+=(headx-dx)*hf;dy+=(heady-dy)*hf;
   dz+=(4.7*nod-dz)*hf;
   if(forearm||hand){
     let sx=-(y-992)*elbow,sy=(x-379)*elbow-lift;
     dx=dx*(1-forearm)+sx*forearm-wrist*(y-785)*hand;
     dy=dy*(1-forearm)+sy*forearm+wrist*(x-274)*hand;
     dz=dz*(1-hand)+hand*3.3*rock;
   }
   // An exhale eases the chin down as the corners of the smile lift. No artificial eye opening.
   dx+=bang*(2.1*breeze+light*.7)+jaw*.49*smile;
   dy+=jaw*(1.75*smile+.57*inhale)-.57*bang*breeze;
   if(weight){
     flow.offset(weight,offset);
     dx+=offset[0];dy+=offset[1];dz+=offset[2];shade+=offset[3];
   }
   const mag=1+dz/(4120-depth-dz);
   d[i]=704+(x+dx-704)*mag;d[i+1]=625+(y+dy-625)*mag;d[i+2]=depth+dz;d[i+3]=shade;
 }
 return {bind,project,update,get phase(){return phase},get lung(){return inhale},get wind(){return breeze},get nod(){return nod}};
}

const wirePath="M800.8 301 C796 392 785.5 439 772 492 C754.8 564 744 616 712 654 C694 675 663 691 647 719 C624 755 627 794 604 840 C579 889 543 926.4 512 929 C482 931.8 448 907.5 412 882.3 C379.5 857.2 345 824.5 321.3 780";
function curvePoints(d,dt){
 const q=document.createElementNS("http://www.w3.org/2000/svg","path");
 q.setAttribute("d",d);
 const L=q.getTotalLength(),n=Math.ceil(L/dt),result=[];
 for(let i=0;i<=n;i++){
    const {x,y}=q.getPointAtLength(i*L/n);
    result.push({x,y,u:i/n});
 }
 return result;
}
// The phone cable is occluding material. Restore short runs of the fabric and arm on the hidden side.
function clearCord(g){
 const points=curvePoints(wirePath,.65).map(({x,y,u})=>({x:x*2,y:y*2,u}));
 const o=g.getImageData(0,0,2508,2508),a=o.data,clean=a.slice(),r2=new Float32Array(2508*2508);r2.fill(800);
 for(let k=1;k<points.length-1;k++){
   const {x,y,u}=points[k],vx=points[k+1].x-points[k-1].x,vy=points[k+1].y-points[k-1].y;
   const len=Math.hypot(vx,vy),nx=-vy/len,ny=vx/len;
   const radius=u<.42?11.1:u<.78?13.2:11.6;
   const sample=r=>(Math.floor(y+ny*r)*2508+Math.floor(x+nx*r))*4;
   let p=sample(-radius-2),q=sample(radius+2);
   for(let Y=Math.floor(y-14);Y<y+14;Y++)for(let X=Math.floor(x-14);X<x+14;X++){
     let dx=X+.5-x,dy=Y+.5-y,dd=dx*dx+dy*dy,j=Y*2508+X;
     if(dd>radius*radius||dd>=r2[j])continue;
     r2[j]=dd;
     let s=(dx*nx+dy*ny)/radius,t=(s+1)*.5;
     const low=a[p+3]<40,high=a[q+3]<40;
     if(low!==high)t=t>.5?1:0;
     const mask=Math.min(1,(radius-Math.sqrt(dd))*.47,u*85,(1-u)*48);
     for(let c=0;c<4;c++)clean[j*4+c]=a[j*4+c]*(1-mask)+(a[p+c]*(1-t)+a[q+c]*t)*mask;
   }
 }
 o.data.set(clean);g.putImageData(o,0,0)
}
function traceWire(g,m,b){
 if(!m.points)m.points=curvePoints(wirePath,7).map(({x,y,u})=>({x,y,u,bone:m.bind(x,y,'cord')}));
 const time=m.phase*tau,track=new Path2D(),d=[];
 for(let i=0;i<m.points.length;i++){
  const {x,y,u,bone}=m.points[i];m.project(bone,d,0);
  const drape=Math.pow(Math.sin(Math.PI*u),1.21),pocket=Math.exp(-(((u-.74)/.21)**2));
  const slip=drape*(.46+.54*pocket)*(4.6*Math.sin(time*4-3*u)+2.9*Math.sin(time*7-6*u)+1.55*Math.sin(time*10-4.9*u));
  const X=d[0]+slip*(.63+.5*pocket)+pocket*(3*m.nod+3*m.wind)*Math.sin(Math.PI*u);
  const Y=d[1]+drape*(1.1*Math.cos(time*4-3*u)+pocket*(6.4*m.wind+4*m.lung));
  if(!i)track.moveTo(X,Y);else track.lineTo(X,Y)
 }
 g.save();g.lineCap=g.lineJoin='round';
 function stroke(c,w,dx=0,dy=0){g.save();g.translate(dx,dy);g.lineWidth=w;g.strokeStyle=c;g.stroke(track);g.restore()}
 if(!b){stroke('#3013233b',5.9,1,1.15);stroke('#111521',5.05);stroke('#44404a',2.9,.24,-.22);stroke('#f3d6b6a8',.96,-.92,-.68)}
 else{stroke('#071829',7);stroke('#6de3ef',2.1)}
 g.restore();
}

const AW=2048,AH=2048;
// Lip, hand and recorder are on the master pose. Outer wind guides, sleeves and gathered hem have independent UV regions.
const panels=[
 ['body',0,0,1254,1254,0,0],
 ['knit',440,841,463,244,1,1260],
 ['sleft',348,488,214,293,1261,0],['sright',901,522,224,326,1480,0],
 ['w6',752,199,247,260,1712,0],['w5',749,182,301,243,1260,335],
 ['w4',774,145,362,219,1567,335],['w3',733,113,407,223,1260,586],
 ['w2',684,86,402,190,1260,818],['w1',628,23,446,206,1260,1015],
 ['w0',610,0,309,170,1711,595],['rim',362,45,292,412,1713,772],
 ['faceLock',602,33,391,322,502,1260]
];
function setupCar(){
 const s=TA.car,m=s.img,c=blank(m.width,m.height),g=c.getContext('2d');
 // The same offset inks as the 03A poster. No diagonal bar across the left front wing in this composition.
 g.drawImage(stain(m,'#C72E2A'),20,12);g.drawImage(stain(m,'#67E6F4'),-22,12);g.drawImage(m,0,0);s.img=c;
}
function separate(blue){
 const atlas=blank(2*AW,2*AH),stage=atlas.getContext('2d',{willReadFrequently:true}),layers={};
 for(const [key,x,y,w,h,a,b] of panels){
  const c=blank(w*2,h*2),g=c.getContext('2d',{willReadFrequently:true});
  g.scale(2,2);g.translate(-x,-y);layers[key]={x:x*2,y:y*2,w:w*2,h:h*2,a:a*2,b:b*2,c,g};
 }
 const {g:body,c:photo}=layers.body;
 body.drawImage(blue?TA.ritsuX.img:TA.ritsu.img,0,0,1254,1254);
 if(!blue)clearCord(body);
 if(!blue){
   const plate=blank(2508,2508),g=plate.getContext('2d');
   const print=stain(photo,'#e9e4da');
   g.drawImage(stain(photo,'#c72e2a'),17.4,4.4);
   g.drawImage(stain(photo,'#67e6f4'),-17.4,8.7);
   g.clearRect(0,0,2508,816);
   for(let i=0;i<8;i++)g.drawImage(print,2.58*cos(i*PI/4),2.58*sin(i*PI/4));
   body.save();body.globalCompositeOperation='destination-over';body.drawImage(plate,0,0,1254,1254);body.restore();
 }
 cutHair(layers,blue);
 // The cuffs open over the arms. Store a small occluded return under each edge so the motion is continuous.
 function cloth(key,edge,top,hide,fade){
   const {g,x,y,w,h}=layers[key],f=body.getImageData(x,y,w,h),out=g.createImageData(w,h),base=f.data.slice();
   const a=out.data,b=f.data;
   const mask=blank(w,h),m=mask.getContext('2d',{willReadFrequently:true});m.translate(-x,-y);m.scale(2,2);m.fill(new Path2D(edge));
   const cut=m.getImageData(0,0,w,h).data;
   const s=u=>u<0?0:u>1?1:u*u*(3-2*u);
   for(let i=0;i<w;i++){
    let bot=-1;
    for(let j=h-1;j>=0;j--){
     const k=(j*w+i)*4,cv=cut[k+3]/255;
     if(cv>.02&&bot<0)bot=j;
     if(!cv)continue;
     const alpha=s(((y+j)*.5-top)/48)*s((fade((x+i)*.5)+.05)*3)*Math.min(1,cv*1.48);
     if(alpha<=0)continue;
     a[k]=base[k];a[k+1]=base[k+1];a[k+2]=base[k+2];a[k+3]=base[k+3]*alpha;
     const q=(Math.min(h-1,bot+8+Math.round((bot-j)*.37))*w+i)*4;
     let extend=(bot-j)*.5<hide&&base[q+3]>220;
     const blend=extend?alpha*s(fade((x+i)*.5)*1.32)*s((hide-(bot-j)*.5)/6):0;
     if(extend){
      for(let z=0;z<4;z++)b[k+z]=b[k+z]*(1-blend)+base[q+z]*blend;
     }else if(alpha>.001){
      const inside=key==='knit'?i>200&&i<760:key==='sleft'?i>156:i<256;
      if(!inside&&(bot-j)*.5>hide-3){
       const ramp=alpha*s(((bot-j)*.5-hide+3)/6);
       b[k+3]=ramp>=.999?0:base[k+3]*(1-ramp)/(1-ramp*base[k+3]/255);
      }
     }
    }
   }
   body.putImageData(f,x,y);g.putImageData(out,0,0)
 }
 cloth('sleft','M349 492H551L525 755C501 707 412 697 395 743L387 755H349Z',527,13,x=>(537-x)/46);
 cloth('sright','M929 523H1123V799L1074 778Q1021 823 964 819L939 753Z',576,12,x=>(x-932)/52);
 cloth('knit','M442 846H882L848 1030L833 1062C714 1030 561 1027 507 1046Q490 1049 475 1067H442Z',889,12,x=>(845-x)/100);
 for(const {a,b,c} of Object.values(layers))stage.drawImage(c,a,b);
 return atlas
}
function cutHair(layers,blue){
 const body=layers.body;
 if(blue){
   for(const [id,path,color,width,opacity] of windLines){
    const g=layers['w'+id].g;
    g.strokeStyle=color;g.lineWidth=width;g.globalAlpha=opacity;
    g.lineCap=g.lineJoin='round';g.stroke(new Path2D(path));
   }
   return
 }
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 // Profile of the dense bob. Long overlapping flyaways are traced continuously to their actual tips.
 const bounds=[[0,808],[63,856],[108,893],[153,942],[189,975],[216,952],[242,984],[276,975],[326,962],[384,928],[433,883],[459,846]];
 const crop=body.g.getImageData(1460,0,820,920),d=crop.data;
 for(let j=0;j<920;j++){
  let k=1;while(k<bounds.length-1&&bounds[k][0]<j*.5)k++;
  const [y0,x0]=bounds[k-1],[y1,x1]=bounds[k],x=x0+(x1-x0)*(j*.5-y0)/(y1-y0);
  for(let i=0;i<820;i++)d[(j*820+i)*4+3]*=smooth((x-(730+i*.5)+27)/50)
 }
 body.g.putImageData(crop,1460,0);
 // A painted near lock has a separate projected surface above the main bob.
 const piece=layers.faceLock;const {g:f,x,y,w,h}=piece;
 f.save();f.clip(new Path2D('M636 65 C705 53 742 117 807 111 Q863 113 934 140 C818 143 743 129 710 111 Q673 84 636 79 Z M674 134Q793 220 893 179Q938 174 979 198Q835 176 777 211Q728 207 674 134Z M760 200Q837 231 952 261Q844 250 760 200Z'));f.drawImage(body.c,0,0,1254,1254);f.restore();
 const near=f.getImageData(0,0,w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)near.data[(j*w+i)*4+3]*=smooth(((x+i)*.5-656)/99)*smooth((945-(x+i)*.5)/58);
 f.putImageData(near,0,0);
 const curls=[
 [0,2.9,'M685 25Q735 -18 769 35C817 16 831 29 827 56'],
 [0,5.1,'M705 42C759 69 849 10 882 93'],
 [0,1.8,'M760 48Q866 12 883 105'],
 [1,3.1,'M729 99C812 132 874 49 944 93Q994 128 958 169'],
 [1,5.8,'M657 90C746 168 894 58 968 150Q1026 213 954 222'],
 [1,4.1,'M765 117C895 178 985 101 1052 126'],
 [1,2.7,'M753 112C860 179 1010 103 972 65'],
 [2,4.1,'M691 150C837 246 967 121 1018 199'],
 [2,6,'M742 194C822 230 902 136 996 198Q1017 205 1046 163'],
 [2,2.2,'M811 112Q960 94 995 165Q1025 232 1046 166'],
 [3,4,'M747 171C851 210 877 228 967 228C1063 228 1098 171 1050 150'],
 [3,2.9,'M845 191C929 235 1040 267 1082 181'],
 [3,4.4,'M803 197C926 165 1025 282 1068 204'],
 [4,11.3,'M803 195C943 250 1077 194 1056 303Q1053 325 1034 322'],
 [4,4.1,'M781 175C935 269 1072 192 1088 280'],
 [4,3.8,'M891 204Q1117 234 1054 314'],
 [4,3.6,'M890 245C955 323 1087 304 1024 232'],
 [4,1.9,'M835 210C1019 256 1079 238 1072 301'],
 [4,4.8,'M833 192C919 293 1027 214 1052 290'],
 [5,2.4,'M851 229Q999 248 992 317Q988 349 971 328'],
 [5,8.2,'M840 238C942 269 1001 286 967 349'],
 [6,1.7,'M872 250C948 280 966 358 892 389'],
 [5,6,'M797 217C895 233 1048 332 1001 379'],
 [5,4.5,'M779 211C906 267 977 357 997 349'],
 [5,3.2,'M795 214C872 265 950 354 924 265'],
 [5,3.6,'M889 226Q1047 294 963 363'],
 [6,3.1,'M841 239Q963 292 919 361Q878 432 858 402'],
 [6,3.6,'M842 259C926 298 990 418 913 400'],
 [6,4.3,'M902 285Q927 344 876 394Q850 420 899 428'],
 [6,2.2,'M862 312Q884 410 802 450'],
 ['rim',2.6,'M581 95Q407 118 433 185'],
 ['rim',2.1,'M512 156C467 201 363 208 402 270'],
 ['rim',1.7,'M527 202C489 269 379 301 427 351'],
 ['rim',2.6,'M537 218Q405 298 472 366']
 ];
 for(const [key,width,line] of curls){
  const rim=key==='rim',g=layers[rim?'rim':'w'+key].g,points=curvePoints(line,2),n=points.length-1;
  for(const [wide,offset,clr] of [[1.35,0,rim?'#fff7ec88':'#21182736'],[1,0,rim?'#e4ba9a99':'#282031d6'],[.67,-.08,rim?'#fffaf3':'#584157c3'],[.18,-.5,rim?'#fff4e8':'#a78a9488']]){
   g.fillStyle=clr;g.beginPath();
   for(const side of [1,-1])for(let i=0;i<=n;i++){
     const j=side===1?i:n-i,{x,y,u}=points[j],a=points[Math.max(0,j-1)],b=points[Math.min(n,j+1)];
     const vx=b.x-a.x,vy=b.y-a.y,dim=Math.pow(sin(PI*u),.68)*(.89+.13*cos(4*PI*u+width));
     const r=(side*wide+offset)*dim*width*.53/(Math.hypot(vx,vy)||1);
     g.lineTo(x-vy*r,y+vx*r)
   }
   g.closePath();g.fill()
  }
 }
}

// Orthographic 3D skinned surfaces. All vertices are evaluated in the same rest coordinates as the two painted passes.
function liveSurface(motion){
 const w=1254,h=1254,pad=48,ow=w+pad*2,oh=h+pad*2;
 // Compact the transparent space away before binding. Colour and line plates use identical topology.
 const colorMap=separate(false),lineMap=separate(true);
 const bindings=[],tex=[],tri=[],rest=[],slices=[];
 const occupancy=[colorMap,lineMap].map(c=>{const b=blank(AW,AH).getContext('2d',{willReadFrequently:true});b.drawImage(c,0,0,AW,AH);return b.getImageData(0,0,AW,AH).data});
 function has(x,y,r,t){
   for(let j=y;j<t;j++)for(let i=(j*AW+x)*4+3,e=(j*AW+r)*4+3;i<e;i+=4)if(occupancy[0][i]|occupancy[1][i])return true;
   return false;
 }
 for(const [name,x,y,mw,mh,tx,ty] of panels){
  const step=name==='body'?0:name==="wire"?7:9;
  const axis=(a,n,fn)=>{let t=[];for(let u=a;u<a+n;u+=fn(u))t.push(u);t.push(a+n);return t};
  const xx=axis(x,mw,x=>step||(x<370?10:x<1100?12:22)),yy=axis(y,mh,y=>step||(y<515?10:y<850?14:13));
  const cols=xx.length,index=[],start=tri.length;
  function id(i,j){
    let k=i+j*cols;
    if(index[k]===undefined){
      const X=xx[i],Y=yy[j];index[k]=bindings.length;
      bindings.push(motion.bind(X,Y,name));tex.push(X-x+tx,Y-y+ty);rest.push(X,Y)
    }
    return index[k];
  }
  for(let j=0;j<yy.length-1;j++)for(let i=0;i<cols-1;i++){
    if(!has(Math.max(0,xx[i]-x+tx-1),Math.max(0,yy[j]-y+ty-1),xx[i+1]-x+tx+1,yy[j+1]-y+ty+1))continue;
    const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);
    if((i+j)%2===0)tri.push(a,b,c,c,b,d);else tri.push(a,b,d,a,d,c)
  }
  slices.push({name,start,end:tri.length});
 }
 occupancy.length=0;
 const uv=new Float32Array(tex),indices=new Uint16Array(tri),xyz=new Float32Array(4*bindings.length);
 function sample(p){
  if(p===motion.phase)return;
  motion.update(p);
  for(let i=0;i<bindings.length;i++)motion.project(bindings[i],xyz,i*4);
 }
 function gpu(){
  const canvas=blank(ow*2,oh*2);
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl)return;
  const shader=(what,source)=>{
    const s=gl.createShader(what);gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;
  };
  const pr=gl.createProgram();
  gl.attachShader(pr,shader(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec4 position;
  layout(location=1) in vec2 texCoord;
  out vec2 vUV;
  out float fresnel;
  void main(){
   gl_Position=vec4((position.x+48.)/1350.*2.-1.,1.-(position.y+48.)/1350.*2.,-position.z/500.,1.);
   vUV=texCoord;fresnel=position.w;
  }`));
  gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec2 vUV;
  in float fresnel;
  uniform sampler2D artwork;
  uniform bool blueprint;
  out vec4 frag;
  void main(){
   
   vec2 a=floor(vUV*2.-.5)+.5,f=vUV*2.-a;
   vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),wm=w1+w2,mid=a+w2/wm;
   vec3 X=vec3(a.x-1.,mid.x,a.x+2.)/4096.,Y=vec3(a.y-1.,mid.y,a.y+2.)/4096.,wx=vec3(w0.x,wm.x,w3.x),wy=vec3(w0.y,wm.y,w3.y);
   vec4 color=vec4(0.);
   for(int j=0;j<3;j++)for(int i=0;i<3;i++)color+=texture(artwork,vec2(X[i],Y[j]))*wx[i]*wy[j];
   color.a=clamp(color.a,0.,1.);color.rgb=clamp(color.rgb,vec3(0.),vec3(color.a));
   if(!blueprint)color.rgb*=fresnel;
   frag=color;
  }`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  function attr(location,size,data,usage){
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,usage);
    gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,size,gl.FLOAT,false,0,0);return buf;
  }
  attr(1,2,uv,gl.STATIC_DRAW);attr(0,4,xyz,gl.DYNAMIC_DRAW);
  const ix=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  const tex2=(src)=>{
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    return t;
  };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const color=tex2(colorMap),blue=tex2(lineMap);
  gl.uniform1i(gl.getUniformLocation(pr,'artwork'),0);
  const blueprint=gl.getUniformLocation(pr,'blueprint');
  gl.activeTexture(gl.TEXTURE0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);
  let lost=false;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
  return (p,ink)=>{
   if(lost||gl.isContextLost())return null;
   gl.clear(gl.COLOR_BUFFER_BIT);
   gl.uniform1i(blueprint,ink?1:0);
   gl.bindTexture(gl.TEXTURE_2D,ink?blue:color);gl.bufferSubData(gl.ARRAY_BUFFER,0,xyz);
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   return canvas
  };
 }
 // CPU renderer follows the very same triangle mesh on devices without WebGL. Fixed-point bilinear sampling.
 function software(){
  const size=typeof devicePixelRatio==='number'?Math.min(1,Math.max(.62,V.width/2560)):1;
  const canvas=blank(Math.round(ow*size),Math.round(oh*size)),g=canvas.getContext('2d',{willReadFrequently:true});
  const dw=canvas.width,dh=canvas.height,sx=dw/ow,sy=dh/oh;
  const pic=g.createImageData(dw,dh),dest=new Uint32Array(pic.data.buffer);
  const readSource=image=>{
    const c=blank(AW+1,AH+1),brush=c.getContext('2d',{willReadFrequently:true});brush.drawImage(image,0,0);
    return new Uint32Array(brush.getImageData(0,0,AW+1,AH+1).data.buffer);
  };
  const normal=readSource(colorMap),negative=readSource(lineMap),stride=AW+1;
  function mix(a,b,k){
   const inv=256-k,m=16711935;
   return (((((a&m)*inv+(b&m)*k)>>>8)&m)|(((a>>>8&m)*inv+(b>>>8&m)*k)&0xff00ff00))>>>0;
  }
  function over(f,b){
   const top=f>>>24,back=b>>>24;
   if(top===255||!back)return f;if(!top)return b;
   const out=top+((back*(255-top)+127)/255|0);
   return (mix(b,f,Math.min(256,(top*256/out+.5)|0))&0xffffff)|(out<<24);
  }
  const mask=0xff000000;
  const xy=new Float32Array(uv.length);
  function raster(t,src){
    let ai=indices[t]*2,bi=indices[t+1]*2,ci=indices[t+2]*2;
    if(xy[bi+1]<xy[ai+1]){const k=ai;ai=bi;bi=k}
    if(xy[ci+1]<xy[ai+1]){const k=ai;ai=ci;ci=k}
    if(xy[ci+1]<xy[bi+1]){const k=bi;bi=ci;ci=k}
    const ax=xy[ai],ay=xy[ai+1],bx=xy[bi],by=xy[bi+1],cx=xy[ci],cy=xy[ci+1];
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay;
    let det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.000001)return;
    const u0=uv[ai]-.5,v0=uv[ai+1]-.5,du1=uv[bi]-uv[ai],du2=uv[ci]-uv[ai],dv1=uv[bi+1]-uv[ai+1],dv2=uv[ci+1]-uv[ai+1];
    const ux=(du1*dy2-du2*dy1)/det,uy=(du2*dx1-du1*dx2)/det,vx=(dv1*dy2-dv2*dy1)/det,vy=(dv2*dx1-dv1*dx2)/det;
    for(let y=Math.max(0,Math.ceil(ay));y<cy&&y<dh;y++){
     const r=ax+dx2*(y-ay)/dy2,l=y<by?ax+dx1*(y-ay)/dy1:bx+(cx-bx)*(y-by)/(cy-by);
     const left=Math.max(0,Math.ceil(Math.min(l,r))),right=Math.min(dw,Math.ceil(Math.max(l,r)));
     let u=u0+(left-ax)*ux+(y-ay)*uy,v=v0+(left-ax)*vx+(y-ay)*vy;
     for(let j=y*dw+left,end=y*dw+right;j<end;j++,u+=ux,v+=vx){
      const x0=u|0,y0=v|0,k=y0*stride+x0,fx=((u-x0)*256)|0,fy=((v-y0)*256)|0;
      const a=src[k],b=src[k+1],c=src[k+stride],d=src[k+stride+1];
      if(!((a|b|c|d)&mask))continue;
      if((a&b&c&d)>>>24===255)dest[j]=mix(mix(a,b,fx),mix(c,d,fx),fy);
      else{const fade=(a>>>24)?a:((b>>>24)?b:((c>>>24)?c:d));
       const bridge=n=>(n>>>24)?n:fade&0xffffff;
       dest[j]=over(mix(mix(bridge(a),bridge(b),fx),mix(bridge(c),bridge(d),fx),fy),dest[j])}
     }
    }
  }
  return (p,ink)=>{
    const src=ink?negative:normal;
    for(let i=0,k=0;i<xyz.length;i+=4,k+=2){xy[k]=(xyz[i]+pad)*sx-.5;xy[k+1]=(xyz[i+1]+pad)*sy-.5}
    dest.fill(0);
    for(let k=0;k<indices.length;k+=3)raster(k,src);
    g.putImageData(pic,0,0);return canvas;
  };
 }
 let engine=null,soft=false;
 engine=gpu();if(!engine)throw Error('A 4K WebGL2 device is required');
 if(!engine){engine=software();soft=true}
 const cache=[null,null],frames=[-1,-1],chan=[null,null];
 function render(p,ink){
    const n=ink?1:0;
    if(frames[n]===p&&cache[n])return cache[n];
    sample(p);
    let source=engine(p,ink);
    if(!source)throw Error('Surface lost');
    if(!cache[n]){
      cache[n]=blank(source.width,source.height);chan[n]=cache[n].getContext('2d');
    }
    const g=chan[n],plate=cache[n];
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(source,0,0,plate.width,plate.height);
    g.globalCompositeOperation='source-over';
    g.setTransform(plate.width/ow,0,0,plate.height/oh,plate.width*pad/ow,plate.height*pad/oh);

    traceWire(g,motion,ink);
    frames[n]=p;
    return plate;
 }
 return {render,pad,w,h,ow,oh,get renderer(){return soft?'raster':'webgl2'}};
}

let cast;
function arrangeActor(){
 const motion=makePerformance(),rig=liveSurface(motion);
 const {w,h,pad,ow,oh}=rig;
 let ghosts=[],tintTime=-1;
 function echo(src,p){
  if(tintTime===p)return;
  for(let j=0;j<2;j++){
   const c=ghosts[j]||(ghosts[j]=blank(Math.round(ow*.54),Math.round(oh*.54)));
   const g=c.getContext('2d');
   g.globalCompositeOperation='copy';g.drawImage(src,0,0,c.width,c.height);
   g.globalCompositeOperation='source-in';g.fillStyle=j?red:ice;g.fillRect(0,0,c.width,c.height);
  }
  tintTime=p
 }
 // Match every drawImage call, including the original five kinetic slice bands, with transparent overscan.
 const g=ctx;
 const proxy={
   save:()=>g.save(),restore:()=>g.restore(),beginPath:()=>g.beginPath(),rect:(...v)=>g.rect(...v),clip:()=>g.clip(),
   fillRect:(...z)=>g.fillRect(...z),
   set globalAlpha(a){g.globalAlpha=a},set fillStyle(c){g.fillStyle=c},
   drawImage(img,x,y,dx,dy){
     const l=pad*dx/w,t=pad*dy/h;
     g.drawImage(img,x-l,y-t,dx+l+l,dy+t+t)
   }
 };
 function paint(g,p,k,b,geo){
   const src=rig.render(p,b);
   if(!b&&Math.max(k.surge,k.splitIntensity)>.05)echo(src,p);
   const passes={invertCanvas:src,cyanGhost:ghosts[0],magentaGhost:ghosts[1]};
   drawCharacterWithKineticFX(proxy,src,passes,geo.charRect,p,k,b)
 }
 return {paint,rig,motion};
}

async function prepare(){
 await Promise.all(Object.keys(textures).map(async name=>{
  const [x,y,w,h,u]=textures[name];
  TA[name]={x,y,w,h,img:await bitmapFor(name,u)};
 }));
 TA.echoC={...TA.word,img:stain(TA.word.img,ice)};TA.echoR={...TA.word,img:stain(TA.word.img,red)};
 for(const k of ['spark','star','arc'])images[k]=TA[k].img;
 // Stationary paper, seeded as in Folio. Composite as a low alpha sheet.
 const film=blank(200,200),g=film.getContext('2d'),f=g.createImageData(200,200);let seed=12062026;
 for(let i=0;i<f.data.length;i+=4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;const v=213+(seed%43);
  f.data.set([v,v-2,v-6,255],i);
 }
 g.putImageData(f,0,0);pattern=ctx.createPattern(film,'repeat');
 setupCar();
 if(TA.ritsu)cast=arrangeActor();
}
const frac=x=>x-Math.floor(x);
function plate(g,layer,dx=0,dy=0){
 const s=TA[layer];g.drawImage(kit.plate(layer,s),s.x+dx,s.y+dy,s.w,s.h);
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
function environment(g,p,k,b,C,impact){
 const a=tau*p,X=b?'X':'';
 plate(g,'base'+X);kit.background(index,g,b);
 plate(g,'water'+X,20*sin(a),0);
 // Sliding tick tape under the dial, cropped along the title gutter.
 g.save();g.beginPath();g.moveTo(0,850);g.lineTo(401,850);g.lineTo(554,697);g.lineTo(554,667);g.lineTo(704,667);g.lineTo(704,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();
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
 plate(g,'flag'+X,0,10*sin(2*a)-11*impact);
 sign(g,619+10*sin(a),211+8*sin(2*a),14,a+PI/4,C.petrol);
 sign(g,692-7*sin(2*a),565+10*sin(a),11,PI/4-a,C.red);
 sign(g,1585-7*sin(a),67+6*sin(2*a),12,PI/4-2*a,C.petrol);
 // The red Suzuka gondola rotates with its pivot while remaining upright.
 g.save();g.translate(1263,476);g.scale(.98,.98);g.translate(-1159,-471);
 const cx=1159,cy=471,zoom=1+.029*impact;
 local(g,cx,cy,a,zoom,()=>{
  plate(g,'rotor'+X);
  local(g,cx,cy-427,-a,1,()=>plate(g,'cabin'+X));
 });
 local(g,cx,cy,0,1+.011*impact,()=>plate(g,'core'+X));
 local(g,cx,cy,-2*a,1+.019*impact,()=>plate(g,'speed'+X));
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
 const X=b?'X':'',hit=Math.max(k.surge,k.splitIntensity);
 plate(g,'header'+X);plate(g,'tag'+X);plate(g,'tx'+X);
 radio(g,p,k,C,impact);
 const dx=hit*4*sin(p*tau*8);
 if(hit>.001&&!b){
  g.save();g.globalAlpha=.56*hit;plate(g,'echoC',-hit*10,-hit*3);plate(g,'echoR',hit*8,hit*2);g.restore();
 }
 plate(g,'word'+X,dx,0);
 if(hit>.18&&!b){
  g.save();g.beginPath();g.rect(56,351,650,7);g.rect(55,409,674,4);g.clip();plate(g,'word',-11*hit,0);g.restore()
 }
}
function pit(g,p,k,b,C,impact){
 const a=p*tau,shove=8*(1-cos(a*2))+13*k.surge+8*k.slashIntensity+5*k.counterIntensity;
 const dx=-shove,dy=shove*.64;
 // Streaks run parallel to the livery. None crosses the type or radio.
 g.save();g.beginPath();g.rect(0,844,730,240);g.clip();
 for(let j=0;j<5;j++){
  const u=frac(p*(3+(j%2))+.2*j),x=380-270*u+38*j,y=1080-x+65+j*88,L=(46+32*j)*(1+impact);
  g.globalAlpha=(.45+.46*impact)*sin(PI*u)**2;
  edge(g,[C.ice,C.petrol,C.ink,C.red,C.ice][j],j%2?1.5:3,x,y,x+L,y-L)
 }
 g.restore();
 plate(g,b?'carX':'car',dx,dy);
}
function front(g,p,k,b,C,impact){
 const X=b?'X':'',s=1+(.032*sin(tau*p)+.028*impact);
 local(g,1920,1080,0,s,()=>{
   plate(g,'fin'+X);g.save();g.globalAlpha=.88;
   g.beginPath();g.moveTo(1398,1080);g.lineTo(1920,558);g.lineTo(1920,618);g.lineTo(1458,1080);g.closePath();g.clip();
   lane(g,1441,1068,10*p,49,800,b?C.ink:C.paper,0);g.restore();
 });
 plate(g,'foot'+X);tintRect(g,C.red,1699+(1-cos(tau*p))*78,1030,7,7);
}
function drawWorld(g,p,k,b,geo){
 const a=p*tau,impact=Math.max(k.surge,k.slashIntensity,k.splitIntensity,k.counterIntensity),C=b?night:day;
 const [pp,kk,rr,cc,dd]=kit.project.colors;Object.assign(day,{paper:pp,ink:kk,red:rr,ice:cc,petrol:dd,cyan:cc,pink:dd});
 g.save();
 environment(g,p,k,b,C,impact);
 if(kit.scene(index).prop)pit(g,p,k,b,C,impact);
 kit.actor(index,g,p,b,k,()=>cast.paint(g,p,k,b,geo));
 if(kit.scene(index).front)front(g,p,k,b,C,impact);
 identity(g,p,k,b,C,impact);
 kit.effects(index,g,p,b,k,{...geo,charRect:{y:11*sin(a),h:H}},images,C);
 g.restore();
}
function drawAt(seconds,wire=false){
 Object.assign(cfg.motion,kit.project.motion);
 const p=wrapPhase(seconds/15),a=tau*p,k=computeKineticState(p);
 const dx=5*(cos(a)-1),dy=11*sin(a);
 const r=TA.ritsu||{x:0,y:0,w:0,h:0},L=cfg.layout;
 const geo={charRect:{x:r.x+dx,y:r.y+dy,w:r.w,h:r.h},
  torch:{x:kit.scene(index).fxX+dx*.40,y:kit.scene(index).fxY+dy*.60},halo:{cx:L.hx*W+dx,cy:L.hy*H+dy,rx:L.radius*1080/1020}};
 const z=1+k.zoomKick*.9*kit.project.motion.camera;
 ctx.setTransform(V.width/W,0,0,V.height/H,0,0);ctx.save();
 ctx.translate(W/2+k.shakeX*.9*kit.project.motion.camera,H/2+k.shakeY*.9*kit.project.motion.camera);ctx.scale(z,z);ctx.translate(-W/2,-H/2);
 drawWorld(ctx,p,k,wire,geo);
 if(!wire)drawChoreographedOverlays(ctx,p,k,g=>drawWorld(g,p,k,true,geo),geo.torch);
 ctx.restore();
 ctx.save();ctx.globalAlpha=.042;ctx.globalCompositeOperation='multiply';ctx.fillStyle=pattern;ctx.fillRect(0,0,W,H);ctx.restore();
}



 return {prepare,drawAt,TA,cfg,get grain(){return pattern},get engine(){return cast?.rig.renderer || 'poster'}};
})();
const carSource=pack.insert;

// SHIRANAMI 37 | two kinetic inserts on a 30-second transport.
// The two rigs share palette and geometry, but never share simulation state.
const g=ctx,W=1920,H=1080;let P='#E9E4DA',K='#151C27',N='#0c192b',R='#C72E2A',D='#093f51',C='#67e6f4',A='#aff7fc';
const original=[P,K,R,C,D];let leftWave,rightWave;
const {sin,cos,PI,min,max,abs,sqrt,pow}=Math,T=2*PI;
const sat=t=>min(1,max(0,t)),lin=(a,b,x)=>sat((x-a)/(b-a)),s=(a,b,x)=>{let z=lin(a,b,x);return z*z*(3-2*z)};
const pass=(a,b,x)=>{let q=lin(a,b,x);return .15*q+.85*(.5-.5*cos(PI*q))},mix=(a,b,u)=>a+u*(b-a);
function inside(path,fn){g.save();g.clip(path);fn();g.restore()}
function pivot(x,y,theta,scale,fn){g.save();g.translate(x,y);g.rotate(theta);g.scale(scale,scale);fn();g.restore()}
function fill(color,x=0,y=0,w=W,h=H){g.fillStyle=color;g.fillRect(x,y,w,h)}
function stroke(color,w){g.lineWidth=w;g.strokeStyle=color;g.stroke()}
function rule(x,y,X,Y,c,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w)}
function arc(x,y,r,c,w=1,a=0,b=T){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,a,b);stroke(c,w)
}
function disk(x,y,r,c){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()
}
function slash(a,b){
 const q=new Path2D();q.moveTo(a+6,-6);q.lineTo(b+6,-6);q.lineTo(b-H-6,H+6);q.lineTo(a-H-6,H+6);q.closePath();return q;
}
function bar(a,w,c){g.fillStyle=c;g.fill(slash(a,a+w))}
function reg(x,y,r,c){
 rule(x-r,y,x+r,y,c,1.2);rule(x,y-r,x,y+r,c,1.2)
}
function marker(x,y,r,c){pivot(x,y,PI*.25,1,()=>{g.lineWidth=1.7;g.strokeStyle=c;g.strokeRect(-r,-r,2*r,2*r)})}
function type(str,x,y,size,col,tracking,align='left',font='Arial',weight=900){
 duoCaption(g,kit,str,x,y,size,col,tracking,align,font,weight);
}
function grain(){
 g.save();g.globalAlpha=.064;g.globalCompositeOperation='multiply';g.fillStyle=first.grain;g.fillRect(0,0,W,H);g.restore()
}
function speedTicks(cx,cy,r,n,angle,thick,mist,ink){
 pivot(cx,cy,angle,1,()=>{
   for(let i=0;i<n;i++){
     const major=i%10===0,l=major?thick*1.42:i%5===0?thick:thick*.42;
     fill(major?ink:mist,r-l,major?-1.65:-.7,l,major?3.3:1.4);g.rotate(T/n)
   }
 })
}
function pennant(x,y,dir,palette){
 pivot(x,y,-PI*.25,1,()=>{
   for(let d=0;d<palette.length;d++)fill(palette[d],0,d*14*dir,54,9)
 })
}
function crestAt(x,y,sz,colors){
 if(kit.logo(g,x,y,sz))return;
 pivot(x,y,0,sz/998,()=>{g.translate(-627,-636);crest.forEach((path,i)=>{g.fillStyle=colors[i];g.fill(path)})})
}
function number(x,y,sz,color,edge,thin){
 if(kit.project.text.number!=='37')return duoNumber(g,kit.project.text.number,x-34*sz,y,320*sz,179*sz,color,thin||0);
 g.save();g.translate(x,y);g.transform(sz,0,-.232*sz,sz,0,0);
 if(thin){
   g.strokeStyle=color;g.lineWidth=thin/sz;for(let i=0;i<2;i++)g.stroke(digits[i])
 }else{
   [color,color,edge,C,R].forEach((c,i)=>{g.fillStyle=c;g.fill(digits[i])});
   fill(R,1,46,63,3)
 }
 g.restore();
}
const fieldGrids=[];
function drafting(blue){
 const id=+blue;
 if(!fieldGrids[id]){
  const v=Object.assign(document.createElement('canvas'),{width:160,height:160}),k=v.getContext('2d');
  k.fillStyle=blue?'#8aefff1b':'#153c4a18';k.fillRect(0,0,1.5,160);k.fillRect(0,0,160,1.5);
  k.fillStyle=blue?'#8ceedb2b':'#23536a25';
  for(let j=0;j<8;j++)for(let i=0;i<8;i++)k.fillRect(i*20,j*20,2,2);
  fieldGrids[id]=g.createPattern(v,'repeat')
 }
 g.fillStyle=fieldGrids[id];g.fillRect(0,0,W,H);
}
function garnish(y,c,step,offset,w=1){
 g.beginPath();
 for(let x=offset%step-step;x<W+step;x+=step){
  g.moveTo(x,y);g.lineTo(x-((x-offset)/step%4===0?15:7),y+9)
 }
 stroke(c,w)
}
function velocityLines(u,bright){
 // Projected wheel wake. Every stroke has a fixed lane and an analytical origin.
 const slopes=[.59,.63,.62,.59,.7];
 for(let i=0;i<46;i++){
  const q=(i*.618033+u*(1.47+.085*(i%4)))%1,k=slopes[i%5],x=2190-2810*q;
  const y=-238+(i*197%1461)+(1300-x)*k,l=(i%3===0?353:143)*(1-q*.68);
  g.globalAlpha=(.13+.55*bright)*pow(sin(q*PI),2);
  rule(x,y,x+l,y-k*l,[C,P,R,'#2b9cad',A][i%5],i%7?1:4)
 }
 g.globalAlpha=1
}
function race(u){
 const t=(u-.5),snap=s(.145,.415,u),push=s(.60,.88,u),q=.29+1.74*t,hit=sin(PI*sat((u-.26)/.49));
 fill(N);drafting(true);
 const hubX=1443-110*t,hubY=545+29*t;
 // The moving car and the lower-right sector of the original instrument face.
 arc(hubX,hubY,517,'#135569',1.6);
 arc(hubX,hubY,527,'#1a7c88',8,.42-u*1.5,1.45-u*1.5);
 arc(hubX,hubY,501,'#0e364d',44);
 arc(hubX,hubY,405,'#2b6074',1.4);arc(hubX,hubY,450,'#18445a',1.6);
 speedTicks(hubX,hubY,518,180,-u*.64,22,'#307384',C);
 arc(hubX,hubY,492,R,9,2.17+u*.86,4.61+u*.86);
 velocityLines(u,.64);
 const corner=1473+105*t-56*(1-snap)-70*push;
 bar(-80,corner+80,R);bar(corner,18,P);bar(corner+24,4,C);bar(corner+49,1.6,R);
 inside(slash(-40,corner-1),()=>{
  g.save();g.globalAlpha=.33;drafting(false);g.restore();
  arc(418+58*t,501,545,'#e35245',1.5);
  arc(418+58*t,501,561,'#962d31',1.4,1.4,6.1);
  speedTicks(418+58*t,501,558,160,.69*u,13,'#f4a39666','#ffba9f99');
  for(let i=0;i<7;i++)bar(1158+i*25,9,i===6?K:'#971e23');
  const numX=193+80*t-41*(1-snap),numY=283-49*t,scale=2.09+.14*t;
  number(numX-56,numY+51,scale,'#ffb39b88',K,1.55);
  number(numX+9,numY-8,scale,K,K);
  number(numX,numY,scale,P,K);
  crestAt(128,103,81,[P,P,K]);
  g.save();g.transform(1,0,-.22,1,0,0);
  type('SHIRANAMI',215,105,42,P,2,'left','Arial Black, Arial');g.restore();
  type('G R A N D   P R I X',192,141,16,K,4);

  for(const y of [190,784,833])rule(73,y,y===190?802:648,y,'#ef9182',1.3);
  type('M I N A S E',96,233,20,P,5.3);
  for(let i=0;i<15;i++)fill(i<9?K:P,77+14*i,805,10,8);
  reg(43,43,12,P);reg(632,190,8,P);
 });
 // One continuous reference path across the two car scales. Brief hold in the middle.
 const slide=367*(1-snap)-716*push-405*t,scale=1.13+.15*t+.19*push;
 const x=1304+slide,y=542-slide*.585;
 const xl=1245-q*101;
 rule(xl,916,xl+93,823,C,1.4);rule(xl+93,823,xl+228,823,C,1.4);
 marker(xl+228,823,5.5,A);
 fill('#0c192bf5',781,941,1069,86);
 rule(798,941,1840,941,'#629fab',1.4);
 type('SG–26',805,1004,44,P,5.8,'left','Arial Black, Arial');
 type('S U Z U K A    /    J P N',1817,995,18,C,3.5,'right');
 duoRaceDetails(g,kit,'car',C);
 for(let i=0;i<23;i++){
   const z=(i*18.12+145*u)%418;
   fill(i<4?R:i%4===0?C:'#1d6278',1055+z,974,10,18)
 }
 pivot(x,y,-.027+.041*t,scale,()=>{
   if(kit.insert(g,-131,26,1200,680,u))return;
   const ox=-772,oy=-320;
   g.save();g.globalAlpha=.74;g.drawImage(redCar,ox+12+18*(1-hit),oy-4,1281,693);g.globalAlpha=.90;g.drawImage(blueCar,ox-8,oy+7,1281,693);g.restore();
   g.drawImage(withDecals(heroSG),ox,oy,1281,693)
 });
 pivot(1847,57,0,1,()=>{
  for(let i=0;i<4;i++)for(let j=0;j<12;j++)if((i+j)%2===0)fill(j<7?C:P,-j*15,i*15,15.3,15.3)
 });
 reg(1877,1034,12,P);grain()
}

function radioWave(u,drift){
 const x=960,y=540;
 // TEAM RADIO reads as a waveform even at a single paused frame.
 for(let i=-80;i<=80;i++){
   const d=i*12,side=Math.sign(i),l=abs(d),v=i*.19+u*11;
   const peak=(z,w)=>Math.exp(-(((l-z)/w)**2));
   const amp=(43+145*peak(552+drift*side,78)+57*peak(420,54)+85*peak(743-130*u,126)+78*peak(838,38))*sat((1032-l)/163);
   const h=4+amp*(.39+.61*pow(.5+.5*cos(v+.33*side),2))*(.72+.28*sin(i*1.925+u*22));
   const main=side<0?leftWave:rightWave,offset=8*sin(v*.29);
   const center=y+offset;
   fill(main,x+d-2.4,center-h,4.8,h*2);
   if(i%3===0){
    fill(side<0?rightWave:leftWave,x+d-2.4,center-h-12,4.8,4);
    fill(side<0?rightWave:leftWave,x+d-2.4,center+h+7,4.8,4)
   }
 }
 for(let n=0;n<3;n++){
  g.beginPath();
  for(let j=0;j<=W;j+=4){
   const v=(j-x)*.014,T0=u*14-n*.45,o=sin(v+T0)+.43*sin(2.28*v-T0*.73);
   const r=sin(v*.19+u*3)*.29+.67,Y=y+o*(82-13*n)*r;
   if(!j)g.moveTo(j,Y);else g.lineTo(j,Y)
  }
  stroke([C,P,K][n],[5,2.4,1.3][n])
 }
}
function badge(u){
 const f=u-.47,jump=1-s(.055,.446,u),lift=s(.57,.86,u);
 const cx=960+53*jump,cy=540-105*jump;
 const r=1+.26*jump-.12*lift-.045*f;
 fill(P);drafting(false);
 // Alignment punches, right and left counterweights from the original scan rail.
 for(const [i,j] of [[64,63],[1856,63],[64,1017],[1856,1017]])reg(i,j,15,K);
 for(const y of [128,953]){
  rule(82,y,1838,y,'#46676b',1.4);
  for(let i=0;i<37;i++)fill(i<10?R:D,96+i*48,y-3,1.65,6)
 }
 for(let j=0;j<2;j++){
  pivot(j?1920:0,j?1080:0,j?PI:0,1,()=>{
   fill(K,0,0,27,1080);fill(R,27,0,7,311);fill(D,27,772,7,308);
   fill(R,105,75,80,17);fill(D,193,75,25,17);
   if(!j)type('TEAM RADIO',235,93,24,D,5.5);
   if(!j)type('SHIRANAMI   /   37',111,1006,21,K,4.3);
   for(let m=0;m<11;m++)fill(m%4===0?R:D,93+m*12,961,7,12)
  })
 }
 type('RITSU   /   MINASE',1809,88,21,K,4.3,'right');
 type('SUZUKA  •  JPN',1685,1006,24,D,5.5,'right');
 duoRaceDetails(g,kit,'radio',D);
 for(let i=0;i<4;i++){
   const radius=(i*128+528*u+30)%543+346;
   arc(cx,cy,radius,'#55787b66',1.3,radius*.004+f*.52,radius*.004+f*.52+3.9);
   arc(cx,cy,radius+6,'#c72e2a88',1,.15*i-f,.15*i-f+.67)
 }
 radioWave(u,37*sin(u*11));
 pivot(cx,cy,0,r,()=>{
   disk(0,0,399,P);
   arc(0,0,397,D,2.5);arc(0,0,408,R,2,-.25+f*4,1.67+f*4);
   arc(0,0,409,K,4,2.46+f*4,4.52+f*4);
   pivot(0,0,f*1.17,1,()=>{
    const d=first.TA.rotor,sz=0.877;
    g.drawImage(d.img,(d.x-1159)*sz,(d.y-471)*sz,d.w*sz,d.h*sz)
   });
   speedTicks(0,0,354,120,-u*.85,20,'#073e51aa',D);
   arc(0,0,306,K,51);arc(0,0,306,R,46,f*2.6-.71,f*2.6+.86);
   arc(0,0,306,C,11,f*2.6+.9,f*2.6+1.57);
   arc(0,0,306,R,46,PI+f*2.6-.71,PI+f*2.6+.86);
   for(const n of [-1,1])pivot(0,0,f*2.6,1,()=>marker(305*n,0,15,P));
   for(let i=0;i<30;i++){
    pivot(0,0,i*T/30+f*2.6,1,()=>{
      if(Math.abs(sin(i*T/30))>.8)fill(P,289,-1.5,32,3)
    })
   }
   disk(0,0,279,P);arc(0,0,265,D,1.7);
   // The three print colours converge onto the recording marker.
   crestAt(0,0,319+28*jump-13*lift,[D,D,R]);
   for(let i=0;i<2;i++)pivot(0,0,-PI*.25+PI*i,1,()=>{
    fill(C,337,-2,130,4);fill(K,461,-2,44,4);marker(466,0,9,R)
   });
   for(let j of [-1,1]){
     fill(K,j*219-6,-7,13,14);fill(R,j*196-4,-4,8,8)
   }
 });
 grain()
}
function bolts(u,x,y,hue,alpha){
 if(alpha<=.001)return;
 g.save();g.globalAlpha=alpha;
 for(let i=0;i<14;i++){
  const r=16+u*(67+13*(i%4)),k=i*T/14+.12,L=r+11+(i%3)*21;
  rule(x+cos(k)*r,y+sin(k)*r,x+cos(k)*L,y+sin(k)*L,i%3?hue:P,i%4?1.9:4);
 }
 for(let j=0;j<2;j++)pivot(x,y,PI*.25-.22+.54*u+j*.42,1,()=>{
  const r=22+(j?70:102)*u;g.lineWidth=j?2:4;g.strokeStyle=j?R:hue;g.strokeRect(-r,-r,2*r,2*r)
 });
 g.restore()
}
function registerCut(at,direction,u){
 // Cyan leading blade, dark hairline, timing punches and 45-degree print echoes.
 const d=direction;
 bar(at-4,8,P);bar(at+(d<0?-42:5),37,C);
 bar(at+(d<0?8:-30),22,R);bar(at+(d<0?-57:51),6,K);
 bar(at+(d<0?-73:71),2,A);
 for(let i=0;i<39;i++){
  const y=(i*33+(-d*u*802)%33+33)%1287-90,x=at-y+d*25;
  const len=i%5===0?22:10;rule(x-len*.5,y-len*.5,x+len*.5,y+len*.5,D,i%5===0?3:1.6)
 }
}
function clipBlue(path,scene,t){inside(path,()=>scene.drawAt(t,true))}
function passCar(u,t){
 // The leading and trailing shutters never share unmasked character artwork.
 const entering=u<.50,seq=entering?first:last;
 const pos=entering?mix(-484,3120,pass(.07,.434,u)):mix(-135,3464,pass(.56,.955,u));
 if(entering&&pos<3020||!entering&&pos>-20){
  seq.drawAt(t);
  const a=entering?pos:pos-402;
  if(a+402>=0&&a<=3000)clipBlue(slash(a,a+402),seq,t)
 }
 if(entering?pos>=3010:pos<=-10)race(u);
 else if(entering?pos>0:pos<3000)inside(entering?slash(-10,pos):slash(pos,3010),()=>race(u));
 if(pos>-476&&pos<3470){
  registerCut(pos,entering?1:-1,u);
  const b=pos+402*(entering?1:-1);
  bar(b-3,6,C);bar(b+18,7,R);
  for(let i=0;i<6;i++){
    const y=104+i*160+40*sin(u*12+i),d=entering?1:-1;
    g.save();g.beginPath();g.rect(0,y,W,3+i%3*4);g.clip();
    bar(b-(d<0?96:2),98,i%2?C:K);g.restore()
  }
 }
 if(u<.36)bolts(s(.015,.32,u),852,356,C,s(.01,.13,u)*s(.36,.17,u));
 if(u>.73)bolts(s(.73,.99,u),1015,441,C,s(.73,.84,u)*s(1,.84,u))
}
function returnRadio(u,t){
 if(u<.5){
   const e=pass(.065,.468,u),r=1450*e,env=s(.0,.105,u);
   const x=1015-55*s(.17,.47,u),y=438+102*s(.17,.47,u);
   if(e<.88){
    last.drawAt(t);
    const m=new Path2D();m.arc(x,y,r+185*env,0,T);
    if(env>.01)clipBlue(m,last,t);
   }
   if(r>=1215)badge(u);
   else if(r>0){
     const disc=new Path2D();disc.arc(x,y,r,0,T);inside(disc,()=>badge(u))
   }
   if(env>.002&&r<1290){
    arc(x,y,r+5,C,10*env);arc(x,y,r+27,R,22*env);
    arc(x,y,r+45,P,3*env);
    arc(x,y,r+185*env,C,6*env);arc(x,y,r+196*env,R,2*env);
    if(r>54)speedTicks(x,y,r+79,120,u*.88,20,C,P)
   }
   if(u<.25)bolts(s(0,.25,u),x,y,C,s(0,.075,u)*s(.25,.095,u))
 }else{
   const reach=pass(.545,.966,u),h=2110*reach;
   if(h<1508)badge(u);
   if(h>0){
     if(h>1900)first.drawAt(t);
     else{
      const slit=slash(1500-h,1500+h);
      inside(slit,()=>first.drawAt(t));
      const size=min(h,340);
      let twin=slash(1500-h,1500-h+size);twin.addPath(slash(1500+h-size,1500+h));clipBlue(twin,first,t);
     }
     g.save();g.globalAlpha=s(0,58,h);
     registerCut(1500-h,1,u);registerCut(1500+h,-1,u);
     for(let sign of [-1,1])bar(1500+sign*(h-min(h,340))-3,6,C);
     g.restore()
   }
 }
}
let redCar,blueCar,heroSG,withDecals;
async function prepare(){
 [heroSG,withDecals]=await Promise.all([bitmapFor('SG26',carSource),duoPrepareDecals(kit,carSource),first.prepare(),last.prepare()]);
 const tint=c=>{
  const img=last.TA.carX.img,v=Object.assign(document.createElement('canvas'),{width:img.width,height:img.height}),p=v.getContext('2d');
  p.drawImage(img,0,0);p.globalCompositeOperation='source-in';p.fillStyle=c;p.fillRect(0,0,v.width,v.height);return v
 };
 redCar=tint(R);blueCar=tint('#31abbb');pool.clear()
}
// The last reverse scan completes before the new shutter crosses the portrait.
// Smoothly move from the shutter speed to a quieter drift and back.
// An integrated smoothstep keeps both velocity and acceleration continuous.
const startCut=13.18,cutLength=1.80;
function rampIntegral(x){
 const w=.103;
 if(x<=-w)return 0;
 if(x>=w)return x;
 const k=(x+w)/(2*w);
 return w*k*k*k*(2-k)
}
function cutTime(elapsed,outbound){
 if(elapsed<=0)return 0;
 if(elapsed>=cutLength)return 1;
 // The radio aperture fills the canvas earlier than the diagonal race shutter.
 const inPoint=outbound ? .425 : .398, outPoint=outbound ? .575 : .536;
 const travel=1.29, a=inPoint*travel, b=cutLength-(1-outPoint)*travel;
 const drift=(outPoint-inPoint)/(b-a);
 return elapsed/travel+(drift-1/travel)*(rampIntegral(elapsed-a)-rampIntegral(elapsed-b))
}
function drawAt(seconds,wire=false){
 
 const palette=kit.project.colors;[P,K,R,C,D]=kit.changed ? palette : original;[leftWave,rightWave]=kit.project.wave?[R,D]:[D,R];
 if(wire){(seconds<15?first:last).drawAt(seconds%15,true);return}
 const clock=(seconds%30+30)%30,t=clock%15,scene=clock<15?first:last;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,V.width,V.height);
 const len=kit.project.cut[clock<15?0:1];
 const u=cutTime(len===1.8?t-startCut:(t-14.98+len)*1.8/len,clock<15);
 if(u<=0){scene.drawAt(t);return}
 if(u>=1){(clock<15?last:first).drawAt(t);return}
 g.save();g.setTransform(V.width/W,0,0,V.height/H,0,0);
 if(clock<15)passCar(u,t);else returnRadio(u,t);
 g.restore()
}



return {prepare,drawAt,first,last};
}
