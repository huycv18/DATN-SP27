// Phần chỉ có ở chế độ Chơi: độ bền node, dụng cụ cần, loot quay sẵn, hòm trong Cinder.
// Số lấy từ config/chuong-1 qua ctx.c1. Cách rơi theo vat-pham.md 2.2.
import { createRng, hashSeed } from '../core/rng.mjs';

// Hòm mở được trong Cinder. Loại hòm theo CinderScene.Props[].Note, Blueprint theo vat-pham.md (D-GDD-09).
const CINDER_BOXES = {
  'BOX-C2': { contentId: 'SLV-111' },
  'BOX-C3': { contentId: 'SLV-111', blueprint: 'BPR-111' },
  'BOX-C5': { contentId: 'SLV-111', blueprint: 'BPR-112' },
  'BOX-C7': { contentId: 'SLV-111' }, // sau vách D3
};

const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
const table = (ctx, name) => {
  const rows = ctx.c1?.[name];
  if (!rows) throw new Error(`ctx.c1 thiếu bảng ${name}`);
  return rows;
};

function weightedIndex(r, list) {
  let t = r() * list.reduce((sum, e) => sum + Number(e.Weight), 0);
  for (let i = 0; i < list.length; i++) {
    t -= Number(list[i].Weight);
    if (t < 0) return i;
  }
  return list.length - 1;
}

const between = (r, min, max) => min + Math.floor(r() * (max - min + 1));

/** Quay một bảng rơi: [{ itemId, qty }]. */
export function rollLoot(ctx, lootTableId, r) {
  const out = new Map();
  const add = (entry) => {
    const qty = between(r, Number(entry.MinQuantity), Number(entry.MaxQuantity));
    out.set(entry.ItemID, (out.get(entry.ItemID) ?? 0) + qty);
  };
  for (const group of table(ctx, 'LootGroup').filter((g) => g.LootTableID === lootTableId)) {
    const pool = table(ctx, 'LootEntry').filter((e) => e.LootGroupID === group.LootGroupID);
    if (group.RollMode === 'Guaranteed') { pool.forEach(add); continue; }
    const count = between(r, Number(group.MinRollCount), Number(group.MaxRollCount));
    for (let i = 0; i < count && pool.length; i++) {
      const at = weightedIndex(r, pool);
      add(pool[at]);
      if (String(group.RollWithReplacement) !== 'true') pool.splice(at, 1);
    }
  }
  return [...out].map(([itemId, qty]) => ({ itemId, qty }));
}

function fillNode(ctx, node, root) {
  const def = table(ctx, 'ResourceNode').find((n) => n.ResourceNodeID === node.contentId);
  if (!def) throw new Error(`config/chuong-1/ResourceNode.csv thiếu dòng ${node.contentId}`);
  const durability = num(def.MaxDurability);
  Object.assign(node, {
    durability, maxDurability: durability,
    toolTag: def.RequiredToolTags || null, toolTier: num(def.RequiredMiningTier),
    loot: rollLoot(ctx, def.LootTableID, root.fork(node.id)),
  });
  if (def.Kind === 'Container') node.holdSeconds = num(def.OpenHoldDuration);
}

const boxNode = (ctx, prop, contentId, root) => {
  const node = { id: prop.id, markerId: null, chunkId: null, x: prop.x, z: prop.z, contentId, kind: 'Container', holdSeconds: null, averageKg: 0, done: false };
  fillNode(ctx, node, root);
  return node;
};

function themHomBoss(map, ctx, root) {
  const box = map.props.find((p) => p.id === 'BOX-C6');
  if (box) {
    map.nodes.push(boxNode(ctx, box, 'SLV-112', root));
    map.props = map.props.filter((p) => p !== box);
  }
}

