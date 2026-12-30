// Nút "Giữ để bơm rồi ra" ở màn Cửa khí (GD-211, T39b, T39c).
import { el } from './bo.mjs';

const NHIP = 0.05; // giây

/** Giữ thì bơm, tới đầy gọi xong(), thả giữa chừng thì giữ phần đã bơm. bamMot (Cài đặt "Bấm phím"): bấm để bơm, bấm nữa để dừng. */
export function giuBom(b, { phan, buoc, nghi, bamMot }, xong) {
  const day = el('i');
  day.style.cssText = `position:absolute;left:10px;bottom:5px;height:5px;border-radius:3px;background:currentColor;width:calc((100% - 20px) * ${phan})`;
  b.style.position = 'relative';
  b.append(day);
  let hen = null;
  const tat = () => { if (hen === null) return; clearInterval(hen); hen = null; nghi(); };
  const bat = () => {
    if (hen !== null) return;
    hen = setInterval(() => {
      if (b.isConnected === false) return tat(); // đóng màn lúc đang giữ
      const p = buoc(NHIP);
      day.style.width = `calc((100% - 20px) * ${p})`;
      if (p >= 1) { tat(); xong(); }
    }, NHIP * 1000);
  };
  if (!bamMot) {
    b.addEventListener('pointerdown', bat);
    for (const loai of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(loai, tat);
    b.style.touchAction = 'none';
  }
  // shortcut: bàn phím và tay cầm chỉ phát click (lop.mjs), nên luôn là bấm để bơm, bấm nữa để dừng.
  b.addEventListener('click', (e) => { if (bamMot || !e?.detail) (hen === null ? bat() : tat()); });
}
