// GD-184: kịch bản camera. Trần tốc độ đổi cỡ khung.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { createCoEm, TRAN_CO } from '../src/core/camera.mjs';
import { DT } from '../src/core/loop.mjs';
import { datManCham, datMayCham } from '../src/data/cai-dat.mjs';
import { coThoai } from '../src/tram/ve.mjs';
import { TRAN_LIA } from '../src/core/canh-phim.mjs';
import { BASE_SIZE, SCREEN_W, SCREEN_H } from '../src/core/camera.mjs';
import { DU_LIEU } from './du-lieu/kich-ban.mjs';
import * as game from '../src/game/index.mjs';
import { cacThe, cheat, giuCongTac, noiMotPhat } from '../src/tools/cheat.mjs';
import { MAU } from '../src/tools/cheat-mau.mjs';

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

async function haBoss(cham) {
  datManCham(cham);
  datMayCham(cham);
  let buocGame = 0;
  const w = await createWorld(DATA, { modules: { player: { init(ctx) { ctx.player = { x: 0, z: 0, vx: 0, vz: 0 }; }, step() { buocGame++; } } } });
  w.ctx.params = { ...w.ctx.params, 'Camera.Size': 5.7 };
  w.ctx.map = { scene: 'cinder' };
  const boss = { state: 'p2', x: 9, z: 7, core: { x: 9, z: 7 } };
  w.ctx.boss = boss;
  for (let i = 0; i < 200; i++) w.step({});
  return { w, c: w.ctx.camera, boss, dem: () => buocGame };
}

test('P3: đẩy vào thân, giữ, về; mô phỏng đứng; không quá trần đổi cỡ và trần lia; xong thì camera không giật', async () => {
  for (const cham of [true, false]) {
    const { w, c, boss, dem } = await haBoss(cham);
    let cu = { x: c.x, z: c.z, size: c.size };
    let nhanh = 0, lia = 0, gan = 0, buoc = 0, sat = false;
    boss.state = 'dead';
    w.step({});
    assert.equal(w.ctx.phim.dang(), 'P3');
    const truoc = dem();
    while (w.ctx.phim.dang() && buoc < 1000) {
      w.step({});
      buoc++;
      const P = c.proj();
      nhanh = Math.max(nhanh, Math.abs(c.size - cu.size) / DT);
      lia = Math.max(lia, (Math.hypot(P.X(c.x - cu.x, c.z - cu.z), P.Y(c.x - cu.x, c.z - cu.z)) * BASE_SIZE) / c.size / SCREEN_W / DT);
      if (Math.hypot(c.x - boss.x, c.z - boss.z) < 0.01 && Math.abs(c.size - (cham ? 4.6 : 4.8)) < 0.01) gan += DT;
      cu = { x: c.x, z: c.z, size: c.size };
    }
    assert.equal(dem(), truoc, 'trong cảnh mô phỏng vẫn chạy');
    assert.ok(nhanh <= TRAN_CO[cham ? 'cham' : 'may'] + 1e-3, `${nhanh.toFixed(2)} cỡ/s`);
    assert.ok(lia <= TRAN_LIA * 1.02, `lia ${lia.toFixed(2)} màn/s`);
    assert.ok(gan >= 1.45, `chỉ giữ ở thân ${gan.toFixed(2)} s`);
    assert.ok(buoc * DT >= 3.5 && buoc * DT < 7, `dài ${(buoc * DT).toFixed(1)} s`);
    assert.ok(Math.abs(w.ctx.phim.tre() - 0.36) < 0.03, `chậm thời gian ${w.ctx.phim.tre()}`);
    for (let i = 0; i < 25; i++) { w.step({}); sat ||= Math.hypot(c.x - cu.x, c.z - cu.z) > 0.05 || Math.abs(c.size - cu.size) > 0.02; cu = { x: c.x, z: c.z, size: c.size }; }
    assert.ok(!sat, 'trả tay lái thì camera nhảy');
    assert.ok(Math.abs(c.size - (cham ? 3.6 : 5.7)) < 0.02, `khung sau cảnh ${c.size}`);
  }
  datManCham(false);
  datMayCham(false);
});

