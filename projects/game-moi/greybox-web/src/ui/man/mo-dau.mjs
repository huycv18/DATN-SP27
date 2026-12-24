// UI-01 Home, UI-02 Thế giới mới (chọn nhân vật), UI-55 Cách chơi. Ba màn K4 dùng chung một mô hình,
// đổi qua lại ngay tại đây vì không đụng gì tới game.
import { el, nut, xacNhan, thanhDay, phimDay } from '../bo.mjs';
import { MO_DAU } from '../../data/chi-dan.mjs';
import { NHAN_VAT, nhanVat, datCaiDat } from '../../data/cai-dat.mjs';
import { nenTranh, hinhMan } from '../hinh-vat.mjs';
import { laFocus, bangPhim, veLai } from './chung.mjs';
import { moCaiDat } from './cai-dat.mjs';

export const id = 'mo-dau';

let xem = null; // null: Home, 'moi': chọn nhân vật, 'cach': Cách chơi
let chon = null; // nhân vật đang chọn ở UI-02
let nho = null; // mục đã mở màn khác, về thì focus lại đúng mục

// Logo Lead chốt, gốc 1292 px. Không tải được hình thì trình duyệt hiện chữ alt.
function logo() {
  const e = el('img', 'logo');
  Object.assign(e, { src: 'anh/the-novent-logo.png', alt: 'The Novent', draggable: false });
  return e;
}

/** Chữ trên thẻ Chơi tiếp, lấy ngày và buổi từ mô hình (tools/tram.mjs moMoDau). Demo chỉ có chương 1. */
export function tomTat(ghiChu, canhBao) {
  const g = /Ngày (\d+), (.+)$/.exec(ghiChu ?? '');
  const pha = /pha (\S+)$/.exec(canhBao ?? '');
  return { luu: g ? `Ngày ${g[1]}, buổi ${g[2]}. Chương 1` : ghiChu, canh: pha ? `Chuyến dở sẽ mất đồ và mất pha ${pha[1]}` : canhBao };
}

const nutGoc = (lop, con, khoa, lam) => {
  const b = el('button', lop, con);
  b.type = 'button';
  b.dataset.khoa = khoa;
  if (lam) b.addEventListener('click', () => lam());
  b.addEventListener('mouseenter', () => b.focus({ preventScroll: true }));
  return b;
};

const tamGiac = (chu) => el('span', 'canh', [el('i'), chu]);

function home(mo, lam, sang) {
  const t = tomTat(mo.ghiChu, mo.canhBao);
  const moi = mo.luu === 'co' || mo.luu === 'hong';
  let the;
  if (mo.luu === 'co') {
    the = nutGoc('the-tiep', [hinhMan(['tram:da-sua', 'nen-mo-dau'], 'anh-tram'), el('span', 'chu', [el('b', null, 'Chơi tiếp'), el('span', null, t.luu), t.canh && tamGiac(t.canh)])], 'tiep', lam.choiTiep);
  } else if (mo.luu === 'hong') {
    the = el('div', 'the-tiep hong', el('span', 'chu', [tamGiac('Không đọc được bản lưu'), el('span', null, 'Tạo thế giới mới sẽ ghi đè bản này')]));
    the.setAttribute('role', 'status');
  } else {
    the = nutGoc('the-tiep', el('span', 'chu', [el('b', null, 'Bắt đầu'), el('span', null, mo.lyDoMoi ?? MO_DAU.gioiThieu)]), 'tiep', () => sang('moi'));
    the.disabled = !!mo.lyDoMoi;
  }
  const theGioi = moi && nutGoc('ui-muc', ['Thế giới mới', mo.lyDoMoi && el('small', null, mo.lyDoMoi)], 'moi', () => sang('moi'));
  if (theGioi) theGioi.disabled = !!mo.lyDoMoi;
  const muc = [
    theGioi,
    nutGoc('ui-muc', 'Cách chơi', 'cach', () => sang('cach')),
    mo.dev && nutGoc('ui-muc', 'Bay thử', 'bay', lam.bayThu),
    nutGoc('ui-muc', 'Cài đặt', 'caidat', () => { nho = 'caidat'; moCaiDat(true); lam.caiDat?.(); }),
  ].filter(Boolean);
  const dau = [the.tagName === 'BUTTON' && the, ...muc].filter((b) => b && !b.disabled);
  laFocus(dau.find((b) => b.dataset.khoa === nho) ?? dau[0]);
  nho = null;
  const cot = el('div', 'cot-trai', [el('h1', null, logo()), the, el('div', 'ds-muc', muc)]);
  cot.dataset.khongVong = '1';
  return [
    nenTranh('nen-mo-dau', '57% 50%'),
    el('div', 'toi-trai'),
    cot,
    thanhDay([phimDay({ phim: '↑ ↓', chu: 'Chọn' }), phimDay({ phim: 'Enter', chu: 'Vào' })], el('span', 'ui-phu', 'Demo chương 1')),
  ];
}

