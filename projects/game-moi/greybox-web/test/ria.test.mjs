// Rìa map mở (GD-095) của Dev 3: lucRia, biên cứng theo chế độ, rim:set. Mọi mốc so với trường trong JSON.
import { test, assert, gan, docJson, busGia, khoaNgauNhien } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import { lucRia, xoaRia } from '../src/map/ria.mjs';
import { penetration, sweep } from '../src/player/collision.mjs';

const DT = 0.02;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const O = data.MapBounds.OpenRim;
const [bx0, bz0] = O.BaseArea.Min;
const [bx1, bz1] = O.BaseArea.Max;
const R = data.PlayerExtra[0].BodyRadius;
const SPEED = data.PlayerMovement[0].MaxMoveSpeed;
const DASH = data.DashProfile[0];

// calm là khoảng bay tự do đang dùng. Mặc định 0 để viền cuốn trùng BaseArea, sát các vách ở mép map.
const KEY = 'OpenRim.CalmWidth';
const world = (d = data, calm = 0) => {
  const ctx = { data: d, events: busGia(), player: { x: 50, z: 36 }, trip: null, params: calm === null ? {} : { [KEY]: calm } };
  map.init(ctx);
  return ctx;
};
const noRim = () => {
  const d = structuredClone(data);
  delete d.MapBounds.OpenRim;
  return d;
};
const at = (ctx, x, z) => { Object.assign(ctx.player, { x, z }); return lucRia(ctx, DT); };
const speed = (f) => Math.hypot(f.x, f.z);
const outside = (p) => Math.hypot(Math.max(bx0 - p.x, 0, p.x - bx1), Math.max(bz0 - p.z, 0, p.z - bz1));
const depth = (p) => Math.min(p.x - bx0, p.z - bz0, bz1 - p.z);

test('lucRia: tới viền là cuốn, lên đủ lực trong RampTime, sâu ReleaseDepth thì tắt dần', () => {
  const ctx = world();
  assert.deepEqual(at(ctx, 50, 36), { x: 0, z: 0 });
  assert.equal(ctx.rimFlow.active, false);
  assert.deepEqual(at(ctx, 50, bz0 + 0.05), { x: 0, z: 0 }, 'sát viền từ phía trong chưa bị cuốn');
  const first = at(ctx, 50, bz0 - 0.1);
  assert.equal(ctx.rimFlow.active, true);
  gan(first.z, (O.PushSpeed * DT) / O.RampTime, 1e-9, 'bước đầu');
  gan(first.x, 0, 1e-9);
  let f;
  for (let i = 0; i < Math.ceil(O.RampTime / DT); i++) f = at(ctx, 50, bz0 - 0.1);
  gan(f.z, O.PushSpeed, 1e-9, 'đủ lực');
  // Lệch ngang khỏi chỗ vừa ra thì kéo về đúng khe đó, không quá SideRatio.
  const side = at(ctx, 50 + O.SideDeadZone * 3, bz0 - 1);
  assert.ok(side.x < 0 && side.z > 0);
  gan(Math.abs(side.x) / speed(side), O.SideRatio, 1e-9, 'tỷ lệ kéo ngang');
  // Vào sâu chưa tới ReleaseDepth thì vẫn cuốn, tới nơi thì tắt và giảm dần theo ReleaseDeceleration.
  at(ctx, 50, bz0 + O.ReleaseDepth - 0.1);
  assert.equal(ctx.rimFlow.active, true);
  let last = speed(at(ctx, 50, bz0 + O.ReleaseDepth));
  assert.equal(ctx.rimFlow.active, false);
  gan(last, O.PushSpeed - O.ReleaseDeceleration * DT, 1e-9, 'bước tắt đầu');
  for (let i = 0; i < 100 && last > 0; i++) last = speed(at(ctx, 50, bz0 + O.ReleaseDepth + 1));
  assert.equal(last, 0);
});

test('bị cuốn lại lúc dòng còn dư thì không tụt lực, xoaRia xóa sạch', () => {
  const ctx = world();
  at(ctx, 50, bz1 - 0.1);
  for (let i = 0; i < 40; i++) at(ctx, 50, bz1 + 0.5);
  at(ctx, 50, bz1 - O.ReleaseDepth - 0.1);
  const left = ctx.rimFlow.speed;
  assert.ok(left > 0 && !ctx.rimFlow.active);
  assert.ok(speed(at(ctx, 50, bz1 + 0.1)) >= left - 1e-9);
  xoaRia(ctx);
  assert.deepEqual(ctx.rimFlow, { active: false, x: 0, z: 0, speed: 0 });
  // Dịch ra ngoài mà chưa từng ở trong: lấy điểm gần nhất của vùng gốc làm chỗ vừa ra.
  const f = at(ctx, 80, bz1 + 3);
  assert.ok(ctx.rimFlow.active && f.z < 0);
  gan(f.x, 0, 1e-9);
});

