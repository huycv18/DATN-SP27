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

const biTuChoi = new WeakSet();
export const toanManHinhBiChan = (doc = document) => !doc.fullscreenEnabled || typeof doc.documentElement?.requestFullscreen !== 'function';
const laIPhone = (doc) => /iPhone|iPod/.test(doc.defaultView?.navigator?.userAgent);
export const chiGiaiThichToanManHinh = (doc = document) => laIPhone(doc) && toanManHinhBiChan(doc);
const goiRieng = (doc) => !!doc.querySelector?.('link[rel="manifest"]');
/** Mở từ màn hình chính thì đã kín màn, khỏi hiện mục. Bật bằng nút cũng khớp display-mode fullscreen, lúc đó phải còn mục để tắt. */
export function coToanManHinh(doc = document) {
  const cua = doc.defaultView;
  const khop = (kieu) => !!cua?.matchMedia?.(`(display-mode: ${kieu})`)?.matches;
  return cua?.navigator?.standalone !== true && !(goiRieng(doc) && !doc.fullscreenElement && (khop('standalone') || khop('fullscreen')));
}

export function giaiThichToanManHinh(doc = document) {
  if (toanManHinhBiChan(doc)) {
    if (laIPhone(doc)) {
      if (goiRieng(doc)) return 'Bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó.';
      return 'iPhone không cho trang web mở toàn màn hình.';
    }
    return 'Chỗ đang mở game không cho toàn màn hình. Mở link bằng Chrome hoặc Edge.';
  }
  if (!laIPhone(doc) && biTuChoi.has(doc)) return 'Chỗ đang mở game chưa cho toàn màn hình. Mở link bằng Chrome hoặc Edge rồi bấm lại.';
  return 'Toàn màn hình thì ẩn thanh của trình duyệt.';
}

export async function xinToanManHinh(bat, doc = document, tuXin = false) {
  if (bat && toanManHinhBiChan(doc)) return;
  const coCuBam = doc.defaultView?.navigator?.userActivation?.isActive ?? true;
  try {
    if (bat) {
      await doc.documentElement.requestFullscreen();
      biTuChoi.delete(doc);
    } else if (doc.fullscreenElement) await doc.exitFullscreen();
  } catch {
    if (!bat || tuXin || !coCuBam) return;
    biTuChoi.add(doc);
  }
  doc.dispatchEvent(new doc.defaultView.Event('fullscreenchange'));
}
