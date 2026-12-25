// Đếm Driftlife trên map ghép thật (GD-125, map.md 2.4 và 8.3): số con, số nhóm mỗi khu, và phần khung hình dọc hai đường bay chính có ít nhất một nhóm.
//   cd projects/game-moi && node tools/dem-quai.mjs [--seed 20]
import { buildShape } from '../greybox-web/src/map/dang.mjs';
import { khuTai } from '../greybox-web/src/map/vien.mjs';
import { nap } from './kiem-map-dang-a.mjs';

const KHU = ['Near', 'Mid', 'Far'];
const LOAI = { 'DL-G01': 'Driftmoth', 'DL-G02': 'Skitter Ray', 'DL-G04': 'Sting Krill', 'DL-G05': 'Arc Eel' };
// Đường về (Lead giữ luật không sinh lại trong chuyến): bay hết đường chính tới cuối khu rồi quay lại đúng đường đó. Lượt đi lấy bớt nhóm theo ba mức:
// hết khoang 30 kg, mọi nhóm trong tầm Tether 7 u quanh đường, và mọi nhóm lọt vào khung hình (xấu nhất).
const TAM = 7;
const KHOANG = 30;
const KG = { 'DL-G01': 1.3, 'DL-G02': 1.8, 'DL-G04': 1.0, 'DL-G05': 7.5 }; // giữa MinWeight và MaxWeight ở CreatureStats.csv
const DU = 0.5; // u, tâm nhóm phải vào trong mép khung chừng này mới tính là thấy

/** Số trung bình mỗi map. */
export function demQuai(db, pha, soMap) {
  const size = db.Camera[0].Size;
  const [ngang, doc] = [size * (16 / 9) - DU, size * Math.SQRT2 - DU]; // nửa khung hình trên mặt bay, góc 45
  const ra = { con: 0, nhom: Object.fromEntries(KHU.map((k) => [k, 0])), loai: Object.fromEntries(Object.keys(LOAI).map((k) => [k, [0, 0]])), khung: Object.fromEntries(KHU.map((k) => [k, [0, 0]])), hienGan: 0, danhGan: Infinity, dong: 0 };
  for (let seed = 1; seed <= soMap; seed++) {
    const map = buildShape(db, { id: 'seed', seed, phase: pha }, { corridorWidth: 6, cacheValue: (c, f) => c[f] });
    if (map.usedFallback) throw new Error(`seed ${seed} phải dùng map dự phòng`);
    let gan = Infinity;
    for (const c of map.creatures) {
      ra.con += c.count;
      ra.nhom[khuTai(map, c.x, c.z)?.id]++;
      ra.loai[c.contentId][0]++;
      ra.loai[c.contentId][1] += c.count;
      const d = Math.hypot(c.x - map.spawn.x, c.z - map.spawn.z);
      if (c.contentId === 'DL-G01') gan = Math.min(gan, d);
      if (c.contentId === 'DL-G04' || c.contentId === 'DL-G05') ra.danhGan = Math.min(ra.danhGan, d);
    }
    ra.hienGan = Math.max(ra.hienGan, gan);
    for (const duong of db.MapShape.MainRoutes) {
      for (let i = 1; i < duong.length; i++) {
        const [a, b] = [duong[i - 1], duong[i]];
        const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])));
        for (let k = 0; k < n; k++) {
          const [x, z] = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
          const o = ra.khung[khuTai(map, x, z)?.id];
          if (!o) continue;
          const thay = map.creatures.filter((c) => Math.abs(c.x - x - c.z + z) * Math.SQRT1_2 <= ngang && Math.abs(c.x - x + c.z - z) * Math.SQRT1_2 <= doc);
          o[0]++;
          if (thay.length) o[1]++;
          ra.dong = Math.max(ra.dong, thay.reduce((s, c) => s + c.count, 0));
        }
      }
    }
  }
  const tb = (v) => Math.round((v / soMap) * 10) / 10;
  return {
    'Tổng số con': tb(ra.con), ...Object.fromEntries(KHU.map((k) => [`Nhóm ${k}`, tb(ra.nhom[k])])),
    ...Object.fromEntries(Object.entries(ra.loai).map(([k, [n, c]]) => [LOAI[k], `${tb(n)} nhóm, ${tb(c)} con`])),
    ...Object.fromEntries(KHU.map((k) => [`Khung có quái ${k}`, `${Math.round((ra.khung[k][1] / ra.khung[k][0]) * 100)}%`])),
    'Driftmoth gần bến nhất, map xa nhất (u)': tb(ra.hienGan * soMap), 'Loài tấn công gần bến nhất (u)': tb(ra.danhGan * soMap), 'Đông nhất trong một khung (con)': ra.dong,
  };
}

