// Ghép Vành đai ngoài có hình dáng theo seed (map.md 2.14, 3.11). Hàm thuần: cùng dữ liệu, cùng seed, cùng pha ra cùng kết quả.
// Cách làm: mỗi ô ghép bốc một chunk theo tỷ lệ loại của khu, đặt nghiêng một góc, bỏ vật nào chắn đường chính hay tạo khe hẹp,
// rồi loang trên lưới để chắc mọi thứ tới được. Không dùng luật khớp cổng: nối được hay không do phép loang quyết định.
import { createRng } from '../core/rng.mjs';
import { cachVat, chanVat, oToiDuoc, taoLuoi } from '../metrics/duong.mjs';
import { khungVien, khuTai, trongVien, ganVien } from './vien.mjs';

const KHE = 3; // khe nhỏ nhất giữa hai vật cản, map.md 3.11
const DUONG_CHINH = 2.75; // nửa bề rộng dọc hai đường chính và bốn hẻm
const LOI_PHU = 2; // nửa bề rộng lối tới ngách và vùng
const GOC = [8, 24]; // độ, chunk nằm nghiêng để thân tàu không song song theo lưới
const RIENG = /^(CUM-MOC|SONG-TAU|CINDER|EMBER|station-hull)/; // mốc cố định: không vật nào được đè lên. Bờ và xác lẻ thì chồng nhau được
const LAN_THU = 20;
const CUM_DA = { Near: 1, Mid: 5, Far: 40 }; // cụm đá lẻ mỗi khu, để khu Xa dày đá ít nhất gấp ba khu Gần
const BOT_DA = 0.8; // phần đá của chunk bỏ đi khi chunk nằm ở khu Gần, để khu Gần thoáng nhất (gd-world 2026-12-24)
const MO = { Near: 1, Mid: 2, Far: 3 }; // số ngách mở ngoài Bụng Tàu

const pick = (r, list) => list[Math.floor(r() * list.length)];
function weighted(r, list, w = (e) => e.Weight) {
  let t = r() * list.reduce((s, e) => s + w(e), 0);
  return list.find((e) => (t -= w(e)) < 0) ?? list.at(-1);
}
function shuffle(r, list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const tam = (s) => (s.shape === 'circle' ? s.r : Math.hypot(s.w, s.d) / 2);
// Vật rắn chia theo ô 16 u, để mỗi lần hỏi chỉ xét vật quanh đó thay vì cả nghìn vật.
const O_VAT = 16;
function luoiVat() {
  const o = new Map();
  let luot = 0;
  const quet = (s, r, lam) => {
    for (let i = Math.floor((s.x - r) / O_VAT); i <= Math.floor((s.x + r) / O_VAT); i++) for (let j = Math.floor((s.z - r) / O_VAT); j <= Math.floor((s.z + r) / O_VAT); j++) lam(i * 4096 + j);
  };
  return {
    them(s) {
      const dong = { s, r: tam(s), luot: 0 };
      quet(s, dong.r, (k) => { if (o.has(k)) o.get(k).push(dong); else o.set(k, [dong]); });
    },
    gan(s, xa) {
      const r = tam(s) + xa;
      const ra = [];
      luot++;
      quet(s, r, (k) => {
        for (const d of o.get(k) ?? []) {
          if (d.luot === luot) continue;
          d.luot = luot;
          if (Math.hypot(d.s.x - s.x, d.s.z - s.z) < d.r + r) ra.push(d.s);
        }
      });
      return ra;
    },
  };
}
function dinh(s) {
  const a = ((s.rotDeg ?? 0) * Math.PI) / 180;
  const [c, n] = [Math.cos(a), Math.sin(a)];
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [s.x + (i * s.w * c - j * s.d * n) / 2, s.z + (i * s.w * n + j * s.d * c) / 2]);
}

/** Khe giữa hai vật rắn, 0 khi chạm hay chồng nhau. */
export function kheHo(a, b) {
  if (a.shape === 'circle') return Math.max(0, cachVat(b, a.x, a.z) - a.r);
  if (b.shape === 'circle') return Math.max(0, cachVat(a, b.x, b.z) - b.r);
  const [pa, pb] = [dinh(a), dinh(b)];
  // Hai hộp chồng nhau khi không trục nào tách được chúng.
  const tach = [a, b].some((s) => {
    const g = ((s.rotDeg ?? 0) * Math.PI) / 180;
    return [[Math.cos(g), Math.sin(g)], [-Math.sin(g), Math.cos(g)]].some(([ux, uz]) => {
      const [ka, kb] = [pa, pb].map((p) => p.map(([x, z]) => x * ux + z * uz));
      return Math.max(...ka) < Math.min(...kb) || Math.max(...kb) < Math.min(...ka);
    });
  });
  if (!tach) return 0;
  return Math.max(0, Math.min(...pa.map(([x, z]) => cachVat(b, x, z)), ...pb.map(([x, z]) => cachVat(a, x, z))));
}

