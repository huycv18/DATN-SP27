// Hiệu ứng chạy bằng bảng (GD-121): bảng đúng luật, đạn vẽ đúng khung trúng, kho hạt không tràn.
import { GIAY_LOI_VO } from '../src/render/trum-trung.mjs';
import { test, assert, gan, busGia } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { docCsv } from '../src/data/chuong-1.mjs';
import { createVfx, DANG, TRAN } from '../src/render/vfx.mjs';
import { createDungCu, choTrung } from '../src/render/dung-cu.mjs';
import { createCamera } from '../src/core/camera.mjs';
import { ketDon, nhipLoi, vachBao } from '../src/render/hieu-ung-song.mjs';
import { attackPoly, mauDon } from '../src/render/song.mjs';
import { mix } from '../src/render/mau.mjs';

const doc = (ten) => docCsv(readFileSync(new URL(`../../config/chuong-1/${ten}.csv`, import.meta.url), 'utf8'));
const VfxProfile = doc('VfxProfile');
const c1 = { VfxProfile, AttackPattern: doc('AttackPattern'), EquipmentLevelStats: doc('EquipmentLevelStats'), RecoilProfile: doc('RecoilProfile') };
// Bút giả: ghi mọi lệnh vẽ.
const but = () => {
  const log = [];
  return { log, g: new Proxy({}, { get: (_, k) => (...a) => { log.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { log.push([k, v]); return true; } }) };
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
  assert.ok(khung(1.02).some(([k, x, y]) => k === 'moveTo' && Math.hypot(x - p.x, y - p.y) < 12));
  assert.ok(khung(1.3).some(([k]) => k === 'lineTo'), 'vệt còn sau 0,25 giây');
  assert.ok(!khung(2.5).some(([k]) => k === 'lineTo' || k === 'arc' || k === 'ellipse'), 'tàn hết');
  ctx.gear.notice = 'hết đạn';
  assert.ok(khung(3).some(([k]) => k === 'quadraticCurveTo'));
  khung(3.6);
  assert.ok(!khung(3.7).some(([k]) => k === 'quadraticCurveTo'), 'dòng báo còn hiện thì không lặp lại');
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
  // Bắt được: khối sáng rời chỗ con vật, 0,25 giây sau về sát tay.
  ctx.gear.beam = { state: 'holding', targetId: 'm', progress: 0.9, grace: 1, graceMax: 1 };
  net(4);
  Object.assign(ctx.gear, { beam: { state: 'idle' }, feedback: [{ kind: 'captured', id: 'm', tick: 9 }], tick: 10 });
  const cho = (t) => { const o = but(); dc.nhip(t); dc.veDuoi(o.g, cam, t); dc.ve(o.g, cam, ctx.player, t); const b = o.log; const i = b.findIndex(([k, v]) => k === 'fillStyle' && v === '#1A1440'); const x = b.slice(i).slice(2, 30).map(([, q]) => q); return x.reduce((m, q) => m + q, 0) / x.length; };
  const [dau, cuoi, tay] = [cho(4.02), cho(4.265), cam.toScreen(0, 0, 0).x];
  assert.ok(Math.abs(dau - cam.toScreen(4, 0, 0.4).x) < 2 && cuoi - tay < (dau - tay) * 0.5, `${dau} ${cuoi} ${tay}`);
});

