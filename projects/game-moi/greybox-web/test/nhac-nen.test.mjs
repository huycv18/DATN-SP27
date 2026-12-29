// Nhạc nền (GD-140): nhac.mjs chọn bài, lớp, khoảng lặng, và nhac-may.mjs đặt nốt đúng giờ. AudioContext giả.
import { test, assert } from './khung.mjs';
import { createNhac, SO, CAU } from '../src/am-thanh/nhac.mjs';
import { moBai, NHAC_CU } from '../src/am-thanh/nhac-may.mjs';
import BAI from '../src/am-thanh/nhac-a.mjs';

function dayDung() {
  const bai = [];
  const nhan = []; // nốt của câu nhấn: [nhạc cụ, giờ]
  const ac = { currentTime: 0, createGain: () => nut({ gain: ts() }), createBiquadFilter: () => nut({ frequency: ts(), Q: ts() }) };
  const ts = () => ({ value: 1, setTargetAtTime(v) { this.value = v; } });
  const nut = (them) => ({ connect() {}, ...them });
  const moGia = (_, b, dich, them) => {
    const x = { b, them, lop: {}, toi: 0, dongSau: null, kho: {}, goc: ac.currentTime - them.tu, muc: (l, v) => { x.lop[l] = v; }, lich: (t) => { x.toi = t; }, dong: (g) => { x.dongSau = g; } };
    bai.push(x);
    return x;
  };
  const n = createNhac({ ac, dich: {}, ngau: () => 0, nap: async () => ({ moBai: moGia, taoKho: () => ({}), datNot: (_, kho, dich, e, t) => nhan.push([e[1], t]), bai: BAI }) });
  // Chạy từng nửa giây như khung hình.
  const chay = (giay, canh) => { for (let i = 0; i < giay * 2; i++) { ac.currentTime += 0.5; n.cap(canh); } };
  return { ac, n, bai, nhan, chay, cuoi: () => bai.at(-1) };
}
const loi = (g) => { const { nen, chude, giua, xa } = g.cuoi().lop; return { nen, chude, giua, xa }; }; // bốn lớp theo khu và pha
const cho = () => new Promise((xong) => setImmediate(xong));

test('tắt nhạc thì không tải gì, bật lên mới tải, tắt lại thì đóng bài', async () => {
  let tai = 0;
  const n = createNhac({ ac: { currentTime: 0 }, dich: {}, nap: async () => { tai++; return {}; } });
  n.cap({ bat: false, bai: 'tram' });
  n.cap({ bat: true, bai: null });
  assert.equal(tai, 0);
  n.cap({ bat: true, bai: 'tram' });
  n.cap({ bat: true, bai: 'tram' });
  assert.equal(tai, 1);
  const g = dayDung();
  g.n.cap({ bai: 'tram' });
  await cho();
  g.chay(2, { bai: 'tram' });
  assert.equal(g.bai.length, 1);
  g.chay(1, { bat: false, bai: 'tram' });
  assert.equal(g.cuoi().dongSau, 0.3);
  g.chay(1, { bai: 'tram' });
  assert.equal(g.bai.length, 2);
  assert.equal(g.cuoi().them.kho, undefined, 'mở lại thì dựng đoạn nhiễu mới, cái cũ đã nhả');
});

test('trạm: hết một vòng thì nghỉ rồi mở lại. Ra cửa khí thì lặng 5 giây mới có nền', async () => {
  const g = dayDung();
  g.n.cap({ bai: 'tram' });
  await cho();
  g.chay(1, { bai: 'tram' });
  assert.deepEqual(g.cuoi().lop, { phim: 1, bass: 0, moc: 0, sao: 0, xat: 0, phimDu: 0 });
  g.chay(BAI.tram.dai, { bai: 'tram' });
  assert.equal(g.cuoi().dongSau, 3);
  assert.equal(g.bai.length, 1);
  g.chay(SO.NGHI_TRAM[0] + 1, { bai: 'tram' });
  assert.equal(g.bai.length, 2);
  g.chay(1, { bai: null }); // đang đi qua cửa khí
  assert.equal(g.cuoi().dongSau, 1.5);
  g.chay(SO.RA_NGOAI[0] - 0.5, { bai: 'ngoai', khu: 'Near' });
  assert.equal(g.bai.length, 2);
  g.chay(1.5, { bai: 'ngoai', khu: 'Near' });
  assert.equal(g.bai.length, 3);
  assert.deepEqual(g.cuoi().lop, { nen: 1, chude: 1, giua: 0, xa: 0, nguyhiem: 0, nha: 0 });
});

