// Đi lại trong Station Ember (Dev 5): sàn, tự đi, phím, lời nhắc, che trước sau, hai bản tranh theo từng khoang.
import { test, assert, gan, busGia } from './khung.mjs';
import { readFile } from 'node:fs/promises';
import * as tram from '../src/tram/index.mjs';
import { mucTieu } from '../src/game/muc-tieu.mjs';
import { KHOANG, khoaMoc } from '../src/game/index.mjs';
import { nutNguCanh } from '../src/ui/cham.mjs';
import { cotNPC, dichThoai, cheNguoi, yChan, tranhHud, tranhBang, neNguoi, nocPhong, KHOET } from '../src/tram/ve.mjs';
import { datCaiDat } from '../src/data/cai-dat.mjs';
import { VONG, O, NX, CO, GOC } from '../src/tram/du-lieu.mjs';
import { createCamera } from '../src/core/camera.mjs';
import { emptyInput } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

const DT = 1 / 50;
const C1 = await napC1();
const PHONG = Object.keys(tram.PHONG);
const { sangTranh } = tram;
// Điểm trong file này ghi theo tranh 1920 x 1080 gốc ở giữa, dời theo gốc của tranh đang dùng.
const [LX, LY] = [GOC[0] - 960, GOC[1] - 540];
const tuTranh = (x, y) => tram.tuTranh(x + LX, y + LY);