test('Stasis Gun: lục giác mất dần từng cạnh theo thời gian còn lại, con miễn nhiễm thì không có vòng', () => {
  const ve = (state) => {
    const ctx = tao('TOL-602', { creatures: [{ ...con }] });
    const dc = createDungCu(ctx, { calm: () => false });
    const khung = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return (dem) => b.log.filter(([k]) => k === dem).length; };
    khung(1);
    ctx.events.emit('gear:shot', { id: 'TOL-602', dirX: 1, dirZ: 0, hitId: 'm' });
    // Hạt của phát bắn tan hết sau nửa giây, còn lại vòng và vài hạt bay quanh.
    const dem = [3, 2, 1, 0.1].map((con_) => { Object.assign(ctx.creatures[0], { state, stasisTime: state === 'stasis' ? con_ : 0 }); khung(5 - con_ - 0.01); return khung(5 - con_)('arc'); });
    Object.assign(ctx.creatures[0], { state: 'drift', stasisTime: 0 });
    return { dem, het: khung(5.05)('lineTo') };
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
  ctx.gear.mining = { nodeId: 'n' };
  const cho = [90, 45, 0.01].map((d, i) => { ctx.map.nodes[0].durability = d; khung(1 + i / 10); khung(1.02 + i / 10); return ctx.render.denTam.find((o) => o.manh === 1); });
  cho.forEach((den, i) => gan(den.x - 2, [-0.4, 0, 0.4][i], 0.02, 'lưỡi đi từ mép này sang mép kia'));
  assert.ok(cho[0].tam > 0 && /^#[0-9a-f]{6}$/i.test(cho[0].mau));
  Object.assign(ctx.player, { x: 1.2 }); // sát node, nòng đã vượt quá chỗ chạm
  ctx.map.nodes[0].durability = 90;
  gan(khung(1.4).filter(([k]) => k === 'moveTo').reduce((n, [, x]) => Math.min(n, x), 9e9), cam.toScreen(1.5, 0, 0.35).x, 2, 'điểm phát nằm trước chỗ chạm');
  ctx.gear.mining = { nodeId: null };
  khung(3); khung(5);
  assert.ok(!khung(5.02).some(([k]) => k === 'moveTo' || k === 'arc'));
  assert.deepEqual(ctx.render.denTam, []);
});

test('người chơi: Dash, trúng đòn, Oxy thấp, nhặt đồ bay theo ba lô, lúc bất tử thì không rò khí', () => {
  const canh = (them = {}) => {
    const ctx = tao('TOL-601', { trip: { state: 'flying' }, drops: [], player: { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, oxygen: 300, oxygenMax: 330, mode: 'flying', ...them } });
    const dc = createDungCu(ctx, { calm: () => false });
    const khung = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log.filter(([k]) => ['fill', 'stroke'].includes(k)).length; };
    khung(1);
    return { ctx, khung };
  };
  const dung = canh();
  assert.equal(dung.khung(1.02) + dung.khung(2), 0, 'đứng yên, đủ Oxy thì không có gì');
  dung.ctx.events.emit('player:dash');
  assert.ok(dung.khung(2.02) > 0);
  const don = { oxyLoss: 8, pushX: 3, pushZ: 0 };
  const trung = canh();
  trung.ctx.events.emit('creature:hit', don);
  assert.ok(trung.khung(1.02) > 0 && trung.khung(1.9) > 0, 'khí còn rò sau khi trúng');
  assert.equal(trung.khung(4) + trung.khung(4.02), 0, 'rồi hết');
  const batTu = canh({ invulnerable: true });
  batTu.ctx.events.emit('creature:hit', don);
  assert.equal(batTu.khung(1.02), 0);
  const nhip = (oxygen) => { // số hơi thở trong 6 giây
    const tho = canh({ oxygen });
    let [hoi, co] = [0, false];
    for (let i = 1; i <= 300; i++) { const nay = tho.khung(1 + i * 0.02) > 0; if (nay && !co) hoi++; co = nay; }
    return hoi;
  };
  const [vua, can] = [nhip(80), nhip(10)];
  assert.ok(vua >= 3 && can > vua * 1.6, `càng cạn thở càng gấp: ${vua} ${can}`);
  assert.equal(nhip(90), 0, 'trên 25% thì thở thường');
  // Nhặt: món biến mất ở sát người thì có hình bay, biến mất ở xa thì không.
  const nhat = (x) => { const o = canh(); o.ctx.drops = [{ id: 'd', scene: 'wake', x, z: 0, stack: { itemId: 'RES-101', qty: 2 } }]; o.khung(1.02); return o; };
  const gan = nhat(1);
  gan.ctx.drops[0].stack.qty = 1; // Cargo chỉ còn chỗ cho một phần
  assert.ok(gan.khung(1.04) > 0);
  const xa = nhat(9);
  xa.ctx.drops = [];
  assert.equal(xa.khung(1.04), 0);
});

