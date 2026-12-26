// Nhạc nền (GD-140): nhac.mjs chọn bài, lớp, khoảng lặng, và nhac-may.mjs đặt nốt đúng giờ. AudioContext giả.
import { test, assert } from './khung.mjs';
import { createNhac, SO } from '../src/am-thanh/nhac.mjs';
import { moBai, NHAC_CU } from '../src/am-thanh/nhac-may.mjs';
import BAI from '../src/am-thanh/nhac-a.mjs';

function dayDung() {
  const bai = [];
  const ac = { currentTime: 0, createGain: () => nut({ gain: ts() }), createBiquadFilter: () => nut({ frequency: ts(), Q: ts() }) };
  const ts = () => ({ value: 1, setTargetAtTime(v) { this.value = v; } });
  const nut = (them) => ({ connect() {}, ...them });
  const moGia = (_, b, dich, them) => {
    const x = { b, them, lop: {}, toi: 0, dongSau: null, kho: {}, muc: (l, v) => { x.lop[l] = v; }, lich: (t) => { x.toi = t; }, dong: (g) => { x.dongSau = g; } };
    bai.push(x);
    return x;
  };
  const n = createNhac({ ac, dich: {}, ngau: () => 0, nap: async () => ({ moBai: moGia, bai: BAI }) });
  // Chạy từng nửa giây như khung hình.
  const chay = (giay, canh) => { for (let i = 0; i < giay * 2; i++) { ac.currentTime += 0.5; n.cap(canh); } };
  return { ac, n, bai, chay, cuoi: () => bai.at(-1) };
}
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
  assert.equal(g.cuoi().lop.day, 1);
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
  assert.deepEqual(g.cuoi().lop, { nen: 1, chude: 1, giua: 0, xa: 0 });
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
  assert.deepEqual(g.cuoi().lop, { nen: 1, chude: 1, giua: 1, xa: 0 });
  o(4, { khu: 'Far' });
  assert.deepEqual(g.cuoi().lop, { nen: 1, chude: 1, giua: 1, xa: 1 });
  o(4);
  o(BAI.ngoai.dai + 0.5);
  assert.deepEqual(g.cuoi().lop, { nen: 1, chude: 0, giua: 0, xa: 0 }, 'chủ đề nghỉ');
  o(SO.NGHI_CHU_DE[0]);
  assert.equal(g.cuoi().lop.chude, 1);
  o(BAI.ngoai.dai + 0.5);
  assert.deepEqual(g.cuoi().lop, { nen: 0, chude: 0, giua: 0, xa: 0 }, 'vòng hai thì lặng hẳn');
  o(1, { veNha: true });
  assert.equal(g.cuoi().lop.chude, 1, 'quay về gần cửa thì nhạc trở lại');
  assert.equal(g.bai.length, 1, 'suốt chuyến chỉ một bài');
});

test('nhac-may: đặt nốt đúng giờ, lớp đang đóng không tốn nút, mọi nhạc cụ trong nốt đều có', () => {
  for (const b of Object.values(BAI)) for (const ds of Object.values(b.lop)) for (const e of ds) assert.ok(NHAC_CU[e[1]], e[1]);
  const goi = [];
  const goc = { ...NHAC_CU };
  for (const k of Object.keys(goc)) NHAC_CU[k] = (ac, kho, ra, t) => { goi.push([k, t]); return []; };
  try {
    const ts = () => ({ value: 1, setTargetAtTime() {} });
    const nut = () => ({ connect() {}, gain: ts(), pan: ts(), frequency: ts(), Q: ts() });
    const ac = { currentTime: 0, createGain: nut, createStereoPanner: nut, createBiquadFilter: nut, createConvolver: nut };
    const ch = { ...BAI.ngoai, vang: [0.01, 1, 1000] };
    ac.sampleRate = 8000;
    ac.createBuffer = (c, n) => { const d = Array.from({ length: c }, () => new Float32Array(n)); return { getChannelData: (i) => d[i] }; };
    const x = moBai(ac, ch, nut(), {}); // vang dài 0,01 giây cho nhanh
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