test('P3 có Scrapmaw 3D thì nhắm chỗ xác trượt tới, bản 2D vẫn nhắm chỗ chết', async () => {
  for (const [ba3, xac, dich] of [[true, { x: 6, z: 5 }, { x: 6, z: 5 }], [false, { x: 6, z: 5 }, { x: 9, z: 7 }], [true, null, { x: 9, z: 7 }]]) {
    const { w, c, boss } = await haBoss(true);
    w.ctx.render.trum3D = { dangVe: ba3 }; // đã nạp mà máy mất WebGL thì trùm vẽ 2D, camera cũng phải nhắm chỗ chết
    Object.assign(boss, { state: 'dead', xac });
    w.step({});
    assert.equal(w.ctx.phim.toiNoi(), false, 'đang lia thì chưa tới');
    for (let i = 0; i < 120; i++) w.step({});
    assert.equal(w.ctx.phim.dang(), 'P3');
    assert.equal(w.ctx.phim.toiNoi(), true);
    const v = c.toScreen(dich.x, dich.z, ba3 ? 0.8 : 0); // bản 3D: nhắm cao 0,8 u trên xác, cộng nửa phần chỗ chết cao hơn
    const bu = ba3 ? Math.max(0, c.toScreen(dich.x, dich.z).y - c.toScreen(boss.x, boss.z).y) / 2 : 0;
    assert.ok(Math.hypot(v.x - SCREEN_W / 2, v.y - SCREEN_H / 2 - bu) < 1, `3D ${ba3}: lệch ${(v.x - SCREEN_W / 2).toFixed(1)} ${(v.y - SCREEN_H / 2).toFixed(1)}`);
  }
  datManCham(false);
  datMayCham(false);
});

const tocDo = (c, cu) => {
  const P = c.proj();
  return { co: Math.abs(c.size - cu.size) / DT, lia: (Math.hypot(P.X(c.x - cu.x, c.z - cu.z), P.Y(c.x - cu.x, c.z - cu.z)) * BASE_SIZE) / Math.min(c.size, cu.size) / SCREEN_W / DT };
};
const trongKhung = (c, p) => { const v = c.toScreen(p.x, p.z); return v.x >= 0 && v.x <= SCREEN_W && v.y >= 0 && v.y <= SCREEN_H; };

test('bỏ qua P3 ngay sau giây đầu: mô phỏng chạy lại ngay, khung trôi về không quá trần, ngoài khung thì dời tâm trước', async () => {
  for (const cham of [true, false]) {
    const { w, c, boss, dem } = await haBoss(cham);
    const [to, thuong, tran] = [cham ? 4.6 : 4.8, cham ? 3.6 : 5.7, TRAN_CO[cham ? 'cham' : 'may']];
    boss.state = 'dead';
    w.step({});
    for (let i = 0; i < 25; i++) w.step({ fire: true });
    assert.equal(w.ctx.phim.dang(), 'P3', 'bỏ qua ngay giây đầu');
    for (let i = 0; i < 26; i++) w.step({});
    let cu = { x: c.x, z: c.z, size: c.size };
    const truoc = dem();
    w.step({ dash: true });
    assert.equal(w.ctx.phim.dang(), null, 'bấm bỏ qua mà cảnh chưa hết');
    assert.ok(Math.hypot(c.x - cu.x, c.z - cu.z) < 0.2 && Math.abs(c.size - cu.size) < 0.05, 'khung nhảy lúc bỏ qua');
    assert.ok(!trongKhung(c, w.ctx.player), 'ca này người phải đang ngoài khung');
    let co = 0, lia = 0, vaoKhung = null, doiCo = null, giay = 0;
    for (; giay < 6; giay += DT) {
      cu = { x: c.x, z: c.z, size: c.size };
      w.step({});
      const v = tocDo(c, cu);
      co = Math.max(co, v.co);
      lia = Math.max(lia, v.lia);
      if (vaoKhung === null && trongKhung(c, w.ctx.player)) vaoKhung = giay;
      if (doiCo === null && v.co > 0.01) doiCo = giay;
      if (Math.hypot(c.x, c.z) < 0.01 && Math.abs(c.size - thuong) < 0.01) break;
    }
    assert.ok(dem() >= truoc + giay / DT - 1, 'mô phỏng phải chạy trong lúc khung trôi về');
    assert.ok(co <= tran + 1e-3, `${co.toFixed(2)} cỡ/s`);
    assert.ok(lia <= TRAN_LIA * 1.02, `lia ${lia.toFixed(2)} màn/s`);
    assert.ok(giay < 6, 'không về được khung thường');
    if (doiCo !== null && to > thuong) assert.ok(vaoKhung !== null && vaoKhung < doiCo, `đổi cỡ (${doiCo}) trước khi người vào khung (${vaoKhung})`);
    // Bay trong lúc khung đang trôi: khung vẫn bám về người.
    w.ctx.phim.huyVe();
  }
  datManCham(false);
  datMayCham(false);
});

