// Bộ số chương 1: đọc thẳng config/chuong-1/*.csv thành ctx.c1. Hàm thuần, không đụng DOM.
// ctx.c1 giống ctx.data: mỗi bảng là mảng hàng, giữ nguyên tên cột, ô trống là null, số và true/false đã đổi kiểu.
//   ctx.c1.CreatureStats.find((r) => r.CreatureStatsID === 'DL-G01').MaxHP
// Thêm:
//   ctx.c1.Recipe  [{ RecipeID, Use, OutputID, OutputQuantity, inputs: [{ itemId, qty }] }]
//   ctx.c1.so      ThamSoDon đã gom: ctx.c1.so.OxygenProfile.oxy_lv0.OxygenCapacity
import { DAU_RA } from './so-tam.mjs';

export const BANG = [
  'CaptureProfile', 'CreatureStats', 'EquipmentLevelStats', 'Ingredient', 'ItemDefinition', 'LootEntry', 'LootGroup',
  'MiningToolStats', 'ResourceNode', 'ShopEntry', 'SpawnEntry', 'StasisProfile', 'ThamSoDon', 'TradeProduct', 'UpgradeLevel',
  // Driftlife và Scrapmaw (GD-097)
  'CreatureDefinition', 'CreatureMovement', 'AIProfile', 'PopulationProfile', 'AttackPattern', 'AttackSet', 'HitReaction',
  // Lớp môi trường trôi và hệ số chậm khi trúng đòn, yếu máu, bị kéo (đợt 26)
  'FloatProfile', 'FloatRule', 'CreatureSlow', 'RecoilProfile',
  // Không gian đổi theo khoảng cách tới Ember (GD-113)
  'SpaceMood', 'SpaceZoneTint', 'SceneLight', 'LightSource', 'LightFlicker',
  // Hiệu ứng (GD-121)
  'VfxProfile',
  // Chỗ nhặt và đồ rơi cố định của chuyến đầu (GD-166)
  'FirstTripNode',
  // Oxy hao theo quãng cách trạm (GD-179)
  'OxygenDistance',
];

const doiKieu = (s) => {
  if (s === '') return null;
  if (s === 'true' || s === 'false') return s === 'true';
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : s;
};

// Ô trong bộ số không có dấu phẩy (README của config/chuong-1).
export function docCsv(chu) {
  const [dau, ...hang] = chu.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l !== '');
  const cot = dau.split(',');
  return hang.map((l) => {
    const o = l.split(',');
    if (o.length !== cot.length) throw new Error(`CSV lệch cột: ${l}`);
    return Object.fromEntries(cot.map((c, i) => [c, doiKieu(o[i])]));
  });
}

// file: { TênBảng: chữ của file csv }.
export function taoC1(file) {
  const c1 = {};
  for (const bang of BANG) {
    if (typeof file[bang] !== 'string') throw new Error(`Thiếu bảng ${bang}.csv`);
    c1[bang] = docCsv(file[bang]);
  }
  c1.so = {};
  for (const h of c1.ThamSoDon) ((c1.so[h.Table] ??= {})[h.RowID] ??= {})[h.Field] = h.Value;

  const cong = new Map();
  for (const h of c1.Ingredient) {
    if (!cong.has(h.RecipeID)) cong.set(h.RecipeID, { RecipeID: h.RecipeID, Use: h.Use, OutputID: null, OutputQuantity: 0, inputs: [] });
    cong.get(h.RecipeID).inputs.push({ itemId: h.RequiredItemID, qty: h.RequiredQuantity });
  }
  for (const r of cong.values()) {
    const ra = DAU_RA[r.RecipeID] ?? c1.TradeProduct.find((p) => p.RecipeID === r.RecipeID)?.TradeProductID;
    if (ra) Object.assign(r, { OutputID: ra, OutputQuantity: 1 });
  }
  c1.Recipe = [...cong.values()];
  return c1;
}

const GOC = new URL('../../../config/chuong-1/', import.meta.url);

// Trình duyệt đọc bằng fetch, bộ test (file:) đọc từ đĩa.
async function docMacDinh(ten) {
  const url = new URL(`${ten}.csv`, GOC);
  if (url.protocol === 'file:') {
    const { readFile } = await import('node:fs/promises');
    return readFile(url, 'utf8');
  }
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Không đọc được ${ten}.csv (${res.status})`);
  return res.text();
}

export async function napC1(doc = docMacDinh) {
  const chu = await Promise.all(BANG.map((b) => doc(b)));
  return taoC1(Object.fromEntries(BANG.map((b, i) => [b, chu[i]])));
}
