#!/usr/bin/env node
// Sim cân bằng chương 1 (GD-087). Đọc số từ config/chuong-1/*.csv, không giữ số game trong file này.
// Chạy: node projects/game-moi/sim/chuong-1.mjs [--lan 400] [--seed 2212] [--ra <file.md>] [--dang-a]
// --dang-a: map có hình dáng (map.md 2.14), chỉ in phần chuyến bay và cả chương. Lưới ở sim/dang-a.json.
// Giả định của mô hình (không phải luật game) nằm ở khối GD và ở PlayerBehavior.csv. Kết quả là phép tính, không thay playtest.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'config', 'chuong-1');
const doc = t => {
  const [h, ...r] = readFileSync(join(DIR, t + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return r.map((x, i) => { if (x.length !== h.length) throw Error(`${t}.csv dòng ${i + 2}: ${x.length} cột, cần ${h.length}`); return Object.fromEntries(h.map((k, j) => [k, x[j] === '' ? null : isNaN(x[j]) ? x[j] : +x[j]])); });
};
export const B = Object.fromEntries(readdirSync(DIR).filter(f => f.endsWith('.csv')).map(f => [f.slice(0, -4), doc(f.slice(0, -4))]));
const by = (t, k) => Object.fromEntries(B[t].map(r => [r[k], r]));
const P = (t, r, f) => { const x = B.ThamSoDon.find(y => y.Table === t && y.RowID === r && y.Field === f); if (!x) throw Error(`Thiếu ${t}.${r}.${f}`); return x.Value; };
const ITEM = by('ItemDefinition', 'ItemDefinitionID'), CS = by('CreatureStats', 'CreatureStatsID'), CP = by('CaptureProfile', 'CaptureProfileID');
const EQ = by('EquipmentLevelStats', 'EquipmentLevelStatsID'), MT = by('MiningToolStats', 'MiningToolStatsID'), NODE = by('ResourceNode', 'ResourceNodeID');
const UPG = by('UpgradeLevel', 'UpgradeLevelID'), PROD = by('TradeProduct', 'TradeProductID'), SHOP = by('ShopEntry', 'ItemID');
const REC = {}; for (const r of B.Ingredient) (REC[r.RecipeID] ??= {})[r.RequiredItemID] = r.RequiredQuantity;
const REFINE = { 'COM-101': 'RCP-101', 'COM-102': 'RCP-102', 'COM-103': 'RCP-103', 'COM-104': 'RCP-104', 'COM-105': 'RCP-105' };
const LOAI = { 'DL-G01': 'CGO-151', 'DL-G02': 'CGO-152', 'DL-G04': 'CGO-153', 'DL-G05': 'CGO-154' };

// Giả định mô hình
const GD = {
  giaBoMach: 25, homTruocBoss: 2, homSauBoss: 3,
  nhatGiay: 0.6, tiepCan: 1.5, thay: 20, chunk: [40, 24], moc: 12,
  ti: { OpenArea: 5, Corridor: 3, CreatureNest: 3, LargeWreck: 3, RewardArea: 2 },
  spR: { OpenArea: 8, Corridor: 3, CreatureNest: 4, LargeWreck: 10, RewardArea: 6 },
  spD: { OpenArea: 2, Corridor: 1, CreatureNest: 4, LargeWreck: 1, RewardArea: 2 },
  khoGiu: { 'DL-G01': 0.4, 'DL-G02': 1.3, 'DL-G04': 1.2, 'DL-G05': 1.6 }, hazDmg: 10, hazNhip: 5, hazGap: 0.3, luonCanh: 9, khung: 9, giuBeacon: 5, nhamLam: 60, nhamTui: 1 / 3, denCinder: 80, cinderGiay: 170, bossGiay: 60,
  truyen: { mo: 5, ingrid: 2.5, linh: 2.5, huongDan: 5, manhMoi: 1.5, ket: 4 }, suaPhut: 0.6, chuanBiChuyen: 0.9, chuanBiBan: 1.0, ngu: 0.4,
};

// Lưới Vành đai ngoài, map.md mục 3.1, 3.4, 3.6, 3.7. `cu` là lưới 6 x 4 trước ngày 2026-12-24, giữ lại chỉ để so.
// y0: mép nam. ember, cinder: ô [cột, hàng] của hai anchor. cache, beacon: khoảng x của từng điểm.
const KHU = ['Near', 'Mid', 'Far'], theoKhu = f => Object.fromEntries(KHU.map(z => [z, f(z)]));
const cotKhu = (g, m, x) => [...Array(g).fill('Near'), ...Array(m).fill('Mid'), ...Array(x).fill('Far')];
export const LUOI = {
  moi: { ten: '12 x 8', cot: 12, hang: 8, y0: -48, khu: cotKhu(2, 5, 5), ember: [0, 3], cinder: [2, 4], nhan: 8,
    cache: [[80, 280], [80, 280], [280, 480], [280, 480]], beacon: [[200, 280], [280, 360], [400, 480]], moc: true,
    heMatDo: theoKhu(z => P('SpawnProfile', 'c1_day', 'DensityMultiplier' + z)), tiHaz: theoKhu(z => P('SpawnProfile', 'c1_day', 'HazardChunkRatio' + z)),
    ti: theoKhu(z => Object.fromEntries(Object.keys(GD.ti).map(k => [k, P('ChunkTypeWeight', z, k)]))) },
  cu: { ten: '6 x 4', cot: 6, hang: 4, y0: 0, khu: cotKhu(2, 2, 2), ember: [0, 1], cinder: [2, 2], nhan: 2, cache: [[80, 160], [160, 240]], beacon: [[160, 240]], heMatDo: { Near: 0.6, Mid: 0.8, Far: 1.4 } },
};
// Map dáng A (map.md 2.14): ô, lỗ mở giữa hai ô, ngách. kc(a, b) là quãng bay qua các lỗ mở, không bay xuyên khoảng đặc.
{
  const J = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'dang-a.json'), 'utf8')), o = Object.fromEntries(J.o.map(q => [q.o, q])), lo = J.mo.map(q => q[2]), canh = {};
  J.mo.forEach(([a, b], i) => { (canh[a] ??= []).push(i); (canh[b] ??= []).push(i); });
  const n = lo.length, D = lo.map((_, i) => lo.map((_, j) => i === j ? 0 : Infinity)), ke = lo.map(() => lo.map((_, j) => j));
  for (const ds of Object.values(canh)) for (const i of ds) for (const j of ds) if (i !== j) D[i][j] = Math.min(D[i][j], Math.hypot(lo[i][0] - lo[j][0], lo[i][1] - lo[j][1]));
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) if (D[i][k] < Infinity) for (let j = 0; j < n; j++) if (D[i][k] + D[k][j] < D[i][j]) { D[i][j] = D[i][k] + D[k][j]; ke[i][j] = ke[i][k]; }
  const cua = q => [Math.min(11, Math.max(0, Math.floor(q.x / 40))), Math.min(J.hang - 1, Math.max(0, Math.floor((q.y - J.y0) / 24)))].join(), xa = (q, i) => Math.hypot(q.x - lo[i][0], q.y - lo[i][1]);
  const tim = (a, b) => { const A = cua(a), C = cua(b); if (A === C) return [Math.hypot(a.x - b.x, a.y - b.y)]; let m = [Infinity]; for (const i of canh[A] || []) for (const j of canh[C] || []) { const d = xa(a, i) + D[i][j] + xa(b, j); if (d < m[0]) m = [d, i, j]; } return m; };
  const kc = (a, b) => tim(a, b)[0], tuyen = (a, b) => { const [, i, j] = tim(a, b), ra = []; if (i != null) for (let k = i; ; k = ke[k][j]) { ra.push({ x: lo[k][0], y: lo[k][1] }); if (k === j) break; } return [...ra, { x: b.x, y: b.y }]; };
  LUOI.dangA = { ...LUOI.moi, ten: 'dáng A', cot: J.cot, hang: J.hang, y0: J.y0, ember: [0, 6], cinder: [2, 7], o, ngach: J.ngach, kc, tuyen, soNgachMo: 7 };
}
// [mã, khu, số cột, số hàng, số hazard]
export const CUM = [['LM-TWINSPIRE', 'Near', 2, 1, 0], ['LM-LONGHULL', 'Mid', 2, 1, 1], ['LM-BROKENYARD', 'Mid', 2, 2, 1], ['LM-STONECROWN', 'Far', 2, 2, 1], ['LM-COLDVAULT', 'Far', 2, 1, 2]];

export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const nguyen = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const chon = (R, ds, w) => { let s = ds.reduce((a, x) => a + w(x), 0) * R(); for (const x of ds) if ((s -= w(x)) <= 0) return x; return ds.at(-1); };
const phan = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))]; };
const tb = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
export const tho = (id, n = 1, ra = {}) => { if (REFINE[id]) for (const [k, v] of Object.entries(REC[REFINE[id]])) tho(k, v * n, ra); else ra[id] = (ra[id] || 0) + n; return ra; };
export const thoCong = rec => { const o = {}; for (const [k, v] of Object.entries(REC[rec])) if (!/^(ENG|SMP|DL)/.test(k)) tho(k, v, o); return o; };
const kg = o => Object.entries(o).reduce((a, [k, v]) => a + ITEM[k].UnitWeightKg * v, 0);

function roi(R, bang) {
  const ra = {};
  for (const g of B.LootGroup.filter(x => x.LootTableID === bang)) {
    let ds = B.LootEntry.filter(e => e.LootGroupID === g.LootGroupID);
    if (g.RollMode === 'Guaranteed') { for (const e of ds) ra[e.ItemID] = nguyen(R, e.MinQuantity, e.MaxQuantity); continue; }
    for (let i = 0; i < g.MinRollCount && ds.length; i++) { const e = chon(R, ds, x => x.Weight); ra[e.ItemID] = (ra[e.ItemID] || 0) + nguyen(R, e.MinQuantity, e.MaxQuantity); if (g.RollWithReplacement !== 'true') ds = ds.filter(x => x !== e); }
  }
  return ra;
}

// ---- Bắt ----
export const batDuoc = (loai, ts, r, nguoi = 1) => { const c = CP[loai]; return ts.CaptureTier >= c.MinCaptureTier && r <= c.MaxCaptureHPRatio && ts.CapturePower >= c.CaptureResistance * (nguoi > 1 ? P('CombatScalingProfile', 'regular_2p', 'CaptureResistanceScale') : 1) * (c.ResistanceAtZeroHP + (1 - c.ResistanceAtZeroHP) * r); };
export const sao = r => r >= 0.7 ? 3 : r >= 0.3 ? 2 : 1;
export function bat(R, loai, cap, p) {
  const ts = EQ['tether_lv' + cap], max = CS[loai].MaxHP, c = CP[loai]; let hp = max, t = 0;
  const kho = GD.khoGiu[loai];
  const tuot = Math.min(0.9, (1 - p.CaptureTrackingAccuracy) * kho);
  for (let i = 0; i < 80; i++) {
    t += ts.FireInterval; if (R() > p.CombatHitRate) continue;
    hp -= ts.DamagePerHit; if (hp <= 0) return { bac: 0, t };
    if (!batDuoc(loai, ts, hp / max)) continue;
    const gi = c.CaptureDuration * ts.CaptureDurationMultiplier;
    if (R() > tuot) return { bac: sao(hp / max), t: t + gi };
    t += gi * R() + c.GracePeriod;
  }
  return { bac: 0, t };
}

