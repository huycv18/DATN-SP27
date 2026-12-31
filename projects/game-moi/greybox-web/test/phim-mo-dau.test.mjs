// GD-207: phim mở đầu. Đồng hồ, tải lỗi không kẹt, cờ tắt, bản lưu cũ không thấy, gói đăng.
import { readFileSync } from 'node:fs';
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { createTiengPhim } from '../src/am-thanh/phim.mjs';
import { AM } from '../src/am-thanh/bang.mjs';
import { BAT, CAU, CHU, TIENG, GHI_CONG } from '../src/data/phim-mo-dau.mjs';
import { mayPhim, CHONG_DUP, HAN_CHO, HAN_GIU } from '../src/ui/phim-mo-dau.mjs';
import { CANH } from '../src/render/phim-ve.mjs';
import { moHinhTram } from '../src/tools/tram.mjs';

const chay = (m, giay) => { for (let t = 0; t < giay; t += 0.1) m.buoc(0.1); };

test('tám cảnh 43 giây, hình và giọng có đủ file, tiếng có trong game', async () => {
  const { readFileSync } = await import('node:fs');
  assert.equal(Object.values(CANH).reduce((a, c) => a + c.giay, 0), 43);
  for (const c of Object.values(CANH)) for (const ten of c.anh) assert.ok(existsSync(new URL(`../anh/phim/${ten}.webp`, import.meta.url)), ten);
  const goi = (f) => JSON.parse(readFileSync(new URL(`../am-thanh/${f}`, import.meta.url))).am.map((a) => a.ten);
  const ten = new Set(Object.values(TIENG).flat().map(([, id]) => id).filter((id) => id !== 'CAT'));
  assert.deepEqual([...goi('phim-am.json')].sort(), [...ten].sort());
  for (const id of ten) assert.ok(AM[id], id);
  const goiLa = [];
  const bo = createTiengPhim({ phat: () => true, ngat: (t) => goiLa.push(t) });
  for (const id of ['MUS_Phim_1', 'SFX_Phim_1']) bo.keu(id);
  bo.keu(null); // người chơi nhảy cảnh: nhạc chạy tiếp
  assert.deepEqual(goiLa.splice(0), ['SFX_Phim_1']);
  bo.keu('SFX_Phim_3'); bo.keu('CAT'); // vụ nổ cắt sạch
  assert.deepEqual(goiLa.splice(0).sort(), ['MUS_Phim_1', 'SFX_Phim_3']);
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