test('bỏ qua rồi bay luôn: khung đuổi theo người và về cỡ thường', async () => {
  const { w, c, boss } = await haBoss(true);
  boss.state = 'dead';
  w.step({});
  for (let i = 0; i < 52; i++) w.step({});
  w.step({ dash: true });
  const p = w.ctx.player;
  for (let i = 0; i < 300; i++) { p.x -= 3 * DT; w.step({ moveX: -1 }); }
  assert.ok(Math.hypot(c.x - p.x, c.z - p.z) < 0.3 && Math.abs(c.size - 3.6) < 0.01, `tâm lệch ${Math.hypot(c.x - p.x, c.z - p.z).toFixed(2)} u, cỡ ${c.size}`);
  datManCham(false);
  datMayCham(false);
});

test('tắt app giữa P3: bản lưu đã có chiến thắng, mở lại không kẹt cảnh', async () => {
  const mo = async (chu) => {
    const w = await createWorld(DU_LIEU, { seed: 0 });
    const m = new Map([[game.KHOA_LUU, chu]]);
    const luu = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
    assert.equal(game.choiTiep(w.ctx, { kho: game.khoTrinhDuyet(luu) }).ok, true);
    return { w, m, luu };
  };
  const { w, m, luu } = await mo(JSON.stringify(MAU['mua van']));
  const bat = {};
  noiMotPhat(w.ctx, () => bat);
  const chay = (n) => { for (let i = 0; i < n; i++) { w.step({}); giuCongTac(w.ctx, bat); } };
  const bam = (id) => { const n = cacThe(w.ctx, 0, bat).flatMap((t) => t.nut).find((x) => x.id === id); assert.equal(n.lyDo, null, id); assert.equal(cheat(w.ctx, luu, n.sua).ok, true, id); chay(1); };
  bam('ngay');
  assert.equal(game.xuatPhat(w.ctx).ok, true);
  chay(2);
  bam('bat:oxy');
  bam('toi:boss');
  chay(5);
  bam('boss:loi');
  chay(600);
  bam('boss:ha');
  assert.equal(w.ctx.phim.dang(), 'P3');
  const luuDo = m.get(game.KHOA_LUU); // app bị tắt ở đây: chỉ còn bản lưu
  assert.ok(JSON.parse(luuDo).flags.bossDown, 'chưa ghi chiến thắng trước khi chiếu cảnh');
  const lai = await mo(luuDo);
  assert.equal(lai.w.ctx.phim.dang(), null);
  assert.ok(lai.w.ctx.game.flags.bossDown);
  assert.equal(lai.w.ctx.game.where, 'station');
  const tick = lai.w.ctx.tick;
  lai.w.step({});
  assert.equal(lai.w.ctx.tick, tick + 1);
});

