// GD-195 phần hình: tắt bằng ?vip=0 thì không có cảnh ở cảng, vòng bay đi từ chỗ đậu quanh cảng rồi về.
import { test } from './khung.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canhCangVip, tauVip, treoBang, viTriBay, CHO_DAU, GIAY_VONG } from '../src/render/canh-vip.mjs';

const tao = (vip, canh) => ({ vip, render: { thoaiTen: 'Elonko' }, game: { where: 'station', flags: { fizzo: { canh } } } });

test('tắt công tắc hay cảnh qua loa thì vẽ trạm như thường', () => {
  assert.equal(canhCangVip(tao(false, 'fizzo-nhan')), null);
  assert.equal(canhCangVip(tao(true, 'fizzo-loa')), null);
  assert.equal(canhCangVip(tao(true, undefined)), null);
  assert.equal(canhCangVip(tao(true, 'fizzo-gap'))?.id, 'fizzo');
  const chua = tao(true, 'fizzo-gap');
  chua.render.thoaiTen = null; // còn đang xem báo cáo phiên
  assert.equal(canhCangVip(chua), null);
});

test('bảng TRUMBO chỉ treo khi bật VIP và đã giao', () => {
  const ctx = (vip, daTreoBang) => ({ vip, game: { flags: { dobu: { daTreoBang } } } });
  assert.deepEqual([ctx(true, true), ctx(false, true), ctx(true, false)].map(treoBang), [true, false, false]);
});

test('chuyến bay: đầu và cuối ở chỗ đậu, giữa chừng đi quanh ngoài sàn, ba sao thì hai vòng', () => {
  assert.deepEqual(viTriBay(0), CHO_DAU);
  assert.deepEqual(viTriBay(1, 2), CHO_DAU);
  let truoc = CHO_DAU;
  const goc = new Set();
  for (let i = 1; i <= 200; i++) {
    const o = viTriBay(i / 200);
    assert.ok(Math.hypot(o.u - truoc.u, o.v - truoc.v) < 1.5, `nhảy cóc ở ${i}`);
    assert.ok(Math.abs(o.u) > 5.5 || Math.abs(o.v) > 3, `bay vào giữa sàn ở ${i}: ${JSON.stringify(o)}`);
    // Màn cao 13 u ở cỡ 6,5: u + v ngoài khoảng này thì tàu 248 x 200 px bị mép màn cắt.
    assert.ok(o.u + o.v < 10.35 && o.u + o.v > -12.1, `tàu ra mép màn ở ${i}: ${JSON.stringify(o)}`);
    goc.add(`${Math.sign(Math.round(o.u))},${Math.sign(Math.round(o.v))}`);
    truoc = o;
  }
  for (const g of ['1,1', '-1,1', '-1,-1', '1,-1']) assert.ok(goc.has(g), `thiếu góc ${g}`);
  const ctx = { render: { bayVip: { tu: 0, giay: 2 * GIAY_VONG, vong: 2 } } };
  const nghi = tauVip(ctx, { id: 'fizzo' }, 2 * GIAY_VONG * 1000, false);
  assert.deepEqual([nghi.key, nghi.u, nghi.v, nghi.rung], ['PORT-VIP1', CHO_DAU.u, CHO_DAU.v, 0]);
  assert.equal(tauVip(ctx, { id: 'fizzo' }, 100, true).rung, 0, 'giảm chuyển động thì không rung');
});

// Hỏi sai khóa thì không có gì được vẽ: tàu biến mất giữa vòng bay.
test('mọi hình tàu trong vòng bay đều có trong bảng hình', () => {
  const bang = JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  for (const [id, het] of [['fizzo', 100], ['dobu', 0]]) for (let i = 0; i <= het; i++) { // chỉ Elonko bay, Trumbo đậu yên
    const ctx = { render: { bayVip: { tu: 0, giay: GIAY_VONG, vong: 1 } } };
    const { key, state } = tauVip(ctx, { id }, i * GIAY_VONG * 10, false);
    const co = (bang.use[key] ?? []).some((ten) => (bang.images[ten].state ?? null) === state);
    assert.ok(co, `không có hình ${key} trạng thái ${state} ở ${i}%`);
  }
});

// Bay giật lùi (đuôi đi trước) nếu chọn sai hướng.
test('hình tàu theo đúng hướng bay', () => {
  const ctx = { render: { bayVip: { tu: 0, giay: GIAY_VONG, vong: 1 } } };
  const thay = new Set();
  for (let i = 1; i < 100; i++) {
    const [p, o, sau] = [i / 100, viTriBay(i / 100), viTriBay(i / 100 + 0.01)];
    const { key, state } = tauVip(ctx, { id: 'fizzo' }, p * GIAY_VONG * 1000, false);
    const d = state === 'doc' ? sau.v - o.v : sau.u - o.u;
    assert.equal(key.endsWith('_sau'), d > 0, `${key} ${state} ở ${i}%`);
    thay.add(`${key} ${state}`);
  }
  assert.equal(thay.size, 4);
});
