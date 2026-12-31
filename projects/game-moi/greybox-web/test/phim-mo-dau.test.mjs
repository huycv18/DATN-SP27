// GD-207: phim mở đầu. Đồng hồ, tải lỗi không kẹt, cờ tắt, bản lưu cũ không thấy, gói đăng.
import { readFileSync } from 'node:fs';
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { createTiengPhim, TAT_HET } from '../src/am-thanh/phim.mjs';
import { lichPhim, mucNhac, NHUONG, NO_LUC } from '../src/am-thanh/phim-nhac.mjs';
import { AM } from '../src/am-thanh/bang.mjs';
import { BAT, CAU, CHU, TIENG, GHI_CONG, GIONG_DAI } from '../src/data/phim-mo-dau.mjs';
import { mayPhim, CHONG_DUP, HAN_CHO, HAN_GIU } from '../src/ui/phim-mo-dau.mjs';
import { CANH } from '../src/render/phim-ve.mjs';
import { moHinhTram } from '../src/tools/tram.mjs';

const chay = (m, giay) => { for (let t = 0; t < giay; t += 0.1) m.buoc(0.1); };

test('tám cảnh 43 giây, hình và giọng có đủ file, tiếng có trong game', async () => {
  const { readFileSync } = await import('node:fs');
  assert.equal(Object.values(CANH).reduce((a, c) => a + c.giay, 0), 43);
  for (const c of Object.values(CANH)) for (const ten of c.anh) assert.ok(existsSync(new URL(`../anh/phim/${ten}.webp`, import.meta.url)), ten);
  const goi = (f) => JSON.parse(readFileSync(new URL(`../am-thanh/${f}`, import.meta.url))).am.map((a) => a.ten);
  const ten = new Set(Object.values(TIENG).flat().map(([, id]) => id));
  assert.deepEqual([...goi('phim-am.json')].sort(), [...ten].sort());
  for (const id of ten) assert.ok(AM[id], id);
});

test('tự chạy hết phim, bấm thì sang cảnh, chạm đúp chỉ tính một', () => {
  const m = mayPhim(() => true);
  m.qua();
  m.buoc(0.1);
  assert.equal(m.n, 1); // vừa vào cảnh, chưa nhận
  m.buoc(CHONG_DUP);
  m.qua(); m.qua();
  m.buoc(0.01);
  assert.deepEqual([m.n, m.t], [2, 0]);
  chay(m, 44);
  assert.equal(m.het, true);
});

test('tải lỗi thì bỏ cảnh đó, lỗi hết thì hết phim', () => {
  const m = mayPhim((n) => (n === 2 ? null : true));
  chay(m, 5.7);
  assert.equal(m.n, 3);
  const hong = mayPhim(() => null);
  for (let i = 0; i < 9; i++) hong.buoc(0.1);
  assert.equal(hong.het, true);
});

test('mạng treo: giữ khung cuối, quá hạn thì bỏ cả phim', () => {
  const m = mayPhim((n) => n === 1);
  chay(m, 10);
  assert.deepEqual([m.n, m.t, m.het], [1, CANH[1].giay, false]);
  chay(m, HAN_CHO);
  assert.equal(m.het, true);
});

test('cờ tắt mặc định, chỉ Thế giới mới mở phim, trước cảnh tỉnh dậy', () => {
  assert.equal(BAT, false);
  const ctx = { game: {} };
  assert.equal(moHinhTram(ctx, { canhMo: true, phimMo: true }, {}).loai, 'phim');
  assert.equal(moHinhTram(ctx, { canhMo: true, phimMo: false }, {}).loai, 'tinhday');
});

test('câu chưa đọc xong thì giữ cảnh, bấm thì qua, tiếng treo cũng không kẹt', () => {
  let noi = true;
  const m = mayPhim(() => true, () => noi);
  chay(m, 8);
  assert.deepEqual([m.n, m.t], [1, CANH[1].giay]);
  noi = false;
  m.buoc(0.1);
  assert.equal(m.n, 2);
  noi = true;
  m.buoc(CHONG_DUP);
  m.qua();
  m.buoc(0.01);
  assert.equal(m.n, 3);
  chay(m, CANH[3].giay + HAN_GIU + 1);
  assert.equal(m.n, 4);
});

test('ghi công nhạc: bật phim thì màn Cài đặt (máy tính và điện thoại), strings và NGUON.md có đúng nguyên văn', async () => {
  const CONG = "'The Great Sea' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au";
  assert.equal(GHI_CONG, CONG);
  const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.ok(doc('../../strings/strings.tsv').includes(`credit.nhac\t${CONG}\t`));
  assert.ok(doc('../../am-thanh/goc/cc0/NGUON.md').includes(CONG));
  assert.ok(doc('../src/tools/index.mjs').includes('datPhim(viec.coPhim)'), 'cờ phim chưa nối sang Cài đặt');
  const manCaiDat = await import('../src/ui/man/cai-dat.mjs');
  const tao = () => {
    const e = { nodeType: 1, con: [], style: { setProperty() {} }, dataset: {}, classList: { add() {}, toggle() {}, contains: () => false },
      append: (...c) => e.con.push(...c), setAttribute() {}, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], focus() {}, click() {}, cloneNode: () => tao() };
    return e;
  };
  const chuCua = (e) => (typeof e === 'string' ? e : `${e?.textContent ?? ''} ${(e?.con ?? []).map(chuCua).join(' ')}`);
  const cu = globalThis.document;
  try {
    for (const cham of [false, true]) {
      globalThis.document = { createElement: tao, createElementNS: tao, createTextNode: (t) => t, head: tao(), getElementById: () => null, addEventListener() {}, removeEventListener() {}, querySelector: (q) => (cham && q === '.ui-goc.dt-may' ? {} : null) };
      for (const bat of [true, false]) {
        manCaiDat.datPhim(bat);
        assert.equal(chuCua(manCaiDat.dung({ trang: 1 })).includes(CONG), bat, `chạm ${cham}, phim ${bat}`);
      }
    }
  } finally { globalThis.document = cu; manCaiDat.datPhim(BAT); }
});