const game = (sua = [], moc = {}) => ({ where: 'station', storage: { items: {} }, rooms: Object.fromEntries(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'].map((r) => [r, sua.includes(r)])), milestones: moc });
const DU = () => game(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'], { 'C1.4': 1, 'C1.6': 2 });
// Bảng số với công tắc cửa tại chỗ (GD-146) đã tắt: trạm như bản 131.
const TAT = { ...C1, so: { ...C1.so, StationMovement: { ...C1.so.StationMovement, c1: { ...C1.so.StationMovement.c1, DoorInPlace: 0 } } } };
function tao(g = game(), coKhung = 5.7, c1 = C1) {
  const ctx = { c1, events: busGia(), input: emptyInput(), camera: createCamera(), params: { 'Camera.Size': coKhung }, game: g, tick: 0 };
  ctx.mo = [];
  ctx.events.on('tram:mo', (e) => ctx.mo.push(e.id));
  tram.init(ctx);
  buoc(ctx);
  return ctx;
}
function buoc(ctx, them = {}, n = 1) {
  for (let i = 0; i < n; i++) { ctx.input = { ...emptyInput(), ...them }; ctx.tick++; tram.step(ctx, DT); }
}
const chan = (ctx) => sangTranh(ctx.tram);
// Đứng ở cửa khí như vừa về trạm.
const veTram = (ctx) => { ctx.events.emit('trip:end', {}); buoc(ctx); };
function diToi(ctx, id, them) {
  assert.ok(tram.toiPhong(ctx, id), `không có đường tới ${id}`);
  const san = tram.taoSan(ctx.game);
  let n = 0;
  while (ctx.tram.duong.length && n < 1000) {
    buoc(ctx, them);
    n++;
    const p = chan(ctx);
    assert.ok(tram.diDuoc(san, p.x, p.y), `${id}: ra ngoài sàn ở ${p.x.toFixed(1)}, ${p.y.toFixed(1)}`);
  }
  assert.ok(n < 1000, `${id}: kẹt`);
  return n * DT;
}
const CAC_BAN = [['hỏng hết', () => game()], ['sửa hết', DU], ['chỉ Xưởng xong', () => game(['KH05'], { 'C1.4': 1 })], ['chỉ Buồng ngủ đông mở', () => game([], { 'C1.4': 1, 'C1.6': 1 })]];

test('từ chỗ về trạm bật chạy thì tự tới cả tám phòng dưới 8,5 giây, không ra khỏi sàn, tới nơi có đúng lời nhắc', () => {
  for (const [ten, g] of CAC_BAN) {
    const ghi = [];
    for (const id of PHONG) {
      const ctx = tao(g());
      veTram(ctx);
      const giay = diToi(ctx, id, { runHeld: true }); // mốc 8,5 giây là ở nhịp chạy, đi bộ lâu hơn (GD-161)
      ghi.push(`${id} ${giay.toFixed(2)}`);
      assert.ok(giay < 8.5, `${ten}, ${id}: ${giay} giây`);
      const { chu, sua } = tram.PHONG[id];
      const khoa = KHOANG[id] && khoaMoc(ctx.game, KHOANG[id]);
      const viec = tram.chay(ctx.game, id) ? chu : khoa ? null : sua;
      if (viec) assert.deepEqual([ctx.tram.prompt?.id, ctx.tram.prompt?.chu], [id, viec], `${ten}, ${id}`);
      else assert.equal(ctx.tram.prompt, null, `${ten}, ${id}: phòng xong không còn việc`);
    }
    console.log(`    ${ten}: ${ghi.join(', ')} giây`);
  }
});

test('đi giữa mọi cặp phòng: không kẹt, bật chạy thì không quá 8,5 giây', () => {
  let lau = 0;
  for (const [, g] of CAC_BAN.slice(0, 2)) {
    for (const tu of PHONG) for (const den of PHONG) {
      if (tu === den) continue;
      const ctx = tao(g());
      diToi(ctx, tu);
      lau = Math.max(lau, diToi(ctx, den, { runHeld: true }));
    }
  }
  console.log(`    lâu nhất ${lau.toFixed(2)} giây`);
  assert.ok(lau < 8.5);
});

// Bot chỉ có phím: tám hướng W A S D, mỗi 0,04 giây chọn hướng gần nhất với điểm kế trên đường.
test('bot bấm W A S D tới được cả tám phòng, bấm E mở đúng phòng', () => {
  const HUONG = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]);
  const ghi = [];
  for (const id of PHONG) {
    const ctx = tao(game([], { 'C1.4': 1, 'C1.6': 1, 'C1.7': 1, 'C1.8': 1 }));
    veTram(ctx);
    tram.toiPhong(ctx, id);
    const diem = ctx.tram.duong.map(([x, y]) => tram.tuTranh(x, y));
    let n = 0;
    while (ctx.tram.prompt?.id !== id && n < 750) { // bot đi bộ, đi chậm là lúc dễ kẹt bậc nhất
      while (diem.length > 1 && Math.hypot(diem[0].x - ctx.tram.x, diem[0].z - ctx.tram.z) < 0.15) diem.shift(); // rộng hơn thì đi bộ cắt góc cửa rồi đâm vào mép
      const [dx, dz] = [diem[0].x - ctx.tram.x, diem[0].z - ctx.tram.z];
      const [mx, mz] = HUONG.reduce((a, b) => (b[0] * dx + b[1] * dz > a[0] * dx + a[1] * dz ? b : a));
      buoc(ctx, { moveX: mx, moveZ: mz }, 2);
      n += 2;
    }
    ghi.push(`${id} ${(n * DT).toFixed(1)}`);
    assert.ok(n < 750, `${id}: bot kẹt ở ${JSON.stringify(chan(ctx))}`);
    buoc(ctx, { interact: true, interactHeld: true });
    assert.deepEqual(ctx.mo, [id]);
    buoc(ctx, { interactHeld: true }, 10);
    assert.equal(ctx.mo.length, 1, 'giữ E không mở lại');
  }
  console.log(`    ${ghi.join(', ')} giây`);
});

test('đi bằng tay: đi bộ 1,4 và không tự chạy, giữ nút chạy thì 2,3 u/s sau 0,3 giây, có đà và dừng gọn, trượt dọc vách chéo, đâm thẳng vào vách thì đứng yên', () => {
  const ctx = tao();
  Object.assign(ctx.tram, tuTranh(820, 640)); // sàn trống phía nam bàn holo
  const x0 = ctx.tram.x;
  buoc(ctx, { moveX: 1 }, 25);
  gan(ctx.tram.x - x0, 0.65, 0.02, 'nửa giây đầu là đi bộ');
  gan(ctx.tram.vx, 1.4, 1e-6);
  Object.assign(ctx.tram, { x: x0 });
  buoc(ctx, { moveX: 1 }, 100);
  gan(ctx.tram.vx, 1.4, 1e-6, 'giữ lâu cũng không tự chạy');
  Object.assign(ctx.tram, { x: x0 });
  buoc(ctx, { moveX: 1, runHeld: true }, 7);
  assert.ok(ctx.tram.vx > 1.5 && ctx.tram.vx < 2.2, `đang chuyển nhịp, ${ctx.tram.vx}`);
  buoc(ctx, { moveX: 1, runHeld: true }, 10);
  gan(ctx.tram.vx, 2.3, 1e-6, 'sau 0,3 giây thì chạy');
  Object.assign(ctx.tram, { x: x0 });
  buoc(ctx, { moveX: 0.5 }, 20);
  gan(ctx.tram.vx, 0.7, 1e-6, 'cần đẩy nửa thì đi chậm theo');
  Object.assign(ctx.tram, { x: x0 });
  buoc(ctx, { moveX: 0.5, runHeld: true }, 20);
  gan(ctx.tram.vx, 2.3, 1e-6, 'đang chạy thì đủ tốc độ, không lưng chừng');
  Object.assign(ctx.tram, { x: x0 });
  const x1 = ctx.tram.x;
  buoc(ctx, {}, 8);
  gan(ctx.tram.vx, 0, 1e-9, 'dừng trong 0,12 giây');
  assert.ok(ctx.tram.x - x1 < 0.2, `trượt ${ctx.tram.x - x1} u`);
  // Đổi hướng: thân xoay dần 540 độ mỗi giây, đầu nhìn hướng mới ngay.
  buoc(ctx, { moveX: 1 }, 20);
  buoc(ctx, { moveX: -1 }, 5);
  assert.ok(ctx.tram.faceX > 0.4 && ctx.tram.nhinX < -0.99, `${ctx.tram.faceX} ${ctx.tram.nhinX}`);
  buoc(ctx, { moveX: -1 }, 15);
  gan(ctx.tram.faceX, -1, 1e-6);
  gan(ctx.tram.vx, -1.4, 1e-6, 'nhả nút chạy thì về đi bộ');
  // Vách tây bắc của trung tâm nằm chéo: giữ lên thì trượt theo vách, không dính. Trượt tới chân vách xéo cửa Xưởng thì dừng (VACH_CUA).
  Object.assign(ctx.tram, tuTranh(560, 560));
  buoc(ctx, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 }, 255);
  const p = chan(ctx);
  assert.ok(p.y < 455 + LY && p.x > 600 + LX, `trượt tới ${p.x.toFixed(0)}, ${p.y.toFixed(0)}`);
  // Vách bắc nằm ngang.
  Object.assign(ctx.tram, tuTranh(760, 500));
  buoc(ctx, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 }, 165);
  const a = chan(ctx);
  buoc(ctx, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 }, 50);
  gan(chan(ctx).x, a.x, 1, 'không trôi ngang');
  assert.ok(a.y < 405 + LY, `sát vách, y ${a.y}`);
});

test('xoay góc camera ngoài map không đổi hướng phím trong trạm', () => {
  const ctx = tao();
  Object.assign(ctx.tram, tuTranh(820, 640)); // sàn trống phía nam bàn holo
  ctx.camera.yawDeg = 90;
  const p = chan(ctx);
  buoc(ctx, { moveX: 1, moveZ: 0 }, 10); // ở góc 90, phím W ra (1, 0)
  gan(chan(ctx).x, p.x, 1e-6);
  assert.ok(chan(ctx).y < p.y - 7);
  assert.deepEqual(Object.values(sangTranh({ x: 0, z: 0 })), GOC, 'gốc tọa độ nằm ở GOC của tranh');
  gan(Math.hypot(tuTranh(960 + 55, 540).x, tuTranh(960 + 55, 540).z), 1, 1e-9, '55 px tranh là 1 u');
});

