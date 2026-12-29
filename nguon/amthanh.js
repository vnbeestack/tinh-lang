/* ========== ÂM THANH THIÊN NHIÊN ==========
   Bản thu thật, để trong thư mục tieng/. Để yên thì im lặng; chạm vào thì tiếng dâng lên, buông tay thì lặng dần. */
const Am = window.Am = (() => {
  const V = {"chim": 30.0, "de": 20.0, "suoi": 20.0, "gio-cay": 28.0, "gio": 34.0, "song": 42.0, "dem-lang": 24.0, "mua": 26.0, "ong": 16.0, "lua": 30.0, "meo": 26.0}, C = {"la":[[0.0,0.42],[0.54,0.42],[1.08,0.42],[1.62,0.42],[2.16,0.42],[2.7,0.42],[3.24,0.42],[3.78,0.42],[4.32,0.42],[4.86,0.42],[5.4,0.42],[5.94,0.42],[6.48,0.42],[7.02,0.42],[7.56,0.42],[8.1,0.42],[8.64,0.42],[9.18,0.42]],"soi":[[0.0,0.3],[0.42,0.3],[0.84,0.3],[1.26,0.3],[1.68,0.3],[2.1,0.3],[2.52,0.3],[2.94,0.3],[3.36,0.3],[3.78,0.3],[4.2,0.3],[4.62,0.3]],"giot":[[0.0,0.6],[0.72,0.6],[1.44,0.6],[2.16,0.6],[2.88,0.6],[3.6,0.6],[4.32,0.6],[5.04,0.6],[5.76,0.6],[6.48,0.6],[7.2,0.6],[7.92,0.6]],"chuong":[[0.0,2.6],[2.72,2.6],[5.44,2.6],[8.16,2.6],[10.88,2.6],[13.6,2.6],[16.32,2.6],[19.04,2.6],[21.76,2.6],[24.48,2.6],[27.2,2.6],[29.92,2.6]],"ech":[[0.0,0.9],[1.02,0.9],[2.04,0.9],[3.06,0.9],[4.08,0.9],[5.1,0.9],[6.12,0.9],[7.14,0.9]],"cheo":[[0.0,1.1],[1.22,1.1],[2.44,1.1],[3.66,1.1],[4.88,1.1],[6.1,1.1],[7.32,1.1],[8.54,0.97]],"cu":[[0.0,3.0],[3.125,2.9]],"sam":[[0.0,14]],"ca-voi":[[0.0,7]]}; // độ dài vòng lặp; chỗ cắt [bắt đầu, dài] của tiếng ngắn
  // tiếng nền từng cảnh: [bản thu, độ lớn]
  const NEN = { 'ho-som': [['suoi', .3], ['chim', .5]], 'rung-thu': [['gio-cay', .8], ['chim', .5]], 'bo-cong-anh': [['gio', 1], ['chim', .4]], 'dom-dom': [['de', 1]], 'den-long': [['dem-lang', .9], ['suoi', .22]],
    'cua-so-mua': [['mua', .9]], 'bien-dem': [['song', 1.3]], 'vuon-dao': [['chim', .85], ['gio-cay', .3]], 'troi-sao': [['de', .55]], 'oai-huong': [['ong', .45], ['gio', .5], ['chim', .45]] };
  // tiếng chỉ có khi chạm đúng vật
  const RIENG = { 'cua-so-mua': ['meo'], 'troi-sao': ['lua'] };
  const NGAN = { 'ho-som': ['giot', 'cheo', 'ech'], 'rung-thu': ['la'], 'bo-cong-anh': ['la'], 'dom-dom': ['ech', 'cu'], 'den-long': ['chuong', 'giot', 'cheo'], 'cua-so-mua': ['giot', 'chuong', 'sam'], 'bien-dem': ['cheo', 'soi', 'ca-voi'], 'vuon-dao': ['chuong', 'la'], 'troi-sao': ['cu', 'chuong'], 'oai-huong': ['la'] };
  let ac = null, ra, canhId = '', nen = {}, nghi = 0, daMo = false, muon = true, lan = 0, vuaMo = -1e9, cam = null;
  try { muon = localStorage.getItem('tinh-lang-tat-tieng') !== '1'; } catch (e) {} // mặc định có tiếng, ai tắt thì nhớ
  const kho = {}, nho = {}, cuoi = {}, rnd = (a, b) => a + Math.random() * (b - a);
  const cach = (k, ms) => { const t = performance.now(); if (t - (nho[k] || -1e9) < ms) return false; nho[k] = t; return true; };
  const chay = () => ac && muon && ac.state === 'running';
  const tai = n => kho[n] || (kho[n] = fetch('tieng/' + n + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, loi) => ac.decodeAudioData(b, ok, loi))).then(b => (kho[n].b = b)).catch(() => { delete kho[n]; }));
  function dung() { ac = new (window.AudioContext || window.webkitAudioContext)(); const n = ac.createDynamicsCompressor(); n.threshold.value = -14; n.knee.value = 10; n.ratio.value = 9; n.release.value = .25; n.connect(ac.destination); ra = ac.createGain(); ra.gain.value = 3; ra.connect(n); }
  const loa = (nut, x) => { if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, (x - .5) * 1.5)); nut.connect(p); p.connect(ra); } else nut.connect(ra); };
  // Phát một đoạn ngắn, chọn ngẫu nhiên và hơi lệch cao độ để không lặp lại y hệt
  function phat(n, x = .5, g = .3, o = {}) { const b = kho[n] && kho[n].b; if (!b) return; const c = C[n]; let i = Math.floor(Math.random() * c.length); if (i === cuoi[n]) i = (i + 1) % c.length; cuoi[n] = i; const s = ac.createBufferSource(), e = ac.createGain(), t = ac.currentTime + (o.tre || 0); s.buffer = b; s.playbackRate.value = (o.cao || 1) * rnd(.93, 1.07); e.gain.value = g; let d = e; s.connect(e); if (o.toi) { d = ac.createBiquadFilter(); d.type = 'lowpass'; d.frequency.value = o.toi; e.connect(d); } loa(d, x); s.start(t, c[i][0] + .025, c[i][1]); }
  function tatNen() { const t = ac.currentTime; for (const k in nen) { const n = nen[k]; n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, .35); n.s.stop(t + 2.2); } nen = {}; }
  async function moNen(id) { tatNen(); const l = ++lan; (NGAN[id] || []).forEach(tai);
    for (const [n, m] of [...(NEN[id] || []), ...(RIENG[id] || []).map(n => [n, 0])]) tai(n).then(() => { if (l !== lan || !kho[n] || nen[n]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = kho[n].b; s.loop = true; s.loopStart = 1; s.loopEnd = 1 + V[n]; g.gain.value = 0; s.connect(g); g.connect(ra); s.start(0, 1 + Math.random() * (V[n] - 1)); nen[n] = { s, g, m }; if (performance.now() - Math.max(nghi, vuaMo) < (vuaMo > nghi - 300 ? 12000 : 1500)) dang(1, true); }); }
  // Dâng nhanh, giữ một lúc, rồi lặng rất từ từ như gió ngừng
  function dang(v, ep) { if (!ep && !cach('nen', 90)) return; const t = ac.currentTime; for (const k in nen) { const n = nen[k], p = n.g.gain; if (!n.m) continue; p.cancelScheduledValues(t); p.setTargetAtTime(n.m * Math.min(1, .55 + v * .6), t, .55); p.setTargetAtTime(0, t + 2.6, 1.9); } }
  function giu(k, m, on) { const n = nen[k]; if (!n || n.on === on) return; n.on = on; const p = n.g.gain, t = ac.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(on ? m : 0, t, on ? .4 : 1.1); }
  // Tiếng lửa đốt khinh khí cầu: lấy từ bản thu gió, mở rộng dải cao
  function lua(x) { const b = kho['gio-cay'] && kho['gio-cay'].b; if (!b) return; const s = ac.createBufferSource(), e = ac.createGain(), f = ac.createBiquadFilter(), t = ac.currentTime; s.buffer = b; s.playbackRate.value = .55; f.type = 'lowpass'; f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(350, t + 1.7); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.55, t + .15); e.gain.setValueAtTime(.55, t + .7); e.gain.exponentialRampToValueAtTime(.001, t + 1.8); s.connect(f); f.connect(e); loa(e, x); s.start(t, rnd(1, 20)); s.stop(t + 1.9); }

  const moi = (o, k, dk) => { const c = o['_' + k]; o['_' + k] = dk; return dk && !c; }, X = o => o.x / W;
  const XEM = { // so trạng thái trước và sau mỗi bước chuyển động
    'rung-thu'(c) { for (const s of c.soc) if (s.v > S * .06 && cach('soc', 130)) phat('la', X(s), .22, { cao: 1.35 }); },
    'bo-cong-anh'(c) { const n = c.bay.length; if (n > (c._n || 0) && cach('hat', 160)) phat('la', X(c.bay[n - 1]), .07, { cao: 1.4 }); c._n = n; },
    'dom-dom'(c) { if (moi(c.cu, 'a', c.cu.T > 0) && cach('cu', 2500)) phat('cu', X(c.cu), .32); if (moi(c.tr, 'a', c.tr.T > 0)) phat('ech', X(c.tr), .3); },
    'den-long'(c) { for (const l of c.den) if (moi(l, 'a', l.T > 0) && cach('den', 170)) phat('chuong', X(l), l.s > S * .05 ? .3 : .13); const n = c.troi.length; if (n > (c._n || 0)) phat('giot', X(c.troi[n - 1]), .5, { cao: .8 }); c._n = n; if (moi(c.th, 'a', c.th.T > 0)) for (const t of [0, 1.5]) phat('cheo', X(c.th), .5, { tre: t }); },
    'cua-so-mua'(c) { for (const g of c.g) if (moi(g, 'a', g.on) && cach('giot', 190)) phat('giot', X(g), .3, { cao: 1.15 }); for (const h of c.ch) if (moi(h, 'a', Math.abs(h.v) > .35) && cach('gio', 700)) phat('chuong', .87, .5); giu('meo', .9, c.m.T > 0); },
    'bien-dem'(c) { const n = c.heo.length; if (n > (c._n || 0)) { phat('cheo', X(c.heo[n - 1]), .6); if (cach('voi', 9000)) phat('ca-voi', X(c.heo[n - 1]), .22, { tre: .6, cao: 1.5 }); } c._n = n; const t = c.tung.length; if (t > (c._t || 0) + 10) phat('cheo', X(c.tung[t - 1]), .9, { cao: .85 }); c._t = t; const k = c.chan.length; if (k > (c._c || 0)) phat('soi', X(c.chan[k - 1]), .3, { cao: .85, toi: 2600 }); c._c = k; },
    'vuon-dao'(c) { for (const l of c.dl) if (moi(l, 'a', l.T > 0)) phat('chuong', c.gx / W, .28); },
    'troi-sao'(c) { giu('lua', 1.1, c.FT > 0); for (const q of c.ch) if (moi(q, 'a', q.T > 0) && cach('chom', 500)) phat('chuong', X(q), .1, { toi: 3500 }); },
    'oai-huong'(c) { for (const k of c.kc) if (moi(k, 'a', k.T > 0)) lua(X(k)); } };
  const CHAM = { // theo đường đi của tay
    'rung-thu'(c, x, y, d) { if (y > c.HZ) { if (cach('dat', 150)) phat('la', x / W, Math.min(.8, .35 + d / S * 4)); } else if (cach('la', 230)) phat('la', x / W, .2, { cao: 1.25 }); },
    'bo-cong-anh'(c, x, y, d) { if (y > H * .72 && cach('co', 210)) phat('la', x / W, .14, { cao: 1.3, toi: 5000 }); },
    'dom-dom'(c, x, y) { if (y > H * .6 && cach('ech', 3800)) phat('ech', x / W, .3); },
    'den-long'(c, x, y) { if (y > c.WL && cach('nuoc', 420)) phat('cheo', x / W, .2); },
    'bien-dem'(c, x, y) { if (y > c.HZ && y < c.bo(x) && cach('nuoc', 480)) phat('cheo', x / W, .3); },
    'vuon-dao'(c, x, y) { if (y > c.HZ && cach('co', 230)) phat('la', x / W, .12, { cao: 1.3, toi: 4500 }); },
    'troi-sao'(c, x, y) { if (y < H * .6 && cach('cu2', 16000)) phat('cu', .85, .3, { tre: .8, toi: 1800 }); },
    'oai-huong'(c, x, y) { if (y > H * .58 && cach('co', 190)) phat('la', x / W, .2, { cao: 1.2, toi: 5500 }); } };

  const nut = () => document.getElementById('loa');
  function capNhat() { const b = nut(), k = daMo && muon; b.classList.toggle('bat', k); b.classList.toggle('moi', !k); b.setAttribute('aria-pressed', k); b.setAttribute('aria-label', k ? 'Tắt tiếng' : 'Bật tiếng'); }
  // iPhone coi tiếng của trang web như chuông nên tắt khi máy im lặng; xin phát như nhạc
  function nhuNhac() { try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch (e) {}
    if (!/iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent)) return; if (!cam) { const n = 4000, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), c = (o, t) => [...t].forEach((k, i) => { b[o + i] = k.charCodeAt(0); }); c(0, 'RIFF'); v.setUint32(4, 36 + n, true); c(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); c(36, 'data'); v.setUint32(40, n, true); cam = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); cam.loop = true; cam.setAttribute('playsinline', ''); } cam.play().catch(() => {}); }
  const ngung = () => { if (cam) cam.pause(); return ac.suspend(); };
  // Bấm loa xong mà vẫn im thì nói rõ vì sao
  function kiem() { const l = lan; setTimeout(() => { if (!muon || l !== lan) return; if (!daMo || ac.state !== 'running') bao('Trình duyệt chưa cho phát tiếng. Hãy bấm lại nút loa.'); else if (!Object.keys(nen).length) bao('Chưa tải được âm thanh. Hãy kiểm tra mạng rồi bấm lại nút loa.'); }, 7000); }
  async function mo() { // trình duyệt chỉ cho phát tiếng sau một cú bấm
    if (!muon) return; nhuNhac(); if (!ac) { try { dung(); } catch (e) { return; } } if (ac.state !== 'running') { try { await ac.resume(); } catch (e) { return; } } if (ac.state !== 'running') return;
    if (!daMo) { daMo = true; nghi = vuaMo = performance.now(); if (canhId) moNen(canhId); Dem.ghi('bat-tieng', 'Nghe có tiếng'); bao('Đang bật tiếng. Bấm nút loa để tắt.'); kiem(); } capNhat(); }
  const thuc = () => { nghi = performance.now(); if (daMo && muon && ac.state !== 'running' && !document.hidden) { if (cam) cam.play().catch(() => {}); ac.resume().then(capNhat); } };
  setInterval(() => { if (daMo && ac.state === 'running' && performance.now() - Math.max(nghi, vuaMo) > 25000) ngung(); }, 3000); // nghỉ hẳn khi không ai chạm
  document.addEventListener('visibilitychange', () => { if (daMo && document.hidden) ngung(); });
  return {
    mo, capNhat,
    nut() { if (daMo && muon) { muon = false; ngung().then(capNhat); bao('Đã tắt tiếng.', 2500); } else { muon = true;
      vuaMo = performance.now(); if (daMo) { nhuNhac(); ac.resume().then(() => { capNhat(); dang(1, true); }); } else mo(); } try { muon ? localStorage.removeItem('tinh-lang-tat-tieng') : localStorage.setItem('tinh-lang-tat-tieng', '1'); if (!muon) Dem.ghi('tat-tieng', 'Tắt tiếng'); } catch (e) {} nghi = performance.now(); capNhat(); },
    canh(id) { canhId = id; const c = CANH.find(c => c.id === id); Dem.ghi('xem-' + id, 'Xem cảnh: ' + c.ten); if (daMo) moNen(id); else if (muon) { try { if (!ac) dung(); [...(NEN[id] || []).map(n => n[0]), ...(NGAN[id] || [])].forEach(tai); } catch (e) {} mo(); } }, // tải sẵn để chạm là nghe ngay; trình duyệt nào cho phép thì kêu luôn
    cham(c, x, y, d) { Dem.ghi('cham-' + c.id, 'Chạm vào cảnh: ' + c.ten); thuc(); if (!chay()) return; dang(d / S * 6); const f = CHAM[c.id]; if (f) f(c, x, y, d); },
    bam(c, x, y) { thuc(); if (!chay()) return; dang(1); if (c.id === 'rung-thu') for (let i = 0; i < 4; i++) phat('la', x / W, .4, { tre: i * .13, cao: 1.1 }); if (c.id === 'cua-so-mua' && y < H * .85 && cach('sam', 20000)) phat('sam', .3, .26, { cao: .85, toi: 900 }); },
    xem(c) { if (!chay()) return; const f = XEM[c.id]; if (f) f(c); },
    ho(x, a, bay) { Dem.ghi('cham-ho-som', 'Chạm vào cảnh: Hồ sớm'); thuc(); if (!chay()) return; dang(a * .5); if (bay) for (let i = 0; i < 4; i++) phat('la', x, .1, { tre: i * .2, toi: 2200 }); else if (a > 1) { phat('cheo', x, .6); if (cach('ech', 7000)) phat('ech', 1 - x, .25, { tre: 1.4 }); } else if (cach('ho', 520)) phat('giot', x, .22 + a * .12, { cao: .85 }); },
    _ac: () => [ac, ra] };
})();
