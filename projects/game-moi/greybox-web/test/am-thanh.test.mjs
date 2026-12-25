// Bộ phát âm thanh (GD-127): src/am-thanh/, chạy với AudioContext giả.
import { test, assert, gan, busGia, docJson } from './khung.mjs';
import { createMay } from '../src/am-thanh/may.mjs';
import { createAmThanh } from '../src/am-thanh/index.mjs';
import { AM, TOI_DA, HA_KHI_NOI, BU_TONG } from '../src/am-thanh/bang.mjs';

const GOI = docJson('am-thanh/bo-am.json');

function acGia() {
  const ts = (v = 0) => ({ value: v, setTargetAtTime(x) { this.value = x; } });
  const nut = (them) => ({ connect(d) { this.toi = d; }, disconnect() {}, ...them });
  const ac = {
    currentTime: 0, state: 'running', destination: {}, nguon: [], mo: 0,
    createGain: () => nut({ gain: ts(1) }),
    createDynamicsCompressor: () => nut({ threshold: ts(), knee: ts(), ratio: ts(), attack: ts(), release: ts() }),
    createBufferSource() {
      const n = nut({ playbackRate: ts(1), loop: false, start() { this.chay = true; }, stop() { this.dung = true; }, het() { this.onended?.(); } });
      ac.nguon.push(n);
      return n;
    },
    decodeAudioData: async () => ({}),
    suspend() { ac.state = 'suspended'; }, resume() { ac.state = 'running'; },
  };
  return ac;
}
const goiGia = { le: 0.25, am: GOI.am.map((a) => ({ ...a, file: a.file.map((f) => ({ ...f, am: '' })) })) };
async function may(them) {
  const ac = acGia();
  const m = createMay(ac, them);
  await m.nap(goiGia);
  return { ac, m };
}

test('gói âm: đủ 18 âm đợt 1, khớp bảng mức, dưới 4 MB, âm lặp có đệm hai đầu', () => {
  assert.equal(GOI.am.length, 18);
  assert.deepEqual(GOI.am.map((a) => a.ten).sort(), Object.keys(AM).sort());
  assert.ok(JSON.stringify(GOI).length < 4e6);
  assert.ok(GOI.le > 0);
  for (const a of GOI.am) for (const f of a.file) {
    assert.ok(f.dai > 0.02 && f.am.startsWith('T2dnU'), `${f.ten} phải là Ogg`); // "OggS"
  }
  for (const ten of ['SFX_Mine_Drill', 'SFX_Pickup']) assert.equal(GOI.am.find((a) => a.ten === ten).file.length, 3);
});

test('tối đa 24 tiếng: cắt tiếng kém quan trọng và cũ nhất, tiếng kém hơn thì không chen được', async () => {
  const { ac, m } = await may();
  m.lap('AMB_Helmet_Breath', 1);
  for (let i = 0; i < 40; i++) { ac.currentTime += 0.05; m.phat('SFX_Dash'); }
  assert.equal(m.soTieng(), TOI_DA);
  assert.equal(m.phat('SFX_Mine_Drill'), false);
  assert.equal(m.phat('SFX_Rifle_Fire'), true);
  assert.equal(m.soTieng(), TOI_DA);
  assert.ok(m.dangKeu().includes('AMB_Helmet_Breath'), 'âm lặp không bị cắt');
  assert.ok(ac.nguon[1].dung && !ac.nguon.at(-1).dung, 'cắt tiếng cũ nhất');
  ac.nguon.at(-1).het();
  assert.equal(m.soTieng(), TOI_DA - 1);
});

test('biến thể: không lặp lại đúng bản vừa nghe, cao độ lệch trong 4%, cảnh báo giữ nguyên cao độ', async () => {
  const { ac, m } = await may();
  let truoc = null;
  const cao = [];
  const bufs = new Set();
  for (let i = 0; i < 60; i++) {
    ac.currentTime += 0.5;
    m.phat('SFX_Mine_Drill');
    const n = ac.nguon.at(-1);
    assert.notEqual(n.buffer, truoc);
    truoc = n.buffer;
    bufs.add(n.buffer);
    cao.push(n.playbackRate.value);
    n.het();
  }
  assert.equal(bufs.size, 3);
  assert.ok(cao.every((c) => Math.abs(c - 1) <= 0.04 + 1e-9) && new Set(cao).size > 10);
  m.phat('SFX_Oxy_Beep');
  assert.equal(ac.nguon.at(-1).playbackRate.value, 1);
  assert.equal(m.phat('SFX_Oxy_Beep'), false, 'cùng lúc thì chỉ một tiếng');
  assert.equal(m.phat('khong-co'), false);
});