test('bấm chuột vào phòng thì tự đi, bấm W A S D thì bỏ đường, bấm ra ngoài thì thôi', () => {
  const ctx = tao(game(), 5.7);
  const bam = (x, y) => {
    const w = tuTranh(x, y);
    const s = Object.assign(createCamera(), ctx.tram.cam).toScreen(w.x, w.z);
    const a = ctx.camera.toWorld(s.x, s.y);
    return { aimActive: true, aimX: a.x, aimZ: a.z };
  };
  buoc(ctx, bam(1136, 380));
  assert.equal(ctx.tram.tro, 'kho');
  assert.equal(ctx.tram.duong.length, 0, 'mới trỏ thì chưa đi');
  buoc(ctx, { ...bam(1136, 380), fire: true });
  assert.equal(ctx.tram.dich, 'kho');
  buoc(ctx, { moveX: 1 });
  assert.deepEqual([ctx.tram.dich, ctx.tram.duong.length], [null, 0]);
  buoc(ctx, { ...bam(1700, 950), fire: true });
  assert.equal(ctx.tram.dich, null);
  // Bấm đúng chỗ E của phòng nào cũng tới phòng đó, kể cả Cảng có chỗ E ngoài vòng tường.
  for (const id of PHONG) { buoc(ctx, bam(...tram.PHONG[id].e)); assert.equal(ctx.tram.tro, id); }
});

test('GD-189: thiếu mốc thì không nhắc, không có nút cam và E không mở phòng', () => {
  for (const id of ['KH05', 'KH06', 'KH07', 'ENG1']) {
    const ctx = tao();
    diToi(ctx, id);
    buoc(ctx, { interact: true });
    assert.equal(ctx.tram.prompt, null, id);
    assert.equal(nutNguCanh(ctx), null, id);
    assert.deepEqual(ctx.mo, [], id);
    ctx.game.milestones = { 'C1.4': 1, 'C1.6': 1, 'C1.7': 1, 'C1.8': 1 };
    buoc(ctx, { interact: true });
    assert.equal(nutNguCanh(ctx).chu, tram.PHONG[id].sua);
    assert.deepEqual(ctx.mo, [id]);
  }
});

test('cảng đã sửa: bấm E ở cửa mới vào, đi ngang không tự vào. Từ cảng về đứng ở cửa cảng', () => {
  const ctx = tao(DU());
  diToi(ctx, 'KH07');
  assert.deepEqual(ctx.mo, []);
  buoc(ctx, { interact: true });
  assert.deepEqual(ctx.mo, ['KH07']);
  diToi(ctx, 'kho');
  ctx.events.emit('trade:start', {});
  buoc(ctx);
  assert.deepEqual([ctx.tram.prompt.id, ctx.tram.prompt.chu], ['KH07', 'Vào cảng']);
});

test('GD-136: chỗ đứng theo mốc, mới cứu thì ở Buồng ngủ đông, sửa khoang thì về khoang, tới gần thì nói chuyện', () => {
  const chua = tao();
  for (const ma of Object.keys(tram.NPC)) assert.equal(tram.choNPC(chua.game, ma), null);
  for (const [g, phong] of [[game(['KH04'], { 'C1.4': 1, 'C1.6': 1 }), { 'NPC-INGRID': 'ngu', 'NPC-LINH': 'ngu' }], [DU(), { 'NPC-INGRID': 'KH05', 'NPC-LINH': 'KH06' }]]) {
    const ctx = tao(g);
    for (const ma of Object.keys(tram.NPC)) {
      const cho = tram.choNPC(g, ma);
      assert.equal(tram.phongTai(...cho), phong[ma], ma);
      Object.assign(ctx.tram, tram.tuTranh(...cho));
      buoc(ctx);
      assert.deepEqual([ctx.tram.prompt?.id, ctx.tram.prompt?.chu], [ma, 'Nói chuyện']);
    }
    for (const [id, { e }] of Object.entries(tram.PHONG)) {
      Object.assign(ctx.tram, tram.tuTranh(...e));
      buoc(ctx);
      assert.ok(!tram.NPC[ctx.tram.prompt?.id], `người đứng che chỗ E của ${id}`);
    }
  }
});

