// Chủ của ctx.map. Giữ cả hai cảnh của chuyến: map ngoài (wake) và Station Cinder.
import { loadMapData, hasCinder, requireCinder, requireSeed } from './load.mjs';
import { buildMap, buildCinder, fallbackLayout, withRim } from './build.mjs';
import { buildShape, dungDan } from './dang.mjs';
import { tungPhan } from '../core/tung-phan.mjs';
import { hang } from '../core/hang-cho.mjs';
import { CALM_KEY, rimData, syncEdge, xoaRia } from './ria.mjs';
import { ghepBoCuc, raiNoiDung } from './ghep.mjs';
import { readParam } from './params.mjs';
import { addPlayContent, datChuyenDau } from './loot.mjs';
import { BAN_GAME, SEED_DAU } from '../game/index.mjs';

const LAYOUTS = new Set(['fallback', 'seed', 'cinder']);

function outerLayout(db, { layout, seed, phase }) {
  if (layout !== 'seed') return { ...fallbackLayout(db), id: layout };
  requireSeed(db);
  const plan = ghepBoCuc(db, seed);
  if (!plan) return { ...fallbackLayout(db), id: 'seed', seed, usedFallback: true };
  return {
    id: 'seed', seed, mapLayoutId: fallbackLayout(db).mapLayoutId,
    cells: plan.cells, beaconMarkerIds: plan.beaconMarkerIds, ...raiNoiDung(db, plan, seed, phase),
  };
}

// Pha của game ra DayPhase mà SpawnEntry.AllowedPhaseIDs trỏ tới. Đi lúc Tối là chuyến đêm.
const DAY_PHASE = { morning: 'Morning', afternoon: 'Afternoon', evening: 'NightExpedition' };

const soDung = (ctx, db, rimMode) => {
  const profile = db.ExtractionProfile[0];
  return {
    rimMode,
    corridorWidth: readParam(ctx, 'ExtractionProfile', 'CorridorWidth', profile.ExtractionProfileID, profile.CorridorWidth),
    cacheValue: (cache, field) => readParam(ctx, 'OxygenCache', field, cache.OxygenCacheID, cache[field]),
  };
};

function buildOuter(ctx, db, selected, rimMode) {
  const options = soDung(ctx, db, rimMode);
  // Có hình dáng: 'fallback' và 'cinder' là map ví dụ, 'seed' là map ghép.
  if (db.MapShape) return buildShape(db, { id: selected.layout, seed: selected.seed, phase: selected.phase }, options);
  return buildMap(db, outerLayout(db, selected), options);
}

// Map chuyến kế, dựng dần lúc người chơi còn ở trạm để lúc ra bến không khựng (GD-129). Chỉ dùng khi mọi đầu vào còn y nguyên.
const sanCua = new WeakMap(); // ctx -> { khoa, viec }
const khoaDung = (ctx, db, { layout, seed, phase }, rimMode) => {
  const so = soDung(ctx, db, rimMode);
  const kho = db.OxygenCache[0];
  return JSON.stringify([layout, seed, phase, rimMode, so.corridorWidth, so.cacheValue(kho, 'RestoreAmount'), so.cacheValue(kho, 'UseDuration')]);
};

// Beacon trong Cinder bật theo cửa. Map ngoài luôn bật.
function refreshBeacons(map) {
  for (const b of map.beacons) b.active = !b.requiresDoor || map.doors.some((d) => d.id === b.requiresDoor && d.open);
}

// Đưa một cảnh về lúc bắt đầu chuyến.
function resetScene(map) {
  for (const n of map.nodes) { n.done = false; n.known = false; }
  for (const d of map.creatures ?? []) d.mat = 0;
  for (const p of map.pockets ?? []) p.known = false;
  for (const b of map.beacons) b.known = false;
  for (const c of map.caches) c.used = false;
  for (const d of map.doors) { d.open = false; delete d.mo; }
  for (const n of map.nodes) if (n.maxDurability != null) n.durability = n.maxDurability;
  refreshBeacons(map);
}

// Cờ trạng thái chuyến nằm trên map, giữ lại khi dựng lại hình học.
function copyFlags(from, to) {
  for (const [list, flag] of [['nodes', 'done'], ['nodes', 'durability'], ['beacons', 'known'], ['caches', 'used'], ['portals', 'locked'], ['portals', 'lockedText']]) {
    for (const item of to[list]) {
      const old = from[list].find((i) => i.id === item.id);
      if (old && flag in old) item[flag] = old[flag];
    }
  }
}