test('âm lặp: lặp phần giữa của file, đổi bản thì chuyển chéo, mức 0 thì tắt', async () => {
  const { ac, m } = await may();
  m.lap('AMB_Helmet_Breath', 1, { ban: 0 });
  const a = ac.nguon.at(-1);
  assert.ok(a.loop);
  gan(a.loopStart, GOI.le);
  gan(a.loopEnd, GOI.le + GOI.am.find((x) => x.ten === 'AMB_Helmet_Breath').file[0].dai);
  m.lap('AMB_Helmet_Breath', 1, { ban: 0 });
  assert.equal(ac.nguon.length, 1, 'gọi mỗi khung không sinh thêm tiếng');
  m.lap('AMB_Helmet_Breath', 1, { ban: 3 });
  assert.ok(a.dung);
  assert.equal(m.soTieng(), 1);
  m.lap('AMB_Helmet_Breath', 0);
  assert.equal(m.soTieng(), 0);
});

test('âm lượng: năm đường riêng, giọng nói hạ tiếng khác 6 dB rồi trả lại', async () => {
  const { ac, m } = await may();
  m.phat('SFX_Dash');
  const hieuUng = ac.nguon.at(-1).toi.toi;
  m.phat('SFX_Oxy_Beep');
  const canhBao = ac.nguon.at(-1).toi.toi;
  assert.notEqual(hieuUng, canhBao);
  const nen = hieuUng.toi;
  assert.equal(canhBao.toi, nen);
  m.datMuc({ tong: 50, hieuUng: 0, canhBao: 100 });
  gan(hieuUng.gain.value, 0);
  gan(canhBao.gain.value, 1);
  gan(nen.toi.gain.value, 0.25 * BU_TONG);
  m.noi({});
  const cau1 = ac.nguon.at(-1);
  assert.notEqual(cau1.toi.toi.toi, nen, 'giọng không tự hạ chính nó');
  gan(20 * Math.log10(nen.gain.value), -6, 1e-6);
  gan(nen.gain.value, HA_KHI_NOI);
  m.noi({}); // câu mới cắt câu cũ, vẫn đang hạ
  assert.ok(cau1.dung);
  cau1.het();
  gan(nen.gain.value, HA_KHI_NOI);
  ac.nguon.at(-1).het();
  gan(nen.gain.value, 1);
});

