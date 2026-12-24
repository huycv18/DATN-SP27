// Cài đặt của máy (UI-51): cỡ giao diện và giảm chuyển động. Lưu khóa riêng, tách khỏi bản lưu thế giới.
export const KHOA_CAI_DAT = 'novent.caidat';
export const CO_GIAO_DIEN = [1, 1.25];
export const NHAN_VAT = [['viet', 'Việt'], ['niamh', 'Niamh']];
const GOC = { coGiaoDien: 1, giamChuyenDong: null, nhanVat: 'viet', goiY: true }; // null: theo thiết lập giảm chuyển động của máy
let hien = { ...GOC };
let noiLuu = null;

export function napCaiDat(storage) {
  noiLuu = storage ?? null;
  hien = { ...GOC };
  try {
    const d = JSON.parse(noiLuu?.getItem(KHOA_CAI_DAT) ?? '{}');
    if (CO_GIAO_DIEN.includes(d.coGiaoDien)) hien.coGiaoDien = d.coGiaoDien;
    if (typeof d.giamChuyenDong === 'boolean') hien.giamChuyenDong = d.giamChuyenDong;
    if (typeof d.goiY === 'boolean') hien.goiY = d.goiY;
    if (NHAN_VAT.some(([id]) => id === d.nhanVat)) hien.nhanVat = d.nhanVat;
  } catch { /* hỏng hay bị chặn thì dùng mặc định */ }
}

export const coGiaoDien = () => hien.coGiaoDien;
export const nhanVat = () => hien.nhanVat; // chỉ đổi hình, va chạm và chỉ số như nhau
export const goiY = () => hien.goiY; // chỉ dẫn người mới
export const giamChuyenDong = () => hien.giamChuyenDong
  ?? (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

export function datCaiDat(them) {
  hien = { ...hien, ...them };
  try { noiLuu?.setItem(KHOA_CAI_DAT, JSON.stringify(hien)); } catch { /* đầy hay bị chặn: giữ trong phiên */ }
}