function apNgay(ctx, map, ngay, pha) {
  const { lay = [], thay = [], roi = {}, doDang = {} } = ngay[map.scene] ?? {};
  const nodes = new Map(map.nodes.map((n) => [n.id, n]));
  for (const n of map.nodes) {
    n.done = lay.includes(n.id);
    n.known = !n.done && thay.includes(n.id);
    for (const [itemId, qty, x, z] of doDang[n.id] ?? []) {
      ctx.roiDauChuyen.push({ scene: map.scene, nguon: n.id, x, z, stack: { itemId, qty } });
    }
  }
  for (const [itemId, mon] of Object.entries(roi)) {
    for (const [nguon, qty, x, z] of mon) {
      const n = nodes.get(nguon);
      if (!n) continue;
      n.done = true;
      n.known = false;
      ctx.roiDauChuyen.push({ scene: map.scene, nguon, x, z, stack: { itemId, qty } });
    }
  }
  for (const c of map.caches) c.used = lay.includes(c.id);
  for (const b of map.beacons) b.known = thay.includes(b.id);
  for (const p of map.pockets ?? []) p.known = thay.includes(p.id);
  for (const d of map.creatures ?? []) d.mat = ngay[pha]?.[map.scene]?.[d.id] ?? 0;
}

function ghiNgay(ctx, scenes, pha) {
  const ngay = ctx.game.mapNgay;
  const dan = ngay[pha] = {};
  const tron = (v) => Math.round(v * 100) / 100;
  for (const map of Object.values(scenes)) {
    const lay = [...map.nodes.filter((n) => n.done && n.id !== 'BS-1:LOOT'), ...map.caches.filter((c) => c.used)];
    const thay = [...map.nodes.filter((n) => !n.done), ...map.beacons, ...(map.pockets ?? [])];
    const daLay = new Set(lay.map((n) => n.id));
    const conRoi = new Set();
    const roi = {};
    const doDang = {};
    for (const { scene, nguon, stack, x, z } of ctx.drops ?? []) {
      if (scene !== map.scene || !nguon || nguon === 'BS-1:LOOT') continue;
      if (daLay.has(nguon)) {
        conRoi.add(nguon);
        (roi[stack.itemId] ??= []).push([nguon, stack.qty, tron(x), tron(z)]);
      } else {
        (doDang[nguon] ??= []).push([stack.itemId, stack.qty, tron(x), tron(z)]);
      }
    }
    // Nguồn còn đồ rơi đã có mã trong roi nên chỉ ghi các nguồn hết đồ vào lay.
    ngay[map.scene] = { lay: [...daLay].filter((id) => !conRoi.has(id)), thay: thay.filter((n) => n.known).map((n) => n.id), roi, doDang };
    dan[map.scene] = Object.fromEntries((map.creatures ?? []).filter((d) => d.mat).map((d) => [d.id, d.mat]));
  }
}

