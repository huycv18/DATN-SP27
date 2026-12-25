// Hiệu ứng chạy bằng bảng (GD-121): bảng đúng luật, đạn vẽ đúng khung trúng, kho hạt không tràn.
import { test, assert, gan, busGia } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { docCsv } from '../src/data/chuong-1.mjs';
import { createVfx, DANG, TRAN } from '../src/render/vfx.mjs';
import { createDungCu, choTrung } from '../src/render/dung-cu.mjs';
import { createCamera } from '../src/core/camera.mjs';

const doc = (ten) => docCsv(readFileSync(new URL(`../../config/chuong-1/${ten}.csv`, import.meta.url), 'utf8'));
const VfxProfile = doc('VfxProfile');
const c1 = { VfxProfile, EquipmentLevelStats: doc('EquipmentLevelStats'), RecoilProfile: doc('RecoilProfile') };
// Bút giả: ghi mọi lệnh vẽ.
const but = () => {
  const log = [];
  return { log, g: new Proxy({}, { get: (_, k) => (...a) => { log.push([k, ...a]); }, set: (_, k, v) => { log.push([k, v]); return true; } }) };
};
const tao = (ma, them = {}) => ({
  events: busGia(), c1, map: { solids: [], doors: [], nodes: [] }, creatures: [], input: {}, game: { equipment: {} },
  player: { x: 0, z: 0, faceX: 1, faceZ: 0 },
  gear: { slots: [ma], active: 0, notice: null, beam: { state: 'idle' }, mining: { nodeId: null }, feedback: [], tick: 1 }, ...them,
});
const cam = createCamera();
const con = { id: 'm', speciesId: 'DL-G01', x: 4, z: 0, radius: 0.4, state: 'drift' };

test('bảng: mã không trùng, dáng có thật, đủ ba nhịp cho mỗi món, tím chỉ của Stasis Gun', () => {
  assert.equal(new Set(VfxProfile.map((r) => r.VfxProfileID)).size, VfxProfile.length);
  for (const r of VfxProfile) {
    const ma = r.VfxProfileID;
    assert.ok(DANG.includes(r.Shape), `${ma} ${r.Shape}`);
    assert.ok(['Windup', 'Peak', 'Fade'].includes(r.Beat) && ['Muzzle', 'Path', 'Target'].includes(r.Anchor) && ['Under', 'Over'].includes(r.Layer) && ['Normal', 'Add'].includes(r.Blend), ma);
    assert.ok(r.LifeSeconds > 0 && r.Size > 0 && r.LightRadius >= 0, ma);
    for (const m of r.ColorRamp.split('|')) {
      assert.match(m, /^#[0-9A-F]{6}$/, ma);
      const [d, l, x] = [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16));
      if (r.SourceID !== 'TOL-602') assert.ok(!(d > l + 40 && x > l + 40), `${ma}: ${m} là tím`);
    }
  }
  for (const ma of new Set(VfxProfile.map((r) => r.SourceID).filter(Boolean))) assert.deepEqual([...new Set(VfxProfile.filter((r) => r.SourceID === ma).map((r) => r.Beat))].sort(), ['Fade', 'Peak', 'Windup'], ma);
});

test('đạn dừng đúng chỗ: thịt, vỏ Scrapmaw, đá, kim loại, trượt', () => {
  const o = (them, hitId = null) => choTrung(tao('TOL-603', them), { id: 'TOL-603', dirX: 1, dirZ: 0, hitId });
  const vat = (kind, x = 5) => ({ shape: 'circle', x, z: 0, r: 1, kind });
  const thit = o({ creatures: [con] }, 'm');
  assert.ok(thit.ket === 'Flesh' && thit.x > 3.6 && thit.x < 4);
  assert.equal(o({ creatures: [{ ...con, part: 'body', speciesId: 'BS-1' }], boss: { exposed: false } }, 'm').ket, 'Metal');
  assert.equal(o({ creatures: [{ ...con, part: 'body', speciesId: 'BS-1' }], boss: { exposed: true } }, 'm').ket, 'Flesh');
  assert.deepEqual([o({ map: { solids: [vat('Asteroid')] } }), o({ map: { solids: [vat('Wreck')] } })].map((r) => [r.ket, r.x]), [['Rock', 4], ['Metal', 4]]);
  assert.deepEqual([o({ map: { solids: [vat('Wreck', 14)] } })].map((r) => [r.ket, r.x]), [['Miss', 11]], 'vật ngoài tầm 11 u thì không tính');
});