// ---- Boss ----
export function boss(R, p, { rifle = 0, nguoi = 1 } = {}) {
  const he = nguoi > 1 ? P('CombatScalingProfile', 'boss_2p', 'BossHPScale') : 1, tet = EQ.tether_lv1, sung = rifle ? EQ['rifle_lv' + rifle] : null;
  let t = 0, oxy = 0; const ne = 1 - p.DodgeSuccessRate;
  let neo = 3 * P('BossPart', 'BS-1-NEO', 'PartHP') * he;
  while (neo > 0) { t += tet.FireInterval; for (let i = 0; i < nguoi; i++) if (R() < p.CombatHitRate) neo -= tet.DamagePerHit; }
  t += 3 * 5;
  const n1 = t / P('BossPhase', 'BS-1-P1', 'AttackInterval'); for (let i = 0; i < n1; i++) oxy += R() < ne ? P('BossPhase', 'BS-1-P1', 'OxyDamage') : 1.5;
  let loi = P('BossDefinition', 'BS-1', 'MaxHP') * he, dan = sung ? sung.AmmoCapacity : 0, cho = 8; t += 4;
  const ban = giay => { for (let i = 0; i < nguoi; i++) { let g = giay - 0.4; while (g > 0) { const w = dan > 0 ? sung : tet; if (dan > 0) dan--; g -= w.FireInterval; if (g > -w.FireInterval && R() < p.CombatHitRate) loi -= w.DamagePerHit; } } };
  while (loi > 0 && t < 600) {
    const nhip = P('BossPhase', 'BS-1-P2', 'AttackInterval'); t += nhip; cho -= nhip;
    oxy += R() < ne ? P('BossPhase', 'BS-1-P2', 'OxyDamage') : 1.5;
    if (cho <= 0 && R() < p.DodgeSuccessRate) { ban(P('BossPart', 'BS-1-LOI', 'VulnerableDurationB')); cho = P('BossPhase', 'BS-1-P2', 'BaitInterval'); } else ban(P('BossPart', 'BS-1-LOI', 'VulnerableDurationA'));
  }
  return { t, oxy: oxy / nguoi + t };
}

// ---- Chuyến ----
// Sim chỉ chạy chuyến ban ngày. AllowedPhaseIDs trống là mọi pha.
const banNgay = e => !e.AllowedPhaseIDs || /Morning|Afternoon/.test(e.AllowedPhaseIDs);
export function taoMap(R, nguoi = 1, luoi = LUOI.moi) {
  const [w, h] = GD.chunk, ds = [], haz = [], hazO = [], cum = [], dat = {}, kho = Object.fromEntries(Object.entries(GD.ti).map(([k, n]) => [k, n * luoi.nhan]));
  const heR = nguoi > 1 ? P('SpawnScalingProfile', 'c1_2p', 'ResourceMultiplier') : 1, heD = nguoi > 1 ? P('SpawnScalingProfile', 'c1_2p', 'CreatureMultiplier') : 1;
  const fR = P('SpawnProfile', 'c1_day', 'ResourceMarkerFillRatio') * heR, fD = P('SpawnProfile', 'c1_day', 'CreatureMarkerFillRatio') * heD;
  const o = luoi.o ? (c, r) => { const [x, y] = chon(R, luoi.o[[c, r]].mau, () => 1); return { x, y }; } : (c, r) => ({ x: c * w + R() * w, y: luoi.y0 + r * h + R() * h });
  const coDinh = (loai, viTri) => { for (const e of B.SpawnEntry.filter(e => e.ChunkType === loai && banNgay(e))) for (let i = 0; i < e.MinCount; i++) ds.push({ ...viTri(), [e.ContentType === 'ResourceNode' ? 'id' : 'loai']: e.ContentID }); };
  dat[luoi.ember] = 'neo'; dat[luoi.cinder] = 'neo'; coDinh('EmberMooring', () => o(...luoi.ember));
  if (luoi.o) for (const [id, , , , nh] of CUM) {
    const oo = Object.values(luoi.o).filter(q => q.cum === id).map(q => q.o), c = Math.min(...oo.map(q => q[0])), r = Math.min(...oo.map(q => q[1])), c1 = Math.max(...oo.map(q => q[0])) + 1, r1 = Math.max(...oo.map(q => q[1])) + 1;
    oo.forEach(q => { dat[q] = id; }); cum.push({ id, x0: c * w, x1: c1 * w, y0: luoi.y0 + r * h, y1: luoi.y0 + r1 * h }); coDinh(id, () => o(...oo[Math.floor(R() * oo.length)])); oo.slice(0, nh).forEach(q => { haz.push(q[0] * 100 + q[1]); hazO.push(o(...q)); });
  } else if (luoi.moc) for (const [id, z, cw, ch, nh] of CUM) for (let k = 0; k < 200; k++) {
    const c = luoi.khu.indexOf(z) + Math.floor(R() * (luoi.khu.filter(x => x === z).length - cw + 1)), r = Math.floor(R() * (luoi.hang - ch + 1)), oo = []; for (let i = 0; i < cw; i++) for (let j = 0; j < ch; j++) oo.push([c + i, r + j]);
    if (oo.some(q => dat[q])) continue; oo.forEach(q => { dat[q] = id; }); cum.push({ id, x0: c * w, x1: (c + cw) * w, y0: luoi.y0 + r * h, y1: luoi.y0 + (r + ch) * h });
    coDinh(id, () => o(...oo[Math.floor(R() * oo.length)])); oo.slice(0, nh).forEach(q => { haz.push(q[0] * 100 + q[1]); hazO.push(o(...q)); }); break;
  }
  for (let c = 0; c < luoi.cot; c++) for (let r = 0; r < luoi.hang; r++) {
    const oA = luoi.o?.[[c, r]]; if (dat[[c, r]] || (luoi.o && (!oA || oA.ngach))) continue; const tay = oA?.loai === 'tay'; const z = oA ? oA.khu : luoi.khu[c], cao = k => k === 'CreatureNest' || k === 'RewardArea';
    // Tỷ lệ loại chunk theo khu. Hai chunk rủi ro cao không kề nhau: bốc lại tối đa 6 lần, bản thật chỉ cấm khi có cổng nối.
    let type = 'OpenArea'; if (!tay) for (let k = 0; k < 6; k++) { type = chon(R, Object.keys(GD.ti).filter(t => kho[t] > 0 && !(z === 'Near' && t === 'RewardArea')), t => luoi.ti ? luoi.ti[z][t] : kho[t]); if (!(luoi.ti && cao(type) && (cao(dat[[c - 1, r]]) || cao(dat[[c, r - 1]])))) break; }
    // Ô mép dựng tay của dáng A: khoảng mở, có marker, không có hazard.
    if (!tay) kho[type]--; dat[[c, r]] = type; const he = (luoi.heMatDo?.[z] ?? 1) * (oA ? oA.phu : 1); // ô bị viền cắt thì mất phần marker nằm ngoài viền
    if (!tay && R() < (luoi.tiHaz?.[z] ?? P('SpawnProfile', 'c1_day', 'HazardChunkRatio'))) { haz.push(c * 100 + r); hazO.push(o(c, r)); }
    const nap = B.SpawnEntry.filter(e => banNgay(e) && e.ChunkType === type), nd = B.SpawnEntry.filter(e => banNgay(e) && e.ChunkType === z);
    for (let k = 0; k < GD.spR[type]; k++) if (R() < fR * he) ds.push({ ...o(c, r), id: chon(R, nap, e => e.Weight).ContentID });
    for (let k = 0; k < GD.spD[type]; k++) if (R() < fD * he) ds.push({ ...o(c, r), loai: chon(R, nd, e => e.Weight).ContentID });
  }
  if (luoi.o) {
    // Ngách: Bụng Tàu luôn mở, thêm 1 ở Gần, 2 ở Giữa, 3 ở Xa. Thưởng dời từ node cùng khu, không thêm. Cache ở 3, 6, 10 và Ngón Bắc, ngách đóng thì sang ô ghép cùng khu.
    const mo = luoi.ngach.filter(n => n.so === 4), lay = { Near: 1, Mid: 2, Far: 3 }, thuong = { 1: 1, 2: 3, 4: 2, 5: 2, 7: 3, 8: 0, 9: 2 };
    for (const z of KHU) { const con = luoi.ngach.filter(n => n.khu === z && n.so !== 4); for (let i = 0; i < lay[z]; i++) mo.push(con.splice(Math.floor(R() * con.length), 1)[0]); }
    const cho = n => ({ x: n.cho[0] + (R() - 0.5) * 8, y: n.cho[1] + (R() - 0.5) * 6 }), oGhep = (z, f = () => true) => o(...chon(R, Object.values(luoi.o).filter(q => q.loai === 'ghep' && q.khu === z && f(q)), () => 1).o);
    for (const n of mo) for (let i = 0; i < (thuong[n.so] || 0); i++) { const ds1 = ds.filter(q => q.id && !q.ngach && ['ghep', 'tay'].includes(luoi.o[[Math.floor(q.x / w), Math.floor((q.y - luoi.y0) / h)]]?.loai) && luoi.o[[Math.floor(q.x / w), Math.floor((q.y - luoi.y0) / h)]].khu === n.khu); if (ds1.length) Object.assign(chon(R, ds1, () => 1), cho(n), { ngach: n.so }); }
    const ca = [[3, 'Mid'], [6, 'Mid'], [10, 'Far'], [0, 'Far']].map(([so, z]) => { const n = mo.find(k => k.so === so); return n ? cho(n) : oGhep(z); });
    return { ds, haz, hazO, cum, luoi, mo: mo.map(n => n.so), cache: ca, beacon: [oGhep('Mid', q => q.o[0] >= 5), oGhep('Far', q => q.o[0] <= 9), oGhep('Far', q => q.o[0] >= 10)] };
  }
  const diem = ([a, b]) => ({ x: a + R() * (b - a), y: luoi.y0 + R() * luoi.hang * h });
  const cot = k => Math.floor(k.x / w), beacon = []; for (const b of luoi.beacon) { let k; do k = diem(b); while (beacon.some(q => Math.abs(cot(q) - cot(k)) < 2)); beacon.push(k); } // hai Beacon cách nhau ít nhất 2 cột (map.md 3.7)
  return { ds, haz, hazO, cum, luoi, cache: luoi.cache.map(diem), beacon };
}
const giaBac = (pr, b) => pr.PriceBase ?? [pr.PriceDead, pr.PriceStar1, pr.PriceStar2, pr.PriceStar3][b];
const giaDon = {}; for (const pr of B.TradeProduct) for (const [k, v] of Object.entries(REC[pr.RecipeID])) if (!k.startsWith('DL')) for (const [a, n] of Object.entries(tho(k))) giaDon[a] = Math.max(giaDon[a] || 0, pr.PriceBase / (v * n));
giaDon['RES-104'] = GD.giaBoMach; // không vào sản phẩm nào, chỉ để hồ sơ người chơi biết nó đáng nhặt

