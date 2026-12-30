// UI-01 Home, UI-02 Thế giới mới (chọn nhân vật), UI-55 Cách chơi. Ba màn K4 dùng chung một mô hình,
// đổi qua lại ngay tại đây vì không đụng gì tới game.
import { el, nut, xacNhan, thanhDay, phimDay } from '../bo.mjs';
import { MO_DAU, CACH_CHAM } from '../../data/chi-dan.mjs';
import { NHAN_VAT, nhanVat, datCaiDat, giamChuyenDong, mayCham, mayManCham } from '../../data/cai-dat.mjs';
import { hinhMenu, nenMenu } from '../hinh-vat.mjs';
import { laFocus, bangPhim, veLai } from './chung.mjs';
import { moCaiDat } from './cai-dat.mjs';
import { menuDong } from '../menu-dong.mjs';
import { MAU_THE } from '../mau.mjs';

export const id = 'mo-dau';

let xem = null; // null: Home, 'moi': chọn nhân vật, 'cach': Cách chơi
let chon = null; // nhân vật đang chọn ở UI-02
let nho = null; // mục đã mở màn khác, về thì focus lại đúng mục
let thoat = null; // null, 'hoi': đang hỏi lại, 'xong': trình duyệt không cho đóng tab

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
  return { luu: g ? `Ember, ngày ${g[1]}, buổi ${g[2]}` : ghiChu, canh: pha ? `Chuyến dở sẽ mất đồ và mất pha ${pha[1]}` : canhBao };
}

/** Chọn một nút trong cột, mỗi lúc chỉ một nút tô cam. Không dựa vào :focus vì trang nhúng lúc mới mở chưa có focus. */
export function chonNut(b) {
  for (const k of b.closest('.cot-giua,.cot-menu')?.querySelectorAll('.dang-chon') ?? []) k.classList.remove('dang-chon');
  b.classList.add('dang-chon');
}

/** Nút của Home và Tạm dừng: rê chuột hay phím tới đâu thì chọn ở đó. */
export const nutGoc = (lop, con, khoa, lam) => {
  const b = el('button', lop, con);
  b.type = 'button';
  b.dataset.khoa = khoa;
  if (lam) b.addEventListener('click', () => lam());
  b.addEventListener('focus', () => chonNut(b));
  b.addEventListener('mouseenter', () => { if (b.disabled) return; b.focus({ preventScroll: true }); chonNut(b); });
  return b;
};

// Trình duyệt vẽ bằng CPU (GD-129).
function baoCham() {
  const e = el('div', 'bao-cham', [el('b', null, 'Trình duyệt đang tắt tăng tốc phần cứng nên game chạy chậm'),
    el('span', null, 'Mở bằng Edge hay Chrome, hoặc bật Tăng tốc phần cứng trong Cài đặt trình duyệt')]);
  e.setAttribute('role', 'status');
  return e;
}

const tamGiac = (chu) => el('span', 'canh', [el('i'), chu]);

/** Đích mũi tên của từng nút theo hàng (ux-tung-man.md U2.16). Trái phải chỉ đổi trong một hàng. */
export function benHome(hang) {
  const ds = hang.filter((h) => h.length);
  const ra = {};
  ds.forEach((h, i) => h.forEach((k, j) => {
    ra[k] = { ArrowUp: ds[i - 1]?.[0], ArrowDown: ds[i + 1]?.[0], ArrowLeft: h[j - 1], ArrowRight: h[j + 1] };
  }));
  return ra;
}

/** Một dòng menu bản 6 (GD-194): vệt, mũi tên, gạch cam chỉ hiện ở dòng đang chọn. */
function dongMenu(khoa, ten, phu, lam) {
  const chu = el('span', 'chu', [el('b', null, [ten, hinhMenu('gach-cam', 'gach')]), phu && el('small', null, phu)]);
  return nutGoc('nut-menu', [hinhMenu('vet-chon', 'vet'), hinhMenu('mui-ten', 'mui'), chu], khoa, lam);
}

function home(mo, lam, sang, datThoat) {
  const t = tomTat(mo.ghiChu, mo.canhBao);
  const moi = () => sang('moi');
  const dong = [];
  if (mo.luu === 'co') dong.push(dongMenu('tiep', 'Chơi tiếp', t.canh ? tamGiac(t.canh) : t.luu, lam.choiTiep));
  if (mo.luu === 'co' || mo.luu === 'hong') {
    dong.push(dongMenu('moi', 'Thế giới mới', mo.lyDoMoi ?? (mo.luu === 'hong' && tamGiac('Bản lưu hỏng, tạo mới sẽ ghi đè')), moi));
  } else dong.push(dongMenu('tiep', 'Bắt đầu', mo.lyDoMoi ?? MO_DAU.gioiThieu, moi));
  if (mo.lyDoMoi) for (const b of dong) if (b.dataset.khoa === 'moi' || mo.luu === 'khong') b.disabled = true;
  dong[0].classList.add('muc-dau');
  dong.push(
    dongMenu('cach', 'Cách chơi', null, () => sang('cach')),
    dongMenu('caidat', 'Cài đặt', null, () => { nho = 'caidat'; moCaiDat(true); lam.caiDat?.(); }),
    dongMenu('thoat', 'Thoát', null, () => datThoat('hoi')),
  );
  const bay = mo.dev && nutGoc('nut-bay', 'Bay thử', 'bay', lam.bayThu); // bản dev, đứng ngoài menu
  const dau = [...dong, bay].filter((b) => b && !b.disabled);
  const ben = benHome(dau.map((b) => [b.dataset.khoa]));
  for (const b of dau) b.dataset.ben = JSON.stringify(ben[b.dataset.khoa]);
  chonNut(laFocus(dau.find((b) => b.dataset.khoa === nho) ?? dau[0]));
  nho = null;
  return [
    nenMenu(),
    menuDong(),
    el('h1', 'menu-logo', logo()),
    hinhMenu('net-phan', 'menu-net'),
    el('div', 'cot-menu', [...dong, bay]),
    mayCham() && baoCham(),
  ];
}

