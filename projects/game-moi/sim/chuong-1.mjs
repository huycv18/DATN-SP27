#!/usr/bin/env node
// Sim cân bằng chương 1 (GD-087). Đọc số từ config/chuong-1/*.csv, không giữ số game trong file này.
// Chạy: node projects/game-moi/sim/chuong-1.mjs [--lan 200] [--seed 2212] [--ra <file.md>]
// Map dáng A (map.md 2.14), lưới ở sim/dang-a.json. Lượt chơi không xong vì thiếu vật liệu được đếm, quá 1% mới thoát lỗi.
// Giả định của mô hình (không phải luật game) nằm ở khối GD và ở PlayerBehavior.csv. Kết quả là phép tính, không thay playtest.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..', 'config', 'chuong-1'), RIENG = process.env.C1_CONFIG; // C1_CONFIG: thư mục chứa vài CSV đè lên bộ số chính, để đo thử mà không sửa config
if (RIENG && !existsSync(join(RIENG, 'TradeProduct.csv')) && !existsSync(join(RIENG, 'Ingredient.csv'))) throw Error('C1_CONFIG không có CSV nào: ' + RIENG);
const cho = t => RIENG && existsSync(join(RIENG, t + '.csv')) ? RIENG : GOC;
const doc = t => {
  const [h, ...r] = readFileSync(join(cho(t), t + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return r.map((x, i) => { if (x.length !== h.length) throw Error(`${t}.csv dòng ${i + 2}: ${x.length} cột, cần ${h.length}`); return Object.fromEntries(h.map((k, j) => [k, x[j] === '' ? null : isNaN(x[j]) ? x[j] : +x[j]])); });
};
export const B = Object.fromEntries(readdirSync(GOC).filter(f => f.endsWith('.csv')).map(f => [f.slice(0, -4), doc(f.slice(0, -4))]));
const by = (t, k) => Object.fromEntries(B[t].map(r => [r[k], r]));
const SO = new Map(); for (const y of B.ThamSoDon) { const k = y.Table + '|' + y.RowID + '|' + y.Field; if (!SO.has(k)) SO.set(k, y); }
const P = (t, r, f) => { const x = SO.get(t + '|' + r + '|' + f); if (!x) throw Error(`Thiếu ${t}.${r}.${f}`); return x.Value; };
const ITEM = by('ItemDefinition', 'ItemDefinitionID'), CS = by('CreatureStats', 'CreatureStatsID'), CP = by('CaptureProfile', 'CaptureProfileID');
const EQ = by('EquipmentLevelStats', 'EquipmentLevelStatsID'), MT = by('MiningToolStats', 'MiningToolStatsID'), NODE = by('ResourceNode', 'ResourceNodeID');
const UPG = by('UpgradeLevel', 'UpgradeLevelID'), PROD = by('TradeProduct', 'TradeProductID'), SHOP = by('ShopEntry', 'ItemID');
const REC = {}; for (const r of B.Ingredient) (REC[r.RecipeID] ??= {})[r.RequiredItemID] = r.RequiredQuantity;
const REFINE = { 'COM-101': 'RCP-101', 'COM-102': 'RCP-102', 'COM-103': 'RCP-103', 'COM-104': 'RCP-104', 'COM-105': 'RCP-105' };
const LOAI = {}; for (const p of B.TradeProduct) for (const k in REC[p.RecipeID]) if (k.startsWith('DL')) LOAI[k] = p.TradeProductID; // loài -> món làm từ loài đó

// Giả định mô hình
const GD = {
  giaBoMach: 25, homTruocBoss: 2, homSauBoss: 3,
  nhatGiay: 0.6, tiepCan: 1.5, thay: 20, chunk: [40, 24], moc: 12,
  ti: { OpenArea: 5, Corridor: 3, CreatureNest: 3, LargeWreck: 3, RewardArea: 2 },
  spR: { OpenArea: 8, Corridor: 3, CreatureNest: 4, LargeWreck: 10, RewardArea: 6 },
  spD: { OpenArea: 2, Corridor: 1, CreatureNest: 4, LargeWreck: 1, RewardArea: 2 },
  khoGiu: { 'DL-G01': 0.4, 'DL-G02': 1.3, 'DL-G04': 1.2, 'DL-G05': 1.6 }, hazDmg: 10, hazNhip: 5, hazGap: 0.3, luonCanh: 9, khung: 9, giuBeacon: 5, nhamLam: 60, nhamTui: 1 / 3, denCinder: 80, cinderGiay: 170, bossGiay: 60,
  themQuang: 0, // GD-183, bản 149: phần node Quặng thêm ở khu Gần và Giữa. Đặt bằng --them-quang 0.25. shortcut: chưa có trong config, đọc từ config khi 149 thêm trường
  truyen: { mo: 5, ingrid: 2.5, linh: 2.5, huongDan: 1.9, manhMoi: 1.5, ket: 4 }, suaPhut: 0.6, chuanBiChuyen: 0.9, chuanBiBan: 1.0, ngu: 0.4,
};

// Map dáng A. LUOI chỉ còn một bản, giữ tên khóa để chỗ gọi nói rõ đang dùng map nào.
const KHU = ['Near', 'Mid', 'Far'], theoKhu = f => Object.fromEntries(KHU.map(z => [z, f(z)]));
export const LUOI = {};
// Map dáng A (map.md 2.14): ô, lỗ mở giữa hai ô, ngách. kc(a, b) là quãng bay qua các lỗ mở, không bay xuyên khoảng đặc.
{
  const J = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'dang-a.json'), 'utf8')), o = Object.fromEntries(J.o.map(q => [q.o, q])), lo = J.mo.map(q => q[2]), canh = {};
  J.mo.forEach(([a, b], i) => { (canh[a] ??= []).push(i); (canh[b] ??= []).push(i); });
  const n = lo.length, D = lo.map((_, i) => lo.map((_, j) => i === j ? 0 : Infinity)), ke = lo.map(() => lo.map((_, j) => j));
  for (const ds of Object.values(canh)) for (const i of ds) for (const j of ds) if (i !== j) D[i][j] = Math.min(D[i][j], Math.hypot(lo[i][0] - lo[j][0], lo[i][1] - lo[j][1]));
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) if (D[i][k] < Infinity) for (let j = 0; j < n; j++) if (D[i][k] + D[k][j] < D[i][j]) { D[i][j] = D[i][k] + D[k][j]; ke[i][j] = ke[i][k]; }
  const khoa = Array.from({ length: J.cot }, (_, c) => Array.from({ length: J.hang }, (_, r) => c + ',' + r)); // ghép sẵn khóa ô, tìm đường được gọi hàng triệu lần
  const cua = q => khoa[Math.min(J.cot - 1, Math.max(0, Math.floor(q.x / 40)))][Math.min(J.hang - 1, Math.max(0, Math.floor((q.y - J.y0) / 24)))], xa = (q, i) => Math.hypot(q.x - lo[i][0], q.y - lo[i][1]);
  // Quãng từ một điểm tới các lỗ của ô nó đứng, tính một lần: điểm không đổi chỗ sau khi taoMap xong.
  const daDo = new WeakMap(), toiLo = (q, A) => { let r = daDo.get(q); if (!r) daDo.set(q, r = (canh[A] || []).map(i => xa(q, i))); return r; };
  const tim = (a, b) => { const A = cua(a), C = cua(b); if (A === C) return [Math.hypot(a.x - b.x, a.y - b.y)]; const dau = canh[A] || [], ds = canh[C] || [], xc = toiLo(a, A), xb = toiLo(b, C); let md = Infinity, mi, mj; for (let n2 = 0; n2 < dau.length; n2++) { const i = dau[n2], da = xc[n2], Di = D[i]; for (let k = 0; k < ds.length; k++) { const d = da + Di[ds[k]] + xb[k]; if (d < md) { md = d; mi = i; mj = ds[k]; } } } return [md, mi, mj]; };
  const kc = (a, b) => tim(a, b)[0], tuyen = (a, b) => { const [, i, j] = tim(a, b), ra = []; if (i != null) for (let k = i; ; k = ke[k][j]) { ra.push({ x: lo[k][0], y: lo[k][1] }); if (k === j) break; } return [...ra, { x: b.x, y: b.y }]; };
  LUOI.dangA = { ten: 'dáng A', nhan: 8,
    heMatDo: theoKhu(z => P('SpawnProfile', 'c1_day', 'DensityMultiplier' + z)), tiHaz: theoKhu(z => P('SpawnProfile', 'c1_day', 'HazardChunkRatio' + z)),
    ti: theoKhu(z => Object.fromEntries(Object.keys(GD.ti).map(k => [k, P('ChunkTypeWeight', z, k)]))), cot: J.cot, hang: J.hang, y0: J.y0, ember: [0, 6], cinder: [2, 7], o, ngach: J.ngach, kc, tuyen, soNgachMo: 7 };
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
// Trận Scrapmaw lấy từ scrapmaw.mjs (GD-148). File đó import từ file này nên khối chạy ở cuối nạp nó sau, gán vào SM.
let SM;
export const napBoss = async () => { SM = await import('./scrapmaw.mjs'); }; // gọi trước khi dùng chuong() từ file khác

// ---- Plasma Rifle (GD-116) ----
// Khung hình: ky-thuat.md luật 35. Từ người chơi tới mép màn đo trên mặt phẳng chơi. goc 0 là sang phải màn, 90 là lên trên.
const KHUNG = { size: 5.7, tiLe: 16 / 9, nghieng: 45, truot: 4, ngam: 0.4 }; // ngam: giây kịp ngắm khi lõi lộ, cùng số với boss()
export const mepMan = goc => { const a = goc * Math.PI / 180, lon = v => Math.max(1e-9, Math.abs(v)); return Math.min(KHUNG.size * KHUNG.tiLe / lon(Math.cos(a)), KHUNG.size / Math.sin(KHUNG.nghieng * Math.PI / 180) / lon(Math.sin(a))); };
export function sungTia(v) {
  const than = Math.max(...Object.values(CS).map(c => c.HitboxRadius)), truot = g => Math.max(0, v.EffectiveRange + than - mepMan(g)); // cả thân con vật phải nằm trong khung
  const nua = giay => Math.ceil((giay - KHUNG.ngam) / v.FireInterval - 1e-9), loi = P('BossDefinition', 'BS-1', 'MaxHP'), mo = P('BossPart', 'BS-1-LOI-NAC', 'VulnerableDuration'), soNac = P('BossPart', 'BS-1-LOI-NAC', 'CrackStages');
  // Luật 68a: mỗi lần lộ lõi rạn tối đa một nấc, sát thương thừa bị bỏ, nên số cửa sổ tính theo từng nấc.
  return { than, truot, phat: hp => Math.ceil(hp / v.DamagePerHit), giay: hp => (Math.ceil(hp / v.DamagePerHit) - 1) * v.FireInterval, tong: v.DamagePerHit * v.AmmoCapacity, truotMot: 1 / v.AmmoCapacity, mo, cua: nua(mo) * v.DamagePerHit, soCua: soNac * Math.ceil(loi / soNac / (nua(mo) * v.DamagePerHit)) };
}

