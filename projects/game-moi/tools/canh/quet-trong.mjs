// Quét khung hình tìm chỗ trống (luật "mỗi khung hình là một cảnh kín", GD-113). Chạy trong trang Demo, vì phải vẽ thật:
//   mở http://127.0.0.1:8797/greybox-web/?map=seed:267 (hoặc ?map=cinder), rồi ở console:
//   const { quet } = await import('/tools/canh/quet-trong.mjs'); await quet(greybox, { buoc: 6 })
// Trống là một ô 3 x 3 u trên màn mà chênh sáng không quá NGUONG. Trả phần trăm khung còn hở và những chỗ tệ nhất.
import { bienCamera } from '/greybox-web/src/core/camera.mjs';
import { nong } from '/greybox-web/src/render/nong.mjs';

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

// Hình cảnh chỉ giải nén khi được vẽ tới (GD-129), bản pha màu làm dần mỗi khung (GD-130): vẽ, chờ về đủ rồi vẽ lại. Không chờ thì khung nào cũng báo trống.
async function veDu(ve) {
  ve();
  const luc = performance.now();
  while (nong.dangCho() > 0) {
    if (performance.now() - luc > 8000) throw new Error('hình cảnh không nạp xong sau 8 giây');
    await new Promise((r) => { setTimeout(r, 15); });
    ve();
  }
  for (let i = 0; i < 3; i++) { await new Promise((r) => { requestAnimationFrame(r); }); ve(); }
}

export async function quet({ ctx, renderer, images }, { buoc = 6, vung = null, trong = () => true, nhan = '' } = {}) {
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
        if (chan(x, z) || !trong(x, z)) continue;
        [cam.x, cam.z] = [kep(x, bien.minX, bien.maxX), kep(z, bien.minZ, bien.maxZ)];
        await veDu(() => renderer.draw({ camera: cam, player: { ...ctx.player, x, z }, hazards: [], time: 1, dt: 0.016 }));
        nho.drawImage(cv, 0, 0, w, h);
        const px = nho.getImageData(0, 0, w, h).data;
        const xam = new Uint8Array(w * h);
        for (let i = 0; i < xam.length; i++) xam[i] = (px[i * 4] * 54 + px[i * 4 + 1] * 183 + px[i * 4 + 2] * 19) >> 8;
        ra.push({ x: Math.round(x), z: Math.round(z), trong: phanTrong(xam, w, h, Math.round((3 * 108 * cam.scale()) / NHO)) });
      }
    }
  } finally {
    [cam.x, cam.z] = giu;
    ctx.render.overlays.push(...lop);
  }
  const ho = ra.filter((r) => r.trong > 0).sort((p, q) => q.trong - p.trong);
  return { nhan, khung: ra.length, ho: ho.length, phanTram: Math.round((ho.length / ra.length) * 100), teNhat: ho.slice(0, 8).map((r) => `(${r.x}; ${r.z}) ${Math.round(r.trong * 100)}%`), ho0: ho[0], moi: ra };
}

/** Điểm nằm trong đa giác [[x, z], ...]. */
export function trongVong(vong, x, z) {
  let co = false;
  for (let i = 0, j = vong.length - 1; i < vong.length; j = i++) {
    const [[xi, zi], [xj, zj]] = [vong[i], vong[j]];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) co = !co;
  }
  return co;
}

