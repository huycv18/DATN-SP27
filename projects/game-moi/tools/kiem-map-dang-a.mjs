// Cổng của map dáng A ghép theo seed (map.md 2.14, 3.11, ban-giao/greybox-web/map-dang-a.md "Phải đạt").
//   cd projects/game-moi && node tools/kiem-map-dang-a.mjs [--seed 120] [--phan i/n] [--do 24] [--he-so 0.5]
// --do: số map đo kỹ (lách tắt, quãng bay trống). --he-so: thử hệ số mật độ khác cho khu Gần và Giữa, không đổi file.
import { readFileSync } from 'node:fs';
import { loadMapData } from '../greybox-web/src/map/load.mjs';
import { buildShape } from '../greybox-web/src/map/dang.mjs';
import { kheHo } from '../greybox-web/src/map/ghep-dang.mjs';
import { ganVien, khuTai, trongVien } from '../greybox-web/src/map/vien.mjs';
import { cachVat, oToiDuoc, taoLuoi, truongKhoangCach } from '../greybox-web/src/metrics/duong.mjs';
import { createRng } from '../greybox-web/src/core/rng.mjs';

const doc = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const KHU = ['Near', 'Mid', 'Far'];
const TOC = 6; // u/s
const SIZE = doc('ban-giao/greybox-web/greybox-map.json').Camera[0].Size;
const [NGANG, DOC] = [SIZE * 1.778, SIZE * Math.SQRT2]; // nửa khung hình trên mặt bay, góc 45
const BAY_LO = doc('ban-giao/greybox-web/greybox-map.json').MapBounds.OpenRim.CalmWidth + 3.3; // dải bay tự do cộng quãng bay lố
// Tech Lead đặt. Cắt góc ở mũi đất trong dải bay tự do lợi khoảng 30 tới 35 u, tức 5 đến 6 giây. Lách qua bờ thì từ 70 u trở lên.
const LACH_TOI_DA = 40;
const DA_GAN_TOI_DA = 0.6; // viên mỗi 1000 u2, khu Gần phải thoáng nhất (gd-world 2026-12-24)

export function nap(heSo = null) {
  const db = loadMapData(doc('ban-giao/greybox-web/greybox-map.json'));
  db.MapShape = doc('ban-giao/greybox-web/map-dang-a.json');
  if (heSo !== null) Object.assign(db.SpawnProfile[0], { DensityMultiplierNear: heSo, DensityMultiplierMid: heSo });
  return db;
}
export const dungMap = (db, seed) => buildShape(db, { id: 'seed', seed, phase: 'Morning' }, { corridorWidth: 6, cacheValue: (c, f) => c[f] });

const toaTruong = (map, banKinh, xaVien) => {
  const b = map.bounds;
  const luoi = taoLuoi({ solids: map.solids, ...b, o: 1, banKinh, vien: map.rim.vien, xaVien });
  const t = truongKhoangCach(luoi, (x, z) => Math.hypot(x - 3, z - 36) < 1.2);
  const tai = (x, z, r = 1.5) => {
    let m = Infinity;
    const [i, j] = [Math.floor(x - luoi.minX), Math.floor(z - luoi.minZ)];
    for (let q = -Math.ceil(r); q <= r; q++) for (let p = -Math.ceil(r); p <= r; p++) m = Math.min(m, t[(j + q) * luoi.nx + i + p] ?? Infinity);
    return m;
  };
  return { luoi, t, tai };
};

// Như toaTruong nhưng chỉ trả 0 hoặc Infinity: tới được hay không.
const toaLoang = (map, banKinh, xaVien) => {
  const luoi = taoLuoi({ solids: map.solids, ...map.bounds, o: 1, banKinh, vien: map.rim.vien, xaVien });
  const seen = oToiDuoc(luoi, 6, 36);
  return { tai: (x, z, r = 1.5) => {
    const [i, j] = [Math.floor(x - luoi.minX), Math.floor(z - luoi.minZ)];
    for (let q = -Math.ceil(r); q <= r; q++) for (let p = -Math.ceil(r); p <= r; p++) if (seen[(j + q) * luoi.nx + i + p]) return 0;
    return Infinity;
  } };
};

