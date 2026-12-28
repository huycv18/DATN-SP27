// Bộ xương chung cho cả bốn người (GD-150). Vị trí khớp lấy từ số đo từng người, tên và thứ bậc giống nhau.
// Xương đứng thẳng theo trục model, không xoay sẵn: xoay x âm là đưa tay chân ra trước.
const tron = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const BEN = [['P', 1], ['T', -1]];
// Khớp gập sâu có thêm một xương phụ xoay nửa góc nằm giữa, để chỗ gập giữ được độ dày.
export const KHOP_PHU = { khuyuPhu: 'cangTay', goiPhu: 'ongChan' };
const PHONG = 0.12; // gập 120 độ thì xương phụ phồng lên chừng này, bù phần da bị ép

/** Chỗ các khớp lúc đứng thẳng, đơn vị là chiều cao cả người. so: một bộ trong so-do.mjs. */
export function choXuong(so) {
  const { vai, khuyu, hong, goi, dau } = so.khop;
  const hang = (ten) => so.boPhan.find((b) => new RegExp(`^${ten}-?P$`).test(b.ten))?.hang;
  const [tay, giay] = [hang('ban-tay'), hang('giay')];
  const L = vai[1] - hong[1];
  const doc = (k, z) => [0, hong[1] + L * k, z];
  const giua = tron([0, hong[1], hong[2]], [0, vai[1], vai[2]], 0.5)[2];
  const cho = { goc: [0, 0, 0], hong: doc(0.1, hong[2]), song1: doc(0.26, giua), song2: doc(0.46, giua), song3: doc(0.68, giua), co: [0, vai[1] + (dau[1] - vai[1]) * 0.3, dau[2] - 0.01], dau };
  const c = { baVai: [vai[0] * 0.3, vai[1] - 0.01, vai[2]], canhTay: vai, khuyuPhu: khuyu, cangTay: khuyu,
    banTay: [tay[0][1], tay[0][0] - 0.006, tay[0][3]], ngon: [tay[tay.length >> 1][1], tron(tay[0], tay.at(-1), 0.52)[0], tay[tay.length >> 1][3]], ngonCai: [tay[2][1] * 0.94, tay[2][0], tay[2][3] + 0.012],
    dui: hong, goiPhu: goi, ongChan: goi, banChan: [giay[2][1], giay[0][0] * 0.8, giay[0][3]], muiChan: [giay.at(-1)[1], 0.012, giay.at(-1)[3] + giay.at(-1)[4] * 0.3] };
  for (const [ten, p] of Object.entries(c)) for (const [b, s] of BEN) cho[ten + b] = [p[0] * s, p[1], p[2]];
  return cho;
}
const CHA = { hong: 'goc', song1: 'hong', song2: 'song1', song3: 'song2', co: 'song3', dau: 'co', baVai: 'song3', canhTay: 'baVai', khuyuPhu: 'canhTay', cangTay: 'canhTay', banTay: 'cangTay', ngon: 'banTay', ngonCai: 'banTay', dui: 'hong', goiPhu: 'dui', ongChan: 'dui', banChan: 'ongChan', muiChan: 'banChan' };

/** treo: xương thêm cho đồ đi kèm, tên -> [xương cha, chỗ treo]. */
export function taoXuong(T, so, treo = {}) {
  const cho = { ...choXuong(so), ...Object.fromEntries(Object.entries(treo).map(([ten, [, p]]) => [ten, p])) };
  const xuong = {};
  const ds = [];
  for (const [ten, p] of Object.entries(cho)) {
    const goc = ten.replace(/[PT]$/, '');
    const ben = ten.slice(goc.length);
    const cha = treo[ten]?.[0] ?? (CHA[goc] && (cho[CHA[goc] + ben] ? CHA[goc] + ben : CHA[goc]));
    const x = xuong[ten] = new T.Bone();
    x.name = ten;
    x.position.set(...p.map((v, i) => v - (cha ? cho[cha][i] : 0)));
    if (cha) xuong[cha].add(x);
    ds.push(x);
  }
  return { cho, xuong, ds, so: Object.fromEntries(ds.map((x, i) => [x.name, i])) };
}

/** Gọi sau khi đặt góc các khớp, trước khi vẽ. */
export function datPhu({ xuong }) {
  for (const [phu, chinh] of Object.entries(KHOP_PHU)) for (const [b] of BEN) {
    const [p, c] = [xuong[phu + b], xuong[chinh + b]];
    p.quaternion.identity().slerp(c.quaternion, 0.5);
    const g = 2 * Math.acos(Math.min(1, Math.abs(c.quaternion.w)));
    p.scale.set(1, 1, 1 + PHONG * Math.min(1, g / 2.1) ** 2);
  }
}