/** Chạy trong Edge ẩn do kiem-vung.mjs mở: quét, đo thời gian vẽ, chụp ba khung. bao(tên, nội dung) gửi về máy chủ. */
export async function kiemTrong({ ma, cho, vong, ben }, bao) {
  while (!globalThis.greybox?.ctx?.map || !globalThis.greybox.images?.size) await new Promise((r) => { setTimeout(r, 200); });
  const gx = globalThis.greybox;
  await gx.images.sau;
  const bang = await (await fetch('/greybox-web/anh/bang-anh.json')).json();
  // Bảng hình khai theo đợt: phòng trước, vật thể sau. Chờ đủ rồi mới kết luận là thiếu.
  const dem = () => Object.keys(bang.images).length - gx.images.size;
  for (const luc = performance.now(); dem() > 0 && performance.now() - luc < 40000;) await new Promise((r) => { setTimeout(r, 200); });
  await gx.images.sau;
  const thieu = dem();
  if (thieu > 0) throw new Error(`${thieu} hình không mở được, thường do máy cạn bộ nhớ. Chạy lại lúc máy rảnh`);
  const { ctx, renderer } = gx;
  const noi = ctx.map.places?.find((p) => p.id === cho);
  const phong = ctx.map.zones?.find((p) => p.id === ma);
  const diem = vong?.flat() ?? noi?.path.flatMap(([x, z]) => [[x - noi.r, z - noi.r], [x + noi.r, z + noi.r]]);
  const khung = ben ?? (ma === 'MAP' ? ctx.map.bounds : phong) ?? (diem && { minX: Math.min(...diem.map((p) => p[0])), maxX: Math.max(...diem.map((p) => p[0])), minZ: Math.min(...diem.map((p) => p[1])), maxZ: Math.max(...diem.map((p) => p[1])) });
  if (!khung) throw new Error(`không thấy ${ma} trên map`);
  const buoc = Math.max(2, Math.sqrt(((khung.maxX - khung.minX) * (khung.maxZ - khung.minZ)) / 250)); // khoảng 250 chỗ đứng
  // Cả map: bỏ bụi và sao trước khi đo, để khung chỉ có trời không lọt qua nhờ vệt bụi.
  if (ma === 'MAP') for (const m of ctx.c1.SpaceMood) for (const k of Object.keys(m)) if (/^(Dust(Back|Mid|Front)|Star)Percent$/.test(k)) m[k] = 0;
  const kq = await quet(gx, { buoc, vung: khung, trong: vong ? (x, z) => vong.some((v) => trongVong(v, x, z)) : ma === 'MAP' ? (x, z) => trongVong(ctx.map.rim.vien, x, z) : undefined }); // MAP: chỉ chỗ trong ranh, ngoài đó người chơi không tới được
  if (!kq.khung) throw new Error(`${ma}: không có chỗ nào đứng được`);
  // Ba khung: chỗ trống nhất, rồi hai chỗ xa nó và xa nhau nhất.
  const xa = (ds) => kq.moi.reduce((a, r) => { const d = Math.min(...ds.map((o) => Math.hypot(o.x - r.x, o.z - r.z))); return d > a.d ? { d, r } : a; }, { d: -1 }).r;
  const ba = [kq.ho0 ?? kq.moi[kq.moi.length >> 1]];
  ba.push(xa(ba)); ba.push(xa(ba));
  const cv = document.querySelector('canvas');
  const g = cv.getContext('2d');
  const { camera: cam } = ctx;
  const bien = bienCamera(ctx.map) ?? {};
  const kep = (v, lo = -Infinity, hi = Infinity) => Math.max(lo, Math.min(hi, v));
  const lop = ctx.render.overlays.splice(0);
  const ms = [];
  for (const [i, { x, z }] of ba.entries()) {
    [cam.x, cam.z] = [kep(x, bien.minX, bien.maxX), kep(z, bien.minZ, bien.maxZ)];
    const ve = () => renderer.draw({ camera: cam, player: { ...ctx.player, x, z }, hazards: [], time: 1, dt: 0.016 });
    await veDu(ve);
    g.getImageData(0, 0, 1, 1);
    const luc = performance.now();
    for (let n = 0; n < 30; n++) ve();
    g.getImageData(0, 0, 1, 1); // ép vẽ xong thật rồi mới bấm giờ
    ms.push((performance.now() - luc) / 30);
    await bao(String(i + 1), await new Promise((r) => { cv.toBlob(r, 'image/jpeg', 0.85); }));
  }
  ctx.render.overlays.push(...lop);
  const tron = (v) => Math.round(v * 10) / 10;
  return { nuaTrong: kq.moi.filter((r) => r.trong > 0.5).length, ho: kq.ho, khung: kq.khung, phanTram: kq.phanTram, teNhat: kq.teNhat, ms: tron(ms.sort((a, b) => a - b)[1]), msMax: tron(ms[2]), cho: ba.map((r) => `${r.x}; ${r.z}`) };
}
