// GD-211, T39: bơm Oxy bằng tay.
import { readFileSync } from 'node:fs';
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };
const CU = readFileSync(new URL('./du-lieu/luu/2026-12-23-giua-chuong.json', import.meta.url), 'utf8');
const mo = async (chu = CU) => {
  const { ctx } = await createWorld(DATA, { seed: 1 });
  const kho = game.khoBoNho(chu);
  assert.equal(game.choiTiep(ctx, { kho }).ok, true);
  return { ctx, kho };
};
const ve = (ctx, state, oxy) => { ctx.player.oxygen = oxy ?? ctx.player.oxygen; ctx.events.emit('trip:end', { state, exitKind: state }); };

test('bản lưu cũ thiếu số Oxy là đầy, số hỏng cũng vậy', async () => {
  const { ctx } = await mo();
  assert.deepEqual([ctx.game.oxy, game.oxyPhan(ctx)], [null, 1]);
  assert.equal(game.docBanLuu(JSON.stringify({ ...JSON.parse(CU), oxy: 'x' })).oxy, null);
});

test('thua chuyến thì bình 0, giữ 2 giây thì đầy, bơm dở thì còn trong bản lưu', async () => {
  const { ctx, kho } = await mo();
  assert.equal(game.xuatPhat(ctx).ok, true);
  ve(ctx, 'failed', 0);
  assert.equal(ctx.game.oxy, 0);
  game.bomOxy(ctx, 0.5);
  game.ghiLuu(ctx);
  assert.equal((await mo(kho.doc())).ctx.game.oxy, ctx.game.oxy);
  assert.ok(Math.abs(game.oxyPhan(ctx) - 0.25) < 1e-9);
  game.bomOxy(ctx, 1.5);
  assert.equal(ctx.game.oxy, null);
});

test('về được thì giữ số còn lại, ra lại bằng xuatPhat vẫn chạy', async () => {
  const { ctx } = await mo();
  game.xuatPhat(ctx);
  ve(ctx, 'extracted', 100);
  assert.equal(ctx.game.oxy, 100);
  Object.assign(ctx.game, { phase: 'morning', pendingKeep: null });
  assert.equal(game.xuatPhat(ctx).ok, true);
  assert.equal(ctx.game.oxy, null);
});

test('trong trạm: đứng ở chỗ bơm, giữ E thì bơm, đầy thì hết lời nhắc', async () => {
  const tram = await import('../src/tram/index.mjs');
  const { emptyInput } = await import('../src/core/world.mjs');
  const { ctx } = await mo();
  ctx.game.oxy = 0;
  const buoc = (them = {}, n = 1) => { for (let i = 0; i < n; i++) { ctx.input = { ...emptyInput(), ...them }; ctx.tick++; tram.step(ctx, 1 / 60); } };
  ctx.events.emit('trip:end', {});
  ctx.game.oxy = 0; // trip:end ở trên chỉ để đứng ở Cửa khí
  buoc();
  Object.assign(ctx.tram, tram.tuTranh(...tram.BOM), { duong: [] });
  buoc();
  assert.equal(ctx.tram.prompt?.id, 'bom');
  buoc({ interactHeld: true }, 60);
  assert.ok(Math.abs(game.oxyPhan(ctx) - 0.5) < 0.02, `giữ 1 giây được ${game.oxyPhan(ctx)}`);
  buoc({ interactHeld: true }, 70);
  assert.equal(ctx.game.oxy, null);
  assert.notEqual(ctx.tram.prompt?.id, 'bom');
});