/** Chạy phim 60 khung mỗi giây qua bộ phát giả, ghi mức nhạc (dB). nhay: [giây thật, cảnh tới]. boQua: giây bấm Bỏ qua. */
function chayNhac({ nhay, boQua } = {}) {
  const lich = lichPhim();
  const ac = { currentTime: 0 };
  let gain = 1, duong = null;
  const muc = { setTargetAtTime: (v) => { gain = v; }, setValueCurveAtTime: (d, tu, dai) => { duong = { d, tu, dai }; }, cancelScheduledValues() {} };
  const bo = createTiengPhim({ ac, nhacPhim: { muc }, phat: () => true, ngat() {} });
  const ghi = [];
  let n = 1, t = 0, canhCu = 0;
  while (n <= 8 || (duong && ac.currentTime < duong.tu + duong.dai)) {
    if (n <= 8) {
      if (n !== canhCu) { canhCu = n; for (const [, id] of TIENG[n]) bo.keu(id); }
      bo.nhip(n, t);
      t += 1 / 60;
      if (nhay && ac.currentTime >= nhay[0] && n < nhay[1]) { n = nhay[1]; t = 0; bo.keu(null); nhay = null; } else if (t >= (lich.tu[n + 1] ?? lich.het) - lich.tu[n]) { n += 1; t = 0; }
      if (boQua && ac.currentTime >= boQua) { n = 9; boQua = 0; }
      if (n > 8) bo.keu('HET');
    } else gain = duong.d[Math.min(100, Math.round(((ac.currentTime - duong.tu) / duong.dai) * 100))];
    ghi.push(20 * Math.log10(gain + 1e-9));
    ac.currentTime += 1 / 60;
  }
  return ghi;
}

test('nhạc phim: không đoạn nào đổi quá 6 dB trong 0,3 giây, kể cả nhảy cảnh và Bỏ qua', () => {
  const KHUNG = 18; // 0,3 giây
  for (const [ten, cach] of [['tự chạy', {}], ['nhảy lúc đầu', { nhay: [0.4, 3] }], ['nhảy qua vụ nổ', { nhay: [15, 5] }], ['nhảy tới cuối', { nhay: [30, 8] }], ['bỏ qua', { boQua: 12 }], ['bỏ qua lúc nổi lên', { boQua: 1 }]]) {
    const ghi = chayNhac(cach);
    for (let i = KHUNG; i < ghi.length; i++) {
      const a = ghi[i - KHUNG], b = ghi[i];
      if (Math.max(a, b) > -35) assert.ok(Math.abs(b - a) <= 6, `${ten}: giây ${(i / 60).toFixed(1)} đổi ${(b - a).toFixed(1)} dB`);
    }
    assert.ok(ghi.at(-1) < -60, `${ten}: cuối còn kêu`);
  }
});

test('nhạc phim: hạ trước câu 0,6 giây, trở lại trong 1,5 giây, giữ thấp giữa hai câu gần nhau, chìm sau nổ rồi mới trở lại', () => {
  const lich = lichPhim(), db = (t) => mucNhac(t, lich).db;
  assert.equal(lich.doan.length, 3, 'câu 1 tới 3 gộp một, 4 và 5 một, 6 một');
  const [a, b, c] = lich.doan;
  assert.ok(db(b[0] - NHUONG.truoc) > db(b[0]) + 4 || b[0] - NHUONG.truoc < lich.tu[5] + 4, 'hạ trước câu');
  assert.ok(db(c[0] - NHUONG.truoc) - db(c[0]) > 4.9, 'hạ trước câu cuối');
  assert.ok(db(b[1] + NHUONG.sau) - db(b[1]) > 4.9, 'trở lại sau câu');
  for (let t = a[0]; t <= lich.tu[4] - 2; t += 0.1) if (t > 3) assert.ok(db(t) <= NHUONG.muc + 1e-9, `còn cao ở ${t}`);
  assert.ok(db(0) <= -25);
  const no = lich.tu[4] + NO_LUC;
  assert.ok(db(no - 0.01) > db(lich.tu[4] - 3) + 4, 'dâng tới lúc nổ');
  assert.ok(db(no + 1.2) < db(no - 0.01) - 14 && mucNhac(no + 1.2, lich).loc < 600, 'chìm và tối');
  assert.ok(db(no + 3) > -45 && db(no + 4.3) <= -79, 'đuôi 3 tới 4 giây rồi lặng');
  assert.ok(db(lich.tu[5]) < -30 && db(lich.tu[5] + 4) > -6, 'trở lại trong 4 giây');
  assert.equal(TAT_HET, 4);
});

test('giây từng câu trong dữ liệu khớp bo-giong.json', () => {
  const am = JSON.parse(readFileSync(new URL('../am-thanh/bo-giong.json', import.meta.url), 'utf8')).am;
  for (const [ma, dai] of Object.entries(GIONG_DAI)) assert.ok(Math.abs(am.find((x) => x.ten === ma).file[0].dai - dai) < 0.02, ma);
});