async function toiGanMoc(cham) {
  datManCham(cham);
  datMayCham(cham);
  const w = await createWorld(DATA, { modules: { player: { init(ctx) { ctx.player = { x: 40, z: 36, vx: 0, vz: 0, oxygen: 400, oxygenMax: 480 }; }, step(ctx) { if (ctx.input.moveX) ctx.daLai = (ctx.daLai ?? 0) + 1; } } } });
  w.ctx.params = { ...w.ctx.params, 'Camera.Size': 5.7, 'OxyWarningProfile.LowThreshold': DATA.OxyWarningProfile[0].LowThreshold };
  w.ctx.game = { where: 'trip', flags: {} };
  w.ctx.map = { scene: 'wake', landmarks: [{ id: 'LM-AIRLOCK', x: 0, z: 36 }, { id: 'LM-CINDER', x: 100, z: 56 }], places: [{ id: 'PS-KEELPASS', kind: 'Passage', path: [[172, 88]] }, { id: 'LM-TWINSPIRE', kind: 'Landmark', path: [[80, 24], [80, 48]] }] };
  for (let i = 0; i < 100; i++) w.step({});
  return { w, c: w.ctx.camera, p: w.ctx.player };
}

test('P4: hoãn khi đang bị đuổi, thiếu Oxy hay hình chưa về; yên thì lia, lùi ra, về; mỗi nơi một lần', async () => {
  for (const cham of [true, false]) {
    const { w, c, p } = await toiGanMoc(cham);
    const chay = (giay) => { for (let i = 0; i < giay * 50; i++) w.step({}); };
    Object.assign(p, { x: 68, z: 36 }); // cách Tháp Đôi 12 u
    w.ctx.creatures = [{ duoi: true, hp: 1, x: 70, z: 36 }];
    chay(3);
    assert.equal(w.ctx.phim.dang(), null, 'đang bị đuổi');
    w.ctx.creatures = [];
    p.oxygen = 100;
    chay(3);
    assert.equal(w.ctx.phim.dang(), null, 'Oxy cảnh báo');
    p.oxygen = 400;
    let san = false;
    w.ctx.render.sanHinh = () => san;
    chay(3);
    assert.equal(w.ctx.phim.dang(), null, 'hình chưa về');
    assert.ok(w.ctx.render.xin, 'phải xin hình ở điểm đến');
    san = true;
    w.step({});
    assert.equal(w.ctx.phim.dang(), 'P4');
    let cu = { x: c.x, z: c.z, size: c.size }, nhanh = 0, lia = 0, rong = 0, xaNhat = 0;
    for (let i = 0; i < 500 && w.ctx.phim.dang(); i++) {
      w.step({});
      const P = c.proj();
      nhanh = Math.max(nhanh, Math.abs(c.size - cu.size) / DT);
      lia = Math.max(lia, (Math.hypot(P.X(c.x - cu.x, c.z - cu.z), P.Y(c.x - cu.x, c.z - cu.z)) * BASE_SIZE) / c.size / SCREEN_W / DT);
      rong = Math.max(rong, c.size);
      xaNhat = Math.max(xaNhat, c.x - 68);
      cu = { x: c.x, z: c.z, size: c.size };
    }
    assert.ok(Math.abs(rong - (cham ? 4.8 : 7)) < 0.01, `lùi ra tới ${rong}`);
    assert.ok(xaNhat > 3, `lia về phía mốc chỉ ${xaNhat.toFixed(1)} u`);
    assert.ok(nhanh <= TRAN_CO[cham ? 'cham' : 'may'] + 1e-3, `${nhanh.toFixed(2)} cỡ/s`);
    assert.ok(lia <= TRAN_LIA * 1.02, `lia ${lia.toFixed(2)} màn/s`);
    assert.equal(w.ctx.game.flags.daQuay['LM-TWINSPIRE'], 1);
    chay(70);
    assert.equal(w.ctx.phim.dang(), null, 'quay lại lần hai');
    assert.ok(Math.abs(c.size - (cham ? 3.6 : 5.7)) < 0.02, `khung sau cảnh ${c.size}`);
  }
  datManCham(false);
  datMayCham(false);
});

