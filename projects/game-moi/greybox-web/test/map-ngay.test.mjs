import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { khuTai } from '../src/map/vien.mjs';
import { vatTrenBanDo } from '../src/tools/logic.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };

async function mo(kho = game.khoBoNho()) {
  const { ctx, step } = await createWorld(DATA, { seed: 1 });
  if (kho.doc()) game.choiTiep(ctx, { kho });
  else game.choiMoi(ctx, { seed: 5, kho });
  const g = ctx.game;
  g.rooms.KH04 = true;
  g.milestones['C1.5'] = g.milestones['C1.8'] = 1;
  const phat = (ten, duLieu) => ctx.events.emit(ten, duLieu);
  const di = () => {
    assert.ok(game.xuatPhat(ctx).ok);
    step({});
    return ctx.map;
  };
  const ve = (state = 'extracted') => phat('trip:end', { state, exitKind: 'corridor' });
  return { ctx, g, kho, di, ve, step, phat };
}

test('20 thế giới, sáng chiều đêm cùng địa hình và nguồn đồ', async () => {
  const { ctx, phat } = await mo();
  for (let i = 1; i <= 20; i++) {
    const seed = game.seedChuyen(i, 3, true);
    const dung = (phase) => {
      phat('map:request', { layout: 'seed', seed, phase });
      const { solids, pockets, nodes, caches, hazards, beacons, sights } = ctx.map;
      return { solids, pockets, nodes, caches, hazards, beacons, sights };
    };
    const sang = dung('Morning');
    assert.deepEqual(dung('Afternoon'), sang, String(i));
    assert.deepEqual(dung('NightExpedition'), sang, String(i));
  }
});

test('bù hòm thiếu ở khu Gần và Giữa sau khi dời đồ vào ngách', async () => {
  const { ctx, phat } = await mo();
  phat('map:request', { layout: 'seed', seed: game.seedChuyen(117, 3, true), phase: 'Morning' });
  const { DepthTags, MinCount } = DATA.SpawnRules[0].RequiredNodes;
  const gan = ctx.map.nodes.filter((n) => DepthTags.includes(khuTai(ctx.map, n.x, n.z)?.id));
  for (const { ContentID, Count } of MinCount) {
    assert.ok(gan.filter((n) => n.contentId === ContentID).length >= Count, ContentID);
  }
});

test('về trạm giữ nguồn đã lấy, phần rơi, dấu và đàn. Thua và tải lại trả về đầu chuyến', async () => {
  const { ctx, g, kho, di, ve, phat, step } = await mo();
  const sang = di();
  const hom = sang.nodes.find((n) => n.kind === 'Container');
  const quang = sang.nodes.find((n) => n.kind === 'Node');
  const cache = sang.caches[0];
  const beacon = sang.beacons[0];
  const con = ctx.creatures[0];
  const danh = () => vatTrenBanDo(ctx).map((v) => v.id);
  Object.assign(ctx.player, { x: quang.x, z: quang.z });
  step({});
  phat('beacon:found', { beaconId: beacon.id });
  phat('node:done', { nodeId: hom.id });
  phat('oxygen:restore', { source: 'cache', id: cache.id });
  phat('creature:captured', { id: con.id });
  const roi = ctx.drops.filter((d) => d.nguon === hom.id);
  roi[0].x += 0.234567891234567;
  ctx.drops.push({ ...roi[0], nguon: null });
  ve();
  assert.equal(g.mapNgay.ngay.wake[con.groupId], 1);
  const chieu = di();
  assert.equal(chieu.seed, sang.seed);
  assert.ok(chieu.nodes.find((n) => n.id === hom.id).done);
  assert.ok(chieu.caches[0].used);
  assert.ok(!danh().includes(hom.id) && danh().includes(quang.id) && danh().includes(beacon.id));
  assert.ok(!ctx.creatures.some((c) => c.id === con.id));
  assert.deepEqual(ctx.drops.map((d) => [d.x, d.z, d.stack]), roi.map((d) => [Math.round(d.x * 100) / 100, Math.round(d.z * 100) / 100, d.stack]));
  phat('node:done', { nodeId: quang.id });
  ve('failed');
  assert.ok(!di().nodes.find((n) => n.id === quang.id).done);
  phat('node:done', { nodeId: quang.id });
  const lai = await mo(kho);
  lai.g.phase = 'afternoon';
  const map = lai.di();
  assert.ok(!map.nodes.find((n) => n.id === quang.id).done);
  assert.ok(map.nodes.find((n) => n.id === hom.id).done);
  lai.ve();
  assert.ok(game.ngu(lai.ctx).ok);
  assert.deepEqual(lai.g.mapNgay, {});
  assert.equal(lai.g.flags.notice, 'Sau một đêm, bãi vỡ đã trôi khác đi.');
  assert.notEqual(lai.di().seed, sang.seed);
});

