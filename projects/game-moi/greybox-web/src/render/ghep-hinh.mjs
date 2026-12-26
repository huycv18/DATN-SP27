// Hình cảnh to mà phần lớn là chỗ trống (GD-130): cắt thành vài mảnh ôm sát nét rồi xếp vào một tờ gọn, bộ nhớ card còn chừng một nửa.
// Vách nằm chéo thì không có hàng hay cột nào trống hẳn, nên phải cắt cả qua chỗ có nét. Không lộ đường ghép nhờ hai điều: mép cắt đặt đúng điểm ảnh chẵn của màn (dan),
// và quanh mỗi mảnh trên tờ còn thừa LE px của chính hình đó, để lúc co hình lấy màu bên kia mép.
const O = 16; // px, cỡ ô xét trống
const LE = 2; // px thừa quanh mảnh. Nét cách ô bên chừng này thì ô bên cũng coi là có nét, nên mép mảnh giáp chỗ trống luôn trống thật
const LAI = 48; // ô, cắt thêm một nhát phải bớt được chừng này (gần 50 KB), không thì thêm lệnh vẽ mà chẳng lợi gì

/** co: Uint8Array cot x hang, 1 là ô có nét. Trả các hộp ô [x0, y0, x1, y1] không chồng nhau, đủ mọi ô có nét. */
export function catGon(co, cot, hang) {
  const ra = [];
  // Một chiều: từng vạch có nét từ đâu tới đâu, rồi thử mọi chỗ cắt. Trả [phần bớt được, chỗ cắt], số tính từ đầu hộp.
  const thu = (n, dau, cuoi) => {
    const phai = [];
    let [a, b, xa] = [Infinity, -1, 0];
    for (let i = n - 1; i >= 0; i--) { if (cuoi[i] >= 0) { a = Math.min(a, dau[i]); b = Math.max(b, cuoi[i]); xa ||= i + 1; } phai[i] = [a, b]; }
    let tot = [Infinity, 0];
    let gan = n;
    const gang = new Array(n); // vạch có nét gần nhất kể từ i
    for (let i = n - 1; i >= 0; i--) { if (cuoi[i] >= 0) gan = i; gang[i] = gan; }
    let [c, d, sau] = [Infinity, -1, 0];
    for (let i = 1; i < n; i++) {
      if (cuoi[i - 1] >= 0) { c = Math.min(c, dau[i - 1]); d = Math.max(d, cuoi[i - 1]); sau = i; }
      const s = sau * (d - c + 1) + (xa - gang[i]) * (phai[i][1] - phai[i][0] + 1);
      if (s < tot[0]) tot = [s, i];
    }
    return tot;
  };
  const cho = [[0, 0, cot, hang]];
  while (cho.length) {
    const [x0, y0, x1, y1] = cho.pop();
    const [w, h] = [x1 - x0, y1 - y0];
    const [cd, cc, hd, hc] = [new Array(w).fill(Infinity), new Array(w).fill(-1), new Array(h).fill(Infinity), new Array(h).fill(-1)];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (co[(y + y0) * cot + x + x0]) { cd[x] = Math.min(cd[x], y); cc[x] = y; hd[y] = Math.min(hd[y], x); hc[y] = x; }
    const [xa, xb, ya, yb] = [cc.findIndex((v) => v >= 0), cc.findLastIndex((v) => v >= 0) + 1, hc.findIndex((v) => v >= 0), hc.findLastIndex((v) => v >= 0) + 1];
    if (xa < 0) continue;
    if (xb - xa < w || yb - ya < h) { cho.push([x0 + xa, y0 + ya, x0 + xb, y0 + yb]); continue; } // bó sát trước
    const [doc, ngang] = [thu(w, cd, cc), thu(h, hd, hc)];
    const [s, i] = doc[0] <= ngang[0] ? doc : ngang;
    if (w * h - s < LAI) { ra.push([x0, y0, x1, y1]); continue; }
    if (doc[0] <= ngang[0]) cho.push([x0, y0, x0 + i, y1], [x0 + i, y0, x1, y1]);
    else cho.push([x0, y0, x1, y0 + i], [x0, y0 + i, x1, y1]);
  }
  return ra;
}

/** Xếp các hộp px [x, y, w, h, kèm] thành từng hàng trên một tờ. Trả { rong, cao, manh: [sx, sy, w, h, x, y, kèm] }. */
export function xepTo(hop) {
  // Vài mảnh to thì một bề rộng cố định xếp rất lỏng: thử vài bề rộng, lấy tờ nhỏ nhất.
  return [0.8, 1, 1.15, 1.35, 1.6, 2, 2.5, 3.2].map((he) => xepRong(hop, he)).reduce((a, b) => (b.rong * b.cao < a.rong * a.cao ? b : a));
}
function xepRong(hop, he) {
  const dienTich = hop.reduce((s, [, , w, h]) => s + w * h, 0);
  const rong = Math.min(4096, Math.max(...hop.map((o) => o[2]), Math.ceil(Math.sqrt(dienTich) * he)));
  let [sx, sy, cao] = [0, 0, 0];
  const manh = [...hop].sort((a, b) => b[3] - a[3]).map(([x, y, w, h, kem]) => {
    if (sx && sx + w > rong) { sx = 0; sy += cao; cao = 0; }
    const m = [sx, sy, w, h, x, y, kem];
    sx += w + LE; // cách nhau, không thì card lấy lẫn màu của mảnh bên khi vẽ ở vị trí lẻ
    cao = Math.max(cao, h + LE);
    return m;
  });
  return { rong: Math.max(...manh.map((m) => m[0] + m[2])), cao: sy + cao - LE, manh };
}

