// GD-182: NPC đi lại trên trạm, mô phỏng 10 phút.
import { test, assert, busGia } from './khung.mjs';
import * as tram from '../src/tram/index.mjs';
import { dangDong, viTriNPC, SINH_HOAT } from '../src/tram/npc.mjs';
import { createCamera } from '../src/core/camera.mjs';
import { emptyInput } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { GOC } from '../src/tram/du-lieu.mjs';
import { createRng } from '../src/core/rng.mjs';

const DT = 1 / 50;
Math.random = createRng(182); // lịch và chỗ Ingrid tới là ngẫu nhiên, test cần lần nào cũng như nhau
const C1 = await napC1();
const MA = 'NPC-INGRID';
const game = (sua, moc, them) => ({ where: 'station', phase: 'morning', storage: { items: {} }, rooms: Object.fromEntries(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'].map((r) => [r, sua.includes(r)])), milestones: moc, items: {}, ...them });
const DU = (them) => game(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'], { 'C1.4': 1, 'C1.6': 2, 'C1.8': 3 }, them);
function tao(g, npc3d = true) {
  const ctx = { c1: C1, events: busGia(), input: emptyInput(), camera: createCamera(), params: { 'Camera.Size': 5.7 }, game: g, tick: 0, npc3d, render: { nhanVat: { coNPC: () => true } } };
  tram.init(ctx);
  buoc(ctx);
  return ctx;
}
function buoc(ctx, them = {}, n = 1) { for (let i = 0; i < n; i++) { ctx.input = { ...emptyInput(), ...them }; ctx.tick++; tram.step(ctx, DT); } }
const u = (a, b) => { const p = tram.tuTranh(...a), q = tram.tuTranh(...b); return Math.hypot(p.x - q.x, p.z - q.z); };
const nha = () => tram.NPC[MA].cho;

test('tắt công tắc hay không có model: Ingrid đứng yên và vẫn chặn đường như cũ', () => {
  for (const ctx of [tao(DU(), false), Object.assign(tao(DU()), { render: {} })]) {
    buoc(ctx, {}, 3000);
    assert.equal(dangDong(ctx).size, 0);
    assert.deepEqual(viTriNPC(ctx, MA), nha());
  }
  const san = tram.taoSan(DU());
  assert.ok(!tram.diDuoc(san, ...nha()));
  assert.ok(tram.diDuoc(tram.taoSan(DU(), new Set([MA])), ...nha()));
});

test('10 phút: đi và về, không ra ngoài sàn, không đứng chắn chỗ bấm, không đi quá tốc độ', () => {
  const ctx = tao(DU());
  const san = tram.taoSan(DU(), new Set(Object.keys(SINH_HOAT)));
  let cu = viTriNPC(ctx, MA);
  let dung = 0;
  let vong = 0;
  let xaNha = false;
  const toi = new Set();
  for (let i = 0; i < 600 / DT; i++) {
    buoc(ctx);
    const p = viTriNPC(ctx, MA);
    assert.ok(tram.diDuoc(san, ...p), `ra ngoài sàn ở ${p}`);
    const d = u(cu, p);
    assert.ok(d <= SINH_HOAT[MA].toc * DT + 1e-6, `${d / DT} u/s`);
    dung = d < 1e-4 ? dung + DT : 0;
    const veNha = u(p, nha());
    if (dung > 2 && veNha > 0.05) for (const [id, { e }] of Object.entries(tram.PHONG)) assert.ok(u(p, e) >= 0.8, `đứng cách chỗ bấm ${id} ${u(p, e).toFixed(2)} u`);
    if (dung > 2 && veNha > 1) SINH_HOAT[MA].cho.forEach((q, k) => { if (u(p, q) < 0.3) toi.add(k); });
    if (veNha > 1) xaNha = true;
    if (xaNha && veNha < 0.05) { vong++; xaNha = false; }
    cu = p;
  }
  assert.ok(vong >= 3, `chỉ ${vong} vòng trong 10 phút`);
  assert.ok(toi.size >= 2, `chỉ tới ${toi.size} chỗ`);
});

/** Chỗ sát cạnh q (0,6 u) mà người chơi đứng được và đi thẳng tới được, tức không có vách ở giữa. khac: chỉ lấy chỗ ngoài vòng phòng của q. */
function satCanh(san, q, khac = false) {
  const a = tram.tuTranh(...q);
  for (let h = 0; h < 16; h++) {
    const b = { x: a.x + 0.6 * Math.cos((h * Math.PI) / 8), z: a.z + 0.6 * Math.sin((h * Math.PI) / 8) };
    const thang = Array.from({ length: 21 }, (_, k) => tram.sangTranh({ x: a.x + ((b.x - a.x) * k) / 20, z: a.z + ((b.z - a.z) * k) / 20 })).every((t) => tram.diDuoc(san, t.x, t.y));
    const t = tram.sangTranh(b);
    if (thang && (!khac || tram.phongTai(t.x, t.y) !== tram.phongTai(...q))) return b;
  }
  return null;
}
const DUNG_CANH = (ctx, cho) => { Object.assign(ctx.tram, cho, { duong: [] }); buoc(ctx); return [ctx.tram.prompt?.id, ctx.tram.prompt?.chu]; };

test('đứng sát ở cửa, ngoài vòng phòng của Ingrid mà không có vách thì vẫn nói được', () => {
  const ctx = tao(DU());
  const san = tram.taoSan(DU(), new Set([MA]));
  let cho = null;
  for (let i = 0; i < 300 / DT && !cho; i++) { buoc(ctx); if (u(viTriNPC(ctx, MA), nha()) > 0.5) cho = satCanh(san, viTriNPC(ctx, MA), true); }
  assert.ok(cho, 'Ingrid không đi ngang cửa nào');
  assert.deepEqual(DUNG_CANH(ctx, cho), [MA, 'Nói chuyện']);
});

test('nói chuyện thì đứng lại quay về người chơi, cuối ngày và dấu mục tiêu thì ở chỗ làm', () => {
  const ctx = tao(DU());
  const n = () => viTriNPC(ctx, MA);
  for (let i = 0; i < 300 / DT && u(n(), nha()) < 1.5; i++) buoc(ctx);
  assert.ok(u(n(), nha()) >= 1.5, 'không đi đâu');
  assert.deepEqual(DUNG_CANH(ctx, satCanh(tram.taoSan(DU(), new Set([MA])), n())), [MA, 'Nói chuyện']);
  buoc(ctx, { interact: true });
  const tai = n();
  buoc(ctx, {}, 40);
  assert.ok(u(n(), tai) < 1e-6, 'đang nói mà vẫn đi');
  ctx.game.phase = 'sleep';
  buoc(ctx, {}, 60 / DT);
  assert.ok(u(n(), nha()) < 0.05, 'cuối ngày không về phòng');
  buoc(ctx, {}, 200 / DT);
  assert.ok(u(n(), nha()) < 0.05);
});

test('Xưởng chưa sửa thì chỉ đứng ở buồng, sửa xong thì tự đi về Xưởng', () => {
  const ctx = tao(game([], { 'C1.4': 1 }));
  const buong = viTriNPC(ctx, MA);
  buoc(ctx, {}, 200 / DT);
  assert.ok(u(viTriNPC(ctx, MA), buong) < 1e-6);
  ctx.game.rooms.KH05 = true;
  buoc(ctx, {}, 2);
  assert.ok(u(viTriNPC(ctx, MA), nha()) > 0.5, 'nhảy thẳng về Xưởng');
  buoc(ctx, {}, 40 / DT);
  assert.ok(u(viTriNPC(ctx, MA), nha()) < 0.05, 'không về tới Xưởng');
});

test('người chơi đứng chắn đường: vòng qua hay đứng chờ, không đi xuyên, không đẩy, họ đi thì đi tiếp', () => {
  const ctx = tao(DU());
  const n = () => viTriNPC(ctx, MA);
  // Đứng ở lối ra cửa Xưởng và ở một chỗ Ingrid hay tới.
  for (const chan of [[701, 450], [724, 648], [764, 413]]) {
    Object.assign(ctx.tram, tram.tuTranh(...chan), { duong: [] });
    const cho = [ctx.tram.x, ctx.tram.z];
    let gan = 9, cu = n();
    for (let i = 0; i < 300 / DT; i++) {
      buoc(ctx);
      const p = n();
      if (u(p, chan) < u(cu, chan) - 1e-4) gan = Math.min(gan, u(p, chan)); // chỉ tính bước lại gần: lúc đặt người chơi Ingrid có thể đang đứng đúng đó
      cu = p;
    }
    assert.ok(gan >= 0.45, `đi sát người chơi ${gan.toFixed(2)} u ở ${chan}`);
    assert.deepEqual([ctx.tram.x, ctx.tram.z], cho, 'đẩy người chơi');
    Object.assign(ctx.tram, tram.tuTranh(1500, 700));
    let xa = 0, ve = 0;
    for (let i = 0; i < 300 / DT; i++) { buoc(ctx); xa = Math.max(xa, u(n(), nha())); if (xa > 2 && u(n(), nha()) < 0.05) ve++; }
    assert.ok(xa > 2 && ve, `kẹt sau khi người chơi đi, xa nhất ${xa.toFixed(1)} u`);
  }
});

test('cả hai 10 phút: Linh đi và về, không ai đứng chung chỗ, gặp nhau thì dừng nhìn nhau', () => {
  const ctx = tao(DU());
  const san = tram.taoSan(DU(), new Set(Object.keys(SINH_HOAT)));
  const LINH = 'NPC-LINH';
  const nhaL = tram.NPC[LINH].cho;
  let cu = viTriNPC(ctx, LINH);
  let dung = 0, vong = 0, xaNha = false, chung = 0, dai = 0;
  for (let i = 0; i < 600 / DT; i++) {
    buoc(ctx);
    const p = viTriNPC(ctx, LINH), q = viTriNPC(ctx, MA);
    assert.ok(tram.diDuoc(san, ...p), `Linh ra ngoài sàn ở ${p}`);
    const d = u(cu, p);
    assert.ok(d <= SINH_HOAT[LINH].toc * DT + 1e-6, `${d / DT} u/s`);
    dung = d < 1e-4 ? dung + DT : 0;
    if (dung > 2 && u(p, nhaL) > 0.05) for (const [id, { e }] of Object.entries(tram.PHONG)) assert.ok(u(p, e) >= 0.8, `Linh đứng cách chỗ bấm ${id} ${u(p, e).toFixed(2)} u`);
    chung = u(p, q) < 0.6 ? chung + DT : 0;
    dai = Math.max(dai, chung);
    if (u(p, nhaL) > 1) xaNha = true;
    if (xaNha && u(p, nhaL) < 0.05) { vong++; xaNha = false; }
    cu = p;
  }
  assert.ok(vong >= 3, `Linh chỉ ${vong} vòng`);
  assert.ok(dai <= 2, `hai người chồng nhau ${dai.toFixed(1)} s`);
});

test('gặp nhau: cả hai đứng 3 giây rồi đi tiếp; tối có phiên bán Linh ở bàn liên lạc', () => {
  const ctx = tao(DU());
  const LINH = 'NPC-LINH';
  let gap = false;
  for (let i = 0; i < 7200 / DT && !gap; i++) { // gặp nhau là chuyện hiếm, chuỗi ngẫu nhiên của test đổi theo các test trước
    buoc(ctx);
    const p = viTriNPC(ctx, LINH), q = viTriNPC(ctx, MA);
    if (u(p, q) < 1.2 && u(p, tram.NPC[LINH].cho) > 0.3) {
      buoc(ctx, {}, 5);
      const a = viTriNPC(ctx, LINH), b = viTriNPC(ctx, MA);
      buoc(ctx, {}, 2 / DT);
      gap = u(a, viTriNPC(ctx, LINH)) < 1e-6 && u(b, viTriNPC(ctx, MA)) < 1e-6;
      if (gap) { buoc(ctx, {}, 100 / DT); }
    }
  }
  assert.ok(gap, '2 giờ không lần nào gặp mà dừng');
  const toi = tao(DU({ phase: 'evening' }));
  for (let i = 0; i < 300 / DT; i++) { buoc(toi); assert.ok(u(viTriNPC(toi, LINH), tram.NPC[LINH].cho) < 0.05, 'Linh rời bàn lúc có phiên bán'); }
});

test('bật mặc định cả hai, không dựng được 3D thì không ai đi lại', async () => {
  const { dangDong } = await import('../src/tram/npc.mjs');
  const nv = (co) => ({ render: { nhanVat: { coNPC: () => co } } });
  assert.deepEqual([...dangDong(nv(true))].sort(), ['NPC-INGRID', 'NPC-LINH']);
  assert.equal(dangDong(nv(false)).size, 0);
  assert.equal(dangDong({ render: {} }).size, 0);
});

test('ngồi ghế: cả hai đều tới ghế của mình, ngồi yên, mặt quay vào bàn rồi đứng dậy', async () => {
  const { SINH_HOAT, truocGhe, dienNPC } = await import('../src/tram/npc.mjs');
  for (const [ma, S] of Object.entries(SINH_HOAT)) {
    const cho = S.cho;
    S.cho = []; // chỉ còn ghế
    const ctx = tao(DU());
    const ghe = S.ghe.map((g) => { const p = tram.sangTranh(truocGhe(g)); return [p.x, p.y]; });
    const oGhe = () => ghe.some((g) => u(viTriNPC(ctx, ma), g) < 0.05);
    let toi = false, roi = false;
    for (let i = 0; i < 600 / DT && !roi; i++) {
      buoc(ctx);
      if (!toi && oGhe()) {
        buoc(ctx, {}, 1 / DT);
        const a = viTriNPC(ctx, ma);
        buoc(ctx, {}, 5 / DT);
        toi = oGhe() && u(a, viTriNPC(ctx, ma)) < 1e-6;
      } else if (toi && !oGhe()) roi = true;
    }
    S.cho = cho;
    assert.ok(toi, `${ma} không ngồi được`);
    assert.ok(roi, `${ma} ngồi mãi không đứng dậy`);
    assert.equal(dienNPC(ctx, { ma, duong: [], noi: 0, gap: 0, viec: 'ngoi', gio: 2 })[0], `ngoiNPC-${S.id}`);
  }
});