// Loot của Scrapmaw (2.12 mục 71): bảng LT-191 và SMP-191, nhặt tay. BOX-C6 mở được sau trận (map.md 6.5).
// protectedOnly: boss đã hạ từ chuyến trước, chỉ đặt lại SMP-191 nếu chưa đem về được (2.11 mục 64).
export function addBossLoot(ctx, map, x, z, { protectedOnly = false } = {}) {
  const root = createRng(hashSeed(map.seed ?? 0, 'loot-boss'));
  themHomBoss(map, ctx, root);
  const have = (ctx.game?.storage?.items?.['SMP-191'] ?? 0) > 0 || !!ctx.game?.rooms?.ENG1;
  if ((protectedOnly && have) || map.nodes.some((n) => n.id === 'BS-1:LOOT')) return;
  // Hạch là vật nhiệm vụ: đã đem về thì bỏ khỏi loot, chưa thì luôn có đúng một.
  const loot = (protectedOnly ? [] : rollLoot(ctx, 'LT-191', root)).filter((l) => !(have && l.itemId === 'SMP-191'));
  if (!have && !loot.some((l) => l.itemId === 'SMP-191')) loot.push({ itemId: 'SMP-191', qty: 1 });
  map.nodes.push({ id: 'BS-1:LOOT', markerId: null, chunkId: null, x, z, contentId: 'BS-1', kind: 'Loose', holdSeconds: 0, averageKg: 0, done: false, durability: null, maxDurability: null, toolTag: null, toolTier: null, loot });
}

// Chuyến đầu (map.md 2.4.1): chỗ đặt và đồ rơi cố định theo FirstTripNode. Trùng chỗ vật của map thì bảng thay vào.
// map.chuyenDau giữ mã node theo thứ tự đường đi, cho dấu hướng (tools/chi-dan.mjs).
export function datChuyenDau(ctx, db, map) {
  const root = createRng(hashSeed(map.seed, 'chuyen-dau'));
  map.chuyenDau = [...table(ctx, 'FirstTripNode')].sort((a, b) => a.Order - b.Order).map((r) => {
    const act = db.NodeInteraction.find((a) => a.ContentID === r.ResourceNodeID);
    if (!act) throw new Error(`greybox-map.json thiếu trường: NodeInteraction[${r.ResourceNodeID}]`);
    let node = map.nodes.find((n) => Math.hypot(n.x - r.PosX, n.z - r.PosZ) < 1);
    if (!node) map.nodes.push(node = { id: r.FirstTripNodeID, markerId: null, chunkId: null, x: r.PosX, z: r.PosZ, done: false });
    Object.assign(node, { contentId: r.ResourceNodeID, kind: act.Kind, holdSeconds: act.HoldSeconds, averageKg: act.AverageKg });
    fillNode(ctx, node, root);
    node.loot = r.LootFixed.split(';').map((v) => { const [itemId, qty] = v.split(':'); return { itemId, qty: Number(qty) }; });
    return node.id;
  });
}

/** Thêm vào hai cảnh vừa dựng. Loot quay bằng luồng riêng theo seed map, mỗi nguồn một luồng con. */
export function addPlayContent(ctx, scenes) {
  const root = createRng(hashSeed(scenes.wake.seed ?? 0, 'loot'));
  for (const node of scenes.wake.nodes) fillNode(ctx, node, root);
  for (const map of Object.values(scenes)) for (const p of map.portals) Object.assign(p, { locked: false, lockedText: null });
  const cinder = scenes.cinder;
  if (!cinder) return;
  if (ctx.game.flags?.bossDown) themHomBoss(cinder, ctx, createRng(hashSeed(cinder.seed ?? 0, 'loot-boss')));
  for (const prop of cinder.props) {
    const box = CINDER_BOXES[prop.id];
    if (!box) continue;
    const node = boxNode(ctx, prop, box.contentId, root);
    // Blueprint đã đem về thì hòm không cho lại.
    if (box.blueprint && !ctx.game.blueprints?.includes(box.blueprint)) node.loot.push({ itemId: box.blueprint, qty: 1 });
    cinder.nodes.push(node);
  }
  cinder.props = cinder.props.filter((p) => !CINDER_BOXES[p.id]); // đã thành node, không vẽ hai lần
}