test('ngoài: lớp theo khu sau 3 giây, chủ đề nghỉ sau một vòng, hai vòng thì nền cũng lui, có chuyện thì nhạc về', async () => {
  const g = dayDung();
  g.n.cap({ bai: 'ngoai', khu: 'Near' });
  await cho();
  const o = (giay, them) => g.chay(giay, { bai: 'ngoai', khu: 'Near', ...them });
  o(1);
  o(2, { khu: 'Mid' });
  assert.equal(g.cuoi().lop.giua, 0, 'chưa đủ 3 giây');
  o(2, { khu: 'Mid' });
  assert.deepEqual(loi(g), { nen: 1, chude: 1, giua: 1, xa: 0 });
  o(4, { khu: 'Far' });
  assert.deepEqual(loi(g), { nen: 1, chude: 1, giua: 1, xa: 1 });
  o(4);
  o(BAI.ngoai.dai + 0.5);
  assert.deepEqual(loi(g), { nen: 1, chude: 0, giua: 0, xa: 0 }, 'chủ đề nghỉ');
  o(SO.NGHI_CHU_DE[0]);
  assert.equal(g.cuoi().lop.chude, 1);
  o(BAI.ngoai.dai + 0.5);
  assert.deepEqual(loi(g), { nen: 0, chude: 0, giua: 0, xa: 0 }, 'vòng hai thì lặng hẳn');
  o(1, { cuaXa: 30 });
  assert.equal(g.cuoi().lop.chude, 1, 'quay về gần cửa thì nhạc trở lại');
  assert.equal(g.bai.length, 1, 'suốt chuyến chỉ một bài');
});

test('trạm: dàn nhạc lớn theo khoang đã sửa, đứng trong phòng ai thì nhạc cụ người đó to hơn', async () => {
  const g = dayDung();
  const khoang = { KH04: true, KH05: true, KH06: false, KH07: false, ENG1: false };
  g.n.cap({ bai: 'tram' });
  await cho();
  g.chay(1, { bai: 'tram', khoang });
  assert.deepEqual(g.cuoi().lop, { phim: 1, bass: 1, moc: 1, sao: 0, xat: 0, phimDu: 0 });
  g.chay(1, { bai: 'tram', khoang: { ...khoang, KH06: true, KH07: true, ENG1: true }, phong: 'KH05' });
  assert.deepEqual(g.cuoi().lop, { phim: 1, bass: 1, moc: 1.35, sao: 1, xat: 1, phimDu: 1 });
});

test('ngoài: Oxy thấp thì nhạc rút, lớp Nguy hiểm giữ 8 giây, lớp Nhà rõ dần khi về gần cửa', async () => {
  const g = dayDung();
  const o = (giay, them) => g.chay(giay, { bai: 'ngoai', khu: 'Near', ...them });
  g.n.cap({ bai: 'ngoai', khu: 'Near' });
  await cho();
  o(1);
  o(1, { con: 0.4 });
  assert.equal(g.cuoi().lop.chude, 0, 'dưới nửa Oxy thì chủ đề ngừng');
  assert.equal(g.cuoi().lop.nen, 1);
  o(1, { con: 0.05, cuaXa: 10 });
  assert.equal(g.cuoi().lop.nen, 0.12);
  assert.equal(g.cuoi().lop.nha, 1, 'hết Oxy mà ở gần cửa thì vẫn nghe nhà');
  o(1, { cuaXa: 35 });
  assert.equal(g.cuoi().lop.nha, 0.35);
  o(1, { cuaXa: 80 });
  assert.equal(g.cuoi().lop.nha, 0);
  o(1, { nguy: true });
  assert.equal(g.cuoi().lop.nguyhiem, 1);
  o(SO.GIU_NGUY - 1);
  assert.equal(g.cuoi().lop.nguyhiem, 1, 'con quái vừa mất dấu vẫn giữ');
  o(2);
  assert.equal(g.cuoi().lop.nguyhiem, 0);
});

test('câu nhấn: chỉ phát câu quan trọng nhất, rơi đúng phách trong 0,4 giây, không lặp bản vừa nghe, tắt nhạc thì thôi', async () => {
  const g = dayDung();
  g.n.cap({ bai: 'tram' });
  await cho();
  g.chay(2, { bai: 'tram' });
  const gio = g.ac.currentTime + 0.5;
  g.chay(0.5, { bai: 'tram', cau: ['ve', 'sua:KH05', 'sao3'] });
  assert.equal(g.nhan.length, 4);
  assert.ok(g.nhan.every(([k]) => k === 'moc'), 'sửa khoang thắng');
  const tre = g.nhan[0][1] - gio;
  assert.ok(tre > 0 && tre <= 0.4, `trễ ${tre}`);
  const phach = 60 / 84 / 2;
  const le = ((g.nhan[0][1] - g.cuoi().goc) / phach) % 1;
  assert.ok(Math.min(le, 1 - le) < 1e-9, 'rơi đúng nửa phách');
  g.nhan.length = 0;
  g.chay(2, { bai: 'tram' });
  g.chay(0.5, { bai: 'tram', cau: ['ve'] });
  const dau = g.nhan.map((e) => e[1]);
  assert.equal(dau.length, CAU.ve[0].length);
  g.nhan.length = 0;
  g.chay(2, { bai: 'tram', bat: false });
  g.chay(0.5, { bat: false, bai: 'tram', cau: ['ve'] });
  assert.equal(g.nhan.length, 0);
  for (const [ten, ds] of Object.entries(CAU)) {
    assert.equal(ds.length, 3, ten);
    for (const cau of ds) for (const e of cau) { assert.ok(NHAC_CU[e[1]], `${ten} ${e[1]}`); assert.ok(e[0] >= 0 && e[0] < 2, ten); }
  }
});

