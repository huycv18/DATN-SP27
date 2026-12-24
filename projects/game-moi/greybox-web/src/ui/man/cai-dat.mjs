// UI-51 Cài đặt, toàn màn hình (khung K4). Bản web chưa có âm và chưa đổi phím nên không có nhóm Âm thanh.
// Ba mục cũ đổi qua lam (tools), mục mới (độ sáng, khung hình, toàn màn hình) đổi thẳng ở đây rồi tự vẽ lại.
import { el, thanhDay, phimDay, congTac, dayO, thanhKeo } from '../bo.mjs';
import { bienCss, CO } from '../mau.mjs';
import { nenTranh, hinhMan } from '../hinh-vat.mjs';
import { CO_GIAO_DIEN, DO_SANG, MAC_DINH, datCaiDat, doSang, hienFps } from '../../data/cai-dat.mjs';
import { bangPhim, veLai, laFocus } from './chung.mjs';

export const id = 'cai-dat';

// Cỡ giao diện phóng chữ và nút. Lề, vị trí và canvas giữ nguyên, nên không màn nào lệch chỗ.
const PHONG_TO = /^--ui-co-(ten|panel|chu|phu|nho-nhat|nut)$/;
export function cssCoGiaoDien(he) {
  if (he === 1) return '';
  const ds = bienCss().split(';').map((s) => s.split(':')).filter(([k]) => PHONG_TO.test(k));
  return `.ui-goc{${ds.map(([k, v]) => `${k}:${Math.max(CO.nhoNhat, Math.round(parseFloat(v) * he))}px !important`).join(';')}}`;
}
export function apCoGiaoDien(he, doc = globalThis.document) {
  if (!doc) return;
  let s = doc.getElementById('ui-co-giao-dien');
  if (!s) {
    s = doc.createElement('style');
    s.id = 'ui-co-giao-dien';
    doc.head.append(s);
  }
  s.textContent = cssCoGiaoDien(he);
}

const NHOM = ['Hiển thị', 'Điều khiển', 'Trò chơi', 'Trợ năng'];
let nhom = 0;
let dang = null; // dòng đang chọn, cột phải và phím R đi theo
let tuHome = false;
/** Gọi ngay trước khi mở màn: nền theo chỗ mở, về nhóm đầu. */
export function moCaiDat(home) { tuHome = home; nhom = 0; dang = null; }

const chuTatBat = (v) => (v ? 'Bật' : 'Tắt');
const phanTram = (v) => `${Math.round(v * 100)}%`;
/** Ảnh xem trước độ sáng: 60 là nguyên, 0 nhân 0,7, 100 nhân 1,3 (ux-tung-man.md U2.17). */
export const heSoSang = (v) => (v <= 60 ? 0.7 + (0.3 * v) / 60 : 1 + (0.3 * (v - 60)) / 40);

function cacMuc(mo, lam, ve) {
  const doiMoi = (them) => { datCaiDat(them); ve(); };
  const doc = globalThis.document;
  const toan = mo.toanManHinh ?? !!doc?.fullscreenElement;
  const datToan = (bat) => {
    if (bat === !!doc?.fullscreenElement) return;
    (bat ? doc.documentElement.requestFullscreen() : doc.exitFullscreen())?.catch?.(() => {});
  };
  const sang = mo.doSang ?? doSang();
  return [
    [
      (mo.toanManHinh !== undefined || doc?.fullscreenEnabled) && { id: 'toan', phu: 'Màn hình', ten: 'Toàn màn hình', gia: toan, chu: chuTatBat, md: false, dat: datToan,
        ta: 'Phủ game kín màn hình. Tắt để chơi trong cửa sổ.' },
      { id: 'sang', phu: 'Màn hình', ten: 'Độ sáng', gia: sang, chu: (v) => `${v}%`, md: MAC_DINH.doSang, keo: DO_SANG,
        dat: (v) => doiMoi({ doSang: v }), datIm: (v) => datCaiDat({ doSang: v }),
        ta: 'Kéo tới khi vừa đủ nhìn thấy tảng đá ở góc tối. Khu Xa rất tối nên hãy chỉnh ở đây trước.' },
      { id: 'co', phu: 'Giao diện', ten: 'Cỡ giao diện', gia: mo.coGiaoDien, chu: phanTram, md: MAC_DINH.coGiaoDien, ds: CO_GIAO_DIEN, dat: (v) => lam.chonCo?.(v),
        ta: 'Phóng to hoặc thu nhỏ chữ và nút. Vị trí các khung giữ nguyên.' },
      { id: 'fps', phu: 'Giao diện', ten: 'Hiện số khung hình', gia: mo.hienFps ?? hienFps(), chu: chuTatBat, md: MAC_DINH.hienFps, dat: (v) => doiMoi({ hienFps: v }),
        ta: 'Hiện số khung hình mỗi giây ở góc trên phải.' },
    ].filter(Boolean),
    [],
    [{ id: 'goi-y', ten: 'Gợi ý cho người mới', gia: mo.goiY, chu: chuTatBat, md: MAC_DINH.goiY, dat: (v) => lam.chonGoiY?.(v),
      ta: 'Hiện một dòng chỉ cách làm khi gặp việc mới. Nhắc phím ở chỗ bấm thì luôn hiện.' }],
    [{ id: 'giam', ten: 'Giảm chuyển động', gia: mo.giamChuyenDong, chu: chuTatBat, md: MAC_DINH.giamChuyenDong, chuMd: 'Theo máy', dat: (v) => lam.chonGiam?.(v),
      ta: 'Bớt rung và chuyển động trôi trên màn. Nên bật nếu bạn dễ chóng mặt.' }],
  ];
}