export function chuyen(R, p, tb0 = {}) {
  const g = { oxy: 0, bag: 0, thr: 0, suit: 0, tet: 1, drill: 1, thermal: 0, salvage: 0, can: {}, nguoi: 1, vaoCinder: 0, nhamXa: false, thuaSong: {}, luoi: LUOI.moi, ...tb0 };
  const cap = P('OxygenProfile', 'oxy_lv' + g.oxy, 'OxygenCapacity'), tai = P('CargoStats', 'cargo_lv' + g.bag, 'CapacityKg'), v = P('PlayerMovement', 'thruster_lv' + g.thr, 'MaxMoveSpeed') * p.NavigationEfficiency;
  const hao = P('OxygenProfile', 'oxy_lv0', 'BaseConsumption');
  const heDon = g.suit ? P('SuitStats', 'suit_lv1', 'CombatOxyDamageMultiplier') : 1;
  const m = g.map || taoMap(R, g.nguoi, g.luoi), { cot, hang, khu, y0 } = m.luoi, L = m.luoi, kc = L.kc || ((a, b) => Math.hypot(a.x - b.x, a.y - b.y)), khuO = (c, r) => KHU.indexOf(L.o ? L.o[[c, r]]?.khu : khu[c]); let chunkCu = '', x = 0, y = 36, t = 0, oxy = cap, nang = 0, xaNhat = 0; const cache = [...m.cache]; const tui = {}, mau = []; const canCon = { ...g.can }; const daBat = {};
  const ngheo = 1 + (R() - 0.5) * 2 * p.ReturnEstimateNoise;
  const mat = a => { oxy -= a * heDon; }; const troi = s => { t += s; oxy -= s * hao; if (m.haz.includes(chunkCu)) for (let k = s / GD.hazNhip; k > 0; k--) if (R() < GD.hazGap * Math.min(1, k)) mat(R() > p.DodgeSuccessRate ? GD.hazDmg : 4); };
  const tool = id => { const n = NODE[id]; if (n.Kind !== 'Node') return n.Kind === 'Loose' ? GD.nhatGiay : n.OpenHoldDuration; const c = { Mineral: ['drill', g.drill], Ice: ['thermal', g.thermal], FixedWreck: ['salvage', g.salvage] }[n.RequiredToolTags]; if (!c[1]) return null; const s = MT[c[0] + '_lv' + c[1]]; return Math.ceil(n.MaxDurability / s.MiningDamage) * s.MiningHitInterval; };
  const kyVong = {}; for (const id of ['SLV-101', 'SLV-102', 'SLV-103', 'SLV-104', 'SLV-105']) { const grp = B.LootGroup.find(l => l.LootTableID === NODE[id].LootTableID), es = B.LootEntry.filter(e => e.LootGroupID === grp.LootGroupID), s = es.reduce((a, e) => a + e.Weight, 0); kyVong[id] = es.map(e => [e.ItemID, e.Weight / s * grp.MinRollCount * (e.MinQuantity + e.MaxQuantity) / 2]); }
  const nhan = (it, n) => { const w = ITEM[it].UnitWeightKg; let k = 0; while (k < n && nang + w <= tai + 1e-9) { nang += w; k++; } if (k) { tui[it] = (tui[it] || 0) + k; if (canCon[it]) canCon[it] = Math.max(0, canCon[it] - k); } return k; };
  const giaTri = it => giaDon[it] * (canCon[it] > 0 ? 3 : 1);
  const giaSong = l => { const e = giaBac(PROD[LOAI[l]], 3) * 0.85, co = (g.thuaSong[l] || 0) + (daBat[l] || 0); return co >= 6 ? e * 0.25 : e; };
  let con = m.ds.slice(); const daXem = new Set([m.luoi.ember.join(',')]); let doi = 0;
  // Recall Beacon: thấy trong 30 u thì nhớ, về bằng lối gần hơn. Người chơi không tính tới Beacon chưa thấy (map.md 2.5).
  const biet = [], quang = []; let trong = 0, loiVe = 'Corridor', dangVe = false, dangNham = !!g.nhamXa; const cho = m.beacon.slice(), khung = g.khung || GD.khung;
  // Thứ đáng dừng trong khung hình: node có dụng cụ để lấy, Driftlife, hazard, cụm mốc, Cinder, Beacon.
  const thayGi = () => { const gan = q => Math.hypot(q.x - x, q.y - y) < khung, o = (a, b, c, d) => Math.hypot(Math.max(a - x, 0, x - b), Math.max(c - y, 0, y - d)) < khung, [cc, ch] = m.luoi.cinder; return con.some(q => gan(q) && (!q.id || tool(q.id) != null)) || m.hazO.some(gan) || m.beacon.some(gan) || m.cum.some(q => o(q.x0, q.x1, q.y0, q.y1)) || o(cc * 40, cc * 40 + 40, y0 + ch * 24, y0 + ch * 24 + 24); };
  const chot = () => { if (trong > 0) quang.push({ s: trong, ve: dangVe }); trong = 0; };
  const di = (nx, ny) => { if (L.tuyen) for (const q of L.tuyen({ x, y }, { x: nx, y: ny })) diThang(q.x, q.y); else diThang(nx, ny); };
  const diThang = (nx, ny) => { const d = Math.hypot(nx - x, ny - y), n = Math.max(1, Math.ceil(d / (g.doQuang ? 1.5 : 12))), dx = (nx - x) / n, dy = (ny - y) / n; for (let i = 0; i < n; i++) {
    troi(d / n / v); x += dx; y += dy; const cx = Math.floor(Math.min(cot * 40 - 1, Math.max(0, x)) / 40), cy = Math.floor(Math.min(hang * 24 - 1, Math.max(0, y - y0)) / 24), c = cx * 100 + cy; xaNhat = Math.max(xaNhat, khuO(cx, cy));
    if (c !== chunkCu && m.haz.includes(c)) { if (R() > p.DodgeSuccessRate) mat(GD.hazDmg); else mat(1.5); } chunkCu = c;
    for (let k = cho.length - 1; k >= 0; k--) if (Math.hypot(cho[k].x - x, cho[k].y - y) < 30) biet.push(...cho.splice(k, 1));
    if (g.doQuang) { if (thayGi()) chot(); else trong += d / n / v; }
  } };
  const veNha = s => biet.reduce((a, k) => { const q = kc(k, s) / v + GD.giuBeacon; return q < a[0] ? [q, k] : a; }, [(L.kc ? kc(s, { x: 1, y: Math.min(70, Math.max(2, s.y)) }) : s.x) / v, null]);
  while (oxy > 0) {
    const ve = s => veNha(s)[0] * ngheo + p.ReturnOxygenMargin;
    const ic = oxy < cap - P('OxygenCache', 'cache_c1', 'RestoreAmount') * 0.8 ? cache.findIndex(k => Math.hypot(k.x - x, k.y - y) < 35) : -1;
    if (ic >= 0) { const [k] = cache.splice(ic, 1); di(k.x, k.y); troi(P('OxygenCache', 'cache_c1', 'UseDuration')); if (oxy > 0) oxy = Math.min(cap, oxy + P('OxygenCache', 'cache_c1', 'RestoreAmount')); continue; }
    let best = null, bv = 0;
    // Người nhắm xa: đi thẳng sang cột kế, chỉ nhặt thứ trong khung hình tới 1/3 túi. Dừng nhắm khi tới nơi mà còn dưới 60 Oxy để làm việc (giả định, chờ playtest).
    if (dangNham && L.o) {
      const e = L.tuyen({ x, y }, m.dich ??= { x: 340, y: 20 }).find(q => Math.hypot(q.x - x, q.y - y) > 4);
      if (!e || khuO(Math.floor(x / 40), Math.floor((y - y0) / 24)) === 2 || oxy - kc({ x, y }, e) / v * 1.1 - GD.nhamLam < ve(e)) dangNham = false;
      else if (nang > tai * GD.nhamTui || !con.some(s => Math.hypot(s.x - x, s.y - y) < khung && (s.id ? tool(s.id) != null : CS[s.loai].MaxWeight + nang <= tai && EQ['tether_lv' + g.tet].CaptureTier >= CP[s.loai].MinCaptureTier))) { di(e.x, e.y); continue; }
    } else if (dangNham) {
      const cx = Math.floor(x / 40) + 1, cy = Math.min(hang - 1, Math.max(0, Math.floor((y - y0) / 24) + nguyen(R, -1, 1))), e = { x: cx * 40 + 20, y: y0 + cy * 24 + 12 };
      if (cx >= cot || khu[cx - 1] === 'Far' || oxy - (e.x - x) / v * 1.1 - GD.nhamLam < ve(e)) dangNham = false;
      else if (nang > tai * GD.nhamTui || !con.some(s => Math.hypot(s.x - x, s.y - y) < khung && (s.id ? tool(s.id) != null : CS[s.loai].MaxWeight + nang <= tai && EQ['tether_lv' + g.tet].CaptureTier >= CP[s.loai].MinCaptureTier))) { daXem.add(cx + ',' + cy); di(e.x, e.y); continue; }
    }
    const tam = dangNham ? khung : GD.thay;
    for (const s of con) {
      let d = Math.hypot(s.x - x, s.y - y); if (d > tam) continue; if (L.kc) d = kc(s, { x, y }); let val, tt;
      if (s.id) { const tl = tool(s.id); if (tl == null) continue; tt = d / v + tl + GD.tiepCan * 0.7 + GD.nhatGiay + p.TaskSwitchDelay; val = kyVong[s.id].reduce((a, [it, n]) => a + (nang + ITEM[it].UnitWeightKg <= tai ? giaTri(it) * n : 0), 0); }
      else { if (CS[s.loai].MaxWeight + nang > tai || EQ['tether_lv' + g.tet].CaptureTier < CP[s.loai].MinCaptureTier) continue; tt = d / v + 6 + p.TaskSwitchDelay; val = giaSong(s.loai) * (s.loai === 'DL-G04' ? 1.2 : 1); }
      if (oxy - tt * 1.15 < ve(s)) continue;
      const u = val / tt * (0.7 + 0.6 * R()); if (u > bv) { bv = u; best = s; }
    }
    if (nang > tai - 0.4) {
      // Hồ sơ tham: bỏ lại đồ thô rẻ nhất theo kg để tìm thứ đáng hơn
      const re = p.StrategyProfile === 'Greedy' && doi < 8 ? Object.keys(tui).filter(k => tui[k] > 0 && !(canCon[k] > 0)).sort((a, b) => giaDon[a] / ITEM[a].UnitWeightKg - giaDon[b] / ITEM[b].UnitWeightKg)[0] : null;
      if (!re) break; doi++; let bo = 0; while (tui[re] > 0 && bo < 3) { tui[re]--; nang -= ITEM[re].UnitWeightKg; bo += ITEM[re].UnitWeightKg; } continue;
    }
    if (!best) { // không thấy gì đáng lấy thì bay sang chunk chưa xem gần nhất
      let q = null, qd = 1e9; for (let c = 0; c < cot; c++) for (let r = 0; r < hang; r++) { const oA = L.o?.[[c, r]]; if (daXem.has(c + ',' + r) || (L.o && !oA)) continue; const e = { x: oA ? oA.tam[0] : c * 40 + 20, y: oA ? oA.tam[1] : y0 + r * 24 + 12, k: c + ',' + r }, d = kc(e, { x, y }) * (0.8 + 0.4 * R()); if (d < qd && oxy - d / v * 1.1 - 8 > ve(e)) { qd = d; q = e; } }
      if (!q) break; daXem.add(q.k); di(q.x, q.y); continue;
    }
    con = con.filter(s => s !== best); di(best.x, best.y); troi(p.TaskSwitchDelay);
    if (best.id) { troi(GD.tiepCan * 0.7); const luon = con.find(s => s.loai === 'DL-G05' && Math.hypot(s.x - x, s.y - y) < GD.luonCanh); if (luon) for (let i = 0; i < 2; i++) mat(R() > p.DodgeSuccessRate ? 8 : 4); troi(tool(best.id)); for (const [it, n] of Object.entries(roi(R, NODE[best.id].LootTableID))) if (nhan(it, n)) troi(GD.nhatGiay); }
    else {
      const l = best.loai, c = CS[l]; let n = nguyen(R, c.MinGroupSize, c.MaxGroupSize), lan = 0;
      troi(GD.tiepCan);
      while (n > 0 && nang + c.MaxWeight <= tai && oxy > ve(best)) {
        const k = bat(R, l, g.tet, p); troi(k.t); n--; lan++;
        if (l === 'DL-G04') for (let i = 0; i < (n + 1) * k.t / 5.7; i++) mat(R() > p.DodgeSuccessRate ? 4 : 0.8);
        if (l === 'DL-G05') for (let i = 0; i < k.t / 4; i++) mat(R() > p.DodgeSuccessRate ? (R() < 0.3 ? 15 : 8) : 4);
        const w = c.MinWeight + R() * (c.MaxWeight - c.MinWeight); nang += w; troi(GD.nhatGiay); mau.push({ loai: l, bac: k.bac, kg: w }); daBat[l] = (daBat[l] || 0) + 1;
        if (c.GroupFleeEnabled === 'true' && R() > 0.45) break;
        if (l === 'DL-G04' && lan >= 3) break;
      }
    }
  }
  chot(); dangVe = true; if (oxy > 0) { const [, k] = veNha({ x, y }); if (k) { loiVe = 'Beacon'; di(k.x, k.y); troi(GD.giuBeacon); } else di(L.kc ? 1 : 0, L.kc ? Math.min(70, Math.max(2, y)) : y); } // Corridor về được ở mọi chỗ dọc rìa gần (D-EXP-45)
  chot();
  const hong = oxy <= 0;
  if (hong) { const a = mau.sort((q, w) => w.bac - q.bac)[0]; return { t, hong, kg: nang, tui: {}, mau: a ? [a] : [], oxy: 0, xa: KHU[xaNhat], quang, loiVe, tien: a ? giaBac(PROD[LOAI[a.loai]], a.bac) : 0 }; }
  const tien = Object.entries(tui).reduce((a, [k, n]) => a + (k === 'RES-104' ? 0 : giaDon[k]) * n, 0) + mau.reduce((a, k) => a + giaBac(PROD[LOAI[k.loai]], k.bac), 0);
  return { t, hong, kg: nang, tui, mau, oxy, day: nang > tai - 1, xa: KHU[xaNhat], tien, quang, loiVe };
}

