// Cài đặt của máy (UI-51). Lưu khóa riêng, tách khỏi bản lưu thế giới.
export const KHOA_THAT = 'novent.choi.that'; // ván thật giữ lại trước khi cheat (GD-159)
export const KHOA_CAI_DAT = 'novent.caidat';
export const CO_GIAO_DIEN = [0.9, 1, 1.1, 1.25];
export const DO_SANG = { min: 40, max: 100, buoc: 10 }; // 60 là đúng màu Art vẽ
export const NHAN_VAT = [['viet', 'Việt'], ['niamh', 'Niamh'], ['jonas', 'Jonas'], ['mei', 'Mei']];
// Chất lượng hình: hệ số lượng bụi so với mức đang vẽ, và đèn cùng quầng sáng có vẽ không.
export const CHAT_LUONG = { nhe: { bui: 0.4, den: 0 }, vua: { bui: 1, den: 1 }, dep: { bui: 1.6, den: 1 } };
export const GIU_BAM = ['giu', 'bam'];
export const DIEU_KHIEN_CHAM = ['tu', 'bat', 'tat'];
export const TOC_DO = ['tu', '60', 'man']; // Tự động, khoảng 60, Theo màn hình (core/nhip-khung.mjs)
export const TI_LE = ['tu', '16:9', '18:9', '21:9']; // tỉ lệ khung hình (ui/khung.mjs)
// giamChuyenDong null: theo thiết lập giảm chuyển động của máy. Toàn màn hình không lưu: trình duyệt chỉ cho bật khi người chơi bấm.
export const MAC_DINH = Object.freeze({ coGiaoDien: 1, giamChuyenDong: null, nhanVat: 'viet', goiY: true, daNeo: false, doSang: 60,
  chatLuong: 'vua', chatTay: false, tocDo: 'tu', nhapNhay: false, giuBam: 'giu', dieuKhienCham: 'tu', kieuCan: 'theo', tiLe: 'tu', bangCheat: false, amTong: 80, amNhac: 70, amHieuUng: 80, amCanhBao: 90, amGiong: 100 });
const AM = ['amTong', 'amNhac', 'amHieuUng', 'amCanhBao', 'amGiong'];
let hien = { ...MAC_DINH };
let noiLuu = null;
let cham = false; // trình duyệt vẽ bằng CPU, main.mjs đo lúc mở
let tuNhe = false; // máy vẽ không kịp nên tự vào Nhẹ máy, core/tu-ha.mjs
let manCham = false; // điện thoại: bật sẵn Nhẹ máy, không coi là máy không có card (vẫn nạp 3D)

export function napCaiDat(storage) {
  noiLuu = storage ?? null;
  hien = { ...MAC_DINH };
  try {
    const d = JSON.parse(noiLuu?.getItem(KHOA_CAI_DAT) ?? '{}');
    if (CO_GIAO_DIEN.includes(d.coGiaoDien)) hien.coGiaoDien = d.coGiaoDien;
    if (typeof d.giamChuyenDong === 'boolean') hien.giamChuyenDong = d.giamChuyenDong;
    if (typeof d.goiY === 'boolean') hien.goiY = d.goiY;
    if (typeof d.daNeo === 'boolean') hien.daNeo = d.daNeo;
    if (typeof d.bangCheat === 'boolean') hien.bangCheat = d.bangCheat;
    if (Number.isFinite(d.doSang) && d.doSang >= DO_SANG.min && d.doSang <= DO_SANG.max) hien.doSang = d.doSang;
    if (NHAN_VAT.some(([id]) => id === d.nhanVat)) hien.nhanVat = d.nhanVat;
    if (Object.hasOwn(CHAT_LUONG, d.chatLuong)) hien.chatLuong = d.chatLuong;
    hien.chatTay = d.chatTay === true || hien.chatLuong !== MAC_DINH.chatLuong; // bản lưu cũ chưa có dấu chọn tay
    if (typeof d.nhapNhay === 'boolean') hien.nhapNhay = d.nhapNhay;
    if (GIU_BAM.includes(d.giuBam)) hien.giuBam = d.giuBam;
    if (TOC_DO.includes(d.tocDo)) hien.tocDo = d.tocDo;
    if (TI_LE.includes(d.tiLe)) hien.tiLe = d.tiLe;
    if (DIEU_KHIEN_CHAM.includes(d.dieuKhienCham)) hien.dieuKhienCham = d.dieuKhienCham;
    if (d.kieuCan === 'coDinh') hien.kieuCan = d.kieuCan;
    for (const k of AM) if (Number.isFinite(d[k]) && d[k] >= 0 && d[k] <= 100) hien[k] = d[k];
  } catch { /* hỏng hay bị chặn thì dùng mặc định */ }
}

export const coGiaoDien = () => hien.coGiaoDien;
export const nhanVat = () => hien.nhanVat; // chỉ đổi hình, va chạm và chỉ số như nhau
export const goiY = () => hien.goiY; // chỉ dẫn người mới
export const daNeo = () => hien.daNeo; // máy này từng sửa xong Khoang hãm xoay: cảnh đầu mời tắt gợi ý
export const bangCheat = () => hien.bangCheat; // GD-159
export const doSang = () => hien.doSang; // độ sáng cảnh, 40 đến 100
/** Hệ số nhân sáng của cảnh. */
export const heSoSang = () => hien.doSang / 60;
/** Trình duyệt không dùng card đồ họa: tự vào Nhẹ máy, trừ khi người chơi đã tự chọn mức (GD-129). */
export const mayCham = () => cham;
export const datMayCham = (v) => { cham = v; };
export const datTuNhe = (v) => { tuNhe = v; };
export const datManCham = (v) => { manCham = v; };
export const mayManCham = () => manCham; // cho nhánh chỉ có trên điện thoại, quyết một lần lúc mở trang
let leTai = 0; // lề tai thỏ bên trái, px khung 1080
export const datLeTai = (v) => { leTai = v; };
export const leTaiTho = () => leTai;
export const tuChonMuc = () => hien.chatTay;
export const chatLuong = () => ((cham || tuNhe || manCham) && !hien.chatTay ? 'nhe' : hien.chatLuong);
export const mucBui = () => CHAT_LUONG[chatLuong()].bui; // Cân bằng là 1
export const mucDen = () => CHAT_LUONG[chatLuong()].den;
export const tocDo = () => hien.tocDo;
export const tiLe = () => hien.tiLe;
export const giamNhapNhay = () => hien.nhapNhay;
/** Mức âm từng nhóm, 0 tới 100 (GD-127). */
export const mucAm = () => ({ tong: hien.amTong, nhac: hien.amNhac, hieuUng: hien.amHieuUng, canhBao: hien.amCanhBao, giong: hien.amGiong });
export const giuHayBam = () => hien.giuBam; // 'giu' | 'bam'
export const dieuKhienCham = () => hien.dieuKhienCham;
export const kieuCan = () => hien.kieuCan;
// Hỏi máy một lần rồi giữ lại câu hỏi: .matches tự đổi theo thiết lập của máy, còn tạo câu hỏi mới mỗi lần thì tốn (hàng nghìn lần một khung).
let hoiMay = null;
export const giamChuyenDong = () => hien.giamChuyenDong
  ?? ((hoiMay ??= globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null)?.matches ?? false);

export function datCaiDat(them) {
  hien = { ...hien, ...('chatLuong' in them && { chatTay: true }), ...them };
  try { noiLuu?.setItem(KHOA_CAI_DAT, JSON.stringify(hien)); } catch { /* đầy hay bị chặn: giữ trong phiên */ }
}
