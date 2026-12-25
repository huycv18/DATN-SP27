// ART-78: bản nối thử sàn lòng The Keel vào render/ngach.mjs, chỉ dùng lúc chụp (quet_map.mjs với va=noi_keel.mjs). Tech Lead lấy làm mẫu.
// Hình keel-san.webp: tâm hình là tâm thân tàu (230; 34) trên sàn, PXU px cho 1 u trên màn, cắt theo đúng vùng lòng (catThan).
import { readFileSync } from 'node:fs';
export const TEP = '/greybox-web/src/render/ngach.mjs';
export const TINH = { '/__keel.webp': () => readFileSync(new URL('gpt/KEEL/keel-san.webp', import.meta.url)) };
export const VA = [
  ["import { MAU } from './mau.mjs';", `import { MAU } from './mau.mjs';
const KEEL = new Image(); KEEL.src = '/__keel.webp'; await KEEL.decode();
const PXU = 94.7;`],
  ['      toSan(painter, cam, entry, b, 0);', `      const g = document.querySelector('canvas').getContext('2d');
      const k = (108 * cam.scale()) / PXU;
      const p = cam.toScreen(b.hull.x, b.hull.z, 0);
      g.save();
      g.beginPath();
      b.noc.forEach(([x, z], i) => { const q = cam.toScreen(x, z, 0); if (i) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); });
      g.clip();
      g.drawImage(KEEL, p.x - (KEEL.width / 2) * k, p.y - (KEEL.height / 2) * k, KEEL.width * k, KEEL.height * k);
      g.restore();`],
];
