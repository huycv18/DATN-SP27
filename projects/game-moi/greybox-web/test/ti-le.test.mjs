// GD-152: tỉ lệ khung hình chỉ đổi cái nhìn thấy. Luật chơi ở 16:9 và 3:1 ra cùng kết quả,
// trừ luật 37c (bắn vào con chỉ khung rộng mới thấy, phép kiểm ở trang-bi.test.mjs).
import { test, assert, khoaNgauNhien } from './khung.mjs';
import { createImageStore } from '../src/render/anh.mjs';
import { createCamera, truotNgam, datRong, SCREEN_W, bienCamera, tranhMep } from '../src/core/camera.mjs';
import { rongKhung } from '../src/ui/khung.mjs';
import { sangTranh, tuTranh } from '../src/tram/index.mjs';
import { khungBanDo } from '../src/tools/logic.mjs';
import { KICH_BAN, DU_LIEU } from './du-lieu/kich-ban.mjs';

const oRong = async (w, lam) => { datRong(w); try { return await lam(); } finally { datRong(1920); } };

test('bề rộng khung: tự động phủ kín từ 16:9 tới 3:1, chọn cố định thì theo chọn', () => {
  const tu = (w, h) => rongKhung('tu', w, h);
  assert.deepEqual([tu(1920, 1080), tu(1280, 800), tu(844, 390), tu(962, 325), tu(750, 260), tu(2560, 1080), tu(4000, 900), tu(0, 0)],
    [1920, 1920, 2338, 3196, 3116, 2560, 3240, 1920]);
  assert.deepEqual(['16:9', '18:9', '21:9'].map((c) => rongKhung(c, 962, 325)), [1920, 2160, 2520]);
});

test('cùng ván, cùng seed, cùng phím ra cùng kết quả ở 16:9 và 3:1', async () => {
  for (const ten of ['A', 'B', 'C']) {
    const chay = async () => JSON.parse(JSON.stringify(await khoaNgauNhien(() => KICH_BAN[ten]())));
    const hep = await chay();
    assert.deepEqual(await oRong(3240, chay), hep, `${ten} lệch ở khung rộng`);
  }
});

test('camera trượt khi ngắm, gốc tranh trạm và chỗ bản đồ không đổi theo tỉ lệ khung', async () => {
  const cam = createCamera();
  const p = { x: 0, z: 0 };
  const ngam = () => [[9, 2], [30, -30], [-4, 11]].map(([x, z]) => truotNgam(cam, p, { aimActive: true, aimX: x, aimZ: z }, 14));
  const diem = () => { const s = sangTranh({ x: 3, z: -2 }); const q = tuTranh(s.x, s.y); return [s.x, s.y, q.x, q.z].map((v) => Math.round(v * 1e6) / 1e6); };
  const ctx = { data: { MapDisplay: [{ MapDisplayID: 'minimap', PanelSize: [300, 200], Anchor: 'TopRight', Margin: [40, 40], PixelPerU: [2, 2] }] }, params: {} };
  const meP = () => SCREEN_W - khungBanDo(ctx, 'minimap').x; // cách mép phải bao nhiêu
  const hep = [ngam(), diem(), meP()];
  assert.ok(hep[0].some(Boolean), 'phép thử không chạm tới đoạn trượt');
  assert.deepEqual(await oRong(3240, () => [ngam(), diem(), meP()]), hep);
});

test('bến Ember: khung rộng không lộ mép cắt trái của tranh sàn, 16:9 camera đứng yên', async () => {
  const { mep } = bienCamera({ scene: 'wake', spawn: {} });
  const mepKhung = (z = 36) => { // 36 là chỗ xuất phát
    const cam = createCamera({ x: 0, z, size: 5.7 });
    cam.x = -2; // giới hạn trái sẵn có của bến
    tranhMep(cam, mep);
    return { x: cam.x, z: cam.z, trai: cam.proj().X(cam.x, cam.z) - SCREEN_W / 2 / cam.scale() };
  };
  const toaDo = ({ x, z }) => [x, z];
  assert.deepEqual(toaDo(mepKhung(41)), [-2, 41]); // 16:9 đứng yên
  assert.deepEqual(toaDo(await oRong(3240, mepKhung)), [-2, 36]); // mảnh nối đủ rộng cho chỗ xuất phát
  const rong = await oRong(3240, () => mepKhung(41)); // bay ra xa hơn về bên trái thì vẫn đẩy
  assert.ok(rong.trai >= mep.x - 1e-6, `lộ mép: ${rong.trai} < ${mep.x}`);
  assert.ok(rong.x > -2, 'phải đẩy camera sang phải');
});

test('mảnh nối khung rộng (GD-155): 16:9 không lấy, rộng thì chèn đúng chỗ', async () => {
  const hinh = (lop, them) => ({ type: 'room', file: 'a.webp', px: [1, 1], at: [0, 0], anchor: [0, 0], room: 'X', lop, ...them });
  const kho = createImageStore({ load: async () => ({ width: 1, height: 1 }) });
  await kho.load({
    images: { a: hinh('san'), b: hinh('san'), trai: hinh('san', { rongHon: 1.78 }), phu: hinh('san', { rongHon: 1.78, sau: 'a' }), vien: hinh('ngoai', { rongHon: 1.78 }) },
    use: { 'canh:x': ['a', 'b'], 'canh:x:rong': ['trai', 'phu', 'vien'] },
  });
  const ten = () => kho.all('canh:x').map((e) => e.name);
  assert.deepEqual(ten(), ['a', 'b']);
  assert.deepEqual(await oRong(3240, ten), ['trai', 'a', 'phu', 'b', 'vien']);
  assert.deepEqual(ten(), ['a', 'b']);
});