export function init(ctx) {
  const db = loadMapData(ctx.data);
  let selected;
  let rimMode = rimData(db)?.enabled ? 'open' : 'wall'; // F4 đổi trong lúc chạy, không ghi vào dữ liệu
  let playContent = false; // hai cảnh đang dựng có độ bền, loot, hòm của chế độ Chơi
  let scenes;

  const returnPoint = () => {
    const enter = db.CinderEntrance[0];
    return { x: enter.ReturnPosition[0], z: enter.ReturnPosition[1], facingDeg: enter.ReturnFacingDeg };
  };
  const phaDan = () => selected.phase === 'NightExpedition' ? 'dem' : 'ngay';
  const startScene = () => (selected.layout === 'cinder' ? 'cinder' : 'wake');
  // Khoang neo còn hỏng thì chuyến nào cũng là map chuyến đầu, cùng bộ đồ (map.md 2.4.1).
  const seedDung = (seed) => (ctx.game && !ctx.game.rooms.KH04 ? SEED_DAU : Number(seed) >>> 0);
  const themDoChoi = (cac) => {
    addPlayContent(ctx, cac);
    if (!ctx.game.rooms.KH04 && cac.wake.seed === SEED_DAU) datChuyenDau(ctx, db, cac.wake);
  };
  const napNgay = () => {
    ctx.roiDauChuyen = [];
    if (ctx.game?.rooms.KH04 && selected.layout === 'seed') {
      const ngay = ctx.game.mapNgay ?? {};
      if (ngay.day !== ctx.game.day || ngay.seed !== selected.seed || ngay.ban !== BAN_GAME) ctx.game.mapNgay = {};
      for (const map of Object.values(scenes)) apNgay(ctx, map, ctx.game.mapNgay, phaDan());
    }
  };
  const select = (next) => {
    selected = next;
    xoaRia(ctx); // map mới, cảnh mới hay làm lại chuyến đều bắt đầu không bị cuốn
    const san = db.MapShape && sanCua.get(ctx);
    sanCua.delete(ctx); // một bản dựng chỉ dùng cho một chuyến
    const wake = san && san.khoa === khoaDung(ctx, db, selected, rimMode) ? san.viec.het() : buildOuter(ctx, db, selected, rimMode);
    if (selected.phase) wake.phase = selected.phase; // DayPhase đã dùng để rải, phát lại đưa vào map:request
    if (selected.layout === 'cinder') requireCinder(db);
    scenes = { wake, ...(hasCinder(db) && { cinder: buildCinder(db, wake) }) };
    playContent = !!ctx.game;
    if (playContent) themDoChoi(scenes);
    napNgay();
    ctx.map = scenes[startScene()];
    syncEdge(ctx, scenes.wake);
  };
  const loaded = () => ctx.events.emit('map:loaded', { id: ctx.map.id, hash: ctx.map.layoutHash });
  const mark = (list, id, flag) => {
    const item = ctx.map[list].find((i) => i.id === id);
    if (item) item[flag] = true;
  };

  select({ layout: 'fallback', seed: null });

  ctx.events.on('map:ghi-ngay', () => {
    Object.assign(ctx.game.mapNgay, { day: ctx.game.day, seed: selected.seed, ban: BAN_GAME });
    ghiNgay(ctx, scenes, phaDan());
  });
  ctx.events.on('node:done', ({ nodeId }) => mark('nodes', nodeId, 'done'));
  ctx.events.on('beacon:found', ({ beaconId }) => mark('beacons', beaconId, 'known'));
  ctx.events.on('oxygen:restore', ({ source, id }) => {
    if (source === 'cache') mark('caches', id, 'used');
  });
  // by 'socket': vừa kích nguồn, cửa mở dần ở step(). Còn lại là mở ngay.
  ctx.events.on('door:open', ({ id, by } = {}) => {
    const door = scenes.cinder?.doors.find((d) => d.id === id);
    if (!door || (by === 'socket' && (door.open || door.mo !== undefined))) return;
    if (by === 'socket') { door.mo = 0; return; }
    door.open = true;
    refreshBeacons(scenes.cinder);
  });
  // Chế độ Chơi: dụng cụ gõ vào node, về 0 thì node vỡ.
  ctx.events.on('node:damage', ({ nodeId, amount } = {}) => {
    const node = ctx.map.nodes.find((n) => n.id === nodeId);
    if (!ctx.game || !node || node.done || !(node.durability > 0)) return;
    node.durability = Math.max(0, node.durability - amount);
    if (node.durability === 0) ctx.events.emit('node:done', { nodeId });
  });
  ctx.events.on('portal:lock', ({ id, locked, text = null } = {}) => {
    for (const map of Object.values(scenes)) {
      for (const p of map.portals) if (p.id === id) Object.assign(p, { locked: !!locked, lockedText: locked ? text : null });
    }
  });
  ctx.events.on('boss:down', () => {
    const door = scenes.cinder?.doors.find((d) => d.id === 'D3');
    if (!door) return;
    door.open = true;
    refreshBeacons(scenes.cinder);
  });
  // Làm lại chuyến: cùng map đang chọn, từ cảnh bắt đầu. Chạy trước hazard và player vì map init trước.
  ctx.events.on('trip:reset', () => {
    for (const map of Object.values(scenes)) resetScene(map);
    napNgay();
    xoaRia(ctx);
    ctx.map = scenes[startScene()];
  });
  // Vào ra Cinder: chuyến vẫn chạy, không phát map:loaded.
  ctx.events.on('scene:request', ({ to } = {}) => {
    const from = ctx.map.scene;
    if (to === from || !Object.hasOwn(scenes, to)) return;
    if (ctx.game && ctx.map.portals.some((p) => p.to === to && p.locked)) return; // cổng đang khóa
    ctx.map = scenes[to];
    xoaRia(ctx);
    const at = to === 'cinder'
      ? { x: ctx.map.spawn.x, z: ctx.map.spawn.z, facingDeg: ctx.map.spawn.facingDeg }
      : returnPoint();
    ctx.events.emit('scene:changed', { from, to, ...at });
  });
  // Rời chế độ Chơi về màn mở đầu thì dựng lại map sạch cho Bay thử.
  ctx.events.on('game:changed', () => {
    if (ctx.game || !playContent) return;
    select({ ...selected, phase: undefined });
    loaded();
  });
  ctx.events.on('map:request', ({ layout = 'fallback', seed = null, phase } = {}) => {
    if (!LAYOUTS.has(layout)) return;
    select({ layout, seed: layout === 'seed' ? seedDung(seed) : null, phase: phase ?? DAY_PHASE[ctx.game?.phase] });
    loaded();
  });
  // Trạm báo trước seed của chuyến kế.
  ctx.events.on('map:soan', ({ seed } = {}) => {
    if (!db.MapShape) return;
    const toi = { layout: 'seed', seed: seedDung(seed), phase: DAY_PHASE[ctx.game?.phase] };
    if (!toi.phase) return; // pha không đi được
    const khoa = khoaDung(ctx, db, toi, rimMode);
    if (sanCua.get(ctx)?.khoa === khoa) return;
    const viec = tungPhan(dungDan(db, { id: toi.layout, seed: toi.seed, phase: toi.phase }, soDung(ctx, db, rimMode)));
    const san = { khoa, viec };
    sanCua.set(ctx, san);
    hang.xep(() => {
      if (sanCua.get(ctx) !== san) return false; // đã đi, hay đổi sang chuyến khác
      if (viec.tiep()) return true;
      ctx.events.emit('map:soan-xong', { map: viec.het() });
      return false;
    });
  });
  // Đổi rìa lúc đang chơi. Người ở ngoài map khi về 'wall' do module player đưa vào.
  ctx.events.on('rim:set', ({ mode } = {}) => {
    if ((mode !== 'open' && mode !== 'wall') || db.MapShape) return; // map có hình dáng chỉ có rìa mở
    const here = ctx.map === scenes.wake;
    rimMode = mode;
    scenes.wake = withRim(db, scenes.wake, mode);
    syncEdge(ctx, scenes.wake);
    if (here) ctx.map = scenes.wake;
  });
  ctx.events.on('params:changed', ({ key = '' } = {}) => {
    if (key === CALM_KEY) syncEdge(ctx, scenes.wake);
    if (!/^(ExtractionProfile\.CorridorWidth|OxygenCache\.)/.test(key)) return;
    const scene = ctx.map.scene;
    const old = scenes.wake;
    scenes.wake = buildOuter(ctx, db, selected, rimMode);
    if (ctx.game) themDoChoi({ wake: scenes.wake });
    copyFlags(old, scenes.wake);
    syncEdge(ctx, scenes.wake);
    ctx.map = scenes[scene];
  });
  loaded();
}

