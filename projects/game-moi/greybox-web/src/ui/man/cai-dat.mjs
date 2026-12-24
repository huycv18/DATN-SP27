// UI-51 Cài đặt, toàn màn hình (khung K4). Bản web chưa có âm và chưa đổi phím nên không có nhóm Âm thanh.
// Cỡ giao diện, giảm chuyển động, gợi ý đổi qua lam (tools), các mục còn lại đổi thẳng ở đây rồi tự vẽ lại.
// Chỉ hiện mục đã chạy được. Hiện tên vật nhặt, Tự tạm dừng, Viền vật nhặt đậm chưa làm nên không có.
import { el, thanhDay, phimDay, congTac, dayO, thanhKeo, hinhNet } from '../bo.mjs';
import { bienCss, CO } from '../mau.mjs';
import { nenTranh, hinhMan } from '../hinh-vat.mjs';
import { CO_GIAO_DIEN, DO_SANG, KHUNG_NHIN, BUI, GIU_BAM, MAC_DINH, datCaiDat, doSang, hienFps, khungNhin, bui, den, giamNhapNhay, giuHayBam } from '../../data/cai-dat.mjs';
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

const NHOM = [
  { ten: 'Hiển thị', phu: 'Màn hình, cảnh, giao diện', net: 'manHinh' },
  { ten: 'Điều khiển', phu: 'Phím, chuột, giữ hay bấm', net: 'banPhim' },
  { ten: 'Trò chơi', phu: 'Gợi ý khi chơi', net: 'hop' },
  { ten: 'Trợ năng', phu: 'Chuyển động, nhấp nháy', net: 'nguoi' },
];
let nhom = 0;
let dang = null; // dòng đang chọn, cột phải và phím R đi theo
let tuHome = false;
/** Gọi ngay trước khi mở màn: nền theo chỗ mở, về nhóm đầu. */
export function moCaiDat(home) { tuHome = home; nhom = 0; dang = null; }

const chuTatBat = (v) => (v ? 'Bật' : 'Tắt');
const phanTram = (v) => `${Math.round(v * 100)}%`;
const TEN_NHANH = { nhe: 'Nhẹ máy', vua: 'Cân bằng', dep: 'Đẹp nhất' };
const NHANH = { nhe: { bui: 'it', den: false }, vua: { bui: 'vua', den: true }, dep: { bui: 'day', den: true } };
/** Mức nhanh đang khớp, null khi chỉnh tay ra bộ khác. */
export const mucNhanh = (b, d) => Object.keys(NHANH).find((k) => NHANH[k].bui === b && NHANH[k].den === d) ?? null;
const TEN_KHUNG = ['Gần', 'Vừa', 'Xa'];
const TEN_BUI = { it: 'Ít', vua: 'Vừa', day: 'Dày' };
const TEN_GIU = { giu: 'Giữ', bam: 'Bấm' };
/** Ảnh xem trước độ sáng dùng đúng hệ số của cảnh: giá trị chia 60. */
export const heSoSang = (v) => v / 60;