const DAU_NGUOI = { viet: '▽', niamh: '◇' };
function theGioiMoi(mo, lam, sang) {
  chon ??= nhanVat();
  const batDau = () => {
    if (mo.lyDoMoi) return;
    if (mo.luu === 'co' || mo.luu === 'hong') { lam.hoiGhiDe?.(); return; }
    datCaiDat({ nhanVat: chon });
    xem = null;
    lam.choiMoi?.();
  };
  const the = NHAN_VAT.map(([ma, ten]) => {
    const b = el('button', 'the-nguoi', [hinhMan(`dung-${ma}`, 'nguoi'), el('b', null, `${ten} ${DAU_NGUOI[ma]}`)]); // rê chuột không đổi lựa chọn
    b.type = 'button';
    b.dataset.khoa = ma;
    const danh = () => {
      chon = ma;
      for (const k of b.parentElement?.children ?? []) { k.classList.toggle('dang-chon', k === b); k.setAttribute('aria-pressed', String(k === b)); }
    };
    b.classList.toggle('dang-chon', ma === chon);
    b.setAttribute('aria-pressed', String(ma === chon));
    b.addEventListener('focus', danh);
    b.addEventListener('click', () => { b.focus(); danh(); });
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (!e.repeat) batDau();
    });
    if (ma === chon) laFocus(b);
    return b;
  });
  const di = nut({ chu: 'Bắt đầu', chinh: true, lam: batDau, khoa: 'batdau', tat: !!mo.lyDoMoi, lyDo: mo.lyDoMoi });
  di.dataset.ngoai = '1';
  return [
    nenTranh('nen-mo-dau', '57% 50%'),
    el('div', 'phu-toi'),
    el('h1', null, 'Thế giới mới'),
    el('div', 'hai-the', the),
    el('p', 'giong', 'Hai người bay và làm việc như nhau.'),
    el('div', 'di', di),
    thanhDay([phimDay({ phim: '← →', chu: 'Chọn' }), phimDay({ phim: 'Enter', chu: 'Bắt đầu' })],
      phimDay({ phim: 'Esc', chu: 'Quay lại', lui: true, lam: () => sang(null, 'moi') })),
  ];
}

const cachChoi = (sang) => [
  nenTranh('nen-mo-dau', '57% 50%'),
  el('div', 'phu-toi'),
  el('h1', null, 'Cách chơi'),
  el('div', 'giua-phim', [el('section', 'ui-panel trang', bangPhim()), el('p', 'ui-phu', MO_DAU.chan)]),
  thanhDay(null, phimDay({ phim: 'Esc', chu: 'Quay lại', lui: true, lam: () => sang(null, 'cach') })),
];

export function dung(mo, lam = {}) {
  if (mo.hoi) xem = 'moi';
  const v = mo.xem !== undefined ? mo.xem : xem;
  let goc = null;
  // Sang màn con thì focus theo data-focus, quay về Home thì focus lại mục đã mở.
  const sang = (toi, ve) => {
    xem = toi;
    nho = ve ?? null;
    veLai(goc, dung(mo, lam));
  };
  const con = v === 'moi' ? theGioiMoi(mo, lam, sang) : v === 'cach' ? cachChoi(sang) : home(mo, lam, sang);
  goc = el('div', 'ui-k4 ui-mo-dau', con);
  if (mo.hoi) {
    goc.append(xacNhan({
      ten: 'Ghi đè bản lưu cũ?',
      heQua: [tomTat(mo.ghiChu).luu, 'Thế giới mới sẽ xóa bản lưu này, không lấy lại được'],
      dongY: { chu: 'Ghi đè', lam: () => { datCaiDat({ nhanVat: chon ?? nhanVat() }); xem = null; lam.choiMoi?.(); } },
      quayLai: { lam: lam.thoiGhiDe },
    }));
  }
  return goc;
}

const CO = { luu: 'co', ghiChu: 'Lần lưu: Ngày 12, Chiều', lyDoMoi: null, hoi: false, xem: null };
export const mau = {
  'Có bản lưu': CO,
  'Đang dở chuyến': { ...CO, ghiChu: 'Lần lưu: Ngày 1, Chiều', canhBao: 'Chuyến đang dở. Chơi tiếp sẽ về trạm, mất đồ của chuyến này và tính là đã dùng pha Chiều' },
  'Chưa có bản lưu': { ...CO, luu: 'khong', ghiChu: 'Chương 1, chơi một mình' },
  'Bản lưu hỏng': { ...CO, luu: 'hong', ghiChu: 'Bản lưu hỏng, không đọc được' },
  'Thế giới mới': { ...CO, xem: 'moi' },
  'Cách chơi': { ...CO, xem: 'cach' },
  'Hỏi ghi đè': { ...CO, hoi: true, xem: 'moi' },
};
