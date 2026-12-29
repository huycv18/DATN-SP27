// Cổng của chuyến đầu (GD-166, map.md 2.4.1): chỗ đặt an toàn, đồ bảo đảm đủ sửa Khoang neo dù nhặt sót một phần tư, về trạm dưới 5 phút.
//   cd projects/game-moi && node tools/kiem-chuyen-dau.mjs [--lan 2000]
import { readFileSync } from 'node:fs';
import { nap, dungMap } from './kiem-map-dang-a.mjs';
import { docCsv } from '../greybox-web/src/data/chuong-1.mjs';
import { penetration } from '../greybox-web/src/player/collision.mjs';
import { trongVien } from '../greybox-web/src/map/vien.mjs';
import { SEED_DAU } from '../greybox-web/src/game/index.mjs';

const bang = (t) => docCsv(readFileSync(new URL(`../config/chuong-1/${t}.csv`, import.meta.url), 'utf8'));
const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const so = (v, n = 1) => v.toFixed(n).replace('.', ',');
const loi = [];
const sai = (dk, chu) => { if (dk) loi.push(chu); };

const cho = bang('FirstTripNode').sort((a, b) => a.Order - b.Order).map((r) => ({ id: r.FirstTripNodeID, ma: r.ResourceNodeID, x: r.PosX, z: r.PosZ, do: Object.fromEntries(r.LootFixed.split(';').map((v) => v.split(':')).map(([k, n]) => [k, Number(n)])) }));
const map = dungMap(nap(), SEED_DAU);
const kieu = Object.fromEntries(bang('ResourceNode').map((r) => [r.ResourceNodeID, r]));

// 1. Chỗ đặt
const VE = { x: -3, z: Math.max(map.corridor.minZ + 2, Math.min(map.corridor.maxZ - 2, cho.at(-1).z)) };
const duong = [map.spawn, ...cho, VE];
const doc = duong.slice(1).flatMap((b, i) => { const a = duong[i]; const n = Math.ceil(xa(a, b) / 0.5); return Array.from({ length: n + 1 }, (_, k) => ({ x: a.x + ((b.x - a.x) * k) / n, z: a.z + ((b.z - a.z) * k) / n })); });
const cachDuong = (p) => Math.min(...doc.map((q) => xa(p, q)));
for (const c of cho) {
  sai(penetration(map, c.x, c.z, 1.5) > 0, `${c.id} cách vật cản dưới 1,5 u`);
  sai(!trongVien(map.rim.vien, c.x, c.z), `${c.id} ngoài viền map`);
  for (const d of cho) sai(d !== c && xa(c, d) < 2, `${c.id} và ${d.id} sát nhau dưới 2 u`);
}
sai(cho.slice(4).some((c, i) => xa(c, cho[i + 3]) > 8), 'có hai chỗ liền nhau cách quá 8 u, chỗ này không thấy chỗ kia'); // quãng FT-03 tới FT-04 có hai vòng sáng dẫn
sai(doc.some((q) => q.x > 0 && penetration(map, q.x, q.z, 0.5) > 0), 'đường nối thẳng đâm vào vật cản');
const du = Math.min(...map.creatures.filter((c) => c.contentId === 'DL-G04' || c.contentId === 'DL-G05').map(cachDuong));
const hz = Math.min(...map.hazardSites.flatMap((h) => Array.from({ length: 41 }, (_, k) => cachDuong({ x: h.startX + ((h.endX - h.startX) * k) / 40, z: h.startZ + ((h.endZ - h.startZ) * k) / 40 }))));
sai(du < 40, `loài tấn công cách đường ${so(du)} u, cần 40`);
sai(hz < 14, `hazard cách đường ${so(hz)} u, cần 14`);