function cacMuc(mo, lam, ve) {
  const doiMoi = (them) => { datCaiDat(them); ve(); };
  const qua = (ten) => (v) => { lam[ten]?.(v); ve(); };
  const doc = globalThis.document;
  const toan = mo.toanManHinh ?? !!doc?.fullscreenElement;
  const datToan = (bat) => {
    if (bat === !!doc?.fullscreenElement) return;
    (bat ? doc.documentElement.requestFullscreen() : doc.exitFullscreen())?.catch?.(() => {});
  };
  const sang = mo.doSang ?? doSang();
  const nhanh = mucNhanh(bui(), den());
  return [
    [
      { id: 'nhanh', ten: 'Mức nhanh', net: 'set', gia: nhanh, chu: (v) => TEN_NHANH[v] ?? 'Chỉnh tay', md: 'vua', ds: Object.keys(NHANH), dat: (v) => doiMoi(NHANH[v]), ton: { nhe: 1, vua: 2, dep: 3 }[nhanh],
        ta: 'Đặt nhanh bụi và đèn theo sức máy. Chỉnh tay từng mục vẫn được.' },
      (mo.toanManHinh !== undefined || doc?.fullscreenEnabled) && { id: 'toan', phu: 'Màn hình', ten: 'Toàn màn hình', net: 'toanManHinh', gia: toan, chu: chuTatBat, md: false, dat: datToan, ton: 1,
        ngan: 'Phủ kín, ẩn thanh trình duyệt', ta: 'Phủ game kín màn hình. Tắt để chơi trong cửa sổ.' },
      { id: 'sang', phu: 'Màn hình', ten: 'Độ sáng', net: 'matTroi', gia: sang, chu: (v) => `${v}%`, md: MAC_DINH.doSang, keo: DO_SANG, khoang: `${DO_SANG.min} đến ${DO_SANG.max}%`, ton: 1,
        dat: (v) => doiMoi({ doSang: v }), datIm: (v) => datCaiDat({ doSang: v }),
        ngan: 'Chỉ đổi cảnh, không đổi giao diện', ta: 'Kéo tới khi vừa đủ nhìn thấy tảng đá ở góc tối. Khu Xa rất tối nên hãy chỉnh ở đây trước.' },
      { id: 'khung', phu: 'Màn hình', ten: 'Khung nhìn', net: 'hop', gia: khungNhin(), chu: (v) => TEN_KHUNG[KHUNG_NHIN.indexOf(v)], md: MAC_DINH.khungNhin, ds: KHUNG_NHIN, ton: khungNhin() === KHUNG_NHIN[0] ? 1 : 2,
        dat: (v) => doiMoi({ khungNhin: v }), ngan: 'Gần thì người to, xa thì thấy rộng', ta: 'Đổi độ rộng khung hình khi bay. Ở cảng khung giữ nguyên.' },
      { id: 'bui', phu: 'Cảnh', ten: 'Bụi không gian', net: 'bui', gia: bui(), chu: (v) => TEN_BUI[v], md: MAC_DINH.bui, ds: Object.keys(BUI), ton: Object.keys(BUI).indexOf(bui()) + 1,
        dat: (v) => doiMoi({ bui: v }), ngan: 'Ba tầng bụi trôi trước và sau người', ta: 'Bụi cho thấy mình đang trôi nhanh chậm. Giảm nếu máy yếu.' },
      { id: 'den', phu: 'Cảnh', ten: 'Đèn và quầng sáng', net: 'den', gia: den(), chu: chuTatBat, md: MAC_DINH.den, ton: 2, dat: (v) => doiMoi({ den: v }),
        ngan: 'Đèn LED, màn hình, quặng phát sáng', ta: 'Quầng sáng quanh đèn, màn hình và quặng. Tắt để nhẹ máy.' },
      { id: 'co', phu: 'Giao diện', ten: 'Cỡ giao diện', net: 'chu', gia: mo.coGiaoDien, chu: phanTram, md: MAC_DINH.coGiaoDien, ds: CO_GIAO_DIEN, khoang: '90 đến 125%', dat: qua('chonCo'),
        ngan: 'Phóng chữ và nút', ta: 'Phóng to hoặc thu nhỏ chữ và nút. Vị trí các khung giữ nguyên.' },
      { id: 'fps', phu: 'Giao diện', ten: 'Hiện số khung hình', net: 'dongHo', gia: mo.hienFps ?? hienFps(), chu: chuTatBat, md: MAC_DINH.hienFps, dat: (v) => doiMoi({ hienFps: v }),
        ngan: 'Góc trên phải khi vào game', ta: 'Hiện số khung hình mỗi giây ở góc trên phải.' },
    ].filter(Boolean),
    [{ id: 'giu', ten: 'Giữ hay bấm', net: 'tay', gia: giuHayBam(), chu: (v) => TEN_GIU[v], md: MAC_DINH.giuBam, ds: GIU_BAM, dat: (v) => doiMoi({ giuBam: v }),
      ngan: 'Cho khoan, mở, bắt, về trạm', ta: 'Chọn Bấm thì bấm một lần để làm, bấm lần nữa để dừng. Thời gian làm không đổi.' }],
    [{ id: 'goi-y', ten: 'Gợi ý cho người mới', net: 'goiY', gia: mo.goiY, chu: chuTatBat, md: MAC_DINH.goiY, dat: qua('chonGoiY'),
      ngan: 'Một dòng chỉ cách làm', ta: 'Hiện một dòng chỉ cách làm khi gặp việc mới. Nhắc phím ở chỗ bấm thì luôn hiện.' }],
    [
      { id: 'giam', ten: 'Giảm chuyển động', net: 'troi', gia: mo.giamChuyenDong, chu: chuTatBat, md: MAC_DINH.giamChuyenDong, chuMd: 'Theo máy', dat: qua('chonGiam'),
        ngan: 'Bớt rung và trôi', ta: 'Bớt rung và chuyển động trôi trên màn. Nên bật nếu bạn dễ chóng mặt.' },
      { id: 'nhay', ten: 'Giảm nhấp nháy', net: 'chop', gia: giamNhapNhay(), chu: chuTatBat, md: MAC_DINH.nhapNhay, dat: (v) => doiMoi({ nhapNhay: v }),
        ngan: 'Đèn và cảnh báo sáng đều', ta: 'Đèn và cảnh báo đang chớp chuyển sang sáng đều.' },
    ],
  ];
}