/** Lỗi của một map. nguon: greybox-map.json đã nạp. */
export function kiemMap(db, map) {
  const loi = [];
  const sai = (s) => loi.push(`seed ${map.seed}: ${s}`);
  if (map.usedFallback) { sai('phải dùng map dự phòng'); return loi; }
  const mo = map.pockets.filter((p) => p.open);
  const dem = (k) => mo.filter((p) => khuCua(db, p.id) === k).length;
  if (mo.length !== 7 || !mo.some((p) => p.id === 'NG-4') || dem('Near') !== 1 || dem('Mid') !== 3 || dem('Far') !== 3) sai(`ngách mở ${mo.map((p) => p.id)}`);
  const hep = toaLoang(map, 1.5, 0);
  const rong = toaLoang(map, 0.4, BAY_LO);
  for (const p of map.pockets) {
    const at = p.rooms[0] ?? map.belly.hull;
    if (p.open && !(hep.tai(at.x, at.z, 5) < Infinity)) sai(`${p.id} đang mở mà không có lối rộng 3 u`);
    if (!p.open && rong.tai(at.x, at.z, 3) < Infinity) sai(`${p.id} đang đóng mà vẫn vào được`);
    if (!p.open && [...map.nodes, ...map.creatures, ...map.caches].some((o) => p.rooms.some((k) => Math.hypot(o.x - k.x, o.z - k.z) < 8))) sai(`${p.id} đang đóng mà có đồ bên trong`);
  }
  for (const [ten, list] of [['node', map.nodes], ['Driftlife', map.creatures], ['Beacon', map.beacons], ['Cache', map.caches]]) {
    for (const o of list) if (!trongVien(map.rim.vien, o.x, o.z) || !(rong.tai(o.x, o.z, 1) < Infinity) || map.solids.some((s) => Math.hypot(s.x - o.x, s.z - o.z) < 80 && cachVat(s, o.x, o.z) < 0.3)) sai(`${ten} ${o.id} ngoài viền, trong khối hoặc không tới được`);
  }
  // Trần đàn cùng loài mỗi ô 40 x 24 u, và khoảng trống sinh vật trước cửa khí Ember. Node đặt tay ở Ember không tính.
  for (const k of db.SpawnRules[0].MaxGroupsPerChunk) {
    const o = {};
    for (const c of map.creatures) if (c.contentId === k.ContentID && khuTai(map, c.x, c.z)?.id === k.DepthTag) { const q = `${Math.floor(c.x / 40)},${Math.floor((c.z + 120) / 24)}`; o[q] = (o[q] ?? 0) + 1; }
    for (const [q, n] of Object.entries(o)) if (n > k.Count) sai(`ô ${q} khu ${k.DepthTag} có ${n} đàn ${k.ContentID}, quá ${k.Count}`);
  }
  for (const o of [...map.nodes.filter((n) => !n.id.startsWith('TN-')), ...map.creatures]) if (Math.hypot(o.x, o.z - 36) < 8) sai(`${o.id} cách cửa khí Ember dưới 8 u`);
  if (map.beacons.length !== 3) sai(`${map.beacons.length} Beacon`);
  const cot = map.beacons.map((b) => Math.floor(b.x / 40));
  if (cot.some((a, i) => cot.some((b, j) => j < i && Math.abs(a - b) < 2))) sai(`Beacon ở cột ${cot.map((c) => c + 1)}, phải cách nhau ít nhất 2 cột`);
  const cua = db.MapShape.ClearZones[0];
  const oCua = { shape: 'box', x: (cua.Min[0] + cua.Max[0]) / 2, z: (cua.Min[1] + cua.Max[1]) / 2, w: cua.Max[0] - cua.Min[0] - 0.2, d: cua.Max[1] - cua.Min[1] - 0.2, rotDeg: 0 };
  for (const s of map.solids) if (Math.hypot(s.x - oCua.x, s.z - oCua.z) < 100 && kheHo(s, oCua) <= 0) sai(`${s.id} nằm trong khoảng thoáng trước cửa Cinder`);
  if (map.caches.length !== 4) sai(`${map.caches.length} Oxygen Cache`);
  for (const id of ['SLV-102', 'SLV-104']) if (map.nodes.filter((n) => n.contentId === id && khuTai(map, n.x, n.z)?.id !== 'Far').length < 2) sai(`thiếu ${id} ở khu Gần và Giữa`);
  if (new Set(map.nodes.map((n) => n.id)).size !== map.nodes.length) sai('trùng mã node');
  const doi = map.solids.filter((s) => /^(\d|DA-(N|M|F))/.test(s.id));
  for (const s of doi) for (const o of map.solids) {
    if (o === s || s.id.split(':')[0] === o.id.split(':')[0] || (s.id.startsWith('DA-') && s.id.slice(0, s.id.lastIndexOf('-')) === o.id.slice(0, o.id.lastIndexOf('-')))) continue;
    if (Math.hypot(s.x - o.x, s.z - o.z) > 40 && Math.max(s.w ?? 0, o.w ?? 0) < 40) continue;
    const k = kheHo(s, o);
    if (k > 0 && k < 2.99) sai(`khe ${k.toFixed(2)} u giữa ${s.id} và ${o.id}`);
  }
  return loi;
}
const khuCua = (db, id) => db.MapShape.Pockets.find((p) => p.PocketID === id).DepthTag;

