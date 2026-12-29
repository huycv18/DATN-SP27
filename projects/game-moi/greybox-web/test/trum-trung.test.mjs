// Chớp trắng bộ phận trúng đòn (GD-165) và hình cú đâm vách (GD-164).
import { test, assert } from './khung.mjs';
import { boCham, bung, createTrumTrung, mucChop } from '../src/render/trum-trung.mjs';
import { DANG, dangTrum, ghepKhop } from '../src/render/khop.mjs';

test('chớp: 85% trong 0,06 giây rồi tắt, hết sau 0,16 giây', () => {
  assert.equal(mucChop(0), 0.85);
  assert.equal(mucChop(0.06), 0.85);
  assert.ok(mucChop(0.11) > 0 && mucChop(0.11) < 0.85);
  assert.equal(mucChop(0.16), 0);
  assert.equal(mucChop(-1), 0);
});

test('chớp: không mất máu thì không trắng, bắn liên tục không quá ba chớp mỗi giây, giảm chuyển động còn một nửa', () => {
  const t = createTrumTrung();
  for (let f = 0; f < 60; f++) assert.deepEqual(t.trung('BS-1', 300, f / 60), { muc: 0, mat: false }); // đạn dội: máu giữ nguyên
  let [hp, truoc, chop] = [300, 0, 0];
  for (let f = 60; f < 120; f++) {
    if (f % 6 === 0) hp -= 5; // mười phát mỗi giây
    const { muc } = t.trung('BS-1', hp, f / 60);
    if (muc > 0 && truoc === 0) chop++;
    truoc = muc;
  }
  assert.ok(chop >= 2 && chop <= 3, `${chop} chớp`);
  const g = createTrumTrung();
  g.trung('a', 9, 0);
  assert.equal(g.trung('a', 8, 1, true).muc, 0.425);
});

test('chớp: chỉ phủ đúng bộ phận đã nêu, ngay sau bộ phận đó', () => {
  const ve = [];
  const c = { save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, drawImage: (a) => ve.push(a) };
  const bo = (ten, z) => ({ ten, z, o: [0, 0, 1, 1], xoay: [0, 0], dat: [0, 0] });
  ghepKhop(c, { boPhan: [bo('than', 0), bo('loi', 1), bo('voT', 2)] }, 'tam', {}, { chop: { bo: ['loi'], muc: 0.85, hinh: () => 'trang' } });
  assert.deepEqual(ve, ['tam', 'tam', 'trang', 'tam']);
});

test('dáng đâm vách: lấy đà sâu hơn cú hãm, cú hãm chống càng, lộ lõi thì dồn rồi mới mở vỏ', () => {
  const p2 = (o, don, them) => dangTrum({ state: 'p2', ...o }, don, them)[1];
  assert.equal(p2({}, { phase: 'telegraph', name: 'scrapmaw_charge_wall' }), 'baoVach');
  assert.equal(p2({}, { phase: 'telegraph', name: 'scrapmaw_charge_repeat' }), 'bao');
  assert.equal(p2({}, { phase: 'active', name: 'scrapmaw_charge_repeat' }, { ham: 0.5 }), 'ham');
  assert.equal(p2({ exposed: true, staggered: true }, null, { vuaDam: true }), 'khung');
  assert.equal(p2({ exposed: true, staggered: true }, null), 'mo');
  const [bao, vach] = [DANG['BS-1-p2'].bao.moc.at(-1), DANG['BS-1-p2'].baoVach.moc.at(-1)];
  assert.ok(Math.abs(vach.c1Goc) > Math.abs(bao.c1Goc));
});

// Camera nhìn thẳng từ trên xuống: 100 px mỗi u, x sang phải, z xuống dưới.
const cam = { scale: () => 100 / 108, toScreen: (x, z, h = 0) => ({ x: x * 100, y: z * 100 - h * 100 }) };
const rig = { pxPerU: 100, khung: { neo: [200, 200] }, boPhan: [{ ten: 'dau', dat: [250, 100], o: [0, 0, 100, 100] }] };
const moc = () => {
  const ctx = { map: { zones: [{ minX: 0, maxX: 16, minZ: 0, maxZ: 12 }], solids: [] }, boss: { exposed: false, exposedTime: 0 }, events: { on: (ten, f) => { ctx.dam = f; } } };
  return ctx;
};