// ---- Giờ giao thương ----
export function phien(R, p, menu, { nguoi = 1, giaiDoan = 2 } = {}) {
  // menu: { CGO: [n bậc 0..3] } hoặc { CGO: [n] }
  const S = (t, f) => P(t, 'c1', f), dt = 0.25, con = Object.fromEntries(Object.entries(menu).map(([k, a]) => [k, [...a]]));
  const nap = Object.values(menu).flat().reduce((a, b) => a + b, 0);
  const ds = P('DemandProfile', 'c1_rank1', 'DemandVariation'), so = Math.round(P('DemandProfile', 'c1_rank1', 'BasePotentialCustomers') * (nguoi > 1 ? P('TradeCoopProfile', '2p', 'CustomerDemandMultiplier') : 1) * (1 - ds + 2 * ds * R()));
  const den = Array.from({ length: so }, () => R() * S('TradeSession', 'ArrivalWindowEnd')).sort((a, b) => a - b);
  const dock = Array.from({ length: S('PortLayout', 'DockCount') }, () => ({ tt: 'trong' })), cho = [], hang = [], ra = []; const v = S('StationMovement', 'MoveSpeed');
  let job = null, nhiet = 0, rac = 0, chay = 0, nong = false;
  const K = { tau: so, nhan: 0, giao: 0, hong: 0, boDi: 0, hetMenu: 0, hangTien: 0, tip: 0, dv: 0, dvXong: 0, dvMoi: 0, dvHong: 0, rp: 0, nap, xai: 0, thua: 0, nhanh: 0, ranh: 0 };
  const ng = Array.from({ length: nguoi }, () => ({ x: 0, ban: 0, lam: null }));
  const X = { ra: 0, rac: 4, mat: 4, dock: i => [9, 8, 9][i] };
  const roiDock = d => { d.tt = 'roi'; d.h = S('Ship', 'UndockingDuration'); };
  for (let t = 0; t < S('TradeSession', 'SessionDuration'); t += dt) {
    while (den.length && den[0] <= t) { den.shift(); if (cho.length < P('DemandProfile', 'c1_rank1', 'OuterQueueCapacity')) cho.push(t); else K.boDi++; }
    while (cho.length && t - cho[0] > P('DemandProfile', 'c1_rank1', 'OutsideQueueTimeout')) { cho.shift(); K.boDi++; }
    for (const d of dock) {
      if (d.tt === 'trong' && cho.length && t < S('TradeSession', 'LateOrderAcceptanceCutoff')) { cho.shift(); d.tt = 'cap'; d.h = S('Ship', 'DockingDuration'); }
      else if (d.tt === 'cap' && (d.h -= dt) <= 0) {
        const co = Object.entries(con).filter(([, a]) => a.some(n => n > 0)); if (!co.length) { K.hetMenu++; roiDock(d); continue; }
        const [id, a] = co[Math.floor(R() * co.length)], b = chon(R, a.map((n, i) => i).filter(i => a[i] > 0), () => 1); a[b]--;
        d.don = { id, b, dock: d, gia: giaBac(PROD[id], PROD[id].PriceBase != null ? undefined : b) }; hang.push(d.don); d.tt = 'cho'; d.max = d.kn = S('PatienceProfile', 'BaseOrderPatience') * (1 - S('PatienceProfile', 'OrderPatienceVariation') + 2 * S('PatienceProfile', 'OrderPatienceVariation') * R()); K.nhan++;
        d.dv = giaiDoan >= 2 && R() < S('ServiceProfile', 'PreDeliveryRequestChance') ? 'truoc' : null; if (d.dv) K.dvMoi++;
      } else if (d.tt === 'cho' && (d.kn -= dt) <= 0) { K.hong++; K.rp += S('Reputation', 'OrderFailureRP'); d.don.huy = true; const i = hang.indexOf(d.don); if (i >= 0) { hang.splice(i, 1); con[d.don.id][d.don.b]++; } d.don = null; roiDock(d); }
      else if (d.tt === 'sau' && (d.kn -= dt) <= 0) roiDock(d);
      else if (d.tt === 'roi' && (d.h -= dt) <= 0) d.tt = giaiDoan >= 2 && R() < S('DockReset', 'DefaultResetChance') ? 'ket' : 'trong';
    }
    if (!job && hang.length && ra.filter(o => !o.huy).length < S('Fabricator', 'OutputCapacity') && (giaiDoan < 1 || rac + PROD[hang[0].id].WasteGenerated <= S('Waste', 'WasteCapacity'))) { const o = hang.shift(); job = { o, con: PROD[o.id].ProductionDuration }; K.xai++; }
    if (giaiDoan >= 1) { if (nhiet >= S('Cooling', 'OverheatThreshold')) nong = true; if (nhiet < S('Cooling', 'ResumeHeatThreshold')) nong = false; }
    if (job && !nong) { chay += dt; if (giaiDoan >= 1) nhiet = Math.min(S('Cooling', 'MaxHeat'), nhiet + S('Cooling', 'DefaultHeatGainPerActiveSecond') * dt); if ((job.con -= dt) <= 0) { if (giaiDoan >= 1) rac += PROD[job.o.id].WasteGenerated; ra.push(job.o); job = null; } } else nhiet = Math.max(0, nhiet - S('Cooling', 'PassiveCoolingRate') * dt);
    for (const g of ng) {
      if (g.ban > 0) { g.ban -= dt; if (g.lam?.mat && nhiet > 0) { if (g.ban < g.lam.giu) nhiet = Math.max(0, nhiet - S('Cooling', 'ManualCoolingRate') * dt); } if (g.ban > 0) continue; g.lam?.xong?.(); g.lam = null; }
      const lamGi = (dich, s, xong, o = {}) => { g.ban = (Math.abs(dich - g.x) / v + p.TaskSwitchDelay * 0.6 + s) * p.TradeTaskEfficiency; g.x = dich; g.lam = { xong, giu: s, ...o }; };
      const viec = k => ng.some(q => q !== g && q.lam?.k === k);
      const kq = ra.findIndex(o => !o.huy);
      for (let i = ra.length - 1; i >= 0; i--) if (ra[i].huy) { const cung = dock.find(d => d.tt === 'cho' && d.don.id === ra[i].id && d.don.b === ra[i].b && hang.includes(d.don)); if (cung) { hang.splice(hang.indexOf(cung.don), 1); con[ra[i].id][ra[i].b]++; ra[i] = cung.don; } } // không có đơn cùng loại thì nằm ở ô cất chờ đơn sau (D-TRADE-20, P-GDM-08)
      const gapNhiet = nhiet > 78 && !viec('mat'), dRa = ra.findIndex(o => !o.huy);
      if (dRa >= 0 && !gapNhiet) {
        const o = ra.splice(dRa, 1)[0], i = dock.indexOf(o.dock), s = (Math.abs(g.x - X.ra) + X.dock(i)) / v + 0.6;
        g.x = X.ra; lamGi(X.ra, s, () => { g.x = X.dock(i); if (o.huy) { ra.push(o); return; } const d = o.dock, r = d.kn / d.max; K.giao++; K.hangTien += o.gia; K.tip += o.gia * S('RewardProfile', 'MaxTipRatio') * r; K.rp += S('Reputation', 'OrderSuccessRP'); if (r > 0.6) { K.rp += S('Reputation', 'FastDeliveryBonusRP'); K.nhanh++; } d.don = null; if (giaiDoan >= 2 && R() < S('ServiceProfile', 'PostDeliveryRequestChance')) { d.tt = 'sau'; d.kn = S('PatienceProfile', 'PostServicePatience'); d.dv = 'sau'; K.dvMoi++; } else roiDock(d); }, { k: 'giao' }); continue;
      }
      if (giaiDoan >= 1 && nhiet > 55 && !viec('mat')) { lamGi(X.mat, Math.min(5, nhiet / 12), null, { k: 'mat', mat: true }); continue; }
      if (giaiDoan >= 1 && rac >= 72 && !viec('rac')) { lamGi(X.rac, S('Waste', 'DisposalDuration'), () => { rac = 0; }, { k: 'rac' }); continue; }
      const kt = dock.findIndex((d, i) => d.tt === 'ket' && !viec('ket' + i)); if (kt >= 0) { lamGi(X.dock(kt), S('DockReset', 'ResetInteractionDuration'), () => { dock[kt].tt = 'trong'; }, { k: 'ket' + kt }); continue; }
      const sv = dock.findIndex((d, i) => d.dv && (d.tt === 'cho' || d.tt === 'sau') && d.kn > 9 && !viec('dv' + i));
      if (sv >= 0) { const d = dock[sv]; lamGi(X.dock(sv), S('ServiceProfile', 'ServiceDuration'), () => { if (d.dv && (d.tt === 'cho' || d.tt === 'sau')) { K.dvXong++; K.dv += S('RewardProfile', 'ServiceBaseReward'); K.rp += S('Reputation', 'ServiceSuccessRP'); if (d.tt === 'sau') roiDock(d); } else { K.dvHong++; K.rp += S('Reputation', 'ServiceFailureRP'); } d.dv = null; }, { k: 'dv' + sv }); continue; }
      K.ranh += dt / nguoi;
    }
  }
  K.hong += dock.filter(d => d.tt === 'cho').length; K.rp += dock.filter(d => d.tt === 'cho').length * S('Reputation', 'OrderFailureRP');
  K.thua = ra.length; K.may = chay / S('TradeSession', 'SessionDuration'); K.ranh /= S('TradeSession', 'SessionDuration'); K.tien = Math.round(K.hangTien + K.tip + K.dv); K.chuaDung = nap - K.xai; K.con = con; return K;
}

