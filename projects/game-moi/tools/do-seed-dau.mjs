// Dò seed cho chuyến đầu của người mới (demo-d4.md bước 9): gần cửa khí phải có phế liệu, quặng trên đường bay, hòm, Driftmoth, không hazard.
// Mọi thứ cần học nằm trong khu Gần, không có Sting Krill hay Arc Eel trong 20 u quanh đường bay đầu: cửa khí, hai vòng sáng, rồi quặng, hòm, Driftmoth, cái nào gần thì tới trước.
//   cd projects/game-moi && node tools/do-seed-dau.mjs [--tu 1] [--den 200] [--kiem]
// --kiem: chỉ kiểm SEED_DAU đang dùng.
import { nap, dungMap } from './kiem-map-dang-a.mjs';
import { vongSang } from '../greybox-web/src/tools/chi-dan.mjs';
import { khuTai } from '../greybox-web/src/map/vien.mjs';
import { SEED_DAU } from '../greybox-web/src/game/index.mjs';

const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const DU = 20;
const cachDoan = (p, a, b) => {
  const [dx, dz] = [b.x - a.x, b.z - a.z];
  const k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(a.x + dx * k - p.x, a.z + dz * k - p.z);
};
/** Điểm càng thấp càng gần, null là thiếu thứ cần học. */
export function chamSeed(map) {
  const [vong, q] = vongSang(map);
  if (!q) return null;
  const trongKhu = (ds, r) => ds.filter((v) => xa(v, q) <= r && khuTai(map, v.x, v.z)?.id === 'Near').sort((a, b) => xa(a, q) - xa(b, q));
  const gan = (ds, r) => ds.map((v) => xa(v, q)).filter((d) => d <= r);
  const loai = (k, ma) => map.nodes.filter((n) => n.kind === k && (!ma || n.contentId === ma));
  const phe = trongKhu(loai('Loose'), 30);
  const quang = trongKhu(loai('Node', 'SLV-102'), 28);
  const hom = trongKhu(loai('Container'), 50);
  const moth = trongKhu(map.creatures.filter((c) => c.contentId === 'DL-G01'), 35);
  const hz = map.hazardSites.flatMap((h) => [{ x: h.startX, z: h.startZ }, { x: h.endX, z: h.endZ }]);
  if (phe.length < 3 || !quang.length || !hom.length || !moth.length || gan(hz, 14).length) return null;
  const duong = [map.spawn, vong, q];
  for (const con = [quang[0], hom[0], moth[0]]; con.length;) {
    const cuoi = duong.at(-1);
    con.sort((a, b) => xa(a, cuoi) - xa(b, cuoi));
    duong.push(con.shift());
  }
  const du = map.creatures.filter((c) => c.contentId === 'DL-G04' || c.contentId === 'DL-G05').map((c) => Math.min(...duong.slice(1).map((v, i) => cachDoan(c, duong[i], v))));
  if (Math.min(...du) < DU) return null;
  const d = [phe[2], quang[0], hom[0], moth[0]].map((v) => xa(v, q));
  return { diem: d[0] + d[1] * 1.5 + d[2] + d[3], phe: d[0], quang: d[1], hom: d[2], moth: d[3], du: Math.min(...du) };
}

if (process.argv.some((a) => a.endsWith('do-seed-dau.mjs'))) {
  const db = nap();
  if (process.argv.includes('--kiem')) {
    const k = chamSeed(dungMap(db, SEED_DAU));
    console.log(k ? `ĐẠT seed ${SEED_DAU}: phế liệu thứ ba ${k.phe.toFixed(0)} u, quặng ${k.quang.toFixed(0)} u, hòm ${k.hom.toFixed(0)} u, Driftmoth ${k.moth.toFixed(0)} u, con dữ gần đường bay nhất ${k.du.toFixed(0)} u` : `HỎNG: seed ${SEED_DAU} thiếu thứ cần học, dò lại`);
    process.exit(k ? 0 : 1);
  }
  const co = process.argv.indexOf('--den');
  const ra = [];
  const tu = process.argv.indexOf('--tu');
  for (let s = Number(tu > 0 ? process.argv[tu + 1] : 1); s <= Number(co > 0 ? process.argv[co + 1] : 120); s++) { const k = chamSeed(dungMap(db, s)); if (k) ra.push({ s, ...k }); }
  ra.sort((a, b) => a.diem - b.diem);
  for (const r of ra.slice(0, 6)) console.log(`seed ${r.s}: điểm ${r.diem.toFixed(0)}, phế ${r.phe.toFixed(0)}, quặng ${r.quang.toFixed(0)}, hòm ${r.hom.toFixed(0)}, Driftmoth ${r.moth.toFixed(0)}, con dữ ${r.du.toFixed(0)}`);
}
