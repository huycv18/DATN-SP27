// Cổng kiểm giao diện (GIAO-DIEN.md "Trang xem mẫu và cổng kiểm"). Chỉ chạy trong trình duyệt.
// kiemPhanTu(goc) trả danh sách lỗi của thứ đang dựng trong goc (khung 1920 x 1080, có thể đang phóng).
import { CO } from './mau.mjs';

const MA_NOI_BO = /(RES-|SMP-|TOL-|KH0|UI-|HUD-)/;
const NHO_NHAT = 20;

const hienRa = (e) => {
  const s = getComputedStyle(e);
  return s.display !== 'none' && s.visibility !== 'hidden';
};

// Cắt khung chữ theo vùng cuộn chứa nó: phần cuộn khuất không tính là đè hay tràn.
function cat(r, phanTu, goc) {
  let { left, top, right, bottom } = r;
  for (let p = phanTu; p && p !== goc; p = p.parentElement) {
    if (!p.dataset?.cuon) continue;
    const k = p.getBoundingClientRect();
    left = Math.max(left, k.left); top = Math.max(top, k.top); right = Math.min(right, k.right); bottom = Math.min(bottom, k.bottom);
  }
  return right - left > 0.5 && bottom - top > 0.5 ? { left, top, right, bottom } : null;
}

const coCuon = (e, goc) => { for (let p = e; p && p !== goc; p = p.parentElement) if (p.dataset?.cuon) return true; return false; };

export function kiemPhanTu(goc) {
  const loi = [];
  const khung = goc.getBoundingClientRect();
  // Hộp xác nhận che màn dưới: chỉ xét lớp trên cùng.
  const tren = goc.querySelector('.ui-hop') ?? goc;
  const doan = [];
  const di = document.createTreeWalker(tren, NodeFilter.SHOW_TEXT);
  for (let n = di.nextNode(); n; n = di.nextNode()) {
    const chu = n.textContent.trim();
    const cha = n.parentElement;
    if (!chu || !hienRa(cha) || cha.closest('style')) continue;
    const co = parseFloat(getComputedStyle(cha).fontSize);
    if (co < NHO_NHAT) loi.push(`chữ ${co}px dưới ${NHO_NHAT}px: "${chu}"`);
    if (MA_NOI_BO.test(chu)) loi.push(`lộ mã nội bộ: "${chu}"`);
    if (/\[object |\bundefined\b|\bNaN\b/.test(chu)) loi.push(`chữ lỗi: "${chu.slice(0, 60)}"`);
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const k of r.getClientRects()) {
      const c = cat(k, cha, goc);
      if (!c) continue;
      if (!coCuon(cha, goc) && (c.left < khung.left - 1 || c.right > khung.right + 1 || c.top < khung.top - 1 || c.bottom > khung.bottom + 1)) loi.push(`chữ ra ngoài khung: "${chu}"`);
      doan.push({ c, n, chu });
    }
  }
  for (const e of tren.querySelectorAll('*')) {
    if (!hienRa(e) || !e.textContent.trim()) continue;
    if (e.matches('.ui-hud-o, .ui-hud-slot, .ui-o-deo, .ui-nguoi-deo')) continue; // hình ô dụng cụ chủ ý tràn ra ngoài hộp 14 px
    const s = getComputedStyle(e);
    const cuonDoc = !!e.dataset.cuon;
    if (e.clientWidth && e.scrollWidth - e.clientWidth > 1) loi.push(`tràn ngang (${e.className || e.tagName}): "${e.textContent.trim().slice(0, 40)}"`);
    if (!cuonDoc && s.overflowY !== 'visible' && e.clientHeight && e.scrollHeight - e.clientHeight > 1) loi.push(`bị cắt dọc (${e.className || e.tagName}): "${e.textContent.trim().slice(0, 40)}"`);
  }
  // Phần tử bị bóp: chữ lòi ra khỏi ô chứa nó.
  for (const d of doan) {
    const o = d.n.parentElement.closest('button, .ui-hang, .ui-the, .ui-panel, .ui-hop, .ui-o-tb');
    if (!o || o.matches('.ui-o-deo') || coCuon(d.n.parentElement, o)) continue; // tên dụng cụ ở Cửa khí nằm dưới ô
    const k = o.getBoundingClientRect();
    if (d.c.left < k.left - 1 || d.c.right > k.right + 1 || d.c.top < k.top - 1 || d.c.bottom > k.bottom + 1) loi.push(`chữ lòi khỏi ô: "${d.chu}"`);
  }
  for (let i = 0; i < doan.length; i++) {
    for (let j = i + 1; j < doan.length; j++) {
      const a = doan[i];
      const b = doan[j];
      if (a.n === b.n) continue;
      const w = Math.min(a.c.right, b.c.right) - Math.max(a.c.left, b.c.left);
      const h = Math.min(a.c.bottom, b.c.bottom) - Math.max(a.c.top, b.c.top);
      // Dòng liền nhau chạm mép khung chữ một hai px không tính là đè.
      if (w > 2 && h > (Math.min(a.c.bottom - a.c.top, b.c.bottom - b.c.top)) * 0.25) loi.push(`chữ đè nhau: "${a.chu}" và "${b.chu}"`);
    }
  }
  const chinh = [...tren.querySelectorAll('.ui-nut.chinh')].filter(hienRa);
  if (chinh.length > 1) loi.push(`${chinh.length} nút chính`);
  for (const b of tren.querySelectorAll('.ui-nut:disabled')) {
    if (!b.parentElement.querySelector('.ui-ly-do')?.textContent.trim()) loi.push(`nút tắt không có lý do: "${b.textContent.trim()}"`);
  }
  for (const i of tren.querySelectorAll('[placeholder], [title]')) {
    const chu = `${i.getAttribute('placeholder') ?? ''} ${i.getAttribute('title') ?? ''}`;
    if (MA_NOI_BO.test(chu)) loi.push(`lộ mã nội bộ: "${chu.trim()}"`);
  }
  loi.push(...kiemBao(goc), ...kiemThanh(goc));
  return [...new Set(loi)];
}