test('GD-136: không đi xuyên Ingrid và Linh, vẫn đi được từ cửa tới mọi chỗ tương tác ở KH01, KH05, KH06', () => {
  const vao = (g, ma) => tram.tuTranh(...tram.choNPC(g, ma));
  const cac = [game(['KH04'], { 'C1.4': 1 }), game(['KH04'], { 'C1.6': 1 }), game(['KH04'], { 'C1.4': 1, 'C1.6': 1 }), game(['KH05'], { 'C1.4': 1, 'C1.6': 1 }), game(['KH06'], { 'C1.4': 1, 'C1.6': 1 }), DU()];
  for (const g of cac) {
    for (const id of ['ngu', 'KH05', 'KH06']) { const ctx = tao(g); veTram(ctx); diToi(ctx, id); }
    const san = tram.taoSan(g);
    // Không bịt lối: ô sàn mất đi chỉ là ô nằm trong vòng chặn, không có góc nào bị cắt rời.
    const nguoi = { ...tram.NPC };
    for (const ma in nguoi) delete tram.NPC[ma];
    const tran = tram.taoSan(g);
    Object.assign(tram.NPC, nguoi);
    const vong = Object.keys(tram.NPC).map((ma) => tram.choNPC(g, ma)).filter(Boolean).map((c) => tram.tuTranh(...c));
    for (let i = 0; i < san.length; i++) {
      if (!tran[i] || san[i]) continue;
      const q = tram.tuTranh(((i % NX) + 0.5) * O, (Math.floor(i / NX) + 0.5) * O);
      assert.ok(vong.some((v) => Math.hypot(v.x - q.x, v.z - q.z) < 0.45), 'người đứng bịt mất lối');
    }
    const ctx = tao(g);
    veTram(ctx);
    const cua = chan(ctx);
    for (const ma of Object.keys(tram.NPC).filter((m) => tram.choNPC(g, m))) {
      assert.ok(!tram.diDuoc(san, ...tram.choNPC(g, ma)), ma);
      const o = vao(g, ma);
      const quanh = Array.from({ length: 16 }, (_, i) => sangTranh({ x: o.x + 0.8 * Math.cos((i * Math.PI) / 8), z: o.z + 0.8 * Math.sin((i * Math.PI) / 8) }))
        .filter((p) => tram.diDuoc(san, p.x, p.y) && tram.phongTai(p.x, p.y) === tram.phongTai(...tram.choNPC(g, ma)));
      const toi = quanh.filter((p) => tram.timDuong(san, [cua.x, cua.y], [p.x, p.y]));
      assert.ok(toi.length && toi.length === quanh.length, `${ma}: ${toi.length}/${quanh.length}`);
      // Đâm thẳng vào người thì dừng hay trượt quanh, không lọt vào giữa.
      Object.assign(ctx.tram, tram.tuTranh(toi[0].x, toi[0].y), { duong: [] });
      let gan = 9;
      for (let i = 0; i < 100; i++) {
        buoc(ctx, { moveX: o.x - ctx.tram.x, moveZ: o.z - ctx.tram.z });
        gan = Math.min(gan, Math.hypot(o.x - ctx.tram.x, o.z - ctx.tram.z));
      }
      assert.ok(gan > 0.45 - O / tram.PX_U_TRANH && gan < 0.8, `${ma}: ${gan}`);
    }
  }
  // Người vừa đứng vào đúng chỗ mình đang đứng (vừa cứu, hay nạp ván khác) thì được đưa ra ngoài vùng chặn.
  const ctx = tao(game(['KH04']));
  const g = game(['KH04'], { 'C1.4': 1 });
  Object.assign(ctx.tram, vao(g, 'NPC-INGRID'));
  ctx.game.milestones['C1.4'] = 1;
  buoc(ctx);
  const p = chan(ctx);
  assert.ok(tram.diDuoc(tram.taoSan(ctx.game), p.x, p.y));
});

test('GD-136: người trên trạm làm động tác cách nhau 6 tới 14 giây, còn lại đứng nghỉ', () => {
  for (const lech of [8, 10]) {
    const dau = [];
    for (let t = 0, truoc = 1; t < 600; t += 0.02) { const c = cotNPC(t, lech); if (truoc === 1 && c !== 1) dau.push(t); truoc = c; }
    const cach = dau.slice(1).map((t, i) => t - dau[i]);
    assert.ok(cach.length > 40 && cach.every((d) => d > 5.9 && d < 14.1), `${Math.min(...cach)} tới ${Math.max(...cach)}`);
  }
});

test('đường chân: ngoài hai đầu thì lấy đầu gần hơn', () => {
  assert.deepEqual([-5, 5, 99].map((x) => yChan([[0, 0], [10, 20]], x)), [0, 10, 20]);
});

test('bảng tên không nằm dưới dải nút và thẻ mục tiêu, mép Xưởng không khuất sau vách Buồng ngủ đông', () => {
  assert.equal(tranhHud(20, 900), 155);
  assert.equal(tranhHud(20, 900, 64), 219, 'chừa chỗ cho mũi tên');
  assert.equal(tranhHud(200, 1500), 424, 'bên phải thì xuống dưới thẻ mục tiêu');
  assert.equal(tranhHud(600, 1500), 600);
  for (const g of [game(), DU()]) {
    const san = tram.taoSan(g);
    assert.ok(!tram.diDuoc(san, 460 + LX, 324 + LY) && tram.diDuoc(san, 470 + LX, 312 + LY));
  }
});

test('Trung tâm: bàn holo và máy chặn người ở cả hai bản, cảnh theo phòng đang đứng, món che đúng theo chân', () => {
  const [hong, sua] = [tram.taoSan(game()), tram.taoSan(game(['KH05']))];
  const ban = sangTranh({ x: -3.4, z: 2.3 }); // giữa bàn holo
  assert.deepEqual([tram.diDuoc(hong, ban.x, ban.y), tram.diDuoc(sua, ban.x, ban.y)], [false, false]);
  assert.deepEqual([tram.maCanh(game(), null), tram.maCanh(game(['KH05']), null), tram.maCanh(game(['KH05']), 'KH05'), tram.maCanh(game(), 'ngu')], ['HUB-hong', 'HUB-da-sua', 'KH05-da-sua', 'KH01-hong']);
  const chieu = (x, z) => [x - z, -(x + z)]; // như màn: xa hơn thì cao hơn
  const chanBan = [[0, 0], [2, 0], [2, 2], [0, 2]];
  assert.deepEqual([[3, 3], [-1, -1]].map((p) => cheNguoi(chanBan, chieu, chieu(...p))), [true, false]);
});

test('từng khoang giữ bản riêng: sửa Xưởng không đổi sàn phòng khác', () => {
  const [a, b] = [tram.taoSan(game()), tram.taoSan(game(['KH05']))];
  const phong = new Set();
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) phong.add(tram.phongTai(((i % NX) + 0.5) * O, (Math.floor(i / NX) + 0.5) * O));
  assert.deepEqual([...phong], ['KH05']);
  // Buồng ngủ đông vừa mở ra ngay chỗ đang đứng thì người được đưa sang ô trống gần nhất.
  const ctx = tao(game());
  Object.assign(ctx.tram, tuTranh(330, 490));
  Object.assign(ctx.game.milestones, { 'C1.4': 1, 'C1.6': 1 });
  buoc(ctx);
  const p = chan(ctx);
  assert.ok(tram.diDuoc(tram.taoSan(ctx.game), p.x, p.y));
});