test('đâm vách: đầu rướn tới vách, hình dính lại khi thân dội rồi nhả, không dời mãi', () => {
  const [ctx, t] = [moc(), createTrumTrung()];
  const cr = { x: 14.6, z: 6, radius: 1.4, attack: null };
  t.truoc(ctx, cr, 0);
  ctx.dam({ x: 16, z: 6, dirX: 1, dirZ: 0, noi: 'vach' });
  const buoc = (time, x) => {
    Object.assign(cr, { x });
    t.truoc(ctx, cr, time);
    return t.sau(ctx, cam, cr, rig, {}, { dang: 'khung', time, lat: false, giam: false, fly: 0 });
  };
  const luc = buoc(1, 14.6);
  const dauX = 14.6 + 1 + luc.dx; // đầu trong tấm lệch phải 1 u
  assert.ok(Math.abs(dauX + 1 - 16) < 0.01, `mép đầu ở ${dauX + 1}`);
  assert.ok(luc.sx < 1 && luc.sy > 1); // dồn theo chiều ngang
  const giu = buoc(1.05, 14.1); // thân đã dội 0,5 u
  assert.ok(Math.abs(14.1 + 1 + giu.dx + 1 - 16) < 0.01);
  const sau = buoc(1.4, 11.8);
  assert.equal(sau.dx, 0);
});

test('cú hãm: càng chỉ phóng ra khi sắp tới chỗ dừng trước vách', () => {
  const [ctx, t] = [moc(), createTrumTrung()];
  ctx.c1 = { AttackPattern: [{ AttackPatternID: 'scrapmaw_charge_repeat', WallStopGap: 1.5 }] };
  const ham = (x, them) => t.truoc(ctx, { x, z: 6, radius: 1.4, attack: { phase: 'active', name: 'scrapmaw_charge_repeat', dirDeg: 0, t: 0, ...them } }, 0).ham;
  assert.equal(ham(8), 0);
  assert.ok(ham(12.4) > 0.4 && ham(12.4) < 0.6);
  assert.ok(ham(13.1) > 0.99);
  assert.ok(ham(13.1, { phase: 'recover', t: 0.1 }) > 0.99);
  assert.equal(ham(13.1, { phase: 'recover', t: 0.5 }), 0);
  // Hình lùi về sau theo hướng lao lúc hãm, thả dần rồi về chỗ (GD-167).
  ctx.boss = { exposed: false, exposedTime: 0 };
  const cam = { toScreen: (x, z) => ({ x: x * 108, y: z * 108 }), scale: () => 1 };
  const dx = (phase, time) => { ham(13.1, { phase, t: time }); return t.sau(ctx, cam, { x: 13.1, z: 6, radius: 1.4 }, { boPhan: [] }, {}, { dang: 'ham', time: 0, lat: false, giam: false, fly: 0 }).dx; };
  assert.ok(Math.abs(dx('active', 0) + 0.4) < 0.01);
  assert.ok(dx('recover', 0.45) < 0 && dx('recover', 0.45) > -0.3);
  assert.equal(dx('recover', 0.7), 0);
});

test('vỏ mở: chớp thêm bộ phận tia chạm trước tiên, ngực thì chỉ vỏ, giữ nguyên suốt một nhịp', async () => {
  const { readFileSync } = await import('node:fs');
  const rig = JSON.parse(readFileSync(new URL('../anh/sinh-vat/BS-1-p2.json', import.meta.url), 'utf8'));
  assert.ok(boCham(rig, [400, -20]).includes('c1Mong'), 'bắn từ bên phải trúng càng trước');
  assert.ok(boCham(rig, [-400, -350]).includes('duoi1'), 'bắn từ trên trái trúng đuôi');
  assert.ok(boCham(rig, [70, -400]).includes('dau'), 'bắn từ trên trúng đầu');
  assert.deepEqual(boCham(rig, [74, 42]), ['voT', 'voP'], 'đứng đè lên ngực');
  const t = createTrumTrung();
  const cam = { toScreen: (x, z) => ({ x: x * 108, y: z * 108 }), scale: () => 1 };
  const cr = { id: 'BS-1', x: 0, z: 0 };
  t.trung('BS-1', 300, 1);
  t.trung('BS-1', 290, 2);
  const dau = t.bo(rig, cam, cr, { x: 8, z: -0.2 }, false, 0);
  assert.deepEqual(t.bo(rig, cam, cr, { x: 0.7, z: -8 }, false, 0), dau);
  assert.deepEqual(t.bo(rig, cam, cr, { x: -8, z: -0.2 }, true, 0), dau); // cùng nhịp thì không đổi
});

test('rời tổ: pha 2 hiện nhỏ, rơi xuống, bung quá cỡ 1,15 rồi về cỡ thật trước khi hết chuyển pha', () => {
  assert.deepEqual([bung(1.2).to, bung(1.6).to, bung(2).to].map((v) => +v.toFixed(2)), [0.8, 1.15, 1]);
  assert.ok(bung(1.2).cao > 1 && bung(1.5).cao === 0, 'đáp xong sau 0,3 giây');
});
