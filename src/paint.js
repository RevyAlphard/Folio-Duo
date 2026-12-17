// Remap original plates, always from the unmodified source. Keep this function
// self-contained so the standalone wallpaper can carry the same colour pass.
function duoRecolor(source, design, key, palette) {
  const maki = design === 'm';
  const reference = maki
    ? [0xf1ebde, 0x0b1c2b, 0xfa5248, 0x9af5e8, 0x125266]
    : [0xe9e4da, 0x161b24, 0xc72e2a, 0x67e6f4, 0x074556];
  const selected = reference.map((base, i) => {
    const hex = String(palette?.[i] || '').replace(/^#/, '');
    return /^[a-f0-9]{6}$/i.test(hex) ? parseInt(hex, 16) : base;
  });
  if (selected.every((c, i) => c === reference[i])) {
    if (duoRecolor.cache) duoRecolor.cache = null;
    return source;
  }

  const signature = design + selected.join(',');
  const wire = /X$/.test(key) || /blueprint/i.test(key);
  const mode = wire ? 'wire' : !maki && key !== 'car' ? 'print' : 'tone';
  // The two scenes share a small ink table. DuoKit owns the canvas cache.
  let pass = duoRecolor.cache;
  if (pass?.signature !== signature) pass = duoRecolor.cache = { signature };
  if (!pass[mode]) {
    const rgb = c => [c >>> 16, (c >>> 8) & 255, c & 255];
    const change = reference.map((c, i) => {
      const original = rgb(c);
      return rgb(selected[i]).map((v, j) => v - original[j]);
    });
    const anchors = [];
    function anchor(c, role, amount = 1) {
      const [r, g, b] = rgb(c);
      let [dr, dg, db] = role < 0 ? [0, 0, 0] : change[role];
      if (amount < 1 && (dr || dg || db)) {
        // Keep the blueprint's luminous lines above its navy background.
        const shift = .24 * dr + .67 * dg + .09 * db;
        const y = Math.min(248, Math.max(7, .24*r + .67*g + .09*b + amount*shift));
        const a = r + dr - shift*(1-amount) - y;
        const m = g + dg - shift*(1-amount) - y;
        const z = b + db - shift*(1-amount) - y;
        const k = Math.min(1, (255-y)/Math.max(1,a,m,z), y/Math.max(1,-a,-m,-z));
        dr = y + k*a - r;
        dg = y + k*m - g;
        db = y + k*z - b;
      }
      anchors.push([r,g,b,dr,dg,db]);
    }
    if (wire) {
      for (const [i, colors] of [
        [0, [0xf0f6f5, 0xeafeff]], [1, [0x0c172a, 0x0b2238, 0x101c34]],
        [2, [0x94253b, 0xff5150]], [3, [0x49d5eb, 0xa0f7ff, 0x97eee1, 0x36b7c6]],
        [4, [0x164356, 0x0d3243, 0x16526a]]
      ]) for (const c of colors) anchor(c, i, i === 2 ? .5 : .2);
    } else {
      reference.forEach((c, i) => anchor(c, i));
      if (maki) {
        // Additional inks measured on the logo, name block and notebook.
        [0xe9e4da,0x151f2a,0xc72e2a,0x97eee1,0x074556].forEach((c,i) => anchor(c,i));
        anchor(0x62cdbd, 3, .72);
      }
      if (mode === 'tone') {
        anchor(0x050709, -1);
        anchor(0xffffff, -1);
        anchor(0x0c2b38, 4, .38);
        anchor(0x101c34, 1, .55);
        anchor(0x3896a4, 3, .55);
      }
    }
    const byte = x => Math.min(255, Math.max(0, Math.round(x)));
    function remap(r,g,b) {
      let sum=0, dr=0, dg=0, db=0;
      // Smoothly interpolate ink changes, preserving the original shading
      // and grain. Matching a reference colour gives its exact chosen RGB.
      for (let i=0; i<anchors.length; i++) {
        const a = anchors[i], u = r-a[0], v = g-a[1], w = b-a[2];
        const d = u*u + v*v + w*w;
        if (d === 0) { sum=1; dr=a[3]; dg=a[4]; db=a[5]; break; }
        const weight = 1/(d*d);
        dr += a[3]*weight;
        dg += a[4]*weight;
        db += a[5]*weight;
        sum += weight;
      }
      return (byte(r+dr/sum)<<16) | (byte(g+dg/sum)<<8) | byte(b+db/sum);
    }
    pass[mode] = {
      seen: new Uint32Array(131072), inks: new Uint32Array(131072),
      remap
    };
  }
  const {seen, inks, remap} = pass[mode];
  const out = document.createElement('canvas');
  out.width = source.naturalWidth || source.width;
  out.height = source.naturalHeight || source.height;
  const ctx = out.getContext('2d', {willReadFrequently:true});
  ctx.drawImage(source, 0, 0);
  const sheet = ctx.getImageData(0, 0, out.width, out.height), data = sheet.data;
  for (let i=0; i<data.length; i+=4) {
    if (!data[i+3]) continue;
    const rgb = (data[i]<<16) | (data[i+1]<<8) | data[i+2];
    const slot = Math.imul(rgb, 0x9e3779b1) >>> 15;
    if (seen[slot] !== rgb+1) {
      seen[slot] = rgb+1;
      inks[slot] = remap(data[i], data[i+1], data[i+2]);
    }
    const mapped = inks[slot];
    data[i] = mapped>>>16;
    data[i+1] = (mapped>>>8)&255;
    data[i+2] = mapped&255;
  }
  ctx.putImageData(sheet, 0, 0);
  return out;
}
