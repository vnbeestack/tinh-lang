/* ========== PHỐ ĐÈN LỒNG ========== */
CANH.push({ id: 'den-long', ten: 'Phố đèn lồng', goi: 'Chạm vào đèn để thắp sáng, chạm mặt sông để thả hoa đăng', nhan: 'Phố cổ ven sông lúc chạng vạng với những dây đèn lồng',
init() {
  this.cs = []; this.mai = []; const R = rng(33), WL = H * .68; this.WL = WL; const [bg, g] = tam(W, WL, dpr);
  g.fillStyle = doc(g, 0, WL * .85, [[0, '#122b42'], [.5, '#33566a'], [.82, '#a08468'], [1, '#d89a66']]); g.fillRect(0, 0, W, WL);
  for (let i = 0; i < 90; i++) { g.globalAlpha = R() * .6; g.fillStyle = '#fff3da'; g.beginPath(); g.arc(R() * W, R() * WL * .4, S * .0009, 0, TAU); g.fill(); } g.globalAlpha = 1;
  const day = WL - S * .035, tiny = [];
  const mai = (x, y, w, h, c) => { // mái ngói âm dương
    const p = new Path2D(); p.moveTo(x - w * .56, y); p.quadraticCurveTo(x - w * .47, y - h * .55, x - w * .4, y - h); p.lineTo(x + w * .4, y - h); p.quadraticCurveTo(x + w * .47, y - h * .55, x + w * .56, y); p.closePath();
    g.fillStyle = doc(g, y - h, y, [[0, c], [1, '#2c2526']]); g.fill(p); g.save(); g.clip(p); for (let i = 0; i <= w / (S * .0065); i++) { const u = i / (w / (S * .0065)) * 2 - 1; g.strokeStyle = i % 2 ? 'rgba(18,14,18,.45)' : 'rgba(224,160,120,.2)'; g.lineWidth = S * .0022; g.beginPath(); g.moveTo(x + u * w * .4, y - h); g.lineTo(x + u * w * .56, y); g.stroke(); } g.restore();
    g.fillStyle = '#2a2224'; g.fillRect(x - w * .42, y - h - S * .005, w * .84, S * .007); g.fillStyle = '#211b1e'; g.fillRect(x - w * .56, y - S * .001, w * 1.12, S * .005); };
  const nha = (x, w, h, tuong, tang, back) => { const y0 = day - h; g.fillStyle = doc(g, y0, day, [[0, tuong[0]], [1, tuong[1]]]); g.fillRect(x - w / 2, y0, w, h);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${R() < .5 ? '60,40,30' : '255,220,160'},.05)`; g.beginPath(); g.ellipse(x + (R() - .5) * w, y0 + R() * h, w * R() * .2, h * R() * .12, 0, 0, TAU); g.save(); g.clip(); g.fillRect(x - w / 2, y0, w, h); g.restore(); }
    if (back) { mai(x, y0 + S * .01, w, S * .045, '#5a4238'); return; }
    const cua = (cx, cy, cw, ch, sang) => { this.cs.push([cx, cy, cw, ch]); g.fillStyle = '#3a2a22'; g.fillRect(cx - cw / 2 - S * .003, cy - S * .003, cw + S * .006, ch + S * .003); g.fillStyle = sang ? doc(g, cy, cy + ch, [[0, '#e9a34e'], [1, '#c57a34']]) : '#4e3a2c'; g.fillRect(cx - cw / 2, cy, cw, ch); g.fillStyle = '#3a2a22'; const n = Math.max(2, Math.round(cw / S / .014)); for (let i = 1; i < n; i++) g.fillRect(cx - cw / 2 + cw * i / n - S * .001, cy, S * .002, ch); g.fillRect(cx - cw / 2, cy + ch * .32, cw, S * .002); };
    const t1 = S * .125; if (tang) { const n = Math.max(2, Math.round(w / S / .065)); for (let i = 0; i < n; i++) cua(x + ((i + .5) / n - .5) * w * .88, y0 + S * .035, w / n * .46, S * .055, R() < .3);
      g.fillStyle = '#33251f'; g.fillRect(x - w / 2, day - t1 - S * .042, w, S * .004); for (let i = 0; i <= w / S / .011; i++) g.fillRect(x - w / 2 + i * S * .011, day - t1 - S * .042, S * .002, S * .03); }
    const n = Math.max(1, Math.round(w / S / .1)); for (let i = 0; i < n; i++) cua(x + ((i + .5) / n - .5) * w * .92, day - S * .082, w / n * .62, S * .082, R() < .5);
    mai(x, day - t1 + S * .016, w * .99, S * .032, '#6b4a3b'); mai(x, y0 + S * .012, w, S * .055, '#6d4b3d'); this.mai.push([x, y0, w]);
    for (let i = 0; i < n + 1; i++) tiny.push([x + (i / n - .5) * w * .86, day - t1 + S * .02]); };
  let x = -S * .1; while (x < W + S * .2) { const w = S * (.18 + R() * .16); nha(x + w / 2, w * 1.05, S * (.25 + R() * .1), ['#7a6250', '#6d5341'], 1, true); x += w; }
  const T = [['#d99a3e', '#a96a2b'], ['#c9873a', '#94582a'], ['#dcae5c', '#b27a37'], ['#b98a5e', '#80563a'], ['#d8a04a', '#9f632b']]; x = -S * .06; let i = 0;
  while (x < W + S * .1) { const w = S * (.19 + R() * .13), h = S * (R() < .72 ? .235 + R() * .05 : .155); nha(x + w / 2, w, h, T[i++ % 5], h > S * .2); x += w + (R() < .25 ? S * .03 : 0); }
  // bờ kè, giàn cây
  g.fillStyle = doc(g, day, WL, [[0, '#6f5f50'], [1, '#2b2f33']]); g.fillRect(0, day, W, WL); g.fillStyle = 'rgba(255,214,150,.35)'; g.fillRect(0, day, W, S * .003);
  for (let j = 0; j < W / S * 60; j++) { g.fillStyle = 'rgba(20,22,26,.25)'; g.fillRect(R() * W, day + S * .006 + Math.floor(R() * 3) * S * .0095, S * (.01 + R() * .02), S * .0015); }
  for (const c of [.12, .47, .9]) for (let j = 0; j < 300; j++) { const a = R() * TAU, r = Math.sqrt(R()); g.fillStyle = pick(['#1f3b33', '#2a4c3a', '#3a5b3f', '#c25568', '#d9788a'], Math.pow(R(), 1.3)); g.globalAlpha = .9; g.beginPath(); g.arc(c * W + Math.cos(a) * r * S * .075, day - S * .135 + Math.sin(a) * r * S * .038 + Math.pow(R(), 3) * S * .07, S * (.002 + R() * .004), 0, TAU); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = doc(g, 0, WL, [[0, 'rgba(14,30,52,.12)'], [.5, 'rgba(14,30,52,.3)'], [1, 'rgba(14,28,48,.42)']]); g.fillRect(0, 0, W, WL); this.bg = bg;
  // nước: lớp phủ tối dần
  // đèn lồng: 4 dáng x 6 màu, bản tắt và bản sáng
  this.mau = [['#c8352c', '255,96,60'], ['#e2972c', '255,184,80'], ['#d4567a', '255,128,150'], ['#2f8f86', '110,230,200'], ['#d8c188', '255,226,160'], ['#7d9a3e', '206,232,110']];
  const dang = (q, k) => { q.beginPath(); if (k === 0) q.ellipse(64, 74, 42, 36, 0, 0, TAU); else if (k === 1) { q.moveTo(44, 38); q.bezierCurveTo(4, 56, 22, 92, 48, 116); q.lineTo(80, 116); q.bezierCurveTo(106, 92, 124, 56, 84, 38); } else if (k === 2) { q.moveTo(46, 38); q.bezierCurveTo(30, 44, 30, 108, 46, 116); q.lineTo(82, 116); q.bezierCurveTo(98, 108, 98, 44, 82, 38); } else { q.moveTo(48, 38); q.bezierCurveTo(22, 70, 8, 92, 46, 116); q.lineTo(82, 116); q.bezierCurveTo(120, 92, 106, 70, 80, 38); } q.closePath(); };
  this.sp = this.mau.map(([c, l]) => [0, 1, 2, 3].map(k => [0, 1].map(on => { const [e, q] = tam(128, 176, 1.5); q.strokeStyle = '#2b1d18'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(64, 0); q.lineTo(64, 34); q.stroke();
    q.strokeStyle = on ? '#ffb25a' : '#8c3a2c'; q.lineWidth = 1.6; for (let i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(64 + i * .8, 120); q.quadraticCurveTo(64 + i * 1.2, 145, 64 + i * 2.1, 172); q.stroke(); }
    dang(q, k); q.fillStyle = c; q.fill(); q.save(); q.clip(); const top = k ? 77 : 74; if (on) tron(q, 64, top + 6, 62, [[0, 'rgba(255,252,220,1)'], [.35, 'rgba(255,226,150,.85)'], [.75, `rgba(${l},.45)`], [1, `rgba(${l},.05)`]]);
    else { const f = q.createLinearGradient(14, 0, 114, 0); f.addColorStop(0, 'rgba(10,16,34,.62)'); f.addColorStop(.35, 'rgba(255,220,180,.08)'); f.addColorStop(1, 'rgba(10,16,34,.68)'); q.fillStyle = f; q.fillRect(0, 0, 128, 176); q.fillStyle = 'rgba(12,22,42,.22)'; q.fillRect(0, 0, 128, 176); }
    q.strokeStyle = on ? 'rgba(140,50,10,.32)' : 'rgba(20,10,14,.42)'; q.lineWidth = 1.4; for (let i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(64, 36); q.quadraticCurveTo(64 + i * 24, 77, 64, 118); q.stroke(); } q.restore();
    q.fillStyle = '#3a2219'; q.fillRect(48, 34, 32, 6); q.fillRect(48, 113, 32, 6); return e; })));
  this.gl = this.mau.map(m => den(m[1])); this.den = []; this.day = [];
  const them = (x, y, s, L) => this.den.push({ x, y, s, m: Math.floor(R() * 6), k: Math.floor(R() * 4), a: 0, v: 0, L: L, r: L, T: 0 });
  const kk = W / H < .9 ? .72 : 1; tiny.forEach(p => them(p[0], p[1], S * .034, R() < .25 ? .6 : 0));
  for (const [y0, y1, sag, n, s] of [[.02, .17, .1, 9, .085], [.2, -.02, .11, 8, .105], [-.06, -.05, .17, 7, .14]]) { const p = [0, H * y0, W * .5, H * (Math.max(y0, y1) + sag * 1.7), W, H * y1]; this.day.push(p); const N = Math.max(3, Math.round(n * clamp(W / H / 1.75, .45, 1.3)));
    for (let i = 0; i < N; i++) { const t = (i + .5 + (R() - .5) * .3) / N, u = 1 - t; them(u * u * p[0] + 2 * u * t * p[2] + t * t * p[4], u * u * p[1] + 2 * u * t * p[3] + t * t * p[5], S * s * (.85 + R() * .3) * kk, i === Math.floor(N / 2) ? .55 : 0); } }
  // hoa đăng giấy
  const [f, q] = tam(96, 72, 1.5); for (const [a, c] of [[-1.15, '#d65f7c'], [1.15, '#d65f7c'], [-.7, '#ee8fa0'], [.7, '#ee8fa0'], [-.25, '#f8b9ae'], [.25, '#f8b9ae'], [0, '#ffd9b0']]) { q.save(); q.translate(48, 60); q.rotate(a); q.fillStyle = c; q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(-17, -14, -13, -34, 0, -44); q.bezierCurveTo(13, -34, 17, -14, 0, 0); q.fill(); q.restore(); } tron(q, 48, 38, 22, [[0, 'rgba(255,250,210,1)'], [1, 'rgba(255,200,100,0)']]);
  this.hoa = f; this.troi = []; this.vong = []; this.e = 0; this.t = 0; this.di = 0; },
tam_(d) { return [d.x - Math.sin(d.a) * d.s * .8, d.y + Math.cos(d.a) * d.s * .8]; },
move(x, y, dx, dy, d) { if (y < this.WL) { for (const l of this.den) { const [cx, cy] = this.tam_(l); if (Math.hypot(cx - x, cy - y) < Math.max(l.s * .75, S * .045)) { l.T = 9 + Math.random() * 5; l.v += clamp(-dx / S * 5, -.7, .7) * gentle; } } }
  else { this.e = Math.min(1, this.e + d / S * .5); this.di += d; if (this.di > S * .16) { this.di = 0; this.tha(x, y); } } },
tha(x, y) { if (this.troi.length < 40) this.troi.push({ x, y, t: 0, L: 14 + Math.random() * 6, ph: Math.random() * 6 }); this.vong.push({ x, y, t: 0 }); },
down(x, y) { if (y > this.WL) { this.tha(x, y); this.e = 1; } else for (const l of this.den) if (Math.hypot(l.x - x, l.y + l.s * .8 - y) < S * .26) { l.T = 11 + Math.random() * 5; l.v += (Math.random() - .5) * 1.2; } },
step(dt) { let on = false; this.t += dt; this.e *= Math.exp(-dt * .45); if (this.e < .004) this.e = 0; else on = true;
  for (const l of this.den) { if (l.a || l.v) { l.v += (-l.a * 13 - l.v * 1.1) * dt; l.a += l.v * dt; if (Math.abs(l.a) + Math.abs(l.v) < .003) l.a = l.v = 0; else on = true; }
    const dich = l.T > 0 ? 1 : l.r; l.T -= dt; if (l.T > 0) on = true; if (Math.abs(l.L - dich) > .004) { l.L += (dich - l.L) * Math.min(1, dt * (dich > l.L ? 5 : .7)); on = true; } else l.L = dich; }
  this.troi = this.troi.filter(p => { p.t += dt; p.x += S * .022 * dt; return p.t < p.L; }); this.vong = this.vong.filter(p => (p.t += dt) < 2.6); if (this.troi.length + this.vong.length) { on = true; this.e = Math.max(this.e, .12); } return on; },
draw() { const { WL } = this; ctx.drawImage(this.bg, 0, 0, W, WL); this.nen && this.nen();
  // mặt sông
  const st = Math.max(2, Math.round(H / 330)), k = this.bg.height / WL, hh = H - WL; for (let y = 0; y < hh; y += st) { const d = y / hh, a = this.e * S * (.002 + d * .012), off = Math.sin(y / S * 170 / (1 + d * 2) + this.t * 2.6) * a + Math.sin(y * .9) * S * .0009, sy = clamp(WL - y * 1.75 - st, 0, WL - st); ctx.drawImage(this.bg, 0, sy * k, this.bg.width, st * k, off - 14, WL + y, W + 28, st + .5); }
  ctx.fillStyle = doc(ctx, WL, H, [[0, 'rgba(12,34,50,.38)'], [1, 'rgba(8,24,40,.8)']]); ctx.fillRect(0, WL, W, hh);
  ctx.globalCompositeOperation = 'lighter';
  for (const l of this.den) if (l.L > .02) { const [cx, cy] = this.tam_(l), y = WL + (WL - cy) * .5, s = l.s, w = Math.sin(this.t * 2 + cx) * this.e * S * .006; ctx.globalAlpha = l.L * .5; ctx.save(); ctx.beginPath(); ctx.rect(0, WL, W, hh); ctx.clip(); ctx.drawImage(this.gl[l.m], cx - s * .8 + w, y - s * 2.2, s * 1.6, s * 4.4); ctx.restore(); }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  for (const v of this.vong) { ctx.strokeStyle = `rgba(255,220,170,${.4 * (1 - v.t / 2.6)})`; ctx.lineWidth = 1.4; for (const o of [0, .35]) if (v.t > o) { ctx.beginPath(); ctx.ellipse(v.x, v.y, (v.t - o) * S * .06, (v.t - o) * S * .017, 0, 0, TAU); ctx.stroke(); } }
  this.thuyen && this.thuyen();
  for (const p of this.troi) { const a = clamp(p.t * 2, 0, 1) * clamp((p.L - p.t) / 3, 0, 1), s = S * mix(.03, .062, (p.y - WL) / hh), y = p.y + Math.sin(this.t * 1.5 + p.ph) * S * .002; ctx.globalAlpha = a * .8; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(this.gl[1], p.x - s * 2, y - s * 1.7, s * 4, s * 4); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a * .3; ctx.save(); ctx.translate(p.x, y); ctx.scale(1, -.8); ctx.drawImage(this.hoa, -s * .7, -s * .87, s * 1.4, s * 1.05); ctx.restore(); ctx.globalAlpha = a; ctx.drawImage(this.hoa, p.x - s * .7, y - s * .87, s * 1.4, s * 1.05); }
  ctx.globalAlpha = 1; let i = 0; const nho = this.den.filter(l => l.s < S * .05), lon = this.den.filter(l => l.s >= S * .05);
  const ve = l => { if (l.L > .01) { const [cx, cy] = this.tam_(l), r = l.s * 2.3 * (.7 + .3 * l.L); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = l.L * .62; ctx.drawImage(this.gl[l.m], cx - r, cy - r, r * 2, r * 2); ctx.globalCompositeOperation = 'source-over'; }
    ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.a); const w = l.s * 1.28, h = l.s * 1.76, p = this.sp[l.m][l.k]; ctx.globalAlpha = 1; ctx.drawImage(p[0], -w / 2, 0, w, h); if (l.L > .01) { ctx.globalAlpha = l.L; ctx.drawImage(p[1], -w / 2, 0, w, h); } ctx.restore(); ctx.globalAlpha = 1; };
  nho.forEach(ve); ctx.strokeStyle = '#1a1b24'; ctx.lineWidth = Math.max(1, S * .0018); for (const p of this.day) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[2], p[3], p[4], p[5]); ctx.stroke(); } lon.forEach(ve); }
});