// ---- Chuyến ----
// Sim chỉ chạy chuyến ban ngày. AllowedPhaseIDs trống là mọi pha.
const banNgay = e => !e.AllowedPhaseIDs || /Morning|Afternoon/.test(e.AllowedPhaseIDs);
const napCuaNho = new Map(), napCua = loai => { let ds = napCuaNho.get(loai); if (!ds) napCuaNho.set(loai, ds = B.SpawnEntry.filter(e => e.ChunkType === loai && banNgay(e))); return ds; };
const THUA = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'ban-giao', 'greybox-web', 'greybox-map.json'), 'utf8')).SpawnRules.find(r => r.SpawnRulesID === 'c1_day'); // GD-177
export function taoMap(R, nguoi = 1, luoi = LUOI.dangA) {
  const [w, h] = GD.chunk, ds = [], haz = [], hazO = [], cum = [], dat = {}, kho = Object.fromEntries(Object.entries(GD.ti).map(([k, n]) => [k, n * luoi.nhan]));
  const heR = nguoi > 1 ? P('SpawnScalingProfile', 'c1_2p', 'ResourceMultiplier') : 1, heD = nguoi > 1 ? P('SpawnScalingProfile', 'c1_2p', 'CreatureMultiplier') : 1;
  const fR = P('SpawnProfile', 'c1_day', 'ResourceMarkerFillRatio') * heR, fD = P('SpawnProfile', 'c1_day', 'CreatureMarkerFillRatio') * heD;
  const o = (c, r) => { const [x, y] = chon(R, luoi.o[[c, r]].mau, () => 1); return { x, y }; };
  const coDinh = (loai, viTri) => { for (const e of napCua(loai)) for (let i = 0; i < e.MinCount; i++) ds.push({ ...viTri(), [e.ContentType === 'ResourceNode' ? 'id' : 'loai']: e.ContentID }); };
  dat[luoi.ember] = 'neo'; dat[luoi.cinder] = 'neo'; coDinh('EmberMooring', () => o(...luoi.ember));
  for (const [id, , , , nh] of CUM) {
    const oo = Object.values(luoi.o).filter(q => q.cum === id).map(q => q.o), c = Math.min(...oo.map(q => q[0])), r = Math.min(...oo.map(q => q[1])), c1 = Math.max(...oo.map(q => q[0])) + 1, r1 = Math.max(...oo.map(q => q[1])) + 1;
    oo.forEach(q => { dat[q] = id; }); cum.push({ id, x0: c * w, x1: c1 * w, y0: luoi.y0 + r * h, y1: luoi.y0 + r1 * h }); coDinh(id, () => o(...oo[Math.floor(R() * oo.length)])); oo.slice(0, nh).forEach(q => { haz.push(q[0] * 100 + q[1]); hazO.push(o(...q)); });
  }
  for (let c = 0; c < luoi.cot; c++) for (let r = 0; r < luoi.hang; r++) {
    const oA = luoi.o[[c, r]]; if (dat[[c, r]] || !oA || oA.ngach) continue; const tay = oA.loai === 'tay'; const z = oA.khu, cao = k => k === 'CreatureNest' || k === 'RewardArea';
    // Tỷ lệ loại chunk theo khu. Hai chunk rủi ro cao không kề nhau: bốc lại tối đa 6 lần, bản thật chỉ cấm khi có cổng nối.
    let type = 'OpenArea'; if (!tay) for (let k = 0; k < 6; k++) { type = chon(R, Object.keys(GD.ti).filter(t => kho[t] > 0 && !(z === 'Near' && t === 'RewardArea')), t => luoi.ti[z][t]); if (!(cao(type) && (cao(dat[[c - 1, r]]) || cao(dat[[c, r - 1]])))) break; }
    // Ô mép dựng tay của dáng A: khoảng mở, có marker, không có hazard.
    if (!tay) kho[type]--; dat[[c, r]] = type; const he = luoi.heMatDo[z] * oA.phu; // ô bị viền cắt thì mất phần marker nằm ngoài viền
    if (!tay && R() < luoi.tiHaz[z]) { haz.push(c * 100 + r); hazO.push(o(c, r)); }
    const nap = napCua(type), nd = napCua(z);
    for (let k = 0; k < GD.spR[type]; k++) if (R() < fR * he) ds.push({ ...o(c, r), id: chon(R, nap, e => e.Weight).ContentID });
    for (let k = 0; k < GD.spD[type]; k++) if (R() < fD * he) ds.push({ ...o(c, r), loai: chon(R, nd, e => e.Weight).ContentID });
  }
  // Ngách: Bụng Tàu luôn mở, thêm 1 ở Gần, 2 ở Giữa, 3 ở Xa. Thưởng dời từ node cùng khu, không thêm. Cache ở 3, 6, 10 và Ngón Bắc, ngách đóng thì sang ô ghép cùng khu.
  const mo = luoi.ngach.filter(n => n.so === 4), lay = { Near: 1, Mid: 2, Far: 3 }, thuong = { 1: 1, 2: 3, 4: 2, 5: 2, 7: 3, 8: 0, 9: 2 };
  for (const z of KHU) { const con = luoi.ngach.filter(n => n.khu === z && n.so !== 4); for (let i = 0; i < lay[z]; i++) mo.push(con.splice(Math.floor(R() * con.length), 1)[0]); }
  const cho = n => ({ x: n.cho[0] + (R() - 0.5) * 8, y: n.cho[1] + (R() - 0.5) * 6 }), oGhep = (z, f = () => true) => o(...chon(R, Object.values(luoi.o).filter(q => q.loai === 'ghep' && q.khu === z && f(q)), () => 1).o);
  for (const n of mo) for (let i = 0; i < (thuong[n.so] || 0); i++) { const ds1 = ds.filter(q => q.id && !q.ngach && ['ghep', 'tay'].includes(luoi.o[[Math.floor(q.x / w), Math.floor((q.y - luoi.y0) / h)]]?.loai) && luoi.o[[Math.floor(q.x / w), Math.floor((q.y - luoi.y0) / h)]].khu === n.khu); if (ds1.length) Object.assign(chon(R, ds1, () => 1), cho(n), { ngach: n.so }); }
  const ca = [[3, 'Mid'], [6, 'Mid'], [10, 'Far'], [0, 'Far']].map(([so, z]) => { const n = mo.find(k => k.so === so); return n ? cho(n) : oGhep(z); });
  if (GD.themQuang) for (const q of ds.filter(d => d.id === 'SLV-102' && !d.ngach)) { const c = Math.floor(q.x / w), r = Math.floor((q.y - luoi.y0) / h), khu = luoi.o[[c, r]]?.khu; if ((khu === 'Near' || khu === 'Mid') && R() < GD.themQuang) ds.push({ ...o(c, r), id: 'SLV-102' }); }
  // Gần trạm thì thưa (map.md 2.4 ý 13), cùng luật với greybox-web/src/map/ghep-dang.mjs. Đặt đủ rồi mới bớt nên quặng và hai khu kia không đổi.
  let quanhEmber = 0; const cach = q => Math.hypot(q.x, q.y - 36), bot = new Set();
  for (const q of ds.filter(d => d.loai).sort((a, b) => cach(a) - cach(b))) { const d = cach(q);
    if (d < THUA.CreatureEmberRadius) { if (q.loai === 'DL-G01' && quanhEmber < THUA.CreatureEmberGroupMax) { quanhEmber++; q.n = Math.min(THUA.CreatureEmberGroupSize, nguyen(R, CS[q.loai].MinGroupSize, CS[q.loai].MaxGroupSize)); } else bot.add(q); }
    else if (luoi.o[[Math.floor(q.x / w), Math.floor((q.y - luoi.y0) / h)]]?.khu === 'Near' && R() >= (d - THUA.CreatureEmberRadius) / (THUA.CreatureFullDistance - THUA.CreatureEmberRadius)) bot.add(q); }
  for (let i = ds.length - 1; i >= 0; i--) if (bot.has(ds[i])) ds.splice(i, 1);
  return { ds, haz, hazO, cum, luoi, mo: mo.map(n => n.so), cache: ca, beacon: [oGhep('Mid', q => q.o[0] >= 5), oGhep('Far', q => q.o[0] <= 9), oGhep('Far', q => q.o[0] >= 10)] };
}
const giaBac = (pr, b) => pr.PriceBase ?? [pr.PriceDead, pr.PriceStar1, pr.PriceStar2, pr.PriceStar3][b];
// Một món tách thành con vật (nếu có) và đồ thô (đã quy tinh chế về thô).
export const phanMon = pr => { const r = REC[pr.RecipeID], sinh = Object.keys(r).find(k => k.startsWith('DL')), thoC = {}; for (const [k, v] of Object.entries(r)) if (k !== sinh) tho(k, v, thoC); return { sinh, thoC }; };
// Giá trị một đơn vị đồ thô trong mắt người chơi: chia giá món không có Driftlife theo giá Shop của từng thứ.
const giaDon = {}; for (const pr of B.TradeProduct) { const { sinh, thoC } = phanMon(pr); if (sinh) continue; const nang = k => SHOP[k]?.PriceAmount ?? 1, tong = Object.entries(thoC).reduce((a, [k, n]) => a + nang(k) * n, 0); for (const k in thoC) giaDon[k] = Math.max(giaDon[k] || 0, pr.PriceBase * nang(k) / tong); }
for (const i of B.ItemDefinition) if (i.Category === 'RawMaterial') giaDon[i.ItemDefinitionID] ??= 0; // không món nào dùng
giaDon['RES-104'] = GD.giaBoMach; // không vào sản phẩm nào, chỉ để hồ sơ người chơi biết nó đáng nhặt

