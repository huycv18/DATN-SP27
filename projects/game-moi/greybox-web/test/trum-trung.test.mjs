// Chớp trắng lúc trúng đòn (GD-165), rời tổ và ảnh dự phòng của Scrapmaw (GD-169).
import { test, assert } from './khung.mjs';
import { bung, createTrumTrung, dangAnh, mucChop } from '../src/render/trum-trung.mjs';

test('chớp: 85% trong 0,06 giây rồi tắt, hết sau 0,16 giây', () => {
  assert.equal(mucChop(0), 0.85);
  assert.equal(mucChop(0.06), 0.85);
  assert.ok(mucChop(0.11) > 0 && mucChop(0.11) < 0.85);
  assert.equal(mucChop(0.16), 0);
  assert.equal(mucChop(-1), 0);
});

test('chớp: không mất máu thì không trắng, bắn liên tục không quá ba chớp mỗi giây, giảm chuyển động còn một nửa', () => {
  const t = createTrumTrung();
  for (let f = 0; f < 60; f++) assert.deepEqual(t.trung('BS-1', 300, f / 60), { muc: 0, mat: false }); // đạn dội: máu giữ nguyên
  let [hp, truoc, chop] = [300, 0, 0];
  for (let f = 60; f < 120; f++) {
    if (f % 6 === 0) hp -= 5; // mười phát mỗi giây
    const { muc } = t.trung('BS-1', hp, f / 60);
    if (muc > 0 && truoc === 0) chop++;
    truoc = muc;
  }
  assert.ok(chop >= 2 && chop <= 3, `${chop} chớp`);
  const g = createTrumTrung();
  g.trung('a', 9, 0);
  assert.equal(g.trung('a', 8, 1, true).muc, 0.425);
});

test('rời tổ: pha 2 hiện nhỏ, rơi xuống, bung quá cỡ 1,15 rồi về cỡ thật trước khi hết chuyển pha', () => {
  assert.deepEqual([bung(1.2).to, bung(1.6).to, bung(2).to].map((v) => +v.toFixed(2)), [0.8, 1.15, 1]);
  assert.ok(bung(1.2).cao > 1 && bung(1.5).cao === 0, 'đáp xong sau 0,3 giây');
});

test('ảnh dự phòng: lấy đà ngả ra sau, đánh chúi tới, chết thì đổ ngang rồi nằm yên, phase 1 có trụ nên không nghiêng', () => {
  const ve = (state, don, them) => dangAnh({ state }, don, { pha: 'p2', ben: 1, doi: 9, time: 0.3, giam: false, ...them });
  const bao = (t) => ({ phase: 'telegraph', t, telegraph: 1 });
  assert.ok(ve('p2', bao(1)).xoay < ve('p2', bao(0.4)).xoay && ve('p2', bao(0.4)).xoay < 0);
  assert.ok(ve('p2', { phase: 'active' }).xoay > 0 && ve('p2', { phase: 'active' }, { ben: -1 }).xoay < 0);
  assert.equal(Math.abs(ve('p1', { phase: 'active' }, { pha: 'p1' }).xoay), 0);
  assert.deepEqual(ve('p2', { phase: 'recover' }), { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1 });
  assert.ok(ve('dead', null).xoay > 1.2);
  assert.deepEqual(ve('dead', null, { doi: 0.6 }), ve('dead', null));
  assert.equal(ve('p2', bao(1), { giam: true }).dx, 0, 'giảm chuyển động thì không rung');
});
