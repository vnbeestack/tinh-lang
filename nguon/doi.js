/* ========== ĐỒI BỒ CÔNG ANH ========== */
CANH.push({ id: 'bo-cong-anh', ten: 'Đồi bồ công anh', goi: 'Lướt qua những bông hoa', nhan: 'Đồi cỏ chiều hè với những bông bồ công anh',
init() {
  const R = rng(8), [bg, g] = tam(W, H, dpr);
  g.fillStyle = doc(g, 0, H * .6, [[0, '#3f7f9f'], [.45, '#7fb1bd'], [.85, '#d6dcc4'], [1, '#f3dfb4']]); g.fillRect(0, 0, W, H);
  const lx = W * .8, ly = H * .4; tron(g, lx, ly, S * .8, [[0, 'rgba(255,240,196,.95)'], [.25, 'rgba(255,232,180,.5)'], [1, 'rgba(255,230,180,0)']]);
  // mây
  const [m, q] = tam(W, H); for (const [cx, cy, w] of [[.2, .2, .34], [.56, .12, .24], [.93, .2, .26], [.4, .33, .2], [.03, .36, .18]]) {
    for (let i = 0; i < 60; i++) { const u = R() * 2 - 1, r = S * w * (.05 + .16 * (1 - u * u) * R()); const x = cx * W + u * S * w, y = cy * H - R() * S * w * .3 * (1 - u * u);
      tron(q, x, y, r, [[0, 'rgba(255,250,238,.62)'], [.6, 'rgba(255,246,228,.32)'], [1, 'rgba(255,246,228,0)']]); }
    tron(q, cx * W, cy * H + S * w * .02, S * w * .5, [[0, 'rgba(150,176,186,.14)'], [1, 'rgba(150,176,186,0)']]); }
  g.drawImage(nhoe(m, 4), 0, 0, W, H);
  const doi = (y, a, f, ph, c0, c1) => { const X = x => H * y - S * (a * Math.sin(x / S * f + ph) + a * .4 * Math.sin(x / S * f * 2.3 + ph * 2));
    g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 4; x += 4) g.lineTo(x, X(x)); g.lineTo(W + 4, H); g.closePath(); g.fillStyle = doc(g, H * y - S * a, H * y + S * .22, [[0, c0], [1, c1]]); g.fill(); return X; };
  doi(.47, .035, 3.2, 1, '#8fb0a8', '#c9d3b2'); doi(.52, .04, 2.4, 3.3, '#7da383', '#a9bd84');
  const X = doi(.575, .045, 1.7, 5.2, '#86a860', '#5f8d4c');
  // cây đơn độc trên đồi
  const tx = W * .415, ty = X(tx); g.strokeStyle = '#4a4a35'; g.lineCap = 'round'; g.lineWidth = S * .008; g.beginPath(); g.moveTo(tx, ty + S * .01); g.quadraticCurveTo(tx + S * .006, ty - S * .05, tx, ty - S * .1); g.stroke();
  for (let i = 0; i < 620; i++) { const [ox, oy, k] = pick([[0, 0, 1], [-.055, .018, .72], [.058, .022, .68], [.022, -.036, .7], [-.03, -.026, .66]], R()), a = R() * TAU, r = Math.sqrt(R()) * k, x = tx + S * ox + Math.cos(a) * r * S * .056, y = ty - S * (.128 - oy) + Math.sin(a) * r * S * .046, l = (x - tx) / S * 5 - (y - ty + S * .135) / S * 6 + R() * .4;
    g.fillStyle = l > .35 ? '#a3b566' : l > .05 ? '#6f9253' : '#44703f'; g.globalAlpha = .75; g.beginPath(); g.arc(x, y, S * (.004 + R() * .007), 0, TAU); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = 'rgba(40,80,50,.22)'; g.beginPath(); g.ellipse(tx - S * .07, ty + S * .014, S * .11, S * .01, 0, 0, TAU); g.fill();
  g.fillStyle = doc(g, H * .58, H, [[0, 'rgba(70,112,56,0)'], [.5, '#4e7f43'], [1, '#2c5535']]); g.fillRect(0, H * .58, W, H);
  // hoa dại li ti và cỏ xa
  for (let i = 0; i < 2600; i++) { const d = Math.pow(R(), 1.2), y = mix(H * .6, H * .88, d), x = R() * W; g.strokeStyle = pick(['#a9bf69', '#6d974e', '#87aa58', '#4c7c44'], R()); g.globalAlpha = .55; g.lineWidth = S * mix(.0008, .002, d);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .4) * S * .012, y - S * mix(.008, .04, d)); g.stroke(); }
  for (let i = 0; i < 420; i++) { const d = Math.pow(R(), 1.3); g.globalAlpha = .9; g.fillStyle = pick(['#f7e08a', '#fdf6e4', '#f2c455', '#e9b3a4'], R()); g.beginPath(); g.arc(R() * W, mix(H * .61, H * .85, d), S * mix(.0014, .004, d), 0, TAU); g.fill(); }
  g.globalAlpha = 1; this.bg = bg;
  // một hạt bồ công anh: cuống nhỏ + chùm tơ
  const [h, k] = tam(64, 64, 2); k.lineCap = 'round'; k.strokeStyle = 'rgba(214,200,170,.9)'; k.lineWidth = 1; k.beginPath(); k.moveTo(32, 62); k.lineTo(32, 26); k.stroke();
  k.strokeStyle = '#7a5a3a'; k.lineWidth = 2.6; k.beginPath(); k.moveTo(32, 62); k.lineTo(32, 55); k.stroke();
  for (let i = 0; i < 19; i++) { const a = -1.45 + i / 18 * 2.9, l = 25 - Math.abs(a) * 3; k.strokeStyle = 'rgba(255,253,246,.72)'; k.lineWidth = .8; k.beginPath(); k.moveTo(32, 26); k.quadraticCurveTo(32 + Math.sin(a) * l * .5, 26 - Math.cos(a) * l * .35, 32 + Math.sin(a) * l, 26 - Math.cos(a) * l); k.stroke(); }
  this.hat = h;
  this.sau = new Co(300, H * .86, H * .96, .07, .13, ['#5f9048', '#7ca653', '#4b7c40', '#94b65e'], 3);
  this.truoc = new Co(330, H * .99, H * 1.05, .1, .2, ['#3f7139', '#2f5f35', '#547f3f', '#274f30'], 9);
  const D = [[.07, .56, .056], [.16, .4, .042], [.25, .66, .066], [.35, .44, .044], [.45, .33, .036], [.53, .55, .058], [.63, .38, .04], [.71, .62, .064], [.8, .43, .046], [.88, .56, .055], [.96, .4, .044]];
  const it = W / H < .9 ? D.filter((_, i) => i % 2 === 0) : D;
  this.hoa = it.map(([x, hh, r]) => ({ x: x * W, y: H * 1.02, h: H * hh, r: S * r * 1.15, l: (R() - .5) * .16, a: 0, v: 0, hx: 0, hy: 0,
    s: Array.from({ length: 74 }, (_, i) => { const z = 1 - 2 * (i + .5) / 74, t = i * 2.39996, q = Math.sqrt(1 - z * z); return { x: Math.cos(t) * q, y: Math.sin(t) * q, z, on: 1, t: 0 }; }).sort((a, b) => a.z - b.z) })).sort((a, b) => a.h - b.h || a.x - b.x);
  this.hoa.reverse(); this.bay = []; this.vt(); this.gio = 0; this.t = 0; },
