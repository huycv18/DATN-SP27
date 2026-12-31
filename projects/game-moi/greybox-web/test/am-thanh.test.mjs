// Bộ phát âm thanh (GD-127): src/am-thanh/, chạy với AudioContext giả.
import { readFileSync } from 'node:fs';
import { mucAm } from '../src/data/cai-dat.mjs';
import { test, assert, gan, busGia, docJson } from './khung.mjs';
import { createMay } from '../src/am-thanh/may.mjs';
import { createAmThanh } from '../src/am-thanh/index.mjs';
import { AM, TOI_DA, HA_KHI_NOI, BU_TONG } from '../src/am-thanh/bang.mjs';
import { createHash } from 'node:crypto';
import { createGiong, NHOM, CACH_NHOM } from '../src/am-thanh/giong.mjs';
import { CANH, BONG_BONG, CANH_FIZZO, maGheVip } from '../src/data/thoai.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { dungModel } from '../src/nhan-vat/index.mjs';
import { DANG_THANG } from '../src/nhan-vat/dang.mjs';
import { createBuoc, saiCua } from '../src/nhan-vat/buoc.mjs';
import { taoHinh2D } from '../src/nhan-vat/hinh-2d.mjs';
import { driftState, timedState } from '../src/hazard/phase.mjs';

const BO = docJson('am-thanh/bo-am.json');
const HOME = docJson('am-thanh/bo-home.json');
const NGOAI = docJson('am-thanh/bo-ngoai.json');
const GOI = { ...BO, am: [...BO.am, ...NGOAI.am, ...HOME.am] };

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
const MA_CANH = [...new Set([...Object.values(CANH).flat(), ...Object.values(BONG_BONG)].map((d) => d.ma))];
const MA_VIP = [...new Set([...Object.values(CANH_FIZZO).flat().map((d) => d.ma), ...['fizzo', 'dobu'].flatMap((id) => [0, 1, 2].flatMap((i) => [maGheVip(id, false, i), maGheVip(id, true, i)]))])];
const MA_PHIM = [1, 2, 3, 4, 5, 6].map((n) => `intro.k${n}`); // lời kể phim mở đầu (GD-207)
const MA_GIONG = [...MA_CANH, ...Object.values(NHOM).flat(), ...MA_VIP, ...MA_PHIM];
const giongGia = { am: MA_GIONG.map((ten) => ({ ten, file: [{ am: btoa(ten) }] })) }; // giải nén giả trả lại đúng mã
const xaHang = () => new Promise((xong) => setImmediate(xong));
const goiGia = { le: 0.25, am: GOI.am.map((a) => ({ ...a, file: a.file.map((f) => ({ ...f, am: '' })) })) };
async function may(them) {
  const ac = acGia();
  const m = createMay(ac, them);
  await m.nap(goiGia);
  return { ac, m };
}

test('gói âm: đủ âm đợt 1, tiếng bước, đợt 2, 20 âm GD-141, 58 âm GD-145, khớp bảng mức, mỗi gói dưới 4 MB, âm lặp có đệm hai đầu', () => {
  assert.equal(GOI.am.length, 124);
  const chan = GOI.am.find((a) => a.ten === 'SFX_Step').file;
  assert.equal(chan.length, 6);
  assert.ok(chan.every((f) => f.dai < 0.15), 'bước chân ngắn dưới 0,15 giây');
  // MUS_Phim, SFX_Phim (GD-207) ở gói riêng phim-am.json, phim-mo-dau.test.mjs soi
  assert.deepEqual(GOI.am.map((a) => a.ten).sort(), Object.keys(AM).filter((t) => !/_Phim_/.test(t)).sort());
  for (const g of [BO, NGOAI]) assert.ok(JSON.stringify(g).length < 4e6);
  assert.equal(NGOAI.le, BO.le);
  assert.ok(NGOAI.am.some((a) => a.ten === 'AMB_Helmet_Breath') && BO.am.some((a) => a.ten === 'AMB_Station_Hum'));
  assert.deepEqual(HOME.am.map((a) => a.ten), ['SFX_UI_Click']);
  assert.ok(!BO.am.some((a) => a.ten === 'SFX_UI_Click'));
  assert.equal(HOME.le, BO.le);
  assert.ok(JSON.stringify(HOME).length < 4e4, 'gói Home phải nhỏ');
  assert.ok(GOI.le > 0);
  for (const a of GOI.am) for (const f of a.file) {
    assert.ok(f.dai > 0.02 && f.am.startsWith('T2dnU'), `${f.ten} phải là Ogg`); // "OggS"
  }
  for (const ten of ['SFX_Mine_Thermal', 'SFX_Pickup']) assert.equal(GOI.am.find((a) => a.ten === ten).file.length, 3);
});

test('tối đa 24 tiếng: cắt tiếng kém quan trọng và cũ nhất, tiếng kém hơn thì không chen được', async () => {
  const { ac, m } = await may();
  m.lap('AMB_Helmet_Breath', 1);
  // Mỗi âm chỉ chồng được 4 tiếng nên đổ đầy bằng nhiều âm: ba âm mức 5 trước, rồi ba âm mức 6.
  for (const ten of ['SFX_Dash', 'SFX_Tether_Fire', 'SFX_Stasis_Fire', 'SFX_Mine_Break', 'SFX_Session_Start', 'SFX_Product_Ready']) {
    for (let i = 0; i < 4; i++) { ac.currentTime += 0.05; m.phat(ten); }
  }
  assert.equal(m.soTieng(), TOI_DA);
  assert.equal(m.phat('SFX_Mine_Thermal'), false);
  assert.equal(m.phat('SFX_Rifle_Fire'), true);
  assert.equal(m.soTieng(), TOI_DA);
  assert.ok(m.dangKeu().includes('AMB_Helmet_Breath'), 'âm lặp không bị cắt');
  assert.ok(ac.nguon[1].dung && !ac.nguon.at(-1).dung, 'cắt tiếng cũ nhất');
  ac.nguon.at(-1).het();
  assert.equal(m.soTieng(), TOI_DA - 1);
});

