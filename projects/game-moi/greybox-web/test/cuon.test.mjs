// GD-130: tấm đệm cuộn chỉ vẽ dải mới lộ, và ra đúng hình như vẽ lại cả tấm.
import { test, assert } from './khung.mjs';
import { createCuon, daiMoi, SO_DAI } from '../src/render/cuon.mjs';

// Canvas giả giữ màu từng điểm, đủ cho drawImage đặt đúng điểm ảnh, clip chữ nhật và chép chính nó.
function giay(W, H) {
  const canvas = { width: W, height: H, diem: new Array(W * H).fill(0) };
  let cat = null;
  const g = { canvas, globalCompositeOperation: 'source-over', soLan: 0, save() {}, restore() { cat = null; }, beginPath() {}, rect(...r) { cat = r; }, clip() {},
    clearRect(x, y, w, h) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) canvas.diem[j * W + i] = 0; },
    drawImage(img, x, y, w = img.width, h = img.height) {
      if (img === canvas) { const cu = canvas.diem.slice(); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const [a, b] = [i - x, j - y]; canvas.diem[j * W + i] = a >= 0 && b >= 0 && a < W && b < H ? cu[b * W + a] : 0; } return; }
      g.soLan++;
      if (img.diem) { canvas.diem = img.diem.slice(); return; }
      for (let j = Math.max(0, Math.round(y)); j < Math.min(H, Math.round(y + h)); j++) for (let i = Math.max(0, Math.round(x)); i < Math.min(W, Math.round(x + w)); i++) {
        if (cat && (i < cat[0] || j < cat[1] || i >= cat[0] + cat[2] || j >= cat[1] + cat[3])) continue;
        canvas.diem[j * W + i] = img.ma + ((i - Math.round(x)) % 3);
      }
    } };
  canvas.getContext = () => g;
  return canvas;
}

test('dải mới lộ: đi phải lộ mép phải, đứng yên không vẽ gì, nhảy xa thì vẽ cả tấm', () => {
  assert.deepEqual(daiMoi(3, 0, 40, 20), [[37, 0, 3, 20]]);
  assert.deepEqual(daiMoi(-3, 2, 40, 20), [[0, 0, 3, 20], [0, 18, 40, 2]]);
  assert.deepEqual(daiMoi(0, 0, 40, 20), []);
  assert.deepEqual(daiMoi(30, 0, 40, 20), [[0, 0, 40, 20]]);
});

test('cuộn nhiều bước ra đúng hình như vẽ mới, hình về muộn thì được vẽ bù', () => {
  const [W, H] = [192, 108]; // một phần mười màn
  const S = 1920 / W;
  const manh = Array.from({ length: 30 }, (_, i) => ({ img: { ma: 10 * (i + 1) }, box: { x0: ((i * 37) % 60) * 10 * S - 2000, y0: ((i * 53) % 40) * 10 * S - 1500, x1: ((i * 37) % 60) * 10 * S - 2000 + 70 * S, y1: ((i * 53) % 40) * 10 * S - 1500 + 50 * S } }));
  const moi = (x, y) => { const g = giay(W, H).getContext(); createCuon({ makeCanvas: giay }).ve(g, manh, x, y, 1, 'a'); return g.canvas.diem; };
  const c = createCuon({ makeCanvas: giay });
  const g = giay(W, H).getContext();
  let cho = manh[4].img;
  for (const [x, y] of [[0, 0], [30, 0], [70, -20], [40, 50], [40, 50], [600, 400], [610, 390]]) {
    c.ve(g, manh, x, y, 1, 'a', (img) => img === cho);
    if (x === 70) {
      cho = null;
      c.ve(g, manh, x, y, 1, 'a', (img) => img === cho); // đứng yên, chỉ hình vừa về được vẽ bù
      assert.deepEqual(g.canvas.diem, moi(x, y));
    }
    if (x === 610) { // vẽ dần từng dải: đủ số lần gọi thì ra đúng tấm vẽ một lượt
      const d = createCuon({ makeCanvas: giay });
      for (let i = 0; i < SO_DAI; i++) d.ve(g, manh, x, y, 1, 'a', () => false, true);
      assert.deepEqual(g.canvas.diem, moi(x, y));
      d.ve(g, manh, 0, 0, 1, 'b', () => false, true);
      d.ve(g, manh, 30, 10, 1, 'b'); // đang dở mà camera đi thì vẽ lại đủ
      assert.deepEqual(g.canvas.diem, moi(30, 10));
      for (let i = 0; i < SO_DAI; i++) d.ve(g, manh, i * 10, i * 10, 1, 'c', () => false, true); // camera trôi lúc màn còn tối: vẫn dựng đủ, sáng lên cuộn phần lệch
      d.ve(g, manh, 30, 20, 1, 'c');
      assert.deepEqual(g.canvas.diem, moi(30, 20));
      const e = createCuon({ makeCanvas: giay }); // dựng ở phía sau thì chưa đụng tới màn, đủ dải mới thay
      for (let i = 0; i < SO_DAI; i++) e.ve(g, manh, x, y + i, 1, 'd', () => false, true, true);
      assert.deepEqual(g.canvas.diem, moi(30, 20));
      e.ve(g, manh, x, y, 1, 'd');
      assert.deepEqual(g.canvas.diem, moi(x, y));
      c.ve(g, manh, x, y, 1, 'a');
    }
    if (x === 40 || x >= 600) assert.deepEqual(g.canvas.diem, moi(x, y), `lệch ở ${x}, ${y}`);
  }
});