test('bỏ qua P4 lúc đang giữ cần lái: cần giữ sẵn không bỏ qua, bấm mới thì lái được ngay, khung trôi về không quá trần', async () => {
  for (const cham of [true, false]) {
    const { w, c, p } = await toiGanMoc(cham);
    Object.assign(p, { x: 68, z: 36 });
    for (let i = 0; i < 100 && w.ctx.phim.dang() !== 'P4'; i++) w.step({ moveX: 1 });
    assert.equal(w.ctx.phim.dang(), 'P4');
    for (let i = 0; i < 60; i++) w.step({ moveX: 1 });
    assert.equal(w.ctx.phim.dang(), 'P4', 'cần giữ sẵn mà đã bỏ qua');
    w.step({ moveX: 1, dash: true });
    assert.equal(w.ctx.phim.dang(), null);
    const truoc = w.ctx.daLai ?? 0;
    let cu, co = 0, lia = 0;
    for (let i = 0; i < 200; i++) {
      cu = { x: c.x, z: c.z, size: c.size };
      w.step({ moveX: 1 });
      co = Math.max(co, tocDo(c, cu).co);
      lia = Math.max(lia, tocDo(c, cu).lia);
    }
    assert.equal(w.ctx.daLai - truoc, 200, 'bước nào sau bỏ qua cũng phải lái được');
    assert.ok(co <= TRAN_CO[cham ? 'cham' : 'may'] + 1e-3, `${co.toFixed(2)} cỡ/s`);
    assert.ok(lia <= TRAN_LIA * 1.02, `lia ${lia.toFixed(2)} màn/s`);
    assert.ok(Math.abs(c.size - (cham ? 3.6 : 5.7)) < 0.02 && Math.hypot(c.x - 68, c.z - 36) < 1.1, `khung sau ${c.size}, ${c.x}, ${c.z}`);
  }
  datManCham(false);
  datMayCham(false);
});

test('P4: người không bị mép trên, mép dưới cắt ngang thân ở khung giữ', async () => {
  let cat = 0;
  for (const [x, z] of [[112, 60], [108, 56], [106, 62], [88, 50], [92, 44], [110, 66]]) {
    const { w, c, p } = await toiGanMoc(false);
    Object.assign(p, { x, z });
    for (let i = 0; i < 100 && !w.ctx.phim.dang(); i++) w.step({});
    for (let i = 0; i < 600 && w.ctx.phim.dang() && !w.ctx.phim.ten(); i++) w.step({});
    if (!w.ctx.phim.ten()) continue;
    const dy = c.toScreen(p.x, p.z).y / SCREEN_H - 0.5; // chân người
    cat++;
    assert.ok(!(dy < -0.31 - 1e-3 && dy > -0.46) && !(dy > 0.39 + 1e-3 && dy < 0.54), `${x},${z}: chân ở ${dy.toFixed(2)}`);
  }
  assert.ok(cat >= 3, `chỉ ${cat} ca quay được`);
  datManCham(false);
  datMayCham(false);
});

test('P4 ở Station Cinder hiện tên trong lúc giữ yên, xác tàu chưa có tên thì không', async () => {
  for (const [x, z, ten] of [[108, 56, 'Station Cinder'], [68, 36, null]]) {
    const { w, p } = await toiGanMoc(true);
    Object.assign(p, { x, z });
    const thay = new Set();
    for (let i = 0; i < 100 && !w.ctx.phim.dang(); i++) w.step({});
    assert.equal(w.ctx.phim.dang(), 'P4');
    assert.equal(w.ctx.phim.ten(), null, 'đang lia thì chưa hiện');
    for (let i = 0; i < 600 && w.ctx.phim.dang(); i++) { w.step({}); thay.add(w.ctx.phim.ten()); }
    assert.deepEqual([...thay].filter(Boolean), ten ? [ten] : []);
  }
  datManCham(false);
  datMayCham(false);
});