// 2. Đồ: bỏ sót bất kỳ một phần tư số chỗ, trường hợp xấu nhất
const kg = Object.fromEntries(bang('ItemDefinition').map((r) => [r.ItemDefinitionID, r.UnitWeightKg]));
const can = Object.fromEntries(bang('Ingredient').filter((r) => r.RecipeID === 'RPR-KH04').map((r) => [r.RequiredItemID, r.RequiredQuantity]));
const roi = cho.filter((c) => c.ma !== 'SLV-102');
const sot = Math.ceil(roi.length / 4);
const xau = (ma) => roi.map((c) => c.do[ma] ?? 0).sort((a, b) => a - b).slice(0, roi.length - sot).reduce((t, v) => t + v, 0);
const tong = (ma) => cho.reduce((t, c) => t + (c.do[ma] ?? 0), 0);
const loai = [...new Set(cho.flatMap((c) => Object.keys(c.do)))].sort();
const nang = loai.reduce((t, k) => t + tong(k) * kg[k], 0);
sai(nang > 30, `cả đường nặng ${so(nang)} kg, quá Cargo 30`);
for (const [k, n] of Object.entries(can)) sai(xau(k) < n, `${k}: sót ${sot} chỗ còn ${xau(k)}, giá sửa neo cần ${n}`);

// 3. Thời gian, mô phỏng: mỗi chỗ có quãng tìm và ngắm, bay không thẳng, đọc chỉ dẫn. Mọi hệ số là giả định, playtest thay sau.
let s = 2212;
const r = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
const LAN = Number(process.argv[process.argv.indexOf('--lan') + 1]) || 2000;
const HO_SO = [['Mới, chậm', 0.45, 6, 12, 0.25], ['Trung bình', 0.7, 3, 6, 0.1]]; // tên, phần tốc độ đi đúng hướng, giây tìm mỗi chỗ, giây đọc mỗi chỉ dẫn, xác suất sót
const TOC = 4.8; const CHI_DAN = 8;
const giayLam = (c) => ({ Loose: 1, Container: 3 }[kieu[c.ma].Kind] ?? (kieu[c.ma].MaxDurability / 10) * 0.5);
const ket = HO_SO.map(([ten, hs, tim, doc_, bo]) => {
  const ra = Array.from({ length: LAN }, () => {
    let t = CHI_DAN * doc_ * (0.7 + 0.6 * r()); let vi = map.spawn; const co = {};
    const lay = (c) => { t += xa(vi, c) / (TOC * hs) + tim * (0.5 + r()) + giayLam(c); vi = c; for (const [k, n] of Object.entries(c.do)) co[k] = (co[k] ?? 0) + n; };
    const xong = () => Object.entries(can).every(([k, n]) => (co[k] ?? 0) >= n);
    const con = cho.filter((c) => (r() < bo ? true : (lay(c), false)));
    const mot = xong(); // đủ ngay lượt đầu, chưa phải quay lại
    while (!xong() && con.length) { con.sort((a, b) => xa(a, vi) - xa(b, vi)); lay(con.shift()); } // dấu hướng chỉ tới chỗ còn sót
    return { t: (t + xa(vi, VE) / (TOC * hs) + 5) / 60, mot, du: xong() };
  });
  const p = ra.map((v) => v.t).sort((a, b) => a - b);
  return { ten, p50: p[LAN >> 1], p95: p[Math.floor(LAN * 0.95)], du: ra.filter((v) => v.du).length / LAN, mot: ra.filter((v) => v.mot).length / LAN };
});
for (const k of ket) sai(k.du < 0.95, `${k.ten}: chỉ ${Math.round(k.du * 100)}% đủ đồ sau một chuyến, cần 95%`);
sai(ket[0].p95 > 5, `người mới P95 ${so(ket[0].p95)} phút, cần dưới 5`);

const dai = duong.slice(1).reduce((t, b, i) => t + xa(duong[i], b), 0);
console.log(`Seed ${SEED_DAU}. Đường ${so(dai, 0)} u, xa cửa khí nhất ${so(Math.max(...cho.map((c) => xa(c, map.spawn))), 0)} u. Loài tấn công cách đường ${so(du, 0)} u, hazard ${so(hz, 0)} u. Nhặt hết nặng ${so(nang)} kg.`);
console.log(`Sót ${sot} trong ${roi.length} chỗ: ${loai.map((k) => `${k} có ${tong(k)}, xấu nhất còn ${xau(k)}${can[k] ? `, giá ${can[k]}` : ''}`).join('. ')}`);
for (const k of ket) console.log(`${k.ten}: P50 ${so(k.p50)} phút, P95 ${so(k.p95)} phút, đủ đồ sửa neo ${Math.round(k.du * 100)}%, trong đó ${Math.round(k.mot * 100)}% không phải quay lại`);
for (const l of loi) console.log(`  - ${l}`);
console.log(loi.length ? 'HỎNG' : 'ĐẠT');
process.exit(loi.length ? 1 : 0);
