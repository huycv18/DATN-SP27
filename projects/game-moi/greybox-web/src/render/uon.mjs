// Chép từ art/C/30-khop-sinh-vat/uon.mjs (commit 7a288f5d), Art đổi thì chép lại. Bản gói web chỉ gom src/.
// Các lát của một dải uốn, tính trong khung của bộ phận cha. goc: góc động của từng khúc (độ). nghi: 1 là cộng dáng nghỉ, 0 là không.
export function latUon(b, goc = [], nghi = 1) {
  // Game ghép mỗi khung màn nên lát rộng hơn số của Art (6 px): bớt ba phần tư lượt vẽ, mắt ở cỡ trong game không thấy khác (GD-162).
  const [rong, chong] = [Math.max(b.lat[0], 24), Math.max(b.lat[1], 16)];
  const x0 = b.xoay[0] - b.dat[0]; // cột của gốc dải trong ảnh
  const L = (b.o[2] - x0) / b.doan;
  const g = b.nghi.map((n, i) => n * nghi + (goc[i] ?? 0));
  const huong = (s) => ((b.huong ?? 0) + g.reduce((t, a, i) => t + a * Math.min(1, Math.max(0, (s - i * L) / L)), 0)) * Math.PI / 180;
  let [x, y] = b.xoay;
  const t0 = huong(0);
  const ra = [{ cot: 0, w: x0 + chong, x: x - x0 * Math.cos(t0), y: y - x0 * Math.sin(t0), t: t0 }]; // phần trước gốc: một mảnh
  for (let q = x0; q < b.o[2]; q += rong) {
    const t = huong(q - x0 + rong / 2);
    ra.push({ cot: q, w: Math.min(rong + chong, b.o[2] - q), x, y, t });
    x += rong * Math.cos(t);
    y += rong * Math.sin(t);
  }
  return ra;
}

// Vẽ khi c đang ở hệ tọa độ của bộ phận cha.
export function veUon(c, b, anh, goc, nghi) {
  const [ox, oy, , h] = b.o;
  const tam = b.xoay[1] - b.dat[1]; // hàng của gốc dải trong ảnh
  for (const v of latUon(b, goc, nghi).reverse()) { // từ ngọn về gốc
    c.save();
    c.translate(v.x, v.y);
    c.rotate(v.t);
    c.drawImage(anh, ox + v.cot, oy, v.w, h, 0, -tam, v.w, h);
    c.restore();
  }
}
