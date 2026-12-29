import assert from 'node:assert/strict';
import { test } from './khung.mjs';
import { createBongHinh } from '../src/render/bong-hinh.mjs';

const gia = () => {
  const lenh = [];
  const c = new Proxy({ globalAlpha: 1 }, { get: (o, k) => (k in o ? o[k] : (...a) => lenh.push([k, ...a])) });
  return { lenh, c };
};

test('GD-173: bóng theo hình xô về phía nắng đi, đỉnh đầu không bao giờ dẹt mất', () => {
  const ve = createBongHinh((w, h) => ({ width: w, height: h, getContext: () => gia().c }));
  const hinh = { anh: {}, w: 100, h: 200, ax: 0.5, ay: 1 };
  for (const [hx, hy] of [[1, 0], [0.97, -0.18], [-1, 0.2], [0, -1], [0, 1]]) {
    const { c, lenh } = gia();
    ve(c, 'a', hinh, 0, 0, [hx, hy], { dam: 0.5 });
    const [, a, b, cc, d] = lenh.find(([k]) => k === 'transform');
    const [x, y] = [a * 0 + cc * -100, b * 0 + d * -100]; // điểm cao 100 px trên chân đi đâu
    assert.ok(x * hx >= -1e-9, `hướng ${hx},${hy}: đầu bóng đổ ngược nắng`);
    assert.ok(Math.abs(y) >= 44 && (hy > 0 ? y > 0 : y < 0), `hướng ${hx},${hy}: bóng dẹt còn ${y}`);
  }
});