test('Cinder và hai đàn riêng, trạng thái cả ngày dưới 10 KB', async () => {
  const { ctx, g, di, ve, phat } = await mo();
  g.flags.bossDown = true;
  const vao = () => phat('scene:request', { to: 'cinder' });
  const lay = () => {
    for (const n of ctx.map.nodes) if (!n.done) phat('node:done', { nodeId: n.id });
    for (const c of ctx.map.caches) phat('oxygen:restore', { source: 'cache', id: c.id });
    for (const c of ctx.creatures) phat('creature:captured', { id: c.id });
  };
  di();
  lay();
  vao();
  lay();
  ve();
  assert.ok(JSON.stringify(g.mapNgay.cinder).includes('BOX-C6'));
  assert.ok(!JSON.stringify(g.mapNgay.wake).includes('BOX-C6'));
  assert.ok(di().nodes.every((n) => n.done));
  assert.equal(ctx.creatures.length, 0);
  vao();
  assert.ok(ctx.map.nodes.every((n) => n.done));
  ve();
  di();
  assert.ok(ctx.creatures.length > 0);
  lay();
  vao();
  lay();
  ve();
  const so = Buffer.byteLength(JSON.stringify(g.mapNgay));
  assert.ok(so < 10240, String(so));
});

test('node khoan dở hồi độ bền, đồ rơi giữ mã nguồn và số lượng lớn', async () => {
  const { ctx, g, di, ve, phat } = await mo();
  const n = di().nodes.find((v) => v.maxDurability > 1);
  phat('node:damage', { nodeId: n.id, amount: 1 });
  assert.ok(n.durability < n.maxDurability && !n.done);
  ctx.drops.push({ scene: 'wake', nguon: n.id, stack: { itemId: 'RES-101', qty: 300 }, x: 12.3456, z: -7.891 });
  ve();
  assert.deepEqual(g.mapNgay.wake.doDang[n.id], [['RES-101', 300, 12.35, -7.89]]);
  const lai = di().nodes.find((v) => v.id === n.id);
  assert.equal(lai.durability, lai.maxDurability);
  assert.ok(!lai.done);
  const [d] = ctx.drops;
  assert.deepEqual([d.scene, d.nguon, d.stack.qty, d.x, d.z], ['wake', n.id, 300, 12.35, -7.89]);
});

test('khác ngày, seed hoặc bản game thì bỏ cả danh sách', async () => {
  const { g, di, ve, phat } = await mo();
  const map = di();
  phat('node:done', { nodeId: map.nodes[0].id });
  ve();
  assert.deepEqual([g.mapNgay.day, g.mapNgay.seed, g.mapNgay.ban], [g.day, map.seed, game.BAN_GAME]);
  for (const k of ['day', 'seed', 'ban']) {
    const cu = structuredClone(g);
    cu.mapNgay[k]++;
    assert.deepEqual(game.docBanLuu(JSON.stringify(cu)).mapNgay, {}, k);
  }
  g.mapNgay.ban++;
  assert.ok(!di().nodes[0].done);
  assert.deepEqual(g.mapNgay, {});
});

test('neo hỏng luôn có đủ đồ, ngủ không báo đổi map', async () => {
  const { g, ctx, di, ve, phat } = await mo();
  g.rooms.KH04 = false;
  const map = di();
  phat('node:done', { nodeId: map.nodes[0].id });
  ve();
  assert.deepEqual(g.mapNgay, {});
  assert.ok(!di().nodes[0].done);
  ve();
  game.ngu(ctx);
  assert.equal(g.flags.notice, undefined);
  assert.equal(di().seed, game.SEED_DAU);
});