test('tiếng dồn: 28 lần mỗi giây như hôm 26/12 thì còn thưa và nhỏ, báo một lần. Khoan và bíp Oxy đúng nhịp vẫn đủ', async () => {
  const { ac, m } = await may();
  const bao = [];
  const cu = console.warn;
  console.warn = (x) => bao.push(x);
  const giay = [0, 0, 0];
  try {
    for (let i = 0; i < 28 * 3; i++) { ac.currentTime = i / 28; if (m.phat('SFX_Enemy_Hit', { ban: 0 })) giay[Math.floor(i / 28)]++; }
  } finally { console.warn = cu; }
  assert.ok(giay[0] <= 10 && giay[1] <= 2 && giay[2] <= 2, giay.join(', '));
  assert.ok(m.soTieng() <= 4, `${m.soTieng()} tiếng chồng`);
  assert.equal(bao.length, 1);
  assert.match(bao[0], /SFX_Enemy_Hit/);
  for (let i = 1; i <= 20; i++) { ac.currentTime = 10 + i * 0.5; assert.ok(m.phat('SFX_Mine_Thermal'), 'cắt nhiệt'); assert.ok(m.phat('SFX_Mine_Salvage'), 'cưa'); }
  for (let i = 1; i <= 20; i++) { ac.currentTime = 40 + i * 0.7; assert.ok(m.phat('SFX_Oxy_Beep'), 'bíp Oxy'); }
});

test('tiếng dồn: hai con trùng mã khác máu, con vật đứng yên thì không kêu trúng đòn', async () => {
  const g = await game();
  const con = (hp) => ({ id: 'x', speciesId: 'DL-G02', state: 'drift', hp, attack: null });
  g.ctx.creatures = [con(30), con(50)];
  for (let i = 0; i < 20; i++) { g.ctx.events.emit('creature:damage', { id: 'x' }); g.ac.currentTime += 1; g.buoc(); }
  assert.deepEqual(g.keu(), []);
});

