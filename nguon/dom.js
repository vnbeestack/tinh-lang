/* ========== ĐÊM ĐOM ĐÓM ========== */
CANH.push({ id: 'dom-dom', ten: 'Đêm đom đóm', goi: 'Đưa tay vào đêm, đom đóm sẽ thức', nhan: 'Đồng quê ban đêm dưới trăng khuyết',
init() {
  const R = rng(14), [bg, g] = tam(W, H, dpr), HZ = H * .62;
  g.fillStyle = doc(g, 0, HZ, [[0, '#0a1830'], [.5, '#143a55'], [.85, '#2b6470'], [1, '#4f8580']]); g.fillRect(0, 0, W, H);
  // dải ngân hà
  const [m, q] = tam(W, H); for (let i = 0; i < 520; i++) { const u = R(), x = W * (.25 + u * .65), y = H * (.55 - u * .6) + (R() + R() - 1) * S * .14; tron(q, x, y, S * (.02 + R() * .06), [[0, `rgba(${R() < .3 ? '230,205,180' : '150,200,215'},.04)`], [1, 'rgba(150,200,215,0)']]); }
  g.drawImage(nhoe(m, 4), 0, 0, W, H);
  for (let i = 0; i < 1000; i++) { const y = Math.pow(R(), 1.3) * HZ * .92, r = S * (.0005 + Math.pow(R(), 6) * .0017); g.globalAlpha = (.3 + R() * .7) * (1 - y / HZ * .7); g.fillStyle = pick(['#fff', '#dfeef5', '#ffe9c8'], R()); g.beginPath(); g.arc(R() * W, y, r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  // trăng khuyết
  const mx = W * .7, my = H * .19, mr = S * .034; tron(g, mx, my, S * .3, [[0, 'rgba(240,232,200,.34)'], [.25, 'rgba(210,225,215,.12)'], [1, 'rgba(200,220,215,0)']]);
  const [tr, z] = tam(mr * 2.4, mr * 2.4, dpr); z.fillStyle = '#fbf2d4'; z.beginPath(); z.arc(mr * 1.2, mr * 1.2, mr, 0, TAU); z.fill(); z.globalCompositeOperation = 'destination-out'; z.beginPath(); z.arc(mr * .74, mr * 1.04, mr * .92, 0, TAU); z.fill(); g.drawImage(tr, mx - mr * 1.2, my - mr * 1.2, mr * 2.4, mr * 2.4);
  const doi = (y, a, f, ph, c0, c1) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 4; x += 4) g.lineTo(x, H * y - S * (a * Math.sin(x / S * f + ph) + a * .35 * Math.sin(x / S * f * 2.7 + ph))); g.lineTo(W + 4, H); g.fillStyle = doc(g, H * y - S * a, H * y + S * .1, [[0, c0], [1, c1]]); g.fill(); };
  doi(.545, .05, 3.1, .6, '#2a5a68', '#45797a'); doi(.59, .035, 3.8, 2.4, '#1c4653', '#2f6163'); doi(.63, .014, 5, 4, '#133740', '#1c4a4a');
  // ruộng nước bậc thang soi trời
  g.fillStyle = '#11343a'; g.fillRect(0, H * .635, W, H);
  for (let i = 0; i < 9; i++) { const d = i / 9, y = mix(H * .65, H * .93, Math.pow(d, 1.35)), h = S * mix(.009, .036, d); g.beginPath(); const A = S * .006 * (1 + d * 2), P = i * 1.9, F = x => Math.sin(x / S * 3 / (1 + d) + P) * A;
    g.moveTo(0, y + F(0)); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, y + F(x)); for (let x = W + 8; x >= 0; x -= 8) g.lineTo(x, y + h + F(x) * .6); g.fillStyle = doc(g, y - A, y + h + A, [[0, '#5d938c'], [.35, '#33686d'], [1, '#17434d']]); g.fill();
    for (let j = 0; j < W / S * 90; j++) { const x = R() * W, l = S * mix(.006, .025, d) * (.5 + R() * .6); g.strokeStyle = '#0d2c31'; g.lineWidth = S * mix(.0008, .002, d); g.beginPath(); g.moveTo(x, y + F(x) + S * .001); g.lineTo(x + (R() - .5) * l * .7, y + F(x) - l); g.stroke(); } }
  // nhà tranh sáng đèn
  const nx = W * .6, ny = H * .648, n = S * .05; tron(g, nx, ny - n * .3, n * 3, [[0, 'rgba(255,190,100,.32)'], [1, 'rgba(255,180,90,0)']]);
  g.fillStyle = '#1b3335'; g.fillRect(nx - n * .8, ny - n * .75, n * 1.6, n * .8); g.fillStyle = '#ffcf7c'; g.fillRect(nx - n * .48, ny - n * .52, n * .32, n * .34); g.fillRect(nx + n * .18, ny - n * .56, n * .3, n * .6);
  g.strokeStyle = '#1b3335'; g.lineWidth = n * .04; g.beginPath(); g.moveTo(nx - n * .32, ny - n * .52); g.lineTo(nx - n * .32, ny - n * .18); g.stroke();
  g.fillStyle = '#0f2629'; g.beginPath(); g.moveTo(nx - n * 1.12, ny - n * .6); g.quadraticCurveTo(nx - n * .7, ny - n * .95, nx - n * .55, ny - n * 1.35); g.lineTo(nx + n * .55, ny - n * 1.35); g.quadraticCurveTo(nx + n * .7, ny - n * .95, nx + n * 1.12, ny - n * .6); g.fill();
  // cau
  for (const [o, l] of [[1.5, 3.6], [1.9, 2.8], [-1.45, 3.1]]) { const x = nx + o * n, yt = ny - l * n; g.strokeStyle = '#0f2a2e'; g.lineWidth = n * .07; g.beginPath(); g.moveTo(x, ny + n * .1); g.quadraticCurveTo(x + n * .1, ny - l * n * .5, x, yt); g.stroke(); g.lineWidth = n * .06; for (let i = 0; i < 9; i++) { const a = -2.9 + i * .33 + .0; g.beginPath(); g.moveTo(x, yt); g.quadraticCurveTo(x + Math.cos(a) * n * .5, yt + Math.sin(a) * n * .5 - n * .1, x + Math.cos(a) * n * .85, yt + Math.sin(a) * n * .45 + n * .2); g.stroke(); } }
  // cây cổ thụ bên trái
  const la = []; const canh = (x, y, a, l, w, d) => { a = clamp(a, -2.75, -.38); const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.strokeStyle = '#071a1f'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (R() - .5) * l * .25, (y + y2) / 2, x2, y2); g.stroke();
    if (d < 4) la.push([x2, y2, d]); if (d) for (let i = 0; i < (d > 4 ? 3 : 2); i++) canh(x2, y2, a + (i - (d > 4 ? 1 : .5)) * .62 + (R() - .5) * .35, l * (.7 + R() * .15), w * .64, d - 1); };
  const k = Math.min(1, W / H / 1.1); canh(W * .06, H * .95, -1.42, S * .24 * k, S * .055 * k, 6);
  for (const [x, y] of la) for (let i = 0; i < 9; i++) { g.fillStyle = pick(['#08201f', '#0b2a2a', '#0e3434', '#081c20'], R()); g.globalAlpha = .9; g.beginPath(); g.ellipse(x + (R() - .5) * S * .07 * k, y + (R() - .5) * S * .055 * k, S * (.005 + R() * .011) * k, S * (.004 + R() * .006) * k, R() * 3, 0, TAU); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = doc(g, H * .86, H, [[0, 'rgba(5,20,24,0)'], [.5, '#071c20'], [1, '#04131a']]); g.fillRect(0, H * .86, W, H);
  this.bg = bg; this.co = new Co(420, H * .95, H * 1.04, .06, .19, ['#0d2f31', '#0a2629', '#071d22', '#051620'], 5);
  this.v = den('214,255,120'); this.a = den('255,214,110'); this.t = 0;
  this.d = Array.from({ length: Math.round(170 * clamp(W / H / 1.7, .5, 1.2)) }, (_, i) => { const y = H * mix(.42, .96, Math.sqrt(R())); return { x: R() * W, y, hy: y, s: S * mix(.03, .085, Math.pow((y / H - .42) / .54, 2)) * (.7 + R() * .6), L: i < 14 ? .5 : 0, T: 0, r: i < 14 ? .5 : 0, a: R() * TAU, ph: R() * TAU, f: 1.6 + R() * 2.2, am: R() < .25, v: 0 }; }); },
move(x, y, dx, dy, d) { this.co.gio(x, y, dx, S * .15); for (const p of this.d) { const q = Math.hypot(p.x - x, p.y - y) / (S * .19); if (q < 1 && Math.random() < .16 + (1 - q) * .3) { p.T = Math.max(p.T, 4 + Math.random() * 6); p.v = 1; if (q < .4) p.a = Math.atan2(p.y - y, p.x - x); } } },
down(x, y) { for (const p of this.d) { const q = Math.hypot(p.x - x, p.y - y) / (S * .5); if (q < 1) { p.T = 5 + Math.random() * 7; p.v = 1.6; } } },
step(dt) { this.t += dt; let on = this.co.buoc(dt); for (const p of this.d) { if (p.T > 0) { p.T -= dt; p.L += ((.55 + .45 * Math.sin(this.t * p.f + p.ph)) - p.L) * Math.min(1, dt * 4); p.v += (1 - p.v) * dt; on = true; }
      else if (p.v > 0) { p.v = Math.max(0, p.v - dt * .5); p.L += (p.r - p.L) * Math.min(1, dt * 1.4); on = true; } else if (Math.abs(p.L - p.r) > .004) { p.L += (p.r - p.L) * Math.min(1, dt * 1.6); on = true; } else p.L = p.r;
      if (p.v > 0) { p.a += Math.sin(this.t * 1.3 + p.ph * 3) * dt * 2.2; p.x += Math.cos(p.a) * S * .055 * p.v * dt * gentle; p.y += (Math.sin(p.a) * S * .04 + (p.hy - p.y) * .25) * p.v * dt * gentle; if (p.x < 0 || p.x > W) p.a = Math.PI - p.a, p.x = clamp(p.x, 0, W); } } return on; },
draw() { ctx.drawImage(this.bg, 0, 0, W, H); this.nen && this.nen(); const ve = p => { if (p.L < .01) return; const s = p.s * (.6 + p.L * .6); ctx.globalAlpha = Math.min(1, p.L); ctx.drawImage(p.am ? this.a : this.v, p.x - s, p.y - s, s * 2, s * 2); ctx.fillStyle = '#fdffe0'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * .05, 0, TAU); ctx.fill(); };
  ctx.globalCompositeOperation = 'lighter'; for (const p of this.d) if (p.y < H * .87) ve(p); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; this.co.ve(ctx); ctx.globalCompositeOperation = 'lighter'; for (const p of this.d) if (p.y >= H * .87) ve(p); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
});