// ---- Cả chương, một người ----
export function chuong(R, p, mua, o = {}) {
  const kho = {}, mau = {}; for (const l in LOAI) mau[l] = [0, 0, 0, 0];
  const g = { oxy: 0, bag: 0, thr: 0, suit: 0, tet: 1, drill: 1, thermal: 0, salvage: 0 };
  let ph = GD.truyen.mo * p.StoryPace, tien = 0, pha = 0, ngay = 1, chuyenSo = 0, hong = 0, phienSo = 0, van = false, bossXong = false, phutBay = 0, phutTram = ph, banTong = 0, rp = 0; const moc = {}, phienTien = [];
  const them = m => { ph += m; phutTram += m; };
  const thieu = c => { const r = {}; for (const [k, n] of Object.entries(c)) if ((kho[k] || 0) < n) r[k] = n - (kho[k] || 0); return r; };
  const gop = (...a) => a.reduce((s, c) => { for (const [k, n] of Object.entries(c)) s[k] = (s[k] || 0) + n; return s; }, {});
  const tru = c => { for (const [k, n] of Object.entries(c)) kho[k] -= n; };
  const du = c => !Object.keys(thieu(c)).length;
  let coCang = false; const quaPha = () => { pha++; if (pha === 2 && !coCang) { pha = 0; ngay++; them(GD.ngu); } };
  const bay = (can, map) => {
    if (pha === 2) { pha = 0; ngay++; them(GD.ngu); }
    them(GD.chuanBiChuyen * p.TaskSwitchDelay); const th = {}; for (const l in mau) th[l] = mau[l].reduce((a, b) => a + b, 0);
    const c = chuyen(R, p, { ...g, can: thieu(can), thuaSong: th, map, ...(o.luoi ? { luoi: o.luoi } : {}) }); chuyenSo++; if (c.hong) hong++; ph += c.t / 60; phutBay += c.t / 60;
    for (const [k, n] of Object.entries(c.tui)) kho[k] = (kho[k] || 0) + n; for (const m of c.mau) mau[m.loai][m.bac]++; quaPha(); return c;
  };
  const vaoCinder = (giay, hom = GD.homTruocBoss) => { if (pha === 2) { pha = 0; ngay++; them(GD.ngu); } them(GD.chuanBiChuyen * p.TaskSwitchDelay); const m = (2 * GD.denCinder / (6 * p.NavigationEfficiency) + giay * p.StoryPace) / 60; ph += m; phutBay += m; chuyenSo++; for (let i = 0; i < hom; i++) for (const [k, n] of Object.entries(roi(R, 'LT-111'))) kho[k] = (kho[k] || 0) + n; quaPha(); };
  const gom = c => { let k = 0; while (!du(c) && k++ < 15) { if (o.shop) for (const [it, n] of Object.entries(thieu(c))) { const s = SHOP[it]; if (s && n <= s.DailyStockLimit && tien >= s.PriceAmount * n) { tien -= s.PriceAmount * n; kho[it] = (kho[it] || 0) + n; } } if (!du(c)) bay(c); } if (!du(c)) throw new Error('Sau 15 chuyến vẫn thiếu ' + JSON.stringify(thieu(c))); tru(c); };
  const kh = r => thoCong(r);
  gom(kh('RPR-KH04')); them(GD.suaPhut); moc.neo = ph;
  vaoCinder(GD.cinderGiay); them(GD.truyen.ingrid * p.StoryPace); moc.ingrid = ph;
  gom(kh('RPR-KH05')); them(GD.suaPhut);
  gom(gop(kh('RCP-205'), kh('RCP-212'))); g.salvage = 1; them(GD.suaPhut); moc.xuong = ph;
  vaoCinder(GD.cinderGiay); them(GD.truyen.linh * p.StoryPace); moc.linh = ph;
  gom(gop(kh('RPR-KH06'), kh('RPR-KH07'))); them(GD.suaPhut * 2); moc.cang = ph;
  them(GD.truyen.huongDan * p.StoryPace); tien = 60; coCang = true; pha = 0; ngay++; them(GD.ngu); them(GD.truyen.manhMoi * p.StoryPace); moc.huongDan = ph; const chuyenTruoc = chuyenSo;
  const dongCo = kh('RPR-ENG1'); let conMua = [...mua]; let thermalCan = true, bossLan = 0;
  const canDung = () => gop(dongCo, thermalCan ? kh('RCP-211') : {}, ...conMua.slice(0, 1).map(u => kh(UPG[u].CostRecipeID)));
  const lapMenu = () => {
    const giu = canDung(), ds = [];
    for (const pr of B.TradeProduct) { const [[k, n]] = Object.entries(REC[pr.RecipeID]); if (k.startsWith('DL')) { const s = mau[k].reduce((a, b) => a + b, 0); if (s) ds.push({ id: pr.TradeProductID, n: s, gia: mau[k].reduce((a, c, b) => a + c * giaBac(pr, b), 0) / s, sinh: k }); } else { const t = tho(k); const x = Math.min(...Object.entries(t).map(([a, c]) => Math.floor(Math.max(0, (kho[a] || 0) - (giu[a] || 0)) / (c * n)))); if (x > 0 && !(pr.TradeProductID === 'CGO-104')) ds.push({ id: pr.TradeProductID, n: x, gia: pr.PriceBase, thoC: Object.fromEntries(Object.entries(t).map(([a, c]) => [a, c * n])) }); } }
    ds.sort((a, b) => b.gia * Math.min(b.n, 6) - a.gia * Math.min(a.n, 6)); const m = {}; let tong = 0; const chonDs = ds.slice(0, P('Menu', 'c1', 'MaxProductTypes'));
    for (const d of chonDs) { let q = Math.min(d.n, Math.ceil(22 / chonDs.length) + 1, 22 - tong); if (q <= 0) continue; tong += q; if (d.sinh) { const a = [0, 0, 0, 0]; for (let b = 3; b >= 0 && q > 0; b--) { const x = Math.min(q, mau[d.sinh][b]); a[b] = x; q -= x; } m[d.id] = a; } else { m[d.id] = [q]; } }
    return { m, tong, chonDs };
  };
  for (let v2 = 0; v2 < 60; v2++) {
    if (thermalCan && du(gop(kh('RCP-211')))) { tru(kh('RCP-211')); g.thermal = 1; thermalCan = false; them(0.3); }
    if (!van && tien >= SHOP['ENG-101'].PriceAmount && (o.vanTruoc !== false || !conMua.length)) { tien -= SHOP['ENG-101'].PriceAmount; van = true; moc.van = ph; }
    while (conMua.length && (van || o.vanTruoc === false)) { const u = conMua[0], c = kh(UPG[u].CostRecipeID); if (tien < UPG[u].PriceAmount || !du(gop(c, o.vanTruoc === false ? {} : dongCo))) break; tien -= UPG[u].PriceAmount; tru(c); conMua.shift(); const [a, b] = { 'UPG-OXY-1': ['oxy', 1], 'UPG-BAG-1': ['bag', 1], 'UPG-THR-1': ['thr', 1], 'UPG-ENV-1': ['suit', 1], 'UPG-TET-2': ['tet', 2], 'UPG-DRL-2': ['drill', 2], 'UPG-THC-2': ['thermal', 2], 'UPG-SVC-2': ['salvage', 2] }[u] || ['x', 1]; g[a] = b; them(0.3); }
    if (van && bossXong && du(dongCo) && !conMua.length) break;
    if (!bossXong && pha < 2 && v2 >= 1) { const b = boss(R, p); bossLan++; const cap = P('OxygenProfile', 'oxy_lv' + g.oxy, 'OxygenCapacity'), thang = b.oxy + 2 * GD.denCinder / (6 * p.NavigationEfficiency) + GD.bossGiay * p.StoryPace < cap; vaoCinder(GD.bossGiay + b.t / p.StoryPace, thang ? GD.homSauBoss : 0); if (thang) { bossXong = true; for (const [k, n] of Object.entries(roi(R, 'LT-191'))) kho[k] = (kho[k] || 0) + n; moc.boss = ph; } else hong++; continue; }
    if (pha < 2) { bay(canDung()); if (pha !== 2) continue; }
    const { m, tong, chonDs } = lapMenu();
    if (tong >= 8 && (!van || conMua.length)) {
      const k = phien(R, p, m, { giaiDoan: Math.min(2, phienSo + 1) }); phienSo++; phienTien.push(k.tien); banTong += k.giao; tien += k.tien; rp = Math.max(0, rp + k.rp);
      for (const d of chonDs) if (m[d.id]) { const dung = d.sinh ? m[d.id].map((n, b) => n - k.con[d.id][b]) : [m[d.id][0]]; if (d.sinh) dung.forEach((n, b) => { mau[d.sinh][b] -= m[d.id][b]; }); else for (const [a, c] of Object.entries(d.thoC)) kho[a] -= c * m[d.id][0]; }
      them(GD.chuanBiBan * p.TaskSwitchDelay + P('TradeSession', 'c1', 'SessionDuration') / 60 + 0.5);
    }
    pha = 0; ngay++; them(GD.ngu);
  }
  them(GD.truyen.ket * p.StoryPace);
  return { ph, ngay, chuyenSo, chuyenTruoc, hong, phienSo, phienTien, moc, phutBay, phutTram, xong: van && bossXong, banTong, rp, tien, bossLan };
}