/** Quãng bay trống: bay từ cửa khí tới các điểm ngẫu nhiên theo đường ngắn nhất, đo số giây liền không có gì trong khung hình. */
export function doTrong(map) {
  const { luoi, t } = toaTruong(map, 1, 0);
  const diem = [...map.nodes, ...map.creatures, ...map.beacons, ...map.caches, ...map.hazardSites.flatMap((h) => [[h.startX, h.startZ], [h.endX, h.endZ], [(h.startX + h.endX) / 2, (h.startZ + h.endZ) / 2]].map(([x, z]) => ({ x, z }))),
    ...map.pockets.filter((p) => p.open).flatMap((p) => p.mouths)];
  const moc = map.solids.filter((s) => /^(CUM-MOC|CINDER)/.test(s.id));
  const khung = (o, x, z, lech = 0) => Math.abs(o.x - x - o.z + z) * Math.SQRT1_2 <= NGANG && Math.abs((o.x - x + o.z - z) * Math.SQRT1_2 + lech) <= DOC;
  const dung = (x, z) => diem.some((o) => khung(o, x, z)) || moc.some((s) => Math.abs(s.x - x) + Math.abs(s.z - z) < 90 && cachVat(s, x, z) <= DOC);
  const r = createRng(map.seed + 99);
  const ra = { dung: [], nhin: [] };
  for (const khu of KHU) {
    for (let n = 0, thu = 0; n < 4 && thu < 3000; thu++) {
      let [i, j] = [r.int(luoi.nx), r.int(luoi.nz)];
      if (!(t[j * luoi.nx + i] < Infinity) || khuTai(map, luoi.tamX(i), luoi.tamZ(j))?.id !== khu) continue;
      n++;
      const dai = { dung: 0, nhin: 0 };
      let khuDai = null;
      const xong = (k) => { if (dai[k]) ra[k].push([dai[k] / TOC, khuDai]); dai[k] = 0; };
      for (;;) {
        const [x, z] = [luoi.tamX(i), luoi.tamZ(j)];
        const co = dung(x, z);
        const ngam = co || map.sights.some((s) => khung(s, x, z, -2));
        let best = null;
        for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const v = t[(j + b) * luoi.nx + i + a]; if (v < (best?.v ?? t[j * luoi.nx + i])) best = { a, b, v }; }
        if (!best) break;
        const buoc = Math.hypot(best.a, best.b);
        khuDai = khuTai(map, x, z)?.id ?? khuDai;
        if (co) xong('dung'); else dai.dung += buoc;
        if (ngam) xong('nhin'); else dai.nhin += buoc;
        i += best.a; j += best.b;
      }
      xong('dung'); xong('nhin');
    }
  }
  return ra;
}

/** Bay ra ngoài viền thì tới ngách, vùng, cụm mốc hay Beacon nhanh hơn được nhiều nhất bao nhiêu u. Góc khuất sau một xác lẻ thì không tính. */
export function doLach(map) {
  const trong = toaTruong(map, 0.4, 0);
  const ngoai = toaTruong(map, 0.4, BAY_LO);
  let max = 0;
  let o = null;
  const dich = [...map.pockets.filter((p) => p.open).map((p) => [p.id, p.rooms[0] ?? map.belly.hull]), ...map.labels.map((l) => [l.name, l]), ...map.beacons.map((b) => [b.id, b]),
    ...map.solids.filter((s) => s.id.startsWith('CUM-MOC')).map((s) => [s.id, s])];
  for (const [ten, d] of dich) {
    const [a, b] = [trong, ngoai].map((t) => t.tai(d.x, d.z, 6));
    if (a < Infinity && a - b > max) { max = a - b; o = ten; }
  }
  return { max, o };
}

