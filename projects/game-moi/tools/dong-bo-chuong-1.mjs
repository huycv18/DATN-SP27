#!/usr/bin/env node
// Chép số chương 1 từ config/chuong-1/*.csv sang bảng trong GDD và ô trong tab Sheet, để một số chỉ sửa ở một chỗ.
// Chạy: node projects/game-moi/tools/dong-bo-chuong-1.mjs          (ghi)
//       node projects/game-moi/tools/dong-bo-chuong-1.mjs --kiem   (chỉ báo chỗ lệch, thoát 1 khi có)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BANG as B, REC, CS, CP, thamSo } from '../sim/chuong-1.mjs';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..'), KIEM = process.argv.includes('--kiem');
const so = x => x == null ? '-' : String(x).replace('.', ','), file = {}, lech = [], thieu = [];
const doc = f => file[f] ??= { goc: readFileSync(join(GOC, f), 'utf8'), moi: null };
const lay = f => doc(f).moi ?? doc(f).goc, ghi = (f, s) => { doc(f).moi = s; };
// Sửa ô thứ i (đếm từ 0) của hàng bảng markdown trong khối B:<khoi> có ô đầu là id
function hang(f, khoi, id, doi) {
  let s = lay(f); const a = khoi ? s.indexOf(`<!--B:${khoi}-->`) : 0, b = khoi ? s.indexOf(`<!--/B:${khoi}-->`) : s.length; if (a < 0 || b < 0) { thieu.push(`${f} khối ${khoi}`); return; }
  let co = false; const m = s.slice(a, b).split('\n').map(l => { if (!l.startsWith(`| ${id} |`)) return l; co = true; const c = l.split(' | '); for (const [i, v] of Object.entries(doi)) c[i] = (+i === 0 ? '| ' : '') + v; return c.join(' | '); }).join('\n');
  if (!co) thieu.push(`${f} ${khoi} ${id}`); ghi(f, s.slice(0, a) + m + s.slice(b));
}
const VP = 'gdd/he-thong/vat-pham.md', KT = 'gdd/he-thong/kinh-te-tien-trinh.md';
const vl = r => Object.entries(REC[r]).map(([k, n]) => `${n} x ${k}`).join(', ');
const SMP = { 'DL-G01': 111, 'DL-G02': 112, 'DL-G04': 113, 'DL-G05': 114 };
const mauLay = r => Object.entries(REC[r]).map(([k, n]) => SMP[k] ? `${n} x SMP-${SMP[k]} hoặc LIV-${SMP[k]}` : `${n} x ${k}`).join(', '); // món trộn có cả con vật lẫn đồ thô (GD-183)

// --- GDD ---
for (const i of B.ItemDefinition) { const l = Object.entries(SMP).find(([, n]) => i.ItemDefinitionID.endsWith('-' + n) && /^(SMP|LIV)/.test(i.ItemDefinitionID)); hang(VP, 'ITEM', i.ItemDefinitionID, { 4: l ? `${so(CS[l[0]].MinWeight)} đến ${so(CS[l[0]].MaxWeight)}` : so(i.UnitWeightKg) }); }
for (const n of B.ResourceNode) { const g = B.LootGroup.find(x => x.LootTableID === n.LootTableID), es = B.LootEntry.filter(e => e.LootGroupID === g.LootGroupID); hang(VP, 'NODE', n.ResourceNodeID, { 6: so(n.MaxDurability ?? (n.OpenHoldDuration ? `giữ ${so(n.OpenHoldDuration)} giây` : null)), 7: g.MinRollCount, 8: es.map(e => `${e.ItemID} w${e.Weight} x${e.MinQuantity}${e.MaxQuantity > e.MinQuantity ? '-' + e.MaxQuantity : ''}`).join(', ') }); }
for (const r of ['RCP-101', 'RCP-102', 'RCP-103', 'RCP-104', 'RCP-105', 'RCP-131', 'RCP-205', 'RCP-211', 'RCP-212', 'RCP-213', 'RCP-214', ...B.TradeProduct.map(p => p.RecipeID)]) hang(VP, 'RECIPE', r, { 3: mauLay(r) });
for (const p of B.TradeProduct) hang(VP, 'CGOTHUNG', p.TradeProductID, { 4: Object.values(REC[p.RecipeID])[0], 5: so(p.ProductionDuration) });
for (const [t, r] of [['Khoang neo', 'RPR-KH04'], ['Xưởng', 'RPR-KH05'], ['Khoang liên lạc', 'RPR-KH06'], ['Cảng', 'RPR-KH07'], ['Động cơ chính, giai đoạn 1', 'RPR-ENG1']]) hang(VP, 'REPAIR', t, { 2: vl(r) });
for (const u of B.UpgradeLevel) { hang(VP, 'UPG', u.UpgradeLevelID, { 3: vl(u.CostRecipeID) }); hang(KT, null, u.UpgradeLevelID, { 5: so(u.PriceAmount), 6: 'Có', 7: `${u.Status} |` }); }
for (const p of B.TradeProduct) hang(KT, null, p.TradeProductID, { 3: p.PriceBase ?? `Chết ${p.PriceDead}, 1 sao ${p.PriceStar1}, 2 sao ${p.PriceStar2}, 3 sao ${p.PriceStar3}` });