test('Plasma Rifle: trúng thì thân đạn chạm mục tiêu ngay khung vẽ đầu, hết đạn thì không có đạn', () => {
  const ctx = tao('TOL-603', { creatures: [con] });
  const dc = createDungCu(ctx, { calm: () => false });
  const khung = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t, { x: 0, y: 0 }); return b.log; };
  khung(1);
  ctx.events.emit('gear:shot', { id: 'TOL-603', dirX: 1, dirZ: 0, hitId: 'm' });
  const den = choTrung(ctx, { id: 'TOL-603', dirX: 1, dirZ: 0, hitId: 'm' });
  const p = cam.toScreen(den.x, den.z, den.h);
  ctx.creatures = []; // chết ngay ở phát này thì hình vẫn tới đúng chỗ
  assert.ok(khung(1.02).some(([k, x, y]) => k === 'lineTo' && Math.hypot(x - p.x, y - p.y) < 1));
  assert.ok(khung(1.3).some(([k]) => k === 'lineTo'), 'vệt còn sau 0,25 giây');
  assert.ok(!khung(2.5).some(([k]) => k === 'lineTo' || k === 'arc' || k === 'ellipse'), 'tàn hết');
  ctx.gear.notice = 'hết đạn';
  assert.ok(khung(3).some(([k]) => k === 'ellipse'));
  khung(3.6);
  assert.ok(!khung(3.7).some(([k]) => k === 'ellipse'), 'dòng báo còn hiện thì không lặp lại');
});

test('quay lưng mà bắn thì súng và đạn ra đúng phía bắn, không chờ thân xoay', () => {
  const ctx = tao('TOL-603');
  const dc = createDungCu(ctx, { calm: () => false });
  dc.nhip(1);
  ctx.events.emit('gear:shot', { id: 'TOL-603', dirX: -1, dirZ: 0, hitId: null });
  dc.nhip(1.02);
  const b = but();
  dc.veDuoi(b.g, cam, 1.02);
  dc.ve(b.g, cam, ctx.player, 1.02, { x: 0, y: 0 });
  const nguoi = cam.toScreen(0, 0, 0.74);
  const vach = b.log.filter(([k]) => k === 'moveTo').map(([, x]) => x);
  assert.ok(vach.length && vach.every((x) => x < nguoi.x), 'mọi vệt nằm bên trái, phía bắn');
  assert.equal(dc.ngam(ctx.player).faceX, -1);
  dc.nhip(1.3);
  assert.equal(dc.ngam(ctx.player).faceX, 1);
});

test('Plasma Tether: đang bắt có dây, thoát thì dây bung rồi tan, chuyến mới không sót phản hồi cũ', () => {
  const ctx = tao('TOL-601', { creatures: [con] });
  const dc = createDungCu(ctx, { calm: () => false });
  const net = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t, { x: 0, y: 0 }); return b.log.filter(([k]) => k === 'lineTo').length; };
  assert.equal(net(1), 0);
  ctx.gear.beam = { state: 'holding', targetId: 'm', progress: 0.3, grace: 1, graceMax: 1 };
  const chac = net(1.02);
  ctx.gear.beam = { state: 'slipping', targetId: 'm', progress: 0.3, grace: 0.1, graceMax: 1 };
  const tuot = net(1.04);
  assert.ok(chac > 40 && tuot > 0 && tuot < chac * 0.7, `${chac} ${tuot}`);
  Object.assign(ctx.gear, { beam: { state: 'idle' }, feedback: [{ kind: 'escaped', id: 'm', tick: 60 }], tick: 61 });
  assert.ok(net(1.06) > 0);
  assert.equal(net(2), 0, 'phản hồi cũ còn trong danh sách nhưng không vẽ lại');
  Object.assign(ctx.gear, { feedback: [], tick: 1 });
  net(2.02);
  ctx.gear.beam = { state: 'holding', targetId: 'm', progress: 0.3, grace: 1, graceMax: 1 };
  net(2.04);
  Object.assign(ctx.gear, { beam: { state: 'idle' }, feedback: [{ kind: 'escaped', id: 'm', tick: 5 }], tick: 6 });
  assert.ok(net(2.06) > 0);
});