// ---- Nối với game ----
function cuaSoGia() {
  const tao = () => { const n = {}; return { n, addEventListener(t, fn) { (n[t] ??= []).push(fn); }, ban(t, e = {}) { for (const fn of n[t] ?? []) fn(e); } }; };
  return Object.assign(tao(), { document: Object.assign(tao(), { hidden: false }) });
}
async function game(them = {}, { khongMo } = {}) {
  const ac = acGia();
  let soLanTao = 0;
  const cuaSo = cuaSoGia();
  const ctx = {
    tick: 0, events: busGia(), debug: {}, trade: null,
    params: { 'PlayerMovement.MaxMoveSpeed': 5, 'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25, 'OxyWarningProfile.EmergencyThreshold': 0.1, 'GreyboxRules.OxyCriticalBeepSeconds': 1.5, 'GreyboxRules.OxyEmergencyBeepSeconds': 0.7 },
    game: { where: 'trip' }, trip: { state: 'flying', cargoKg: 0 }, map: { scene: 'wake', nodes: [{ id: 'N', kind: 'Node' }, { id: 'L', kind: 'Loose' }] },
    player: { vx: 0, vz: 0, forceX: 0, forceZ: 0, oxygen: 100, oxygenMax: 100, mode: 'flying' },
    gear: { slots: ['TOL-601', 'TOL-604', 'TOL-605'], active: 1, beam: { state: 'idle', progress: 0 }, feedback: [] }, ...them,
  };
  const am = createAmThanh(ctx, { cuaSo, taoAC: () => { soLanTao++; return ac; }, layGoi: async () => goiGia, ngau: () => 0.5 });
  if (!khongMo) { cuaSo.ban('pointerdown'); await am.sanSang(); }
  const buoc = (n = 1) => { ctx.tick += n; ac.currentTime += n / 50; am.cap(); };
  const keu = () => { const d = am.may().dangKeu(); ac.nguon.filter((x) => !x.loop && !x.dung).forEach((x) => x.het()); return d.filter((t) => AM[t] && !/Loop|AMB/.test(t)); };
  const lap = () => am.may().dangKeu().filter((t) => /Loop|AMB/.test(t)).sort();
  return { ac, am, ctx, cuaSo, buoc, keu, lap, soLanTao: () => soLanTao };
}

test('chỉ mở sau lần bấm đầu tiên, và chỉ mở một lần. Ẩn tab thì ngưng', async () => {
  const g = await game({}, { khongMo: true });
  g.ctx.events.emit('player:dash');
  g.am.cap();
  assert.equal(g.soLanTao(), 0);
  assert.equal(g.am.may(), null);
  g.cuaSo.ban('keydown');
  g.cuaSo.ban('pointerdown');
  await g.am.sanSang();
  assert.equal(g.soLanTao(), 1);
  g.cuaSo.document.hidden = true;
  g.cuaSo.document.ban('visibilitychange');
  assert.equal(g.ac.state, 'suspended');
  g.cuaSo.document.hidden = false;
  g.cuaSo.document.ban('visibilitychange');
  assert.equal(g.ac.state, 'running');
});

test('mỗi sự kiện ra đúng tiếng', async () => {
  const g = await game();
  g.buoc();
  const ra = (ten, data) => { g.ac.currentTime += 1; g.ctx.events.emit(ten, data); return g.keu(); };
  assert.deepEqual(ra('player:dash'), ['SFX_Dash']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-601' }), ['SFX_Tether_Fire']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-602' }), ['SFX_Stasis_Fire']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-603' }), ['SFX_Rifle_Fire']);
  assert.deepEqual(ra('node:damage', { nodeId: 'N' }), ['SFX_Mine_Drill']);
  g.ctx.gear.active = 2;
  assert.deepEqual(ra('node:damage', { nodeId: 'N' }), [], 'Thermal Cutter chờ đợt 2');
  assert.deepEqual(ra('node:done', { nodeId: 'N' }), ['SFX_Mine_Break']);
  assert.deepEqual(ra('node:done', { nodeId: 'L' }), []);
  assert.deepEqual(ra('creature:hit', { oxyLoss: 10 }), ['SFX_Player_Hit']);
  assert.deepEqual(ra('hazard:hit', { oxyLoss: 0 }), []);
  g.ctx.player.invulnerable = true;
  assert.deepEqual(ra('creature:hit', { oxyLoss: 10 }), []);
  g.ctx.trip.state = 'extracted';
  assert.deepEqual(ra('player:dash'), [], 'hết chuyến thì thôi');
});

test('nhặt: Cargo nặng thêm thì kêu. Đồ mang sẵn đầu chuyến, bỏ bớt, bắt được thì không', async () => {
  const g = await game();
  g.ctx.trip.cargoKg = 2;
  g.buoc();
  assert.deepEqual(g.keu(), []);
  g.ctx.trip.cargoKg = 2.5;
  g.buoc();
  assert.deepEqual(g.keu(), ['SFX_Pickup']);
  g.ctx.trip.cargoKg = 1;
  g.buoc();
  assert.deepEqual(g.keu(), []);
  g.ctx.trip.cargoKg = 4;
  g.ctx.gear.feedback = [{ kind: 'captured', id: 'C', star: 3 }];
  g.ctx.events.emit('creature:captured', { id: 'C' });
  const buf = g.ac.nguon.at(-1).buffer;
  g.buoc();
  assert.deepEqual(g.keu(), ['SFX_Capture_Success']);
  g.ctx.gear.feedback[0].star = 1;
  g.ac.currentTime += 1;
  g.ctx.events.emit('creature:captured', { id: 'C' });
  assert.notEqual(g.ac.nguon.at(-1).buffer, buf, '1 sao và 3 sao là hai file');
  g.keu();
  g.ctx.events.emit('trip:start');
  g.ctx.trip.cargoKg = 9;
  g.buoc();
  assert.deepEqual(g.keu(), []);
});

test('bíp Oxy: 50% một tiếng, 25% mỗi 1,5 giây, 10% mỗi 0,7 giây, hồi lại thì thôi', async () => {
  const g = await game();
  const dem = (giay) => { let n = 0; for (let i = 0; i < giay * 50; i++) { g.buoc(); n += g.keu().filter((t) => t === 'SFX_Oxy_Beep').length; } return n; };
  g.ctx.player.oxygen = 50;
  g.ctx.events.emit('oxygen:warning', { level: 50 });
  assert.deepEqual(g.keu(), ['SFX_Oxy_Beep']);
  assert.equal(dem(5), 0);
  g.ctx.player.oxygen = 25;
  g.ctx.events.emit('oxygen:warning', { level: 25 });
  assert.equal(dem(6), 4);
  g.ctx.player.oxygen = 10;
  gan(dem(7), 10, 1);
  g.ctx.debug.paused = true;
  assert.equal(dem(3), 0);
  g.ctx.debug.paused = false;
  g.ctx.player.oxygen = 60;
  assert.equal(dem(3), 0);
});

