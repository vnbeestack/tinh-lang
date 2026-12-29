/* ========== RỪNG THU ========== */
CANH.push({ id: 'rung-thu', ten: 'Rừng thu', goi: 'Chạm vào tán cây, lá sẽ rụng', nhan: 'Rừng bạch dương mùa thu ngập nắng vàng',
init() {
  const R = rng(21);
  // lá: hình trứng, hình bạch quả, hình phong
  const mau = ['#f2c230', '#e9a51f', '#f6d765', '#d9801f', '#c95f1c', '#b8892a'];
  this.la = [];
  for (const m of mau) for (let k = 0; k < 3; k++) {
    const [c, g] = tam(64, 64); g.translate(32, 32); g.fillStyle = m; g.beginPath();
    if (k === 0) { g.moveTo(0, -26); g.bezierCurveTo(20, -14, 18, 14, 0, 22); g.bezierCurveTo(-18, 14, -20, -14, 0, -26); }
    else if (k === 1) { g.moveTo(0, 18); g.quadraticCurveTo(-10, 2, -27, -4); g.quadraticCurveTo(-22, -24, -3, -20);
      g.lineTo(0, -10); g.lineTo(3, -20); g.quadraticCurveTo(22, -24, 27, -4); g.quadraticCurveTo(10, 2, 0, 18); }
    else { const p = [[0,-28],[6,-15],[15,-19],[13,-8],[27,-6],[19,3],[21,10],[8,11],[2,18]];
      g.moveTo(...p[0]); p.slice(1).forEach(q => g.lineTo(...q)); p.slice(1).reverse().forEach(q => g.lineTo(-q[0], q[1])); }
    g.closePath(); g.fill();
    const f = g.createLinearGradient(-20, -20, 20, 20); f.addColorStop(0, 'rgba(255,248,200,.38)'); f.addColorStop(1, 'rgba(110,40,0,.25)');
    g.fillStyle = f; g.fill(); g.strokeStyle = 'rgba(120,60,10,.5)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(0, k === 1 ? 6 : -18); g.lineTo(0, 30); g.stroke(); this.la.push(c);
  }
  const HZ = H * .64, lx = W * .53, ly = H * .43;
  const [bg, g] = tam(W, H, dpr);
  g.fillStyle = doc(g, 0, H, [[0, '#e9b750'], [.35, '#f6dc98'], [.64, '#fbe9bd'], [1, '#e0a24a']]); g.fillRect(0, 0, W, H);
  tron(g, lx, ly, S * .75, [[0, 'rgba(255,252,232,1)'], [.3, 'rgba(255,246,210,.75)'], [1, 'rgba(255,240,190,0)']]);
  const dom = (n, y0, y1, r0, r1, cols, a, spread) => { for (let i = 0; i < n; i++) {
      const x = R() * W, u = Math.pow(R(), spread), e = Math.abs(x - lx) / W;
      g.globalAlpha = a * (.4 + R() * .6); g.fillStyle = pick(cols, R()); const r = S * mix(r0, r1, R());
      g.beginPath(); g.ellipse(x, mix(y0, y1 * (.72 + e * .75), u), r, r * .7, R() * 3, 0, TAU); g.fill(); } g.globalAlpha = 1; };
  const than = (x, y, w, t, lean) => { // t: 0 xa mờ -> 1 gần rõ
    const top = -20, X = v => x + lean * (1 - v) * (y - top) + Math.sin(v * 5 + x) * w * .12, n = 24;
    const p = new Path2D(); const ww = v => w * (.55 + .45 * v + .55 * Math.pow(v, 18));
    for (let i = 0; i <= n; i++) { const v = i / n; p.lineTo(X(v) - ww(v) / 2, mix(top, y, v)); }
    for (let i = n; i >= 0; i--) { const v = i / n; p.lineTo(X(v) + ww(v) / 2, mix(top, y, v)); }
    const side = x < lx ? 1 : -1, f = g.createLinearGradient(x - side * w / 2, 0, x + side * w / 2, 0);
    f.addColorStop(0, t > .5 ? '#7d6450' : '#cfa765'); f.addColorStop(.45, t > .5 ? '#cdbb9c' : '#dcbb7e'); f.addColorStop(1, '#fff3d4');
    g.globalAlpha = mix(.45, 1, t); g.fillStyle = f; g.fill(p);
    if (t > .3) { g.save(); g.clip(p);
      for (let i = 0; i < y / w * 5; i++) { const yy = R() * y, xx = X(yy / y) + (R() - .5) * w, l = w * (.08 + R() * .4);
        g.strokeStyle = `rgba(62,42,32,${.25 + R() * .5})`; g.lineWidth = Math.max(.6, w * (.012 + R() * .035));
        g.beginPath(); g.moveTo(xx - l / 2, yy); g.quadraticCurveTo(xx, yy + l * .16, xx + l / 2, yy); g.stroke(); }
      for (let i = 0; i < 4; i++) { const yy = R() * y * .85, xx = X(yy / y) + (R() - .5) * w * .5; g.fillStyle = 'rgba(52,36,28,.8)';
        g.beginPath(); g.ellipse(xx, yy, w * .15, w * .08, 0, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(52,36,28,.6)'; g.lineWidth = w * .035; g.beginPath(); g.moveTo(xx - w * .3, yy + w * .2); g.quadraticCurveTo(xx, yy - w * .28, xx + w * .3, yy + w * .2); g.stroke(); }
      g.fillStyle = doc(g, y - w * 2.2, y, [[0, 'rgba(90,50,20,0)'], [1, 'rgba(90,50,20,.6)']]); g.fillRect(0, y - w * 2.2, W, w * 2.3);
      g.restore(); }
    g.globalAlpha = 1; };
  dom(900, 0, H * .5, .006, .02, ['#f3cf74', '#f8de94', '#ecbb55'], .5, 1);
  for (let i = 0; i < 34; i++) than(R() * W, HZ + S * .004, S * (.006 + R() * .008), .05 + R() * .1, (R() - .5) * .08);
  dom(1500, 0, H * .46, .004, .013, ['#f0bd3f', '#f7d463', '#e5a32e'], .6, 1.1);
  for (let i = 0; i < 1100; i++) { const x = R() * W, e = Math.min(1, Math.abs(x - lx) / W * 2.4), r = S * (.003 + R() * .007); g.globalAlpha = (.2 + R() * .4) * (.35 + e * .65); g.fillStyle = pick(['#e3ab45', '#d6923a', '#f0c866', '#c98434'], R()); g.beginPath(); g.ellipse(x, HZ + S * .006 - Math.pow(R(), 1.7) * S * (.015 + e * .055) * (1 + .5 * Math.sin(x / S * 19)), r, r * .75, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
  // mặt đất phủ lá
  g.fillStyle = doc(g, HZ - S * .02, H, [[0, 'rgba(240,196,104,0)'], [.08, '#eab95e'], [.4, '#d18f38'], [1, '#8d4f1f']]); g.fillRect(0, HZ - S * .02, W, H);
  // bóng cây đổ về phía người xem
  const gan = [[.045, .93, .062, 1], [.2, .81, .036, .85], [.86, .85, .044, .9], [.965, .97, .072, 1]], vua = [[.12, .73, .02], [.3, .7, .017], [.385, .68, .013], [.655, .685, .014], [.735, .74, .022], [.8, .7, .015], [.92, .72, .018]];
  for (const [x, y, w] of [...vua, ...gan]) { const bx = x * W, by = y * H, dx = (bx - lx) / (by - ly), L = H - by + S * .1;
    g.fillStyle = 'rgba(96,44,14,.2)'; g.beginPath(); g.moveTo(bx - w * S / 2, by); g.lineTo(bx + w * S / 2, by);
    g.lineTo(bx + dx * L + w * S * 1.3, by + L); g.lineTo(bx + dx * L - w * S * 1.3, by + L); g.fill(); }
  const trai = (n, y0, y1) => { for (let i = 0; i < n; i++) { const d = Math.pow(R(), 1.5), y = mix(y0, y1, d), s = S * mix(.004, .03, (y - HZ) / (H - HZ)) * (.6 + R() * .6);
      g.save(); g.globalAlpha = .55 + R() * .45; g.translate(R() * W, y); g.scale(1, .45); g.rotate(R() * TAU); g.drawImage(pick(this.la, R()), -s, -s, s * 2, s * 2); g.restore(); } };
  trai(2600, HZ + S * .01, H * 1.02);
  for (const [x, y, w] of vua) than(x * W, y * H, w * S, .55 + R() * .1, (R() - .5) * .07);
  dom(1100, 0, H * .36, .004, .011, ['#eeb02c', '#f8d358', '#db8d24', '#f3c23c'], .85, 1.2);
  for (const [x, y, w, t] of gan) than(x * W, y * H, w * S, t, (x < .5 ? -.02 : .02));
  // nắng xiên
  g.globalCompositeOperation = 'screen';
  for (let i = 0; i < 7; i++) { const a = -.75 + i * .25 + R() * .1, w = .02 + R() * .05; const f = g.createRadialGradient(lx, ly, 0, lx, ly, S * .9);
    f.addColorStop(0, 'rgba(255,238,180,.2)'); f.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = f; g.beginPath(); g.moveTo(lx, ly);
    g.lineTo(lx + Math.sin(a - w) * S * 1.2, ly + Math.cos(a - w) * S * 1.2); g.lineTo(lx + Math.sin(a + w) * S * 1.2, ly + Math.cos(a + w) * S * 1.2); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  this.bg = bg; this.g = g; this.HZ = HZ;
  // cụm lá đung đưa phía trước
  this.sp = []; for (let k = 0; k < 6; k++) { const [c, q] = tam(360, 360, Math.min(1.5, dpr)); const n = 190;
    for (let i = 0; i < n; i++) { const a = R() * TAU, r = Math.pow(R(), .62) * 150, s = 11 + R() * 10, x = 180 + Math.cos(a) * r, y = 180 + Math.sin(a) * r * .72;
      q.save(); q.translate(x, y); q.rotate(R() * TAU); q.scale(1, .55 + R() * .45); q.drawImage(pick(this.la, R() * (k < 4 ? .66 : 1)), -s, -s, s * 2, s * 2);
      q.restore(); }
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = doc(q, 40, 320, [[0, 'rgba(140,66,8,.34)'], [.6, 'rgba(255,214,90,.05)'], [1, 'rgba(255,232,140,.3)']]); q.fillRect(0, 0, 360, 360); this.sp.push(c); }
  this.cum = []; const nc = Math.round(30 * clamp(W / H, .7, 2.2));
  for (let i = 0; i < nc; i++) { const x = (i + R()) / nc * 1.1 - .05, e = Math.pow(Math.abs(x - .53) * 2, 1.7);
    this.cum.push({ x: x * W, y: H * (-.07 + e * .2 * R() + R() * .07), s: S * (.2 + R() * .16), k: Math.floor(R() * 6), ph: R() * 6, a: 0, v: 0 }); }
  this.roi = []; this.nam = []; this.di = 0; this.R = Math.random;
  for (let i = 0; i < 70; i++) { const l = this.moi(R() * W, 0, R); l.y = l.gy; l.f = 1.2; this.nam.push(l); }
},
moi(x, y, R = Math.random) { const d = Math.pow(R(), .8), gy = mix(this.HZ + S * .05, H * .985, d);
  return { x, y, gy, s: S * mix(.008, .021, d) * (.8 + R() * .5), k: pick(this.la, R()), r: R() * TAU, vr: (R() - .5) * 3, f: R() * TAU, vf: 2 + R() * 3,
    vx: (R() - .5) * S * .06, vy: S * .02, sw: R() * TAU, w: 1.4 + R() * 1.3 }; },
move(x, y, dx, dy, d) {
  for (const c of this.cum) { const q = Math.hypot(c.x - x, c.y - y) / (c.s * .95); if (q < 1) c.v += clamp(dx / S * 9, -.7, .7) * (1 - q) * gentle; }
  this.di += d; const step = S * .03 / gentle;
  while (this.di > step) { this.di -= step; if (this.roi.length > 260) { this.di = 0; break; }
    if (y < this.HZ) { const n = y < H * .36 ? 2 : 1; for (let i = 0; i < n; i++) { const l = this.moi(x + (Math.random() - .5) * S * .13, y + (Math.random() - .5) * S * .08); l.vx += clamp(dx, -30, 30) * S / 700; this.roi.push(l); } } }
  if (y > this.HZ) { const r = S * .085; this.nam = this.nam.filter(l => { const q = Math.hypot(l.x - x, (l.y - y) * 1.5);
      if (q > r) return true; l.vy = -S * (.12 + Math.random() * .22) * clamp(d / 14, .35, 1); l.vx = clamp(dx, -30, 30) * S / 170 * (.5 + Math.random()); l.vr = (Math.random() - .5) * 9; this.roi.push(l); return false; }); }
},
down(x, y) { for (let i = 0; i < 26 * gentle; i++) { const l = this.moi(x + (Math.random() - .5) * S * .24, Math.min(y, this.HZ) + (Math.random() - .5) * S * .13); l.vx *= 3; this.roi.push(l); }
  for (const c of this.cum) if (Math.hypot(c.x - x, c.y - y) < c.s) c.v += (Math.random() - .5) * 1.4; },
step(dt) { let on = this.roi.length > 0;
  for (const c of this.cum) { if (!c.a && !c.v) continue; c.v += (-c.a * 22 - c.v * 1.9) * dt; c.a += c.v * dt; if (Math.abs(c.a) + Math.abs(c.v) < .002) c.a = c.v = 0; else on = true; }
  this.roi = this.roi.filter(l => { l.sw += l.w * dt; l.vy += (S * .115 - l.vy) * dt * 1.7; l.vx *= Math.exp(-dt * .9);
    l.x += (l.vx + Math.cos(l.sw) * S * .055) * dt; l.y += (l.vy + Math.sin(l.sw * 2) * S * .022) * dt; l.r += l.vr * dt; l.f += l.vf * dt;
    if (l.vy > 0 && l.y >= l.gy) { l.y = l.gy; this.nam.push(l); return false; } return l.x > -60 && l.x < W + 60; });
  while (this.nam.length > 260) this.ve1(this.g, this.nam.shift(), true); // lá cũ hoà vào thảm lá
  return on; },
ve1(g, l, flat) { g.save(); g.translate(l.x, l.y); const c = Math.cos(l.f); if (flat) g.scale(1, .45); g.rotate(l.r); if (!flat) g.scale(1, Math.sign(c || 1) * Math.max(.16, Math.abs(c)));
  g.drawImage(l.k, -l.s, -l.s, l.s * 2, l.s * 2); g.restore(); },
draw() { ctx.drawImage(this.bg, 0, 0, W, H); this.nen && this.nen();
  this.nam.sort((a, b) => a.y - b.y); for (const l of this.nam) this.ve1(ctx, l, true);
  const gan = []; for (const l of this.roi) l.gy < H * .82 ? this.ve1(ctx, l) : gan.push(l);
  for (const c of this.cum) { ctx.save(); ctx.translate(c.x, c.y - c.s * .5); ctx.rotate(c.a * .5); ctx.drawImage(this.sp[c.k], -c.s * .75, -c.s * .25, c.s * 1.5, c.s * 1.5); ctx.restore(); }
  for (const l of gan) this.ve1(ctx, l); }
});
