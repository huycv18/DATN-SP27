// Đếm Driftlife trên map ghép thật (GD-125, map.md 2.4 và 8.3): số con, số nhóm mỗi khu, và phần khung hình dọc hai đường bay chính có ít nhất một nhóm.
//   cd projects/game-moi && node tools/dem-quai.mjs [--seed 20]
import { buildShape } from '../greybox-web/src/map/dang.mjs';
import { khuTai } from '../greybox-web/src/map/vien.mjs';
import { nap } from './kiem-map-dang-a.mjs';

const KHU = ['Near', 'Mid', 'Far'];
const LOAI = { 'DL-G01': 'Driftmoth', 'DL-G02': 'Skitter Ray', 'DL-G04': 'Sting Krill', 'DL-G05': 'Arc Eel' };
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

if (process.argv.some((a) => a.endsWith('dem-quai.mjs'))) {
  const i = process.argv.indexOf('--seed');
  const n = i > 0 ? Number(process.argv[i + 1]) : 20;
  const db = nap();
  const [a, b] = ['Morning', 'NightExpedition'].map((p) => demQuai(db, p, n));
  console.table(Object.fromEntries(Object.keys(a).map((k) => [k, { Ngày: a[k], Đêm: b[k] }])));
}
