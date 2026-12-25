// ART-77: bản nối thử ảnh kín khung vào ui/man/tinh-day.mjs, chỉ dùng lúc chụp (chup_man.mjs với va=noi_tinh_day.mjs). Tech Lead lấy làm mẫu.
export const TEP = '/greybox-web/src/ui/man/tinh-day.mjs';
export const VA = [
  ["  const tranh = hinhKhoang('ngu', true);\n  if (tranh) Object.assign(tranh.style, { height: '560px', objectFit: 'contain' });", `  // Ảnh kín khung nằm dưới, một khoảng trống cao 560 px giữ chữ và nút ở đúng chỗ cũ.
  const nen = Object.assign(el('img'), { src: 'anh/ui/tranh/tinh-day.webp', alt: '', draggable: false });
  Object.assign(nen.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', zIndex: '-1' });
  const tranh = el('div');
  tranh.style.height = '560px';`],
  ["  const e = el('div', null, [buong, radio, boQua]);", "  const e = el('div', null, [nen, buong, radio, boQua]);"],
  ["background: 'var(--ui-nen)', pointerEvents: 'auto',", "background: '#0f0f2a', pointerEvents: 'auto', isolation: 'isolate',"],
];
