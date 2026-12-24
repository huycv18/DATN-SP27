// Dò seed cho chuyến đầu của người mới (demo-d4.md bước 9): gần cửa khí phải có phế liệu, quặng trên đường bay, hòm, Driftmoth, không hazard.
//   cd projects/game-moi && node tools/do-seed-dau.mjs [--tu 1] [--den 200] [--kiem]
// --kiem: chỉ kiểm SEED_DAU đang dùng.
import { nap, dungMap } from './kiem-map-dang-a.mjs';
import { vongSang } from '../greybox-web/src/tools/chi-dan.mjs';
import { SEED_DAU } from '../greybox-web/src/game/index.mjs';

const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
/** Điểm càng thấp càng gần, null là thiếu thứ cần học. */
export function chamSeed(map) {
  const [, q] = vongSang(map);
  if (!q) return null;
  const gan = (ds, r) => ds.map((v) => xa(v, q)).filter((d) => d <= r).sort((a, b) => a - b);
  const loai = (k, ma) => map.nodes.filter((n) => n.kind === k && (!ma || n.contentId === ma));
  const phe = gan(loai('Loose'), 30);
  const quang = gan(loai('Node', 'SLV-102'), 28);
  const hom = gan(loai('Container'), 50);
  const moth = gan(map.creatures.filter((c) => c.contentId === 'DL-G01'), 35);
  const hz = map.hazardSites.flatMap((h) => [{ x: h.startX, z: h.startZ }, { x: h.endX, z: h.endZ }]);
  if (phe.length < 3 || !quang.length || !hom.length || !moth.length || gan(hz, 14).length) return null;
  return { diem: phe[2] + quang[0] * 1.5 + hom[0] + moth[0], phe: phe[2], quang: quang[0], hom: hom[0], moth: moth[0] };
}

if (process.argv.some((a) => a.endsWith('do-seed-dau.mjs'))) {
  const db = nap();
  if (process.argv.includes('--kiem')) {
    const k = chamSeed(dungMap(db, SEED_DAU));
    console.log(k ? `ĐẠT seed ${SEED_DAU}: phế liệu thứ ba ${k.phe.toFixed(0)} u, quặng ${k.quang.toFixed(0)} u, hòm ${k.hom.toFixed(0)} u, Driftmoth ${k.moth.toFixed(0)} u` : `HỎNG: seed ${SEED_DAU} thiếu thứ cần học, dò lại`);
    process.exit(k ? 0 : 1);
  }
  const co = process.argv.indexOf('--den');
  const ra = [];
  const tu = process.argv.indexOf('--tu');
  for (let s = Number(tu > 0 ? process.argv[tu + 1] : 1); s <= Number(co > 0 ? process.argv[co + 1] : 120); s++) { const k = chamSeed(dungMap(db, s)); if (k) ra.push({ s, ...k }); }
  ra.sort((a, b) => a.diem - b.diem);
  for (const r of ra.slice(0, 6)) console.log(`seed ${r.s}: điểm ${r.diem.toFixed(0)}, phế ${r.phe.toFixed(0)}, quặng ${r.quang.toFixed(0)}, hòm ${r.hom.toFixed(0)}, Driftmoth ${r.moth.toFixed(0)}`);
}