const DAU_NGUOI = { viet: '▽', niamh: '◇', jonas: '○', mei: '□' };
function theGioiMoi(mo, lam, sang) {
  chon ??= nhanVat();
  const batDau = () => {
    if (mo.lyDoMoi) return;
    if (mo.luu === 'co' || mo.luu === 'hong' || mo.giu) { lam.hoiGhiDe?.(); return; }
    datCaiDat({ nhanVat: chon });
    xem = null;
    lam.choiMoi?.();
  };
  const the = NHAN_VAT.map(([ma, ten]) => {
    const b = el('button', 'the-nguoi', [hinhMenu(`poster-${ma}${mayManCham() ? '-nhe' : ''}`, 'nguoi'), el('b', null, [`${ten} `, el('i', null, DAU_NGUOI[ma])])]); // rê chuột không đổi lựa chọn
    b.type = 'button';
    b.dataset.khoa = ma;
    b.style?.setProperty('--mau', MAU_THE[ma]);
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
    nenMenu(),
    el('div', 'phu-toi'),
    el('h1', null, 'Thế giới mới'),
    el('div', 'cac-the', the),
    el('p', 'giong', 'Bốn người bay và làm việc như nhau.'),
    el('div', 'di', di),
    thanhDay([phimDay({ phim: '← →', chu: 'Chọn' }), phimDay({ phim: 'Enter', chu: 'Bắt đầu' })],
      phimDay({ phim: 'Esc', chu: 'Quay lại', lui: true, lam: () => sang(null, 'moi') })),
  ];
}

const cachChoi = (sang) => [
  nenMenu(),
  el('div', 'phu-toi'),
  el('h1', null, 'Cách chơi'),
  mayManCham()
    ? el('div', 'giua-phim dt-cach', el('section', 'ui-panel trang', [el('p', null, CACH_CHAM.dau),
      ...[...CACH_CHAM.muc, ['Đường về và Oxy', CACH_CHAM.ve.join(' ')]].map(([ten, viec]) => el('div', 'ui-bang-phim', [el('b', null, ten), el('span', null, viec)]))]))
    : el('div', 'giua-phim', [el('section', 'ui-panel trang', bangPhim()), el('p', 'ui-phu', MO_DAU.chan)]),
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
  // Hỏi lại rồi mới đóng. Tiến trình đã lưu từ trước, thoát ở đây không mất gì.
  const datThoat = (toi) => { thoat = toi; if (!toi) nho = 'thoat'; veLai(goc, dung(mo, lam)); };
  const dongTrang = () => { window.close(); setTimeout(() => datThoat('xong'), 300); }; // web thường không cho trang tự đóng
  if (thoat === 'xong') {
    const ve = nut({ chu: 'Quay lại menu', chinh: true, lam: () => datThoat(null), lui: true, khoa: 've-menu' });
    ve.dataset.focus = '1';
    goc = el('div', 'ui-k4 ui-mo-dau', el('div', 'da-thoat', [el('p', null, 'Bạn đóng tab này được rồi'), ve]));
    return goc;
  }
  const con = v === 'moi' ? theGioiMoi(mo, lam, sang) : v === 'cach' ? cachChoi(sang) : home(mo, lam, sang, datThoat);
  goc = el('div', `ui-k4 ui-mo-dau${giamChuyenDong() ? ' tinh' : ''}`, con);
  if (thoat === 'hoi' && !v) {
    goc.append(xacNhan({ ten: 'Thoát game?', heQua: ['Tiến trình đã lưu vẫn còn'], dongY: { chu: 'Thoát', lam: dongTrang }, quayLai: { lam: () => datThoat(null) } }));
  }
  if (mo.hoi) {
    goc.append(xacNhan({
      ten: mo.giu ? 'Xóa cả ván thật đang giữ?' : 'Ghi đè bản lưu cũ?',
      heQua: mo.giu ? ['Chơi mới sẽ xóa ván cheat và ván thật đang giữ, không lấy lại được', 'Muốn lấy lại ván thật: Chơi tiếp, mở Cheat, bấm Về ván thật']
        : [tomTat(mo.ghiChu).luu, 'Thế giới mới sẽ xóa bản lưu này, không lấy lại được'],
      dongY: { chu: mo.giu ? 'Xóa cả hai' : 'Ghi đè', lam: () => { datCaiDat({ nhanVat: chon ?? nhanVat() }); xem = null; lam.choiMoi?.(); } },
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
