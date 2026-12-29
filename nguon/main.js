/* ========== Chuyển cảnh và vòng lặp ========== */
const nav = document.getElementById('menu'), goi = document.getElementById('goi'), khung = document.getElementById('ho');
CANH.unshift({ id: 'ho-som', ten: 'Hồ sớm', ho: true });
let canh = null, raf = 0, last = 0, px = null, py = 0;
function kich() { S = Math.min(H, W * 1.25); }
function ve() { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = 1; canh.draw(); }
function tick(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; const on = canh.step(dt); Am.xem(canh); ve(); raf = on ? requestAnimationFrame(tick) : 0; } // lặng hẳn thì dừng
function thuc() { if (!raf && canh && !canh.ho) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function dung() { cancelAnimationFrame(raf); raf = 0; px = null; W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); kich(); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (canh && !canh.ho) { canh.init(); ve(); } }
const ten = document.getElementById('ten'), ds = document.getElementById('ds');
const moDs = on => { ds.hidden = !on; ten.setAttribute('aria-expanded', on); };
const nut = CANH.map(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c.ten; b.onclick = () => { moDs(false); mo(c.id); }; ds.append(b); return b; });
const ke = k => { moDs(false); mo(CANH[(CANH.indexOf(dich) + k + CANH.length) % CANH.length].id); };
document.getElementById('truoc').onclick = () => ke(-1); document.getElementById('sau').onclick = () => ke(1); ten.onclick = () => moDs(ds.hidden);
let dich = null;
let doi = 0;
function mo(id) { const c = CANH.find(c => c.id === id) || CANH[0]; if (c === dich) return; dich = c; ten.textContent = c.ten; const lan = ++doi, first = !canh;
  document.body.classList.add('chuyen'); nut.forEach((b, i) => { const on = CANH[i] === c; on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  try { history.replaceState(null, '', '#' + c.id); } catch (e) {}
  setTimeout(() => { if (lan !== doi) return; canh = c; Am.canh(c.id); khung.replaceChildren(); cv.hidden = !!c.ho; goi.hidden = !!c.ho;
    if (c.ho) { cancelAnimationFrame(raf); raf = 0; const f = document.createElement('iframe'); f.title = 'Hồ nước tĩnh lặng'; f.srcdoc = HO_NUOC; khung.append(f); }
    else { goi.textContent = c.goi; goi.classList.remove('an'); cv.setAttribute('aria-label', c.nhan); dung(); }
    requestAnimationFrame(() => document.body.classList.remove('chuyen')); }, first ? 0 : 450); }
cv.addEventListener('pointermove', e => { if (!canh || canh.ho) return; const x = e.clientX, y = e.clientY; if (px === null) { px = x; py = y; return; } const dx = x - px, dy = y - py, d = Math.hypot(dx, dy); if (d < 3) return; px = x; py = y; canh.move(x, y, dx, dy, d); Am.cham(canh, x, y, d); goi.classList.add('an'); thuc(); });
cv.addEventListener('pointerleave', () => { px = null; }); cv.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') px = null; });
cv.addEventListener('pointerdown', e => { moDs(false); if (!canh || canh.ho) return; px = e.clientX; py = e.clientY; canh.down(px, py); Am.bam(canh, px, py); goi.classList.add('an'); thuc(); });
addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) ke(k); if (e.key === 'Escape') moDs(false); });
addEventListener('hashchange', () => mo(location.hash.slice(1)));
document.getElementById('loa').onclick = e => { e.stopPropagation(); Am.nut(); }; Am.capNhat();
for (const k of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(k, e => { if (!e.target.closest || !e.target.closest('#loa')) Am.mo(); }, true);
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(dung, 120); });
mo(location.hash.slice(1) || 'rung-thu');
