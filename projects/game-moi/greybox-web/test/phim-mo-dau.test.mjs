// GD-207: phim mở đầu. Đồng hồ, tải lỗi không kẹt, cờ tắt, bản lưu cũ không thấy, gói đăng.
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { createTiengPhim } from '../src/am-thanh/phim.mjs';
import { AM } from '../src/am-thanh/bang.mjs';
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
  const ten = new Set(Object.values(TIENG).flat().map(([, id]) => id));
  for (const ban of ['A', 'B']) {
    for (const id of goi(`phim-am-${ban}.json`)) assert.ok(ten.has(id) && AM[id], `${ban} ${id}: có trong gói mà phim không gọi`);
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) assert.ok(goi(`phim-am-${ban}.json`).includes(`SFX_Phim_${n}`), `${ban} cảnh ${n} thiếu tiếng chính`);
  }
  const goiLa = [];
  const bo = createTiengPhim({ co: () => true, lap: (t, m) => goiLa.push(`${m ? '+' : '-'}${t}`), phat: () => true, ngat: (t) => goiLa.push(`x${t}`) });
  for (const id of ['MUS_Phim_2', 'SFX_Phim_2', 'MUS_Phim_3', 'SFX_Phim_3', 'CAT']) bo.keu(id);
  assert.deepEqual(goiLa, ['+MUS_Phim_2', '-MUS_Phim_2', '+MUS_Phim_3', '-MUS_Phim_3', 'xSFX_Phim_2', 'xSFX_Phim_3']);
  assert.ok(['A', 'B'].includes(BAN));
  assert.equal(CO_GIONG, false); // lời kể đang viết lại
  for (const [nn, chu] of Object.entries(CHU)) {
    const giong = CO_GIONG ? goi(GOI_GIONG[nn].replace('am-thanh/', '')) : null; // chưa thu giọng thì chỉ kiểm phụ đề
    for (const ma of Object.values(CAU)) assert.ok(chu[ma] && (!giong || giong.includes(ma)), `${nn} ${ma}`);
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