test('khí đẩy: hai lưỡi luôn ngược hướng bay trên màn, tăng tốc dài gấp đôi bay đều, thả phím thì tắt trong 0,2 giây', () => {
  const may = () => {
    const ctx = tao('TOL-601', { trip: { state: 'flying' }, drops: [], player: { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, oxygen: 300, oxygenMax: 330, mode: 'flying' } });
    const dc = createDungCu(ctx, { calm: () => true });
    let t = 1;
    // Trả đầu nhọn của hai lưỡi trắng (điểm cuối của nửa đường cong đầu), so với giữa người.
    const khung = (vx, vz, phim = 1, dashing = false) => {
      t += 0.02;
      const L = Math.hypot(vx, vz) || 1;
      Object.assign(ctx.player, { vx, vz, dashing });
      ctx.input = { moveX: (phim * vx) / L, moveZ: (phim * vz) / L };
      const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); b.log.length = 0; dc.phut(b.g, cam, ctx.player, t);
      return b.log.filter(([k]) => k === 'quadraticCurveTo').filter((_, i) => i % 2 === 0).map(([, , , x, y]) => [x, y]);
    };
    return { khung, moc: () => cam.toScreen(0, 0, 0.5) };
  };
  for (let i = 0; i < 8; i++) for (const dash of [false, true]) {
    const a = (i * Math.PI) / 4;
    const [vx, vz] = [Math.cos(a) * 6, Math.sin(a) * 6];
    const { khung, moc } = may();
    const mui = khung(vx, vz, 1, dash);
    assert.equal(mui.length, 6, 'hai lưỡi, mỗi lưỡi ba lớp');
    const p = cam.toScreen(vx, vz, 0.5);
    const [bx, by] = [p.x - moc().x, p.y - moc().y];
    const [mx, my] = [0, 1].map((c) => mui.reduce((s, m) => s + m[c], 0) / 6 - [moc().x, moc().y][c]);
    assert.ok((mx * bx + my * by) / (Math.hypot(mx, my) * Math.hypot(bx, by)) < -0.999, `hướng ${i * 45} ${dash}`);
  }
  const dai = (v) => { const { khung, moc } = may(); let m; for (let i = 0; i < 40; i++) m = khung(v, 0); return Math.hypot(m[4][0] - moc().x, m[4][1] - moc().y); };
  assert.ok(dai(3) > dai(6) * 1.3, 'tăng tốc thì dài hơn hẳn');
  const { khung } = may();
  for (let i = 0; i < 20; i++) khung(6, 0);
  const con = Array.from({ length: 11 }, () => khung(6, 0, 0).length > 0);
  assert.ok(con[7] && !con[10], 'tắt dần, không tắt phụt');
  // Có canvas thì dán bằng ảnh để lớp ánh sáng chừa ra, và không bị nhầm là hình người.
  const ctx = tao('TOL-601', { input: { moveX: 1, moveZ: 0 }, player: { x: 0, z: 0, vx: 6, vz: 0, faceX: 1, faceZ: 0, mode: 'flying' } });
  const [to, b] = [but(), but()];
  const dc = createDungCu(ctx, { calm: () => false, makeCanvas: () => ({ getContext: () => to.g }) });
  dc.nhip(1); dc.veDuoi(b.g, cam, 1); b.log.length = 0; dc.phut(b.g, cam, ctx.player, 1);
  assert.deepEqual(b.log.map(([k, ...v]) => [k, v.length]), [['drawImage', 9]]);
  assert.ok(to.log.some(([k]) => k === 'fill'));
});

test('khựng hình và rung màn: vẽ khung trúng rồi mới giữ, trúng đòn từ 15 Oxy mới rung, Giảm chuyển động thì tắt', () => {
  const may = (yen, loss) => {
    const ctx = tao('TOL-603', { trip: { state: 'flying' }, drops: [], creatures: [con], player: { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, oxygen: 300, oxygenMax: 330, mode: 'flying' } });
    const dc = createDungCu(ctx, { calm: () => yen });
    const ve = (t) => { if (dc.giuHinh(t)) return false; const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return true; };
    ve(1);
    if (loss) ctx.events.emit('creature:hit', { oxyLoss: loss, pushX: 1, pushZ: 0 }); else ctx.events.emit('gear:shot', { id: 'TOL-603', dirX: 1, dirZ: 0, hitId: 'm' });
    return { dc, ve };
  };
  const giu = (yen) => { const { ve } = may(yen); return [0, 1, 2, 3, 4].map((i) => ve(1.016 + i / 59)); };
  assert.deepEqual(giu(false), [true, false, false, true, true], 'khung trúng đứng lại 3 nhịp 60 Hz');
  assert.deepEqual(giu(true), [true, true, true, true, true]);
  const rung = (yen, loss) => { const { dc, ve } = may(yen, loss); ve(1.02); ve(1.04); return dc.rung(); };
  assert.ok(rung(false, 15) > 3 && rung(false, 14) === 0 && rung(true, 15) === 0);
});