test('rìa mở: bỏ tường tàng hình, biên cứng theo HardLimitDistance, khung map giữ cho minimap', () => {
  const m = world().map;
  const H = O.HardLimitDistance;
  assert.equal(m.rim.mode, 'open');
  assert.ok(m.solids.every((s) => s.kind !== 'Invisible'));
  assert.deepEqual(m.bounds, { minX: bx0 - H, maxX: O.Shatterline.Max[0], minZ: bz0 - H, maxZ: bz1 + H });
  assert.deepEqual(m.rim.bounds, { minX: -6, maxX: 240, minZ: 0, maxZ: 96 });
  assert.equal(m.rim.maxSpeed, O.PushSpeed);
  assert.equal(m.rim.decor.margin, O.DecorMargin);
  assert.equal(m.rim.decor.coverage.length, O.DebrisCoverage.length);
  assert.equal(m.rim.decor.streak.per100, O.FlowStreak.CountPer100SquareU);
  const east = m.solids.find((s) => s.id === 'shatterline');
  assert.deepEqual([east.z - east.d / 2, east.z + east.d / 2], [O.Shatterline.Min[1], O.Shatterline.Max[1]]);
  assert.ok(m.solids.some((s) => s.id === 'station-hull'));
  for (const [x, z] of [[50, bz0 - H / 2], [50, bz1 + H / 2], [bx0 - H / 2, 10]]) assert.equal(penetration(m, x, z, R), 0, `${x},${z}`);
});

// Bay bằng va chạm thật: phím (ix, iz) dài 1 hoặc 0, Dash mỗi khi hồi, cộng lực rìa.
// Đang bị cuốn thì phím nhân inputFactor như module bay, Dash giữ nguyên.
function fly(ctx, pos, input, seconds, each, { speed: fast = SPEED, dash = true, factor = ctx.map.rim.inputFactor } = {}) {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    Object.assign(ctx.player, pos);
    const k = ctx.rimFlow.active ? factor : 1;
    const f = lucRia(ctx, DT);
    const dashing = dash && i % Math.round(DASH.DashCooldown / DT) < Math.round(DASH.DashDuration / DT);
    const v = dashing ? DASH.DashSpeed : fast * k;
    const from = { ...pos };
    sweep(ctx.map, pos, { x: (input[0] * v + f.x) * DT, z: (input[1] * v + f.z) * DT }, R, { cornerCorrection: 0.1, wallSlide: 1 }, []);
    each?.(from, pos, i);
  }
}
// Chỗ đứng trống gần nhất mà vẫn trong vùng gốc: người chơi thật chỉ ra ngoài từ bên trong.
function start(ctx, x, z) {
  for (let ring = 0; ring < 40; ring++) {
    for (let k = 0; k < 24; k++) {
      const p = { x: x + Math.cos((k / 24) * Math.PI * 2) * ring * 0.2, z: z + Math.sin((k / 24) * Math.PI * 2) * ring * 0.2 };
      if (depth(p) >= 0 && p.x <= bx1 - R && penetration(ctx.map, p.x, p.z, R) <= 0) return p;
    }
  }
  return null;
}
const unit = (x, z) => [x / Math.hypot(x, z), z / Math.hypot(x, z)];

