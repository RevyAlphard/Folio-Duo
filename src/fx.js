function drawStudioFX(ctx, p, g, kin, inverted, cfg, images, C) {
  const tau = 2 * Math.PI, sin = Math.sin, cos = Math.cos;
  const frac = x => x - Math.floor(x);
  const smooth = t => t * t * (3 - 2 * t);
  const seed = n => frac(sin(n * 127.1 + 311.7) * 43758.5453);
  p = frac(p);
  const a = tau * p, surge = kin.surge || 0;
  const { arc, spark, star } = cfg.fx;
  const { torch: T, charRect: R, halo: H } = g;
  const unit = Math.max(.45, Math.min(1.6, R.h / 1020));
  const pulse = .45 + .35 * (.5 + .5 * sin(a * 6)) ** 2 + 1.15 * surge;
  const on = slot => slot && slot.enabled && slot.count > 0;

  // 每张素材只为当前色板缓存有限个剪影，换图后缓存可自动释放。
  function colorize(src, color) {
    const cache = drawStudioFX.cache || (drawStudioFX.cache = new WeakMap());
    let variants = cache.get(src);
    if (!variants) cache.set(src, variants = new Map());
    if (variants.has(color)) return variants.get(color);
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    const factor = Math.min(1, 1024 / Math.max(w, h));
    const sheet = document.createElement('canvas');
    sheet.width = Math.max(1, Math.round(w * factor));
    sheet.height = Math.max(1, Math.round(h * factor));
    const b = sheet.getContext('2d');
    b.drawImage(src, 0, 0, sheet.width, sheet.height);
    b.globalCompositeOperation = 'source-in';
    b.fillStyle = color;
    b.fillRect(0, 0, sheet.width, sheet.height);
    if (variants.size >= 6) variants.delete(variants.keys().next().value);
    variants.set(color, sheet);
    return sheet;
  }
  function stamp(src, tint, color, x, y, span, angle, opacity) {
    if (opacity <= 0 || span <= 0) return;
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    if (!w || !h) return;
    const k = span / Math.max(w, h);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha *= Math.min(1, opacity);
    // 在固定的透明画布上采样，避免首次放大 ImageBitmap 后浏览器改变缩放策略。
    const sheets=drawStudioFX.sprites||(drawStudioFX.sprites=new WeakMap());
    if(!sheets.has(src)){
      if(src instanceof HTMLCanvasElement)sheets.set(src,src);
      else{
        const c=makeCanvas(w,h);c.getContext('2d').drawImage(src,0,0);sheets.set(src,c)
      }
    }
    ctx.drawImage(tint ? colorize(src, color) : sheets.get(src), -w*k/2, -h*k/2, w*k, h*k);
    ctx.restore();
  }
  function glint(radius, neck, fill, rim, lw) {
    ctx.beginPath();
    for (let j = 0; j < 8; j++) {
      const r = j % 2 ? neck : radius, t = j * tau / 8;
      ctx.lineTo(r * cos(t), r * sin(t));
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (rim) {
      ctx.strokeStyle = rim;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }
  ctx.save();
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'butt';
  ctx.setLineDash([]);

  // 火花从中心向外飞。精灵原图的尖端朝右，按速度方向旋转。
  if (on(spark)) {
    ctx.save();
    ctx.translate(T.x, T.y);
    ctx.scale(unit, unit);
    for (let i = 0; i < spark.count; i++) {
      const t = frac(6*p + (i+.3) / spark.count + .045 * seed(i));
      const dir = -Math.PI * 1.15 + 1.45 * Math.PI * (i+.5) / spark.count;
      const d = 22 + (116 + 35*seed(i+80) + surge*65) * (1 - (1-t)**5);
      const length = spark.size * (1 - t) * (images.spark ? 56 : 28);
      const col = i%3 ? C.cyan : C.pink;
      const fade = smooth(Math.min(1, 18*t, 4*(1-t)));
      ctx.save();
      ctx.rotate(dir);
      ctx.globalAlpha *= fade;
      if (images.spark) {
        stamp(images.spark, spark.tint, col, d+length/2, 0, length, 0, 1);
      } else {
        ctx.fillStyle = col;
        ctx.fillRect(d, -1.2*spark.size, length, 2.4*spark.size);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  if (on(arc)) {
    ctx.save();
    ctx.translate(T.x, T.y);
    ctx.scale(unit*arc.size, unit*arc.size);
    if (images.arc) {
      // 一枚完整主图，其余副本向外扩散。数量为 1 时只画原图。
      const span = 125 + 44*pulse, twist = .13*sin(2*a);
      const n = arc.count - 1;
      for (let i = 0; i < n; i++) {
        const t = frac(5*p + i/n);
        const opacity = Math.min(.36, 1.15/n) * sin(Math.PI*t)**2 * (1-.6*t);
        stamp(images.arc, arc.tint, i%2 ? C.cyan : C.pink, 0, 0,
          span*(1+1.15*t), twist + (i%2 ? 1 : -1)*t*.42, opacity);
      }
      stamp(images.arc, arc.tint, C.cyan, 0, 0, span, twist, 1);
    } else {
      const br = 64 - 14*surge + 4*sin(2*a);
      ctx.save();
      ctx.rotate(Math.PI/4 + .15*sin(a));
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(br-12, -10); ctx.lineTo(br, -10);
        ctx.lineTo(br, 10); ctx.lineTo(br-12, 10);
        ctx.stroke();
        ctx.rotate(Math.PI/2);
      }
      ctx.restore();
      ctx.save();
      ctx.rotate(2*a);
      ctx.strokeStyle = C.cyan;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([14,8,4,8]);
      ctx.beginPath(); ctx.arc(0, 0, 44+6*pulse, 0, tau); ctx.stroke();
      ctx.restore();
      for (let k=0; k<2; k++) {
        const t = frac(4*p + k*.5);
        const side = 18 + (1 - 2**(-10*t))*(105+55*surge);
        ctx.save();
        ctx.globalAlpha *= smooth(Math.min(1,t*20))*(1-t)*(.65+.3*surge);
        ctx.rotate(Math.PI/4 + .35*k);
        ctx.strokeStyle = k ? C.pink : C.cyan;
        ctx.lineWidth = .8 + 2.4*(1-t);
        ctx.strokeRect(-side/2,-side/2,side,side);
        ctx.restore();
      }
      // 最后一步插值回第零步，避免循环交界时电弧突变。
      const s = Math.floor(p*320), u = smooth(frac(p*320));
      const noise = j => (1-u)*seed(s*13+j) + u*seed(((s+1)%320)*13+j);
      for (let i=0; i<arc.count; i++) {
        const t = arc.count === 1 ? .5 : i/(arc.count-1);
        const dir = Math.PI * (-.95+1.15*t);
        const len = (52 + noise(i*71)*68)*(.85+.75*surge);
        ctx.save();
        ctx.rotate(dir);
        ctx.beginPath(); ctx.moveTo(0,0);
        for (let j=1; j<=5; j++) {
          ctx.lineTo(len*j/5, (noise(i*71+j*17)-.5)*28*sin(j*Math.PI/5));
        }
        ctx.strokeStyle = i%2 ? C.pink : C.cyan;
        ctx.lineWidth = 2.6 + 1.4*surge; ctx.stroke();
        ctx.strokeStyle = C.bright;
        ctx.lineWidth = 1.1; ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.rotate(.2*sin(2*a));
      glint(30 + pulse*16, 7+pulse*3, C.cyan, C.ink, 1.8);
      ctx.restore();
      ctx.rotate(Math.PI/4);
      glint(17+pulse*8, 4, C.bright);
    }
    ctx.restore();
  }

  if (on(star)) {
    // 前两枚跟随发光点，另两枚在光环外侧。增加数量时向两者外围分布。
    const side = H.cx + H.rx + unit*28 < 1920 ? 1 : -1;
    const edge = H.cx + side * Math.max(H.rx*.95, .17*R.h);
    const anchors = [
      [T.x-88*unit,T.y-62*unit,34,0], [T.x-118*unit,T.y+72*unit,24,1.8],
      [edge,R.y+.114*R.h,32,3.1], [edge+side*38*unit,R.y+.288*R.h,18,4.4]
    ];
    for (let i=0; i<star.count; i++) {
      const yaw = (i-4)*2.39996323 - .7;
      const dist = (175 + 54*seed(i+70))*unit;
      const [x,y,r,b] = anchors[i] || (i%2
        ? [edge + side*(42+52*seed(i))*unit, R.y + (.08+.55*seed(i+34))*R.h, 12+11*seed(i+4), yaw]
        : [T.x + cos(yaw)*dist, T.y + sin(yaw)*dist, 14+9*seed(i+3), yaw]);
      const tilt = .16*sin(a+b);
      const size = unit*star.size*(1+.22*surge);
      const col = i%2 ? C.pink : C.cyan;
      ctx.save();
      ctx.translate(x+6*unit*cos(a+b), y+12*unit*sin(2*a+b));
      ctx.scale(size, size);
      if (images.star) {
        stamp(images.star, star.tint, col, 0, 0, 2*r, tilt, 1);
      } else {
        ctx.save();
        ctx.translate(5,5);
        ctx.rotate(tilt);
        glint(r, .3*r, C.ink);
        ctx.restore();
        ctx.rotate(tilt);
        glint(r, .3*r, col, C.bright, 2);
        glint(.45*r, .14*r, C.bright);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}