// ---- Kiểm tĩnh ----
export function kiem() {
  const loi = []; const E = (r, m) => loi.push(`${r}: ${m}`);
  for (const [t, ds] of Object.entries(B)) { const pk = Object.keys(ds[0])[0]; if (!['Ingredient', 'ThamSoDon'].includes(t)) { const s = new Set(); for (const r of ds) { if (s.has(r[pk])) E('V-001', `${t} trùng ${r[pk]}`); s.add(r[pk]); } } }
  { const s = new Set(); for (const r of B.ThamSoDon) { const k = [r.Table, r.RowID, r.Field].join('.'); if (s.has(k)) E('V-001', 'trùng ' + k); s.add(k); } }
  for (const r of B.LootEntry) { if (!ITEM[r.ItemID]) E('V-002', `loot ${r.ItemID}`); if (!B.LootGroup.some(x => x.LootGroupID === r.LootGroupID)) E('V-002', r.LootGroupID); }
  for (const r of B.ResourceNode) if (!B.LootGroup.some(g => g.LootTableID === r.LootTableID)) E('V-002', `${r.ResourceNodeID} thiếu bảng rơi`);
  for (const r of B.SpawnEntry) if (!NODE[r.ContentID] && !CS[r.ContentID]) E('V-002', `spawn ${r.ContentID}`);
  for (const r of B.Ingredient) { if (!ITEM[r.RequiredItemID] && !CS[r.RequiredItemID]) E('V-002', `${r.RecipeID} cần ${r.RequiredItemID}`); if (!Number.isInteger(r.RequiredQuantity) || r.RequiredQuantity < 1) E('V-021', r.RecipeID); }
  for (const r of B.ShopEntry) if (!ITEM[r.ItemID]) E('V-002', `shop ${r.ItemID}`);
  for (const r of [...B.TradeProduct.map(x => x.RecipeID), ...B.UpgradeLevel.map(x => x.CostRecipeID)]) if (!REC[r]) E('V-002', 'thiếu công thức ' + r);
  for (const r of B.ItemDefinition) if (r.WeightMode === 'Fixed' && !(r.UnitWeightKg > 0)) E('V-021', r.ItemDefinitionID);
  for (const [c, rc] of Object.entries(REFINE)) { const w = kg(REC[rc]); if (Math.abs(ITEM[c].UnitWeightKg - w) > 0.01) E('V-021', `${c} nặng ${ITEM[c].UnitWeightKg}, đầu vào ${w.toFixed(2)}`); }
  for (const l in CS) if (!CP[l]) E('V-002', l + ' thiếu CaptureProfile');
  for (const l in LOAI) if (CP[l]) for (const [cap, ts] of [[1, EQ.tether_lv1], [2, EQ.tether_lv2]]) for (const n of [1, 2]) {
    if (ts.CaptureTier < CP[l].MinCaptureTier) continue; let co = false, sao3 = false;
    for (let hp = CS[l].MaxHP - ts.DamagePerHit; hp > 0; hp -= ts.DamagePerHit) if (batDuoc(l, ts, hp / CS[l].MaxHP, n)) { co = true; if (sao(hp / CS[l].MaxHP) === 3) sao3 = true; }
    if (!co) E('V-014', `${l} Tether ${cap}, ${n} người không bắt được`); if (!sao3) E('V-015', `${l} Tether ${cap}, ${n} người không tới 3 sao`);
  }
  for (const r of B.EquipmentLevelStats) if (r.EquipmentID === 'TOL-602' && r.DamagePerHit !== 0) E('V-019', 'Stasis Gun phải 0 sát thương');
  // Enum theo FieldRegistry
  { const dongCsv = l => { const c = []; let t = '', q = false; for (const x of l) { if (x === '"') q = !q; else if (x === ',' && !q) { c.push(t); t = ''; } else t += x; } c.push(t); return c; };
    for (const l of readFileSync(join(DIR, '..', 'FieldRegistry.csv'), 'utf8').split(/\r?\n/)) { const m = dongCsv(l), e = (m.find(x => x.startsWith('enum:')) || '').slice(5).split(','); if (e.length < 2) continue; const co = B[m[1]]; if (co && m[2] in co[0]) for (const r of co) if (r[m[2]] !== '' && r[m[2]] != null && !e.includes(String(r[m[2]]))) E('V-001', `${m[1]}.${m[2]} = ${r[m[2]]} ngoài enum`); } }
  { const s = new Set(); for (const r of B.Ingredient) { const k = r.RecipeID + r.RequiredItemID; if (s.has(k)) E('V-001', 'nguyên liệu trùng ' + k); s.add(k); } }
  { const v = SHOP['ENG-101']; if (v.StockMode !== 'GuaranteedRequired' || String(v.RequiredForProgression) !== 'true') E('V-028', 'van tiết lưu phải luôn mua được'); }
  for (const p of B.TradeProduct) if (p.WasteGenerated > P('Waste', 'c1', 'WasteCapacity')) E('V-032', p.TradeProductID + ' thải quá sức chứa');
  { const co = new Set(['SLV-101', 'SLV-102', 'SLV-104', 'SLV-111'].flatMap(n => B.LootEntry.filter(e => B.LootGroup.find(g => g.LootGroupID === e.LootGroupID).LootTableID === NODE[n].LootTableID).map(e => e.ItemID))); for (const r of ['RPR-KH04', 'RPR-KH05', 'RCP-205']) for (const k in REC[r]) if (!co.has(k)) E('V-026', `${r} cần ${k} khi chưa có dụng cụ`); }
  for (const s of B.ShopEntry.filter(x => !x.RequiredForProgression || x.RequiredForProgression === 'false')) if (giaDon[s.ItemID] && s.PriceAmount <= giaDon[s.ItemID] * (1 + P('RewardProfile', 'c1', 'MaxTipRatio'))) E('V-039', `${s.ItemID} mua ${s.PriceAmount}, bán ra ${giaDon[s.ItemID].toFixed(1)}`);
  if (!(P('Cooling', 'c1', 'ResumeHeatThreshold') < P('Cooling', 'c1', 'OverheatThreshold') && P('Cooling', 'c1', 'OverheatThreshold') <= P('Cooling', 'c1', 'MaxHeat'))) E('V-032', 'ngưỡng nhiệt');
  if (LUOI.moi.cache.length !== P('OxygenCache', 'cache_c1', 'UseLimitPerTrip')) E('Oxygen Cache', 'UseLimitPerTrip khác số điểm trên map ở map.md 3.8');
  return loi;
}