// Ca hỏng cố ý: phá một map đang đúng, cổng phải bắt được.
const CA_HONG = [
  ['Mở thêm một ngách', 'ngách mở', (m) => { m.pockets.find((p) => !p.open).open = true; }],
  ['Rút đá bịt ngách đóng', 'vẫn vào được', (m) => { m.solids = m.solids.filter((s) => !s.id.startsWith('BIT-')); }],
  ['Bịt một ngách đang mở', 'không có lối', (m) => { const p = m.pockets.find((o) => o.open && o.rooms.length); m.solids.push({ id: 'THU', shape: 'circle', x: p.rooms[0].x, z: p.rooms[0].z, r: 24 }); }],
  ['Kê khối trước cửa Cinder', 'cửa Cinder', (m) => { m.solids.push({ id: 'THU', shape: 'box', x: 100, z: 45, w: 4, d: 4, rotDeg: 0 }); }],
  ['Đặt node trong khối', 'node', (m) => { const s = m.solids.find((o) => o.id.startsWith('CUM-MOC')); Object.assign(m.nodes[0], { x: s.x, z: s.z }); }],
  ['Hai Beacon ở cột kề nhau', 'Beacon ở cột', (m) => { Object.assign(m.beacons[1], { x: m.beacons[0].x + 40, z: m.beacons[0].z }); }],
  ['Mất một Oxygen Cache', 'Oxygen Cache', (m) => { m.caches.pop(); }],
  ['Hai đàn Sting Krill một ô khu Gần', 'đàn DL-G04', (m) => { const c = m.creatures.find((o) => khuTai(m, o.x, o.z)?.id === 'Near'); m.creatures.push({ ...c, id: 'THU-1', contentId: 'DL-G04' }, { ...c, id: 'THU-2', contentId: 'DL-G04' }); }],
  ['Sinh vật sát cửa khí', 'cửa khí Ember', (m) => { Object.assign(m.creatures[0], { x: 5, z: 36 }); }],
  ['Khe 2 u giữa hai khối', 'khe 2.00', (m) => { m.solids.push({ id: '99-1:THU', shape: 'circle', x: 60, z: -20, r: 1 }, { id: '99-2:THU', shape: 'circle', x: 64, z: -20, r: 1 }); }],
];

const pv = (list, p) => { const a = [...list].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(p * a.length))] ?? 0; };