test('báo đòn: vạch chạy hết vùng đúng lúc đòn ra, màu khớp với vùng, đòn ra thì vạch tắt', () => {
  const [lao, vong, non] = [{ shape: 'line', x: 0, z: 0, dirDeg: 0, range: 4, radius: 0.5 }, { shape: 'circle', x: 0, z: 0, range: 2.5 }, { shape: 'cone', x: 0, z: 0, dirDeg: 90, range: 4, coneDeg: 120 }];
  const xa = (net) => Math.max(...net.map(([x, z]) => Math.hypot(x, z)));
  assert.deepEqual([vachBao(lao, 1)[1], vachBao(lao, 0)[1]], [[4, 0], [0, 0]]);
  gan(xa(vachBao(vong, 0, 0.4)), 2.5); gan(xa(vachBao(vong, 1, 0.4)), 0.4);
  gan(xa(vachBao(non, 1)), 4);
  for (const at of [lao, vong, non]) assert.ok(xa(vachBao(at, 1)) <= xa(attackPoly(at)) + 1e-9, at.shape);
  for (const at of [lao, vong, non, { ...non, range: 2 }]) assert.equal(VfxProfile.find((r) => r.Event === 'creature:mark' && r.Result.split('|').includes(ketDon(at))).ColorRamp, mauDon(at), 'cùng màu với nền vùng báo');

  const eel = { ...con, speciesId: 'DL-G05', hp: 10, maxHp: 10 };
  const ctx = tao('TOL-603', { creatures: [eel], render: {} });
  const dc = createDungCu(ctx, { calm: () => false });
  const co = (t, mau) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log.some(([k, v]) => k === 'strokeStyle' && v === mix(mau, mau, 0)); };
  const at = { name: 'eel_electric', shape: 'circle', x: 4, z: 0, range: 2.5, dirDeg: 0 };
  eel.attack = { ...at, phase: 'telegraph', t: 0.02 };
  assert.ok(co(1, '#FF3B30'), 'hiện ngay khung đầu của pha Báo trước');
  co(1.02, '#000000');
  assert.ok(ctx.render.denTam.some((d) => d.manh < 0.5), 'thân sáng dần, lúc đầu còn nhạt');
  eel.attack = { ...at, phase: 'active', t: 0.02 };
  assert.ok(co(2, '#FFC2B8'), 'tia tỏa ra ở khung đầu pha Đánh');
  eel.attack = null;
  assert.ok(!co(3, '#FF3B30'));
});

test('vạch báo đầy theo giây báo thật của đòn, không theo số gốc trong bảng (luật 72a)', () => {
  const ve = (t, telegraph) => {
    const eel = { ...con, speciesId: 'DL-G05', hp: 10, maxHp: 10, attack: { name: 'eel_electric', shape: 'circle', x: 4, z: 0, range: 2.5, dirDeg: 0, phase: 'telegraph', t, telegraph } };
    const dc = createDungCu(tao('TOL-603', { creatures: [eel], render: {} }), { calm: () => false });
    const b = but(); dc.nhip(1); dc.veDuoi(b.g, cam, 1); dc.ve(b.g, cam, { x: 0, z: 0 }, 1); return JSON.stringify(b.log);
  };
  assert.equal(ve(1, 1.2), ve(0.5, 0.6), 'cùng tỉ lệ thì vạch ở cùng chỗ');
  assert.notEqual(ve(1, 1.2), ve(1, 1), 'báo lâu hơn thì ở giây 1,0 vạch chưa tới mép');
});

test('thương tích: qua 70% và 30% thì văng giọt, dưới 30% thì rỉ, chết thì tắt dần rồi hết', () => {
  const thu = { ...con, hp: 10, maxHp: 10 };
  const ctx = tao('TOL-603', { creatures: [thu] });
  const dc = createDungCu(ctx, { calm: () => false });
  const net = (t) => { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log.filter(([k]) => k === 'fill').length; };
  net(1);
  const o = [[8, false], [6.9, true], [5, false], [2.9, true]].map(([hp, can], i) => { thu.hp = hp; const t = 2 + i * 2; net(t); assert.equal(net(t + 0.05) > 0, can, `hp ${hp}`); return can; });
  assert.equal(o.length, 4);
  let ri = 0;
  for (let t = 10; t < 11; t += 0.05) ri = Math.max(ri, net(t));
  assert.ok(ri > 0, 'còn rỉ lâu sau khi trúng');
  ctx.creatures = [];
  net(14);
  ctx.events.emit('creature:died', { id: 'm', speciesId: 'DL-G01', kg: 1, x: 4, z: 0 });
  net(14.1);
  assert.ok(net(14.2) > 0 && net(16) === 0);
});