test('giữ phím ra ngoài ở bốn góc và giữa ba cạnh: đều bị đưa vào, không tới biên cứng, chạy lại y hệt', async () => {
  const [mx, mz] = [(bx0 + bx1) / 2, (bz0 + bz1) / 2];
  const cases = [
    [bx0 + 2, bz0 + 2, -1, -1], [bx0 + 2, bz1 - 2, -1, 1], [bx1 - 2, bz0 + 2, 1, -1], [bx1 - 2, bz1 - 2, 1, 1],
    [mx, bz0 + 2, 0, -1], [mx, bz1 - 2, 0, 1], [bx0 + 2, mz, -1, 0],
  ];
  // Chỉ giữ Rạn vụn (mép đông) để cả bảy hướng đều ra tới viền, vỏ trạm thì nằm sát viền tây. Vách thật: phép thử sau.
  const run = () => cases.map(([x, z, ix, iz]) => {
    const ctx = world();
    ctx.map.solids = ctx.map.solids.filter((s) => s.id === 'shatterline');
    const pos = { x, z };
    let worst = 0;
    let held = 0;
    let longest = 0;
    let captures = 0;
    let was = false;
    fly(ctx, pos, unit(ix, iz), 12, () => {
      worst = Math.max(worst, outside(pos));
      const on = ctx.rimFlow.active;
      if (on && !was) captures++;
      was = on;
      held = on ? held + DT : 0;
      longest = Math.max(longest, held);
    });
    fly(ctx, pos, [0, 0], 3);
    assert.ok(worst < O.HardLimitDistance, `${x},${z}: xa ${worst.toFixed(1)} u`);
    assert.ok(longest <= 2 + 1e-9, `${x},${z}: bị cuốn liền ${longest.toFixed(1)} giây`);
    assert.equal(ctx.rimFlow.active, false);
    assert.equal(outside(pos), 0, `${x},${z}: chưa vào lại`);
    return { x: pos.x, z: pos.z, captures, worst, longest };
  });
  await khoaNgauNhien(() => {
    const a = run();
    assert.ok(a.every((c) => c.captures > 0), `hướng không chạm viền: ${JSON.stringify(a.map((c) => c.captures))}`);
    assert.deepEqual(run(), a);
  });
});

test('vách sát viền không làm người đứng yên: thử dọc ba cạnh, chéo và men theo viền', () => {
  const ctx = world();
  const stuck = [];
  const tries = [];
  for (let x = bx0 + 1; x < bx1; x += 3) for (const [z, out] of [[bz0 + 1, -1], [bz1 - 1, 1]]) {
    for (const t of [-1, 0, 1]) tries.push([x, z, unit(t, out), unit(t || 1, 0)]);
  }
  for (let z = bz0 + 1; z < bz1; z += 3) for (const t of [-1, 0, 1]) tries.push([bx0 + 1, z, unit(-1, t), unit(0, t || 1)]);
  for (const [x, z, out, along] of tries) {
    xoaRia(ctx);
    const pos = start(ctx, x, z);
    if (!pos) continue;
    let still = 0;
    let worstStill = 0;
    const watch = (from, to) => {
      still = ctx.rimFlow.active && Math.hypot(to.x - from.x, to.z - from.z) < DT * 0.2 ? still + DT : 0;
      worstStill = Math.max(worstStill, still);
    };
    fly(ctx, pos, out, 1.5, watch);
    fly(ctx, pos, along, 1.5, watch);
    fly(ctx, pos, [0, 0], 4, watch);
    if (worstStill > 0.5 || ctx.rimFlow.active) stuck.push(`${x},${z} ra ${out.map((n) => n.toFixed(1))}: đứng ${worstStill.toFixed(1)} s, còn cuốn ${ctx.rimFlow.active}, ở ${pos.x.toFixed(1)},${pos.z.toFixed(1)}`);
  }
  assert.deepEqual(stuck.slice(0, 8), [], `${stuck.length}/${tries.length} ca kẹt`);
});

test('khe hẹp x = 73 biên bắc của seed 2: giữ phím ở 7,5 và 8 u/s không bị ép đứng yên (InputFactor)', () => {
  const ctx = world();
  assert.equal(ctx.map.rim.inputFactor, O.InputFactor);
  ctx.events.emit('map:request', { layout: 'seed', seed: 2 });
  const stuckCount = (factor) => {
    let stuck = 0;
    for (const fast of [7.5, 8]) for (const dash of [false, true]) {
      for (let x = 70; x <= 76; x += 0.5) for (let a = 10; a <= 170; a += 10) {
        xoaRia(ctx);
        const pos = start(ctx, x, bz1 - 1);
        if (!pos) continue;
        let still = 0;
        let worst = 0;
        fly(ctx, pos, [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], 6, (from, to) => {
          still = ctx.rimFlow.active && Math.hypot(to.x - from.x, to.z - from.z) < DT * 0.2 ? still + DT : 0;
          worst = Math.max(worst, still);
        }, { speed: fast, dash, factor });
        if (worst > 0.5) stuck += 1;
      }
    }
    return stuck;
  };
  assert.ok(stuckCount(1) > 0, 'phím không yếu đi mà vẫn không kẹt thì chỗ này không còn thử được gì');
  assert.equal(stuckCount(O.InputFactor), 0);
});