test('khung hình trượt theo người và không ra ngoài mép tranh, cỡ khung là một số', () => {
  for (const khung of [5.7, 6.5, 4.5]) {
    const ctx = tao(game(), khung);
    for (const id of PHONG) {
      diToi(ctx, id);
      buoc(ctx, {}, 60);
      const c = sangTranh(ctx.tram.cam);
      const co = ctx.tram.cam.size;
      gan(co, khung, 1e-9, `${id}: cả trạm một cỡ khung`);
      const [nx, ny] = [(960 * co) / tram.CO_TRANH, (540 * co) / tram.CO_TRANH];
      const chua = (100 * co) / tram.CO_TRANH; // chỗ cho HUD ở mép trên
      assert.ok(c.x - nx > -1e-6 && c.x + nx < CO[0] + 1e-6 && c.y - ny > -chua - 1e-6 && c.y + ny < CO[1] + 1e-6, `${co}, ${id}: khung ra ngoài tranh`);
      const p = chan(ctx);
      assert.ok(Math.abs(p.x - c.x) < nx && Math.abs(p.y - c.y) < ny, `${co}, ${id}: người ra ngoài khung`);
    }
  }
});

test('nóc phòng bên: tám góc quanh đúng phòng, phòng phía sau cao hơn phòng phía trước', () => {
  for (const { kh, e } of Object.values(tram.PHONG)) {
    const { dinh } = nocPhong(kh, 'HUB');
    assert.equal(dinh.length, 8);
    const c = tuTranh(...(kh === 'KH07' ? [1515 + LX, 550 + LY] : e));
    const [x, z] = [0, 1].map((i) => dinh.map((p) => p[i]));
    assert.ok(c.x > Math.min(...x) && c.x < Math.max(...x) && c.z > Math.min(...z) && c.z < Math.max(...z), kh);
  }
  assert.deepEqual([nocPhong('KH05', 'HUB').h, nocPhong('KH04', 'HUB').h, nocPhong('HUB', 'KH04').h], [2, 0.35, 2]);
});

test('hai bảng tên không chồng nhau: bảng sau xuống dưới bảng trước, chừa chỗ mũi tên', () => {
  const cu = [{ x0: 100, x1: 400, y0: 80, y1: 150 }];
  assert.equal(tranhBang(cu, 300, 500, 120, 40, 64), 150 + 8 + 64 + 20);
  assert.equal(tranhBang(cu, 420, 500, 120, 40, 64), 120, 'khác cột thì đứng yên');
  assert.equal(tranhBang(cu, 300, 500, 400, 40, 64), 400);
});