test('Stasis Gun: lục giác mất dần từng cạnh theo thời gian còn lại, con miễn nhiễm thì không có vòng', () => {
  const ve = (state) => {
    const ctx = tao('TOL-602', { creatures: [{ ...con }] });
    const dc = createDungCu(ctx, { calm: () => false });
    const khung = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log.filter(([k]) => k === 'lineTo').length; };
    khung(1);
    ctx.events.emit('gear:shot', { id: 'TOL-602', dirX: 1, dirZ: 0, hitId: 'm' });
    // Hạt của phát bắn tan hết sau nửa giây, còn lại vòng và vài hạt bay quanh.
    const dem = [3, 2, 1, 0.1].map((con_) => { Object.assign(ctx.creatures[0], { state, stasisTime: state === 'stasis' ? con_ : 0 }); khung(5 - con_ - 0.01); return khung(5 - con_); });
    Object.assign(ctx.creatures[0], { state: 'drift', stasisTime: 0 });
    return { dem, het: khung(5.05) };
  };
  const { dem, het } = ve('stasis');
  assert.ok(dem[1] > dem[2] && dem[2] > dem[3], String(dem));
  assert.ok(het > 0, 'tỉnh lại thì vòng vỡ thành vụn');
  assert.deepEqual([ve('drift').dem[2], ve('drift').het], [0, 0]);
});

test('khai thác: vết cắt dài dần theo phần đã cắt, có đèn tạm cho GD-120, thả tay thì hết', () => {
  const ctx = tao('TOL-605', { render: {} });
  ctx.map.nodes = [{ id: 'n', x: 2, z: 0, durability: 90, maxDurability: 90 }];
  const dc = createDungCu(ctx, { calm: () => true });
  const khung = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log; };
  const p = cam.toScreen(1.7, 0, 0.35);
  const xa = (log) => Math.max(...log.filter(([k]) => k === 'moveTo').map(([, x, y]) => (y < p.y + 60 ? Math.hypot(x - p.x, y - p.y) : 0)));
  ctx.gear.mining = { nodeId: 'n' };
  const dau = xa(khung(1));
  ctx.map.nodes[0].durability = 9;
  const cuoi = xa(khung(1.02));
  assert.ok(cuoi > dau * 0.9 && cuoi > 60, `${dau} ${cuoi}`);
  khung(1.04);
  const [den] = ctx.render.denTam;
  gan(Math.hypot(den.x - 2, den.z), 0.3, 1e-6, 'đèn ở chỗ chạm');
  assert.ok(den.manh === 1 && den.tam > 0 && /^#[0-9a-f]{6}$/i.test(den.mau));
  Object.assign(ctx.player, { x: 1.2 }); // sát node, nòng đã vượt quá chỗ chạm
  ctx.map.nodes[0].durability = 90;
  gan(khung(1.06).filter(([k]) => k === 'moveTo').reduce((n, [, x]) => Math.min(n, x), 9e9), cam.toScreen(1.6, 0, 0.35).x, 2, 'điểm phát nằm trước chỗ chạm');
  ctx.gear.mining = { nodeId: null };
  khung(3); khung(5);
  assert.ok(!khung(5.02).some(([k]) => k === 'moveTo' || k === 'arc'));
  assert.deepEqual(ctx.render.denTam, []);
});

test('kho hạt: không vượt trần, Giảm chuyển động còn nửa số hạt, đổi map thì dọn, khung dày thưa ra cùng hình', () => {
  const [a, b] = [{ x: 0, z: 0, h: 0.7 }, { x: 5, z: 0, h: 0.5 }];
  const chay = (moc, yen = false, lan = 1) => {
    const ctx = tao('TOL-603');
    const v = createVfx(ctx, { calm: () => yen });
    v.khung(cam, 1);
    for (let i = 0; i < lan; i++) v.phat('gear:shot', 'TOL-603', 'Metal', a, b);
    let log;
    for (const t of moc) { const o = but(); v.khung(cam, t); v.ve(o.g, 'Under'); v.ve(o.g, 'Over'); log = o.log; }
    return { ctx, v, log };
  };
  assert.equal(chay([1.01], false, 60).v.dem(), TRAN);
  const [thuong, yen] = [chay([1.01]).v.dem(), chay([1.01], true).v.dem()];
  assert.ok(yen < thuong && yen >= thuong / 2, `${thuong} ${yen}`);
  assert.deepEqual(chay([1.02, 1.05, 1.08, 1.12]).log, chay([1.12]).log);
  const { ctx, v } = chay([1.02]);
  ctx.map = {};
  v.khung(cam, 1.03);
  assert.equal(v.dem(), 0);
});
