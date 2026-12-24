// Chế độ thử (đề bài Demo web): Bay thử, F1 đến F9 và bảng số chỉ hiện với người thử.
// Bật bằng ?dev=1 trên địa chỉ, hoặc Ctrl + Alt + D. Nhớ trên máy, bấm lại thì tắt.
const KHOA = 'novent.dev';
let bat = false;
let noiLuu = null;

export const laDev = () => bat;

export function napDev(search, storage) {
  noiLuu = storage ?? null;
  const v = new URLSearchParams(search ?? '').get('dev');
  bat = v === '1';
  if (v === null) try { bat = noiLuu?.getItem(KHOA) === '1'; } catch { /* trình duyệt chặn thì coi như tắt */ }
  return bat;
}

export function doiDev() {
  bat = !bat;
  try { noiLuu?.setItem(KHOA, bat ? '1' : '0'); } catch { /* chỉ giữ tới khi đóng trang */ }
  return bat;
}