vt() { for (const f of this.hoa) { const t = f.l + f.a * .5; f.hx = f.x + Math.sin(t) * f.h; f.hy = f.y - Math.cos(t) * f.h; } },
tha(f, s, vx, vy) { s.on = 0; s.t = 16 + Math.random() * 8; const a = Math.atan2(s.x, -s.y);
  this.bay.push({ x: f.hx + s.x * f.r * .6, y: f.hy + s.y * f.r * .6, s: f.r * .98, r: a, vx: vx + s.x * S * .05, vy: vy + s.y * S * .04, ph: Math.random() * 6, up: .5 + Math.random(), t: 0 }); },
move(x, y, dx, dy, d) { this.gio = mix(this.gio, clamp(dx / 18, -1, 1), .2); const r = S * .17; this.sau.gio(x, y, dx, r); this.truoc.gio(x, y, dx, r * 1.15);
  for (const f of this.hoa) { const q = Math.hypot(f.hx - x, f.hy - y) / f.r; if (q < 2.4) f.v += clamp(dx / S * 7, -.6, .6) * (1 - q / 2.4) * gentle;
    if (q < 1.35) for (const s of f.s) if (s.on === 1 && Math.random() < clamp(d / 90, .02, .3) * gentle) this.tha(f, s, clamp(dx, -40, 40) * S / 220 * (.4 + Math.random() * .6), clamp(dy, -40, 40) * S / 400 - S * .04); } },