/** Cửa vừa kích nguồn: d.mo là số giây đã qua. Hai cánh trượt được nửa thì hết chặn (map.md, D1). */
export function step(ctx, dt) {
  if (ctx.game?.where === 'trip' && ctx.game.rooms.KH04 && ctx.player) {
    const { x, z } = ctx.player;
    const r = ctx.params?.['NavigationProfile.RevealRadius'];
    for (const n of ctx.map.nodes) {
      if (!n.done && !n.known && n.kind !== 'Loose' && Math.hypot(n.x - x, n.z - z) <= r) n.known = true;
    }
    const tam = ctx.data.MapPlace?.find((v) => v.MapPlaceID === 'POCKET-MOUTH')?.DiscoveryRadius;
    for (const p of ctx.map.pockets ?? []) {
      if (!p.known && p.mouths.some((m) => Math.hypot(m.x - x, m.z - z) <= tam)) p.known = true;
    }
  }
  const so = ctx.c1?.so?.PowerSocket?.c1;
  for (const d of ctx.map?.doors ?? []) {
    if (d.mo === undefined || truotCua(d, so) >= 1) continue;
    d.mo += dt;
    if (d.open || truotCua(d, so) < 0.5) continue;
    d.open = true;
    refreshBeacons(ctx.map);
  }
}

/** Phần hai cánh đã trượt, 0 tới 1. Cửa mở ngay hay chưa kích thì không trượt: 0. */
export const truotCua = (d, so) => (d.mo === undefined ? 0 : Math.max(0, Math.min(1, (d.mo - (so?.SlideDelay ?? 0)) / (so?.SlideDuration || 1e-6))));
