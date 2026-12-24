// Quét khung hình tìm chỗ trống (luật "mỗi khung hình là một cảnh kín", GD-113). Chạy trong trang Demo, vì phải vẽ thật:
//   mở http://127.0.0.1:8797/greybox-web/?map=seed:267 (hoặc ?map=cinder), rồi ở console:
//   const { quet } = await import('/tools/canh/quet-trong.mjs'); await quet(greybox, { buoc: 6 })
// Trống là một ô 3 x 3 u trên màn mà chênh sáng không quá NGUONG. Trả phần trăm khung còn hở và những chỗ tệ nhất.
import { bienCamera } from '/greybox-web/src/core/camera.mjs';

const NHO = 8; // thu ảnh 8 lần rồi mới đo
const NGUONG = 7; // mức sáng 0 tới 255

/** Phần diện tích trống của một khung xám w x h, ô vuông cạnh o px, bước nửa ô. */
export function phanTrong(xam, w, h, o, nguong = NGUONG) {
  const b = Math.max(1, Math.floor(o / 2));
  let [tong, trong] = [0, 0];
  for (let y = 0; y + o <= h; y += b) {
    for (let x = 0; x + o <= w; x += b) {
      let [min, max] = [255, 0];
      for (let j = y; j < y + o && max - min <= nguong; j++) for (let i = x; i < x + o; i++) { const v = xam[j * w + i]; if (v < min) min = v; if (v > max) max = v; }
      tong++;
      if (max - min <= nguong) trong++;
    }
  }
  return trong / tong;
}

export async function quet({ ctx, renderer, images }, { buoc = 6, vung = null, nhan = '' } = {}) {
  await images.sau;
  const { map, camera: cam } = ctx;
  for (const d of map.doors ?? []) d.open = true;
  const b = vung ?? map.bounds;
  const chan = (x, z) => map.solids.some((s) => (s.shape === 'circle' ? Math.hypot(s.x - x, s.z - z) < s.r + 0.4 : !s.rotDeg && Math.abs(s.x - x) < s.w / 2 + 0.4 && Math.abs(s.z - z) < s.d / 2 + 0.4));
  const cv = document.querySelector('canvas');
  const w = cv.width / NHO;
  const h = cv.height / NHO;
  const nho = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true });
  const lop = ctx.render.overlays.splice(0);
  const giu = [cam.x, cam.z];
  const bien = bienCamera(map) ?? {};
  const kep = (v, lo = -Infinity, hi = Infinity) => Math.max(lo, Math.min(hi, v));
  const ra = [];
  try {
    for (let x = b.minX + 1; x < b.maxX; x += buoc) {
      for (let z = b.minZ + 1; z < b.maxZ; z += buoc) {
        if (chan(x, z)) continue;
        [cam.x, cam.z] = [kep(x, bien.minX, bien.maxX), kep(z, bien.minZ, bien.maxZ)];
        renderer.draw({ camera: cam, player: { ...ctx.player, x, z }, hazards: [], time: 1, dt: 0.016 });
        nho.drawImage(cv, 0, 0, w, h);
        const px = nho.getImageData(0, 0, w, h).data;
        const xam = new Uint8Array(w * h);
        for (let i = 0; i < xam.length; i++) xam[i] = (px[i * 4] * 54 + px[i * 4 + 1] * 183 + px[i * 4 + 2] * 19) >> 8;
        ra.push({ x: Math.round(x), z: Math.round(z), trong: phanTrong(xam, w, h, Math.round((3 * 108 * cam.scale()) / NHO)) });
        if (ra.length % 20 === 0) await new Promise((r) => { setTimeout(r); });
      }
    }
  } finally {
    [cam.x, cam.z] = giu;
    ctx.render.overlays.push(...lop);
  }
  const ho = ra.filter((r) => r.trong > 0).sort((p, q) => q.trong - p.trong);
  return { nhan, khung: ra.length, ho: ho.length, phanTram: Math.round((ho.length / ra.length) * 100), teNhat: ho.slice(0, 8).map((r) => `(${r.x}; ${r.z}) ${Math.round(r.trong * 100)}%`) };
}
