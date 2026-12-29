/* ========== ÂM THANH ==========
   Tổng hợp bằng Web Audio, không dùng file nhạc. Để yên thì im lặng; chạm vào mới có tiếng. */
const Am = window.Am = (() => {
  let ac = null, ra, vang, trang, canhId = '', nen = [], nghi = 0, daMo = false, muon = true;
  try { muon = localStorage.getItem('tinh-lang-tieng') !== '0'; } catch (e) {}
  const nho = {}, rnd = (a, b) => a + Math.random() * (b - a), hz = m => 440 * 2 ** ((m - 69) / 12);
  const NGU = [0, 2, 4, 7, 9]; // ngũ cung
  const not = (goc, k) => goc + 12 * Math.floor(k / 5) + NGU[((k % 5) + 5) % 5];
  const cach = (k, ms) => { const t = performance.now(); if (t - (nho[k] || -1e9) < ms) return false; nho[k] = t; return true; }; // giãn nhịp
  const chay = () => ac && muon && ac.state === 'running';
  function dung() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const nen_ = ac.createDynamicsCompressor(); nen_.threshold.value = -16; nen_.ratio.value = 5; nen_.connect(ac.destination);
    ra = ac.createGain(); ra.gain.value = 0; ra.connect(nen_);
    const n = ac.sampleRate; trang = ac.createBuffer(1, n * 3, n); const d = trang.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = ac.createBuffer(2, n * 2.4, n); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let y = 0; for (let i = 0; i < q.length; i++) { y += ((Math.random() * 2 - 1) - y) * .35; q[i] = y * Math.exp(-i / n * 2.7); } }
    vang = ac.createConvolver(); vang.buffer = ir; const g = ac.createGain(); g.gain.value = .55; vang.connect(g); g.connect(ra);
  }
  const loi = (g, x = .5, v = .35) => { let o = g; if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, (x - .5) * 1.5)); g.connect(p); o = p; } o.connect(ra); if (v) { const s = ac.createGain(); s.gain.value = v; o.connect(s); s.connect(vang); } };
  // Nốt: các bồi âm [tỉ lệ, độ lớn, tốc độ tắt]
  function not1(m, o) { const { x = .5, g = .1, d = 2, am = [[1, 1, 1]], a = .004, tre = 0, v = .4, loai = 'sine' } = o, t = ac.currentTime + tre, G = ac.createGain(); loi(G, x, v); for (const [r, l, k] of am) { const s = ac.createOscillator(), e = ac.createGain(); s.type = loai; s.frequency.value = hz(m) * r; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g * l, t + a); e.gain.exponentialRampToValueAtTime(.0001, t + a + d / k); s.connect(e); e.connect(G); s.start(t); s.stop(t + a + d / k + .05); } }
  const chuong = (m, x, g = .07, tre = 0) => not1(m, { x, g, tre, d: 2.6, am: [[1, 1, 1], [2.756, .3, 2.4], [5.4, .1, 6]], v: .6 });
  const tranh = (m, x, g = .11, tre = 0) => not1(m, { x, g, tre, d: 1.5, a: .002, am: [[1, 1, 1], [2, .5, 1.6], [3, .3, 2.4], [4, .16, 3.4], [5, .08, 5]], v: .45 });
  const thuytinh = (m, x, g = .05, tre = 0) => not1(m, { x, g, tre, d: 2.8, a: .02, am: [[1, 1, 1], [2, .22, 1.8], [4.02, .07, 3]], v: .8 });
  // Luyến cao độ: giọt nước, tiếng chim, cú, cá heo...
  function luot(f, o) { const { x = .5, g = .1, a = .004, v = .4, tre = 0, loai = 'sine' } = o, t = ac.currentTime + tre, s = ac.createOscillator(), e = ac.createGain(), T = f[f.length - 1][0]; s.type = loai; s.frequency.setValueAtTime(f[0][1], t); for (const [u, h] of f.slice(1)) s.frequency.exponentialRampToValueAtTime(h, t + u); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.setValueAtTime(g, t + Math.max(a, T * .45)); e.gain.exponentialRampToValueAtTime(.0001, t + T); s.connect(e); loi(e, x, v); s.start(t); s.stop(t + T + .05); }
  const giot = (x, g = .12, cao = 1) => { const f = rnd(520, 900) * cao; luot([[0, f], [.05, f * 1.9], [.17, f * 2.05]], { x, g, v: .55 }); };
  const chim = (x, g = .035, n = 3) => { for (let i = 0; i < n; i++) { const f = rnd(2700, 3900); luot([[0, f], [.045, f * rnd(1.15, 1.35)], [.1, f * rnd(.85, 1.05)]], { x, g, tre: i * rnd(.1, .15), v: .5 }); } };
  const vut = (x) => luot([[0, 3400], [.9, 900]], { x, g: .018, a: .12, v: .9 });
  function on(o) { const { x = .5, g = .1, d = .2, a = .005, lo = 500, hi = 3000, tre = 0, v = .2, den = 0 } = o, t = ac.currentTime + tre, s = ac.createBufferSource(), h = ac.createBiquadFilter(), l = ac.createBiquadFilter(), e = ac.createGain(); s.buffer = trang; s.loop = true; h.type = 'highpass'; h.frequency.value = lo; l.type = 'lowpass'; l.frequency.setValueAtTime(hi, t); if (den) l.frequency.exponentialRampToValueAtTime(den, t + d); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(h); h.connect(l); l.connect(e); loi(e, x, v); s.start(t, Math.random() * 2.5); s.stop(t + d + .05); }
  // Tiếng nền của từng cảnh: chỉ dâng lên khi có tay chạm
  const NEN = {
    'ho-som': [[200, 700, .05, .23, .5]], 'rung-thu': [[1800, 6500, .055, .35, .6]], 'bo-cong-anh': [[180, 800, .13, .17, .55], [900, 2400, .018, .3, .6]],
    'dom-dom': ['de', [150, 500, .03, .15, .5]], 'den-long': [[180, 650, .045, .2, .5]], 'cua-so-mua': [[900, 7500, .045, .1, .2], [150, 600, .06, .13, .3]],
    'bien-dem': [[90, 800, .24, .12, .75], [1200, 5000, .025, .12, .9]], 'vuon-dao': [[300, 1400, .035, .2, .6]], 'troi-sao': [[120, 420, .05, .1, .5]], 'oai-huong': [[250, 1100, .075, .16, .6]] };
  function tatNen() { for (const n of nen) { const t = ac.currentTime; n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, .15); n.s.forEach(s => s.stop(t + 1)); } nen = []; }
  function moNen(id) { tatNen(); for (const k of NEN[id] || []) { const g = ac.createGain(); g.gain.value = 0; loi(g, .5, .15); const tp = ac.createGain(); tp.connect(g);
      if (k === 'de') { // dế kêu: hai con, lệch nhịp
        const S_ = []; for (const [f, n, l] of [[4300, 27, 1.3], [3850, 23, .9]]) { const o = ac.createOscillator(), a = ac.createGain(), b = ac.createGain(), m = ac.createOscillator(), mg = ac.createGain(), c = ac.createOscillator(), cg = ac.createGain(); o.frequency.value = f; a.gain.value = .5; m.frequency.value = n; mg.gain.value = .5; m.connect(mg); mg.connect(a.gain); b.gain.value = .5; c.frequency.value = l; cg.gain.value = .5; c.connect(cg); cg.connect(b.gain); o.connect(a); a.connect(b); b.connect(tp); o.start(); m.start(); c.start(); S_.push(o, m, c); } nen.push({ g, s: S_, m: .012 }); continue; }
      const [lo, hi, m, f, sau] = k, s = ac.createBufferSource(), h = ac.createBiquadFilter(), l = ac.createBiquadFilter(), o = ac.createOscillator(), og = ac.createGain(); s.buffer = trang; s.loop = true; h.type = 'highpass'; h.frequency.value = lo; l.type = 'lowpass'; l.frequency.value = hi; tp.gain.value = 1 - sau * .5; og.gain.value = sau * .5; o.frequency.value = f; o.connect(og); og.connect(tp.gain); s.connect(h); h.connect(l); l.connect(tp); s.start(0, Math.random() * 2); o.start(); nen.push({ g, s: [s, o], m }); } }
  function dang(v) { if (!cach('nen', 70)) return; const t = ac.currentTime; for (const n of nen) { const p = n.g.gain; p.cancelScheduledValues(t); p.setTargetAtTime(n.m * Math.min(1, .35 + v), t, .25); p.setTargetAtTime(0, t + .9, 1.5); } }

  // Tiếng gắn với đồ vật: so trạng thái trước và sau mỗi bước chuyển động
  const moi = (o, k, dk) => { const c = o['_' + k]; o['_' + k] = dk; return dk && !c; }, X = o => o.x / W;
  const XEM = {
    'rung-thu'(c) { for (const b of c.chim) if (moi(b, 'a', b.bay)) chim(X(b), .04); for (const s of c.soc) if (s.v && cach('soc', 75)) on({ x: X(s), g: .05, d: .05, lo: 1500, hi: 6000 }); },
    'bo-cong-anh'(c) { for (const b of c.en) if (moi(b, 'a', b.bay)) chim(X(b), .025, 4); const n = c.bay.length; if (n > (c._n || 0) && cach('hat', 85)) { const p = c.bay[n - 1]; thuytinh(not(79, Math.floor(rnd(0, 8))), X(p), .036); } c._n = n; },
    'dom-dom'(c) { for (const d of c.d) if (moi(d, 'a', d.T > 0) && cach('dom', 110)) thuytinh(not(72, Math.floor(rnd(0, 10))), X(d), .032); if (moi(c.cu, 'a', c.cu.T > 0)) for (const t of [0, .55]) luot([[0, 330], [.12, 390], [.42, 345]], { x: X(c.cu), g: .07, a: .06, tre: t, v: .7 }); if (moi(c.tr, 'a', c.tr.T > 0)) [4, 5, 7, 6, 5, 3, 4].forEach((k, i) => { const f = hz(not(67, k)); luot([[0, f * .97], [.07, f], [.3, f * 1.006], [.46, f]], { x: X(c.tr), g: .045, a: .06, tre: i * .42, v: .7, loai: 'triangle' }); }); if (moi(c.sb, 'a', c.sb.l.length > (c.sb._l || 0))) vut(.5); c.sb._l = c.sb.l.length; },
    'den-long'(c) { for (const l of c.den) if (moi(l, 'a', l.T > 0) && cach('den', 60)) chuong(not(l.s > S * .05 ? 67 : 79, l.m + (l.k % 2) * 2), X(l), l.s > S * .05 ? .06 : .028); const n = c.troi.length; if (n > (c._n || 0)) { giot(X(c.troi[n - 1]), .13); chuong(not(74, Math.floor(rnd(0, 5))), X(c.troi[n - 1]), .025, .08); } c._n = n; if (moi(c.th, 'a', c.th.T > 0)) for (const t of [0, .5]) on({ x: X(c.th), g: .07, d: .45, a: .15, lo: 250, hi: 1100, tre: t }); const m = c.troi2.length; if (m > (c._m || 0)) on({ g: .06, d: 1.1, a: .35, lo: 150, hi: 900 }); c._m = m; },
    'cua-so-mua'(c) { for (const g of c.g) if (moi(g, 'a', g.on) && cach('giot', 90)) giot(X(g), .05, 1.5); for (const h of c.ch) if (moi(h, 'a', Math.abs(h.v) > .35) && cach('gio' + h.i, 260)) chuong(not(81, h.i + 2), .87, .05); if (moi(c.nen2, 'a', c.nen2.T > 0)) on({ x: .6, g: .09, d: .5, a: .03, lo: 700, hi: 5000, den: 900 }); const m = c.m; if (m.T > 0 && cach('meo', 950)) for (let i = 0; i < 22; i++) on({ x: .44, g: .11 * Math.sin((i + 1) / 23 * Math.PI), d: .036, lo: 50, hi: 260, tre: i * .04, v: 0 }); },
    'bien-dem'(c) { const n = c.heo.length; if (n > (c._n || 0)) { const h = c.heo[n - 1]; luot([[0, 1500], [.12, 2900], [.24, 2100], [.42, 3300]], { x: X(h), g: .028, a: .03, v: .8 }); on({ x: X(h), g: .12, d: .5, lo: 400, hi: 5000, den: 700 }); } c._n = n; const t = c.tung.length; if (t > (c._t || 0) + 10) on({ x: X(c.tung[t - 1]), g: .16, d: .7, lo: 300, hi: 6000, den: 600 }); c._t = t; if (moi(c, 'hai', c.hd > 0)) for (const m of [41, 48]) not1(m, { x: .87, g: .06, d: 2.6, a: .35, am: [[1, 1, 1], [2, .5, 1], [3, .2, 1.2]], v: .8 }); if (moi(c.sb, 'a', c.sb.l.length > (c.sb._l || 0))) vut(.4); c.sb._l = c.sb.l.length; const k = c.chan.length; if (k > (c._c || 0)) on({ x: X(c.chan[k - 1]), g: .06, d: .13, a: .02, lo: 300, hi: 1800 }); c._c = k; },
    'vuon-dao'(c) { for (const h of c.hoa) if (moi(h, 'a', h.b > .12) && c._s && cach('hoa', 65)) tranh(not(62, Math.floor((1 - h.y / H * 2) * 9 + 2 + rnd(0, 2))), X(h), .06); c._s = 1; for (const b of c.en) if (moi(b, 'a', b.bay)) chim(X(b), .025, 4); for (const l of c.dl) if (moi(l, 'a', l.T > 0)) chuong(l.o < 0 ? 74 : 79, c.gx / W, .05); },
    'troi-sao'(c) { for (const q of c.ch) if (moi(q, 'a', q.T > 0) && q.L < .1) q.P.forEach((p, i) => thuytinh(not(69, [0, 2, 4, 5, 7, 8, 9, 10, 9, 7, 5, 4, 2, 0][i % 14]), X({ x: p[0] }), .02, i / q.P.length * 1.05)); for (const s of c.sao) if (moi(s, 'a', s.L > .8) && cach('sao', 130)) thuytinh(not(84, Math.floor(rnd(0, 7))), X(s), .014); if (moi(c.sb, 'a', c.sb.l.length > (c.sb._l || 0))) vut(.5); c.sb._l = c.sb.l.length; if (c.FT > 0 && Math.random() < .22) on({ x: .5, g: rnd(.02, .08), d: rnd(.015, .05), a: .001, lo: 900, hi: 7000 }); },
    'oai-huong'(c) { for (const k of c.kc) if (moi(k, 'a', k.T > 0)) on({ x: X(k), g: .13, d: 1.5, a: .12, lo: 120, hi: 1500, den: 400 }); for (const b of c.en) if (moi(b, 'a', b.bay)) chim(X(b), .02, 3); } };
  // Tiếng gắn với đường đi của tay
  const CHAM = {
    'rung-thu'(c, x, y, d) { if (y > c.HZ) { if (cach('dat', 55)) for (let i = 0; i < 2; i++) on({ x: x / W, g: rnd(.05, .13), d: rnd(.03, .09), a: .002, lo: 700, hi: 5000, tre: rnd(0, .05) }); } else if (cach('la', 70)) on({ x: x / W, g: rnd(.04, .12), d: rnd(.05, .16), a: .012, lo: 2400, hi: 9000 }); },
    'cua-so-mua'(c, x, y, d) { if (y < H * .87 && cach('lau', 110)) on({ x: x / W, g: Math.min(.09, .03 + d / S), d: .2, a: .06, lo: 500, hi: 1900 }); },
    'bien-dem'(c, x, y, d) { if (y > c.HZ && y < c.bo(x) && cach('song', 150)) { thuytinh(not(76, Math.floor(rnd(0, 9))), x / W, .02); on({ x: x / W, g: .05, d: .4, a: .12, lo: 300, hi: 1600 }); } },
    'den-long'(c, x, y, d) { if (y > c.WL && cach('nuoc', 260)) giot(x / W, .04, .8); },
    'oai-huong'(c, x, y, d) { if (y > H * .6) { const k = Math.floor(x / W * 13); if (k !== nho.oai && cach('dan', 60)) { nho.oai = k; tranh(not(60, k), x / W, .055); } } },
    'bo-cong-anh'(c, x, y, d) { if (y > H * .75 && cach('co', 120)) on({ x: x / W, g: .03, d: .2, a: .05, lo: 1500, hi: 5000 }); } };

  const nut = () => document.getElementById('loa');
  function capNhat() { const b = nut(), k = !!chay(); b.classList.toggle('bat', k); b.classList.toggle('moi', !daMo && muon); b.setAttribute('aria-pressed', k); b.setAttribute('aria-label', k ? 'Tắt tiếng' : 'Bật tiếng'); }
  async function mo() { // trình duyệt chỉ cho phát tiếng sau một cú bấm
    if (!muon) return; if (!ac) { try { dung(); } catch (e) { return; } } if (ac.state !== 'running') { try { await ac.resume(); } catch (e) { return; } } if (ac.state !== 'running') return;
    if (!daMo) { daMo = true; if (canhId) moNen(canhId); ra.gain.setTargetAtTime(2.3, ac.currentTime, .2); } capNhat(); }
  const thuc = () => { nghi = performance.now(); if (daMo && muon && ac.state === 'suspended' && !document.hidden) ac.resume().then(capNhat); };
  setInterval(() => { if (daMo && ac.state === 'running' && performance.now() - nghi > 15000) ac.suspend(); }, 3000); // nghỉ hẳn khi không ai chạm
  document.addEventListener('visibilitychange', () => { if (daMo && document.hidden) ac.suspend(); });
  return {
    mo, capNhat,
    nut() { if (chay() || (daMo && muon)) { muon = false; ac.suspend().then(capNhat); } else { muon = true; if (daMo) ac.resume().then(capNhat); else mo(); } try { localStorage.setItem('tinh-lang-tieng', muon ? '1' : '0'); } catch (e) {} nghi = performance.now(); capNhat(); },
    canh(id) { canhId = id; if (daMo) moNen(id); },
    cham(c, x, y, d) { thuc(); if (!chay()) return; dang(d / S * 6); const f = CHAM[c.id]; if (f) f(c, x, y, d); },
    bam(c, x, y) { thuc(); if (!chay()) return; dang(1); if (c.id === 'rung-thu') for (let i = 0; i < 12; i++) on({ x: x / W, g: rnd(.03, .1), d: rnd(.05, .2), a: .01, lo: 1800, hi: 9000, tre: rnd(0, .45) }); },
    xem(c) { if (!chay()) return; const f = XEM[c.id]; if (f) f(c); },
    ho(x, a, bay) { thuc(); if (!chay()) return; dang(a * .5); if (bay) { for (let i = 0; i < 5; i++) on({ x, g: .035, d: .13, a: .04, lo: 250, hi: 1200, tre: i * .17 }); } else if (a > 1 || cach('ho', 230)) giot(x, a > 1 ? .2 : .05 + a * .05, a > 1 ? .7 : 1); },
    _ac: () => [ac, ra] };
})();
