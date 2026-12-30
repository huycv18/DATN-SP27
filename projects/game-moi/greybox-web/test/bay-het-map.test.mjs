// Bay bằng phím từ cửa khí tới sát Rạn vụn rồi về, đủ hazard, Driftlife và Oxy, trên greybox-map.json thật.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { taoBot } from './bot.mjs';
import { nearestFree, penetration } from '../src/player/collision.mjs';

const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');
const CUA_KHI = 36; // z của cửa khí

async function bay(seed, dichZ) {
  const w = await createWorld(DATA, { seed });
  const { ctx } = w;
  w.step({});
  ctx.events.emit('map:request', { layout: 'seed', seed });
  const { toi } = taoBot(w);
  let trung = 0;
  ctx.events.on('hazard:hit', () => { trung++; });
  const ket = [];
  let dung = 0;
  const theoDoi = () => {
    const p = ctx.player;
    dung = Math.hypot(p.vx, p.vz) < 0.5 ? dung + 1 : 0;
    if (dung === 100) ket.push(`${p.x.toFixed(1)}, ${p.z.toFixed(1)}`); // đứng yên 2 giây
    return false;
  };
  const chang = (x, z) => {
    const tu = ctx.tick;
    assert.ok(toi(x, z, { r: 2, han: 120, xong: theoDoi }), `seed ${seed}: không tới được ${x}, ${z}, đang ở ${ctx.player.x.toFixed(1)}, ${ctx.player.z.toFixed(1)}`);
    return (ctx.tick - tu) / 50;
  };
  chang(1, CUA_KHI);
  // Map ghép có thể đặt vật cản đúng chỗ đích, khi đó lấy điểm trống gần nhất.
  let [x, z] = [ctx.map.rim.base.maxX - 3, dichZ];
  if (penetration(ctx.map, x, z, 1)) ({ x, z } = nearestFree(ctx.map, x, z, 1));
  const di = chang(x, z);
  const ve = chang(ctx.map.corridor.maxX - 1, CUA_KHI);
  return { x, z, di, ve, ket, trung, oxy: ctx.player.oxygen };
}

test('3 seed: bay tới sát Rạn vụn ở phía nam, giữa, phía bắc rồi về, không kẹt', async () => {
  for (const seed of [1, 2, 3]) {
    for (const dichZ of [-36, CUA_KHI, 132]) {
      const { x, z, di, ve, ket, trung, oxy } = await bay(seed, dichZ);
      console.log(`            seed ${seed}, tới ${x.toFixed(0)}, ${z.toFixed(0)}: đi ${di.toFixed(1)} s, về ${ve.toFixed(1)} s, trúng hazard ${trung}, còn ${oxy.toFixed(0)} Oxy`);
      assert.deepEqual(ket, [], `seed ${seed}, z ${z}: đứng yên 2 giây`);
      const han = Math.hypot(x, z - CUA_KHI) / 6 * 1.4; // 6 u/s, vòng tránh thêm tối đa 40%
      assert.ok(di < han && ve < han, `seed ${seed}, z ${z}: đi ${di} s, về ${ve} s`);
    }
  }
});

test('Cửa khí còn một trụ (trụ mép dưới nhường chỗ cho cửa tròn): bay thẳng qua không chạm, tì vào trụ từ 8 hướng vẫn trượt qua', async () => {
  const w = await createWorld(DATA, { seed: 1 });
  const { ctx } = w;
  w.step({});
  ctx.events.emit('map:request', { layout: 'seed', seed: 1 });
  const tru = ctx.map.solids.filter((s) => s.id.startsWith('LM-AIRLOCK:')).sort((a, b) => a.z - b.z);
  assert.equal(tru.length, 1);
  assert.ok(tru[0].z - tru[0].d / 2 - CUA_KHI >= 2 - 1e-9, 'trụ còn lại đứng cách trục cửa khí 2 u');
  assert.ok(tru.every((t) => t.x - t.w / 2 >= ctx.map.corridor.maxX - 1e-9), 'trụ không được lấn vào Corridor');
  const bay = (x, z, moveX, moveZ, giay) => {
    ctx.events.emit('player:teleport', { x, z });
    w.step({});
    let sau = 0;
    for (let n = 0; n < giay * 50; n++) {
      w.step({ moveX, moveZ });
      sau = Math.max(sau, penetration(ctx.map, ctx.player.x, ctx.player.z, ctx.params['PlayerExtra.BodyRadius']));
    }
    return sau;
  };
  for (const chieu of [-1, 1]) { // vào Corridor, rồi ra
    bay(-chieu * 3, CUA_KHI, chieu, 0, 1.25);
    assert.ok(ctx.player.x * chieu > 1.5 && Math.abs(ctx.player.z - CUA_KHI) < 0.01, `bay thẳng qua cửa bị cản, đang ở ${ctx.player.x}, ${ctx.player.z}`);
  }
  for (const t of tru) for (let k = 0; k < 8; k++) {
    const [a, lech] = [(k * Math.PI) / 4, Math.PI / 9]; // nhắm lệch 20 độ như người bay vội
    const sau = bay(t.x + 3 * Math.cos(a), t.z + 3 * Math.sin(a), -Math.cos(a + lech), -Math.sin(a + lech), 2);
    const qua = (ctx.player.x - t.x) * Math.cos(a) + (ctx.player.z - t.z) * Math.sin(a);
    assert.ok(qua < 0 && sau < 0.05, `trụ ${t.id}, hướng ${k * 45} độ: ${qua < 0 ? `lún ${sau}` : 'kẹt lại'}`);
  }
});
