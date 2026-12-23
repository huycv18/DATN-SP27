// Bảng màu và cỡ của giao diện. Mã và tên theo ux-ui.md 2.14 "Bảng màu giao diện". Mã màu chỉ viết trong file này.
export const MAU = {
  nen: '#121236', panel: '#1B2350', o: '#252F63',
  vien: '#4E5A8A',          // đường chia, viền trang trí
  vienNut: '#7C8AC4',       // viền nút phụ, ô bấm được
  chu: '#EAF1FF', chuPhu: '#AAB6DC',
  amber: '#FFC857',         // nút chính (chữ màu nen), thứ đang chọn, mục tiêu
  oxy: '#8AEBFF',           // chỉ thanh Oxy và số Oxy của mình trên HUD
  canhBao: '#FFF08A',       // Oxy 50% và 25%, gần đầy. Luôn kèm biểu tượng tam giác
  nguy: '#FF6B6B',          // Oxy 10%, thiếu, mất
  dat: '#6FDDA0',
  khoa: '#7F89AD',          // nút tắt, mục khóa
  hiem: '#B083F0',          // TẠM: bảng 2.14 chưa có màu cho đồ Hiếm, luôn kèm dấu và chữ
  nenMo: 'rgba(18,18,54,0.86)',  // nền che sau màn và hộp
  nenHud: 'rgba(18,18,54,0.76)', // nền thẻ HUD trên cảnh
};

// Cỡ ở khung thiết kế 1920 x 1080. Lề màn đầy và hộp 3%, HUD 5% (đặt trong kieu.mjs).
export const CO = {
  rong: 1920, cao: 1080,
  ten: 42, panel: 30, chu: 22, phu: 20, nhoNhat: 20,
  leNgang: 58, leDoc: 32, giuaPanel: 32, trongPanel: 24, o: 8,
  bo: 12, vien: 2, nut: 56,
};

export const PHONG = '"Segoe UI", system-ui, sans-serif';

const gach = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Biến CSS: --ui-nen, --ui-chu-phu, --ui-co-ten ... */
export const bienCss = () => [
  ...Object.entries(MAU).map(([k, v]) => `--ui-${gach(k)}:${v}`),
  ...Object.entries(CO).map(([k, v]) => `--ui-co-${gach(k)}:${v}px`),
].join(';');
