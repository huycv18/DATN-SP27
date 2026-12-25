// Camera gồng sức khi Tether kéo (GD-131): đường phóng, về đúng cỡ cũ, chuột ngắm không lệch.
import { test, assert } from './khung.mjs';
import { createGongSuc, duongPhong, GONG } from '../src/core/gong-suc.mjs';
import { createCamera, SCREEN_W, SCREEN_H } from '../src/core/camera.mjs';
import { createWorld } from '../src/core/world.mjs';
import { datCaiDat, giamChuyenDong } from '../src/data/cai-dat.mjs';

const DT = 1 / 50;
const PL = { x: 50, z: 40 };
const con = (x = 55, z = 42, them = {}) => ({ id: 'a', x, z, ...them });
const tia = (progress, state = 'holding') => ({ targetId: 'a', state, progress });
const keo = (g, tu, den, buoc = 100, c = con(), them = {}) => { for (let i = 1; i <= buoc; i++) g.buoc(DT, { tia: tia(tu + ((den - tu) * i) / buoc), con: c, pl: PL, ...them }); };

test('đường phóng: chưa kéo là 0, đầu chậm cuối nhanh, hết mức 14%, bắt được đẩy thêm 3% rồi về đúng 0', () => {
  const g = createGongSuc();
  g.buoc(DT, { pl: PL });
  assert.equal(g.phong, 0);
  assert.ok(Math.abs(duongPhong(1) - 0.14) < 1e-9);
  assert.ok(duongPhong(0.5) - duongPhong(0) < (duongPhong(1) - duongPhong(0.5)) / 2);
  for (let i = 0; i < 4; i++) g.buoc(DT, { tia: tia(0), con: con(), pl: PL });
  assert.ok(Math.abs(g.phong - 0.02) < 1e-9, 'trúng là nhích 2% trong 0,08 giây');
  let truoc = g.phong;
  for (let i = 1; i <= 100; i++) { g.buoc(DT, { tia: tia(i / 100), con: con(), pl: PL }); assert.ok(g.phong >= truoc); truoc = g.phong; }
  assert.ok(Math.abs(g.phong - 0.14) < 1e-9);
  g.batDuoc('a');
  let dinh = 0;
  let buoc = 0;
  do { g.buoc(DT, { pl: PL }); dinh = Math.max(dinh, g.phong); buoc++; } while (g.phong && buoc < 100);
  assert.ok(dinh > 0.16 && dinh <= 0.17 + 1e-9, `đỉnh ${dinh}`);
  assert.equal(g.phong, 0);
  assert.ok(buoc * DT <= 0.43, `${buoc * DT} giây`);
});

test('tuột hay thả: không đẩy thêm, về đúng 0 trong 0,3 giây, trúng lại giữa lúc đang về thì đi tiếp từ đó', () => {
  const g = createGongSuc();
  keo(g, 0, 0.8);
  const cao = g.phong;
  for (let i = 0; i < 10; i++) { g.buoc(DT, { tia: tia(0.8, 'slipping'), con: con(), pl: PL }); assert.ok(Math.abs(g.phong - cao) < 1e-9, 'đang tuột thì dừng phóng'); }
  g.batDuoc('con khác'); // nhặt con khác bằng tay không tính là bắt được con đang kéo
  for (let i = 0; i < 6; i++) { g.buoc(DT, { pl: PL }); assert.ok(g.phong <= cao); }
  const giua = g.phong;
  g.buoc(DT, { tia: tia(0), con: con(), pl: PL });
  assert.ok(Math.abs(g.phong - giua) < 0.04, 'không nhảy cỡ');
  g.buoc(DT, { pl: PL });
  for (let i = 0; i < 15; i++) g.buoc(DT, { pl: PL });
  assert.equal(g.phong, 0);
});