/** Các điểm cách nhau buoc u dọc một đường gấp khúc, bắt đầu từ lech phần của bước đầu. */
function diemDoc(duong, buoc, lech) {
  const ra = [];
  let con = buoc * lech;
  for (let i = 1; i < duong.length; i++) {
    const [[ax, az], [bx, bz]] = [duong[i - 1], duong[i]];
    const L = Math.hypot(bx - ax, bz - az);
    for (; con < L; con += buoc) ra.push([ax + ((bx - ax) * con) / L, az + ((bz - az) * con) / L]);
    con -= L;
  }
  return ra;
}

const doan = (id, ax, az, bx, bz, d) => ({
  id, shape: 'box', x: (ax + bx) / 2, z: (az + bz) / 2, w: Math.hypot(bx - ax, bz - az) || 0.01, d, rotDeg: (Math.atan2(bz - az, bx - ax) * 180) / Math.PI,
});

/** Vật bịt ngách đang đóng: đá và mảnh vỏ xen nhau ở cổ ngách và hai bên. */
const bitNgach = (p) => p.Neck.Plugs.map(([x, z], i) => ({
  id: `BIT-${p.PocketID}-${i + 1}`, x, z, h: 1.6, group: 'plug',
  ...(i % 3 === 1 ? { shape: 'box', w: 3, d: 2.8, rotDeg: i * 37, kind: 'Wreck' } : { shape: 'circle', r: 1.5, kind: 'Asteroid' }),
}));

/**
 * Bố cục và nội dung của một chuyến. db: dữ liệu đã nạp (có bản lật). coDinh: vật rắn đứng yên. base: { vien, holes, areas }.
 * Trả null khi quá số lần thử, nơi gọi dùng map ví dụ. Nghỉ giữa chừng bằng yield để dựng dần được, xem core/tung-phan.mjs.
 */
export function* ghepDang(db, coDinh, base, seed, phase = 'Morning') {
  for (let attempt = 0; attempt < LAN_THU; attempt++) {
    const plan = yield* thu(db, coDinh, base, createRng((seed + Math.imul(attempt, 0x9E3779B9)) >>> 0), phase);
    if (plan) return { ...plan, attempts: attempt + 1 };
  }
  return null;
}

export function nhomBen(db, r, spawn, duocQuai, size) {
  const rules = db.SpawnRules[0];
  const ds = [];
  for (const e of db.SpawnEntry.filter((v) => v.ContentType === 'CreatureDefinition' && v.MinCount > 0 && db.SpawnEntryScope.some((s) => s.SpawnEntryID === v.SpawnEntryID && s.ChunkID === 'AN-EMBER'))) {
    for (let k = 0, thuLan = 0; k < e.MinCount && thuLan < 200; thuLan++) {
      const [g, d] = [r.range(-1, 1) * rules.EmberCreatureAngle * (Math.PI / 180), r.range(...rules.EmberCreatureDistance)];
      const at = [spawn.x + Math.cos(g) * d, spawn.z + Math.sin(g) * d];
      if (!duocQuai(at)) continue;
      ds.push({ id: `EMBER:C${++k}`, x: at[0], z: at[1], contentId: e.ContentID, count: size(e.ContentID) });
    }
  }
  return ds;
}

