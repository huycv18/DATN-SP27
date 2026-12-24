// Cài đặt của máy (UI-51). Lưu khóa riêng, tách khỏi bản lưu thế giới.
export const KHOA_CAI_DAT = 'novent.caidat';
export const CO_GIAO_DIEN = [0.9, 1, 1.1, 1.25];
export const DO_SANG = { min: 40, max: 100, buoc: 10 }; // 60 là đúng màu Art vẽ
export const NHAN_VAT = [['viet', 'Việt'], ['niamh', 'Niamh']];
export const KHUNG_NHIN = [5, 5.7, 6.5]; // cỡ khung camera khi bay: Gần, Vừa, Xa
export const BUI = { it: 0.4, vua: 1, day: 1.6 }; // hệ số lượng bụi so với mức đang vẽ
export const GIU_BAM = ['giu', 'bam'];
// giamChuyenDong null: theo thiết lập giảm chuyển động của máy. Toàn màn hình không lưu: trình duyệt chỉ cho bật khi người chơi bấm.
export const MAC_DINH = Object.freeze({ coGiaoDien: 1, giamChuyenDong: null, nhanVat: 'viet', goiY: true, doSang: 60, hienFps: false,
  khungNhin: 5.7, bui: 'vua', den: true, nhapNhay: false, giuBam: 'giu' });
let hien = { ...MAC_DINH };
let noiLuu = null;

export function napCaiDat(storage) {
  noiLuu = storage ?? null;
  hien = { ...MAC_DINH };
  try {
    const d = JSON.parse(noiLuu?.getItem(KHOA_CAI_DAT) ?? '{}');
    if (CO_GIAO_DIEN.includes(d.coGiaoDien)) hien.coGiaoDien = d.coGiaoDien;
    if (typeof d.giamChuyenDong === 'boolean') hien.giamChuyenDong = d.giamChuyenDong;
    if (typeof d.goiY === 'boolean') hien.goiY = d.goiY;
    if (typeof d.hienFps === 'boolean') hien.hienFps = d.hienFps;
    if (Number.isFinite(d.doSang) && d.doSang >= DO_SANG.min && d.doSang <= DO_SANG.max) hien.doSang = d.doSang;
    if (NHAN_VAT.some(([id]) => id === d.nhanVat)) hien.nhanVat = d.nhanVat;
    if (KHUNG_NHIN.includes(d.khungNhin)) hien.khungNhin = d.khungNhin;
    if (Object.hasOwn(BUI, d.bui)) hien.bui = d.bui;
    if (typeof d.den === 'boolean') hien.den = d.den;
    if (typeof d.nhapNhay === 'boolean') hien.nhapNhay = d.nhapNhay;
    if (GIU_BAM.includes(d.giuBam)) hien.giuBam = d.giuBam;
  } catch { /* hỏng hay bị chặn thì dùng mặc định */ }
}

export const coGiaoDien = () => hien.coGiaoDien;
export const nhanVat = () => hien.nhanVat; // chỉ đổi hình, va chạm và chỉ số như nhau
export const goiY = () => hien.goiY; // chỉ dẫn người mới
export const doSang = () => hien.doSang; // độ sáng cảnh, 40 đến 100
export const hienFps = () => hien.hienFps;
export const khungNhin = () => hien.khungNhin;
export const bui = () => hien.bui;
export const mucBui = () => BUI[hien.bui]; // Vừa là 1
export const den = () => hien.den;
export const mucDen = () => (hien.den ? 1 : 0);
export const giamNhapNhay = () => hien.nhapNhay;
export const giuHayBam = () => hien.giuBam; // 'giu' | 'bam'
export const giamChuyenDong = () => hien.giamChuyenDong
  ?? (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

export function datCaiDat(them) {
  hien = { ...hien, ...them };
  try { noiLuu?.setItem(KHOA_CAI_DAT, JSON.stringify(hien)); } catch { /* đầy hay bị chặn: giữ trong phiên */ }
}
