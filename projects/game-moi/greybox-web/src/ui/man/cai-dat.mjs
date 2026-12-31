// UI-51 Cài đặt bản 3 (ux-tung-man.md U2.17): bốn trang, một cột ở giữa màn, một câu giải thích cho dòng đang chọn.
// Mọi mục đổi thẳng ở đây và tự lưu theo máy. Bản web chưa đổi phím được. Nhạc chưa có nên chưa hiện thanh kéo.
import { BAT, GHI_CONG } from '../../data/phim-mo-dau.mjs';
import { el, thanhDay, phimDay, phim, dongChinh, nutX } from '../bo.mjs';
import { bienCss, CO } from '../mau.mjs';
import { nenMenu } from '../hinh-vat.mjs';
import { CO_GIAO_DIEN, DO_SANG, MAC_DINH, datCaiDat, doSang, heSoSang, chatLuong, tuChonMuc, coGiaoDien, giuHayBam, dieuKhienCham, kieuCan, goiY, giamChuyenDong, giamNhapNhay, mucAm, tocDo, tiLe, TI_LE, bangCheat } from '../../data/cai-dat.mjs';
import { coToanManHinh, chiGiaiThichToanManHinh, giaiThichToanManHinh, toanManHinhBiChan, xinToanManHinh } from '../khung.mjs';
import { phimTach, veLai, laFocus } from './chung.mjs';
import { laDtMay, dungCaiDat } from '../man-dt.mjs';

export const id = 'cai-dat';

// Nhạc phim mở đầu dùng giấy phép CC BY: bật phim thì phải có dòng ghi công (trang Âm thanh).
let coPhim = BAT;
export const datPhim = (bat) => { coPhim = bat; };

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

const TAT_BAT = [[false, 'Tắt'], [true, 'Bật']];
const dat = (khoa) => (v) => datCaiDat({ [khoa]: v });
const thanhAm = (id, khoa, nhom, ten, ta) => ({ id, ten, ta, gia: () => mucAm()[nhom], md: MAC_DINH[khoa], keo: { min: 0, max: 100, buoc: 10, chu: (v) => `${v}%` }, dat: dat(khoa) });
const toanManHinh = () => !!document.fullscreenElement;
const TI_LE_CHON = TI_LE.map((v) => [v, v === 'tu' ? 'Tự động' : v]);