/** Đánh dấu ô có nét của một dải ảnh bắt đầu từ dòng y0, tính cả nét cách ô LE px. diem: Uint32Array RGBA của dải. */
export function danhDau(co, cot, diem, rong, y0) {
  const hang = co.length / cot;
  for (let p = 0, y = y0; p < diem.length; p += rong, y++) {
    const tu = Math.max(0, Math.floor((y - LE) / O));
    const den = Math.min(hang - 1, Math.floor((y + LE) / O));
    for (let h = tu; h <= den; h++) {
      for (let c = 0; c < cot; c++) {
        if (co[h * cot + c]) continue;
        const het = p + Math.min((c + 1) * O + LE, rong);
        for (let i = p + Math.max(0, c * O - LE); i < het; i++) if (diem[i] >>> 24) { co[h * cot + c] = 1; break; }
      }
    }
  }
}

/** Mảnh của hình rong x cao, hay null khi cắt ra không bớt được một phần mười. manh: phần được vẽ, không chồng nhau. chep: cả phần thừa quanh mảnh, chỗ phải chép vào tờ. */
export function tachHinh(co, rong, cao) {
  const cot = Math.ceil(rong / O);
  const hop = catGon(co, cot, Math.ceil(cao / O)).map(([x0, y0, x1, y1]) => [x0 * O, y0 * O, Math.min(rong, x1 * O), Math.min(cao, y1 * O)]);
  if (!hop.length) return null;
  const to = xepTo(hop.map(([x0, y0, x1, y1]) => { const [a, b] = [Math.max(0, x0 - LE), Math.max(0, y0 - LE)]; return [a, b, Math.min(rong, x1 + LE) - a, Math.min(cao, y1 + LE) - b, [x0, y0, x1, y1]]; }));
  if (to.rong * to.cao >= rong * cao * 0.9) return null;
  return { rong: to.rong, cao: to.cao, chep: to.manh.map((m) => m.slice(0, 6)), manh: to.manh.map(([sx, sy, , , x, y, [x0, y0, x1, y1]]) => [sx + x0 - x, sy + y0 - y, x1 - x0, y1 - y0, x0, y0]) };
}
export const soCot = (rong) => Math.ceil(rong / O);

/** Gói một canvas liền thành hình một mảnh, để đổi hay thả canvas bên trong mà nơi dùng không hay. */
export const goiHinh = (canvas, close) => ({ width: canvas.width, height: canvas.height, canvas, manh: [[0, 0, canvas.width, canvas.height, 0, 0]], close });

/** Dán một hình, liền hay đã tách, vào khung x, y, w, h. */
export function dan(g, hinh, x, y, w, h) {
  if (!hinh.manh) { g.drawImage(hinh, x, y, w, h); return; }
  if (hinh.manh.length === 1 && hinh.manh[0][2] === hinh.width && hinh.manh[0][3] === hinh.height) { g.drawImage(hinh.canvas, x, y, w, h); return; } // còn nguyên tấm
  // Mép cắt nằm lưng chừng một điểm ảnh thì hai mảnh cùng vẽ mờ điểm đó và lộ vệt. Đưa mép về điểm ảnh chẵn, phần hình lấy ra xê theo đúng bằng ấy. Mép ngoài của cả hình thì để nguyên.
  const [kx, ky] = [w / hinh.width, h / hinh.height];
  const m = g.getTransform?.() ?? { a: 1, d: 1, e: 0, f: 0 };
  const chan = (v, a, e, bien) => (bien ? v : (Math.round(v * a + e) - e) / a);
  for (const [sx, sy, sw, sh, dx, dy] of hinh.manh) {
    const [x0, x1] = [chan(x + dx * kx, m.a, m.e, !dx), chan(x + (dx + sw) * kx, m.a, m.e, dx + sw === hinh.width)];
    const [y0, y1] = [chan(y + dy * ky, m.d, m.f, !dy), chan(y + (dy + sh) * ky, m.d, m.f, dy + sh === hinh.height)];
    if (x1 <= x0 || y1 <= y0) continue;
    g.drawImage(hinh.canvas, sx + (x0 - x) / kx - dx, sy + (y0 - y) / ky - dy, (x1 - x0) / kx, (y1 - y0) / ky, x0, y0, x1 - x0, y1 - y0);
  }
}

/** Trả hình đã tách về canvas liền, cho chỗ cần cả tấm. */
export function lienLai(hinh, canvas) {
  canvas.width = hinh.width;
  canvas.height = hinh.height;
  dan(canvas.getContext('2d'), hinh, 0, 0, hinh.width, hinh.height);
  return canvas;
}