const CALMS = [0, 8, 20];
const setCalm = (ctx, v) => {
  ctx.params[KEY] = v;
  ctx.events.emit('params:changed', { key: KEY, to: v });
};
const bare = (calm) => {
  const ctx = world(data, calm);
  ctx.map.solids = ctx.map.solids.filter((s) => s.id === 'shatterline');
  return ctx;
};

test('khoảng bay tự do: số trong JSON khi thiếu khóa, viền cuốn nới ở tây, nam, bắc, biên cứng cách viền HardLimitDistance', () => {
  const H = O.HardLimitDistance;
  for (const [calm, w] of [[null, O.CalmWidth], ...CALMS.map((c) => [c, c])]) {
    const m = world(data, calm).map;
    assert.deepEqual(m.rim.edge, { minX: bx0 - w, maxX: bx1, minZ: bz0 - w, maxZ: bz1 + w }, `calm ${calm}`);
    assert.deepEqual(m.rim.base, { minX: bx0, maxX: bx1, minZ: bz0, maxZ: bz1 });
    assert.deepEqual(m.bounds, { minX: bx0 - w - H, maxX: O.Shatterline.Max[0], minZ: bz0 - w - H, maxZ: bz1 + w + H });
    assert.deepEqual(m.rim.bounds, { minX: -6, maxX: 240, minZ: 0, maxZ: 96 });
  }
});

test('bay tự do ở 0, 8 và 20 u: trong dải không có lực, qua viền mới cuốn, giữ phím ra ngoài vẫn vào lại, chạy lại y hệt', () => {
  const [mx, mz] = [(bx0 + bx1) / 2, (bz0 + bz1) / 2];
  for (const calm of CALMS) {
    const ctx = bare(calm);
    for (const [x, z] of [[mx, bz0 - calm], [mx, bz1 + calm], [bx0 - calm, mz]]) assert.deepEqual(at(ctx, x, z), { x: 0, z: 0 }, `calm ${calm} tại ${x},${z}`);
    assert.equal(ctx.rimFlow.active, false);
    const f = at(ctx, mx, bz0 - calm - 0.1);
    assert.ok(ctx.rimFlow.active && f.z > 0, `calm ${calm}: qua viền phải cuốn`);
    const run = () => [[mx, bz0 + 2, 0, -1], [mx, bz1 - 2, 0, 1], [bx0 + 2, mz, -1, 0], [bx0 + 2, bz0 + 2, -1, -1], [bx1 - 2, bz1 - 2, 1, 1]].map(([x, z, ix, iz]) => {
      const c = bare(calm);
      const pos = { x, z };
      const E = c.map.rim.edge;
      const past = (p) => Math.hypot(Math.max(E.minX - p.x, 0, p.x - E.maxX), Math.max(E.minZ - p.z, 0, p.z - E.maxZ));
      let worst = 0;
      let captured = false;
      fly(c, pos, unit(ix, iz), 14, () => { worst = Math.max(worst, past(pos)); captured ||= c.rimFlow.active; });
      fly(c, pos, [0, 0], 3);
      assert.ok(captured, `calm ${calm}, ${x},${z}: chưa chạm viền`);
      assert.ok(worst < O.HardLimitDistance, `calm ${calm}, ${x},${z}: quá viền ${worst.toFixed(1)} u`);
      assert.equal(past(pos), 0, `calm ${calm}, ${x},${z}: chưa vào lại`);
      return { ...pos };
    });
    assert.deepEqual(run(), run());
  }
});