test('Scrapmaw: lõi đập không quá 3 lần mỗi giây, lộ và khép báo một lần, vỡ lõi không tràn kho hạt', () => {
  for (let T = 6; T > 0.1; T -= 0.1) assert.ok((nhipLoi(T) - nhipLoi(T - 0.1)) / 0.1 <= 3.0001);
  assert.ok(nhipLoi(0) === 0 && Math.abs(nhipLoi(2) - nhipLoi(2.0001)) < 0.001);
  const than = { id: 'BS-1', speciesId: 'BS-1', part: 'body', x: 4, z: 0, radius: 1.4, hp: 100, maxHp: 100, state: 'alert' };
  const boss = { id: 'BS-1', state: 'p2', x: 4, z: 0, radius: 1.4, exposed: false, exposedTime: 0, anchors: [], core: { x: 0, z: 9, attack: null } };
  const ctx = tao('TOL-603', { creatures: [than], boss, tick: 50 });
  ctx.map.scene = 'cinder';
  const viec = [];
  for (const o of c1.VfxProfile) if (o.Event.startsWith('boss:')) viec.push(o.Event);
  assert.deepEqual([...new Set(viec)].sort(), ['beat', 'break', 'close', 'crack', 'death', 'deflect', 'exposed', 'hurt', 'open', 'phase', 'recoil', 'regrow', 'roar', 'trung', 'vach'].map((k) => `boss:${k}`));
  const dc = createDungCu(ctx, { calm: () => false });
  const lenh = (dem) => { ctx.tick += 1; const t = ctx.tick / 50; const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); return b.log.filter(([k]) => k === dem).length; };
  assert.equal(lenh('fill') + lenh('ellipse'), 0, 'lõi đóng thì không có gì');
  boss.exposed = true;
  for (let T = 2.5; T > 0; T -= 0.02) { boss.exposedTime = T; lenh('fill'); }
  assert.ok(lenh('fill') > 0);
  Object.assign(boss, { exposed: false, exposedTime: 0 });
  assert.ok(lenh('fill') > 0, 'khép');
  for (let i = 0; i < 60; i++) lenh('fill');
  assert.equal(lenh('fill'), 0);
  Object.assign(boss, { state: 'dead' });
  lenh('fill');
  assert.ok(lenh('fill') < 20, 'thân chưa gục thì mảnh chưa bung');
  for (let i = 0; i < GIAY_LOI_VO * 50; i++) lenh('fill');
  assert.ok(lenh('fill') > 20, 'lõi vỡ');
  for (let i = 0; i < 100; i++) lenh('fill');
  assert.equal(lenh('fill'), 0, 'tàn hết');
});

test('cảnh vật: khoáng sản lấp lánh ở gần, Beacon dò sóng, sửa phòng đang đứng thì sóng lan và vách xa sáng sau, tàu cập xong kẹp neo đóng', () => {
  const dem = (b) => b.log.filter(([k]) => ['fill', 'stroke'].includes(k)).length;
  const bay = (x, vat) => {
    const ctx = tao('TOL-601', { creatures: [] });
    Object.assign(ctx.map, vat === 'node' ? { nodes: [{ id: 'n', kind: 'Node', x, z: 0 }] } : { beacons: [{ id: 'b', active: true, x, z: 1 }] });
    const dc = createDungCu(ctx, { calm: () => false });
    let n = 0;
    for (let t = 1; t < 7; t += 0.02) { const b = but(); dc.nhip(t); dc.veDuoi(b.g, cam, t); dc.ve(b.g, cam, ctx.player, t); n += dem(b); }
    return n;
  };
  for (const vat of ['node', 'beacon']) assert.ok(bay(3, vat) > 0 && bay(60, vat) === 0, `${vat}: ở gần thì có, ngoài khung thì không`);

  const g = { where: 'station', rooms: { KH04: false }, milestones: {}, equipment: {} };
  const ctx = tao(null, { game: g, tram: { phong: 'KH04' }, render: {} });
  const dc = createDungCu(ctx, { calm: () => false });
  const tram = (t) => { const b = but(); dc.veCanh(b.g, cam, t); return b; };
  tram(1);
  assert.equal(dem(tram(1.02)), 0);
  g.rooms.KH04 = true;
  tram(1.04);
  const vach = (t) => new Set(tram(t).log.filter(([k]) => k === 'moveTo').map(([, x, y]) => `${Math.round(x)},${Math.round(y)}`)).size;
  assert.ok(ctx.render.denTam && vach(1.2) > 0, 'máy tóe tia trước');
  const luc = [1.5, 1.7, 1.9, 2.1, 2.3, 2.5].map(vach);
  assert.ok(luc[0] === 0 && Math.max(...luc) > 0 && dem(tram(4)) === 0, `rồi sóng tới vách, sau đó hết: ${luc}`);
  assert.equal(dem(tram(4.02)), 0, 'không lặp lại');

  const tau = { id: 1, type: 'TA02', state: 'docking', timer: 1 };
  Object.assign(ctx, { trade: { time: 0, docks: [{ ship: tau }], layout: { docks: [{ x: 0, z: 4 }] } }, c1: { ...c1, so: { Ship: { c1: { DockingDuration: 3, UndockingDuration: 2 } } } } });
  g.where = 'port';
  let ham = 0;
  for (let i = 0; i < 30; i++) { ctx.trade.time += 0.02; tau.timer -= 0.02; ham += dem(tram(5 + i * 0.02)); }
  assert.ok(ham > 0, 'đang cập thì phụt hãm');
  tram(7);
  tau.state = 'waiting';
  tram(7.02);
  assert.ok(dem(tram(7.06)) > 0 && dem(tram(9)) === 0, 'kẹp neo đóng một lần');
});