test('nhac-may: đặt nốt đúng giờ, lớp đang đóng không tốn nút, mọi nhạc cụ trong nốt đều có', () => {
  for (const b of Object.values(BAI)) for (const ds of Object.values(b.lop)) for (const e of ds) assert.ok(NHAC_CU[e[1]], e[1]);
  const goi = [];
  const goc = { ...NHAC_CU };
  for (const k of Object.keys(goc)) NHAC_CU[k] = (ac, kho, ra, t) => { goi.push([k, t]); return []; };
  try {
    const ts = () => ({ value: 1, setTargetAtTime() {} });
    const nut = () => ({ connect() {}, disconnect() {}, start() {}, stop() {}, gain: ts(), pan: ts(), frequency: ts(), Q: ts(), delayTime: ts() });
    const ac = { currentTime: 0, createGain: nut, createStereoPanner: nut, createBiquadFilter: nut, createChannelMerger: nut, createDelay: nut, createOscillator: nut };
    const ch = BAI.ngoai;
    ac.sampleRate = 8000;
    ac.createBuffer = (c, n) => { const d = Array.from({ length: c }, () => new Float32Array(n)); return { getChannelData: (i) => d[i] }; };
    const x = moBai(ac, ch, nut(), {});
    x.muc('nen', 1);
    x.lich(30);
    const cua = BAI.ngoai.lop.nen.filter((e) => e[0] < 30).length;
    assert.equal(goi.length, cua);
    assert.ok(goi.every(([k]) => k === 'men'));
    x.lich(30);
    assert.equal(goi.length, cua, 'không đặt lại nốt đã đặt');
    ac.currentTime = 500; // khung đứng rất lâu: nốt lỡ thì bỏ, không dồn
    x.lich(501);
    assert.ok(goi.length - cua <= 4);
  } finally {
    Object.assign(NHAC_CU, goc);
  }
});

test('bài chặng 3: lớp mở theo cảnh, mở bán vào đầu ô nhịp, vào Cinder lặng 4 giây, Oxy thấp thì rút', async () => {
  for (const ten of ['boss', 'cang', 'cinder', 'menu']) {
    const b = BAI[ten];
    for (const ds of Object.values(b.lop)) for (const e of ds) assert.ok(e[0] >= 0 && e[0] < b.dai && NHAC_CU[e[1]], `${ten} ${e}`);
  }
  assert.deepEqual(Object.keys(BAI.boss.lop), ['nen', 'neo1', 'neo2', 'neo3', 'loi']);
  const g = dayDung();
  g.n.cap({ bai: 'tram' });
  await cho();
  g.chay(2, { bai: 'tram' });
  g.chay(0.5, { bai: 'cang', lop: { tau1: 0 } });
  assert.equal(g.bai.length, 1, 'chờ đầu ô nhịp kế');
  g.chay(3, { bai: 'cang', lop: { tau1: 0, tau2: 0, tau3: 0 } });
  assert.deepEqual(g.cuoi().lop, { nen: 1, tau1: 0, tau2: 0, tau3: 0 });
  g.chay(1, { bai: 'ngoai', khu: 'Near' });
  const truoc = g.bai.length;
  g.chay(SO.VAO_CINDER - 0.5, { bai: 'cinder' });
  assert.equal(g.bai.length, truoc);
  g.chay(1, { bai: 'cinder' });
  assert.equal(g.bai.length, truoc + 1);
  g.chay(0.5, { bai: 'boss', lop: { neo1: 1, neo2: 0, neo3: 0, loi: 0 } });
  assert.deepEqual(g.cuoi().lop, { nen: 1, neo1: 1, neo2: 0, neo3: 0, loi: 0 });
  g.chay(0.5, { bai: 'boss', con: 0.05, lop: { neo1: 1 } });
  assert.equal(g.cuoi().lop.nen, 0.12);
});