// Hệ số hao Oxy theo quãng cách thẳng tới cửa khí (nguoi-choi.md 2.2, GD-179): [quãng, hệ số], nối thẳng giữa hai mốc, ngoài hai đầu giữ nguyên.
const HAO_XA = B.OxygenDistance.map(r => [r.Distance, r.ConsumptionMultiplier]);
export const heSoXa = (c, d) => { if (!c) return 1; const i = c.findIndex(([u]) => u >= d); if (i < 0) return c.at(-1)[1]; if (!i) return c[0][1]; const [a, b] = [c[i - 1], c[i]]; return a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]); };
export function chuyen(R, p, tb0 = {}) {
  const g = { oxy: 0, bag: 0, thr: 0, suit: 0, tet: 1, drill: 1, thermal: 0, salvage: 0, can: {}, nguoi: 1, vaoCinder: 0, nhamXa: false, thuaSong: {}, luoi: LUOI.dangA, ...tb0 };
  const cap = P('OxygenProfile', 'oxy_lv' + g.oxy, 'OxygenCapacity'), tai = P('CargoStats', 'cargo_lv' + g.bag, 'CapacityKg'), v = P('PlayerMovement', 'thruster_lv' + g.thr, 'MaxMoveSpeed') * p.NavigationEfficiency;
  const hao = P('OxygenProfile', 'oxy_lv0', 'BaseConsumption');
  const haoXa = g.haoXa ?? HAO_XA, conXa = g.suit ? 1 - (g.giamXa ?? P('SuitStats', 'suit_lv1', 'DistanceOxyReduction')) : 1, heXa = q => 1 + (heSoXa(haoXa, Math.hypot(q.x, q.y - 36)) - 1) * conXa, doan = q => g.khongHieuHao ? 1 : heXa(q); // khongHieuHao: người chơi tính đường về như thể hao đều
  const heDon = g.suit ? P('SuitStats', 'suit_lv1', 'CombatOxyDamageMultiplier') : 1;
  // g.map là map còn lại sau các chuyến trước cùng ngày (GD-176): đồ đã lấy và con đã bắt thì hết, biet và xem là thứ người chơi còn nhớ.
  const m = g.map || taoMap(R, g.nguoi, g.luoi), { cot, hang, y0 } = m.luoi, L = m.luoi, kc = L.kc, khuO = (c, r) => KHU.indexOf(L.o[[c, r]]?.khu); let chunkCu = '', x = 0, y = 36, t = 0, oxy = cap + (g.binh || 0) * P('OxygenConsumable', 'CON-101', 'RestoreAmount'), nang = 0, xaNhat = 0; const cache = [...m.cache]; const tui = {}, mau = []; const canCon = { ...g.can }; const daBat = {};
  const ngheo = 1 + (R() - 0.5) * 2 * p.ReturnEstimateNoise;
  const mat = a => { oxy -= a * heDon; }; const troi = s => { t += s; oxy -= s * hao * heXa({ x, y }); if (m.haz.includes(chunkCu)) for (let k = s / GD.hazNhip; k > 0; k--) if (R() < GD.hazGap * Math.min(1, k)) mat(R() > p.DodgeSuccessRate ? GD.hazDmg : 4); };
  const tool = id => { const n = NODE[id]; if (n.Kind !== 'Node') return n.Kind === 'Loose' ? GD.nhatGiay : n.OpenHoldDuration; const c = { Mineral: ['drill', g.drill], Ice: ['thermal', g.thermal], FixedWreck: ['salvage', g.salvage] }[n.RequiredToolTags]; if (!c[1]) return null; const s = MT[c[0] + '_lv' + c[1]]; return Math.ceil(n.MaxDurability / s.MiningDamage) * s.MiningHitInterval; };
  const kyVong = {}; for (const id of ['SLV-101', 'SLV-102', 'SLV-103', 'SLV-104', 'SLV-105']) { const grp = B.LootGroup.find(l => l.LootTableID === NODE[id].LootTableID), es = B.LootEntry.filter(e => e.LootGroupID === grp.LootGroupID), s = es.reduce((a, e) => a + e.Weight, 0); kyVong[id] = es.map(e => [e.ItemID, e.Weight / s * grp.MinRollCount * (e.MinQuantity + e.MaxQuantity) / 2]); }
  const nhan = (it, n) => { const w = ITEM[it].UnitWeightKg; let k = 0; while (k < n && nang + w <= tai + 1e-9) { nang += w; k++; } if (k) { tui[it] = (tui[it] || 0) + k; if (canCon[it]) canCon[it] = Math.max(0, canCon[it] - k); } return k; };
  const kemMon = l => Object.entries(phanMon(PROD[LOAI[l]]).thoC).reduce((a, [k, n]) => a + giaDon[k] * n, 0); // phần giá thuộc về đồ đi kèm con vật
  const giaTri = it => giaDon[it] * (canCon[it] > 0 ? 3 : 1);
  const giaSong = l => { const e = (giaBac(PROD[LOAI[l]], 3) - kemMon(l)) * 0.85, co = (g.thuaSong[l] || 0) + (daBat[l] || 0); return co >= 6 ? e * 0.25 : e; };
  let con = m.ds.slice(); const daXem = new Set([m.luoi.ember.join(','), ...(m.xem || [])]), sotLai = []; let doi = 0;
  // Recall Beacon: thấy trong 30 u thì nhớ, về bằng lối gần hơn. Người chơi không tính tới Beacon chưa thấy (map.md 2.5).
  const biet = [...(m.biet || [])], quang = []; let trong = 0, loiVe = 'Corridor', dangVe = false, dangNham = !!g.nhamXa; const cho = m.beacon.filter(b => !biet.includes(b)), khung = g.khung || GD.khung;
  // Thứ đáng dừng trong khung hình: node có dụng cụ để lấy, Driftlife, hazard, cụm mốc, Cinder, Beacon.
  const thayGi = () => { const gan = q => Math.hypot(q.x - x, q.y - y) < khung, o = (a, b, c, d) => Math.hypot(Math.max(a - x, 0, x - b), Math.max(c - y, 0, y - d)) < khung, [cc, ch] = m.luoi.cinder; return con.some(q => gan(q) && (!q.id || tool(q.id) != null)) || m.hazO.some(gan) || m.beacon.some(gan) || m.cum.some(q => o(q.x0, q.x1, q.y0, q.y1)) || o(cc * 40, cc * 40 + 40, y0 + ch * 24, y0 + ch * 24 + 24); };
  const chot = () => { if (trong > 0) quang.push({ s: trong, ve: dangVe }); trong = 0; };
  const di = (nx, ny) => { for (const q of L.tuyen({ x, y }, { x: nx, y: ny })) diThang(q.x, q.y); };
  const diThang = (nx, ny) => { const d = Math.hypot(nx - x, ny - y), n = Math.max(1, Math.ceil(d / (g.doQuang ? 1.5 : 12))), dx = (nx - x) / n, dy = (ny - y) / n; for (let i = 0; i < n; i++) {
    troi(d / n / v); x += dx; y += dy; const cx = Math.floor(Math.min(cot * 40 - 1, Math.max(0, x)) / 40), cy = Math.floor(Math.min(hang * 24 - 1, Math.max(0, y - y0)) / 24), c = cx * 100 + cy; xaNhat = Math.max(xaNhat, khuO(cx, cy));
    if (c !== chunkCu && m.haz.includes(c)) { if (R() > p.DodgeSuccessRate) mat(GD.hazDmg); else mat(1.5); } chunkCu = c;
    for (let k = cho.length - 1; k >= 0; k--) if (Math.hypot(cho[k].x - x, cho[k].y - y) < 30) { biet.push(...cho.splice(k, 1)); nho.clear(); }
    if (g.doQuang) { if (thayGi()) chot(); else trong += d / n / v; }
  } };
  // Oxy để bay từ a tới b: cộng từng đoạn 12 u nhân hệ số chỗ đó.
  const giayVe = (a, b) => { if (!haoXa || g.khongHieuHao) return kc(b, a) / v; let t = 0, c = a; for (const q of L.tuyen(a, b)) { const d = Math.hypot(q.x - c.x, q.y - c.y), n = Math.max(1, Math.ceil(d / 12)); for (let i = 0; i < n; i++) t += d / n / v * heXa({ x: c.x + (q.x - c.x) * (i + 0.5) / n, y: c.y + (q.y - c.y) * (i + 0.5) / n }); c = q; } return t; };
  const nho = new Map(), veNha = s => { let r = nho.get(s); if (!r) nho.set(s, r = tinhVe(s)); return r; }, tinhVe = s => biet.reduce((a, k) => { const q = giayVe(s, k) + GD.giuBeacon * doan(k); return q < a[0] ? [q, k] : a; }, [giayVe(s, { x: 1, y: Math.min(70, Math.max(2, s.y)) }), null]);
  while (oxy > 0) {
    const ve = s => veNha(s)[0] * ngheo + p.ReturnOxygenMargin;
    const ic = oxy < cap - P('OxygenCache', 'cache_c1', 'RestoreAmount') * 0.8 ? cache.findIndex(k => Math.hypot(k.x - x, k.y - y) < 35) : -1;
    if (ic >= 0) { const [k] = cache.splice(ic, 1); di(k.x, k.y); troi(P('OxygenCache', 'cache_c1', 'UseDuration')); if (oxy > 0) oxy = Math.min(cap, oxy + P('OxygenCache', 'cache_c1', 'RestoreAmount')); continue; }
    let best = null, bv = 0;
    // Người nhắm xa: đi thẳng sang cột kế, chỉ nhặt thứ trong khung hình tới 1/3 túi. Dừng nhắm khi tới nơi mà còn dưới 60 Oxy để làm việc (giả định, chờ playtest).
    if (dangNham) {
      const e = L.tuyen({ x, y }, m.dich ??= { x: 340, y: 20 }).find(q => Math.hypot(q.x - x, q.y - y) > 4);
      if (!e || khuO(Math.floor(x / 40), Math.floor((y - y0) / 24)) === 2 || oxy - (kc({ x, y }, e) / v * 1.1 + GD.nhamLam) * doan(e) < ve(e)) dangNham = false;
      else if (nang > tai * GD.nhamTui || !con.some(s => Math.hypot(s.x - x, s.y - y) < khung && (s.id ? tool(s.id) != null : CS[s.loai].MaxWeight + nang <= tai && EQ['tether_lv' + g.tet].CaptureTier >= CP[s.loai].MinCaptureTier))) { di(e.x, e.y); continue; }
    }
    const tam = dangNham ? khung : GD.thay;
    for (const s of con) {
      let d = Math.hypot(s.x - x, s.y - y); if (d > tam) continue; d = kc(s, { x, y }); let val, tt;
      if (s.id) { const tl = tool(s.id); if (tl == null) continue; tt = d / v + tl + GD.tiepCan * 0.7 + GD.nhatGiay + p.TaskSwitchDelay; val = kyVong[s.id].reduce((a, [it, n]) => a + (nang + ITEM[it].UnitWeightKg <= tai ? giaTri(it) * n : 0), 0); }
      else { if (CS[s.loai].MaxWeight + nang > tai || EQ['tether_lv' + g.tet].CaptureTier < CP[s.loai].MinCaptureTier) continue; tt = d / v + 6 + p.TaskSwitchDelay; val = giaSong(s.loai) * (s.loai === 'DL-G04' ? 1.2 : 1); }
      if (oxy - tt * 1.15 * doan(s) < ve(s)) continue;
      const u = val / tt * (0.7 + 0.6 * R()); if (u > bv) { bv = u; best = s; }
    }
    if (nang > tai - 0.4) {
      // Hồ sơ tham: bỏ lại đồ thô rẻ nhất theo kg để tìm thứ đáng hơn
      const re = p.StrategyProfile === 'Greedy' && doi < 8 ? Object.keys(tui).filter(k => tui[k] > (g.can[k] || 0)).sort((a, b) => giaDon[a] / ITEM[a].UnitWeightKg - giaDon[b] / ITEM[b].UnitWeightKg)[0] : null;
      if (!re) break; doi++; let bo = 0; while (tui[re] > (g.can[re] || 0) && bo < 3) { tui[re]--; nang -= ITEM[re].UnitWeightKg; bo += ITEM[re].UnitWeightKg; } continue;
    }
    if (!best) { // không thấy gì đáng lấy thì bay sang chunk chưa xem gần nhất
      let q = null, qd = 1e9; for (let c = 0; c < cot; c++) for (let r = 0; r < hang; r++) { const oA = L.o[[c, r]]; if (daXem.has(c + ',' + r) || !oA) continue; const e = { x: oA.tam[0], y: oA.tam[1], k: c + ',' + r }, d = kc(e, { x, y }) * (0.8 + 0.4 * R()); if (d < qd && oxy - (d / v * 1.1 + 8) * doan(e) > ve(e)) { qd = d; q = e; } }
      if (!q) break; daXem.add(q.k); di(q.x, q.y); continue;
    }
    con = con.filter(s => s !== best); di(best.x, best.y); troi(p.TaskSwitchDelay);
    if (best.id) { troi(GD.tiepCan * 0.7); const luon = con.find(s => s.loai === 'DL-G05' && Math.hypot(s.x - x, s.y - y) < GD.luonCanh); if (luon) for (let i = 0; i < 2; i++) mat(R() > p.DodgeSuccessRate ? 8 : 4); troi(tool(best.id)); for (const [it, n] of Object.entries(roi(R, NODE[best.id].LootTableID))) if (nhan(it, n)) troi(GD.nhatGiay); }
    else {
      const l = best.loai, c = CS[l]; let n = best.n ?? nguyen(R, c.MinGroupSize, c.MaxGroupSize), lan = 0;
      troi(GD.tiepCan);
      while (n > 0 && nang + c.MaxWeight <= tai && oxy > ve(best)) {
        const k = bat(R, l, g.tet, p); troi(k.t); n--; lan++;
        if (l === 'DL-G04') for (let i = 0; i < (n + 1) * k.t / 5.7; i++) mat(R() > p.DodgeSuccessRate ? 4 : 0.8);
        if (l === 'DL-G05') for (let i = 0; i < k.t / 4; i++) mat(R() > p.DodgeSuccessRate ? (R() < 0.3 ? 15 : 8) : 4);
        const w = c.MinWeight + R() * (c.MaxWeight - c.MinWeight); nang += w; troi(GD.nhatGiay); mau.push({ loai: l, bac: k.bac, kg: w }); daBat[l] = (daBat[l] || 0) + 1;
        if (c.GroupFleeEnabled === 'true' && R() > 0.45) break;
        if (l === 'DL-G04' && lan >= 3) break;
      }
      if (n > 0) sotLai.push({ ...best, n });
    }
  }
  chot(); dangVe = true; if (oxy > 0) { const [, k] = veNha({ x, y }); if (k) { loiVe = 'Beacon'; di(k.x, k.y); troi(GD.giuBeacon); } else di(1, Math.min(70, Math.max(2, y))); } // Corridor về được ở mọi chỗ dọc rìa gần (D-EXP-45)
  chot();
  const hong = oxy <= 0;
  // Thua thì map về như lúc xuất phát. Ô đã xem mà còn thứ lấy được thì vẫn đáng quay lại, nên không tính là đã xem.
  const conLai = hong ? m.ds : [...con, ...sotLai], coDo = new Set(conLai.filter(q => !q.id || tool(q.id) != null).map(q => Math.floor(q.x / 40) + ',' + Math.floor((q.y - y0) / 24)));
  const mapSau = { ...m, ds: conLai, cache: hong ? m.cache : cache, biet, xem: [...daXem].filter(k => !coDo.has(k)) };
  if (hong) { const a = mau.sort((q, w) => w.bac - q.bac)[0]; return { t, hong, kg: nang, tui: {}, mau: a ? [a] : [], oxy: 0, xa: KHU[xaNhat], quang, loiVe, mapSau, tien: a ? giaBac(PROD[LOAI[a.loai]], a.bac) - kemMon(a.loai) : 0 }; }
  const tien = Object.entries(tui).reduce((a, [k, n]) => a + (k === 'RES-104' ? 0 : giaDon[k]) * n, 0) + mau.reduce((a, k) => a + giaBac(PROD[LOAI[k.loai]], k.bac) - kemMon(k.loai), 0);
  return { t, hong, kg: nang, tui, mau, oxy, day: nang > tai - 1, xa: KHU[xaNhat], tien, quang, loiVe, mapSau };
}

