// Bảng màu, cỡ và phông của giao diện. Mã và tên theo ux-ui.md 2.14 "Bảng màu giao diện".
// Thay giao diện thì sửa ba file: mau.mjs, kieu.mjs, bo.mjs. File khác không viết mã màu hay tên phông (test/giao-dien-nguon.test.mjs).
export const MAU = {
  nen: '#121236', panel: '#1B2050', o: '#252F63',
  trang: '#F3EFE6', muc: '#1D2045', mucPhu: '#565A80', // khung trắng ngà: nền, chữ, chữ phụ (art/C/18-ui/ban-giao-d5.md)
  thieuTrang: '#B3261E', datTrang: '#176B58',          // thiếu, đủ trên khung trắng, luôn kèm dấu
  vien: '#4E5A8A',          // đường chia, viền trang trí
  vienNut: '#7C8AC4',       // viền nút phụ, ô bấm được
  chu: '#EAF1FF', chuPhu: '#AAB6DC',
  lotCam: '#F26B1E', lotCamBam: '#E76417', lotPhu: '#333A71', lotPhuBam: '#2D3465', // lòng khung nút điện thoại, đo từ hình (GD-210)
  amber: '#F26B1D',         // cam Ember: nút chính (chữ màu muc), thứ đang chọn, mục tiêu
  oxy: '#62DDEB',           // chỉ thanh Oxy và số Oxy của mình trên HUD
  canhBao: '#FFF08A',       // Oxy 50% và 25%, gần đầy. Luôn kèm biểu tượng tam giác
  nguy: '#FF6B6B',          // Oxy 10%, thiếu, mất
  dat: '#6FDDA0',
  khoa: '#7F89AD',          // nút tắt, mục khóa
  den: '#000000',           // hai dải đen của cảnh quay (GD-184)
  hiem: '#B083F0',          // TẠM: bảng 2.14 chưa có màu cho đồ Hiếm, luôn kèm dấu và chữ
  nenMo: 'rgba(18,18,54,0.86)',  // nền che sau màn và hộp
  toi: 'rgba(18,18,54,0.6)',     // cảnh sau màn Tạm dừng
  phuToi: 'rgba(18,18,54,0.8)', // nền che của Thế giới mới, Cách chơi, Cài đặt, thanh đáy
  amberNhat: 'rgba(242,107,29,0.18)', // nền mục đang chọn
  sang: 'rgba(234,241,255,0.1)', // khoang đang trỏ trên tranh trạm
  nenTram: '#21204A',       // nền trời của tranh trạm, lót chỗ tranh dịch xuống
  kgTui: '#6C78C8', kgTuiSang: '#CFD6F2', kgCamSang: '#FFD9B0', // ruột nút túi trên điện thoại, mép sáng khi thường và khi cam
  nenHud: 'rgba(18,18,54,0.76)', // nền thẻ HUD trên cảnh
  menuNen: '#07091E', menuPhu: '#C9C9DE', menuChon: '#FBA526', // màn menu (art/C/40-menu-chinh), chữ thường dùng trang
};

// Cỡ ở khung thiết kế 1920 x 1080. Lề màn đầy và hộp 3%, HUD 5% (đặt trong kieu.mjs).
export const CO = {
  rong: 1920, cao: 1080,
  ten: 42, panel: 30, chu: 22, phu: 20, nhoNhat: 20,
  leNgang: 58, leDoc: 32, giuaPanel: 32, trongPanel: 24, o: 8,
  bo: 12, vien: 2, nut: 56,
  khe: 16, kheRong: 64, boNho: 8,
};

export const PHONG = 'Montserrat, "Segoe UI", system-ui, sans-serif'; // file ở phong/, nạp trong kieu.mjs

// Chữ và nền vẽ thẳng lên canvas. Giá trị giữ đúng như đang vẽ, giao diện mới gộp dần với MAU.
export const MAU_CANVAS = {
  canhDon: '#F0A21E',             // càng và râu Sting Krill vàng cam khi ra đòn, theo tấm đánh cũ của Art
  chu: '#FFFFFF',                 // chữ trắng trên cảnh
  vienChu: '#18181C',             // viền chữ trên cảnh
  vienChuDam: 'rgba(0,0,0,0.75)', // viền chữ của HUD bản đồ (tools/ve.mjs)
  nenNhac: 'rgba(10,19,33,0.82)', // nền lời nhắc cạnh người
  muc: '#0A1321',                 // nét đậm của lời nhắc và hiệu ứng (render/nhac.mjs INK)
  nenBanDo: '#0E1030',            // nền World Map, ngoài viền map
  suong: 'rgba(52,60,116,0.86)',  // sương phủ chỗ chưa tới trong lòng map, sáng hơn nền ngoài viền
};

// HUD lúc bay (ban-giao/ui-clean-slate/hud-expedition). Màn trạm, cảng, menu vẫn dùng MAU. CSS: --ui-hud-<tên>.
export const MAU_HUD = {
  tam: '#1B2050', lot: '#0C0F2C', net: '#565A80',
  chu: '#EAF1FF', phu: '#AAB6DC',
  oxy: '#62DDEB',    // chỉ Oxy của mình
  chuY: '#FFF08A',   // cần chú ý: hazard, lệch, đầy
  mat: '#FF6B6B',    // mất ngay: Oxy 10%, sắp thoát, mẫu chết
};
export const PHONG_HUD = PHONG;
export const phongHud = (co = 'chu', dam = 'dam') => `${DAM[dam] ?? dam} ${CO_CANVAS[co] ?? co}px ${PHONG_HUD}`;

// Nước trong trạm bơm Oxy (GD-211), màu của Art.
export const MAU_BOM = { nuoc: '#2E8FA8', mat: '#7CC9D2', bong: '#0B0A1E' };

// Cỡ chữ và độ đậm cho canvas (px của canvas).
export const CO_CANVAS = { nhanNho: 13, nhanMoc: 14, nhan: 15, phu: 20, chu: 22, vua: 24, to: 28, sao: 30, tieuDe: 40 };
export const DAM = { thuong: 500, dam: 600, rat: 700 };
/** Chuỗi cho g.font. co, dam: tên trong CO_CANVAS và DAM, hoặc số. */
export const phongCanvas = (co = 'chu', dam = 'dam') => `${DAM[dam] ?? dam} ${CO_CANVAS[co] ?? co}px ${PHONG}`;

const gach = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Biến CSS: --ui-nen, --ui-chu-phu, --ui-co-ten ... */
export const bienCss = () => [
  ...Object.entries(MAU).map(([k, v]) => `--ui-${gach(k)}:${v}`),
  ...Object.entries(MAU_HUD).map(([k, v]) => `--ui-hud-${gach(k)}:${v}`),
  ...Object.entries(CO).map(([k, v]) => `--ui-co-${gach(k)}:${v}px`),
].join(';');

// Ánh sáng chuyển động trên menu (GD-200), dạng 'r,g,b' để pha độ trong.
export const SANG_MENU = { hat: '127,245,224', tiaQuang: '150,220,255', tia: '191,233,255' };
export const pha = (mau, a) => `rgba(${mau},${a})`;

// Viền neon thẻ chọn nhân vật (GD-201), lấy đúng màu người trên poster (art/C/42-poster-nguoi/ghep.py).
export const MAU_THE = { viet: '#F26B1D', niamh: '#D6309B', jonas: '#1FB5D6', mei: '#D8E21F' };
