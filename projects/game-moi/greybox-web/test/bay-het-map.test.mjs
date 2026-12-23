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
    for (const dichZ of [12, CUA_KHI, 84]) {
      const { x, z, di, ve, ket, trung, oxy } = await bay(seed, dichZ);
      console.log(`            seed ${seed}, tới ${x.toFixed(0)}, ${z.toFixed(0)}: đi ${di.toFixed(1)} s, về ${ve.toFixed(1)} s, trúng hazard ${trung}, còn ${oxy.toFixed(0)} Oxy`);
      assert.deepEqual(ket, [], `seed ${seed}, z ${z}: đứng yên 2 giây`);
      assert.ok(di < 60 && ve < 60, `seed ${seed}, z ${z}: đi ${di} s, về ${ve} s`);
    }
  }
});
