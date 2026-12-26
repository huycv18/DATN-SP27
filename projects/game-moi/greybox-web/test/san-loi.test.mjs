// Săn lỗi trên đúng dữ liệu game đang chạy (có MapShape): các phép kiểm khác chạy bản đồ đóng băng, lỗi của bản đồ thật lọt qua.
// Săn rộng hơn: nhiều seed hơn trong diSan() của soat.mjs, chạy tay.
import { test, assert } from './khung.mjs';
import { diSan, taoSoat } from './soat.mjs';
import { createEvents } from '../src/core/events.mjs';

test('dữ liệu thật: sáng, đêm và Cinder đi săn không số hỏng, không trùng mã, không kẹt, không vật ngoài viền, không sự kiện dồn', async () => {
  const soat = taoSoat();
  const warn = [];
  const goc = [console.warn, console.error];
  console.warn = console.error = (...a) => warn.push(a.join(' '));
  let hut;
  try {
    ({ hut } = await diSan(1, { soat, chuyen: [['morning'], ['evening'], ['morning', 'cinder']], soDan: 2, ban: 100, cho: 250, nhat: false }));
  } finally { [console.warn, console.error] = goc; }
  assert.deepEqual([...soat.loi].map(([loai, v]) => `${loai} x${v.n}: ${v.dau}`), []);
  assert.deepEqual(hut, []);
  assert.deepEqual(warn, []);
});

test('phép soát bắt được: trùng mã, số hỏng, sự kiện dồn', () => {
  const soat = taoSoat();
  const rong = { scene: 'wake', solids: [], nodes: [], beacons: [], bounds: { minX: -9, maxX: 9, minZ: -9, maxZ: 9 } };
  const ctx = { tick: 0, events: createEvents(), map: rong, player: { x: 0, z: 0, vx: NaN, vz: 0, oxygen: 1 }, creatures: [{ id: 'a', x: 0, z: 0, hp: 1 }, { id: 'a', x: 0, z: 0, hp: 1 }] };
  const w = { ctx, step() {} };
  soat.gan(w);
  w.step({});
  for (let k = 0; k < 20; k++) ctx.events.emit('player:collide', { id: 'x' });
  assert.deepEqual([...soat.loi.keys()].sort(), ['số hỏng player.vx', 'sự kiện dồn player:collide', 'trùng mã sinh vật']);
});
