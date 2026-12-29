// GD-156: camera gần hơn trên màn chạm. Máy tính phải ra y hệt bản 138.
import { test, assert, gan, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { createCamera, truotNgam, soCham } from '../src/core/camera.mjs';
import { datManCham, napCaiDat } from '../src/data/cai-dat.mjs';
import { coKhung } from '../src/tram/index.mjs';
import { portCamera } from '../src/render/cang.mjs';

const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');
const giam = (v) => napCaiDat({ getItem: () => JSON.stringify({ giamChuyenDong: v }) });

// Người chơi giả bay đúng vận tốc đặt, để đo riêng camera.
async function thu(cham) {
  datManCham(cham);
  const w = await createWorld({}, { modules: { player: {
    init(ctx) { ctx.player = { x: 0, z: 0, vx: 0, vz: 0 }; },
    step(ctx, dt) { ctx.player.x += ctx.player.vx * dt; ctx.player.z += ctx.player.vz * dt; },
  } } });
  w.ctx.params = { 'Camera.Size': 5.7 };
  const bay = (vx, vz, giay, input = {}) => { Object.assign(w.ctx.player, { vx, vz }); for (let i = 0; i < giay * 50; i++) w.step(input); };
  /** Tâm nhìn đang ở trước người bao nhiêu u theo hướng +x. */
  const truoc = () => w.ctx.camera.x - w.ctx.player.x;
  return { ...w, bay, truoc };
}

test('máy tính: size 5,7, vùng chết 1 u, camera tụt sau như bản 138, số màn chạm không ảnh hưởng', async () => {
  const t = await thu(false);
  t.ctx.params['Camera.SizeTouch'] = 3;
  t.bay(4.6, 0, 4);
  assert.equal(t.ctx.camera.size, 5.7);
  assert.equal(t.ctx.camera.deadZone, 1);
  gan(t.truoc(), -2.15, 0.05, 'tụt sau 1 u vùng chết + 0,25 s x 4,6');
  assert.equal(soCham(t.ctx, 'Size'), null);
  assert.equal(coKhung(t.ctx, null), 5.7);
  assert.equal(portCamera({ x: 0, z: 0, size: 4.2 }).size, 6.5);
});

test('màn chạm: size 3,6 ở ngoài, trạm 4,2, bay đều thì tâm nhìn trước người 1,9 u, thả cần về giữa', async () => {
  const t = await thu(true);
  t.bay(4.6, 0, 4);
  assert.equal(t.ctx.camera.size, 3.6);
  assert.equal(coKhung(t.ctx, 'KH05'), 4.2);
  assert.equal(coKhung(t.ctx, null), 4.2);
  gan(t.truoc(), 1.9, 0.1, 'trước người');
  t.bay(0, 0, 3);
  gan(t.truoc(), 0, 0.05, 'đứng lại');
  t.bay(13.8, 0, 0.3); // Dash
  assert.ok(t.truoc() < 2, `Dash đẩy tâm tới ${t.truoc()}`);
  t.ctx.params['Camera.SizeTouch'] = 4.8; // một chỗ, đọc từ config
  t.bay(0, 0, 0.1);
  assert.equal(t.ctx.camera.size, 4.8);
  t.ctx.params['Camera.StationSizeTouch'] = 5;
  assert.equal(coKhung(t.ctx, null), 5);
});

test('màn chạm: Giảm chuyển động thì nhìn trước 0,6 u, đang ngắm thì không nhìn trước', async () => {
  const t = await thu(true);
  giam(true);
  t.bay(4.6, 0, 4);
  gan(t.truoc(), 0.6, 0.1);
  giam(false);
  t.bay(4.6, 0, 4, { aimActive: true, aimX: 1e3, aimZ: 0 });
  gan(t.truoc(), 0, 0.1, 'ngắm không súng: người ở giữa');
});

test('màn chạm: ngắm Stasis hay Rifle thì lùi ra 4,2, bỏ ngắm 0,5 s mới về 3,6', async () => {
  const t = await thu(true);
  const ngam = (sung, giay, co = true) => { t.ctx.gear = { slots: [sung], active: 0 }; t.bay(0, 0, giay, co ? { aimActive: true, aimX: 8, aimZ: 8 } : {}); return t.ctx.camera.size; };
  gan(ngam('TOL-601', 2), 3.6, 1e-9, 'Tether giữ khung gần');
  gan(ngam('TOL-602', 2), 4.2, 0.01, 'Stasis');
  gan(ngam('TOL-603', 2), 4.2, 0.01, 'Rifle');
  gan(ngam('TOL-603', 0.4, false), 4.2, 0.01, 'mới bỏ ngắm, còn giữ');
  gan(ngam('TOL-603', 2, false), 3.6, 0.01, 'về khung gần');
});

test('màn chạm: ngắm súng nào trượt cho thấy tầm súng đó, trần 3,5 u', () => {
  const cam = createCamera({ size: 4.2 });
  const p = { x: 0, z: 0 };
  const ngam = (x, z, tam, tran = 3.5) => Math.hypot(...Object.values(truotNgam(cam, p, { aimActive: true, aimX: x, aimZ: z }, tam, tran) ?? { x: 0, z: 0 }));
  const len = 8 * Math.SQRT1_2; // thẳng lên màn
  gan(ngam(len, len, 8), 2.76, 0.05, 'Tether cấp 2, ngắm lên');
  gan(ngam(len, len, 11), 3.5, 1e-9, 'Rifle chạm trần');
  gan(ngam(len, -len, 7), 0.23, 0.05, 'Tether cấp 1, ngắm ngang');
  assert.equal(truotNgam(cam, p, { aimActive: true, aimX: len, aimZ: len }, 8), null, 'máy tính: súng tầm 8 không trượt');
});

test('màn chạm: Cảng 5,4, máy tính giữ 6,5', async () => {
  const t = await thu(true);
  t.ctx.game = { where: 'port' };
  t.step({});
  assert.equal(t.ctx.camera.size, 5.4);
  assert.equal(portCamera(t.ctx.camera).size, 5.4);
});

test('cùng ván cùng phím ra kết quả như nhau ở hai size', async () => {
  const chay = async (cham) => {
    datManCham(cham);
    const w = await createWorld(DATA, { seed: 3 });
    for (let i = 0; i < 600; i++) w.step({ moveX: i < 400 ? 1 : 0, moveZ: i > 200 ? 0.5 : 0 });
    const { player: p, creatures } = w.ctx;
    return JSON.stringify([p.x, p.z, p.oxygen, (creatures ?? []).map((c) => [c.id, c.x, c.z])]);
  };
  assert.equal(await chay(true), await chay(false));
  datManCham(false);
});
