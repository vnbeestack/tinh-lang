'use strict';
const cv = document.getElementById('canh'), ctx = cv.getContext('2d');
const TAU = Math.PI * 2, gentle = matchMedia('(prefers-reduced-motion: reduce)').matches ? .5 : 1;
let W, H, dpr, S;               // S: đơn vị cỡ hình, theo chiều cao màn hình
const CANH = [];                // danh sách bối cảnh
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const pick = (a, r) => a[Math.floor(r * a.length)];
let hetBao = 0; // dòng nhắn ngắn dưới thanh chọn cảnh
function bao(chu, ms = 6000) { let p = document.getElementById('bao'); if (!p) { p = document.createElement('p'); p.id = 'bao'; p.setAttribute('role', 'status'); document.body.append(p); } p.textContent = chu; clearTimeout(hetBao); hetBao = setTimeout(() => p.remove(), ms); }
function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function tam(w, h, k = 1) { // tấm vẽ phụ, toạ độ tính theo px thường
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext('2d'); g.scale(k, k); g.imageSmoothingQuality = 'high'; return [c, g]; }
function doc(g, y0, y1, stops) { const f = g.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([o, c]) => f.addColorStop(o, c)); return f; }
function tron(g, x, y, r, stops) { const f = g.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([o, c]) => f.addColorStop(o, c)); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); }
function nhoe(src, f) { // làm nhoè bằng thu nhỏ rồi phóng to (chạy được trên mọi trình duyệt)
  let c = src, w = src.width, h = src.height;
  const down = [];
  while (f > 1) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); f /= 2;
    const [d, g] = tam(w, h); g.drawImage(c, 0, 0, w, h); down.push(d); c = d; }
  for (let i = down.length - 2; i >= -1; i--) { const t = i < 0 ? src : down[i];
    const [u, g] = tam(t.width, t.height); g.drawImage(c, 0, 0, t.width, t.height); c = u; }
  return c; }
function den(rgb, n = 128) { const [c, g] = tam(n, n);
  tron(g, n / 2, n / 2, n / 2, [[0, `rgba(${rgb},1)`], [.12, `rgba(${rgb},.62)`], [.35, `rgba(${rgb},.2)`], [.7, `rgba(${rgb},.045)`], [1, `rgba(${rgb},0)`]]); return c; }
function ngon(g, x, y, w, bx, by) { // một ngọn cỏ
  g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .4 + bx * .25, y - by * .6, x + bx, y - by);
  g.quadraticCurveTo(x + w * .8 + bx * .25, y - by * .6, x + w, y); }

/* Bãi cỏ uốn theo tay, dùng chung cho vài cảnh */
class Co {
  constructor(n, y0, y1, hMin, hMax, colors, seed) {
    const R = rng(seed); this.b = [];
    n = Math.round(n * clamp(W / H / 1.7, .45, 1.4));
    for (let i = 0; i < n; i++) { const d = i / n;
      this.b.push({ x: R() * W * 1.04 - W * .02, y: mix(y0, y1, d), h: S * mix(hMin, hMax, d) * (.55 + R() * .75),
        w: S * mix(.0011, .0032, d), l: (R() - .42) * .5, a: 0, v: 0, c: pick(colors, clamp(d * .75 + R() * .3, 0, .999)) }); }
  }
  gio(x, y, dx, r) { for (const b of this.b) { const d = Math.hypot(b.x - x, (b.y - b.h * .5 - y) * .7) / r;
    if (d < 1) b.v += clamp(dx / S * 24, -2.4, 2.4) * (1 - d) * gentle; } }
  buoc(dt) { let on = false; for (const b of this.b) { if (!b.a && !b.v) continue;
    b.v += (-b.a * 26 - b.v * 2.6) * dt; b.a = clamp(b.a + b.v * dt, -1.1, 1.1);
    if (Math.abs(b.a) + Math.abs(b.v) < .004) b.a = b.v = 0; else on = true; } return on; }
  ve(g) { let c = null; for (const b of this.b) {
      if (b.c !== c) { if (c) g.fill(); g.beginPath(); g.fillStyle = c = b.c; }
      const t = b.l + b.a; ngon(g, b.x, b.y, b.w, Math.sin(t) * b.h, Math.cos(t) * b.h); }
    if (c) g.fill(); }
}