test('đổi số lúc đang bay: có tác dụng ngay cả với biên cứng, đứng ngoài viền mới thì bị cuốn', () => {
  const ctx = world(data, 20);
  const p = [50, bz0 - 15];
  assert.deepEqual(at(ctx, ...p), { x: 0, z: 0 });
  const solids = ctx.map.solids;
  const obj = ctx.map;
  setCalm(ctx, 8);
  assert.equal(ctx.map, obj, 'không dựng lại map');
  assert.notEqual(ctx.map.solids, solids, 'mảng vật chắn mới để lưới đường đi dựng lại');
  assert.equal(ctx.map.rim.edge.minZ, bz0 - 8);
  assert.equal(ctx.map.bounds.minZ, bz0 - 8 - O.HardLimitDistance);
  assert.deepEqual(ctx.map.rim.base, { minX: bx0, maxX: bx1, minZ: bz0, maxZ: bz1 });
  const f = at(ctx, ...p);
  assert.ok(ctx.rimFlow.active && f.z > 0);
  gan(f.x, 0, 1e-9, 'kéo thẳng vào');
  setCalm(ctx, 20);
  at(ctx, ...p);
  assert.equal(ctx.rimFlow.active, false, 'nới ra thì thôi cuốn');
  // Không phát sự kiện thì bước kế vẫn theo số mới.
  ctx.params[KEY] = 0;
  at(ctx, ...p);
  assert.ok(ctx.rimFlow.active);
  assert.equal(ctx.map.rim.edge.minZ, bz0);
  // Giữ số qua đổi rìa và map mới.
  ctx.params[KEY] = 20;
  for (const mode of ['wall', 'open']) ctx.events.emit('rim:set', { mode });
  assert.equal(ctx.map.bounds.minZ, bz0 - 20 - O.HardLimitDistance);
  ctx.events.emit('map:request', { layout: 'seed', seed: 5 });
  assert.equal(ctx.map.rim.edge.minZ, bz0 - 20);
  assert.equal(ctx.map.bounds.minZ, bz0 - 20 - O.HardLimitDistance);
});

test('phát lại: cùng phím, cùng lần đổi số ở cùng bước thì ra cùng đường bay', () => {
  const run = () => {
    const ctx = bare(20);
    const pos = { x: 40, z: 5 };
    const path = [];
    fly(ctx, pos, [0, -1], 8, (from, to, i) => {
      if (i === 150) setCalm(ctx, 4);
      if (i === 300) setCalm(ctx, 12);
      if (i % 20 === 0) path.push([to.x, to.z, ctx.rimFlow.active]);
    });
    return path;
  };
  const a = run();
  assert.ok(a.some((s) => s[2]), 'phải có lúc bị cuốn');
  assert.deepEqual(run(), a);
});

test('dữ liệu không có rìa mở: rìa cũ, không có lực', () => {
  const ctx = world(noRim());
  assert.equal(ctx.map.rim.mode, 'wall');
  assert.deepEqual(ctx.map.bounds, { minX: -6, maxX: 240, minZ: 0, maxZ: 96 });
  assert.deepEqual(ctx.map.solids.slice(-5).map((s) => s.id), ['station-hull', 'shatterline', 'rim-south', 'rim-north', 'rim-west']);
  assert.deepEqual(at(ctx, 50, -5), { x: 0, z: 0 });
  assert.equal(ctx.rimFlow.active, false);
  const east = ctx.map.solids.find((s) => s.id === 'shatterline');
  assert.deepEqual([east.z - east.d / 2, east.z + east.d / 2], [0, 96]);
});

test('rim:set: đổi qua lại, giữ trạng thái chuyến, nhớ qua map mới, Cinder luôn là tường', () => {
  const ctx = world();
  const first = ctx.map;
  const node = first.nodes[0];
  node.done = true;
  at(ctx, 50, -2);
  assert.ok(ctx.rimFlow.active);
  ctx.events.emit('rim:set', { mode: 'wall' });
  assert.notEqual(ctx.map, first, 'object mới để phần vẽ dựng lại');
  assert.equal(ctx.map.rim.mode, 'wall');
  assert.equal(ctx.map.nodes[0], node);
  assert.deepEqual(ctx.map.bounds, ctx.map.rim.bounds);
  assert.equal(ctx.map.solids.filter((s) => s.kind === 'Invisible').length, 3);
  assert.deepEqual(lucRia(ctx, DT), { x: 0, z: 0 });
  assert.equal(ctx.rimFlow.active, false);
  ctx.events.emit('map:request', { layout: 'seed', seed: 9 });
  assert.equal(ctx.map.rim.mode, 'wall');
  ctx.events.emit('scene:request', { to: 'cinder' });
  ctx.events.emit('rim:set', { mode: 'open' });
  assert.equal(ctx.map.scene, 'cinder');
  assert.equal(ctx.map.rim.mode, 'wall');
  assert.deepEqual(at(ctx, -3, -3), { x: 0, z: 0 });
  ctx.events.emit('scene:request', { to: 'wake' });
  assert.equal(ctx.map.rim.mode, 'open');
  assert.equal(ctx.map.solids.filter((s) => s.kind === 'Invisible').length, 0);
  ctx.events.emit('rim:set', { mode: 'sai' });
  assert.equal(ctx.map.rim.mode, 'open');
});