// Hình trước sau: nửa trái là mức thấp nhất hoặc Tắt, nửa phải là đang đặt. Mục chưa có hình thì không hiện khung.
function truocSau(trai, phai, chuTrai, chuPhai) {
  if (!trai || !phai) return null;
  return el('div', 'xem-truoc', [el('div', 'nua', trai), el('div', 'nua phai-nua', phai), el('span', 'nhan', chuTrai), el('span', 'nhan cuoi', chuPhai)]);
}
function xemTruoc(m) {
  const anh = () => hinhMan('toi-di-dem');
  if (!['sang', 'khung', 'goi-y'].includes(m.id)) return null;
  const [a, b] = [anh(), anh()];
  if (!a || !b) return null;
  if (m.id === 'sang') {
    a.style.filter = `brightness(${heSoSang(DO_SANG.min)})`;
    b.style.filter = `brightness(${heSoSang(m.gia)})`;
    return truocSau(a, b, m.chu(DO_SANG.min), m.chu(m.gia));
  }
  if (m.id === 'khung') { // khung càng rộng hình càng nhỏ, Xa là vừa khít
    const xa = KHUNG_NHIN.at(-1);
    a.style.transform = `scale(${xa / KHUNG_NHIN[0]})`;
    b.style.transform = `scale(${xa / m.gia})`;
    return truocSau(a, b, m.chu(KHUNG_NHIN[0]), m.chu(m.gia));
  }
  return truocSau(a, [b, m.gia && el('p', 'xem-goi-y', 'Giữ chuột trái để kéo mảnh vỡ.')], 'Tắt', m.chu(m.gia));
}

const vach = (n) => {
  const e = el('span', 'vach', [1, 2, 3].map((i) => el('i', i <= n ? 'co' : null)));
  e.setAttribute('role', 'img');
  e.setAttribute('aria-label', `${n} trên 3`);
  return e;
};
function cotPhai(m) {
  const khoang = m.khoang ?? (!m.ds ? `${chuTatBat(false)}, ${chuTatBat(true)}` : m.ds.length === 2 ? m.ds.map(m.chu).join(', ') : `${m.chu(m.ds[0])} đến ${m.chu(m.ds.at(-1))}`);
  const bang = [['Đang đặt', m.chu(m.gia)], ['Mặc định', m.chuMd ?? m.chu(m.md)], ['Khoảng chỉnh', khoang], m.ton && ['Tốn máy', vach(m.ton)]].filter(Boolean);
  return el('section', 'ui-panel phai', [el('h2', null, m.ten), xemTruoc(m), el('p', null, m.ta),
    el('dl', null, bang.map(([k, v]) => el('div', null, [el('dt', null, k), el('dd', null, v)])))]);
}

// Danh sách dài hơn khung thì mép còn nội dung mờ dần và có mũi tên.
function baoCuon(cuon, khung) {
  const xet = () => {
    khung.classList.toggle('con-tren', cuon.scrollTop > 1);
    khung.classList.toggle('con-duoi', cuon.scrollTop + cuon.clientHeight < cuon.scrollHeight - 1);
  };
  cuon.addEventListener('scroll', xet);
  globalThis.requestAnimationFrame?.(xet);
}