function* thu(db, coDinh, base, r, phase) {
  const S = db.MapShape;
  const E = S.Example;
  const { vien, holes } = base;
  const rules = db.SpawnRules[0];
  const spawn = db.SpawnProfile[0];
  const khu = (x, z) => khuTai(base, x, z)?.id ?? null;
  const density = (depth) => spawn[`DensityMultiplier${depth}`];
  const stochastic = (x) => Math.floor(x) + (r() < x - Math.floor(x) ? 1 : 0);

  // ---- ngách mở ----
  const open = new Set(['NG-4']);
  for (const [depth, n] of Object.entries(MO)) {
    for (const p of shuffle(r, S.Pockets.filter((o) => o.DepthTag === depth && o.PocketID !== 'NG-4')).slice(0, n)) open.add(p.PocketID);
  }
  const mouths = S.Pockets.flatMap((p) => p.Mouths);

  // ---- vật cản ----
  const [cua, cinder] = [{ shape: 'circle', x: 0, z: 36, r: 20 }, S.ClearZones[0]];
  const trong = { // chỗ phải để trống: chạm vào là bỏ vật
    vung: [cua, { shape: 'box', x: (cinder.Min[0] + cinder.Max[0]) / 2, z: (cinder.Min[1] + cinder.Max[1]) / 2, w: cinder.Max[0] - cinder.Min[0], d: cinder.Max[1] - cinder.Min[1], rotDeg: 0 },
      ...mouths.map((m) => ({ shape: 'circle', x: m.Center[0], z: m.Center[1], r: m.Width / 2 + 3 })),
      ...E.Nodes.filter((n) => n.Scope).map((n) => ({ shape: 'circle', x: n.Position[0], z: n.Position[1], r: 2 })), // đồ cố định của cụm mốc và ngách
      ...S.Pockets.flatMap((p) => p.Rooms.map((k) => ({ shape: 'circle', x: k.Center[0], z: k.Center[1], r: Math.max(...k.Radii) })))],
    duong: [[S.MainRoutes, DUONG_CHINH], [S.SideRoutes, LOI_PHU]].flatMap(([list, nua]) => list.flatMap((d) => d.slice(1).map((q, i) => doan('duong', d[i][0], d[i][1], q[0], q[1], nua * 2)))),
  };
  const bit = S.Pockets.filter((p) => !open.has(p.PocketID)).flatMap(bitNgach);
  const vat = [];
  const kho = luoiVat();
  const khoTrong = luoiVat();
  [...trong.vung, ...trong.duong].forEach(khoTrong.them);
  const themVat = (...ds) => { vat.push(...ds); ds.forEach(kho.them); };
  themVat(...coDinh, ...bit);
  const gan = kho.gan; // vật nào cách s chưa tới xa u, tính theo vòng tròn bao
  const datDuoc = (s, bo = []) => trongVien(vien, s.x, s.z) && !holes.some((h) => trongVien(h, s.x, s.z)) && !trongVien(S.Belly.Interior, s.x, s.z)
    && !khoTrong.gan(s, 0).some((o) => kheHo(s, o) <= 0)
    && !gan(s, KHE).some((o) => { if (bo.includes(o)) return false; const k = kheHo(s, o); return k < KHE && (k > 0 || RIENG.test(o.id)); });

  yield;

  // Mỗi ô ghép một chunk. Hai ô kề nhau không cùng gốc, không cùng là chunk nguy hiểm cao.
  const cells = S.Grid.Cells.filter((c) => c.Kind === 'ghep');
  const goc = (c) => c.MirrorOf ?? c.ChunkDefinitionID;
  const pool = db.ChunkDefinition.filter((c) => !c.IsAnchor && !c.ClusterID);
  const W = db.MapLayout.find((m) => m.MapLayoutID === db.FallbackLayout.MapLayoutID);
  const placed = new Map();
  for (const cell of cells) {
    const [col, row] = cell.GridPosition;
    const ke = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => placed.get(`${col + a},${row + b}`)).filter(Boolean);
    const list = pool.filter((c) => c.DepthTags.includes(cell.DepthTag) && !ke.some((k) => goc(k.def) === goc(c) || (k.def.RiskTag === 'High' && c.RiskTag === 'High')));
    const cungLoai = (t) => list.filter((c) => c.ChunkType === t).length;
    const def = weighted(r, list, (c) => db.GeneratorSettings.ZoneTypeWeights[cell.DepthTag][c.ChunkType] / cungLoai(c.ChunkType));
    const nghieng = (r() < 0.5 ? -1 : 1) * r.range(...GOC);
    const a = (nghieng * Math.PI) / 180;
    const [cx, cz] = [(col + 0.5) * W.ChunkWidth, S.Grid.OriginZ + (row + 0.5) * W.ChunkHeight];
    const dat = ([x, z]) => { const [u, v] = [x - W.ChunkWidth / 2, z - W.ChunkHeight / 2]; return [cx + u * Math.cos(a) - v * Math.sin(a), cz + u * Math.sin(a) + v * Math.cos(a)]; };
    placed.set(`${col},${row}`, { cell, def, dat, nghieng, ma: `${col}-${row}` });
    if (placed.size % 6 === 0) yield;
  }
  for (const c of placed.values()) {
    for (const o of c.def.Obstacles) {
      if (c.cell.DepthTag === 'Near' && o.Kind === 'Asteroid' && r() < BOT_DA) continue;
      const [x, z] = c.dat(o.Center);
      const s = {
        id: `${c.ma}:${o.ObstacleID}`, x, z, h: o.Height, kind: o.Kind,
        ...(o.Shape === 'Circle' ? { shape: 'circle', r: o.Radius } : { shape: 'box', w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg + c.nghieng }),
      };
      if (datDuoc(s)) themVat(s);
    }
    yield;
  }
  // Cụm đá lẻ: các viên chạm nhau thành một khối, cả cụm hợp lệ mới đặt.
  const box = khungVien(vien);
  for (const [depth, n] of Object.entries(CUM_DA)) {
    for (let k = 0, tries = 0; k < n && tries < n * 40; tries++) {
      if (tries % 24 === 23) yield;
      let [x, z] = [r.range(box.minX, box.maxX), r.range(box.minZ, box.maxZ)];
      if (khu(x, z) !== depth) continue;
      const cum = [];
      const so = 4 + r.int(4);
      for (let i = 0; i < so; i++) {
        const bk = r.range(1, 2.6);
        if (i) { const g = r() * Math.PI * 2; const xa = (cum[i - 1].r + bk) * 0.85; x = cum[i - 1].x + Math.cos(g) * xa; z = cum[i - 1].z + Math.sin(g) * xa; }
        cum.push({ id: `DA-${depth}-${k + 1}-${i + 1}`, shape: 'circle', x, z, r: bk, h: Math.round(bk * 110) / 100, kind: 'Asteroid' });
      }
      if (!cum.every((s) => datDuoc(s, cum))) continue;
      themVat(...cum);
      k++;
    }
    yield;
  }

  // ---- loang: chỗ nào người bay tới được với khe KHE ----
  // Từ đây vat không đổi nữa, mỗi lần loang chỉ thêm phần them.
  const nen = taoLuoi({ solids: [], minX: box.minX, maxX: box.maxX, minZ: box.minZ, maxZ: box.maxZ, o: 1, banKinh: KHE / 2, vien });
  yield;
  for (let i = 0; i < vat.length; i += 80) { chanVat(nen, vat.slice(i, i + 80), KHE / 2); yield; }
  const loang = (them = []) => {
    const luoi = { ...nen, chan: nen.chan.slice() };
    chanVat(luoi, them, KHE / 2);
    const seen = oToiDuoc(luoi, 6, 36);
    // Tới được: có ô đã loang trong vòng rong u.
    return (x, z, rong = 1.5) => {
      const n = Math.ceil(rong);
      const [ci, cj] = [Math.floor(x - luoi.minX), Math.floor(z - luoi.minZ)];
      for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) if (ci + a >= 0 && ci + a < luoi.nx && cj + b >= 0 && cj + b < luoi.nz && seen[(cj + b) * luoi.nx + ci + a]) return true;
      return false;
    };
  };
  const toi = loang();
  yield;
  const tamNgach = S.Pockets.filter((p) => open.has(p.PocketID)).map((p) => p.Rooms[0]?.Center ?? S.Belly.Hull.Center);
  if (!tamNgach.every(([x, z]) => toi(x, z, 5))) return null;
  const thoang = (x, z, bk = 0.8) => !gan({ x, z, shape: 'circle', r: 0 }, bk).some((s) => cachVat(s, x, z) < bk);
  const duoc = ([x, z]) => trongVien(vien, x, z) && thoang(x, z) && toi(x, z);
  const duocQuai = ([x, z]) => trongVien(vien, x, z) && ganVien(vien, x, z).d > rules.CreatureObstacleClearance && thoang(x, z, rules.CreatureObstacleClearance) && toi(x, z);

  // ---- nội dung cố định: Ember Mooring, cụm mốc, ngách đang mở ----
  const conMo = (scope) => scope && (!scope.startsWith('NG-') || open.has(scope));
  const nodes = E.Nodes.filter((n) => conMo(n.Scope)).map((n) => ({ id: n.NodeID, x: n.Position[0], z: n.Position[1], contentId: n.ContentID, scope: n.Scope }));
  const hazards = E.Hazards.filter((h) => conMo(h.Scope)).map((h) => ({ id: h.HazardPlacementID, profileId: h.HazardProfileID, start: h.Start, end: h.End, fixed: true, scope: h.Scope }));

  // Marker của ô: chunk mang marker của nó, ô dựng tay dùng các điểm trống của ô.
  const marker = (c, type) => db.SpawnMarker.filter((m) => m.ChunkID === c.def.ChunkDefinitionID && m.MarkerType === type)
    .map((m) => ({ id: `${c.ma}:${m.SpawnMarkerID.split(':')[1]}`, goc: m.SpawnMarkerID, at: c.dat(m.LocalPosition), tags: m.HabitatTags }));
  const o = [];
  for (const c of placed.values()) {
    o.push({
      ma: c.ma, col: c.cell.GridPosition[0], depth: c.cell.DepthTag, type: c.def.ChunkType, chunk: c,
      res: marker(c, 'Resource').filter((m) => duoc(m.at)), cre: marker(c, 'Creature').filter((m) => duoc(m.at)), bea: marker(c, 'Beacon').filter((m) => duoc(m.at)),
    });
    if (o.length % 8 === 0) yield;
  }
  for (const c of S.Grid.Cells) {
    if (c.Kind !== 'tay' || c.Pocket) continue;
    const ma = c.GridPosition.join('-');
    const diem = c.Points.map((at, i) => ({ id: `${ma}:T${i + 1}`, at, tags: ['SmallDebris', 'PoweredWreck'] })).filter((m) => duoc(m.at));
    o.push({ ma, col: c.GridPosition[0], depth: c.DepthTag, type: 'OpenArea', chunk: null, res: diem.filter((_, i) => i % 2), cre: diem.filter((_, i) => i % 6 === 0), bea: [] });
  }

  yield;

  // ---- Beacon: một ở khu Giữa từ cột 6, một ở khu Xa tới cột 10, một ở khu Xa cột 11, 12 (đếm từ 1) ----
  const beacons = [];
  for (const [depth, tu, den] of [['Mid', 5, 11], ['Far', 0, 9], ['Far', 10, 11]]) {
    const hop = o.filter((c) => c.depth === depth && c.col >= tu && c.col <= den && beacons.every((b) => Math.abs(b.col - c.col) >= db.GeneratorSettings.BeaconMinColumnGap));
    // Ít chunk có marker Beacon lọt trong viền thì dùng điểm tài nguyên của ô.
    const list = hop.flatMap((c) => c.bea.map((m) => ({ c, m })));
    const du = list.length ? list : hop.flatMap((c) => c.res.map((m) => ({ c, m })));
    if (!du.length) return null;
    const { c, m } = pick(r, du);
    beacons.push({ id: `BC-${beacons.length + 1}`, x: m.at[0], z: m.at[1], col: c.col });
  }

  // ---- hazard ----
  const hinhHz = (p) => db.HazardProfile.find((h) => h.HazardProfileID === p.profileId);
  const vungHz = (p) => { const k = hinhHz(p); return doan(p.id, ...p.start, ...p.end, k.Shape === 'Circle' ? k.Radius * 2 : k.Width); };
  const tranh = [...beacons.map((b) => ({ shape: 'circle', x: b.x, z: b.z, r: rules.HazardBeaconMinDistance })), ...mouths.map((m) => ({ shape: 'circle', x: m.Center[0], z: m.Center[1], r: m.Width / 2 + 4 })), ...trong.vung.slice(0, 2)];
  const hzDuoc = (p) => {
    const v = vungHz(p);
    if (![p.start, p.end].every(([x, z]) => trongVien(vien, x, z) && !holes.some((h) => trongVien(h, x, z))) || tranh.some((t) => kheHo(v, t) <= 0)) return false;
    return hinhHz(p).Shape !== 'Circle' || !gan(v, 0).some((s) => kheHo(v, s) <= 0); // mảnh trôi không xuyên vật cản
  };
  const ghep = o.filter((c) => c.chunk);
  for (const depth of ['Near', 'Mid', 'Far']) {
    const here = ghep.filter((c) => c.depth === depth).map((c) => ({
      ...c,
      options: marker(c.chunk, 'Hazard').map((m) => db.HazardPlacement.filter((p) => p.SpawnMarkerID === m.goc)
        .map((p) => ({ id: `${c.ma}:${p.HazardPlacementID.split(':')[1] ?? p.HazardPlacementID}`, profileId: p.HazardProfileID, start: c.chunk.dat(p.Start), end: c.chunk.dat(p.End), markerId: m.id })).filter(hzDuoc)).filter((l) => l.length),
    }));
    let want = Math.round(spawn[`HazardChunkRatio${depth}`] * here.length);
    const list = shuffle(r, here.filter((c) => c.options.length));
    list.sort((a, b) => (b.type === rules.HazardFirstChunkType) - (a.type === rules.HazardFirstChunkType));
    for (const c of list) if (want-- > 0) for (const l of c.options) hazards.push(pick(r, l));
  }
  // Coi hazard là vật cản mà ngách hay Beacon không còn tới được thì bỏ bớt, để luôn có lối né.
  // Hazard cố định do gd-world đặt trong cụm mốc và ngách, chỗ nào chúng đã chắn sẵn thì không tính vào phép này.
  yield;
  const chiCoDinh = loang(hazards.filter((h) => h.fixed).map(vungHz));
  const can = [...tamNgach.map(([x, z]) => [x, z, 5]), ...beacons.map((b) => [b.x, b.z, 2])].filter((c) => chiCoDinh(...c));
  while (hazards.some((h) => !h.fixed)) {
    yield;
    const quaDuoc = loang(hazards.map(vungHz));
    if (can.every((c) => quaDuoc(...c))) break;
    hazards.splice(hazards.findLastIndex((h) => !h.fixed), 1);
  }

  // ---- Oxygen Cache: ngách đang mở giữ phần của nó, còn lại đặt ở ô trong khu ----
  const caches = E.Caches.filter((c) => c.Scope && open.has(c.Scope)).map((c) => ({ id: c.CacheID, x: c.Position[0], z: c.Position[1], depth: S.Pockets.find((p) => p.PocketID === c.Scope).DepthTag }));
  const oCache = new Set();
  for (const depth of ['Mid', 'Far']) {
    while (caches.filter((c) => c.depth === depth).length < rules.CacheDepthTags.filter((t) => t === depth).length) {
      const list = o.filter((c) => c.depth === depth && c.res.length && !oCache.has(c.ma));
      if (!list.length) return null;
      const c = pick(r, list);
      oCache.add(c.ma);
      const m = pick(r, c.res);
      c.res = c.res.filter((v) => v !== m);
      caches.push({ id: `CACHE-${c.ma}`, x: m.at[0], z: m.at[1], depth });
    }
  }
  const xaHet = ([x, z], xa) => [...caches, ...beacons].every((c) => Math.hypot(c.x - x, c.z - z) >= xa);

  yield;

  // ---- tài nguyên ----
  const loose = new Set(db.NodeInteraction.filter((n) => n.Kind === 'Loose').map((n) => n.ContentID));
  const dong = [];
  for (const c of o) {
    const entries = db.SpawnEntry.filter((e) => e.ContentType === 'ResourceNode' && e.Weight > 0 && db.SpawnEntryScope.some((s) => s.SpawnEntryID === e.SpawnEntryID && s.ChunkType === c.type));
    const free = c.res.filter((m) => xaHet(m.at, rules.CacheResourceMinDistance));
    const count = stochastic(c.res.length * spawn.ResourceMarkerFillRatio * density(c.depth));
    const scrapCap = Math.max(1, Math.floor(c.res.length * spawn.ScrapMaxRatio));
    let first = null;
    let scrap = 0;
    for (let i = 0; i < count && free.length && entries.length; i++) {
      const near = first && i < spawn.MaxClusterSize ? free.filter((m) => Math.hypot(m.at[0] - first[0], m.at[1] - first[1]) <= spawn.ClusterRadius) : [];
      const m = pick(r, near.length ? near : free);
      free.splice(free.indexOf(m), 1);
      first ??= m.at;
      const e = weighted(r, scrap < scrapCap ? entries : entries.filter((v) => !loose.has(v.ContentID)));
      if (loose.has(e.ContentID)) scrap++;
      dong.push({ id: m.id, x: m.at[0], z: m.at[1], contentId: e.ContentID, depth: c.depth });
    }
  }

  yield;

  // Đàn ngày và đàn đêm bốc số lần khác nhau. Phần đặt sau dùng luồng riêng để quặng và mốc nhìn giống nhau cả ngày (GD-176).
  const rSau = createRng(dong.reduce((h, n) => (Math.imul(h, 31) + Math.round(n.x * 100) + Math.round(n.z * 100)) >>> 0, 7));
  // ---- Driftlife ----
  const inPhase = (e) => !e.AllowedPhaseIDs?.length || e.AllowedPhaseIDs.includes(phase);
  const size = (id) => { const t = db.CreatureToken.find((k) => k.CreatureTokenID === id); return t.GroupMin + r.int(t.GroupMax - t.GroupMin + 1); };
  const creatures = nhomBen(db, r, base.spawn, duocQuai, size);
  if (!creatures.length) return null; // thử bố cục khác để luôn có nhóm dạy bắt
  const nhomDanh = new Set(rules.AttackerContentIDs);
  const cachCua = (x, z) => Math.hypot(x - base.spawn.x, z - base.spawn.z);
  const oCua = (x, z) => `${Math.floor(x / W.ChunkWidth)},${Math.floor((z - S.Grid.OriginZ) / W.ChunkHeight)}`;
  // Loài tấn công không ở gần trạm, và trần số đàn cùng loài trong một ô (SpawnRules.MaxGroupsPerChunk).
  const chonCho = ([x, z], id) => {
    if (nhomDanh.has(id) && cachCua(x, z) < rules.AttackerMinDistanceFromEmber) return false;
    const tran = rules.MaxGroupsPerChunk?.find((k) => k.DepthTag === khu(x, z) && k.ContentID === id)?.Count ?? Infinity;
    return tran === Infinity || creatures.filter((c) => c.contentId === id && oCua(c.x, c.z) === oCua(x, z)).length < tran;
  };
  const quanh = ([x, z], gan_, xa) => { const [g, d] = [r() * Math.PI * 2, r.range(gan_, xa)]; return [x + Math.cos(g) * d, z + Math.sin(g) * d]; };
  const dich = (m) => {
    for (let k = 0, at = m.at; k < 16; k++, at = quanh(m.at, 1, 4)) if (duocQuai(at)) return { ...m, at };
    return null;
  };
  for (const depth of ['Near', 'Mid', 'Far']) {
    yield;
    let free = o.filter((c) => c.depth === depth).flatMap((c) => c.cre).filter((m) => xaHet(m.at, 3));
    const so = free.length;
    free = free.map(dich).filter(Boolean); // marker sát vật cản thì dời sang chỗ thoáng gần đó, giữ tag
    let species = db.SpawnEntry.filter((e) => e.ContentType === 'CreatureDefinition' && e.Weight > 0 && e.DepthTags.includes(depth) && inPhase(e));
    let count = stochastic(so * spawn.CreatureMarkerFillRatio * density(depth));
    if (depth === 'Far' && open.has('NG-8')) { // Hang Sáng lấy một nhóm từ phần của khu Xa
      const { Center: [x, z] } = S.Pockets.find((p) => p.PocketID === 'NG-8').Rooms[0];
      creatures.push({ id: 'NG-8:C1', x, z, contentId: 'DL-G05', count: size('DL-G05') });
      count--;
    }
    // Dọc đường bay chính trước: cứ CreatureRouteSpacing u mà chưa có nhóm nào trong khung thì thử đặt một nhóm lệch sang bên. Lấy từ phần của khu, không thêm.
    const deTim = species.filter((e) => e.RequiredHabitatTags.every((t) => t === 'SmallDebris'));
    const cho = S.MainRoutes.flatMap((d, i) => diemDoc(d, rules.CreatureRouteSpacing, r()).map((p, k) => ({ p, ma: `D${i + 1}-${k + 1}` }))).filter((v) => khu(...v.p) === depth);
    for (const { p: [x, z], ma } of shuffle(r, cho)) {
      if (count <= 0 || r() >= rules.CreatureRouteFillRatio) continue;
      if (creatures.some((c) => Math.hypot(c.x - x, c.z - z) < rules.CreatureRouteSpacing * 0.6)) continue;
      const e = weighted(r, deTim);
      for (let k = 0; k < 12; k++) {
        const at = quanh([x, z], ...rules.CreatureRouteOffset);
        if (!duocQuai(at) || !xaHet(at, 3) || !chonCho(at, e.ContentID) || cachCua(...at) < rules.EmberCreatureDistance[0]) continue;
        creatures.push({ id: `${ma}:C`, x: at[0], z: at[1], contentId: e.ContentID, count: size(e.ContentID) });
        count--;
        break;
      }
    }
    // Marker không đủ cho ngân sách thì thêm chỗ thoáng bất kỳ trong khu.
    for (let k = 0; free.length < count && k < 4000; k++) {
      const at = [r.range(box.minX, box.maxX), r.range(box.minZ, box.maxZ)];
      if (khu(...at) !== depth || !duocQuai(at) || !xaHet(at, 3) || cachCua(...at) < rules.EmberCreatureDistance[0]) continue;
      if ([...free, ...creatures.map((c) => ({ at: [c.x, c.z] }))].some((o) => Math.hypot(o.at[0] - at[0], o.at[1] - at[1]) < rules.CreatureMinSpacing)) continue;
      free.push({ id: `${Math.floor(at[0] / W.ChunkWidth)}-${Math.floor((at[1] - S.Grid.OriginZ) / W.ChunkHeight)}:Q${k}`, at, tags: ['SmallDebris'] });
    }
    while (count > 0 && species.length) {
      const e = weighted(r, species);
      const fit = free.filter((m) => e.RequiredHabitatTags.every((t) => m.tags.includes(t)) && chonCho(m.at, e.ContentID));
      if (!fit.length) { species = species.filter((v) => v !== e); continue; }
      // Bốc vài chỗ rồi lấy chỗ xa các nhóm đã đặt nhất, để không dồn một góc (D-EXP-50).
      const xaNhom = (o) => Math.min(...creatures.map((c) => Math.hypot(c.x - o.at[0], c.z - o.at[1])), Infinity);
      const m = Array.from({ length: rules.CreatureSpreadCandidates }, () => pick(r, fit)).reduce((a, b) => (xaNhom(b) > xaNhom(a) ? b : a));
      free.splice(free.indexOf(m), 1);
      creatures.push({ id: m.id, x: m.at[0], z: m.at[1], contentId: e.ContentID, count: size(e.ContentID) });
      count--;
    }
  }
  // Giữ nhóm dạy bắt để luôn có mục tiêu ngoài vòng cửa khí.
  // Bốc theo chỗ đứng, không dùng r, nên quặng và phần đặt sau không đổi. Đặt đủ rồi mới bớt để hai khu kia giữ nguyên.
  const giu = [...creatures].sort((a, b) => cachCua(a.x, a.z) - cachCua(b.x, b.z)).reduce((ds, c) => {
    const d = cachCua(c.x, c.z);
    if (d < rules.CreatureEmberRadius) {
      if (c.contentId === 'DL-G01' && ds.length < rules.CreatureEmberGroupMax) ds.push({ ...c, count: Math.min(c.count, rules.CreatureEmberGroupSize) });
    } else if (c.id.startsWith('EMBER:') || khu(c.x, c.z) !== 'Near' || createRng((Math.imul(Math.round(c.x * 100), 73856093) ^ Math.imul(Math.round(c.z * 100), 19349663)) >>> 0)() < (d - rules.CreatureEmberRadius) / (rules.CreatureFullDistance - rules.CreatureEmberRadius)) ds.push(c);
    return ds;
  }, []);
  creatures.splice(0, creatures.length, ...giu);
  // Điểm dọc đường bay ở sát ranh hai khu được chia lại theo từng khu nên có thể ra hai đàn cùng mã. Trùng mã thì đòn trúng nhầm con và tiếng trúng đòn kêu mãi.
  const daCo = new Set();
  for (const c of creatures) { while (daCo.has(c.id)) c.id += 'b'; daCo.add(c.id); }

  yield;

  // Thưởng trong ngách dời từ phần của khu, không thêm vào tổng (map.md 2.14 ý 15).
  for (const p of S.Pockets.filter((v) => open.has(v.PocketID))) {
    for (let i = nodes.filter((n) => n.scope === p.PocketID).length; i > 0; i--) {
      const list = dong.filter((n) => n.depth === p.DepthTag);
      if (list.length) dong.splice(dong.indexOf(pick(rSau, list)), 1);
    }
  }

  // Bù sau khi dời phần thưởng vào ngách để đủ vật liệu sửa khoang trong ngày.
  const { DepthTags, MinCount } = rules.RequiredNodes;
  const ganTram = (n) => DepthTags.includes(khu(n.x, n.z));
  const dem = (id) => [...nodes, ...dong].filter((n) => ganTram(n) && n.contentId === id).length;
  const toiThieu = (id) => MinCount.find((m) => m.ContentID === id)?.Count ?? 0;
  for (const { ContentID: id, Count } of MinCount) {
    if (dem(id) >= Count) continue;
    const loai = db.SpawnEntry.filter((e) => e.ContentID === id && e.Weight > 0)
      .flatMap((e) => db.SpawnEntryScope.filter((s) => s.SpawnEntryID === e.SpawnEntryID).map((s) => s.ChunkType));
    const hop = o.filter((c) => loai.includes(c.type));
    while (dem(id) < Count) {
      const du = dong.filter((n) => ganTram(n) && n.contentId !== id && dem(n.contentId) > toiThieu(n.contentId));
      const doi = du.find((n) => hop.some((c) => n.id.startsWith(c.ma + ':')));
      if (doi) {
        doi.contentId = id;
        continue;
      }
      const trong = hop.filter((c) => !dong.some((n) => n.id.startsWith(c.ma + ':')))
        .flatMap((c) => c.res).find((m) => DepthTags.includes(khu(...m.at)) && xaHet(m.at, rules.CacheResourceMinDistance));
      if (!trong || !du.length) return null;
      Object.assign(du[0], { id: trong.id, x: trong.at[0], z: trong.at[1], contentId: id });
    }
  }

  // ---- mốc nhìn ở khu Gần và Giữa: chỗ thoáng, phía camera (tây nam) không có khối che ----
  const sights = [];
  const mau = (db.SightMark ?? []).filter((s) => !db.ChunkDefinition.find((c) => c.ChunkDefinitionID === s.ChunkID)?.MirrorOf);
  for (const c of o) {
    if (c.depth === 'Far' || !mau.length) continue;
    const v = pick(rSau, mau);
    // Thử chỗ gd-world đặt trước, khối khác che thì lấy điểm trống bất kỳ của ô.
    const rieng = c.chunk && db.SightMark.find((s) => s.ChunkID === c.chunk.def.ChunkDefinitionID);
    const at = [...(rieng ? [c.chunk.dat(rieng.LocalPosition)] : []), ...shuffle(rSau, [...c.res, ...c.cre]).map((m) => m.at)]
      .find(([x, z]) => trongVien(vien, x, z) && ganVien(vien, x, z).d > 3 && [0, 1.5, 3, 4.5].every((k) => thoang(x - k, z - k, 1.5)));
    if (!at) continue;
    const [x, z] = at;
    sights.push({ id: `${c.ma}:MN`, kind: v.Kind, contentId: v.ContentID ?? null, w: v.Size[0], d: v.Size[1], rotDeg: v.RotationDeg, h: v.Height, x, z });
  }

  // Thêm Quặng ở khu Gần và Giữa (map.md 3.6, GD-183): đặt sau cùng, luồng riêng theo quặng đã rải nên ba buổi như nhau.
  const rThem = createRng(dong.reduce((h, n) => (Math.imul(h, 31) + Math.round(n.x * 100) + Math.round(n.z * 100)) >>> 0, 11));
  for (const depth of ['Near', 'Mid']) {
    const them = [...nodes, ...dong].filter((n) => n.contentId === 'SLV-102' && khu(n.x, n.z) === depth).length * (spawn[`OreBonus${depth}`] ?? 0);
    let free = o.flatMap((c) => c.res).filter(({ at }) => khu(...at) === depth && cachCua(...at) >= 8 && xaHet(at, rules.CacheResourceMinDistance));
    for (let n = Math.floor(them) + (rThem() < them % 1 ? 1 : 0); n > 0; n--) {
      free = free.filter(({ at: [x, z] }) => [...nodes, ...dong].every((k) => Math.hypot(k.x - x, k.z - z) >= 4));
      if (!free.length) break;
      const m = pick(rThem, free);
      dong.push({ id: m.id, x: m.at[0], z: m.at[1], contentId: 'SLV-102', depth });
    }
  }

  return { solids: vat.slice(coDinh.length), openPockets: open, nodes: [...nodes, ...dong], hazards, creatures, beacons, caches, sights, chunks: new Map([...placed].map(([k, c]) => [k, c.def])) };
}