test('trụ góc Khoang neo và cánh Cửa khí có trong bảng ảnh, cửa phòng khác thì không khoét (GD-146)', async () => {
  const { use } = JSON.parse(await readFile(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  const khoet = Object.entries(use).filter(([k]) => k.startsWith('tram:')).flatMap(([k, v]) => v.filter((n) => KHOET.test(n)).map(() => k)).sort();
  assert.deepEqual(khoet, ['tram:HUB-da-sua', 'tram:HUB-hong', 'tram:KH02-da-sua']);
});

test('thẻ ở cửa không lấn đầu người: lên trên đầu, vướng thẻ thì lên nữa, đụng HUD mới sang bên (GD-146)', () => {
  const nguoi = { x0: 500, x1: 560, y0: 600, y1: 720 };
  assert.deepEqual(neNguoi([], 430, 200, 400, 40, 64, nguoi), [430, 400], 'không chạm thì đứng yên');
  assert.deepEqual(neNguoi([], 430, 200, 640, 40, 64, nguoi), [430, 580], 'lên trên đầu, đáy thẻ ngay mép chừa');
  const the = [{ x0: 430, x1: 630, y0: 540, y1: 580 }]; // có thẻ tên phòng ngay trên đầu
  assert.deepEqual(neNguoi(the, 430, 200, 640, 40, 64, nguoi), [430, 512], 'lên trên cả thẻ đó, không tụt xuống ngang người');
  const sat = { x0: 500, x1: 560, y0: 130, y1: 250 }; // người sát dải nút trên
  assert.equal(neNguoi([], 430, 200, 200, 40, 64, sat)[0], 568, 'hết chỗ phía trên, cửa bên phải thì sang phải');
  assert.equal(neNguoi([], 330, 200, 200, 40, 64, sat)[0], 292, 'cửa bên trái thì sang trái');
  assert.equal(neNguoi([], 1700, 200, 200, 40, 64, { ...sat, x0: 1800, x1: 1860 })[0], 1592, 'sát mép phải thì sang trái');
});

test('công tắc cửa tắt: qua cửa thì cỡ khung đổi êm trong 0,9 giây, giảm chuyển động thì đổi ngay', () => {
  const ctx = tao(game(), 5.7, TAT);
  diToi(ctx, 'kho');
  buoc(ctx, {}, 60);
  assert.equal(ctx.tram.cam.size, 5.1);
  Object.assign(ctx.tram, tuTranh(820, 640), { duong: [] });
  const co = [];
  for (let i = 0; i < 46; i++) { buoc(ctx); co.push(ctx.tram.cam.size); }
  assert.ok(co[0] < 5.11 && co[22] > 5.3 && co[22] < 5.5, co.join(' '));
  gan(co[45], 5.7, 1e-9);
  assert.ok(co.every((v, i) => !i || v >= co[i - 1]));
  try {
    datCaiDat({ giamChuyenDong: true });
    diToi(ctx, 'kho');
    buoc(ctx);
    assert.equal(ctx.tram.cam.size, 5.1);
  } finally { datCaiDat({ giamChuyenDong: null }); }
});

test('không ở trạm thì đứng yên, ván khác thì dậy lại ở Buồng ngủ đông', () => {
  const ctx = tao();
  diToi(ctx, 'kho');
  ctx.game.where = 'trip';
  const x = ctx.tram.x;
  buoc(ctx, { moveX: 1 }, 5);
  assert.equal(ctx.tram.x, x);
  ctx.game = game();
  ctx.events.emit('game:changed', {});
  gan(ctx.tram.x, tao().tram.x, 1e-9, 'có cảnh trạm ngay cả khi chưa chạy bước nào');
  buoc(ctx);
  assert.equal(ctx.tram.phong, 'ngu');
  assert.ok(Object.keys(VONG).length === 8);
});

test('đang thoại thì cảnh chỉ nhích khi người nói nằm dưới khung chữ hay sau chân dung (GD-136)', () => {
  assert.deepEqual(dichThoai(960, 540, true), { x: 0, y: 0 });
  assert.deepEqual(dichThoai(960, 900, true), { x: 0, y: 170 });
  assert.deepEqual(dichThoai(300, 540, true), { x: 300, y: 0 });
  assert.deepEqual(dichThoai(1600, 540, false), { x: -280, y: 0 });
  assert.deepEqual(dichThoai(300, 380, true), { x: 0, y: 0 }); // chân ở trên chân dung
});

test('GD-146: cửa mở ở 1,8 u, đóng ở 2,4 u, giữa hai ngưỡng giữ nguyên, mờ đảo chiều được', () => {
  const so = (them = {}) => (f) => them[f] ?? { DoorNameDistance: 2.5, DoorNameHideDistance: 2.7, DoorOpenDistance: 1.8, DoorCloseDistance: 2.4, DoorFadeSeconds: 0.35, DoorFadeByDistance: 0, DoorPreloadDistance: 3.5 }[f];
  const chay = (cu, d, dt = 1, them, phong = null, ngay) => tram.capNhatCua(cu, { phong, d: { KH05: d, kho: 10 }, dt, so: so(them), ngay });
  let c = chay(null, 3, 0);
  assert.deepEqual([c.HUB.a, c.KH05.a, c.kho.a, c.ten, c.nap], [1, 0, 0, null, ['KH05']], 'đứng ở Trung tâm, còn xa cửa');
  c = chay(c, 2.45);
  assert.deepEqual([c.KH05.mo, c.ten], [false, 'KH05'], 'thấy tên trước khi cửa mở');
  c = chay(c, 2.6);
  assert.equal(c.ten, 'KH05', 'nhúc nhích quanh 2,5 u không nhấp nháy');
  c = chay(c, 1.8, 0.175);
  assert.deepEqual([c.KH05.mo, c.KH05.a], [true, 0.5], 'mờ nửa chừng');
  c = chay(c, 2.2, 0.07);
  assert.ok(c.KH05.mo && c.KH05.a > 0.69, 'trong vùng đệm thì vẫn mở tiếp');
  c = chay(c, 2.41, 0.07);
  assert.ok(!c.KH05.mo && Math.abs(c.KH05.a - 0.5) < 1e-9, 'đảo chiều từ độ đang có');
  c = chay(c, 2.2);
  assert.deepEqual([c.KH05.mo, c.KH05.a], [false, 0], 'đã đóng thì trong vùng đệm vẫn đóng');
  assert.equal(chay(c, 1.7, 0.01, {}, null, true).KH05.a, 1, 'Giảm chuyển động: đổi ngay');
  assert.ok(Math.abs(chay(c, 2.1, 0.01, { DoorFadeByDistance: 1 }).KH05.a - 0.5) < 1e-9, 'mờ theo khoảng cách');
  const vao = chay(chay(null, 1, 0), 0.1, 1, {}, 'KH05');
  assert.deepEqual([vao.ten, vao.KH05.a], [null, 1], 'vừa bước qua cửa thì ẩn bảng tên');
  assert.equal(chay(chay(vao, 3, 1, {}, 'KH05'), 2, 1, {}, 'KH05').ten, 'KH05', 'đi xa rồi quay lại thì hiện lại');
});

test('GD-146: chạy liền qua mọi phòng, camera giữ 5,7, qua cửa nào thì phòng đó và Trung tâm cùng mở', () => {
  for (const g of [DU(), game()]) { // đã sửa hết và còn hỏng
    const ctx = tao(g);
    veTram(ctx);
    for (const id of [...PHONG, 'ngu']) {
      assert.ok(tram.toiPhong(ctx, id), `không có đường tới ${id}`);
      let truoc = ctx.tram.phong;
      while (ctx.tram.duong.length) {
        buoc(ctx);
        const { phong, cua, cam } = ctx.tram;
        assert.equal(cam.size, 5.7);
        if (phong !== truoc) { // đúng bước qua vòng tường
          const ph = phong ?? truoc;
          assert.deepEqual([cua.HUB.a, cua[ph].a], [1, 1], `${ph}: hai bên cửa cùng mở lúc bước qua`);
          truoc = phong;
        }
      }
    }
    // Đứng yên sâu trong một phòng thì chỉ phòng đó mở.
    buoc(ctx, {}, 60);
    assert.deepEqual(PHONG.filter((id) => ctx.tram.cua[id].a > 0), ['ngu']);
  }
});

test('màn chạm: chỉ một phòng bên mở một lúc, giữa hai cửa thì cả hai đóng (GD-151)', () => {
  const so = (f) => C1.so.StationMovement.c1[f];
  const buoc = (d, phong = null) => tram.capNhatCua(null, { phong, d, dt: DT, so: (f) => Number(so(f)), mot: true });
  const giua = buoc({ cuakhi: 1.9, kho: 1.9 });
  assert.deepEqual([giua.cuakhi.a, giua.kho.a, giua.nap.length], [0, 0, 1]);
  const gan = buoc({ cuakhi: 1, kho: 1.7 });
  assert.deepEqual([gan.cuakhi.a, gan.kho.a, gan.kho.mo, gan.nap], [1, 0, false, ['cuakhi']]);
  const trong = buoc({ cuakhi: 2, kho: 1.6 }, 'cuakhi');
  assert.deepEqual([trong.cuakhi.a, trong.kho.a, trong.nap], [1, 0, ['cuakhi']]);
});

test('GD-146: quay đầu giữa cửa thì mờ đảo chiều, không giật', () => {
  const ctx = tao(DU());
  veTram(ctx);
  for (const id of ['kho', 'ngu']) diToi(ctx, id);
  assert.ok(tram.toiPhong(ctx, 'KH05'));
  let cu = 0;
  const nhay = [];
  for (let i = 0; i < 900 && ctx.tram.duong.length; i++) {
    buoc(ctx);
    const a = ctx.tram.cua.KH05.a;
    nhay.push(Math.abs(a - cu));
    cu = a;
    if (ctx.tram.phong === 'KH05' && nhay.length) break;
  }
  for (let i = 0; i < 4; i++) for (const id of ['ngu', 'KH05']) { tram.toiPhong(ctx, id); for (let k = 0; k < 20; k++) { buoc(ctx); const a = ctx.tram.cua.KH05.a; nhay.push(Math.abs(a - cu)); cu = a; } }
  assert.ok(Math.max(...nhay) <= DT / 0.35 + 1e-9, 'mỗi bước mờ không quá một nhịp');
});

// Canvas giả: gọi hàm gì cũng được, đo chữ trả số. ve() trả hình đã vẽ và chữ đã viết.
function manGia(drawTram, ctx, o) {
  const gia = () => new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'width' || k === 'height' ? 10 : gia()), apply: () => gia() });
  let [hinh, chu] = [[], []];
  const g = new Proxy({}, { get: (m, k) => m[k] ?? ((...a) => { if (k === 'drawImage') hinh.push(a[0].ten); if (k === 'fillText') chu.push(a[0]); return k === 'measureText' ? { width: 10 } : gia(); }), set: (m, k, v) => { m[k] = v; return true; } });
  const canh = (ma) => ['ngoai', 'nền', 'san', 'L1', 'sang'].map((lop, i) => ({ name: `${ma}|x|0|${lop === 'nền' ? 'X nền' : lop}`, type: 'room', pxPerU: 108, img: { ten: `${ma}/${lop}`, width: 4000, height: 4000 }, room: { id: ma, at: [0, 0], anchor: [2000, 2000], lop: lop === 'nền' ? 'san' : lop, mon: i, h: 1, foot: null } }));
  return () => { [hinh, chu] = [[], []]; drawTram(g, ctx, { time: ctx.tick * DT }, { canh, dat: () => false, mo: o && { o } }); return { hinh: new Set(hinh), chu }; };
}