export { B as BANG, P as thamSo, REC, UPG, PROD, CS, CP, EQ, LOAI, kg, phan, tb };

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].replace(/\//g, '\\').toLowerCase() || process.argv.includes('--chay')) {
  const co = (k, m) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : m; };
  const N = +co('--lan', 400), S0 = +co('--seed', 2212), HS = by('PlayerBehavior', 'PlayerBehaviorID'), ra = []; const w = s => ra.push(s), f = (x, n = 1) => x.toFixed(n).replace('.', ','), pc = x => Math.round(x * 100) + '%';
  const lap = fn => Array.from({ length: N }, (_, i) => fn(rng(S0 + i * 7919)));
  if (process.argv.includes('--dang-a')) {
    const L = LUOI.dangA, DU = { thermal: 1, salvage: 1 }, khuCua = d => L.o[[Math.floor(d.x / 40), Math.floor((d.y - L.y0) / 24)]]?.khu;
    w('# Sim map dáng A'); w(''); w(`${N} lần mỗi dòng, seed ${S0}. Mỗi ô: 12 x 8 cũ / dáng A.`);
    for (const nhamXa of [false, true]) {
      w(''); w(nhamXa ? 'Nhắm xa:' : 'Bay gần:'); w(''); w('| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally | Beacon | Tới khu Xa |'); w('|---|---|---|---|---|---|---|---|');
      for (const [h, ten, g] of [['moi_can_than', 'Đầu game', {}], ['tb_can_than', 'Đầu game', {}], ['tb_can_than', 'Đủ dụng cụ', DU], ['gioi_can_bang', 'Đủ dụng cụ', DU], ['tb_tham', 'Đủ dụng cụ', DU], ['moi_can_than', 'Oxy 450', { ...DU, oxy: 1 }], ['tb_can_than', 'Oxy 450', { ...DU, oxy: 1 }], ['tb_can_than', 'Oxy 450 và Cargo 40', { ...DU, oxy: 1, bag: 1 }]]) {
        const kk = [LUOI.moi, L].map(luoi => lap(R => chuyen(R, HS[h], { ...g, luoi, nhamXa }))), c = fn => kk.map(fn).join(' / ');
        w(`| ${h} | ${ten} | ${c(k => f(phan(k.map(x => x.t / 60), .5)))} | ${c(k => { const ok = k.filter(x => !x.hong); return pc(ok.filter(x => x.day).length / (ok.length || 1)); })} | ${c(k => pc(k.filter(x => x.hong).length / N))} | ${c(k => Math.round(tb(k.map(x => x.tien))))} | ${c(k => pc(k.filter(x => x.loiVe === 'Beacon').length / N))} | ${c(k => pc(k.filter(x => x.xa === 'Far').length / N))} |`);
      }
    }
    const a = lap(R => taoMap(R, 1, L)), dem = fn => KHU.map(z => phan(a.map(m => m.ds.filter(d => fn(d) && khuCua(d) === z).length), .5)).join(', ');
    w(''); w(`Node Gần, Giữa, Xa P50: ${dem(d => d.id)}. Nhóm Driftlife: ${dem(d => d.loai)}. Chunk có hazard P50: ${phan(a.map(m => m.haz.length), .5)}.`);
    const can = { 'Khoang neo': thoCong('RPR-KH04'), 'Xưởng': thoCong('RPR-KH05') }, co1 = lap(R => { const o = {}; for (const d of taoMap(R, 1, L).ds) if (['SLV-101', 'SLV-102', 'SLV-104'].includes(d.id) && khuCua(d) !== 'Far') for (const [k, v] of Object.entries(roi(R, NODE[d.id].LootTableID))) o[k] = (o[k] || 0) + v; return o; });
    w('Đủ vật liệu ở Gần và Giữa trong một chuyến (D-C1-16): ' + Object.entries(can).map(([t, c]) => `${t} ${pc(co1.filter(o => Object.entries(c).every(([k, v]) => (o[k] || 0) >= v)).length / N)}`).join(', ') + '.');
    w('Cả chương 1, chỉ mua van, phút P50 (số chuyến P50), P90, xong: ' + [['tb_can_than', 'trung bình'], ['moi_can_than', 'người mới'], ['tb_tham', 'tham']].map(([h, ten]) => ten + ' ' + [LUOI.moi, L].map(luoi => { const k = lap(R => chuong(R, HS[h], [], { luoi })); return `${Math.round(phan(k.map(x => x.ph), .5))} (${phan(k.map(x => x.chuyenSo), .5)}), ${Math.round(phan(k.map(x => x.ph), .9))}, ${pc(k.filter(x => x.xong).length / N)}`; }).join(' / ')).join('. ') + '.');
    console.log(ra.join('\n')); process.exit(0);
  }
  w('# Kết quả sim cân bằng chương 1'); w(''); w(`Chạy bằng \`sim/chuong-1.mjs\`, ${N} lần mỗi dòng, seed ${S0}. Số đọc từ \`config/chuong-1/\`. Đây là phép tính trên mô hình, không phải playtest.`); w('');
  const l = kiem(); w('## 1. Kiểm tĩnh'); w(''); w(l.length ? l.map(x => '- LỖI ' + x).join('\n') : 'Không lỗi (ID, enum, tham chiếu, kg, bắt được và tới được 3 sao, vật liệu trước dụng cụ, mua rồi bán lại, ngưỡng nhiệt).'); w('');
  w('## 2. Nhu cầu vật liệu bắt buộc'); w(''); w('| Việc | kg thô | Vật liệu thô |'); w('|---|---|---|'); const tong = {}; for (const [r, ten] of [['RPR-KH04', 'Khoang neo'], ['RPR-KH05', 'Xưởng'], ['RCP-205', 'Bộ kích nguồn'], ['RPR-KH06', 'Khoang liên lạc'], ['RPR-KH07', 'Cảng'], ['RPR-ENG1', 'Động cơ giai đoạn 1']]) { const o = thoCong(r); for (const k in o) tong[k] = (tong[k] || 0) + o[k]; w(`| ${ten} | ${f(kg(o))} | ${Object.entries(o).map(([k, v]) => v + ' ' + k).join(', ')} |`); } w(`| Tổng | ${f(kg(tong))} | ${Object.entries(tong).map(([k, v]) => v + ' ' + k).join(', ')} |`); w('');
  w('## 3. Bắt sống'); w(''); w('| Loài | Tether | Hồ sơ | Chết | 1 sao | 2 sao | 3 sao | Giây mỗi con | Tally trung bình |'); w('|---|---|---|---|---|---|---|---|---|');
  for (const [lo, c] of [['DL-G01', 1], ['DL-G02', 1], ['DL-G04', 1], ['DL-G05', 2]]) for (const h of ['moi_can_than', 'tb_can_than', 'gioi_can_bang']) { const k = lap(R => bat(R, lo, c, HS[h])), d = b => k.filter(x => x.bac === b).length / N; w(`| ${lo} | ${c} | ${h} | ${pc(d(0))} | ${pc(d(1))} | ${pc(d(2))} | ${pc(d(3))} | ${f(tb(k.map(x => x.t)))} | ${Math.round(tb(k.map(x => giaBac(PROD[LOAI[lo]], x.bac))))} |`); } w('');
  w('## 4. Scrapmaw'); w(''); w('| Hồ sơ | Vũ khí | Số người | Phút P50 | Phút P90 | Oxy mỗi người P50 | Oxy P90 |'); w('|---|---|---|---|---|---|---|');
  for (const [h, r, n] of [['moi_can_than', 0, 1], ['tb_can_than', 0, 1], ['gioi_can_bang', 0, 1], ['tb_can_than', 1, 1], ['tb_can_than', 0, 2]]) { const k = lap(R => boss(R, HS[h], { rifle: r, nguoi: n })); w(`| ${h} | ${r ? 'Tether và Rifle' : 'Tether cấp 1'} | ${n} | ${f(phan(k.map(x => x.t), .5) / 60)} | ${f(phan(k.map(x => x.t), .9) / 60)} | ${Math.round(phan(k.map(x => x.oxy), .5))} | ${Math.round(phan(k.map(x => x.oxy), .9))} |`); } w('');
  w('## 5. Một chuyến ngoài trời, ban ngày'); w('');
  const DU = { thermal: 1, salvage: 1 }, L = LUOI.moi, coXa = k => pc(k.filter(x => x.xa === 'Far').length / N), xaToi = k => KHU.map(z => pc(k.filter(x => x.xa === z).length / N)).join(', ');
  w(`Lưới ${L.ten}, 480 x 192 u, ${L.beacon.length} Recall Beacon, ${L.cache.length} Oxygen Cache, ${CUM.length} cụm mốc lớn. Hệ số mật độ Gần, Giữa, Xa: ${KHU.map(z => f(L.heMatDo[z])).join(', ')}. Phần chunk có hazard: ${KHU.map(z => pc(L.tiHaz[z])).join(', ')}. "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.`); w('');
  w('Hai cách bay, chạy riêng vì sim không biết người chơi thật chọn cách nào theo tỷ lệ bao nhiêu:'); w('');
  w('- Bay gần: lấy thứ đáng nhất trong 20 u, hết thì sang chunk chưa xem gần nhất. Đây là cách bay của các bản sim trước.');
  w(`- Nhắm xa: bay thẳng về phía khu Xa, trên đường chỉ nhặt thứ trong khung hình tới 1/3 túi, rồi bay như trên. Quay lại sớm nếu tới nơi mà không còn ${GD.nhamLam} Oxy để làm việc. Mức ${GD.nhamLam} là giả định.`); w('');
  const HX = [['moi_can_than', 'Đầu game', {}], ['tb_can_than', 'Đầu game', {}], ['tb_can_than', 'Đủ dụng cụ', DU], ['tb_can_bang', 'Đủ dụng cụ', DU], ['gioi_can_bang', 'Đủ dụng cụ', DU], ['tb_tham', 'Đủ dụng cụ', DU], ['moi_can_than', 'Oxy 450', { ...DU, oxy: 1 }], ['tb_can_than', 'Oxy 450', { ...DU, oxy: 1 }], ['tb_can_than', 'Cargo 40', { ...DU, bag: 1 }], ['tb_can_than', 'Oxy 450 và Cargo 40', { ...DU, oxy: 1, bag: 1 }], ['tb_can_than', 'Tether cấp 2', { ...DU, tet: 2 }]];
  for (const nhamXa of [false, true]) { w(nhamXa ? 'Nhắm xa:' : 'Bay gần:'); w(''); w('| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |'); w('|---|---|---|---|---|---|---|---|---|---|---|');
    for (const [h, ten, g] of HX) { const k = lap(R => chuyen(R, HS[h], { ...g, nhamXa })), t = k.map(x => x.t / 60), ok = k.filter(x => !x.hong); w(`| ${h} | ${ten} | ${f(phan(t, .5))} | ${f(phan(t, .1))} đến ${f(phan(t, .9))} | ${f(tb(ok.map(x => x.kg)))} | ${pc(ok.filter(x => x.day).length / ok.length)} | ${pc(k.filter(x => x.hong).length / N)} | ${f(tb(ok.map(x => x.mau.length)))} | ${Math.round(tb(k.map(x => x.tien)))} | ${pc(ok.filter(x => x.loiVe === 'Beacon').length / ok.length)} | ${xaToi(k)} |`); } w(''); }
  { w('Bề rộng khu có chặn được người nhắm xa không. Mỗi ô là phần trăm chuyến nhắm xa tới khu Xa ở Oxy 330, rồi ở Oxy 450:'); w(''); w('| Số cột Gần, Giữa, Xa | Người mới cẩn thận | Trung bình cẩn thận |'); w('|---|---|---|');
    const be = { 5: L.beacon, 4: [[240, 320], [320, 400], [400, 480]], 3: [[240, 320], [360, 400], [440, 480]] };
    for (const [g, m, x] of [[2, 5, 5], [2, 6, 4], [2, 7, 3]]) { const luoi = { ...L, khu: cotKhu(g, m, x), beacon: be[x] }; w(`| ${g}, ${m}, ${x} | ${['moi_can_than', 'tb_can_than'].map(h => [{}, { ...DU, oxy: 1 }].map(q => coXa(lap(R => chuyen(R, HS[h], { ...q, luoi, nhamXa: true })))).join(' và ')).join(' | ')} |`); } w(''); }
  { w(`Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.`); w('');
    w('| Lưới, mật độ | Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |'); w('|---|---|---|---|---|---|---|---|---|');
    const nhan = x => ({ ...L, heMatDo: theoKhu(() => x) }), DS = [['12 x 8, đang dùng', L], ['6 x 4 trước 24/12', LUOI.cu], ['12 x 8, hệ số 1,2 mọi khu', nhan(1.2)], ['12 x 8, hệ số 3 mọi khu', nhan(3)]], n1 = Math.min(N, 200), lap1 = fn => Array.from({ length: n1 }, (_, i) => fn(rng(S0 + i * 7919)));
    for (const [ten, luoi] of DS) for (const [h, g, tg] of [['tb_can_than', {}, 'đầu game'], ['tb_can_than', { ...DU, oxy: 1 }, 'Oxy 450']]) for (const nhamXa of [false, true]) { const do_ = khung => lap1(R => chuyen(R, HS[h], { ...g, luoi, nhamXa, doQuang: true, khung })), k = do_(9), q = k.flatMap(x => x.quang), q2 = do_(20).flatMap(x => x.quang), p = (a, z) => f(phan(a.map(y => y.s), z)); w(`| ${ten} | ${h}, ${tg} | ${nhamXa ? 'Nhắm xa' : 'Bay gần'} | ${f(phan(k.map(x => x.t / 60), .5))} | ${p(q, .5)} | ${p(q, .9)} | ${p(q.filter(y => !y.ve), .9)} | ${p(q2, .9)} | ${f(phan(k.map(x => Math.max(0, ...x.quang.map(y => y.s))), .5))} |`); } w(''); }
  { const a = lap(R => taoMap(R)), khu = d => L.khu[Math.min(L.cot - 1, Math.floor(d.x / 40))], q = (fn, z) => phan(a.map(fn), z), hang = (ten, loc) => w(`| ${ten} | ${q(m => m.ds.filter(loc).length, .1)} đến ${q(m => m.ds.filter(loc).length, .9)} | ${KHU.map(z => q(m => m.ds.filter(d => loc(d) && khu(d) === z).length, .5)).join(' | ')} |`);
    w('Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:'); w(''); w('| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |'); w('|---|---|---|---|---|'); hang('Node và hòm', d => d.id); hang('Nhóm Driftlife', d => d.loai);
    w(`| Chunk có hazard | ${q(m => m.haz.length, .1)} đến ${q(m => m.haz.length, .9)} | ${KHU.map(z => q(m => m.haz.filter(c => L.khu[Math.floor(c / 100)] === z).length, .5)).join(' | ')} |`); w('');
    const xa = a.flatMap((m, i) => { const y = L.y0 + rng(S0 + i)() * 192; return m.beacon.reduce((g, k) => Math.min(g, Math.hypot(480 - k.x, y - k.y)), 1e9); });
    w(`Quãng về từ cuối khu Xa (x = 480), chỉ tính bay thẳng ở 6 u/s: tới Corridor 480 u, 80 giây. Nhân 1,3 cho đường vòng là 104 giây. Tới Beacon gần nhất: P50 ${Math.round(phan(xa, .5))} u, ${Math.round(phan(xa, .5) / 6)} giây, P90 ${Math.round(phan(xa, .9))} u, ${Math.round(phan(xa, .9) / 6)} giây, chưa tính 5 giây giữ phím.`); w(''); }
  { // D-C1-16: vật liệu Khoang neo và Xưởng phải có ở khu Gần, Giữa từ nguồn nhặt tay, Mining Drill, container.
    const can = { 'Khoang neo': thoCong('RPR-KH04'), 'Xưởng': thoCong('RPR-KH05') }, nguon = ['SLV-101', 'SLV-102', 'SLV-104'], ds = ['RES-101', 'RES-102', 'RES-103', 'RES-104'];
    const co1 = lap(R => { const o = { node: 0 }; for (const d of taoMap(R).ds) if (nguon.includes(d.id) && L.khu[Math.floor(d.x / 40)] !== 'Far') { o.node++; for (const [k, v] of Object.entries(roi(R, NODE[d.id].LootTableID))) o[k] = (o[k] || 0) + v; } return o; });
    const du = (o, c) => Object.entries(c).every(([k, v]) => (o[k] || 0) >= v), hai = co1.map((o, i) => { const b = co1[(i + 1) % N]; return Object.fromEntries(ds.map(k => [k, (o[k] || 0) + (b[k] || 0)])); });
    w(`Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất ${Math.min(...co1.map(o => o.node))}, P10 ${phan(co1.map(o => o.node), .1)}, P50 ${phan(co1.map(o => o.node), .5)}.`); w(''); w('| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |'); w('|---|---|---|---|---|');
    for (const k of ds) w(`| ${k} | ${can['Khoang neo'][k] || 0} | ${can['Xưởng'][k] || 0} | ${phan(co1.map(o => o[k] || 0), .1)} | ${phan(co1.map(o => o[k] || 0), .5)} |`); w('');
    w('Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: ' + Object.entries(can).map(([t, c]) => `${t} ${pc(co1.filter(o => du(o, c)).length / N)} và ${pc(hai.filter(o => du(o, c)).length / N)}`).join(', ') + '.'); w(''); }
  w('So hai lưới, cùng seed, cách bay gần. Mỗi ô ghi lưới 6 x 4 (240 x 96 u, 1 Beacon, số trước ngày 2026-12-24) rồi tới lưới 12 x 8 đang dùng. "Đầy túi" là chuyến kết thúc vì Cargo, còn lại vì Oxy.'); w(''); w('| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally mang về | Đổi Tally | Tới khu Xa |'); w('|---|---|---|---|---|---|---|---|');
  for (const [h, ten, g] of HX) {
    const kk = ['cu', 'moi'].map(l => lap(R => chuyen(R, HS[h], { ...g, luoi: LUOI[l] }))), cot = fn => kk.map(fn).join(' / '), tien = kk.map(k => tb(k.map(x => x.tien)));
    w(`| ${h} | ${ten} | ${cot(k => f(phan(k.map(x => x.t / 60), .5)))} | ${cot(k => { const ok = k.filter(x => !x.hong); return pc(ok.filter(x => x.day).length / ok.length); })} | ${cot(k => pc(k.filter(x => x.hong).length / N))} | ${tien.map(Math.round).join(' / ')} | ${f((tien[1] / tien[0] - 1) * 100)}% | ${cot(coXa)} |`);
  } w('');
  w('Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:'); w(''); w('| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |'); w('|---|---|---|---|'); for (const [mg, no] of [[20, .25], [8, .25], [0, .25], [0, .4], [-10, .4]]) { const kk = [false, true].map(nhamXa => lap(R => chuyen(R, { ...HS.tb_tham, ReturnOxygenMargin: mg, ReturnEstimateNoise: no }, { ...DU, nhamXa }))); w(`| ${mg} | ${pc(no)} | ${kk.map(k => f(phan(k.map(x => x.t / 60), .5))).join(' và ')} | ${kk.map(k => pc(k.filter(x => x.hong).length / N)).join(' và ')} |`); } w('');
  const M = { 'CGO-103': [6], 'CGO-113': [6], 'CGO-151': [0, 0, 2, 4], 'CGO-152': [0, 1, 1, 4] }; const M2 = { 'CGO-103': [8], 'CGO-113': [8], 'CGO-151': [0, 0, 3, 5], 'CGO-152': [0, 1, 3, 4] };
  w('## 6. Một phiên Giờ giao thương'); w(''); w('Menu thử: 6 quặng, 6 nước, 6 Driftmoth, 6 Skitter Ray. Hai người nạp 8 mỗi loại.'); w(''); w('| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |'); w('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const [h, n, gdn] of [['moi_can_than', 1, 1], ['tb_can_than', 1, 1], ['moi_can_than', 1, 2], ['tb_can_than', 1, 2], ['gioi_can_bang', 1, 2], ['tb_can_than', 2, 2]]) { const k = lap(R => phien(R, HS[h], n > 1 ? M2 : M, { nguoi: n, giaiDoan: gdn })), a = q => tb(k.map(x => x[q])); w(`| ${h} | ${n} | ${gdn} | ${f(a('nhan'))} | ${f(a('giao'))} | ${pc(a('giao') / a('nhan'))} | ${f(a('boDi'))} | ${pc(a('may'))} | ${pc(a('ranh'))} | ${Math.round(a('hangTien'))}, ${Math.round(a('tip'))}, ${Math.round(a('dv'))} | ${Math.round(a('tien'))} | ${f(a('rp'))} |`); } w('');
  w('Thay một họ trong menu (hồ sơ trung bình, một người, mỗi họ 6 suất, 3 sao): Skitter Ray, Sting Krill, đồ Trái Đất và họ thứ tư dưới đây.'); w(''); w('| Họ thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |'); w('|---|---|---|---|---|');
  for (const [ten, them4] of [['Quặng', { 'CGO-103': [6] }], ['Driftmoth', { 'CGO-151': [0, 0, 0, 6] }], ['Arc Eel, 3 suất', { 'CGO-154': [0, 0, 0, 3] }], ['Arc Eel, 6 suất', { 'CGO-154': [0, 0, 0, 6] }]]) { const k = lap(R => phien(R, HS.tb_can_than, { 'CGO-152': [0, 0, 0, 6], 'CGO-153': [0, 0, 0, 6], 'CGO-109': [6], ...them4 })), a = q => tb(k.map(x => x[q])); w(`| ${ten} | ${f(a('giao'))} | ${f(a('hong'))} | ${Math.round(a('tien'))} | ${f(a('rp'))} |`); } w('');
  w('Tiền mỗi giây máy và mỗi kg thô:'); w(''); w('| Sản phẩm | Tally mỗi giây máy | Tally mỗi kg |'); w('|---|---|---|');
  for (const p of B.TradeProduct) { const [[k, n]] = Object.entries(REC[p.RecipeID]), nang = CS[k] ? (CS[k].MinWeight + CS[k].MaxWeight) / 2 : kg(tho(k)) * n, g = p.PriceBase ? [p.PriceBase] : [p.PriceDead, p.PriceStar3]; w(`| ${p.NameKey} | ${g.map(x => f(x / p.ProductionDuration)).join(' đến ')} | ${g.map(x => f(x / nang, 0)).join(' đến ')} |`); } w('');
  w('## 7. Cả chương 1, một người'); w(''); w('Chiến lược ghi thứ người chơi quyết mua hết rồi mới lắp động cơ. "Van trước" là mua van trước nâng cấp.'); w(''); w('| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong |'); w('|---|---|---|---|---|---|---|---|---|---|---|---|');
  const O = 'UPG-OXY-1', C = 'UPG-BAG-1', T = 'UPG-THR-1', E = 'UPG-TET-2'; const het = Object.keys(UPG);
  for (const [h, ten, m, oo] of [['tb_can_than', 'Chỉ van', [], {}], ['tb_can_than', 'Tether 2, rồi van', [E], { vanTruoc: false }], ['tb_can_than', 'Oxy, rồi van', [O], { vanTruoc: false }], ['tb_can_than', 'Oxy, Cargo, rồi van', [O, C], { vanTruoc: false }], ['tb_can_than', 'Van, rồi Oxy, Cargo, Thruster', [O, C, T], {}], ['tb_can_than', 'Mua hết', het, { vanTruoc: false }], ['moi_can_than', 'Chỉ van', [], {}], ['moi_can_than', 'Oxy, rồi van', [O], { vanTruoc: false }], ['tb_tham', 'Oxy, rồi van', [O], { vanTruoc: false }], ['gioi_can_bang', 'Oxy, rồi van', [O], { vanTruoc: false }], ['gioi_can_bang', 'Chỉ van', [], {}]]) { const k = lap(R => chuong(R, HS[h], m, oo)), q = (z, x) => phan(k.map(z), x); w(`| ${h} | ${ten} | ${Math.round(q(x => x.ph, .1))} | ${Math.round(q(x => x.ph, .5))} | ${Math.round(q(x => x.ph, .9))} | ${q(x => x.ngay, .5)} | ${q(x => x.chuyenSo, .5)} | ${q(x => x.phienSo, .5)} | ${Math.round(tb(k.flatMap(x => x.phienTien)))} | ${pc(tb(k.map(x => x.phutBay / x.ph)))} | ${pc(tb(k.map(x => x.hong / x.chuyenSo)))} | ${pc(k.filter(x => x.xong).length / N)} |`); } w('');
  { const k = lap(R => chuong(R, HS.tb_can_than, [O], { vanTruoc: false })); w('Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): ' + ['neo', 'ingrid', 'xuong', 'linh', 'cang', 'huongDan', 'boss', 'van'].map(m => `${m} ${Math.round(phan(k.map(x => x.moc[m] ?? 999), .5))}`).join(', ') + `. Chuyến trước tutorial P50 ${phan(k.map(x => x.chuyenTruoc), .5)}. RP cuối chương P50 ${Math.round(phan(k.map(x => x.rp), .5))}.`); }
  w(''); w('Cả chương 1 theo hai lưới 6 x 4 và 12 x 8, chỉ mua van (phút P50, số chuyến P50): ' + [['tb_can_than', 'trung bình'], ['moi_can_than', 'người mới']].map(([h, ten]) => ten + ' ' + ['cu', 'moi'].map(l => { const k = lap(R => chuong(R, HS[h], [], { luoi: LUOI[l] })); return `${Math.round(phan(k.map(x => x.ph), .5))} (${phan(k.map(x => x.chuyenSo), .5)})`; }).join(' / ')).join(', ') + '.');
  const s = ra.join('\n') + '\n'; const file = co('--ra'); if (file) writeFileSync(file, s); console.log(s); process.exitCode = l.length ? 1 : 0;
}
