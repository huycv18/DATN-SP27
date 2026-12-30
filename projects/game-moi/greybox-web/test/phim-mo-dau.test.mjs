// GD-207: phim mở đầu chạy hoàn toàn từ file dữ liệu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PHIM } from '../src/data/phim-mo-dau.mjs';
import { mayPhim, choLop, noiLuc, CHONG_DUP } from '../src/ui/phim-mo-dau.mjs';
import { moHinhTram } from '../src/tools/tram.mjs';

const BA = [{ giay: 2, lop: [] }, { giay: 3, lop: [] }, { giay: 1, lop: [] }];

test('dữ liệu: cảnh nào cũng đủ số giây, cách nối biết vẽ, hình có thật', () => {
  assert.ok(PHIM.length > 0);
  for (const [i, c] of PHIM.entries()) {
    assert.ok(c.giay > 0 && c.lop.length, `cảnh ${i + 1}`);
    assert.ok(['mo', 'cat', 'toi', 'trang'].includes(c.noi), `cảnh ${i + 1} noi ${c.noi}`);
    for (const l of c.lop) assert.ok(l.mau ? l.rong > 0 && l.cao > 0 : existsSync(new URL(`../anh/${l.hinh}`, import.meta.url)), `cảnh ${i + 1} ${l.hinh ?? l.mau}`);
  }
});

test('hết giây thì tự qua, hết cảnh cuối thì xong', () => {
  const m = mayPhim(BA);
  for (let n = 0; n < 59; n++) m.buoc(0.1);
  assert.equal(m.i, 2);
  assert.equal(m.het, false);
  for (let n = 0; n < 3; n++) m.buoc(0.1);
  assert.equal(m.het, true);
});

test('bấm qua cảnh, chạm đúp chỉ tính một', () => {
  const m = mayPhim(BA);
  assert.equal(m.qua(), false); // vừa vào cảnh
  m.buoc(CHONG_DUP + 0.01);
  assert.equal(m.qua(), true);
  assert.equal(m.qua(), false);
  assert.equal(m.i, 1);
});

test('hình cảnh kế chưa về thì đứng ở cảnh đang chiếu', () => {
  let ve = false;
  const m = mayPhim(BA, (i) => i === 0 || ve);
  for (let n = 0; n < 40; n++) m.buoc(0.1);
  assert.deepEqual([m.i, m.t, m.qua()], [0, 2, false]);
  ve = true;
  m.buoc(0.1);
  assert.equal(m.i, 1);
});

test('giảm chuyển động: lớp đứng yên, chỉ còn mờ dần', () => {
  const l = { tu: { x: -0.5, co: 2, mo: 0 }, den: { x: 0.5, co: 1, mo: 1 }, em: 'deu' };
  assert.deepEqual(choLop(l, 0.5), { x: 0, y: 0, co: 1.5, goc: 0, mo: 0.5 });
  assert.deepEqual(choLop(l, 0.5, true), { x: 0.5, y: 0, co: 1, goc: 0, mo: 0.5 });
  assert.equal(noiLuc('mo', 0, true).duoi, true);
  assert.equal(noiLuc('cat', 0, true).phu, null);
});

test('ván mới: phim đứng trước cảnh tỉnh dậy; không bật coPhim thì vào thẳng tỉnh dậy', () => {
  const ctx = { game: {} };
  assert.equal(moHinhTram(ctx, { canhMo: true, phimMo: true }, {}).loai, 'phim');
  assert.equal(moHinhTram(ctx, { canhMo: true, phimMo: false }, {}).loai, 'tinhday');
});