export function dung(mo, lam = {}) {
  const n = mo.nhom ?? nhom;
  let goc = null;
  let phai = null;
  let cuon = null;
  const ve = () => {
    const o = goc.ownerDocument.activeElement;
    const tren = cuon.scrollTop;
    const moi = dung(mo, lam);
    veLai(goc, moi, o?.dataset?.khoa);
    const c = moi.querySelector('[data-cuon]');
    if (c) c.scrollTop = tren;
  };
  const ds = cacMuc(mo, lam, ve)[n];
  const chon = () => ds.find((m) => m.id === dang) ?? ds[0];
  const veCotPhai = () => { const moi = cotPhai(chon()); phai.replaceWith(moi); phai = moi; };

  const dong = (m) => {
    const nhan = el('span', 'nhan-muc', [hinhNet(m.net), el('span', null, [el('b', null, m.ten), m.ngan && el('small', null, m.ngan)])]);
    let e;
    if (m.keo) {
      e = thanhKeo({ nhan, ten: m.ten, gia: m.gia, ...m.keo, chu: m.chu, khoa: m.id, dat: (v) => { m.gia = v; m.datIm(v); veCotPhai(); } });
    } else if (m.ds) {
      e = dayO({ nhan, ten: m.ten, ds: m.ds.map((v) => [v, m.chu(v)]), gia: m.gia, khoa: m.id, dat: m.dat });
    } else {
      e = congTac({ nhan, ten: m.ten, bat: m.gia, khoa: m.id, dat: m.dat });
    }
    const o = m.keo ? e.querySelector('input') : e;
    o.addEventListener('focus', () => { if (dang !== m.id) { dang = m.id; veCotPhai(); } });
    e.addEventListener('mouseenter', () => o.focus({ preventScroll: true }));
    if (m === ds[0]) laFocus(o);
    return e;
  };

  const hang = [];
  let phu = null;
  for (const m of ds) {
    if (m.phu && m.phu !== phu) hang.push(el('h3', null, phu = m.phu));
    hang.push(dong(m));
  }
  if (n === 1) hang.push(el('h3', null, 'Bảng phím'), bangPhim(), el('p', 'ghi', 'Các phím đang dùng. Bản này chưa đổi phím được.'));

  const doiNhom = (toi) => {
    nhom = (toi + NHOM.length) % NHOM.length;
    dang = null;
    veLai(goc, dung(mo, lam));
  };
  const veMacDinh = () => { const m = chon(); m.dat(m.md); };

  phai = cotPhai(chon());
  cuon = el('div', 'cuon', hang);
  cuon.dataset.cuon = `cai-dat-${n}`;
  const giua = el('section', 'ui-panel trang giua', cuon);
  baoCuon(cuon, giua);
  goc = el('div', 'ui-k4 ui-cai-dat', [
    tuHome && nenTranh('nen-mo-dau', '50% 50%'),
    el('div', `phu-toi${tuHome ? ' dac' : ''}`),
    el('header', null, [hinhNet('banhRang'), el('h1', null, 'Cài đặt'), el('i'), el('span', 'ui-phu', 'Tự lưu trên máy này')]),
    el('nav', null, NHOM.map((g, i) => {
      const b = el('button', `the-nhom${i === n ? ' dang-chon' : ''}`, [hinhNet(g.net), el('span', null, [el('b', null, g.ten), el('small', null, g.phu)])]);
      b.type = 'button';
      b.dataset.ngoai = '1';
      b.dataset.khoa = `nhom${i}`;
      b.setAttribute('aria-pressed', String(i === n));
      b.addEventListener('click', () => doiNhom(i));
      return b;
    })),
    giua,
    phai,
    thanhDay([
      el('span', 'nhom-phim', [phimDay({ phim: 'Q', lam: () => doiNhom(n - 1) }), phimDay({ phim: 'E', chu: 'Đổi nhóm', lam: () => doiNhom(n + 1) })]),
      phimDay({ phim: '↑ ↓', chu: 'Chọn mục' }),
      phimDay({ phim: '← →', chu: 'Chỉnh' }),
      phimDay({ phim: 'R', chu: 'Về mặc định', lam: veMacDinh }),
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
