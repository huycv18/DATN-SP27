// GD-152: bề rộng khung theo màn hình và chế độ toàn màn hình. Chiều cao khung giữ 1080, chỉ rộng ra hai bên.
import { datRong, SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { tiLe } from '../data/cai-dat.mjs';

const CO_DINH = { '16:9': 16 / 9, '18:9': 2, '21:9': 21 / 9 };
/** Bề rộng khung (px ở chiều cao 1080). Tự động phủ kín từ 16:9 tới 3:1, ngoài khoảng đó thì có dải đen. */
export function rongKhung(chon, vw, vh) {
  const a = CO_DINH[chon] ?? (vw > 0 && vh > 0 ? Math.min(3, Math.max(16 / 9, vw / vh)) : 16 / 9);
  return 2 * Math.round((SCREEN_H * a) / 2);
}

/** Gọi lúc mở trang và mỗi khi cửa sổ đổi cỡ. index.html đọc --ti để đặt cỡ canvas. */
export function apKhung(cua = window) {
  datRong(rongKhung(tiLe(), cua.innerWidth, cua.innerHeight));
  cua.document.documentElement.style.setProperty('--ti', String(SCREEN_W / SCREEN_H));
}

// Trình duyệt hay app nhúng game có thể từ chối dù fullscreenEnabled là true: chỉ biết sau một lần xin thật.
let biChan = false;
export const toanManHinhBiChan = (doc = document) => biChan || !doc.fullscreenEnabled;
export function xinToanManHinh(bat, doc = document) {
  // Xin lúc không có cú bấm (tay cầm) thì bị từ chối vì lý do khác, không tính là nơi này không cho.
  const coCuBam = doc.defaultView?.navigator.userActivation?.isActive ?? true;
  const p = bat ? doc.documentElement.requestFullscreen?.() : doc.fullscreenElement && doc.exitFullscreen();
  return Promise.resolve(p).catch(() => {
    if (!bat || !coCuBam) return;
    biChan = true;
    doc.dispatchEvent(new doc.defaultView.Event('fullscreenchange')); // màn Cài đặt đang mở vẽ lại dòng này
  });
}