/** Phần khung hình có quái lúc bay về, trung bình qua soMap map. Trả { khu: { mức: phần trăm } }. */
export function demVe(db, pha, soMap) {
  const size = db.Camera[0].Size;
  const [ngang, doc] = [size * (16 / 9) - DU, size * Math.SQRT2 - DU];
  const trong = (c, [x, z]) => Math.abs(c.x - x - c.z + z) * Math.SQRT1_2 <= ngang && Math.abs(c.x - x + c.z - z) * Math.SQRT1_2 <= doc;
  const ra = Object.fromEntries(KHU.map((k) => [k, { 'Lúc đi': [0, 0], 'Về, đầy khoang 30 kg': [0, 0], 'Về, lấy hết trong 7 u': [0, 0], 'Về, lấy hết những gì đã thấy': [0, 0] }]));
  const d = db.MapShape.MainRoutes[0];
  const diem = d.slice(1).flatMap((b, i) => { const a = d[i]; const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]))); return Array.from({ length: n }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
  for (let seed = 1; seed <= soMap; seed++) {
    const map = buildShape(db, { id: 'seed', seed, phase: pha }, { corridorWidth: 6, cacheValue: (c, f) => c[f] });
    for (const khu of KHU) {
      const di = diem.slice(0, diem.findLastIndex(([x, z]) => khuTai(map, x, z)?.id === khu) + 1);
      const gap = map.creatures.map((c) => ({ c, luc: di.findIndex((p) => Math.hypot(c.x - p[0], c.z - p[1]) <= TAM) })).filter((o) => o.luc >= 0).sort((a, b) => a.luc - b.luc).map((o) => o.c);
      let kg = 0;
      const lay = [];
      for (const c of gap) { if (kg >= KHOANG) break; lay.push(c); kg += c.count * KG[c.contentId]; }
      const con = { 'Lúc đi': map.creatures, 'Về, đầy khoang 30 kg': map.creatures.filter((c) => !lay.includes(c)), 'Về, lấy hết trong 7 u': map.creatures.filter((c) => !gap.includes(c)), 'Về, lấy hết những gì đã thấy': map.creatures.filter((c) => !di.some((p) => trong(c, p))) };
      for (const [ten, ds] of Object.entries(con)) for (const p of di) { ra[khu][ten][0]++; if (ds.some((c) => trong(c, p))) ra[khu][ten][1]++; }
    }
  }
  return Object.fromEntries(Object.keys(ra.Near).map((ten) => [ten, Object.fromEntries(KHU.map((k) => [k, `${Math.round((ra[k][ten][1] / ra[k][ten][0]) * 100)}%`]))]));
}

if (process.argv.some((a) => a.endsWith('dem-quai.mjs'))) {
  const i = process.argv.indexOf('--seed');
  const n = i > 0 ? Number(process.argv[i + 1]) : 20;
  const db = nap();
  const [a, b] = ['Morning', 'NightExpedition'].map((p) => demQuai(db, p, n));
  console.table(Object.fromEntries(Object.keys(a).map((k) => [k, { Ngày: a[k], Đêm: b[k] }])));
  for (const [ten, p] of [['Ngày', 'Morning'], ['Đêm', 'NightExpedition']]) { console.log(`Khung có quái khi bay tới cuối khu rồi về, ${ten.toLowerCase()}`); console.table(demVe(db, p, n)); }
}