// co: mục chỉ hiện khi trình duyệt làm được. md: giá trị của phím R.
const TRANG = [
  { ten: 'Hình ảnh', muc: [
    { id: 'toan', co: coToanManHinh, chiGiaiThich: chiGiaiThichToanManHinh, ten: 'Chế độ màn hình', gia: toanManHinh, md: false, ds: [[true, 'Toàn màn hình'], [false, 'Cửa sổ']], mo: () => toanManHinhBiChan(),
      dat: (bat) => xinToanManHinh(bat),
      get ta() { return giaiThichToanManHinh(); } },
    { id: 'ti-le', ten: 'Tỉ lệ khung hình', gia: tiLe, md: MAC_DINH.tiLe, ds: TI_LE_CHON,
      dat: (v) => { datCaiDat({ tiLe: v }); window.dispatchEvent(new Event('resize')); }, // main.mjs và lớp giao diện cùng nghe
      ta: 'Tự động thì cảnh phủ kín màn hình. Chọn tỉ lệ cố định thì có thể có dải đen.' },
    { id: 'sang', ten: 'Độ sáng', gia: doSang, md: MAC_DINH.doSang, keo: { ...DO_SANG, chu: (v) => `${v}%` }, dat: dat('doSang'),
      ta: 'Kéo tới khi vừa đủ nhìn thấy cảnh phía sau.' },
    { id: 'chat', ten: 'Chất lượng hình', gia: () => (tuChonMuc() ? chatLuong() : 'tu'), md: 'tu', ds: [['tu', 'Tự động'], ['nhe', 'Nhẹ máy'], ['vua', 'Cân bằng'], ['dep', 'Đẹp nhất']], dat: (v) => datCaiDat(v === 'tu' ? { chatLuong: MAC_DINH.chatLuong, chatTay: false } : { chatLuong: v }),
      ta: 'Bụi, đèn và bóng. Tự động thì game tự giảm khi máy vẽ không kịp.' },
    { id: 'toc-do', ten: 'Tốc độ khung hình', gia: tocDo, md: MAC_DINH.tocDo, ds: [['tu', 'Tự động'], ['60', '60'], ['man', 'Theo màn hình']], dat: dat('tocDo'),
      ta: 'Tự động vẽ mượt hết mức máy kịp. Chọn 60 để máy mát và đỡ tốn pin.' },
    { id: 'co', ten: 'Cỡ chữ và nút', gia: coGiaoDien, md: MAC_DINH.coGiaoDien, ds: CO_GIAO_DIEN.map((v) => [v, `${Math.round(v * 100)}%`]),
      dat: (v) => { datCaiDat({ coGiaoDien: v }); apCoGiaoDien(v); },
      ta: 'Phóng to hoặc thu nhỏ chữ và nút. Vị trí các khung giữ nguyên.' },
  ] },
  { ten: 'Âm thanh', muc: [
    thanhAm('am-tong', 'amTong', 'tong', 'Âm lượng tổng', 'Chỉnh mọi âm trong game.'),
    thanhAm('am-nhac', 'amNhac', 'nhac', 'Nhạc', 'Chỉ chỉnh nhạc nền.'),
    thanhAm('am-hieu-ung', 'amHieuUng', 'hieuUng', 'Hiệu ứng', 'Tiếng dụng cụ, va chạm và sinh vật.'),
    thanhAm('am-canh-bao', 'amCanhBao', 'canhBao', 'Cảnh báo', 'Bíp Oxy thấp và các tiếng báo nguy.'),
    thanhAm('am-giong', 'amGiong', 'giong', 'Giọng nói', 'Lời thoại của nhân vật và tiếng báo của trạm.'),
  ] },
  { ten: 'Điều khiển', bangPhim: true, muc: [
    { id: 'giu', ten: 'Khi khoan, bắt, mở', gia: giuHayBam, md: MAC_DINH.giuBam, ds: [['giu', 'Giữ phím'], ['bam', 'Bấm phím']], dat: dat('giuBam'),
      ta: 'Đổi sang Bấm phím: bấm một lần để làm, bấm lần nữa để dừng.' },
    // shortcut: đổi xong phải mở lại trang, đổi nóng được khi HUD chạm gỡ ra lắp vào được.
    { id: 'cham', ten: 'Điều khiển chạm', gia: dieuKhienCham, md: MAC_DINH.dieuKhienCham, ds: [['tu', 'Tự động'], ['bat', 'Bật'], ['tat', 'Tắt']], dat: dat('dieuKhienCham'),
      ta: 'Cần và nút trên màn cảm ứng. Đổi xong mở lại trang.' },
    { id: 'can', co: laDtMay, ten: 'Cần điều khiển', gia: kieuCan, md: MAC_DINH.kieuCan, ds: [['theo', 'Theo tay'], ['coDinh', 'Cố định']], dat: dat('kieuCan'),
      get ta() { return kieuCan() === 'coDinh' ? 'Cần đứng yên một chỗ.' : 'Cần chạy theo ngón tay.'; } },
  ] },
  { ten: 'Hỗ trợ', muc: [
    { id: 'cheat', ten: 'Bảng cheat', gia: bangCheat, md: MAC_DINH.bangCheat, ds: TAT_BAT, dat: dat('bangCheat'),
      ta: 'Để thử game: thêm nút Cheat cạnh tạm dừng (PC: F7). Ván thật được giữ lại trước cheat đầu tiên.' },
    { id: 'goi-y', ten: 'Gợi ý cho người mới', gia: goiY, md: MAC_DINH.goiY, ds: TAT_BAT, dat: dat('goiY'),
      ta: 'Hiện một dòng chỉ cách làm khi gặp việc mới.' },
    { id: 'giam', ten: 'Giảm rung và chuyển động', gia: giamChuyenDong, md: MAC_DINH.giamChuyenDong, ds: TAT_BAT, dat: dat('giamChuyenDong'),
      ta: 'Bớt rung và chuyển động trôi trên màn. Nên bật nếu bạn dễ chóng mặt.' },
    { id: 'nhay', ten: 'Giảm nhấp nháy', gia: giamNhapNhay, md: MAC_DINH.nhapNhay, ds: TAT_BAT, dat: dat('nhapNhay'),
      ta: 'Đèn và cảnh báo đang chớp chuyển sang sáng đều.' },
  ] },
];
let trang = 0;
let tuHome = false;
/** Gọi ngay trước khi mở màn: nền theo chỗ mở, về trang đầu. */
export function moCaiDat(home) { tuHome = home; trang = 0; }