test('chớp nòng bám nòng lúc súng đang nâng lên, sau 0,15 giây thì thôi', () => {
  const v = createVfx(tao('TOL-603'), { calm: () => false });
  const nong = { x: 0, z: 0, h: 0.7 };
  v.khung(cam, 1);
  v.phat('gear:shot', 'TOL-603', 'Miss', { ...nong }, { x: 9, z: 0, h: 0.3 }, { theoA: () => nong });
  const vong = (t, x) => { nong.x = x; v.khung(cam, t); const b = but(); v.ve(b.g, 'Over'); return b.log.find(([k]) => k === 'ellipse')?.[1]; };
  const [dau, theo, thoi] = [vong(1.04, 0), vong(1.06, 1), vong(1.2, 2)];
  const mot = cam.toScreen(1, 0, 0.7).x - cam.toScreen(0, 0, 0.7).x;
  gan(theo - dau, mot, 6);
  assert.ok(thoi - theo < mot * 0.5);
});

test('đèn chập: tia lửa rơi xuống từ bóng đèn, vẽ được cả khi không có súng (trong trạm)', () => {
  const ctx = tao(null);
  const dc = createDungCu(ctx, { calm: () => false });
  const cao = (t) => { const b = but(); dc.veCanh(b.g, cam, t); const y = b.log.filter(([k]) => k === 'moveTo').map(([, , v]) => v); return y.length ? y.reduce((m, v) => m + v, 0) / y.length : null; };
  assert.equal(cao(1), null);
  ctx.events.emit('light:spark', { x: 0, z: 0, h: 2 });
  const [dau, sau] = [cao(1.04), cao(1.3)];
  assert.ok(sau > dau + 20, `${dau} ${sau}`);
  assert.equal(cao(2), null);
});

test('hình bay tới đích đang di chuyển: theo() đọc lại mỗi khung', () => {
  const v = createVfx(tao('TOL-601'), { calm: () => false });
  const dich = { x: 1, z: 0, h: 0.7 };
  v.khung(cam, 1);
  v.phat('item:pickup', null, null, { x: 0, z: 0, h: 0.3 }, { ...dich }, { theo: () => dich });
  dich.x = 5;
  v.khung(cam, 0.999 + VfxProfile.find((r) => r.VfxProfileID === 'pickup_fly').LifeSeconds);
  const b = but();
  v.ve(b.g, 'Over');
  const [, x, y] = b.log.find(([k]) => k === 'arc');
  const p = cam.toScreen(5, 0, 0.7);
  assert.ok(Math.hypot(x - p.x, y - p.y) < 6);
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
  assert.equal(JSON.stringify(chay([1.02, 1.05, 1.08, 1.12]).log), JSON.stringify(chay([1.12]).log));
  const { ctx, v } = chay([1.02]);
  ctx.map = {};
  v.khung(cam, 1.03);
  assert.equal(v.dem(), 0);
});
