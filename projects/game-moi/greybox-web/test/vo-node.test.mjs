// Khoáng sản vỡ tản, trôi rồi tan (Lead 2026-12-25).
import { test, assert, gan } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { catManh, manhLuc, createVoNode } from '../src/render/vo-node.mjs';
import { createRng, hashSeed } from '../src/core/rng.mjs';
import { docCsv } from '../src/data/chuong-1.mjs';

const dong = docCsv(readFileSync(new URL('../../config/chuong-1/ThamSoDon.csv', import.meta.url), 'utf8')).filter((r) => r.Table === 'NodeBreakVisual');
const SO = Object.fromEntries(dong.map((r) => [r.Field, Number(r.Value)]));
const dienTich = (d) => Math.abs(d.reduce((s, [x, y], i) => { const [a, b] = d[(i + 1) % d.length]; return s + x * b - a * y; }, 0)) / 2;

test('cắt node: mảnh ghép khít thành đúng hình cũ, cùng mã node thì cùng kiểu cắt', () => {
  for (const id of ['a', 'b', 'c', 'd', 'e']) {
    for (const n of [SO.ShardCountMin, SO.ShardCountMax]) {
      const cat = () => catManh(createRng(hashSeed(0, id)), 200, 160, n);
      const m = cat();
      assert.equal(m.length, n);
      gan(m.reduce((s, o) => s + dienTich(o.diem), 0), 200 * 160, 1, `${id}: tổng diện tích`);
      assert.deepEqual(m, cat());
    }
  }
  assert.notDeepEqual(catManh(createRng(hashSeed(0, 'a')), 200, 160, 7), catManh(createRng(hashSeed(0, 'b')), 200, 160, 7));
});

test('đường đi của mảnh: khít lúc vỡ, bung nhanh rồi trôi chậm, mờ từ 1,5 giây, hết ở 4 giây', () => {
  const m = { bung: 1, troi: 0.15, quay: 0.2 };
  assert.deepEqual(manhLuc(0, m, SO, false), { xa: 0, xoay: 0, co: 1, mo: 1 });
  gan(manhLuc(0.3, m, SO, false).xa, 1, 1e-9);
  gan(manhLuc(1.3, m, SO, false).xa, 1.15, 1e-9);
  assert.deepEqual([1.5, 4].map((t) => manhLuc(t, m, SO, false).mo), [1, 0]);
  gan(manhLuc(4, m, SO, false).co, 0.7, 1e-9);
  assert.deepEqual([0, 0.5, 1].map((t) => manhLuc(t, m, SO, true)), [1, 0.5, 0].map((mo) => ({ xa: 0, xoay: 0, co: 1, mo })), 'giảm chuyển động thì đứng yên, tan trong 1 giây');
});

test('trần 40 mảnh: quá thì bỏ mảnh cũ nhất, tan hết hay đổi map thì dọn sạch', () => {
  const g = new Proxy({}, { get: () => () => {}, set: () => true });
  const ctx = { map: {}, c1: { so: { NodeBreakVisual: { c1: SO } } } };
  const vo = createVoNode({ ctx, makeCanvas: () => ({ getContext: () => g }), calm: () => false, itNhay: () => false });
  const cam = { scale: () => 1, toScreen: () => ({ x: 0, y: 0 }) };
  const them = (id) => vo.them({ id, x: 0, z: 0 }, { img: { width: 100, height: 100 }, unit: 0.5, lech: [0, 0] });
  for (let i = 0; i < 12; i++) { them(`n${i}`); assert.ok(vo.dem() <= SO.MaxShards); }
  assert.equal(vo.dem(), SO.MaxShards);
  vo.ve(g, cam, 10);
  vo.ve(g, cam, 13.9);
  assert.equal(vo.dem(), SO.MaxShards);
  vo.ve(g, cam, 14.1);
  assert.equal(vo.dem(), 0);
  them('x');
  ctx.map = {};
  vo.ve(g, cam, 15);
  assert.equal(vo.dem(), 0);
});