export function dung(mo, lam = {}) {
  const n = mo.trang ?? trang;
  // Mở từ Home thì độ sáng nhân lên tranh Home. Mở từ Tạm dừng thì cảnh phía sau tự đổi (render.mjs).
  const nen = tuHome && nenMenu();
  const sangNen = () => { if (nen) nen.style.filter = `brightness(${heSoSang()})`; };
  sangNen();
  const muc = TRANG[n].muc.filter((m) => m.co?.() ?? true);
  if (laDtMay()) { // màn chạm (GD-154): cùng mục và cùng phép đổi, không có bảng phím
    const goc = dungCaiDat({
      muc: muc.map((m) => (m.id === 'giu' ? { ...m, ds: m.ds.map(([k, v]) => [k, v.replace('phím', 'nút')]) } : m)),
      trang: n, cacTrang: TRANG.map((t) => t.ten), nen, he: coGiaoDien, ghiCong: n === 1 && coPhim ? GHI_CONG : null,
    }, { trang: (i) => { trang = i; veLai(goc, dung({}, lam)); }, doi: sangNen, dong: lam.dongCaiDat });
    return goc;
  }
  const giai = el('p', 'giai');
  let dang = null;
  const hang = muc.map((m) => {
    if (m.chiGiaiThich?.()) {
      const ten = el('span', null, m.ten);
      ten.style.flex = 'none';
      return el('div', 'ui-dong-chinh', [ten, el('span', null, m.ta)]);
    }
    const b = dongChinh({ ...m, khoa: m.id, dat: (v) => { m.dat(v); sangNen(); } });
    const chon = () => {
      dang = { m, b };
      for (const h of hang) h.classList.toggle('dang-chon', h === b);
      giai.textContent = m.ta;
    };
    if (m.id === 'toan') b.addEventListener('click', (e) => {
      if (e.detail && !e.target.closest?.('.lui,.toi')) b.doiSo(1);
    });
    b.chon = chon;
    if (m.mo) b.classList.toggle('mo', m.mo());
    b.addEventListener('focus', chon);
    b.addEventListener('mouseenter', () => { b.focus({ preventScroll: true }); chon(); }); // cửa sổ mất focus thì sự kiện focus không tới
    return b;
  });
  const dau = hang.find((h) => h.chon);
  dau.chon();
  laFocus(dau);
  const goc = el('div', 'ui-k4 ui-cai-dat', [
    nen,
    el('div', 'cot', [
      el('h1', null, 'Cài đặt'),
      el('nav', null, TRANG.map((t, i) => {
        const b = el('button', i === n ? 'dang-chon' : null, t.ten);
        b.type = 'button';
        b.dataset.ngoai = '1';
        b.setAttribute('aria-pressed', String(i === n));
        b.addEventListener('click', () => doiTrang(i));
        return b;
      })),
      el('section', 'khung', [hang, TRANG[n].bangPhim && el('div', 'bang-hai-cot', phimTach().map(([p, viec]) => el('div', null, [phim(p), el('span', null, viec)])))]),
      giai,
      n === 1 && coPhim && el('p', 'giai', GHI_CONG),
    ]),
    thanhDay([
      el('span', 'nhom-phim', [phimDay({ phim: 'Q', lam: () => doiTrang(n - 1) }), phimDay({ phim: 'E', chu: 'Đổi trang', lam: () => doiTrang(n + 1) })]),
      phimDay({ phim: '← →', chu: 'Chỉnh' }),
      phimDay({ phim: 'R', chu: 'Về mặc định', lam: () => { dang.m.dat(dang.m.md); sangNen(); dang.b.capNhat(); } }),
    ]),
    nutX(lam.dongCaiDat),
  ]);
  function doiTrang(i) {
    trang = (i + TRANG.length) % TRANG.length;
    veLai(goc, dung({}, lam));
  }
  // Toàn màn hình đổi xong mới có sự kiện, kể cả khi thoát bằng Esc của trình duyệt.
  const theoManHinh = () => {
    if (!goc.isConnected) { document.removeEventListener('fullscreenchange', theoManHinh); return; }
    const i = muc.findIndex((m) => m.id === 'toan');
    if (i < 0 || !hang[i].chon) return;
    hang[i].capNhat();
    hang[i].classList.toggle('mo', muc[i].mo());
    if (dang.m === muc[i]) giai.textContent = muc[i].ta;
  };
  document.addEventListener('fullscreenchange', theoManHinh);
  return goc;
}

export const mau = { 'Hình ảnh': { trang: 0 }, 'Âm thanh': { trang: 1 }, 'Điều khiển': { trang: 2 }, 'Hỗ trợ': { trang: 3 } };
