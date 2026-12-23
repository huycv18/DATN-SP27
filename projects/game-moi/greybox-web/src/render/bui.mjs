// Dòng bụi quanh viền map mở (GD-095): vệt mảnh vụn chảy về map, đang bị cuốn thì chảy theo hướng cuốn.
// Vẽ ở mặt phẳng chơi, không bóng, không viền, để không nhầm với vật rắn hay H01. Số ở map.rim.decor.
// Dải bay tự do (từ map.rim.base tới map.rim.edge) có vệt thưa rồi dày dần, từ edge trở ra dày nhất.
// edge đổi được lúc đang bay, chưa có thì coi như trùng base (dải rộng 0).
import { createRng, hashSeed } from '../core/rng.mjs';

const mix = ([a, b], t) => a + (b - a) * t;

export const MAX_ALPHA = 0.4; // mo-ta-greybox-web.md mục 3 và 5.1, để không nhầm với vật rắn hay H01
export const BAND = [0.15, 0.7]; // phần ô có vệt ở mép trong và ngay trước viền (số tạm)
const INTO_MAP = 1; // vệt trôi lấn vào vùng gốc thì mờ hết trong 1 u

// Khoảng hở từ (x, z) tới hộp: { dx, dz, d } trỏ về phía hộp, d = 0 là đang ở trong.
function gap(box, x, z) {
  const dx = Math.max(box.minX, Math.min(box.maxX, x)) - x;
  const dz = Math.max(box.minZ, Math.min(box.maxZ, z)) - z;
  return { dx, dz, d: Math.hypot(dx, dz) };
}

// Các vệt trong một khung nhìn: { x, z, tx, tz, width (u), alpha }. Cùng ô và cùng giờ thì ra như nhau.
// flow là ctx.rimFlow. flow.run: quãng dòng cuốn đã đi (u), để tốc độ đổi mà vệt không nhảy.
export function streaksIn(map, area, time, flow = null, cache = new Map()) {
  const rim = map?.rim;
  const def = rim?.mode === 'open' && rim.base ? rim.decor?.streak : null;
  if (!def) return [];
  const { base } = rim;
  const edge = rim.edge ?? base;
  const calm = Math.max(0, base.minX - edge.minX, base.minZ - edge.minZ, edge.maxZ - base.maxZ);
  const size = Math.sqrt(100 / def.per100);
  const swept = !!flow?.active && !!flow.speed;
  const force = swept ? Math.min(1, flow.speed / (rim.maxSpeed || flow.speed)) : 0;
  const out = [];
  for (let i = Math.floor(area.minX / size); i <= Math.floor(area.maxX / size); i++) {
    for (let j = Math.floor(area.minZ / size); j <= Math.floor(area.maxZ / size); j++) {
      // Vệt thứ hai của ô chỉ hiện lúc đang cuốn, dòng càng mạnh càng nhiều ô có: dày theo speed.
      for (let n = 0; n < (swept ? 2 : 1); n++) {
      const key = `${i},${j},${n}`;
      let s = cache.get(key);
      if (!s) {
        const r = createRng(hashSeed(0, `bui:${key}`));
        cache.set(key, s = { x: (i + r()) * size, z: (j + r()) * size, keep: r(), phase: r(), length: r(), speed: r() });
      }
      if (n === 1 && s.keep > force) continue;
      let { dx, dz, d } = gap(edge, s.x, s.z);
      if (d) {
        if (d < def.from || d > def.to) continue; // ngoài viền: ô nào cũng có vệt
      } else {
        ({ dx, dz, d } = gap(base, s.x, s.z));
        if (!d || n === 1) continue; // trong vùng gốc không có vệt, vệt thứ hai chỉ ở ngoài viền
        if (s.keep > mix(BAND, Math.min(1, d / calm))) continue;
      }
      const ux = swept ? flow.x : dx / d;
      const uz = swept ? flow.z : dz / d;
      const speed = swept ? flow.speed : mix(def.flowSpeed, s.speed);
      const travel = size * 2;
      const run = swept ? flow.run ?? time * flow.speed : time * speed;
      const t = (run / travel + s.phase) % 1;
      const along = (t - 0.5) * travel;
      const len = mix(def.length, s.length);
      const x = s.x + ux * along;
      const z = s.z + uz * along;
      const deep = Math.min(x - base.minX, base.maxX - x, z - base.minZ, base.maxZ - z);
      const fade = Math.min(1, 3 * Math.sin(Math.PI * t)) * Math.min(1, 1 - deep / INTO_MAP);
      if (fade <= 0) continue;
      out.push({
        x, z, tx: x - ux * len, tz: z - uz * len,
        width: def.width * (0.85 + 0.15 * force),
        // Chỉ mờ ở hai đầu quãng, để vệt không hiện ra hay mất đột ngột.
        alpha: MAX_ALPHA * fade,
      });
      }
    }
  }
  return out;
}

export function createStreaks() {
  const cache = new Map();
  let run = 0;
  let before = 0;
  return (g, cam, map, time, width, height, flow) => {
    run += Math.max(0, Math.min(0.1, time - before)) * (flow?.active ? flow.speed : 0);
    before = time;
    const corners = [[0, 0], [width, 0], [0, height], [width, height]].map(([x, y]) => cam.toWorld(x, y));
    const xs = corners.map((c) => c.x);
    const zs = corners.map((c) => c.z);
    const list = streaksIn(map, { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(...zs), maxZ: Math.max(...zs) }, time, flow && { ...flow, run }, cache);
    if (!list.length) return;
    const k = cam.scale();
    g.lineCap = 'round';
    g.strokeStyle = '#96877A'; // nâu xám, mo-ta-greybox-web.md mục 3
    for (const s of list) {
      const a = cam.toScreen(s.x, s.z, 0);
      const b = cam.toScreen(s.tx, s.tz, 0);
      g.globalAlpha = s.alpha;
      g.lineWidth = Math.max(1, s.width * 108 * k);
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
    g.globalAlpha = 1;
    g.lineCap = 'butt';
  };
}