function xemTruoc(m) {
  if (m.id === 'sang') {
    const anh = hinhMan('toi-di-dem', 'xem-truoc');
    if (anh) anh.style.filter = `brightness(${heSoSang(m.gia)})`;
    return anh;
  }
  if (m.id === 'goi-y') {
    const e = el('p', 'xem-goi-y', 'Giữ chuột trái để kéo mảnh vỡ.');
    if (!m.gia) e.style.opacity = '.3';
    return e;
  }
  return null;
}

function cotPhai(m) {
  if (!m) {
    return el('section', 'ui-panel phai', [el('h2', null, 'Bảng phím'), el('p', null, 'Các phím đang dùng. Bản này chưa đổi phím được.')]);
  }
  return el('section', 'ui-panel phai', [el('h2', null, m.ten), xemTruoc(m), el('p', null, m.ta), el('div', 'ui-phu', `Mặc định: ${m.chuMd ?? m.chu(m.md)}`)]);
}

export function dung(mo, lam = {}) {
  const n = mo.nhom ?? nhom;
  let goc = null;
  let phai = null;
  const ve = (khoa) => veLai(goc, dung(mo, lam), khoa ?? goc.ownerDocument.activeElement?.dataset?.khoa);
  const ds = cacMuc(mo, lam, ve)[n];
  const chon = () => ds.find((m) => m.id === dang) ?? ds[0];
  const veCotPhai = () => { const moi = cotPhai(chon()); phai.replaceWith(moi); phai = moi; };

  const dong = (m) => {
    let e;
    if (m.keo) {
      e = thanhKeo({ ten: m.ten, gia: m.gia, ...m.keo, chu: m.chu, khoa: m.id, dat: (v) => { m.gia = v; m.datIm(v); veCotPhai(); } });
    } else if (m.ds) {
      e = dayO({ ten: m.ten, ds: m.ds.map((v) => [v, m.chu(v)]), gia: m.gia, khoa: m.id, dat: m.dat });
    } else {
      e = congTac({ ten: m.ten, bat: m.gia, khoa: m.id, dat: (v) => { m.dat(v); if (m.id !== 'toan') ve(m.id); } });
    }
    const nhan = m.keo ? e.querySelector('input') : e;
    nhan.addEventListener('focus', () => { if (dang !== m.id) { dang = m.id; veCotPhai(); } });
    e.addEventListener('mouseenter', () => nhan.focus({ preventScroll: true }));
    if (m === ds[0]) laFocus(nhan);
    return e;
  };

  const hang = [];
  let phu = null;
  for (const m of ds) {
    if (m.phu && m.phu !== phu) hang.push(el('h3', null, phu = m.phu));
    hang.push(dong(m));
  }

  const doiNhom = (toi) => {
    nhom = (toi + NHOM.length) % NHOM.length;
    dang = null;
    veLai(goc, dung(mo, lam));
  };
  const veMacDinh = () => {
    const m = chon();
    if (!m) return;
    m.dat(m.md);
    if (m.id !== 'toan') ve(m.id);
  };

  phai = cotPhai(chon());
  goc = el('div', 'ui-k4 ui-cai-dat', [
    tuHome && nenTranh('nen-mo-dau', '57% 50%'),
    el('div', `phu-toi${tuHome ? ' dac' : ''}`),
    el('h1', null, 'Cài đặt'),
    el('nav', null, NHOM.map((ten, i) => {
      const b = el('button', `ui-muc${i === n ? ' dang-chon' : ''}`, ten);
      b.type = 'button';
      b.dataset.ngoai = '1';
      b.dataset.khoa = `nhom${i}`;
      b.setAttribute('aria-pressed', String(i === n));
      b.addEventListener('click', () => doiNhom(i));
      return b;
    })),
    el('section', 'ui-panel trang giua', ds.length ? hang : bangPhim()),
    phai,
    thanhDay([
      el('span', 'nhom-phim', [phimDay({ phim: 'Q', lam: () => doiNhom(n - 1) }), phimDay({ phim: 'E', chu: 'Đổi mục', lam: () => doiNhom(n + 1) })]),
      ds.length > 0 && phimDay({ phim: '← →', chu: 'Chỉnh' }),
      ds.length > 0 && phimDay({ phim: 'R', chu: 'Về mặc định', lam: veMacDinh }),
    ], phimDay({ phim: 'Esc', chu: 'Quay lại', lui: true, lam: lam.dongCaiDat })),
  ]);
  // Thoát toàn màn hình bằng Esc của trình duyệt thì công tắc phải tắt theo.
  if (mo.toanManHinh === undefined && globalThis.document?.addEventListener) {
    document.addEventListener('fullscreenchange', () => { if (goc.isConnected) ve(); }, { once: true });
  }
  return goc;
}

const CO_SO = { coGiaoDien: 1, giamChuyenDong: false, nhanVat: 'viet', goiY: true, doSang: 60, hienFps: false, toanManHinh: false };
export const mau = {
  'Hiển thị': { ...CO_SO, nhom: 0 },
  'Điều khiển': { ...CO_SO, nhom: 1 },
  'Trò chơi': { ...CO_SO, nhom: 2, goiY: false },
  'Chữ to, giảm chuyển động': { ...CO_SO, nhom: 3, coGiaoDien: 1.25, giamChuyenDong: true },
};
