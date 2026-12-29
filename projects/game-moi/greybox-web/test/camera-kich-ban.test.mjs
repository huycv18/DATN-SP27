// GD-184: kịch bản camera. Trần tốc độ đổi cỡ khung.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { createCoEm, TRAN_CO } from '../src/core/camera.mjs';
import { DT } from '../src/core/loop.mjs';
import { datManCham, datMayCham } from '../src/data/cai-dat.mjs';
import { coThoai } from '../src/tram/ve.mjs';

const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');

test('bộ hãm: tới đúng đích, không quá trần, không vọt qua, không giật', () => {
  for (const [a, b] of [[3.6, 5.4], [5.4, 3.6], [5.7, 6], [6, 5.99], [3.6, 3.6]]) {
    const c = createCoEm();
    let cu = c.buoc(a, DT, 1), v = 0, giay = 0;
    while (cu !== b && giay < 10) {
      const moi = c.buoc(b, DT, 1), vm = (moi - cu) / DT;
      assert.ok(Math.abs(vm) <= 1 + 1e-6, `${vm} cỡ/s`);
      assert.ok((moi - a) * (moi - b) <= 1e-9, `vọt qua ${a} -> ${b}: ${moi}`);
      if (moi !== b) assert.ok(Math.abs(vm - v) <= 2 * DT + 0.02, `giật ${v} -> ${vm}`);
      [cu, v, giay] = [moi, vm, giay + DT];
    }
    assert.equal(cu, b);
    assert.ok(giay <= Math.abs(b - a) + 0.8, `chậm quá: ${giay}s cho ${a} -> ${b}`);
  }
});

test('trong game: vào trận, sang pha 2, hết trận, đổi súng đều không quá trần trên điện thoại và máy tính', async () => {
  for (const cham of [true, false]) {
    datManCham(cham);
    datMayCham(cham);
    const w = await createWorld(DATA, { modules: { player: { init(ctx) { ctx.player = { x: 0, z: 0, vx: 0, vz: 0 }; }, step() {} } } });
    w.ctx.params = { ...w.ctx.params, 'Camera.Size': 5.7 };
    w.ctx.map = { scene: 'cinder' };
    const c = w.ctx.camera;
    let cu = null, nhanh = 0;
    const chay = (giay) => { for (let i = 0; i < giay * 50; i++) { w.step({}); if (cu !== null) nhanh = Math.max(nhanh, Math.abs(c.size - cu) / DT); cu = c.size; } };
    chay(1);
    const boss = { state: 'p1', x: 6, z: 6, core: { x: 6, z: 6 } };
    w.ctx.boss = boss; chay(5);
    const p1 = c.size;
    boss.state = 'p2'; chay(5);
    boss.state = 'dead'; chay(6);
    const het = c.size;
    w.ctx.gear = { slots: ['TOL-601', 'TOL-602'], active: 1 }; chay(3);
    w.ctx.gear.active = 0; chay(3);
    assert.ok(nhanh <= TRAN_CO[cham ? 'cham' : 'may'] + 1e-6, `${cham ? 'điện thoại' : 'máy tính'}: ${nhanh.toFixed(2)} cỡ/s`);
    assert.ok(Math.abs(p1 - (cham ? 4.6 : 6)) < 0.01 && Math.abs(het - (cham ? 3.6 : 5.7)) < 0.01, `pha 1 ${p1}, hết trận ${het}`);
  }
  datManCham(false);
  datMayCham(false);
});

test('nói chuyện: đúng cỡ đích của Art, 0,9 giây không quá trần', () => {
  for (const [cham, tu, toi] of [[false, 5.7, 4.8], [true, 4.2, 3.6]]) {
    assert.ok(Math.abs(coThoai(1, tu, cham) - toi) < 1e-9 && coThoai(0, tu, cham) === tu);
    let nhanh = 0;
    for (let p = 0; p < 1; p += DT / 0.9) nhanh = Math.max(nhanh, (coThoai(p, tu, cham) - coThoai(Math.min(1, p + DT / 0.9), tu, cham)) / DT);
    assert.ok(nhanh <= TRAN_CO[cham ? 'cham' : 'may'] + 1e-6, `${nhanh.toFixed(2)} cỡ/s`);
  }
});