test('biến thể: không lặp lại đúng bản vừa nghe, cao độ lệch trong 4%, cảnh báo giữ nguyên cao độ', async () => {
  const { ac, m } = await may();
  let truoc = null;
  const cao = [];
  const bufs = new Set();
  for (let i = 0; i < 60; i++) {
    ac.currentTime += 0.5;
    m.phat('SFX_Mine_Thermal');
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
async function game(them = {}, { khongMo, mucAm, layGoiNgoai = async () => goiGia } = {}) {
  const ac = acGia();
  ac.decodeAudioData = async (dem) => ({ ma: new TextDecoder().decode(dem) });
  let soLanTao = 0;
  const cuaSo = cuaSoGia();
  const ctx = {
    tick: 0, events: busGia(), debug: {}, trade: null,
    params: { 'PlayerMovement.MaxMoveSpeed': 5, 'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25, 'OxyWarningProfile.EmergencyThreshold': 0.1, 'GreyboxRules.OxyCriticalBeepSeconds': 1.5, 'GreyboxRules.OxyEmergencyBeepSeconds': 0.7 },
    game: { where: 'trip' }, trip: { state: 'flying', cargoKg: 0 }, map: { scene: 'wake', nodes: [{ id: 'N', kind: 'Node' }, { id: 'L', kind: 'Loose' }] },
    player: { vx: 0, vz: 0, forceX: 0, forceZ: 0, oxygen: 100, oxygenMax: 100, mode: 'flying' },
    gear: { slots: ['TOL-601', 'TOL-604', 'TOL-605', 'TOL-606'], active: 1, beam: { state: 'idle', progress: 0 }, feedback: [] }, ...them,
  };
  const nhac = []; // nhạc nền có phép kiểm riêng (nhac-nen.test), ở đây chỉ xem game đưa gì sang
  const am = createAmThanh(ctx, { cuaSo, taoAC: () => { soLanTao++; return ac; }, layGoi: async () => goiGia, layGoiHome: async () => goiGia, layGoiNgoai, layGiong: async () => giongGia, ngau: () => 0.5, mucAm, taoNhac: () => ({ cap: (c) => nhac.push(c) }) });
  if (!khongMo) { cuaSo.ban('pointerdown'); await am.sanSang(); }
  const buoc = (n = 1) => { ctx.tick += n; ac.currentTime += n / 50; am.cap(); };
  const keu = () => { const d = am.may().dangKeu(); ac.nguon.filter((x) => !x.loop && !x.dung).forEach((x) => x.het()); return d.filter((t) => AM[t] && !/Loop|AMB/.test(t)); };
  const lap = () => am.may().dangKeu().filter((t) => /Loop|AMB/.test(t)).sort();
  return { ac, am, ctx, cuaSo, buoc, keu, lap, nhac, soLanTao: () => soLanTao };
}

test('gói ngoài không gian: ở trạm chưa tải, đứng ở Cửa khí mới tải, và chỉ tải một lần', async () => {
  let lan = 0;
  const g = await game({}, { layGoiNgoai: async () => { lan += 1; return goiGia; } });
  g.ctx.game = { where: 'station', rooms: {} };
  g.ctx.tram = { phong: 'ngu' };
  g.buoc(3);
  assert.equal(lan, 0);
  g.ctx.tram.phong = 'cuakhi';
  g.buoc(3);
  await new Promise((xong) => setTimeout(xong, 0));
  assert.equal(lan, 1);
});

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
  g.ac.resume = async () => { throw new Error('đang có cuộc gọi'); };
  g.cuaSo.document.ban('visibilitychange'); // bị từ chối thì không ném lỗi ra trang
  g.ac.state = 'interrupted';
  g.ac.resume = async () => { g.ac.state = 'running'; };
  g.cuaSo.ban('pointerdown');
  assert.equal(g.ac.state, 'running');
});

test('gói Home tới trước thì tiếng bấm kêu ngay, gói lớn hỏng hay chưa về cũng vậy, cú bấm đầu được phát bù trong 0,3 giây', async () => {
  const mot = async ({ tre, goiLon = () => new Promise(() => {}), tong }) => {
    const ac = acGia();
    const cuaSo = cuaSoGia();
    let gio = 0;
    let moHome;
    const am = createAmThanh({ events: busGia() }, { cuaSo, taoAC: () => ac, dongHo: () => gio, ngau: () => 0.5, mucAm: () => (tong === undefined ? {} : { tong }),
      truoc: new Promise(() => {}), truocHome: Promise.resolve(), layGoi: goiLon,
      layGoiHome: () => new Promise((xong) => { moHome = () => xong({ le: goiGia.le, am: goiGia.am.filter((a) => a.ten === 'SFX_UI_Click') }); }),
      layGiong: async () => giongGia });
    const nut = { disabled: false, dataset: {}, classList: { contains: () => false }, closest: () => nut };
    cuaSo.ban('keydown');
    cuaSo.document.ban('click', { target: nut }); // Enter: click tới cùng lúc, máy chưa có
    await xaHang();
    gio = tre;
    moHome();
    await xaHang();
    await xaHang();
    return { am, cuaSo, nut, ac };
  };
  const g = await mot({ tre: 200 });
  assert.deepEqual(g.am.may().dangKeu(), ['SFX_UI_Click']);
  g.ac.currentTime += 1;
  g.cuaSo.document.ban('click', { target: g.nut });
  assert.equal(g.am.may().dangKeu().length, 2);
  assert.deepEqual((await mot({ tre: 500 })).am.may().dangKeu(), [], 'muộn quá thì bỏ');
  const hong = await mot({ tre: 100, goiLon: async () => { throw new Error('404'); } });
  assert.deepEqual(hong.am.may().dangKeu(), ['SFX_UI_Click']);
});

test('nhạc nền: đúng bài theo chỗ đứng, thanh Nhạc về 0 thì tắt', async () => {
  let muc = {};
  const g = await game({ game: null }, { mucAm: () => muc });
  const xem = () => { g.buoc(); const { bat, bai } = g.nhac.at(-1); return { bat, bai }; };
  assert.deepEqual(xem(), { bat: true, bai: 'menu' }, 'ở Home là bài menu');
  g.ctx.game = { where: 'station', rooms: {} };
  assert.equal(xem().bai, 'tram');
  g.ctx.game.where = 'port';
  g.ctx.trade = { docks: [{ ship: { state: 'waiting' } }, { ship: null }, { ship: { state: 'done' } }] };
  assert.equal(xem().bai, 'cang');
  assert.deepEqual(g.nhac.at(-1).lop, { tau1: 1, tau2: 0, tau3: 0 });
  g.ctx.trade = null;
  g.ctx.game.where = 'trip';
  assert.equal(xem().bai, 'ngoai');
  g.ctx.map.scene = 'cinder';
  g.ctx.map.zones = [{ id: 'C6', minX: 40, maxX: 50, minZ: 0, maxZ: 10 }];
  assert.equal(xem().bai, 'cinder');
  Object.assign(g.ctx.player, { x: 45, z: 5 });
  assert.equal(xem().bai, null, 'vào phòng Scrapmaw thì lặng');
  g.ctx.boss = { state: 'p1', anchors: [{ broken: true }, { broken: false }, { broken: false }], exposed: 0 };
  assert.equal(xem().bai, 'boss');
  assert.deepEqual(g.nhac.at(-1).lop, { neo1: 1, neo2: 0, neo3: 0, loi: 0 });
  Object.assign(g.ctx.boss, { state: 'p2', anchors: [{ broken: true }, { broken: true }, { broken: true }], exposed: 3 });
  assert.equal(xem().bai, 'boss');
  assert.deepEqual(g.nhac.at(-1).lop, { neo1: 1, neo2: 0, neo3: 0, loi: 1 }, 'lõi lộ thì đổi đoạn');
  g.ctx.boss.state = 'dead';
  assert.equal(xem().bai, null, 'hạ xong thì tắt, còn lõi ngân');
  muc = { nhac: 0 };
  assert.equal(xem().bat, false);
});

test('nhạc nền: câu nhấn đọc từ bản lưu, mỗi chuyện một lần', async () => {
  const g = await game({ game: null });
  const cau = () => { g.buoc(); return g.nhac.at(-1).cau; };
  const luu = { where: 'station', rooms: { KH05: false }, day: 1, lastResult: null };
  g.ctx.game = luu;
  assert.deepEqual(cau(), [], 'vừa nạp bản lưu thì không kêu');
  luu.rooms.KH05 = true;
  assert.deepEqual(cau(), ['sua:KH05']);
  luu.day = 2;
  assert.deepEqual(cau(), ['ngayMoi']);
  luu.lastResult = { outcome: 'failed' };
  assert.deepEqual(cau(), [], 'thất bại đã có SFX_Expedition_Fail, nhạc không nhấn chồng');
  luu.lastResult = { outcome: 'extracted' };
  assert.deepEqual(cau(), []);
  luu.where = 'trip';
  cau();
  g.ctx.cargo = { stacks: [{ itemId: 'BPR-TOL-605', qty: 1 }] };
  assert.deepEqual(cau(), ['banVe']);
  assert.deepEqual(cau(), []);
  g.ctx.game = { where: 'station', rooms: { KH05: true }, day: 9 };
  assert.deepEqual(cau(), [], 'đổi bản lưu');
});

test('khoan đập (GD-153): mồi, vào vòng từ nhịp đầu, nhả thì một cú yếu', async () => {
  const g = await game();
  const dang = () => g.am.may().dangKeu().filter((t) => t.startsWith('SFX_Mine')).sort();
  g.buoc();
  g.ctx.gear.mining = { nodeId: 'N' };
  g.buoc();
  assert.deepEqual(dang(), ['SFX_Mine_Drill_Start'], 'chưa tới nhịp thì chỉ có mồi');
  g.keu();
  g.ctx.events.emit('node:damage', { nodeId: 'N' });
  g.buoc(); g.buoc();
  assert.deepEqual(dang(), ['SFX_Mine_Drill'], 'một vòng, không chồng thêm mỗi khung');
  g.ctx.gear.mining = { nodeId: null };
  g.buoc();
  assert.deepEqual(dang(), ['SFX_Mine_Drill_Stop']);
});

test('mỗi sự kiện ra đúng tiếng', async () => {
  const g = await game();
  g.buoc();
  const ra = (ten, data) => { g.ac.currentTime += 1; g.ctx.events.emit(ten, data); return g.keu(); };
  assert.deepEqual(ra('player:dash'), ['SFX_Dash']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-601' }), ['SFX_Tether_Fire']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-602' }), ['SFX_Stasis_Fire']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-603' }), ['SFX_Rifle_Fire']);
  assert.deepEqual(ra('node:damage', { nodeId: 'N' }), [], 'khoan không kêu theo từng nhịp, nó chạy vòng');
  g.ctx.gear.active = 2;
  assert.deepEqual(ra('node:damage', { nodeId: 'N' }), ['SFX_Mine_Thermal']);
  g.ctx.gear.active = 3;
  assert.deepEqual(ra('node:damage', { nodeId: 'N' }), ['SFX_Mine_Salvage']);
  assert.deepEqual(ra('door:open', { id: 'D1', by: 'socket' }), ['SFX_Door_Unlock']);
  assert.deepEqual(ra('door:open', { id: 'D1' }), []);
  assert.deepEqual(ra('boss:down'), ['SFX_Core_Break']);
  assert.deepEqual(ra('creature:died', { speciesId: 'DL-G02' }), ['SFX_Enemy_Defeated']);
  assert.deepEqual(ra('gear:shot', { id: 'TOL-603', hitId: 'BS-1' }), ['SFX_Rifle_Fire', 'SFX_Boss_Armor_Clank']);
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
  assert.deepEqual(g.lap(), ['AMB_Cinder_Interior', 'AMB_Helmet_Breath'], 'bị luồng cuốn thì bộ đẩy im');
  g.ctx.debug.paused = true;
  g.buoc();
  assert.deepEqual(g.lap(), []);
  for (const where of ['station', 'port']) {
    g.ctx.game.where = where;
    g.buoc();
    // ra cảng thêm tiếng nền phòng cảng (GD-145), hai lớp
    assert.deepEqual(g.lap(), [...(where === 'port' ? ['AMB_Room_Port', 'AMB_Room_Port'] : []), 'AMB_Station_Hum']);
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

// ---- Giọng đọc (GD-128) ----
test('gói giọng: mỗi mã trong thoai.mjs và mỗi câu ngắn đều có tiếng đủ 98 câu, dưới 3 MB', () => {
  const goi = docJson('am-thanh/bo-giong.json');
  assert.equal(MA_CANH.length, 29);
  assert.equal(MA_VIP.length, 43);
  assert.deepEqual(goi.am.map((a) => a.ten).sort(), [...MA_GIONG].sort());
  assert.ok(JSON.stringify(goi).length < 3e6); // GD-198: nâng từ 1,5 MB để giữ nguyên giọng cũ, gói tải sau khi vào game
  const cu = goi.am.filter((a) => ![...MA_VIP, ...MA_PHIM, 'VO_EMB_08', 'VO_EMB_15', 'VO_EMB_16'].includes(a.ten)).map((a) => a.file[0].am).join('');
  assert.equal(createHash('sha256').update(cu).digest('hex').slice(0, 16), 'b8a35ba566af8dcc', 'giọng cũ Lead đã chọn, không nén lại (GD-212 bỏ VO_EMB_11, GD-218 thu lại VO_EMB_08)');
  for (const a of goi.am) assert.ok(a.file[0].dai > 0.3 && a.file[0].am.startsWith('T2dnU'), `${a.ten} phải là Ogg`);
});

async function boGiong({ cam } = {}) {
  const may = { doc: [], dung: 0, dang: false,
    noi(dem) { may.doc.push(dem); may.dang = true; return () => { may.dung++; may.dang = false; }; },
    dangKeu: () => (may.dang ? ['giong'] : []) };
  const t = { gio: 0 };
  const g = createGiong({ may: () => may, giai: async (b) => atob(b), gio: () => t.gio, layGoi: async () => giongGia, cam: () => !!cam, ngau: () => 0 });
  await g.nap();
  const het = () => { may.dang = false; };
  return { g, may, t, het };
}

test('giọng: câu trong cảnh đọc lần lượt, bấm qua thì im, kể cả đang giải nén', async () => {
  const { g, may, het } = await boGiong();
  g.canh(['VO_EMB_08', 'VO_EMB_09']);
  await xaHang();
  g.canh(['VO_EMB_08', 'VO_EMB_09']);
  assert.deepEqual(may.doc, ['VO_EMB_08'], 'câu sau chờ câu trước xong');
  het();
  g.canh(['VO_EMB_08', 'VO_EMB_09']);
  await xaHang();
  assert.deepEqual(may.doc, ['VO_EMB_08', 'VO_EMB_09']);
  const truoc = may.dung;
  g.canh(['VO_ING_13']);
  assert.equal(may.dung, truoc + 1);
  g.canh([]); // bấm qua trước khi giải nén xong
  await xaHang();
  assert.deepEqual(may.doc, ['VO_EMB_08', 'VO_EMB_09'], 'câu đã bấm qua thì không đọc');
  assert.equal(may.dang, false);
});

test('giọng: không chồng nhau, cùng nhóm cách 20 giây, Oxy sắp cạn cắt được, câu trong cảnh đi trước', async () => {
  const { g, may, t, het } = await boGiong();
  assert.equal(g.ngan('monXong'), true);
  await xaHang();
  assert.equal(g.ngan('quaNong'), false, 'đang có giọng khác');
  assert.equal(g.ngan('oxyCan'), true);
  assert.equal(may.dung, 1);
  await xaHang();
  t.gio = CACH_NHOM - 1;
  het();
  assert.equal(g.ngan('oxyCan'), false, 'nhóm vừa nói');
  assert.equal(g.ngan('quaNong'), true, 'bị từ chối thì chưa tính giờ');
  await xaHang();
  t.gio = CACH_NHOM;
  het();
  assert.equal(g.ngan('monXong'), true);
  await xaHang();
  g.canh(['VO_ING_13']);
  await xaHang();
  assert.equal(may.doc.at(-1), 'VO_ING_13');
  t.gio = 3 * CACH_NHOM;
  assert.equal(g.ngan('oxyCan'), false, 'Oxy không cắt câu trong cảnh');
});

test('giọng: thanh Giọng nói về 0 thì không đọc, không hạ tiếng khác', async () => {
  const { g, may } = await boGiong({ cam: true });
  g.canh(['VO_ING_13']);
  g.ngan('oxyCan');
  await xaHang();
  assert.deepEqual(may.doc, []);
});

test('giọng nối với game: màn thoại, Oxy, cảng', async () => {
  const g = await game();
  let man = null;
  g.cuaSo.document.querySelector = () => man && { dataset: { giong: man } };
  const nghe = async () => { g.buoc(); await xaHang(); g.buoc(); const x = g.ac.nguon.filter((n) => n.buffer?.ma && !n.dung && !n.xong); for (const n of x) { n.xong = true; n.het(); } return x.map((n) => n.buffer.ma); };
  await nghe(); // khung đầu trong game: tải giọng
  man = 'VO_ING_13';
  assert.deepEqual(await nghe(), ['VO_ING_13']);
  man = null;
  g.buoc(); // màn thoại đóng
  g.ctx.events.emit('oxygen:warning', { level: 25 });
  assert.equal(NHOM.oxyCan.includes((await nghe())[0]), true);

  g.ctx.game.where = 'port';
  g.ctx.game.milestones = { ...g.ctx.game.milestones, 'C1.4': 1, 'C1.6': 1 };
  const tau = (id, type, state) => ({ ship: { id, type, state, orderId: id } });
  const trade = g.ctx.trade = { state: 'open', stage: 2, fab: { job: null }, overheated: false, stats: {}, docks: [tau(1, 'TA02', 'docking')], orders: [{ id: 1, patience: 10, patienceMax: 10 }, { id: 2, patience: 10, patienceMax: 10 }] };
  assert.equal((await nghe())[0].slice(0, 6), 'VO_LIN');
  trade.fab.job = { key: 'a' };
  await nghe();
  trade.fab.job = null;
  assert.equal((await nghe())[0].slice(0, 6), 'VO_ING');
  trade.docks = [tau(1, 'TA02', 'waiting'), tau(2, 'TA01', 'waiting')];
  trade.orders[0].patience = 2;
  assert.deepEqual([await nghe()].flat().map((m) => NHOM.sapDi.includes(m)), [true]);
  g.ac.currentTime += CACH_NHOM;
  assert.deepEqual(await nghe(), [], 'mỗi tàu chỉ nhắc một lần');
  trade.docks[1].ship.state = 'done';
  assert.equal(NHOM.tikkoDung.includes((await nghe())[0]), true);

  g.ctx.trade = { ...trade, stage: 'tutorial', stats: { delivered: true }, docks: [tau(9, 'TA01', 'done')] };
  assert.deepEqual(await nghe(), ['VO_TIK_C18_0'], 'bong bóng đi trước câu ngắn');
  assert.deepEqual(await nghe(), []);

  delete g.ctx.game.milestones['C1.6']; // chưa có Linh: tàu không có giọng (G51b)
  g.ac.currentTime += CACH_NHOM;
  g.ctx.trade = { ...trade, stage: 'tutorial', stats: { delivered: true }, docks: [tau(10, 'TA01', 'docking')] };
  assert.deepEqual(await nghe(), []);
  g.ctx.trade.docks[0].ship.state = 'done';
  assert.deepEqual(await nghe(), []);
});

// ---- Bước chân (GD-128) ----
const SO_BUOC = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
function demBuoc(v, giay, yen = false) {
  const m = dungModel(taoDoNghe(T), 'viet', 'tram');
  const buoc = createBuoc();
  const pl = { x: 0, z: 0, vx: v, vz: 0 };
  let cham = 0;
  for (let i = 0; i < giay * 60; i++) {
    pl.x += v / 60;
    buoc.dat({ ...DANG_THANG }, pl, m, 1 / 60, { id: 'viet', so: SO_BUOC, yen });
    cham += buoc.vuaCham;
  }
  return cham;
}

test('bước chân: đi 2 giây ra đúng số bước theo nhịp chân, đứng yên thì 0, chạy dày hơn', () => {
  const mong = (v) => (2 * 2 * v) / saiCua('viet', v, SO_BUOC); // hai chân, mỗi chân một lần mỗi bước đôi
  for (const v of [1.4, 2.3]) assert.ok(Math.abs(demBuoc(v, 2) - mong(v)) <= 1, `${v} u/s: ${demBuoc(v, 2)} bước, mong ${mong(v).toFixed(1)}`);
  assert.ok(demBuoc(2.3, 2) > demBuoc(1.4, 2));
  assert.equal(demBuoc(0, 2), 0);
  assert.equal(demBuoc(1.4, 2, true), demBuoc(1.4, 2), 'bật Giảm chuyển động vẫn đủ bước');
});

test('bước chân: chỉ kêu trong trạm và cảng, không kêu khi mở màn khác, chạy thì to hơn', async () => {
  const g = await game();
  g.ctx.render = { buocChan: { so: 3, chay: false } };
  const tieng = (b) => { g.ac.currentTime += 1; if (b) g.ctx.render.buocChan = b; const truoc = g.ac.nguon.length; g.buoc(); return g.ac.nguon.slice(truoc).filter((n) => !n.loop).map((n) => n.toi.gain.value); };
  g.ctx.game.where = 'station';
  assert.deepEqual(tieng(), [], 'khung đầu chỉ ghi số');
  assert.deepEqual(tieng(), [], 'đứng yên');
  const [di] = tieng({ so: 4, chay: false });
  const [chay] = tieng({ so: 5, chay: true });
  gan(di, AM.SFX_Step.muc);
  assert.ok(chay > di);
  g.ctx.debug.paused = true;
  assert.deepEqual(tieng({ so: 6 }), []);
  g.ctx.debug.paused = false;
  g.ctx.game.where = 'trip';
  assert.deepEqual(tieng({ so: 7 }), []);
  g.ctx.game.where = 'port';
  assert.equal(tieng({ so: 8 }).length, 1);
});

test('bước chân không có WebGL: hình 2D đếm đủ bước, đứng yên thì không', async () => {
  const veRong = { clearRect() {}, drawImage() {}, globalAlpha: 1 };
  const bo = await taoHinh2D({ makeCanvas: () => ({ getContext: () => veRong }), napAnh: async () => ({}) });
  const cam = { scale: () => 1, yawDeg: 45, toScreen: () => ({ x: 0, y: 0 }) };
  const di = (v, giay) => {
    const truoc = bo.chamSan;
    const pl = { x: 0, z: 0, vx: v, vz: 0, faceX: 1, faceZ: 0 };
    for (let i = 0; i < giay * 60; i++) { pl.x += v / 60; bo.ve(veRong, cam, pl, i / 60, { id: 'viet', bo: 'tram', dung: true, so: SO_BUOC }); }
    return bo.chamSan - truoc;
  };
  const mong = (2 * 2 * 1.4) / saiCua('viet', 1.4, SO_BUOC);
  const dem = di(1.4, 2);
  assert.ok(Math.abs(dem - mong) <= 1, `${dem} bước, mong ${mong.toFixed(1)}`);
  assert.equal(di(0, 2), 0);
});

// ---- Đợt 2 ----
test('tiếng báo đòn đi theo hướng con vật trên màn (luật 54)', async () => {
  const g = await game();
  const loa = [];
  g.ac.createStereoPanner = () => { const p = { pan: { value: 0 }, connect() {}, disconnect() {} }; loa.push(p); return p; };
  g.ctx.camera = { toScreen: (x, z) => ({ x: (x - z) * 76, y: -(x + z) * 54 }) };
  g.ctx.player = { ...g.ctx.player, x: 0, z: 0 };
  for (const [x, z] of [[4, -4], [-4, 4], [-3, -3]]) {
    g.ctx.creatures = [{ id: `${x}`, speciesId: 'DL-G05', state: 'attack', x, z, hp: 80, attack: { name: 'eel_bite', phase: 'telegraph' } }];
    g.ac.currentTime += 1;
    g.buoc();
  }
  assert.deepEqual(loa.map((p) => p.pan.value), [0.8, -0.8], 'phải, trái, thẳng sau lưng thì ở giữa');
});

test('Driftlife và Scrapmaw: đổi trạng thái thì ra tiếng một lần', async () => {
  const g = await game();
  const con = { id: 'a', speciesId: 'DL-G05', state: 'drift', hp: 80, attack: null };
  g.ctx.creatures = [con];
  g.buoc();
  const tieng = () => { g.ac.currentTime += 1; g.buoc(); const x = g.am.may().dangKeu().filter((t) => /Enemy|Anchor|Boss|Core/.test(t)); g.ac.nguon.filter((n) => !n.loop).forEach((n) => n.het()); return x; };
  assert.deepEqual(tieng(), []);
  con.state = 'alert';
  assert.deepEqual(tieng(), ['SFX_Enemy_Alert']);
  assert.deepEqual(tieng(), []);
  Object.assign(con, { state: 'attack', attack: { name: 'eel_bite', phase: 'telegraph' } });
  assert.deepEqual(tieng(), ['SFX_Enemy_Telegraph']);
  assert.deepEqual(tieng(), []);
  con.hp = 60;
  g.ctx.events.emit('creature:damage', { id: 'a' });
  assert.deepEqual(tieng(), ['SFX_Enemy_Hit']);
  g.ctx.creatures = [{ id: 'N', speciesId: 'BS-1', part: 'anchor', state: 'drift', hp: 30 }];
  g.ctx.boss = { state: 'idle', anchors: [{ broken: false }], core: {}, exposed: false };
  tieng();
  g.ctx.boss.state = 'p1';
  g.ctx.creatures[0].hp = 20;
  g.ctx.events.emit('creature:damage', { id: 'N' });
  assert.deepEqual(tieng().sort(), ['SFX_Anchor_Crack', 'SFX_Enemy_Alert']);
  g.ctx.boss.anchors[0].broken = true;
  g.ctx.boss.state = 'transition';
  assert.deepEqual(tieng().sort(), ['SFX_Anchor_Break', 'SFX_Boss_Phase']);
  Object.assign(g.ctx.boss, { state: 'p2', exposed: true, core: { attack: { phase: 'telegraph' } } });
  assert.deepEqual(tieng().filter((t) => t !== 'SFX_Core_Expose_Loop'), ['SFX_Core_Discharge']);
  assert.ok(g.lap().includes('SFX_Core_Expose_Loop'));
});

test('cảng: Fabricator, quá nhiệt, làm mát, giao đúng, khách bỏ đi', async () => {
  const g = await game({ game: { where: 'port', rooms: {} } });
  g.ctx.c1 = { so: { Cooling: { c1: { HeatWarningThreshold: 70 } } } };
  const trade = g.ctx.trade = { state: 'open', fab: { job: {}, blocked: [] }, overheated: false, heat: 0, hold: null, stats: { done: 0 }, docks: [{ ship: { id: 1, type: 'TA02', state: 'waiting' } }], orders: [] };
  const tieng = () => { g.ac.currentTime += 1; g.buoc(); const x = g.am.may().dangKeu().filter((t) => AM[t] && !/AMB|Loop|Vent|Warning|Dock/.test(t)); g.ac.nguon.filter((n) => !n.loop).forEach((n) => n.het()); return x.sort(); };
  tieng();
  assert.ok(g.lap().includes('SFX_Fabricator_Loop'));
  trade.fab.job = null;
  trade.stats.done = 1;
  assert.deepEqual(tieng(), ['SFX_Delivery_Accepted', 'SFX_Product_Ready']);
  assert.ok(!g.lap().includes('SFX_Fabricator_Loop'));
  trade.heat = 80;
  trade.hold = { type: 'cool' };
  tieng();
  assert.ok(g.am.may().dangKeu().includes('SFX_Heat_Warning') && g.am.may().dangKeu().includes('SFX_Cooling_Vent'));
  trade.overheated = true;
  trade.docks[0].ship.state = 'undocking';
  assert.deepEqual(tieng(), ['SFX_Machine_Stop', 'SFX_Ship_Left']);
  trade.state = 'report';
  tieng();
  assert.deepEqual(g.lap(), ['AMB_Room_Port', 'AMB_Room_Port', 'AMB_Station_Hum']);
});

test('trạm: ra cửa khí, về trạm, sửa khoang. Nạp bản lưu khác thì không kêu sửa', async () => {
  const g = await game({ game: { where: 'trip', rooms: { KH04: false } } });
  const tieng = (fn) => { g.ac.currentTime += 1; fn?.(); g.buoc(); const x = g.am.may().dangKeu().filter((t) => AM[t] && !/AMB|Loop/.test(t)); g.ac.nguon.filter((n) => !n.loop).forEach((n) => n.het()); return x.sort(); };
  tieng();
  assert.deepEqual(tieng(() => g.ctx.events.emit('game:launch', {})), ['SFX_Airlock_Cycle']);
  assert.deepEqual(tieng(() => { g.ctx.game.where = 'station'; }), ['SFX_Airlock_Breath']);
  assert.deepEqual(tieng(() => { g.ctx.game.rooms.KH04 = true; }), ['SFX_Repair_Confirm', 'SFX_Room_Online']);
  assert.deepEqual(tieng(() => { g.ctx.game = { where: 'station', rooms: { KH04: true, KH05: true } }; }), []);
});

test('âm GD-141: mỗi việc kêu đúng một tiếng chính, một lần', async () => {
  const g = await game();
  g.buoc();
  g.keu();
  const nghe = (fn) => { g.ac.currentTime += 1; fn(); return g.keu(); };
  const ra = (ten, data) => nghe(() => g.ctx.events.emit(ten, data));
  const nut = { disabled: false, dataset: {}, classList: { contains: () => false }, closest: () => nut };
  const bam = (ten, data) => nghe(() => { g.cuaSo.document.ban('click', { target: nut }); g.ctx.events.emit(ten, data); });
  for (const [su, am, data] of [
    ['creature:died', 'SFX_Enemy_Defeated', { speciesId: 'DL-G01' }], ['creature:stasis', 'SFX_Stun'],
    ['gear:tether-miss', 'SFX_Tether_Weak_Hit'], ['gear:tether-break', 'SFX_Tether_Break'], ['tow:delivered', 'SFX_Pod_Lock'],
    ['ui:goiy', 'UI_Tutorial_Pop'],
  ]) assert.deepEqual(ra(su, data), [am], su);
  assert.deepEqual(ra('creature:died', { speciesId: 'BS-1' }), [], 'thủ lĩnh đã có SFX_Core_Break');
  // tiếng bấm nút nhường tiếng chính
  assert.deepEqual(bam('game:che'), ['SFX_Craft_Done', 'SFX_Craft_Machine']);
  assert.deepEqual(bam('trade:service'), ['SFX_Service_Complete']);
  assert.deepEqual(ra('ui:dongTien', { i: 0 }), ['SFX_Tally_Coin'], 'đồng tiền bay tới ô Tally mới kêu');
  assert.deepEqual(bam('game:mua'), ['UI_Purchase_Done']);
  assert.deepEqual(bam('ui:thoai'), ['UI_Dialog_Advance']);
  assert.deepEqual(bam('ui:man', { tu: 'tram', den: 'kho' }), ['UI_Panel_Open']);
  assert.deepEqual(bam('ui:man', { tu: 'kho', den: 'tram' }), ['UI_Panel_Close']);
  assert.deepEqual(ra('ui:man', { tu: 'tram', den: 'thoai' }), [], 'hộp thoại không phải bảng');
  assert.deepEqual(ra('game:launch', {}), ['SFX_Airlock_Cycle']);
  assert.deepEqual(ra('ui:man', { tu: 'cuakhi', den: null }), [], 'ra cửa đã có tiếng cửa khí');
  // đòn kết liễu chỉ có tiếng hạ
  const con = { id: 'C', speciesId: 'DL-G01', state: 'drift', hp: 10, x: 9, z: 9 };
  g.ctx.creatures = [con];
  g.buoc();
  g.keu();
  assert.deepEqual(nghe(() => { g.ctx.events.emit('creature:damage', { id: 'C' }); con.hp = 0; g.ctx.events.emit('creature:died', { speciesId: 'DL-G01' }); g.buoc(); }), ['SFX_Enemy_Defeated']);
  g.ctx.creatures = [];
  // túi đầy: dòng báo hiện lại liền thì không kêu lại
  assert.deepEqual(ra('gear:note', { text: 'đầy kg' }), ['SFX_Bag_Full']);
  assert.deepEqual(ra('gear:note', { text: 'đầy kg' }), []);
  assert.deepEqual(ra('gear:note', { text: 'hết đạn' }), []);
  g.ctx.tick += 300;
  assert.deepEqual(ra('gear:note', { text: 'đầy kg' }), ['SFX_Bag_Full']);
  // qua ranh: dải đầu không báo, đi qua đi lại không kêu liên tục
  const dai = (id) => ra('zone:enter', { id });
  assert.deepEqual(dai('Near'), []);
  assert.deepEqual(dai('Mid'), ['SFX_Zone_Cross']);
  assert.deepEqual(dai('Near'), []);
  assert.deepEqual(dai('Mid'), []);
  g.ctx.tick += 1000;
  assert.deepEqual(dai('Near'), ['SFX_Zone_Cross']);
  // nút khóa vì thiếu Tally
  const khoa = (chu) => ({ closest: (q) => (q === '.ui-nut-bao' ? { textContent: chu } : null) });
  assert.deepEqual(nghe(() => g.cuaSo.document.ban('pointerdown', { target: khoa('MuaCần 30 Tally') })), ['UI_Not_Enough_Tally']);
  assert.deepEqual(nghe(() => g.cuaSo.document.ban('pointerdown', { target: khoa('ChếThiếu vật liệu') })), []);
  // cảng: chỉ tàu giao đủ lúc còn từ 2/3 kiên nhẫn
  assert.deepEqual(ra('trade:served', { dock: 0, left: 0.9 }), []);
  assert.deepEqual(ra('trade:leave', { dock: 0 }), ['SFX_Ship_Served']);
  assert.deepEqual(ra('trade:leave', { dock: 0 }), []);
  ra('trade:served', { dock: 1, left: 0.3 });
  assert.deepEqual(ra('trade:leave', { dock: 1 }), []);
  // ngủ và thức
  assert.deepEqual(ra('game:sleep', { mo: false }), ['SFX_Day_End']);
  assert.deepEqual(ra('game:sleep', { mo: true }), ['SFX_Airlock_Breath']);
  // về trạm và thất bại: một tiếng, không thêm tiếng cửa khí
  for (const [state, am] of [['extracted', 'SFX_Return_Station'], ['failed', 'SFX_Expedition_Fail']]) {
    g.ctx.game = { where: 'trip', rooms: {} };
    g.buoc();
    g.keu();
    assert.deepEqual(nghe(() => { g.ctx.events.emit('trip:end', { state }); g.ctx.game.where = 'station'; g.buoc(); }), [am]);
  }
});

test('âm GD-141: sắp thoát đổi hẳn sang tiếng trượt, và mọi sự kiện nghe đều có chỗ phát trong game', async () => {
  const g = await game();
  const beam = (state, n = 1) => { g.ctx.gear.beam = { state, progress: 0.5 }; g.buoc(n); return g.am.may().dangKeu().filter((t) => /^SFX_Tether_(Slip|Hold)/.test(t)); };
  for (let i = 0; i < 20; i++) assert.deepEqual(beam(i % 2 ? 'holding' : 'slipping'), ['SFX_Tether_Hold_Loop'], 'chập chờn thì không đổi tiếng');
  assert.deepEqual(beam('slipping'), ['SFX_Tether_Hold_Loop']);
  assert.deepEqual(beam('slipping', 10), ['SFX_Tether_Slip']);
  const { readFileSync, readdirSync } = await import('node:fs');
  const goc = new URL('../src/', import.meta.url);
  const ma = readdirSync(goc, { recursive: true }).filter((p) => p.endsWith('.mjs') && !/am-thanh/.test(p)).map((p) => readFileSync(new URL(p.replaceAll('\\', '/'), goc), 'utf8')).join('');
  for (const su of ['creature:stasis', 'gear:tether-miss', 'gear:tether-break', 'gear:note', 'tow:delivered', 'zone:enter', 'trip:end', 'game:che', 'game:mua', 'game:sleep', 'ui:thoai', 'ui:goiy', 'ui:man', 'trade:served', 'trade:leave', 'trade:service']) {
    assert.ok(ma.includes(`emit('${su}'`), `không ai phát ${su}`);
  }
});


test('Cài đặt có thanh kéo cho mọi nhóm âm lượng', () => {
  const ma = readFileSync(new URL('../src/ui/man/cai-dat.mjs', import.meta.url), 'utf8');
  for (const nhom of Object.keys(mucAm())) assert.match(ma, new RegExp(`thanhAm\\('[\\w-]+', '\\w+', '${nhom}'`), nhom);
});

test('GD-145: chế một mẻ kêu một lần, nâng cấp có tiếng riêng, cửa không kêu dồn, tiếng nền phòng hai lớp', async () => {
  const g = await game({ game: { where: 'station', blueprints: [] }, tram: { phong: null } });
  g.buoc(); g.keu();
  g.ctx.events.emit('game:che', {});
  assert.deepEqual(g.keu().sort(), ['SFX_Craft_Done', 'SFX_Craft_Machine']);
  g.ctx.events.emit('game:che', { nangCap: true });
  assert.deepEqual(g.keu(), ['SFX_Upgrade_Done']);
  g.ctx.tram.phong = 'KH05'; g.buoc(100);
  assert.deepEqual(g.keu(), ['SFX_Room_Door_Open']);
  assert.deepEqual(g.lap().filter((t) => t.startsWith('AMB_Room')), ['AMB_Room_Workshop', 'AMB_Room_Workshop']);
  g.ctx.tram.phong = null; g.buoc(10);
  assert.deepEqual(g.keu(), [], 'qua lại trong 1,5 giây thì im');
  g.ctx.tram.phong = 'kho'; g.buoc(100);
  assert.deepEqual(g.keu(), ['SFX_Room_Door_Open']);
  g.ctx.game.blueprints.push('BPR-1'); g.buoc(10);
  assert.deepEqual(g.keu(), ['SFX_Blueprint_Unlock']);
});

test('GD-145 cảng: một nhịp gấp cho cả ba dock, giao một đơn kêu tối đa ba tiếng lệch nhau', async () => {
  const don = (i, con) => ({ id: i, dock: i, patience: con, patienceMax: 100 });
  const trade = {
    state: 'open', heat: 0, fab: {}, hold: null, stats: { done: 0, tips: 0 }, queue: [], orders: [don(0, 20), don(1, 10), don(2, 90)],
    docks: [0, 1, 2].map((i) => ({ ship: { id: i + 1, state: 'waiting', orderId: i } })),
  };
  const g = await game({ game: { where: 'port' }, trade, c1: { so: {} } });
  g.buoc(); g.keu();
  assert.deepEqual(g.am.may().dangKeu().filter((t) => t === 'SFX_Dock_Timer'), ['SFX_Dock_Timer']);
  trade.stats.done = 1; trade.stats.tips = 5; trade.queue.push({ id: 9 }); g.buoc(10);
  assert.deepEqual(g.keu().sort(), ['SFX_Delivery_Accepted', 'SFX_Dock_Timer', 'SFX_Ship_Waiting', 'SFX_Tip_Chime']);
  g.ctx.events.emit('trade:service', {}); g.ctx.events.emit('trade:served', { dock: 0, left: 1 }); g.ctx.events.emit('trade:leave', { dock: 0 });
  assert.ok(g.keu().filter((t) => t !== 'SFX_Dock_Timer').length <= 3);
});

test('GD-145 ngoài không gian: giữ chuột thì báo hết đạn một lần, hazard chỉ kêu trong tầm và không dồn', async () => {
  const { ctx, am, ac, keu } = await game({ input: { fire: true } });
  am.cap(); await xaHang();
  const dem = (ten) => keu().filter((t) => t === ten).length;
  for (let i = 0; i < 3; i++) { ac.currentTime += 1; ctx.events.emit('gear:note', { text: 'hết đạn' }); }
  assert.equal(dem('SFX_Ammo_Empty'), 1);
  ctx.input.fire = false; am.cap(); ctx.input.fire = true; ac.currentTime += 1;
  ctx.events.emit('gear:note', { text: 'hết đạn' });
  assert.equal(dem('SFX_Ammo_Empty'), 1, 'bấm lại thì kêu tiếp');
  const [x, z] = [10, 5];
  Object.assign(ctx.player, { x, z });
  // Pha lấy từ hàm thật của src/hazard, không đặt tay: đặt tay sai tên thì test vẫn đạt mà game im.
  const { phase } = timedState({ active: 2, rest: 3, telegraph: 1, offset: 0 }, 125, 1 / 50);
  const ong = (id, tu) => ({ id, kind: 'Vent', phase, shape: 'line', width: 2, startX: tu, startZ: z, endX: tu + 2, endZ: z });
  ctx.hazards = [ong('a', x - 1), ong('b', x - 1), ong('xa', x + 40)];
  am.cap(); ac.currentTime += 0.5; am.cap();
  assert.equal(dem('SFX_Hazard_Warn_Pipe'), 1, 'hai ống cùng báo thì một tiếng, ống xa im');
  ac.currentTime += 4; am.cap();
  assert.equal(dem('SFX_Hazard_Warn_Pipe'), 1);
  // Mảnh trôi thật trôi liên tục (Cooldown 0): kêu một lần trước khi tới người, trôi xa hoặc đã qua thì im.
  const troi = (n, lech = 0) => { const s = driftState({ length: 20, speed: 4, rest: 0, telegraph: 1.5, offset: 0 }, n, 1 / 50); return { id: `m${lech}`, kind: 'MovingDebris', phase: s.phase, shape: 'circle', radius: 1, telegraph: 1.5, x: x - 10 + s.along, z: z + lech, vx: 4, vz: 0 }; };
  const nghe = (lech) => { const ds = []; for (let n = 0; n < 240; n += 5) { ac.currentTime += 0.1; ctx.hazards = [troi(n, lech)]; am.cap(); if (dem('SFX_Hazard_Warn_Debris')) ds.push(n / 50); } return ds; };
  ac.currentTime += 4;
  const luc = nghe(0);
  assert.equal(luc.length, 1);
  gan(luc[0], 1, 0.11); // tới người ở giây 2,5, báo trước 1,5 giây
  assert.deepEqual(nghe(8), []);
});

test('GD-145 cửa khoang máy: đập cách nhau 6 giây trở lên, xa thì im, vào trận thì tắt', async () => {
  const { ctx, am, keu, buoc } = await game();
  ctx.map = { scene: 'cinder', nodes: [], zones: [{ id: 'C6', minX: 40, maxX: 56, minZ: 0, maxZ: 12 }], doors: [{ id: 'D2', x: 40, z: 6 }, { id: 'D3', x: 56, z: 6 }] };
  Object.assign(ctx.player, { x: 34, z: 6 });
  am.cap(); await xaHang();
  let lan = 0;
  const chay = (giay) => { for (let i = 0; i < giay * 10; i++) { buoc(5); lan += keu().filter((t) => t === 'SFX_Door_Thumping').length; } };
  chay(2);
  assert.equal(lan, 1);
  chay(4);
  assert.equal(lan, 1, 'chưa đủ 6 giây thì chưa đập lại');
  ctx.boss = { state: 'p1' }; chay(20);
  assert.equal(lan, 1);
});

test('GD-208: cửa tròn kêu lúc bắt đầu mở và lúc bắt đầu khép ở chuyến đang bay, không kêu lúc mới vào chuyến', async () => {
  const g = await game({ game: { where: 'trip', blueprints: [] }, cua: { mo: false } });
  const cua = () => g.keu().filter((a) => a.startsWith('SFX_Room_Door'));
  g.buoc(10); assert.deepEqual(cua(), []);
  g.ctx.cua.mo = true; g.buoc(10); assert.deepEqual(cua(), ['SFX_Room_Door_Open']);
  g.buoc(100); assert.deepEqual(cua(), []);
  g.ctx.cua.mo = false; g.buoc(10); assert.deepEqual(cua(), ['SFX_Room_Door_Close']);
});