// ---- Giờ giao thương ----
export function phien(R, p, menu, { nguoi = 1, giaiDoan = 2 } = {}) {
  // menu: { CGO: [n bậc 0..3] } hoặc { CGO: [n] }
  const S = (t, f) => P(t, 'c1', f), dt = 0.25, con = Object.fromEntries(Object.entries(menu).map(([k, a]) => [k, [...a]]));
  const nap = Object.values(menu).flat().reduce((a, b) => a + b, 0);
  const ds = P('DemandProfile', 'c1_rank1', 'DemandVariation'), so = Math.round(P('DemandProfile', 'c1_rank1', 'BasePotentialCustomers') * (nguoi > 1 ? P('TradeCoopProfile', '2p', 'CustomerDemandMultiplier') : 1) * (1 - ds + 2 * ds * R()));
  const den = Array.from({ length: so }, () => R() * S('TradeSession', 'ArrivalWindowEnd')).sort((a, b) => a - b);
  const dock = Array.from({ length: S('PortLayout', 'DockCount') }, () => ({ tt: 'trong' })), cho = [], hang = [], ra = []; const v = S('StationMovement', 'PortMoveSpeed'), vBung = v * S('StationMovement', 'CarrySpeedRatio');
  let job = null, nhiet = 0, rac = 0, chay = 0, nong = false;
  const K = { tau: so, nhan: 0, giao: 0, hong: 0, boDi: 0, hangTien: 0, tip: 0, dv: 0, dvXong: 0, dvMoi: 0, dvHong: 0, rp: 0, nap, xai: 0, thua: 0, nhanh: 0, ranh: 0 };
  const ng = Array.from({ length: nguoi }, () => ({ x: 0, ban: 0, lam: null }));
  const X = { ra: 0, rac: 4, mat: 4, dock: i => [9, 8, 9][i] };
  const roiDock = d => { d.tt = 'roi'; d.h = S('Ship', 'UndockingDuration'); };
  for (let t = 0; t < S('TradeSession', 'SessionDuration'); t += dt) {
    while (den.length && den[0] <= t) { den.shift(); if (cho.length < P('DemandProfile', 'c1_rank1', 'OuterQueueCapacity')) cho.push(t); else K.boDi++; }
    while (cho.length && t - cho[0] > P('DemandProfile', 'c1_rank1', 'OutsideQueueTimeout')) { cho.shift(); K.boDi++; }
    for (const d of dock) {
      // Rút món và giữ suất ngay lúc gọi tàu vào (GD-183). Hết suất thì tàu ngoài không vào. Đơn và kiên nhẫn bắt đầu khi tàu cập xong.
      if (d.tt === 'trong' && cho.length && t < S('TradeSession', 'LateOrderAcceptanceCutoff')) {
        const co = Object.entries(con).filter(([, a]) => a.some(n => n > 0)); if (!co.length) continue;
        const [id, a] = co[Math.floor(R() * co.length)], b = chon(R, a.map((n, i) => i).filter(i => a[i] > 0), () => 1); a[b]--;
        cho.shift(); d.tt = 'cap'; d.h = S('Ship', 'DockingDuration'); d.don = { id, b, dock: d, gia: giaBac(PROD[id], PROD[id].PriceBase != null ? undefined : b) };
      }
      else if (d.tt === 'cap' && (d.h -= dt) <= 0) {
        hang.push(d.don); d.tt = 'cho'; d.max = d.kn = S('PatienceProfile', 'BaseOrderPatience') * (1 - S('PatienceProfile', 'OrderPatienceVariation') + 2 * S('PatienceProfile', 'OrderPatienceVariation') * R()); K.nhan++;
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
        const o = ra.splice(dRa, 1)[0], i = dock.indexOf(o.dock), s = Math.abs(g.x - X.ra) / v + X.dock(i) / vBung + 0.6;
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

// ---- Chuyến đầu theo đường dẫn (GD-166) ----
// Đồ rơi cố định ở FirstTripNode.csv. Thời gian theo mô hình của tools/kiem-chuyen-dau.mjs: phần tốc độ đi đúng hướng, giây tìm mỗi chỗ, giây đọc mỗi chỉ dẫn, xác suất sót.
const CHUYEN_DAU = { Beginner: [0.45, 6, 12, 0.25], Average: [0.7, 3, 6, 0.1], Expert: [0.8, 2, 4, 0.05] };
const NUT_DAU = [...B.FirstTripNode].sort((a, b) => a.Order - b.Order).map(r => ({ x: r.PosX, z: r.PosZ, giay: { Loose: 1, Container: 3 }[NODE[r.ResourceNodeID].Kind] ?? NODE[r.ResourceNodeID].MaxDurability / MT.drill_lv1.MiningDamage * MT.drill_lv1.MiningHitInterval, do: Object.fromEntries(r.LootFixed.split(';').map(v => v.split(':')).map(([k, n]) => [k, +n])) }));
export function chuyenDau(R, p, can) {
  const [hs, tim, doc_, sot] = CHUYEN_DAU[p.SkillProfile], v = 0.8 * P('PlayerMovement', 'thruster_lv0', 'MaxMoveSpeed') * hs, tui = {}, xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  let vi = { x: 1, z: 36 }, t = 8 * doc_ * (0.7 + 0.6 * R());
  const lay = c => { t += xa(vi, c) / v + tim * (0.5 + R()) + c.giay; vi = c; for (const [k, n] of Object.entries(c.do)) tui[k] = (tui[k] || 0) + n; }, du = () => Object.entries(can).every(([k, n]) => (tui[k] || 0) >= n);
  const con = NUT_DAU.filter(c => R() < sot || (lay(c), false)), mot = du();
  while (!du() && con.length) { con.sort((a, b) => xa(a, vi) - xa(b, vi)); lay(con.shift()); }
  return { t: t + xa(vi, { x: -3, z: vi.z }) / v + 5, tui, mot };
}

// ---- Cả chương, một người ----
function motChuong(R, p, mua, o = {}) {
  o = { heTip: 1.17, ...o }; // sim/cang-tam.mjs: 5 suất ra 205 tới 209 Tally
  const kho = {}, mau = {}; for (const l in LOAI) mau[l] = [0, 0, 0, 0];
  const g = { oxy: 0, bag: 0, thr: 0, suit: 0, tet: 1, drill: 1, thermal: 0, salvage: 0 };
  const thuaBoss = [], menuDem = {}, thieuSau = {}; let toiTrong = 0, ph = GD.truyen.mo * p.StoryPace, tien = 0, pha = 0, ngay = 1, chuyenSo = 0, hong = 0, phienSo = 0, van = false, bossXong = false, phutBay = 0, phutTram = ph, banTong = 0, rp = 0; const moc = {}, phienTien = [];
  const them = m => { ph += m; phutTram += m; };
  const thieu = c => { const r = {}; for (const [k, n] of Object.entries(c)) if ((kho[k] || 0) < n) r[k] = n - (kho[k] || 0); return r; };
  const gop = (...a) => a.reduce((s, c) => { for (const [k, n] of Object.entries(c)) s[k] = (s[k] || 0) + n; return s; }, {});
  const tru = c => { for (const [k, n] of Object.entries(c)) kho[k] -= n; };
  const du = c => !Object.keys(thieu(c)).length;
  let coCang = false, coTam = false, giu = {}, binh = 0, tamSo = 0, tamTien = 0, tamPhut = 0;
  // Tối bán tạm (tram-va-cang.md B12b): chừa vật liệu của việc đang làm, còn lại bán Hàng phế liệu, rồi mua bình Oxy của Tikko.
  const toiTam = () => {
    const [[k, moi]] = Object.entries(REC[PROD['CGO-101'].RecipeID]), tran = o.suat ?? P('TempPort', 'c1', 'MaxOrders'), n = Math.min(tran, Math.floor(Math.max(0, (kho[k] || 0) - (o.banHet ? 0 : giu[k] || 0)) / moi)); if (n < 1) return;
    const thu = n * PROD['CGO-101'].PriceBase * o.heTip, phut = (n * 17 / 60 + 1.1) * p.TaskSwitchDelay; kho[k] -= n * moi; tien += Math.round(thu); tamTien += thu; tamSo++; tamPhut += phut; them(phut); muaBinh();
  };
  const muaBinh = () => { const gia = SHOP['CON-101'].PriceAmount; for (let i = 0; i < P('TempPort', 'c1', 'OxygenStock') && tien >= gia && binh < P('OxygenConsumable', 'CON-101', 'MaxCarryPerTrip'); i++) { tien -= gia; binh++; } };
  let mapNgay = null, ngayMap = 0, cinderNgay = 0, cinderHom = 0, ngayCan = 0; const buoi = [[], []]; // GD-176: một map cho cả ngày
  // Cạn: đồ còn ở khu Gần và Giữa, bằng dụng cụ đang có, tính theo kỳ vọng rơi, không đủ phần còn thiếu.
  const can1 = c => { const co = {}; for (const q of mapNgay.ds) { if (!q.id || LUOI.dangA.o[[Math.floor(q.x / 40), Math.floor((q.y - LUOI.dangA.y0) / 24)]]?.khu === 'Far') continue; if ((q.id === 'SLV-103' && !g.thermal) || (q.id === 'SLV-105' && !g.salvage)) continue; const grp = B.LootGroup.find(l => l.LootTableID === NODE[q.id].LootTableID), es = B.LootEntry.filter(e => e.LootGroupID === grp.LootGroupID), w = es.reduce((a, e) => a + e.Weight, 0); for (const e of es) co[e.ItemID] = (co[e.ItemID] || 0) + e.Weight / w * grp.MinRollCount * (e.MinQuantity + e.MaxQuantity) / 2; } return Object.entries(thieu(c)).some(([k, n]) => (co[k] || 0) < n); };
  const quaPha = () => { pha++; if (pha === 2 && !coCang) { if (coTam) toiTam(); pha = 0; ngay++; them(GD.ngu); } };
  const bay = can => {
    if (pha === 2) { pha = 0; ngay++; them(GD.ngu); }
    them(GD.chuanBiChuyen * p.TaskSwitchDelay); const th = {}; for (const l in mau) th[l] = mau[l].reduce((a, b) => a + b, 0);
    if (ngayMap !== ngay) { ngayMap = ngay; mapNgay = taoMap(R, 1, o.luoi || LUOI.dangA); } else if (can1(can)) ngayCan++;
    const c = chuyen(R, p, { ...g, binh, can: thieu(can), thuaSong: th, map: mapNgay, nhamXa: o.nhamXa, khongHieuHao: o.khongHieuHao, ...(o.luoi ? { luoi: o.luoi } : {}) }); chuyenSo++; buoi[Math.min(pha, 1)].push({ t: c.t, hong: c.hong, kg: c.kg, tien: c.tien, xa: c.xa }); mapNgay = c.mapSau; binh = 0; if (c.hong) hong++; ph += c.t / 60; phutBay += c.t / 60;
    for (const [k, n] of Object.entries(c.tui)) kho[k] = (kho[k] || 0) + n; for (const m of c.mau) mau[m.loai][m.bac]++; quaPha(); return c;
  };
  const vaoCinder = (giay, hom = GD.homTruocBoss) => { if (pha === 2) { pha = 0; ngay++; them(GD.ngu); } them(GD.chuanBiChuyen * p.TaskSwitchDelay); const m = (2 * GD.denCinder / (6 * p.NavigationEfficiency) + giay * p.StoryPace) / 60; ph += m; phutBay += m; chuyenSo++; if (cinderNgay !== ngay) { cinderNgay = ngay; cinderHom = 0; } const homLay = Math.max(0, hom - cinderHom); cinderHom = Math.max(cinderHom, hom); for (let i = 0; i < homLay; i++) for (const [k, n] of Object.entries(roi(R, 'LT-111'))) kho[k] = (kho[k] || 0) + n; quaPha(); };
  const gom = c => { giu = c; let k = 0; while (!du(c) && k++ < 15) { if (o.shop) for (const [it, n] of Object.entries(thieu(c))) { const s = SHOP[it]; if (s && n <= s.DailyStockLimit && tien >= s.PriceAmount * n) { tien -= s.PriceAmount * n; kho[it] = (kho[it] || 0) + n; } } if (!du(c)) bay(c); } if (!du(c)) throw Object.assign(new Error('Sau 15 chuyến vẫn thiếu ' + JSON.stringify(thieu(c))), { ket: true }); tru(c); };
  const kh = r => thoCong(r);
  { const can = kh('RPR-KH04'); them(GD.chuanBiChuyen * p.TaskSwitchDelay); const c = chuyenDau(R, p, can); chuyenSo++; ph += c.t / 60; phutBay += c.t / 60; for (const [k, n] of Object.entries(c.tui)) kho[k] = (kho[k] || 0) + n; gom(can); them(GD.suaPhut); moc.neo = ph; moc.motChuyen = +(chuyenSo === 1); }
  // T9b, G49: sửa neo xong là Tối, giao đơn đầu bằng nguyên liệu của Tikko, mua bình, ngủ.
  them(GD.truyen.huongDan * p.StoryPace); tien = PROD['CGO-101'].PriceBase; moc.don = ph; muaBinh(); coTam = true; giu = kh('RPR-KH05'); pha = 0; ngay++; them(GD.ngu);
  vaoCinder(GD.cinderGiay); them(GD.truyen.ingrid * p.StoryPace); moc.ingrid = ph;
  gom(kh('RPR-KH05')); them(GD.suaPhut);
  gom(kh('RCP-205')); them(GD.suaPhut); moc.xuong = ph;
  giu = gop(kh('RPR-KH06'), kh('RPR-KH07')); vaoCinder(GD.cinderGiay); them((GD.truyen.linh + GD.truyen.manhMoi) * p.StoryPace); moc.linh = ph;
  gom(gop(kh('RPR-KH06'), kh('RPR-KH07'))); them(GD.suaPhut * 2); moc.cang = ph; moc.tienCang = tien;
  coCang = true;
  const dongCo = kh('RPR-ENG1'); let conMua = [...mua]; let bossLan = 0, tuTien = null, chiTien = 0;
  // Băng cần Thermal Cutter, nên ai định mua món tốn đồ từ băng thì mua dụng cụ đó trước.
  const canBang = u => kh(UPG[u].CostRecipeID)['RES-105'];
  if (conMua.some(canBang)) { conMua = conMua.filter(u => u !== 'UPG-THC-1'); conMua.splice(conMua.findIndex(canBang), 0, 'UPG-THC-1'); }
  const canDung = () => gop(dongCo, ...conMua.slice(0, 1).map(u => kh(UPG[u].CostRecipeID)));
  const lapMenu = () => {
    // Mỗi món cần đủ mọi nguyên liệu. Các món dùng chung một thứ thì trừ dồn, món đáng giá hơn được trước. con là đồ còn lại sau khi chừa cho sửa và nâng cấp.
    const giu = canDung(), con = Object.fromEntries(Object.entries(kho).map(([k, n]) => [k, Math.max(0, n - (giu[k] || 0))])), ds = [];
    const lam = ({ sinh, thoC }) => Math.min(...(sinh ? [mau[sinh].reduce((a, b) => a + b, 0)] : []), ...Object.entries(thoC).map(([k, c]) => Math.floor((con[k] || 0) / c)));
    for (const pr of B.TradeProduct) { const ph = phanMon(pr), n = lam(ph); if (n < 1) continue; const so = ph.sinh && mau[ph.sinh].reduce((a, b) => a + b, 0); ds.push({ id: pr.TradeProductID, n, gia: ph.sinh ? mau[ph.sinh].reduce((a, c, b) => a + c * giaBac(pr, b), 0) / so : pr.PriceBase, ...ph }); }
    ds.sort((a, b) => b.gia * Math.min(b.n, 6) - a.gia * Math.min(a.n, 6)); const m = {}, chonDs = [], soMon = Math.min(ds.length, P('Menu', 'c1', 'MaxProductTypes')); let tong = 0;
    for (const d of ds) { let q = Math.min(lam(d), Math.ceil(22 / soMon) + 1, 22 - tong); if (q <= 0 || chonDs.length === soMon) continue; tong += q; chonDs.push(d); for (const [k, c] of Object.entries(d.thoC)) con[k] -= c * q; if (d.sinh) { const a = [0, 0, 0, 0]; for (let b = 3; b >= 0 && q > 0; b--) { const x = Math.min(q, mau[d.sinh][b]); a[b] = x; q -= x; } m[d.id] = a; } else m[d.id] = [q]; }
    return { m, tong, chonDs };
  };
  for (let v2 = 0; v2 < 60; v2++) {
    if (tuTien != null) chiTien = Math.max(chiTien, ph - tuTien);
    if (!van && tien >= SHOP['ENG-101'].PriceAmount && (o.vanTruoc !== false || !conMua.length)) { tien -= SHOP['ENG-101'].PriceAmount; van = true; moc.van = ph; }
    while (conMua.length && (van || o.vanTruoc === false)) { const u = conMua[0], c = kh(UPG[u].CostRecipeID); if ((UPG[u].FromLevel === 0 && /^TOL/.test(UPG[u].TargetID) && !phienSo) || tien < UPG[u].PriceAmount || !du(gop(c, o.vanTruoc === false ? {} : dongCo))) break; tien -= UPG[u].PriceAmount; tru(c); conMua.shift(); const [a, b] = { 'UPG-THC-1': ['thermal', 1], 'UPG-SVC-1': ['salvage', 1], 'UPG-OXY-1': ['oxy', 1], 'UPG-BAG-1': ['bag', 1], 'UPG-THR-1': ['thr', 1], 'UPG-ENV-1': ['suit', 1], 'UPG-TET-2': ['tet', 2], 'UPG-DRL-2': ['drill', 2], 'UPG-THC-2': ['thermal', 2], 'UPG-SVC-2': ['salvage', 2], 'UPG-RIF-1': ['rifle', 1], 'UPG-RIF-2': ['rifle', 2] }[u] || ['x', 1]; g[a] = b; them(0.3); }
    if (van && bossXong && du(dongCo) && !conMua.length) break;
    // Đoạn chỉ kiếm tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ thiếu Tally.
    if (bossXong && du(canDung())) { tuTien ??= ph; } else tuTien = null;
    if (!bossXong && pha < 2 && v2 >= 1) { const n = { ...(Object.values(SM.NGUOI).find(x => x.hs === p.PlayerBehaviorID) || SM.NGUOI.tb), hs: p.PlayerBehaviorID }, cap = l => P('OxygenProfile', 'oxy_lv' + l, 'OxygenCapacity');
      const k = SM.tran(R, n, { lan: ++bossLan, rifle: g.rifle || 0, oxy: SM.oxyVao(n) + cap(g.oxy) - cap(0) }), thang = k.thang || !!o.thangNgay, truoc = ph; vaoCinder(GD.bossGiay + k.t / p.StoryPace, thang ? GD.homSauBoss : 0);
      if (thang) { bossXong = true; for (const [kk, v] of Object.entries(roi(R, 'LT-191'))) kho[kk] = (kho[kk] || 0) + v; moc.boss = ph; } else { hong++; thuaBoss.push(ph - truoc); } continue; }
    if (pha < 2) { bay(canDung()); if (pha !== 2) continue; }
    const { m, tong, chonDs } = lapMenu();
    if (tong < 8 && (!van || conMua.length)) toiTrong++; // còn cần tiền mà không đủ 8 suất để mở bán
    if (tong >= 8 && (!van || conMua.length)) {
      const k = phien(R, p, m, { giaiDoan: Math.min(2, phienSo + 1) }); phienSo++; phienTien.push(k.tien); banTong += k.giao; tien += k.tien; rp = Math.max(0, rp + k.rp);
      for (const d of chonDs) { if (d.sinh) m[d.id].forEach((n, b) => { mau[d.sinh][b] -= n; }); const n = m[d.id].reduce((a, b) => a + b, 0); for (const [a, c] of Object.entries(d.thoC)) { kho[a] -= c * n; if (kho[a] < 0) throw Error(`menu nạp quá kho: ${a}`); } menuDem[d.id] = (menuDem[d.id] || 0) + 1; }
      for (const [k, n] of Object.entries(canDung())) if ((kho[k] || 0) < n) thieuSau[k] = (thieuSau[k] || 0) + 1;
      them(GD.chuanBiBan * p.TaskSwitchDelay + P('TradeSession', 'c1', 'SessionDuration') / 60 + 0.5);
    }
    pha = 0; ngay++; them(GD.ngu);
  }
  them(GD.truyen.ket * p.StoryPace);
  return { ph, ngay, chuyenSo, hong, phienSo, phienTien, moc, phutBay, phutTram, xong: van && bossXong, banTong, rp, tien, bossLan, thuaBoss, tamSo, tamTien, tamPhut, chiTien, ngayCan, buoi, menuDem, thieuSau, toiTrong };
}

// Lượt không gom đủ vật liệu sau 15 chuyến: trả { ket } để đếm, không dừng cả sim.
export function chuong(R, p, mua, o = {}) {
  try { return motChuong(R, p, mua, o); } catch (e) { if (!e.ket) throw e; return { ket: e.message, xong: false }; }
}

// ---- Kiểm tĩnh ----
const pc0 = x => Math.round(x * 100) + '%';
export function kiem() {
  const loi = []; const E = (r, m) => loi.push(`${r}: ${m}`);
  for (const [t, ds] of Object.entries(B)) { const pk = Object.keys(ds[0])[0]; if (!['Ingredient', 'ThamSoDon'].includes(t)) { const s = new Set(); for (const r of ds) { if (s.has(r[pk])) E('V-001', `${t} trùng ${r[pk]}`); s.add(r[pk]); } } }
  { const s = new Set(); for (const r of B.ThamSoDon) { const k = [r.Table, r.RowID, r.Field].join('.'); if (s.has(k)) E('V-001', 'trùng ' + k); s.add(k); } }
  for (const u of B.UpgradeLevel) if (Object.keys(REC[u.CostRecipeID] || {}).some(k => !k.startsWith('COM'))) E('GD-142', `${u.UpgradeLevelID} có vật liệu chưa tinh chế`);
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
  for (const r of B.EquipmentLevelStats) if (r.EquipmentID === 'TOL-603') { const s = sungTia(r); for (const g of [0, 90, 180, 270]) if (s.truot(g) > KHUNG.truot) E('Rifle', `${r.EquipmentLevelStatsID} tầm ${r.EffectiveRange} vượt mép màn, hướng ${g} độ`); if (s.truotMot > 0.2) E('Rifle', `${r.EquipmentLevelStatsID} trượt một phát mất ${pc0(s.truotMot)} đạn`); if (s.soCua < 2) E('Rifle', `${r.EquipmentLevelStatsID} phá lõi trong một cửa sổ`); }
  // Enum theo FieldRegistry
  { const dongCsv = l => { const c = []; let t = '', q = false; for (const x of l) { if (x === '"') q = !q; else if (x === ',' && !q) { c.push(t); t = ''; } else t += x; } c.push(t); return c; };
    for (const l of readFileSync(join(GOC, '..', 'FieldRegistry.csv'), 'utf8').split(/\r?\n/)) { const m = dongCsv(l), e = (m.find(x => x.startsWith('enum:')) || '').slice(5).split(','); if (e.length < 2) continue; const co = B[m[1]]; if (co && m[2] in co[0]) for (const r of co) if (r[m[2]] !== '' && r[m[2]] != null && !e.includes(String(r[m[2]]))) E('V-001', `${m[1]}.${m[2]} = ${r[m[2]]} ngoài enum`); } }
  { const s = new Set(); for (const r of B.Ingredient) { const k = r.RecipeID + r.RequiredItemID; if (s.has(k)) E('V-001', 'nguyên liệu trùng ' + k); s.add(k); } }
  { const v = SHOP['ENG-101']; if (v.StockMode !== 'GuaranteedRequired' || String(v.RequiredForProgression) !== 'true') E('V-028', 'van tiết lưu phải luôn mua được'); }
  for (const p of B.TradeProduct) if (p.WasteGenerated > P('Waste', 'c1', 'WasteCapacity')) E('V-032', p.TradeProductID + ' thải quá sức chứa');
  { const co = new Set(['SLV-101', 'SLV-102', 'SLV-104', 'SLV-111'].flatMap(n => B.LootEntry.filter(e => B.LootGroup.find(g => g.LootGroupID === e.LootGroupID).LootTableID === NODE[n].LootTableID).map(e => e.ItemID))); for (const r of ['RPR-KH04', 'RPR-KH05', 'RCP-205']) for (const k in REC[r]) if (!co.has(k)) E('V-026', `${r} cần ${k} khi chưa có dụng cụ`); }
  for (const p of B.TradeProduct) { const { sinh, thoC } = phanMon(p); if (sinh || Object.keys(thoC).some(k => !SHOP[k])) continue; const mua = Object.entries(thoC).reduce((a, [k, n]) => a + SHOP[k].PriceAmount * n, 0), ban = p.PriceBase * (1 + P('RewardProfile', 'c1', 'MaxTipRatio')); if (mua <= ban) E('V-039', `${p.TradeProductID} mua đủ đồ ${mua}, bán ra ${ban}`); }
  if (SHOP['CON-101'].PriceAmount > PROD['CGO-101'].PriceBase) E('GD-166', 'đơn đầu không mua nổi một bình Oxy của Tikko');
  { const c = [[100, 1], [200, 1.5]], d = [0, 150, 300].map(x => heSoXa(c, x)), p = B.PlayerBehavior[1], chay = haoXa => chuyen(rng(5), p, { nhamXa: true, haoXa }); // GD-179
    if (d.join() !== '1,1.25,1.5' || heSoXa(null, 300) !== 1) E('GD-179', 'nội suy hệ số Oxy'); if (chay([[0, 1]]).t !== chay(false).t) E('GD-179', 'hệ số 1 phải giữ nguyên chuyến bay');
    if (chuyen(rng(5), p, { nhamXa: true, suit: 1, haoXa: c, giamXa: 1 }).t !== chuyen(rng(5), p, { nhamXa: true, suit: 1, haoXa: false }).t) E('GD-179', 'Vỏ bộ đồ bớt hết thì phải như hao đều'); }
  if (!(P('Cooling', 'c1', 'ResumeHeatThreshold') < P('Cooling', 'c1', 'OverheatThreshold') && P('Cooling', 'c1', 'OverheatThreshold') <= P('Cooling', 'c1', 'MaxHeat'))) E('V-032', 'ngưỡng nhiệt');
  for (let i = 0; i < 20; i++) { // GD-176: chuyến sau cùng ngày chỉ thấy đồ chuyến trước để lại
    const R = rng(i), p = B.PlayerBehavior[1], m1 = chuyen(R, p, { map: taoMap(R) }).mapSau, m2 = chuyen(R, p, { map: m1 }).mapSau, cu = new Set(m1.ds.map(q => q.x + ',' + q.y));
    if (!m2.ds.every(q => cu.has(q.x + ',' + q.y)) || m2.ds.filter(q => q.id).length >= m1.ds.filter(q => q.id).length) { E('GD-176', 'map cùng ngày tự đầy lại'); break; }
  }
  if (taoMap(rng(1)).cache.length !== P('OxygenCache', 'cache_c1', 'UseLimitPerTrip')) E('Oxygen Cache', 'UseLimitPerTrip khác số điểm trên map ở map.md 3.8');
  return loi;
}

export { B as BANG, P as thamSo, REC, UPG, PROD, CS, CP, EQ, LOAI, kg, phan, tb };

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].replace(/\//g, '\\').toLowerCase() || process.argv.includes('--chay')) import('./scrapmaw.mjs').then(sm => { SM = sm;
  const co = (k, m) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : m; };
  const N = +co('--lan', 200), S0 = +co('--seed', 2212), HS = by('PlayerBehavior', 'PlayerBehaviorID'), ra = []; const w = s => ra.push(s), f = (x, n = 1) => x.toFixed(n).replace('.', ','), pc = x => Math.round(x * 100) + '%';
  if (co('--them-quang')) { GD.themQuang = +co('--them-quang'); if (!(GD.themQuang >= 0 && GD.themQuang <= 1)) throw Error('--them-quang từ 0 đến 1'); }
  const OXY1 = P('OxygenProfile', 'oxy_lv1', 'OxygenCapacity');
  const lap = fn => Array.from({ length: N }, (_, i) => fn(rng(S0 + i * 7919)));
  w('# Kết quả sim cân bằng chương 1'); w(''); w(`Chạy bằng \`sim/chuong-1.mjs\`, ${N} lần mỗi dòng, seed ${S0}. Số đọc từ \`config/chuong-1/\`${RIENG ? `, đè bằng \`${RIENG}\`` : ''}${GD.themQuang ? `, thêm ${pc(GD.themQuang)} node Quặng ở khu Gần và Giữa (dự kiến bản 149)` : ''}. Đây là phép tính trên mô hình, không phải playtest.`); w('');
  const l = kiem(); w('## 1. Kiểm tĩnh'); w(''); w(l.length ? l.map(x => '- LỖI ' + x).join('\n') : 'Không lỗi (ID, enum, tham chiếu, kg, bắt được và tới được 3 sao, vật liệu trước dụng cụ, mua rồi bán lại, ngưỡng nhiệt, tầm và đạn Plasma Rifle).'); w('');
  w('## 2. Nhu cầu vật liệu bắt buộc'); w(''); w('| Việc | kg thô | Vật liệu thô |'); w('|---|---|---|'); const tong = {}; for (const [r, ten] of [['RPR-KH04', 'Khoang neo'], ['RPR-KH05', 'Xưởng'], ['RCP-205', 'Bộ kích nguồn'], ['RPR-KH06', 'Khoang liên lạc'], ['RPR-KH07', 'Cảng'], ['RPR-ENG1', 'Động cơ giai đoạn 1']]) { const o = thoCong(r); for (const k in o) tong[k] = (tong[k] || 0) + o[k]; w(`| ${ten} | ${f(kg(o))} | ${Object.entries(o).map(([k, v]) => v + ' ' + k).join(', ')} |`); } w(`| Tổng | ${f(kg(tong))} | ${Object.entries(tong).map(([k, v]) => v + ' ' + k).join(', ')} |`); w('');
  w('## 3. Bắt sống'); w(''); w('| Loài | Tether | Hồ sơ | Chết | 1 sao | 2 sao | 3 sao | Giây mỗi con | Tally trung bình |'); w('|---|---|---|---|---|---|---|---|---|');
  for (const [lo, c] of [['DL-G01', 1], ['DL-G02', 1], ['DL-G04', 1], ['DL-G05', 2]]) for (const h of ['moi_can_than', 'tb_can_than', 'gioi_can_bang']) { const k = lap(R => bat(R, lo, c, HS[h])), d = b => k.filter(x => x.bac === b).length / N; w(`| ${lo} | ${c} | ${h} | ${pc(d(0))} | ${pc(d(1))} | ${pc(d(2))} | ${pc(d(3))} | ${f(tb(k.map(x => x.t)))} | ${Math.round(tb(k.map(x => giaBac(PROD[LOAI[lo]], x.bac))))} |`); } w('');
  w('## 4. Scrapmaw'); w(''); w('Trận lấy từ `sim/scrapmaw.mjs` (GD-148), số từng trận ở `tools/ket-qua/sim-scrapmaw.md`. Mục 7 gọi đúng hàm đó cho từng lần thử.'); w('');
  { const R1 = EQ.rifle_lv1, R2 = EQ.rifle_lv2, T1 = EQ.tether_lv1, [a, b, c] = [R1, R2, T1].map(sungTia), LO = [['Driftmoth', CS['DL-G01'].MaxHP], ['Skitter Ray', CS['DL-G02'].MaxHP], ['Sting Krill', CS['DL-G04'].MaxHP], ['Arc Eel', CS['DL-G05'].MaxHP], ['Lõi Scrapmaw', a.loi]];
    w('## 4b. Plasma Rifle'); w(''); w(`Khung hình size ${f(KHUNG.size)}, 16:9, đứng yên. Cần trượt là số u camera phải trượt để cả thân con vật ở cuối tầm (cộng ${f(a.than)} u) nằm trong khung.`); w('');
    w('| Hướng trên màn | Tới mép (u) | Cần trượt, cấp 1 | Cần trượt, cấp 2 | Còn thấy sau lưng, cấp 1 |'); w('|---|---|---|---|---|');
    for (const [t, g] of [['Lên, xuống', 90], ['Trái, phải', 0], ['Chéo 45 độ', 45]]) w(`| ${t} | ${f(mepMan(g), 2)} | ${f(a.truot(g), 2)} | ${f(b.truot(g), 2)} | ${f(mepMan(g) - a.truot(g), 2)} |`); w('');
    w('Số phát trúng để hạ và số giây từ phát đầu tới phát cuối:'); w(''); w('| Mục tiêu | HP | Rifle cấp 1 | Rifle cấp 2 | Tether cấp 1 |'); w('|---|---|---|---|---|');
    for (const [t, hp] of LO) w(`| ${t} | ${hp} | ${[a, b, c].map(s => `${s.phat(hp)} phát, ${f(s.giay(hp))} giây`).join(' | ')} |`); w('');
    w(`Lõi lộ, trừ ${f(KHUNG.ngam)} giây kịp ngắm, mọi phát đều trúng:`); w(''); w('| Súng | Sát thương mỗi cửa sổ ' + f(a.mo) + ' giây | So với Tether | Số cửa sổ để vỡ lõi, tối đa một nấc mỗi lần |'); w('|---|---|---|---|');
    for (const [t, s] of [['Tether cấp 1', c], ['Rifle cấp 1', a], ['Rifle cấp 2', b]]) w(`| ${t} | ${s.cua} | ${f(s.cua / c.cua)} lần | ${s.soCua} |`); w('');
    w('| Rifle | Đạn | Sát thương mỗi phát | Tổng mỗi chuyến | Trượt một phát mất |'); w('|---|---|---|---|---|'); for (const [t, v, s] of [['Cấp 1', R1, a], ['Cấp 2', R2, b]]) w(`| ${t} | ${v.AmmoCapacity} | ${v.DamagePerHit} | ${s.tong} | ${f(s.truotMot * 100)}% đạn |`); w(''); }
  w('## 5. Một chuyến ngoài trời, ban ngày'); w('');
  const DU = { thermal: 1, salvage: 1 }, L = LUOI.dangA, khuCua = d => L.o[[Math.floor(d.x / 40), Math.floor((d.y - L.y0) / 24)]]?.khu, coXa = k => pc(k.filter(x => x.xa === 'Far').length / N), xaToi = k => KHU.map(z => pc(k.filter(x => x.xa === z).length / N)).join(', ');
  w(`Map ${L.ten}, ${taoMap(rng(S0)).beacon.length} Recall Beacon, ${taoMap(rng(S0)).cache.length} Oxygen Cache, ${CUM.length} cụm mốc lớn. Hệ số mật độ Gần, Giữa, Xa: ${KHU.map(z => f(L.heMatDo[z])).join(', ')}. Phần chunk có hazard: ${KHU.map(z => pc(L.tiHaz[z])).join(', ')}. "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.`); w('');
  w('Hai cách bay, chạy riêng vì sim không biết người chơi thật chọn cách nào theo tỷ lệ bao nhiêu:'); w('');
  w('- Bay gần: lấy thứ đáng nhất trong 20 u, hết thì sang chunk chưa xem gần nhất. Đây là cách bay của các bản sim trước.');
  w(`- Nhắm xa: bay thẳng về phía khu Xa, trên đường chỉ nhặt thứ trong khung hình tới 1/3 túi, rồi bay như trên. Quay lại sớm nếu tới nơi mà không còn ${GD.nhamLam} Oxy để làm việc. Mức ${GD.nhamLam} là giả định.`); w('');
  const HX = [['moi_can_than', 'Đầu game', {}], ['tb_can_than', 'Đầu game', {}], ['tb_can_than', 'Đủ dụng cụ', DU], ['tb_can_bang', 'Đủ dụng cụ', DU], ['gioi_can_bang', 'Đủ dụng cụ', DU], ['tb_tham', 'Đủ dụng cụ', DU], ['moi_can_than', `Oxy ${OXY1}`, { ...DU, oxy: 1 }], ['tb_can_than', `Oxy ${OXY1}`, { ...DU, oxy: 1 }], ['tb_can_than', 'Cargo 40', { ...DU, bag: 1 }], ['tb_can_than', `Oxy ${OXY1} và Cargo 40`, { ...DU, oxy: 1, bag: 1 }], ['tb_can_than', 'Tether cấp 2', { ...DU, tet: 2 }]];
  for (const nhamXa of [false, true]) { w(nhamXa ? 'Nhắm xa:' : 'Bay gần:'); w(''); w('| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |'); w('|---|---|---|---|---|---|---|---|---|---|---|');
    for (const [h, ten, g] of HX) { const k = lap(R => chuyen(R, HS[h], { ...g, nhamXa })), t = k.map(x => x.t / 60), ok = k.filter(x => !x.hong); w(`| ${h} | ${ten} | ${f(phan(t, .5))} | ${f(phan(t, .1))} đến ${f(phan(t, .9))} | ${f(tb(ok.map(x => x.kg)))} | ${pc(ok.filter(x => x.day).length / ok.length)} | ${pc(k.filter(x => x.hong).length / N)} | ${f(tb(ok.map(x => x.mau.length)))} | ${Math.round(tb(k.map(x => x.tien)))} | ${pc(ok.filter(x => x.loiVe === 'Beacon').length / ok.length)} | ${xaToi(k)} |`); } w(''); }
  { w(`Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.`); w('');
    w('| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |'); w('|---|---|---|---|---|---|---|---|');
    const n1 = Math.min(N, 100), lap1 = fn => Array.from({ length: n1 }, (_, i) => fn(rng(S0 + i * 7919)));
    for (const [h, g, tg] of [['tb_can_than', {}, 'đầu game'], ['tb_can_than', { ...DU, oxy: 1 }, `Oxy ${OXY1}`]]) for (const nhamXa of [false, true]) { const do_ = khung => lap1(R => chuyen(R, HS[h], { ...g, nhamXa, doQuang: true, khung })), k = do_(9), q = k.flatMap(x => x.quang), q2 = do_(20).flatMap(x => x.quang), p = (a, z) => f(phan(a.map(y => y.s), z)); w(`| ${h}, ${tg} | ${nhamXa ? 'Nhắm xa' : 'Bay gần'} | ${f(phan(k.map(x => x.t / 60), .5))} | ${p(q, .5)} | ${p(q, .9)} | ${p(q.filter(y => !y.ve), .9)} | ${p(q2, .9)} | ${f(phan(k.map(x => Math.max(0, ...x.quang.map(y => y.s))), .5))} |`); } w(''); }
  { const a = lap(R => taoMap(R)), khu = khuCua, q = (fn, z) => phan(a.map(fn), z), hang = (ten, loc) => w(`| ${ten} | ${q(m => m.ds.filter(loc).length, .1)} đến ${q(m => m.ds.filter(loc).length, .9)} | ${KHU.map(z => q(m => m.ds.filter(d => loc(d) && khu(d) === z).length, .5)).join(' | ')} |`);
    w('Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:'); w(''); w('| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |'); w('|---|---|---|---|---|'); hang('Node và hòm', d => d.id); hang('Nhóm Driftlife', d => d.loai);
    w(`| Chunk có hazard | ${q(m => m.haz.length, .1)} đến ${q(m => m.haz.length, .9)} | ${KHU.map(z => q(m => m.haz.filter(c => L.o[[Math.floor(c / 100), c % 100]]?.khu === z).length, .5)).join(' | ')} |`); w('');
    const cuoi = Object.values(L.o).filter(q => q.khu === 'Far').reduce((a, q) => q.tam[0] > a.tam[0] ? q : a), tu = { x: cuoi.tam[0], y: cuoi.tam[1] }, xa = a.map(m => Math.min(...m.beacon.map(k => L.kc(tu, k)))), cua = L.kc(tu, { x: 1, y: 36 });
    w(`Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor ${Math.round(cua)} u, ${Math.round(cua / 6)} giây. Tới Beacon gần nhất: P50 ${Math.round(phan(xa, .5))} u, ${Math.round(phan(xa, .5) / 6)} giây, P90 ${Math.round(phan(xa, .9))} u, ${Math.round(phan(xa, .9) / 6)} giây, chưa tính 5 giây giữ phím.`); w(''); }
  { // D-C1-16: vật liệu Khoang neo và Xưởng phải có ở khu Gần, Giữa từ nguồn nhặt tay, Mining Drill, container.
    const can = { 'Khoang neo': thoCong('RPR-KH04'), 'Xưởng': thoCong('RPR-KH05') }, nguon = ['SLV-101', 'SLV-102', 'SLV-104'], ds = ['RES-101', 'RES-102', 'RES-103', 'RES-104'];
    const co1 = lap(R => { const o = { node: 0 }; for (const d of taoMap(R).ds) if (nguon.includes(d.id) && khuCua(d) !== 'Far') { o.node++; for (const [k, v] of Object.entries(roi(R, NODE[d.id].LootTableID))) o[k] = (o[k] || 0) + v; } return o; });
    const du = (o, c) => Object.entries(c).every(([k, v]) => (o[k] || 0) >= v), hai = co1.map((o, i) => { const b = co1[(i + 1) % N]; return Object.fromEntries(ds.map(k => [k, (o[k] || 0) + (b[k] || 0)])); });
    w(`Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất ${Math.min(...co1.map(o => o.node))}, P10 ${phan(co1.map(o => o.node), .1)}, P50 ${phan(co1.map(o => o.node), .5)}.`); w(''); w('| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |'); w('|---|---|---|---|---|');
    for (const k of ds) w(`| ${k} | ${can['Khoang neo'][k] || 0} | ${can['Xưởng'][k] || 0} | ${phan(co1.map(o => o[k] || 0), .1)} | ${phan(co1.map(o => o[k] || 0), .5)} |`); w('');
    w('Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: ' + Object.entries(can).map(([t, c]) => `${t} ${pc(co1.filter(o => du(o, c)).length / N)} và ${pc(hai.filter(o => du(o, c)).length / N)}`).join(', ') + '.'); w(''); }
  w('Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:'); w(''); w('| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |'); w('|---|---|---|---|'); for (const [mg, no] of [[20, .25], [8, .25], [0, .25], [0, .4], [-10, .4]]) { const kk = [false, true].map(nhamXa => lap(R => chuyen(R, { ...HS.tb_tham, ReturnOxygenMargin: mg, ReturnEstimateNoise: no }, { ...DU, nhamXa }))); w(`| ${mg} | ${pc(no)} | ${kk.map(k => f(phan(k.map(x => x.t / 60), .5))).join(' và ')} | ${kk.map(k => pc(k.filter(x => x.hong).length / N)).join(' và ')} |`); } w('');
  // Bộ món cũ bán quặng và nước, bộ món trộn GD-183 thì không có hai món đó.
  const moi = !PROD['CGO-113'], [X, Y] = moi ? ['CGO-115', 'CGO-116'] : ['CGO-103', 'CGO-113'], [G1, G2, G4, G5] = ['DL-G01', 'DL-G02', 'DL-G04', 'DL-G05'].map(l => LOAI[l]), ten = id => PROD[id].NameKey;
  const M = { [X]: [6], [Y]: [6], [G1]: [0, 0, 2, 4], [G2]: [0, 1, 1, 4] }; const M2 = { [X]: [8], [Y]: [8], [G1]: [0, 0, 3, 5], [G2]: [0, 1, 3, 4] };
  w('## 6. Một phiên Giờ giao thương'); w(''); w(`Menu thử, mỗi món 6 suất: ${Object.keys(M).map(ten).join(', ')}. Hai người nạp 8 mỗi món.`); w(''); w('| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |'); w('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const [h, n, gdn] of [['moi_can_than', 1, 1], ['tb_can_than', 1, 1], ['moi_can_than', 1, 2], ['tb_can_than', 1, 2], ['gioi_can_bang', 1, 2], ['tb_can_than', 2, 2]]) { const k = lap(R => phien(R, HS[h], n > 1 ? M2 : M, { nguoi: n, giaiDoan: gdn })), a = q => tb(k.map(x => x[q])); w(`| ${h} | ${n} | ${gdn} | ${f(a('nhan'))} | ${f(a('giao'))} | ${pc(a('giao') / a('nhan'))} | ${f(a('boDi'))} | ${pc(a('may'))} | ${pc(a('ranh'))} | ${Math.round(a('hangTien'))}, ${Math.round(a('tip'))}, ${Math.round(a('dv'))} | ${Math.round(a('tien'))} | ${f(a('rp'))} |`); } w('');
  const NEN = { [G2]: [0, 0, 0, 6], [G4]: [0, 0, 0, 6], [moi ? Y : 'CGO-109']: [6] };
  w(`Thay một món trong menu (hồ sơ trung bình, một người, mỗi món 6 suất, 3 sao): ${Object.keys(NEN).map(ten).join(', ')} và món thứ tư dưới đây.`); w(''); w('| Món thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |'); w('|---|---|---|---|---|');
  for (const [ten4, them4] of [[ten(X), { [X]: [6] }], [ten(G1), { [G1]: [0, 0, 0, 6] }], [ten(G5) + ', 3 suất', { [G5]: [0, 0, 0, 3] }], [ten(G5) + ', 6 suất', { [G5]: [0, 0, 0, 6] }]]) { const k = lap(R => phien(R, HS.tb_can_than, { ...NEN, ...them4 })), a = q => tb(k.map(x => x[q])); w(`| ${ten4} | ${f(a('giao'))} | ${f(a('hong'))} | ${Math.round(a('tien'))} | ${f(a('rp'))} |`); } w('');
  w('Tiền mỗi giây máy và mỗi kg thô:'); w(''); w('| Sản phẩm | Tally mỗi giây máy | Tally mỗi kg |'); w('|---|---|---|');
  for (const p of B.TradeProduct) { const { sinh, thoC } = phanMon(p), nang = (sinh ? (CS[sinh].MinWeight + CS[sinh].MaxWeight) / 2 : 0) + kg(thoC), g = p.PriceBase ? [p.PriceBase] : [p.PriceDead, p.PriceStar3]; w(`| ${p.NameKey} | ${g.map(x => f(x / p.ProductionDuration)).join(' đến ')} | ${g.map(x => f(x / nang, 0)).join(' đến ')} |`); } w('');
  w('## 7. Cả chương 1, một người'); w(''); w('Chiến lược ghi thứ người chơi quyết mua hết rồi mới lắp động cơ. "Van trước" là mua van trước nâng cấp.'); w(''); w('| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong | Lượt thiếu vật liệu | Lần đánh boss P50 | P90 | P50 nếu thắng ngay | Lượt quá 120 phút | Phút mỗi lần thua P50 |'); w('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
  let ketMax = 0; const dem = (p, m, oo) => { const tat = lap(R => chuong(R, p, m, oo)), ok = tat.filter(x => !x.ket); ketMax = Math.max(ketMax, 1 - ok.length / N); return ok; };
  const O = 'UPG-OXY-1', C = 'UPG-BAG-1', T = 'UPG-THR-1', E = 'UPG-TET-2'; const het = Object.keys(UPG), BON = ['UPG-THC-1', 'UPG-SVC-1', 'UPG-STA-1', 'UPG-RIF-1'];
  for (const [h, ten, m, oo] of [['tb_can_than', 'Chỉ van', [], {}], ['tb_can_than', 'Tether 2, rồi van', [E], { vanTruoc: false }], ['tb_can_than', 'Oxy, rồi van', [O], { vanTruoc: false }], ['tb_can_than', 'Oxy, Cargo, rồi van', [O, C], { vanTruoc: false }], ['tb_can_than', 'Van, rồi Oxy, Cargo, Thruster', [O, C, T], {}], ['tb_can_than', 'Bốn dụng cụ, rồi van', BON, { vanTruoc: false }], ['tb_can_than', 'Bốn dụng cụ, Oxy, rồi van', [...BON, O], { vanTruoc: false }], ['tb_can_than', 'Mua hết', het, { vanTruoc: false }], ['moi_can_than', 'Chỉ van', [], {}], ['moi_can_than', 'Oxy, rồi van', [O], { vanTruoc: false }], ['moi_can_than', 'Rifle, rồi van', ['UPG-RIF-1'], { vanTruoc: false }], ['tb_tham', 'Oxy, rồi van', [O], { vanTruoc: false }], ['gioi_can_bang', 'Oxy, rồi van', [O], { vanTruoc: false }], ['gioi_can_bang', 'Chỉ van', [], {}]]) { const k = dem(HS[h], m, oo), k1 = dem(HS[h], m, { ...oo, thangNgay: true }), thua = k.flatMap(x => x.thuaBoss), q = (z, x) => phan(k.map(z), x); w(`| ${h} | ${ten} | ${Math.round(q(x => x.ph, .1))} | ${Math.round(q(x => x.ph, .5))} | ${Math.round(q(x => x.ph, .9))} | ${q(x => x.ngay, .5)} | ${q(x => x.chuyenSo, .5)} | ${q(x => x.phienSo, .5)} | ${Math.round(tb(k.flatMap(x => x.phienTien)))} | ${pc(tb(k.map(x => x.phutBay / x.ph)))} | ${pc(tb(k.map(x => x.hong / x.chuyenSo)))} | ${pc(k.filter(x => x.xong).length / N)} | ${N - k.length} | ${phan(k.map(x => x.bossLan), .5)} | ${phan(k.map(x => x.bossLan), .9)} | ${Math.round(phan(k1.map(x => x.ph), .5))} | ${pc(k.filter(x => x.ph > 120).length / k.length)} | ${thua.length ? f(phan(thua, .5)) : '-'} |`); } w('');
  const TEN = { neo: 'sửa neo', don: 'xong đơn đầu', ingrid: 'cứu Ingrid', xuong: 'Xưởng', linh: 'cứu Linh', cang: 'đủ ba dock', boss: 'hạ boss', van: 'mua van' };
  w('Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.'); w('');
  w('| Hồ sơ | ' + Object.values(TEN).join(' | ') + ' | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 | Tối không đủ 8 suất, trung bình |'); w('|---'.repeat(15) + '|');
  for (const [h, m, oo] of [['moi_can_than', [], {}], ['tb_can_than', [O], { vanTruoc: false }], ['tb_can_than', [O, C], { vanTruoc: false }], ['gioi_can_bang', [O], { vanTruoc: false }]]) { const k = dem(HS[h], m, oo), q = (z, x = .5) => phan(k.map(z), x), so = (z, x) => Math.round(q(z, x)); w(`| ${h}${m.length > 1 ? ', thêm Cargo' : ''} | ` + Object.keys(TEN).map(t => so(x => x.moc[t] ?? 999)).join(' | ') + ` | ${pc(k.filter(x => x.moc.motChuyen).length / k.length)} | ${f(q(x => x.moc.don, .9))} | ${q(x => x.tamSo)} | ${so(x => x.tamTien)} | ${so(x => x.chiTien)} và ${so(x => x.chiTien, .9)} | ${f(tb(k.map(x => x.toiTrong)))} |`); } w('');
  w('Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.'); w('');
  w('Một map cho cả ngày (GD-176): chuyến chiều bay trên phần chuyến sáng để lại. Chỉ tính chuyến Vành đai ngoài từ sau khi sửa neo. Ngày cạn là buổi chiều mà khu Gần và Giữa không còn đủ đồ cần cho việc đang làm, tính theo kỳ vọng rơi.'); w('');
  w('| Hồ sơ | Buổi | Phút P50 | kg P50 | Tally mang về, trung bình | Thua chuyến | Chỉ tới Gần, tới Giữa, tới Xa | Lượt chơi có ngày cạn |'); w('|---|---|---|---|---|---|---|---|');
  for (const [h, m, oo] of [['moi_can_than', [], {}], ['tb_can_than', [], {}], ['tb_can_than', [O, C], { vanTruoc: false }], ['tb_tham', [O], { vanTruoc: false }], ['gioi_can_bang', [], {}]]) { const k = dem(HS[h], m, oo); ['Sáng', 'Chiều'].forEach((ten, i) => { const b = k.flatMap(x => x.buoi[i]); w(`| ${h}${m.length > 1 ? ', Oxy và Cargo' : m.length ? ', Oxy' : ''} | ${ten} | ${f(phan(b.map(x => x.t / 60), .5))} | ${f(phan(b.map(x => x.kg), .5))} | ${Math.round(tb(b.map(x => x.tien)))} | ${f(b.filter(x => x.hong).length / b.length * 100)}% | ${KHU.map(z => pc(b.filter(x => x.xa === z).length / b.length)).join(', ')} | ${i ? f(k.filter(x => x.ngayCan).length / k.length * 100) + '%' : ''} |`); }); }
  const s = ra.join('\n') + '\n'; const file = co('--ra'); if (file) writeFileSync(file, s); console.log(s); const hong = ketMax > 0.01; if (hong) console.error(`Quá 1% lượt chơi không gom đủ vật liệu: ${pc(ketMax)}`); process.exitCode = l.length || hong ? 1 : 0;
});