test('GD-146: vẽ cả trạm không lỗi, phòng bên có mặt khi tới gần cửa, Trung tâm đóng thì lấy nóc của phòng đang đứng', async () => {
  const { drawTram } = await import('../src/tram/ve.mjs');
  for (const [g, ban] of [[DU(), 'da-sua'], [game(), 'hong']]) {
    const ctx = tao(g);
    ctx.render = { anhSang: false };
    veTram(ctx);
    const ve = manGia(drawTram, ctx);
    for (const id of PHONG) {
      diToi(ctx, id);
      buoc(ctx, {}, 30);
      const kh = tram.PHONG[id].kh;
      const o = ve().hinh;
      const maPhong = tram.maCanh(ctx.game, id);
      assert.ok(o.has(`${maPhong}/nền`), `${id} ${ban}: sàn phòng đang đứng`);
      ctx.tram.cua.HUB.a = 0;
      const dong = ve().hinh;
      if (ctx.tram.phong === id) assert.ok(dong.has(`${maPhong}/ngoai`) && ![...dong].some((t) => t.startsWith('HUB-') && t.endsWith('/L1')), `${id}: nóc Trung tâm`);
      assert.ok(kh);
    }
  }
});

test('GD-206: vệt sáng trên sàn tới đúng chỗ E của đích, một dấu, không còn bảng "Tới:"', async () => {
  const { drawTram } = await import('../src/tram/ve.mjs');
  const ctx = tao(DU());
  ctx.render = { anhSang: false };
  veTram(ctx);
  diToi(ctx, 'KH05');
  buoc(ctx, {}, 30);
  const { dich } = mucTieu(ctx);
  const { id, duong } = ctx.tram.vet;
  assert.equal(id, dich);
  const cuoi = duong.at(-1), e = tram.PHONG[dich].e;
  assert.ok(Math.hypot(cuoi[0] - e[0], cuoi[1] - e[1]) < 30, `cuối vệt ${cuoi} lệch chỗ E ${e}`);
  const san = tram.taoSan(ctx.game);
  for (let i = 1; i < duong.length; i++) for (let k = 0; k <= 1; k += 0.05) assert.ok(tram.diDuoc(san, duong[i - 1][0] + (duong[i][0] - duong[i - 1][0]) * k, duong[i - 1][1] + (duong[i][1] - duong[i - 1][1]) * k), `vệt xuyên vách ở đoạn ${i}`);
  const chu = manGia(drawTram, ctx, PHONG.map((p) => ({ id: p, ten: `T-${p}`, mucTieu: p === dich })))().chu;
  assert.equal(chu.filter((t) => t === '▼').length, 0, 'không còn mũi tên rơi');
  assert.ok(chu.includes(`T-${dich}`), 'bảng tên phòng đích vẫn treo');
  assert.ok(!chu.some((t) => String(t).startsWith('Tới:')));
  ctx.events.emit('tram:chiDuong', {});
  assert.ok(ctx.tram.sang > 0, 'chạm ô nhiệm vụ thì vệt rõ lên');
  buoc(ctx, {}, 300);
  assert.equal(ctx.tram.sang, 0);
});