if (process.argv.some((a) => a.endsWith('kiem-map-dang-a.mjs'))) {
  const co = (ten, mac) => { const i = process.argv.indexOf(`--${ten}`); return i > 0 ? process.argv[i + 1] : mac; };
  const [soSeed, soDo, heSo] = [Number(co('seed', 120)), Number(co('do', 24)), co('he-so', null)];
  const [phan, tong] = co('phan', '1/1').split('/').map(Number);
  if (process.argv.includes('--tu-thu')) {
    const db = nap();
    let hong = kiemMap(db, dungMap(db, 1)).length ? 1 : 0;
    if (hong) console.log('Map gốc seed 1 đang có lỗi, sửa trước đã.');
    for (const [ten, chu, sua] of CA_HONG) {
      const m = dungMap(db, 1);
      sua(m);
      const bat = kiemMap(db, m).some((l) => l.includes(chu));
      if (!bat) { hong++; console.log(`LỌT: ${ten}`); }
    }
    console.log(hong ? 'TỰ THỬ: HỎNG' : `TỰ THỬ: ĐẠT, bắt được ${CA_HONG.length}/${CA_HONG.length} ca`);
    process.exit(hong ? 1 : 0);
  }
  const db = nap(heSo === null ? null : Number(heSo));
  const kg = Object.fromEntries(db.NodeInteraction.map((n) => [n.ContentID, n.AverageKg]));
  // map.md 3.1: chunk trùng chỗ với chuyến trước tối đa một nửa số ô ghép. Bản lật tính là cùng chunk. Seed hai chuyến liền nhau không liên quan nhau nên hai seed bất kỳ là một cặp.
  const goc = Object.fromEntries(db.ChunkDefinition.map((c) => [c.ChunkDefinitionID, c.MirrorOf ?? c.ChunkDefinitionID]));
  let truoc = null; const trung = [];
  const loi = []; const tk = {}; const trong = { dung: [], nhin: [] }; let lach = { max: 0 }; let n = 0; let thuNhieu = 0; let ms = 0;
  const cong = (k, ten, v) => { (tk[k] ??= {})[ten] = (tk[k][ten] ?? 0) + v; };
  for (let s = phan; s <= soSeed; s += tong) {
    const t0 = performance.now();
    const map = dungMap(db, s);
    ms += performance.now() - t0;
    n++;
    thuNhieu = Math.max(thuNhieu, map.attempts ?? 0);
    loi.push(...kiemMap(db, map));
    const ghep = map.chunks.filter((c) => c.type).map((c) => goc[c.name]);
    if (truoc) trung.push(ghep.filter((c, i) => c === truoc[i]).length / ghep.length);
    truoc = ghep;
    for (const o of map.nodes) if (!o.id.startsWith('TN-') || !/^ember$/.test(db.MapShape.Example.Nodes.find((e) => e.NodeID === o.id)?.Scope ?? '')) { const k = khuTai(map, o.x, o.z)?.id ?? 'Mid'; cong(k, 'node', 1); cong(k, 'kg', kg[o.contentId]); }
    for (const o of map.creatures) cong(khuTai(map, o.x, o.z)?.id ?? 'Mid', 'nhóm', 1);
    for (const o of map.solids) if (o.kind === 'Asteroid' && /^(\d|DA-(N|M|F)|CUM|EMBER)/.test(o.id)) cong(khuTai(map, o.x, o.z)?.id ?? 'Mid', 'đá', 1);
    if (n * tong <= soDo) {
      const d = doTrong(map); for (const k of ['dung', 'nhin']) trong[k].push(...d[k]);
      if (n * tong <= soDo / 3) { const l = doLach(map); if (l.max > lach.max) lach = { ...l, seed: s }; }
    }
  }
  const dienTich = Object.fromEntries(KHU.map((k) => [k, db.MapShape.DepthAreas[k].reduce((t, v) => t + Math.abs(v.reduce((a, p, i) => { const q = v[(i + 1) % v.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, 0)]));
  const matDo = (k) => (1000 * (tk[k].đá ?? 0)) / n / dienTich[k];
  if (matDo('Far') < matDo('Near') * 3) loi.push(`đá khu Xa ${matDo('Far').toFixed(2)} viên mỗi 1000 u2, chưa gấp ba khu Gần ${matDo('Near').toFixed(2)}`);
  if (matDo('Near') > DA_GAN_TOI_DA) loi.push(`đá khu Gần ${matDo('Near').toFixed(2)} viên mỗi 1000 u2, quá ${DA_GAN_TOI_DA}`);
  if (Math.max(...trung) > 0.5) loi.push(`chunk trùng chỗ với chuyến trước ${(100 * Math.max(...trung)).toFixed(0)}%, quá một nửa`);
  if (lach.max > LACH_TOI_DA) loi.push(`seed ${lach.seed}: lách ra ngoài viền tắt được ${lach.max.toFixed(0)} u ở ${lach.o}`);
  console.log(`${n} seed, dựng ${(ms / n).toFixed(0)} ms, nhiều nhất ${thuNhieu} lần thử`);
  for (const k of KHU) console.log(`  ${k}: ${Object.entries(tk[k]).map(([a, v]) => `${a} ${(v / n).toFixed(1)}`).join(', ')}, đá mỗi 1000 u2 ${matDo(k).toFixed(2)}`);
  if (trong.dung.length) for (const [k, ten] of [['dung', 'đáng dừng'], ['nhin', 'đáng nhìn']]) console.log(`  quãng trống "${ten}": P50 ${pv(trong[k].map((v) => v[0]), 0.5).toFixed(1)}, P90 ${pv(trong[k].map((v) => v[0]), 0.9).toFixed(1)}, dài nhất ${Math.max(...trong[k].map((v) => v[0])).toFixed(1)} giây. P90 Gần / Giữa / Xa ${KHU.map((q) => pv(trong[k].filter((v) => v[1] === q).map((v) => v[0]), 0.9).toFixed(1)).join(' / ')}`);
  if (trung.length) console.log(`  chunk trùng chỗ giữa ${trung.length} cặp chuyến: trung vị ${(100 * pv(trung, 0.5)).toFixed(0)}%, nhiều nhất ${(100 * Math.max(...trung)).toFixed(0)}% của ${truoc.length} ô`);
  if (lach.o) console.log(`  lách tắt nhiều nhất ${lach.max.toFixed(1)} u, seed ${lach.seed} ở ${lach.o}`);
  for (const l of loi.slice(0, 12)) console.log(`LỖI ${l}`);
  console.log(loi.length ? `HỎNG ${loi.length} lỗi` : 'ĐẠT');
  process.exit(loi.length ? 1 : 0);
}
