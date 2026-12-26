// Hình cảnh to mà phần lớn là chỗ trống (GD-130): cắt theo các khe trống rồi xếp các mảnh có nét vào một tờ gọn, bộ nhớ card của phòng C2 còn một nửa.
// Chỉ cắt ở chỗ không có nét nào nên không lộ đường ghép, các mảnh không chồng nhau nên chỗ nửa trong không bị đậm hai lần.
const O = 16; // px, cỡ ô xét trống
const LE = 2; // px trống chừa quanh mảnh: chừa 1 px thì mép mềm còn lệch khi vẽ ở vị trí lẻ

/** co: Uint8Array cot x hang, 1 là ô có nét. Trả các hộp ô [x0, y0, x1, y1] không chồng nhau, đủ mọi ô có nét. */
export function catKhe(co, cot, hang) {
  const ra = [];
  const hangCo = (y, x0, x1) => { for (let x = x0; x < x1; x++) if (co[y * cot + x]) return true; return false; };
  const cotCo = (x, y0, y1) => { for (let y = y0; y < y1; y++) if (co[y * cot + x]) return true; return false; };
  const cho = [[0, 0, cot, hang]];
  while (cho.length) {
    let [x0, y0, x1, y1] = cho.pop();
    while (y0 < y1 && !hangCo(y0, x0, x1)) y0++;
    while (y0 < y1 && !hangCo(y1 - 1, x0, x1)) y1--;
    if (y0 >= y1) continue;
    while (!cotCo(x0, y0, y1)) x0++;
    while (!cotCo(x1 - 1, y0, y1)) x1--;
    let khe = -1;
    for (let y = y0 + 1; y < y1 - 1 && khe < 0; y++) if (!hangCo(y, x0, x1)) khe = y;
    if (khe >= 0) { cho.push([x0, y0, x1, khe], [x0, khe + 1, x1, y1]); continue; }
    for (let x = x0 + 1; x < x1 - 1 && khe < 0; x++) if (!cotCo(x, y0, y1)) khe = x;
    if (khe >= 0) { cho.push([x0, y0, khe, y1], [khe + 1, y0, x1, y1]); continue; }
    ra.push([x0, y0, x1, y1]);
  }
  return ra;
}

/** Xếp các hộp px [x, y, w, h] thành từng hàng trên một tờ. Trả { rong, cao, manh: [sx, sy, w, h, x, y] }. */
export function xepTo(hop) {
  const dienTich = hop.reduce((s, [, , w, h]) => s + w * h, 0);
  const rong = Math.min(4096, Math.max(...hop.map((o) => o[2]), Math.ceil(Math.sqrt(dienTich) * 1.15)));
  let [sx, sy, cao] = [0, 0, 0];
  const manh = [...hop].sort((a, b) => b[3] - a[3]).map(([x, y, w, h]) => {
    if (sx && sx + w > rong) { sx = 0; sy += cao; cao = 0; }
    const m = [sx, sy, w, h, x, y];
    sx += w + LE; // cách nhau, không thì card lấy lẫn màu của mảnh bên khi vẽ ở vị trí lẻ
    cao = Math.max(cao, h + LE);
    return m;
  });
  return { rong: Math.max(...manh.map((m) => m[0] + m[2])), cao: sy + cao - LE, manh };
}

/** Đánh dấu ô có nét của một dải ảnh bắt đầu từ dòng y0. diem: Uint32Array RGBA của dải. */
export function danhDau(co, cot, diem, rong, y0) {
  for (let p = 0, y = y0; p < diem.length; p += rong, y++) {
    const dong = Math.floor(y / O) * cot;
    for (let c = 0; c < cot; c++) {
      if (co[dong + c]) continue;
      const het = p + Math.min((c + 1) * O, rong);
      for (let i = p + c * O; i < het; i++) if (diem[i] >>> 24) { co[dong + c] = 1; break; }
    }
  }
}

/** Mảnh của hình rong x cao, hay null khi cắt ra không bớt được một phần năm. */
export function tachHinh(co, rong, cao) {
  const cot = Math.ceil(rong / O);
  const hop = catKhe(co, cot, Math.ceil(cao / O)).map(([x0, y0, x1, y1]) => {
    const [a, b] = [Math.max(0, x0 * O - LE), Math.max(0, y0 * O - LE)];
    return [a, b, Math.min(rong, x1 * O + LE) - a, Math.min(cao, y1 * O + LE) - b];
  });
  if (!hop.length) return null;
  const to = xepTo(hop);
  return to.rong * to.cao < rong * cao * 0.8 ? to : null;
}
export const soCot = (rong) => Math.ceil(rong / O);

/** Gói một canvas liền thành hình một mảnh, để đổi hay thả canvas bên trong mà nơi dùng không hay. */
export const goiHinh = (canvas, close) => ({ width: canvas.width, height: canvas.height, canvas, manh: [[0, 0, canvas.width, canvas.height, 0, 0]], close });

/** Dán một hình, liền hay đã tách, vào khung x, y, w, h. */
export function dan(g, hinh, x, y, w, h) {
  if (!hinh.manh) { g.drawImage(hinh, x, y, w, h); return; }
  if (hinh.manh.length === 1 && hinh.manh[0][2] === hinh.width && hinh.manh[0][3] === hinh.height) { g.drawImage(hinh.canvas, x, y, w, h); return; } // còn nguyên tấm
  const [kx, ky] = [w / hinh.width, h / hinh.height];
  for (const [sx, sy, sw, sh, dx, dy] of hinh.manh) g.drawImage(hinh.canvas, sx, sy, sw, sh, x + dx * kx, y + dy * ky, sw * kx, sh * ky);
}

/** Trả hình đã tách về canvas liền, cho chỗ cần cả tấm. */
export function lienLai(hinh, canvas) {
  canvas.width = hinh.width;
  canvas.height = hinh.height;
  dan(canvas.getContext('2d'), hinh, 0, 0, hinh.width, hinh.height);
  return canvas;
}