// --- Tab Sheet (tên, không dùng mã) ---
const TEN = Object.fromEntries(B.ItemDefinition.map(i => [i.ItemDefinitionID, i.NameKey]));
Object.assign(TEN, { 'DL-G01': 'Driftmoth', 'DL-G02': 'Skitter Ray', 'DL-G04': 'Sting Krill', 'DL-G05': 'Arc Eel' });
// Khối của một task trong tab 6 cột: từ hàng có tên ở cột 2 tới hàng tiếp theo có STT
function khoi(f, ten, fn) { const s = lay(f), m = s.match(new RegExp(`(^|\\n)\\d+\\t${ten}\\t`)); if (!m) { thieu.push(`${f} ${ten}`); return; } const a = m.index + m[1].length, q = s.slice(a + 1).search(/\n\d+\t/), b = q < 0 ? s.length : a + 1 + q; ghi(f, s.slice(0, a) + fn(s.slice(a, b)) + s.slice(b)); }
const o = ds => ds.length > 1 ? `"${ds.join('\n')}"` : ds[0];
const thayO = (k, cot, moi) => { const r = new RegExp(`(\\t\\t${cot}\\t)("[^"]*"|[^\\t\\n]*)(\\t)`); if (!r.test(k)) thieu.push('ô ' + cot + ' ' + k.slice(0, 40)); return k.replace(r, (_, a, x, c) => a + moi + c); };
const RC = 'gdd/sheet/Recipe.tsv', SV = 'gdd/sheet/Salvage.tsv', SH = 'gdd/sheet/Shop.tsv', IL = 'gdd/sheet/ITEM LIST.tsv';
const tenRcp = { 'RCP-205': 'Chế Bộ kích nguồn', 'RCP-211': 'Mua Thermal Cutter', 'RCP-212': 'Mua Salvage Cutter', 'RCP-213': 'Mua Stasis Gun', 'RCP-214': 'Mua Plasma Rifle' };
const dongVl = r => o(Object.entries(REC[r]).map(([k, n]) => `${n} x ${TEN[k]}`));
for (const [r, t] of Object.entries(tenRcp)) khoi(RC, t, k => thayO(k, 'Ingredients', dongVl(r)));
for (const p of B.TradeProduct) khoi(RC, 'Chế ' + p.NameKey, k => { const nl = Object.entries(REC[p.RecipeID]).map(([l, n]) => SMP[l] ? `${n} x Mẫu chết ${TEN[l]} (ra hàng cấp chết) hoặc Mẫu sống ${TEN[l]} 1, 2, 3 sao (ra hàng đúng số sao)` : `${n} x ${TEN[l]}`); return thayO(thayO(k, 'Ingredients', o(nl)), 'Output', `"1 x ${p.NameKey}\nThời gian: ${so(p.ProductionDuration)} giây (đề xuất)"`); });
const tenNode = { 'SLV-101': 'Mảnh vỡ trôi', 'SLV-102': 'Mạch quặng sắt', 'SLV-103': 'Tảng băng trôi', 'SLV-104': 'Hòm kỹ thuật vỡ', 'SLV-105': 'Tấm vỏ lớn', 'SLV-111': 'Hòm kỹ thuật Seed', 'SLV-112': 'Kho hàng Seed gia cố' };
for (const n of B.ResourceNode) { const g = B.LootGroup.find(x => x.LootTableID === n.LootTableID), es = B.LootEntry.filter(e => e.LootGroupID === g.LootGroupID);
  khoi(SV, tenNode[n.ResourceNodeID], k => thayO(k, 'Resource Output', o(es.map(e => `- ${TEN[e.ItemID]}: trọng số ${e.Weight}, số lượng ${e.MinQuantity}${e.MaxQuantity > e.MinQuantity ? ' đến ' + e.MaxQuantity : ''}`)))
    .replace(/Độ bền: [^\n"]*/, `Độ bền: ${so(n.MaxDurability)}`).replace(/Thời gian giữ để mở: [^\n"]*/, `Thời gian giữ để mở: ${so(n.OpenHoldDuration)} giây`).replace(/Số lần quay bảng rơi: \d+[^\n"]*/, `Số lần quay bảng rơi: ${g.MinRollCount}${g.RollWithReplacement !== 'true' ? ', mỗi lần một loại khác nhau' : ''}`)); }
const giaShop = (ten, v, bo) => { const s = lay(SH), r = new RegExp(`(\\n\\d+\\t${ten}\\t[^\\t]*\\t[^\\t]*\\t[^\\t]*\\t[^\\t]*\\t)([^\\t]*)(\\t)([^\\t\\n]*)`); if (!r.test(s)) { thieu.push('Shop ' + ten); return; } ghi(SH, s.replace(r, (_, a, x, c, d) => a + v + c + (bo ? d.replace(/ Hệ số giá so với sống 1 sao chưa có/, ' Giá thấp hơn sống 1 sao') : d))); };
const tenShop = { 'CGO-101': 'Phế liệu', 'CGO-102': 'Cáp', 'CGO-103': 'Quặng', 'CGO-104': 'Băng', 'CGO-109': 'Đồ Trái Đất', 'CGO-113': 'Nước tinh khiết' };
for (const p of B.TradeProduct) if (p.PriceBase) giaShop(tenShop[p.TradeProductID] ?? p.NameKey, p.PriceBase); else { const t = p.NameKey.replace('Hàng ', ''); giaShop(t + ', mẫu chết', p.PriceDead, true); for (const s of [1, 2, 3]) giaShop(`${t}, sống ${s} sao`, p['PriceStar' + s]); }
for (const i of B.ItemDefinition) { const l = Object.entries(SMP).find(([, n]) => i.ItemDefinitionID.endsWith('-' + n) && /^(SMP|LIV)/.test(i.ItemDefinitionID)), kg = l ? `${so(CS[l[0]].MinWeight)} đến ${so(CS[l[0]].MaxWeight)} kg` : `${so(i.UnitWeightKg)} kg`; const s = lay(IL), r = new RegExp(`(\\n\\d+\\t${i.NameKey}\\t[^\\n]*?)(kg chưa chốt|\\d[\\d,]*( đến \\d[\\d,]*)? kg)`); if (!r.test(s)) thieu.push('ITEM LIST ' + i.NameKey); else ghi(IL, s.replace(r, (_, a) => a + kg)); }
// Bản JSON đi kèm ba tab: cùng nội dung ô, khóa là mã
for (const [f, tab] of [['Recipe', RC], ['Salvage', SV], ['ITEM LIST', IL]]) {
  const p = `gdd/sheet/${f}.json`, j = JSON.parse(lay(p)), rows = []; { let c = [], t = '', q = false; const s = lay(tab); for (let i = 0; i < s.length; i++) { const x = s[i]; if (q) { if (x === '"') { if (s[i + 1] === '"') { t += '"'; i++; } else q = false; } else t += x; } else if (x === '"' && t === '') q = true; else if (x === '\t') { c.push(t); t = ''; } else if (x === '\n') { c.push(t.replace(/\r$/, '')); rows.push(c); c = []; t = ''; } else t += x; } if (t || c.length) { c.push(t); rows.push(c); } }
  const than = rows.slice(1); if (f === 'ITEM LIST') { for (const r of j) { const h = than.find(x => x[1] === r[1]); const i = r.findIndex(x => typeof x === 'string' && /kg/.test(x)); if (h && i >= 0) { const kg = h[5].match(/(kg chưa chốt|\d[\d,]*( đến \d[\d,]*)? kg)/)?.[0]; if (kg) r[i] = r[i].replace(/(kg chưa chốt|\d[\d,]*( đến \d[\d,]*)? kg)/, kg); } } }
  else { let ten = '', id = ''; const map = {}; for (const r of than) { if (r[1]) ten = r[1]; map[ten + '|' + r[2]] = r[3]; } ten = ''; for (const r of j) { if (r[1]) { ten = r[1]; id = r[0]; } if (/^(Ingredients|Output|Resource Output|Attribute)$/.test(r[2]) && map[ten + '|' + r[2]] != null) r[3] = map[ten + '|' + r[2]]; } }
  ghi(p, JSON.stringify(j) + (doc(p).goc.endsWith('\n') ? '\n' : ''));
}

for (const [f, x] of Object.entries(file)) if (x.moi != null && x.moi !== x.goc) { const a = x.goc.split('\n'), b = x.moi.split('\n'); let n = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) n++; lech.push(`${f}: ${n} dòng`); if (!KIEM) writeFileSync(join(GOC, f), x.moi); }
console.log(thieu.length ? 'KHÔNG THẤY CHỖ GHI:\n- ' + thieu.join('\n- ') : 'Đủ chỗ ghi.');
console.log(lech.length ? `${KIEM ? 'LỆCH' : 'ĐÃ GHI'}:\n- ` + lech.join('\n- ') : 'Khớp, không có gì để ghi.');
process.exitCode = thieu.length || (KIEM && lech.length) ? 1 : 0;
