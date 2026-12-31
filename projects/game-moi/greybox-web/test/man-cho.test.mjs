import { test, assert } from './khung.mjs';
import { createManCho, IT_NHAT, YEN, CHAM, HAN } from '../src/render/man-cho.mjs';
import { createNong } from '../src/render/nong.mjs';
import { createImageStore } from '../src/render/anh.mjs';

function moi(con) {
  const lop = new Set(), ds = new Set();
  const mau = { style: {}, querySelector: () => null, classList: { add: (c) => lop.add(c), remove: (c) => lop.delete(c) }, remove: () => ds.delete(mau) };
  const cua = { addEventListener: () => {}, removeEventListener: () => {} };
  const man = createManCho({ mau, con, cua, goc: { append: (x) => ds.add(x) } });
  /** Chạy từng 100 ms từ lúc đổi nơi, trả ms tới khi mở. */
  const cho = (noiDau = 'station', noiSau = 'trip') => {
    man(noiDau, 0);
    let t = 100;
    while (man(noiSau, t) && t < 2 * HAN) t += 100;
    return t - 100;
  };
  return { man, cho, lop, ds, mau };
}

test('ra và về đều che, tải nhanh thì chừng 1 giây, chỗ khác thì không che', () => {
  for (const [a, b] of [['station', 'trip'], ['trip', 'station']]) {
    const { cho, ds, lop } = moi(() => 0);
    assert.equal(cho(a, b), IT_NHAT);
    assert.ok(ds.size === 1 && lop.has('mo'), 'mở bằng cách mờ đi');
  }
  const { man } = moi(() => 0);
  for (const [i, noi] of [undefined, 'station', 'port', 'station', 'station'].entries()) assert.equal(man(noi, i * 100), false);
});

test('hình chưa xong thì giữ, xong và yên mới mở', () => {
  let t = 0;
  const { man } = moi(() => (t < 2500 ? 3 : 0));
  man('station', 0);
  for (t = 100; man('trip', t); t += 100) assert.ok(t <= 2500 + YEN);
  assert.equal(t, 2500 + YEN);
});

test('đường hết giờ: hình không bao giờ về thì vẫn cho vào', () => {
  assert.equal(moi(() => 1).cho(), HAN);
});

test('đường lỗi: hình trả lỗi không tính là đang chờ, không kẹt', async () => {
  const nong = createNong({ tao: () => Promise.reject(new Error('404')), trong: () => ({}) });
  const hinh = { width: 100, height: 100, tai: async () => '' };
  nong.lay(hinh);
  assert.equal(nong.dangCho(), 1);
  await new Promise((r) => { setTimeout(r, 0); });
  nong.thaCu(Infinity); // phần vẽ xin lại
  nong.lay(hinh);
  assert.equal(nong.dangCho(), 0, 'đang thử lại thì không giữ màn chờ');
  assert.equal(moi(() => nong.dangCho()).cho(), IT_NHAT);
});

test('hai dòng chung một file, chỉ một dòng ghi cỡ: dòng kia vẫn nhận hình vẽ được, thứ tự nào cũng vậy', async () => {
  const phong = { type: 'room', file: 'a.webp', px: [10, 10], room: { id: 'X', lop: 'vach' } };
  const roi = { type: 'sprite', file: 'a.webp' };
  for (const images of [{ phong, roi }, { roi, phong }]) {
    const kho = createImageStore({ load: async () => ({ width: 10, height: 10, src: 'a' }) });
    await kho.load({ images, use: { r: ['roi'] } }, { canNgay: () => true });
    await kho.sau;
    assert.equal(kho.find(['r']).img.src, 'a');
  }
});

test('hình của nơi vừa rời đi còn tải dở thì không giữ màn chờ', () => {
  let gio = 0;
  const nong = createNong({ tao: () => new Promise(() => {}), trong: () => ({}), gio: () => gio });
  nong.lay({ width: 100, height: 100, tai: async () => '' });
  gio = 50;
  assert.equal(nong.dangCho(), 1);
  assert.equal(moi((tu) => nong.dangCho(tu)).cho(), IT_NHAT); // che() bắt đầu ở 100 ms
});

test('mạng chậm: hết 20 giây hiện nút Vào luôn, bấm là vào', () => {
  const cham = { hidden: false }, nut = {};
  const mau = { style: {}, classList: { add: () => {}, remove: () => {} }, remove: () => {}, querySelector: (l) => ({ '.cham': cham, button: nut })[l] ?? null };
  const man = createManCho({ mau, con: () => 1, goc: { append: () => {} }, cua: { addEventListener: () => {}, removeEventListener: () => {} } });
  man('station', 0);
  assert.ok(man('trip', 100) && cham.hidden);
  assert.ok(man('trip', 100 + CHAM) && !cham.hidden && nut.textContent === 'Vào luôn');
  nut.onclick();
  assert.equal(man('trip', 200 + CHAM), false);
});