test('GD-146: bấm bảng tên ghim ở mép màn thì đi tới phòng đó, cả khi công tắc tắt', async () => {
  const { drawTram } = await import('../src/tram/ve.mjs');
  const o = PHONG.map((id) => ({ id, ten: `T-${id}`, mucTieu: id === 'KH04' }));
  for (const c1 of [C1, TAT]) {
    const ctx = tao(DU(), 5.7, c1);
    ctx.render = { anhSang: false };
    veTram(ctx); // đứng ở Cửa khí, Khoang neo ở ngoài khung
    manGia(drawTram, ctx, o)();
    const b = ctx.render.tramBang.filter((x) => x.id === 'KH04').at(-1);
    assert.ok(b, 'có bảng Khoang neo để bấm');
    const a = ctx.camera.toWorld((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2);
    buoc(ctx, { aimActive: true, aimX: a.x, aimZ: a.z, fire: true });
    assert.deepEqual([ctx.tram.tro, ctx.tram.dich], ['KH04', 'KH04']);
    assert.ok(ctx.tram.duong.length, 'người bắt đầu đi');
  }
});

test('GD-146: công tắc bật trong bảng số, tắt đi thì trạm như bản 131: không mở đóng tại chỗ, Xưởng lại gần 5,1', () => {
  assert.equal(C1.so.StationMovement.c1.DoorInPlace, 1);
  const ctx = tao(game(['KH05'], { 'C1.4': 1 }), 5.7, TAT);
  veTram(ctx);
  diToi(ctx, 'KH05');
  buoc(ctx, {}, 60);
  assert.deepEqual([ctx.tram.phong, ctx.tram.cua, ctx.tram.cam.size], ['KH05', null, 5.1]);
});

test('GD-206: hốc cạnh Xưởng không giữ chân người: đẩy cần vào vẫn đi vòng ra được', () => {
  const ctx = tao(DU());
  veTram(ctx);
  Object.assign(ctx.tram, tram.tuTranh(696, 462)); // chỗ máy đo kẹt 25 giây trên đường KH05 sang Buồng ngủ
  const dau = { ...ctx.tram };
  buoc(ctx, { moveX: -0.92, moveZ: 0.38 }, 100);
  assert.ok(Math.hypot(ctx.tram.x - dau.x, ctx.tram.z - dau.z) > 1, `vẫn quanh ${Object.values(chan(ctx)).map(Math.round)}`);
});

// DOM vừa đủ cho HUD trạm: nhớ lớp và hàm nghe, còn lại nhận rồi bỏ qua.
function nutGia() {
  const lop = new Set(), nghe = {}, con = [];
  const them = (...a) => con.push(...a);
  const m = { nghe, con, style: { setProperty() {} }, dataset: {}, append: them, appendChild: them, replaceChildren: (...a) => { con.length = 0; them(...a); }, addEventListener: (k, f) => { nghe[k] = f; },
    classList: { add: (c) => lop.add(c), remove: (c) => lop.delete(c), contains: (c) => lop.has(c), toggle: (c, b = !lop.has(c)) => { lop[b ? 'add' : 'delete'](c); return b; } } };
  return new Proxy(m, { get: (o, k) => (k in o ? o[k] : k === 'ownerDocument' ? globalThis.document : k === 'then' ? undefined : () => nutGia()), set: (o, k, v) => { o[k] = v; return true; } });
}

test('GD-206 nối GD-205: chạm ô nhiệm vụ thì vệt tới đúng đích đó rõ lên', async () => {
  const { capNhatTram } = await import('../src/tram/hud.mjs');
  const cu = globalThis.document, cuWin = globalThis.window;
  globalThis.window = Object.assign(nutGia(), { ResizeObserver: class { observe() {} }, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) });
  const tim = (e, hoi) => (hoi(e) ? e : (e?.con ?? []).flat(9).reduce((r, c) => r || (c && typeof c === 'object' ? tim(c, hoi) : null), null));
  const goc = nutGia();
  globalThis.document = { createElement: nutGia, createElementNS: nutGia, createTextNode: String, documentElement: nutGia(), head: goc, body: goc, getElementById: () => null, querySelector: () => null };
  try {
    const ctx = tao(DU());
    let hud = null;
    ctx.render = { canvas: Object.assign(nutGia(), { parentNode: goc, parentElement: goc }), addOverlay() {} };
    veTram(ctx);
    buoc(ctx, {}, 30);
    const { dich } = mucTieu(ctx);
    let phat = null;
    ctx.events.on('tram:chiDuong', (e) => { phat = e.dich; });
    const { append } = goc;
    goc.append = (...a) => { hud ??= a[0]; append(...a); };
    capNhatTram(ctx, { ngay: 1, pha: 'morning', tally: 0, loiLuu: null, nhiemVu: 'x', dich, thieu: [], baoMoc: null }, {});
    const the = tim(goc, (e) => e?.nghe?.click && e.tabIndex === 0);
    assert.ok(the, 'có ô nhiệm vụ để chạm');
    assert.equal(ctx.tram.sang, 0);
    the.blur = () => {};
    the.nghe.click();
    assert.deepEqual([phat, ctx.tram.vet.id], [dich, dich]);
    assert.ok(ctx.tram.sang > 0, 'vệt rõ lên');
  } finally { if (cu === undefined) delete globalThis.document; else globalThis.document = cu; if (cuWin === undefined) delete globalThis.window; else globalThis.window = cuWin; }
});