// Thanh chỉ dẫn nằm ở lớp riêng, nên phải so riêng với mọi hộp và chữ quanh nó.
function kiemThanh(goc) {
  const t = goc.querySelector('.ui-chi-dan');
  if (!t || !hienRa(t)) return [];
  const b = t.getBoundingClientRect();
  const loi = [];
  for (const e of goc.querySelectorAll('.ui-panel, .ui-hop, .ui-cargo, button, h1, .ui-cang-goi, .ui-phong .the, [class^="ui-hud-"]')) {
    if (!hienRa(e) || !e.textContent.trim() || e.classList.contains('ui-phong') || e.matches('.ui-hud-man, .ui-hud-duoi, .ui-hud-o')) continue;
    const k = e.getBoundingClientRect();
    if (Math.min(b.right, k.right) - Math.max(b.left, k.left) > 1 && Math.min(b.bottom, k.bottom) - Math.max(b.top, k.top) > 1) loi.push(`thanh chỉ dẫn đè lên ${e.className || e.tagName}: "${e.textContent.trim().slice(0, 30)}"`);
  }
  return loi;
}

// Dòng báo nằm trong lề (màn đầy 3%) và không che panel, nút, ô nhập hay thẻ HUD.
function kiemBao(goc) {
  const bao = goc.querySelector('.ui-bao');
  if (!bao || !hienRa(bao)) return [];
  const khung = goc.getBoundingClientRect();
  const tiLe = khung.width / CO.rong;
  const b = bao.getBoundingClientRect();
  const loi = [];
  if (b.left < khung.left + CO.leNgang * tiLe - 1 || b.right > khung.right - CO.leNgang * tiLe + 1
    || b.top < khung.top + CO.leDoc * tiLe - 1 || b.bottom > khung.bottom - CO.leDoc * tiLe + 1) loi.push('dòng báo ra ngoài lề');
  for (const e of goc.querySelectorAll('.ui-panel, .ui-hop, .ui-cargo, button, input, .ui-hud-the, .ui-o-tb')) {
    if (!hienRa(e)) continue;
    const k = (e.querySelector('.o') ?? e).getBoundingClientRect(); // khoang trên tranh trạm: nút phủ cả màn, chỉ tính dấu và thẻ tên
    if (Math.min(b.right, k.right) - Math.max(b.left, k.left) > 1 && Math.min(b.bottom, k.bottom) - Math.max(b.top, k.top) > 1) {
      loi.push(`dòng báo đè lên ${e.className || e.tagName}: "${e.textContent.trim().slice(0, 30)}"`);
    }
  }
  return loi;
}
