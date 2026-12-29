// Người chơi trong dòng cuốn ở rìa map mở (Dev 2): bay thật bằng module player.
// Mốc lấy từ map.rim.edge (viền cuốn, ngoài dải bay tự do) và map.bounds, không ghi số của dữ liệu.
import { test, assert, gan, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as params from '../src/params/index.mjs';
import * as map from '../src/map/index.mjs';
import * as player from '../src/player/index.mjs';
import { penetration } from '../src/player/collision.mjs';

const DT = 1 / 50;
const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');

async function tao() {
  const { ctx, step } = await createWorld(DATA, { seed: 1, modules: { params, map, player } });
  ctx.params['OxygenProfile.OxygenCapacity'] = 1e6;
  step({});
  ctx.player.oxygen = 1e6;
  // Chỉ giữ Rạn vụn: vách thật sát viền (va chạm ở đó test/ria.test.mjs đã kiểm) làm lệch đường bay của phép thử.
  ctx.map.solids = ctx.map.solids.filter((o) => o.id === 'shatterline');
  const cham = [];
  ctx.events.on('player:collide', ({ solidId }) => cham.push(solidId));
  return { ctx, step, cham };
}
const toi = (ctx, x, z) => ctx.events.emit('player:teleport', { x, z });
const ngoaiVien = (ctx) => {
  const { edge } = ctx.map.rim;
  const { x, z } = ctx.player;
  return Math.hypot(x - Math.max(edge.minX, Math.min(edge.maxX, x)), z - Math.max(edge.minZ, Math.min(edge.maxZ, z)));
};
const giua = (rim) => (rim.base.minX + rim.base.maxX) / 2;
const huong = (rim) => [
  ['nam', giua(rim), rim.base.minZ + 3, 0, -1],
  ['bắc', giua(rim), rim.base.maxZ - 3, 0, 1],
  ['tây nam', rim.base.minX + 3, rim.base.minZ + 3, -1, -1],
  ['tây bắc', rim.base.minX + 3, rim.base.maxZ - 3, -1, 1],
  ['đông nam', rim.base.maxX - 6, rim.base.minZ + 3, 1, -1],
];

for (const dash of [false, true]) {
  test(`giữ phím bay ra${dash ? ', Dash liên tục' : ''}: không chạm biên cứng, ra ngoài không quá 2 giây mỗi lần`, async () => {
    const { ctx, step, cham } = await tao();
    assert.equal(ctx.map.rim.mode, 'open');
    const cung = ctx.map.rim.edge.minX - ctx.map.bounds.minX;
    let xa = 0;
    let lau = 0;
    for (const [ten, x, z, moveX, moveZ] of huong(ctx.map.rim)) {
      toi(ctx, x, z);
      let lien = 0;
      let lanRa = 0;
      for (let i = 0; i < 40 / DT; i++) {
        step({ moveX, moveZ, dash });
        const d = ngoaiVien(ctx);
        assert.ok(d < cung, `${ten}: ra ${d.toFixed(1)} u`);
        xa = Math.max(xa, d);
        if (d > 0) { if (!lien) lanRa++; lien++; lau = Math.max(lau, lien * DT); } else lien = 0;
      }
      assert.ok(lanRa > 0, `${ten}: chưa ra tới viền thì phép thử không có nghĩa`);
    }
    assert.ok(!cham.some((id) => String(id).startsWith('bounds:')), 'chạm biên cứng');
    console.log(`    ra xa nhất ${xa.toFixed(2)} u (biên cứng ${cung}), ở ngoài lâu nhất ${lau.toFixed(2)} s`);
    assert.ok(lau <= 2, `ở ngoài ${lau.toFixed(2)} s`); // cổng K12 trong KIEN-TRUC.md
  });
}

test('dòng cuốn không trừ Oxy, Phanh trong dòng vẫn bị đưa vào', async () => {
  const { ctx, step } = await tao();
  const { edge, release } = ctx.map.rim;
  toi(ctx, giua(ctx.map.rim), edge.minZ + 0.5);
  step({});
  toi(ctx, giua(ctx.map.rim), edge.minZ - 1);
  const oxy = ctx.player.oxygen;
  step({});
  assert.ok(ctx.rimFlow.active && ctx.player.forceZ > 0, 'đẩy về phía map');
  const giay = 5;
  for (let i = 1; i < giay / DT; i++) step({});
  gan(oxy - ctx.player.oxygen, giay * Number(ctx.params['OxygenProfile.BaseConsumption']), 1e-3);
  assert.ok(ctx.player.z >= edge.minZ + release, `còn ở z ${ctx.player.z.toFixed(2)}`);
});

test('lực rìa tắt theo lucRia chứ không theo Deceleration của luồng', async () => {
  const { ctx, step } = await tao();
  const { edge, decel, push } = ctx.map.rim;
  toi(ctx, giua(ctx.map.rim), edge.minZ - 3);
  let i = 0;
  do step({}); while (ctx.rimFlow.active && ++i < 500);
  assert.ok(ctx.player.forceZ > 0);
  for (let k = 0; k < Math.ceil(push / decel / DT) + 1; k++) step({});
  assert.equal(ctx.player.forceZ, 0);
});

test('trần ExternalForceSpeedCap chỉ áp cho luồng H03, lực rìa cộng thêm ở ngoài trần', async () => {
  const { ctx, step } = await tao();
  const { edge, ramp } = ctx.map.rim;
  const tran = Number(ctx.params['PlayerMovement.ExternalForceSpeedCap']);
  toi(ctx, giua(ctx.map.rim), edge.minZ - 6);
  const x = giua(ctx.map.rim);
  ctx.hazards = [{ pushMode: 'flow', phase: 'active', startX: x - 5, startZ: edge.minZ - 4, endX: x + 5, endZ: edge.minZ - 4, width: 12, pushX: 0, pushZ: tran * 2 }];
  for (let i = 0; i < Math.ceil(ramp / 2 / DT); i++) step({});
  assert.ok(ctx.rimFlow.speed > 0);
  const f = ctx.rimFlow;
  gan(Math.hypot(ctx.player.forceX - f.x * f.speed, ctx.player.forceZ - f.z * f.speed), tran, 1e-6);
});

test('dịch chuyển và hết chuyến thì thôi cuốn', async () => {
  const { ctx, step } = await tao();
  const { base, edge } = ctx.map.rim;
  const cuon = () => {
    toi(ctx, giua(ctx.map.rim), edge.minZ - 3);
    for (let i = 0; i < 10; i++) step({});
    assert.ok(ctx.rimFlow.active);
  };
  cuon();
  toi(ctx, giua(ctx.map.rim), (base.minZ + base.maxZ) / 2);
  step({});
  assert.deepEqual([ctx.rimFlow.speed, ctx.player.forceZ], [0, 0]);
  cuon();
  ctx.player.oxygen = 0.001;
  step({});
  assert.equal(ctx.trip.state, 'failed');
  assert.equal(ctx.rimFlow.active, false);
});

test('đổi về tường lúc đang ở ngoài thì về chỗ trống trong map, đứng yên', async () => {
  const { ctx, step } = await tao();
  const { edge } = ctx.map.rim;
  toi(ctx, giua(ctx.map.rim), edge.minZ - 4);
  step({ moveZ: -1 });
  ctx.events.emit('rim:set', { mode: 'wall' });
  const p = ctx.player;
  assert.equal(ctx.map.rim.mode, 'wall');
  assert.equal(ctx.rimFlow.active, false);
  assert.ok(p.z >= ctx.map.bounds.minZ && p.z <= ctx.map.bounds.maxZ);
  assert.ok(penetration(ctx.map, p.x, p.z, p.radius) <= 0);
  assert.deepEqual([p.vx, p.vz], [0, 0]);
  step({});
  assert.deepEqual([p.vx, p.vz], [0, 0]);
});

// Sau khi nâng Thruster, người bay nhanh tới mức đè được dòng cuốn và bị ép đứng ở khe hẹp (x 73, biên bắc, seed 2).
// map.rim.inputFactor hãm phím lại. Giữ nguyên mọi vách, quét góc như test/ria.test.mjs nhưng bay bằng module player.
for (const tocDo of [7.5, 8]) {
  test(`bay ${String(tocDo).replace('.', ',')} u/s quanh khe x = 73 biên bắc: đang bị cuốn không bị ép đứng quá 0,5 giây, không bị cuốn liền quá 2 giây`, async () => {
    const { ctx, step } = await createWorld(DATA, { seed: 1, modules: { params, map, player } });
    ctx.events.emit('map:request', { layout: 'seed', seed: 2 });
    step({});
    ctx.params['OxygenProfile.OxygenCapacity'] = 1e6;
    ctx.params['PlayerMovement.MaxMoveSpeed'] = tocDo;
    ctx.events.emit('trip:reset', {});
    step({});
    const { base } = ctx.map.rim;
    // Chỗ trống gần nhất còn trong vùng gốc.
    const choDung = (x, z) => {
      for (let v = 0; v < 40; v++) {
        for (let k = 0; k < 24; k++) {
          const p = { x: x + Math.cos((k / 24) * Math.PI * 2) * v * 0.2, z: z + Math.sin((k / 24) * Math.PI * 2) * v * 0.2 };
          if (p.z <= base.maxZ && penetration(ctx.map, p.x, p.z, ctx.player.radius) <= 0) return p;
        }
      }
      return null;
    };
    const ket = [];
    let cuon = 0;
    let lienMax = 0; // cổng K12 trong KIEN-TRUC.md
    let oDau = '';
    for (const dash of [false, true]) {
      for (let x = 70; x <= 76; x += 0.5) {
        for (let a = 10; a <= 170; a += 10) {
          const cho = choDung(x, base.maxZ - 1);
          if (!cho) continue;
          ctx.player.oxygen = 1e6;
          toi(ctx, cho.x, cho.z);
          let dung = 0;
          let lien = 0;
          let lau = 0;
          for (let i = 0; i < 6 / DT; i++) {
            const truoc = { x: ctx.player.x, z: ctx.player.z };
            step({ moveX: Math.cos((a * Math.PI) / 180), moveZ: Math.sin((a * Math.PI) / 180), dash });
            const yen = Math.hypot(ctx.player.x - truoc.x, ctx.player.z - truoc.z) < DT * 0.2;
            if (ctx.rimFlow.active) cuon++;
            lien = ctx.rimFlow.active ? lien + DT : 0;
            if (lien > lienMax) { lienMax = lien; oDau = `x ${x}, góc ${a}${dash ? ', Dash' : ''}`; }
            dung = ctx.rimFlow.active && yen ? dung + DT : 0;
            lau = Math.max(lau, dung);
          }
          if (lau > 0.5) ket.push(`x ${x}, góc ${a}${dash ? ', Dash' : ''}: đứng ${lau.toFixed(1)} s`);
        }
      }
    }
    assert.ok(cuon > 0, 'chưa tới viền thì phép thử không có nghĩa');
    assert.deepEqual(ket.slice(0, 5), [], `${ket.length} ca kẹt`);
    console.log(`    bị cuốn liền lâu nhất ${lienMax.toFixed(2)} s (${oDau})`);
    assert.ok(lienMax <= 2, `${oDau}: bị cuốn liền ${lienMax.toFixed(2)} s`);
  });
}

test('đang bị cuốn thì phím bay yếu đi theo inputFactor, ngoài dòng và Dash giữ nguyên', async () => {
  const { ctx, step } = await tao();
  const { base, edge, inputFactor } = ctx.map.rim;
  assert.ok(inputFactor > 0 && inputFactor < 1);
  const tocTa = () => ctx.player.vx - ctx.player.forceX;
  toi(ctx, giua(ctx.map.rim), (base.minZ + base.maxZ) / 2);
  for (let i = 0; i < 3 / DT; i++) step({ moveX: 1 });
  const du = tocTa();
  toi(ctx, giua(ctx.map.rim), edge.minZ - 6);
  for (let i = 0; i < 10; i++) step({});
  assert.ok(ctx.rimFlow.active);
  let max = 0;
  for (let i = 0; i < 20 && ctx.rimFlow.active; i++) { step({ moveX: 1 }); max = Math.max(max, tocTa()); }
  assert.ok(max <= du * inputFactor + 1e-6, `${max.toFixed(2)} so với ${du.toFixed(2)}`);
});

// Khoảng bay tự do ngoài viền (KIEN-TRUC.md): kéo được 0 đến 20 u ở bảng F8.
const datDai = (ctx, v) => {
  ctx.params['OpenRim.CalmWidth'] = v;
  ctx.events.emit('params:changed', { key: 'OpenRim.CalmWidth', to: v });
};
const tocPhim = (ctx) => Math.hypot(ctx.player.vx - ctx.player.forceX, ctx.player.vz - ctx.player.forceZ);
for (const dai of [0, 8, 20]) {
  test(`dải tự do ${dai} u ở 6, 7,5 và 8 u/s, có và không Dash: trong dải đủ lực, qua dải mới bị cuốn, không chạm biên cứng`, async () => {
    const { ctx, step } = await tao();
    datDai(ctx, dai);
    step({});
    const { base, edge } = ctx.map.rim;
    gan(base.minZ - edge.minZ, dai, 1e-9);
    const cung = edge.minX - ctx.map.bounds.minX;
    const [mx, mz] = [giua(ctx.map.rim), (base.minZ + base.maxZ) / 2];
    const cheo = Math.SQRT1_2;
    const ca = [
      ['bắc', mx, base.maxZ - 6, 0, 1], ['nam', mx, base.minZ + 6, 0, -1], ['tây', base.minX + 6, mz, -1, 0],
      ['góc tây nam', base.minX + 6, base.minZ + 6, -cheo, -cheo],
    ];
    let xa = 0;
    let lau = 0;
    for (const tocDo of [6, 7.5, 8]) {
      ctx.params['PlayerMovement.MaxMoveSpeed'] = tocDo;
      for (const dash of [false, true]) {
        for (const [ten, x, z, mx1, mz1] of ca) {
          const cho = `${ten}, ${tocDo} u/s${dash ? ', Dash' : ''}`;
          ctx.player.oxygen = 1e6;
          toi(ctx, x, z);
          let lien = 0;
          let cuon = false;
          let trongDai = 0;
          for (let i = 0; i < 12 / DT; i++) {
            const truoc = ngoaiVien(ctx);
            const ngoaiGoc = ctx.player.x < base.minX || ctx.player.z < base.minZ || ctx.player.z > base.maxZ;
            step({ moveX: mx1, moveZ: mz1, dash });
            cuon ||= ctx.rimFlow.active;
            // Trước khi ra quá viền lần đầu: không lực, phím đủ lực cả khi đã qua vùng gốc.
            if (!cuon && truoc === 0 && ngoaiGoc) {
              trongDai++;
              assert.ok(tocPhim(ctx) >= tocDo - 1e-6, `${cho}: trong dải còn ${tocPhim(ctx).toFixed(2)} u/s`);
            }
            if (ngoaiVien(ctx) === 0 && !cuon) assert.ok(Math.hypot(ctx.player.forceX, ctx.player.forceZ) < 1e-9, `${cho}: trong dải có lực`);
            lien = ctx.rimFlow.active ? lien + DT : 0;
            lau = Math.max(lau, lien);
            xa = Math.max(xa, ngoaiVien(ctx));
          }
          assert.ok(cuon, `${cho}: chưa chạm viền`);
          if (dai > 0) assert.ok(trongDai * DT * 8 * 3 >= dai, `${cho}: chưa đo được trong dải`);
          for (let i = 0; i < 3 / DT; i++) step({});
          assert.equal(ctx.rimFlow.active, false, cho);
          assert.equal(ngoaiVien(ctx), 0, `${cho}: chưa vào lại`);
        }
      }
    }
    console.log(`    dải ${dai} u: quá viền nhiều nhất ${xa.toFixed(2)} u (biên cứng ${cung}), bị cuốn liền lâu nhất ${lau.toFixed(2)} s`);
    assert.ok(xa < cung, `chạm biên cứng: ${xa.toFixed(2)}`);
    assert.ok(lau <= 2, `bị cuốn liền ${lau.toFixed(2)} s`);
  });
}

test('đổi CalmWidth khi đang ở ngoài: thu dải thì bị cuốn vào, nới dải thì thôi cuốn và bay đủ lực', async () => {
  const { ctx, step } = await tao();
  datDai(ctx, 20);
  step({});
  const { base } = ctx.map.rim;
  toi(ctx, giua(ctx.map.rim), base.minZ - 15);
  for (let i = 0; i < 25; i++) step({});
  assert.equal(ctx.rimFlow.active, false, 'trong dải 20 u thì đứng yên được');
  for (const hep of [8, 0]) {
    datDai(ctx, hep);
    step({});
    assert.ok(ctx.rimFlow.active, `thu còn ${hep} u phải cuốn`);
    let i = 0;
    while (ctx.rimFlow.active && i++ < 3 / DT) step({ moveZ: -1 });
    assert.ok(i * DT <= 2, `thu còn ${hep} u: cuốn ${(i * DT).toFixed(2)} s`);
    for (let j = 0; j < 1 / DT; j++) step({});
    assert.equal(ngoaiVien(ctx), 0, `thu còn ${hep} u: chưa vào lại`);
    datDai(ctx, 20);
    toi(ctx, giua(ctx.map.rim), base.minZ - 15);
    step({});
  }
  datDai(ctx, 0);
  step({});
  assert.ok(ctx.rimFlow.active);
  for (let i = 0; i < 10; i++) step({});
  datDai(ctx, 20);
  step({});
  assert.equal(ctx.rimFlow.active, false, 'nới dải ra thì thôi cuốn ngay');
  for (let i = 0; i < 1 / DT; i++) step({ moveX: 1 });
  gan(tocPhim(ctx), ctx.params['PlayerMovement.MaxMoveSpeed'], 1e-6);
});

test('GD-172: trong dòng cuốn mà thả tay thì giảm tốc Deceleration, không hãm 16', async () => {
  const { ctx, step } = await tao();
  toi(ctx, giua(ctx.map.rim), ctx.map.rim.base.minZ + 3);
  let v = 0;
  // Bay ra cho tới khi dòng cuốn đủ lực, để phần lực ngoài không đổi giữa hai bước đo.
  const du = () => ctx.rimFlow.active && ctx.rimFlow.speed >= ctx.map.rim.push - 1e-9;
  for (let i = 0; i < 20 / DT && !du(); i++) step({ moveZ: -1 });
  assert.ok(du(), 'dòng cuốn chưa đủ lực');
  v = ctx.player.vz;
  step({});
  step({});
  // Bước đầu còn đọc lực của bước trước, nên đo hai bước. Dòng đã đủ lực nên chỉ phần tự bay đổi.
  gan(Math.abs(ctx.player.vz - v), 2 * ctx.params['PlayerMovement.Deceleration'] * DT, 1e-6);
});