down(x, y) { for (const f of this.hoa) { const q = Math.hypot(f.hx - x, f.hy - y); if (q < f.r * 1.5) { f.v += .5; for (const s of f.s) if (s.on === 1 && Math.random() < .85) this.tha(f, s, (Math.random() - .1) * S * .22, -Math.random() * S * .16); } } },
step(dt) { let on = this.bay.length > 0; this.t += dt; this.gio *= Math.exp(-dt * .5); if (this.sau.buoc(dt)) on = true; if (this.truoc.buoc(dt)) on = true;
  for (const f of this.hoa) { if (f.a || f.v) { f.v += (-f.a * 17 - f.v * 1.6) * dt; f.a += f.v * dt; if (Math.abs(f.a) + Math.abs(f.v) < .003) f.a = f.v = 0; else on = true; }
    for (const s of f.s) if (s.on !== 1) { on = true; s.t -= dt; if (s.t < 0) s.on = Math.min(1, s.on + dt * .5); } }  // hoa nở lại
  this.vt();
  this.bay = this.bay.filter(p => { p.t += dt; p.vx += ((this.gio >= 0 ? 1 : -1) * S * .05 * p.up - p.vx) * dt * .6; p.vy += (-S * .022 * p.up - p.vy) * dt * .7;
    p.x += (p.vx + Math.sin(p.t * 1.1 + p.ph) * S * .012) * dt; p.y += (p.vy + Math.sin(p.t * 1.7 + p.ph) * S * .018) * dt;
    p.r += (Math.sin(p.t * .9 + p.ph) * .35 + clamp(p.vx / S, -.5, .5) - p.r) * dt * 1.4; return p.t < 15 && p.x > -60 && p.x < W + 60 && p.y > -60; });
  return on; },
draw() { ctx.drawImage(this.bg, 0, 0, W, H); this.nen && this.nen(); this.sau.ve(ctx);
  for (const f of this.hoa) { const t = f.l + f.a * .5; ctx.lineCap = 'round';
    for (const [c, w, o] of [['#4f7440', .0052, 0], ['rgba(206,214,140,.6)', .0014, .001]]) { ctx.strokeStyle = c; ctx.lineWidth = S * w * (f.r / S / .055); ctx.beginPath(); ctx.moveTo(f.x + S * o, f.y); ctx.quadraticCurveTo(f.x + S * o + Math.sin(t) * f.h * .25, f.y - f.h * .55, f.hx + S * o, f.hy); ctx.stroke(); }
    const ve = s => { if (s.on <= 0) return; const l = Math.hypot(s.x, s.y); ctx.save(); ctx.translate(f.hx, f.hy); ctx.rotate(Math.atan2(s.x, -s.y) + f.a * .3); ctx.globalAlpha = (.5 + .5 * (s.z + 1) / 2) * s.on; const z = f.r * s.on; ctx.drawImage(this.hat, -z * .52, -z * Math.max(.4, l) * 1.02, z * 1.04, z * Math.max(.4, l)); ctx.restore(); };
    for (const s of f.s) if (s.z < 0) ve(s); ctx.globalAlpha = 1; ctx.fillStyle = '#a58a5c'; ctx.beginPath(); ctx.arc(f.hx, f.hy, f.r * .13, 0, TAU); ctx.fill();
    ctx.fillStyle = '#d9c08a'; ctx.beginPath(); ctx.arc(f.hx + f.r * .03, f.hy - f.r * .04, f.r * .07, 0, TAU); ctx.fill(); for (const s of f.s) if (s.z >= 0) ve(s); ctx.globalAlpha = 1; }
  this.truoc.ve(ctx);
  for (const p of this.bay) { ctx.save(); ctx.globalAlpha = clamp((15 - p.t) / 2, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.drawImage(this.hat, -p.s * .5, -p.s * .5, p.s, p.s); ctx.restore(); } }
});