test('âm lặp theo nơi: bay, vào khoang tàu Cinder, tạm dừng, về trạm, ra cảng', async () => {
  const g = await game();
  g.buoc();
  assert.deepEqual(g.lap(), ['AMB_Helmet_Breath', 'AMB_Void_Outer']);
  Object.assign(g.ctx.player, { vx: 4 });
  g.ctx.gear.beam = { state: 'holding', progress: 0.5 };
  g.buoc();
  assert.deepEqual(g.lap(), ['AMB_Helmet_Breath', 'AMB_Void_Outer', 'SFX_Tether_Hold_Loop', 'SFX_Thrust_Loop']);
  const cao = () => g.ac.nguon.filter((n) => n.loop && !n.dung).at(-1).playbackRate.value;
  const thap = cao();
  g.ctx.gear.beam.progress = 0.9;
  g.buoc();
  assert.ok(cao() > thap, 'càng gần bắt xong càng cao');
  Object.assign(g.ctx.player, { vx: 4, forceX: 4 });
  g.ctx.gear.beam.state = 'idle';
  g.ctx.map.scene = 'cinder';
  g.buoc();
  assert.deepEqual(g.lap(), ['AMB_Helmet_Breath'], 'bị luồng cuốn thì bộ đẩy im');
  g.ctx.debug.paused = true;
  g.buoc();
  assert.deepEqual(g.lap(), []);
  for (const where of ['station', 'port']) {
    g.ctx.game.where = where;
    g.buoc();
    assert.deepEqual(g.lap(), ['AMB_Station_Hum']);
  }
  g.ctx.game = null; // Home
  g.buoc();
  assert.deepEqual(g.lap(), []);
});

test('phanh: chỉ kêu lúc vừa bấm và đang bay có tốc độ', async () => {
  const g = await game();
  g.ctx.player.mode = 'braking';
  g.buoc();
  assert.deepEqual(g.keu(), []);
  Object.assign(g.ctx.player, { mode: 'flying', vx: 4 });
  g.buoc();
  g.ctx.player.mode = 'braking';
  g.buoc();
  assert.deepEqual(g.keu(), ['SFX_Brake']);
  g.buoc(20);
  assert.deepEqual(g.keu(), []);
});

test('tàu cập bến: mỗi tàu một lần, còi theo loại tàu', async () => {
  const g = await game({ game: { where: 'port' } });
  const ship = (id, type) => ({ ship: { id, type, state: 'docking' } });
  g.ctx.trade = { docks: [ship(1, 'TA01'), { ship: null }] };
  g.buoc();
  const a = g.ac.nguon.at(-1).buffer;
  assert.deepEqual(g.keu(), ['SFX_Ship_Dock']);
  g.buoc(50);
  assert.deepEqual(g.keu(), []);
  g.ctx.trade.docks[1] = ship(2, 'TA02');
  g.buoc();
  assert.deepEqual(g.keu(), ['SFX_Ship_Dock']);
  assert.notEqual(g.ac.nguon.at(-1).buffer, a);
  g.ctx.trade = { docks: [ship(1, 'TA01')] }; // phiên khác đếm lại từ 1
  g.buoc(50);
  assert.deepEqual(g.keu(), ['SFX_Ship_Dock']);
});

test('nút giao diện: bấm, xác nhận, quay lại, rê chuột. Nút tắt thì im', async () => {
  const g = await game({ game: null });
  const nut = (chinh, lui, disabled = false) => { const b = { disabled, dataset: lui ? { lui: '1' } : {}, classList: { contains: () => chinh } }; return { target: { closest: () => b } }; };
  const buf = (su, e) => { g.ac.currentTime += 1; const n = g.ac.nguon.length; g.cuaSo.document.ban(su, e); return g.ac.nguon.length > n ? g.ac.nguon.at(-1).buffer : null; };
  const bon = [buf('click', nut(false, false)), buf('click', nut(true, false)), buf('click', nut(true, true)), buf('pointerover', nut(false, false))];
  assert.ok(bon.every(Boolean));
  assert.equal(new Set(bon).size, 4);
  assert.equal(buf('click', nut(false, false, true)), null);
  assert.equal(buf('click', { target: { closest: () => null } }), null);
});