test('có con khác lao vào thì phóng tối đa 7%, người và con vật luôn trong khung', () => {
  const g = createGongSuc();
  keo(g, 0, 1, 100, con(), { coDich: true });
  assert.ok(g.phong <= 0.07 + 1e-9, `${g.phong}`);
  for (const goc of [0, 45, 90, 135, 200, 300]) for (const d of [2, 5, 8]) {
    const c = con(PL.x + d * Math.cos((goc * Math.PI) / 180), PL.z + d * Math.sin((goc * Math.PI) / 180));
    const k = createGongSuc();
    keo(k, 0, 1, 100, c);
    const cam = createCamera(PL);
    const xa = (v) => { const p = cam.toScreen(v.x, v.z); return Math.max(Math.abs(p.x / (SCREEN_W / 2) - 1), Math.abs(p.y / (SCREEN_H / 2) - 1)); };
    const goc0 = xa(c);
    k.dat(cam, { pl: PL, con: c });
    for (const v of [PL, c]) assert.ok(xa(v) <= Math.max(0.95, goc0), `góc ${goc}, cách ${d} u: ${xa(v)}`);
  }
});

test('giữ yên chuột trên con vật: suốt lúc phóng hướng ngắm không lệch quá 1 độ', () => {
  for (const goc of [10, 80, 170, 260]) {
    const c = con(PL.x + 5 * Math.cos((goc * Math.PI) / 180), PL.z + 5 * Math.sin((goc * Math.PI) / 180));
    const chuot = createCamera(PL).toScreen(c.x, c.z);
    const g = createGongSuc();
    for (let i = 1; i <= 100; i++) {
      g.buoc(DT, { tia: tia(i / 100, i % 30 > 25 ? 'slipping' : 'holding'), con: c, pl: PL });
      const cam = createCamera(PL);
      g.dat(cam, { pl: PL, con: c });
      const w = cam.toWorld(chuot.x, chuot.y);
      const lech = Math.abs(Math.atan2(w.z - PL.z, w.x - PL.x) - Math.atan2(c.z - PL.z, c.x - PL.x)) % (2 * Math.PI);
      assert.ok(Math.min(lech, 2 * Math.PI - lech) < Math.PI / 180, `góc ${goc}, tiến độ ${i}%: lệch ${((lech * 180) / Math.PI).toFixed(2)} độ`);
    }
  }
});

test('trong vòng bước thật: bị hạ, đổi nơi, về trạm giữa lúc kéo đều về đúng cỡ cũ, Giảm chuyển động còn một nửa', async () => {
  const dung = async () => {
    const w = await createWorld({}, { modules: { player: { init(ctx) {
      ctx.game = { where: 'trip' };
      ctx.trip = { state: 'flying' };
      ctx.player = { ...PL };
      ctx.creatures = [con()];
      ctx.gear = { slots: [], active: 0, beam: { state: 'idle', progress: 0 } };
    } } } });
    const buoc = (n) => { for (let i = 0; i < n; i++) w.step({}); };
    buoc(1);
    const co = w.ctx.camera.size;
    w.ctx.gear.beam = tia(0.9);
    buoc(20);
    return { ...w, co, buoc };
  };
  const cu = giamChuyenDong();
  try {
    datCaiDat({ giamChuyenDong: false });
    let a = await dung();
    const day = a.co / a.ctx.camera.size - 1;
    assert.ok(Math.abs(day - duongPhong(0.9)) < 1e-6, `${day}`);
    a.ctx.trip.state = 'downed'; // bị hạ: luồng cũ còn ghi đang giữ
    a.buoc(20);
    assert.equal(a.ctx.camera.size, a.co);
    a = await dung();
    a.ctx.events.emit('scene:changed', {});
    a.ctx.gear.beam = { state: 'idle', progress: 0 };
    a.buoc(1);
    assert.equal(a.ctx.camera.size, a.co);
    a = await dung();
    a.ctx.game.where = 'station';
    a.buoc(1);
    assert.equal(a.ctx.camera.size, a.co);
    a.ctx.game.where = 'trip';
    a.ctx.gear.beam = { state: 'idle', progress: 0 };
    a.buoc(1);
    assert.equal(a.ctx.camera.size, a.co);
    datCaiDat({ giamChuyenDong: true });
    a = await dung();
    assert.ok(Math.abs(a.co / a.ctx.camera.size - 1 - day / 2) < 1e-6);
  } finally { datCaiDat({ giamChuyenDong: cu }); }
});
