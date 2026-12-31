// GD-207: phim mở đầu. Đồng hồ, tải lỗi không kẹt, cờ tắt, bản lưu cũ không thấy, gói đăng.
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { BAT, BAN, CAU, CHU, CO_GIONG, GOI_GIONG, TIENG } from '../src/data/phim-mo-dau.mjs';
import { mayPhim, CHONG_DUP, HAN_CHO, HAN_GIU } from '../src/ui/phim-mo-dau.mjs';
import { CANH } from '../src/render/phim-ve.mjs';
import { moHinhTram } from '../src/tools/tram.mjs';

const chay = (m, giay) => { for (let t = 0; t < giay; t += 0.1) m.buoc(0.1); };

test('tám cảnh 43 giây, hình và giọng có đủ file, tiếng có trong game', async () => {
  const { readFileSync } = await import('node:fs');
  assert.equal(Object.values(CANH).reduce((a, c) => a + c.giay, 0), 43);
  for (const c of Object.values(CANH)) for (const ten of c.anh) assert.ok(existsSync(new URL(`../anh/phim/${ten}.webp`, import.meta.url)), ten);
  const goi = (f) => JSON.parse(readFileSync(new URL(`../am-thanh/${f}`, import.meta.url))).am.map((a) => a.ten);
  for (const ban of ['A', 'B']) {
    const co = new Set(goi(`phim-am-${ban}.json`));
    for (const ds of Object.values(TIENG)) for (const [, id] of ds) assert.ok(co.has(id), `${ban} ${id}`);
  }
  assert.ok(['A', 'B'].includes(BAN));
  assert.equal(CO_GIONG, false); // lời kể đang viết lại
  for (const [nn, chu] of Object.entries(CHU)) {
    const giong = goi(GOI_GIONG[nn].replace('am-thanh/', ''));
    for (const ma of Object.values(CAU)) assert.ok(chu[ma] && giong.includes(ma), `${nn} ${ma}`);
  }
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
