/* ========== ĐẾM LƯỢT XEM VÀ TƯƠNG TÁC (GoatCounter, không cookie) ==========
   MA là mã đăng ký ở goatcounter.com, ví dụ 'tinhlang' cho tinhlang.goatcounter.com. Để trống thì không đếm gì.
   Mở trang với ?toi để thiết bị này không bị đếm, ?dem để đếm lại. */
const MA = 'tinhlang10canh';
const Dem = (() => {
  const q = new URLSearchParams(location.search), da = new Set(), cho = []; let ban = false, giay = 0;
  if (q.has('toi') || q.has('dem')) { const toi = q.has('toi'); let ok = true; try { toi ? localStorage.setItem('skipgc', 't') : localStorage.removeItem('skipgc'); } catch (e) { ok = false; }
    history.replaceState(null, '', location.pathname + location.hash); const p = document.createElement('p'); p.id = 'bao'; p.setAttribute('role', 'status'); p.textContent = !ok ? 'Trình duyệt này không lưu được lựa chọn' : toi ? 'Đã nhớ: lượt xem từ trình duyệt này sẽ không được đếm' : 'Lượt xem từ trình duyệt này sẽ được đếm lại'; document.body.append(p); setTimeout(() => p.remove(), 7000); }
  if (MA) { window.goatcounter = { endpoint: 'https://' + MA + '.goatcounter.com/count', path: () => location.pathname, no_events: true }; const s = document.createElement('script'); s.async = true; s.src = 'dem-luot.js'; s.onload = () => { ban = true; }; document.head.append(s); }
  function ghi(ma, ten) { if (!MA || da.has(ma)) return; da.add(ma); cho.push([ma, ten]); } // mỗi việc chỉ đếm một lần trong một lượt xem
  if (MA) { setInterval(() => { if (ban && cho.length) { const [path, title] = cho.shift(); window.goatcounter.count({ path, title, event: true }); } }, 700); // gửi giãn nhịp
    setInterval(() => { if (document.hidden) return; giay++; if (giay === 30) ghi('o-lai-30-giay', 'Ở lại 30 giây'); if (giay === 60) ghi('o-lai-1-phut', 'Ở lại 1 phút'); if (giay === 180) ghi('o-lai-3-phut', 'Ở lại 3 phút'); }, 1000); }
  return { ghi };
})();
