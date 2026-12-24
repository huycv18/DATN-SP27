// Đi lại trong Station Ember (Dev 5): sàn, tự đi, phím, lời nhắc, che trước sau, hai bản tranh theo từng khoang.
import { test, assert, gan, busGia } from './khung.mjs';
import * as tram from '../src/tram/index.mjs';
import { cheNguoi, manhChe, yChan, tranhHud, tranhBang, nocPhong } from '../src/tram/ve.mjs';
import { datCaiDat } from '../src/data/cai-dat.mjs';
import { CHE, VONG, O, NX, CO, GOC } from '../src/tram/du-lieu.mjs';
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

const game = (sua = [], moc = {}) => ({ where: 'station', rooms: Object.fromEntries(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'].map((r) => [r, sua.includes(r)])), milestones: moc });
const DU = () => game(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'], { 'C1.4': 1, 'C1.6': 2 });
function tao(g = game(), coKhung = 5.7) {
  const ctx = { c1: C1, events: busGia(), input: emptyInput(), camera: createCamera(), params: { 'Camera.Size': coKhung }, game: g, tick: 0 };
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
function diToi(ctx, id) {
  assert.ok(tram.toiPhong(ctx, id), `không có đường tới ${id}`);
  const san = tram.taoSan(ctx.game);
  let n = 0;
  while (ctx.tram.duong.length && n < 1000) {
    buoc(ctx);
    n++;
    const p = chan(ctx);
    assert.ok(tram.diDuoc(san, p.x, p.y), `${id}: ra ngoài sàn ở ${p.x.toFixed(1)}, ${p.y.toFixed(1)}`);
  }
  assert.ok(n < 1000, `${id}: kẹt`);
  return n * DT;
}
const CAC_BAN = [['hỏng hết', () => game()], ['sửa hết', DU], ['chỉ Xưởng xong', () => game(['KH05'], { 'C1.4': 1 })], ['chỉ Buồng ngủ đông mở', () => game([], { 'C1.4': 1, 'C1.6': 1 })]];

test('từ chỗ về trạm tự đi tới cả tám phòng dưới 4,5 giây, không ra khỏi sàn, tới nơi có đúng lời nhắc', () => {
  for (const [ten, g] of CAC_BAN) {
    const ghi = [];
    for (const id of PHONG) {
      const ctx = tao(g());
      veTram(ctx);
      const giay = diToi(ctx, id);
      ghi.push(`${id} ${giay.toFixed(2)}`);
      assert.ok(giay < 4.5, `${ten}, ${id}: ${giay} giây`);
      const { chu, sua } = tram.PHONG[id];
      const viec = tram.chay(ctx.game, id) ? chu : sua;
      if (viec) assert.deepEqual([ctx.tram.prompt?.id, ctx.tram.prompt?.chu], [id, viec], `${ten}, ${id}`);
      else assert.equal(ctx.tram.prompt, null, `${ten}, ${id}: phòng xong không còn việc`);
    }
    console.log(`    ${ten}: ${ghi.join(', ')} giây`);
  }
});

test('đi giữa mọi cặp phòng: không kẹt, không quá 4 giây', () => {
  let lau = 0;
  for (const [, g] of CAC_BAN.slice(0, 2)) {
    for (const tu of PHONG) for (const den of PHONG) {
      if (tu === den) continue;
      const ctx = tao(g());
      diToi(ctx, tu);
      lau = Math.max(lau, diToi(ctx, den));
    }
  }
  console.log(`    lâu nhất ${lau.toFixed(2)} giây`);
  assert.ok(lau < 4);
});

// Bot chỉ có phím: tám hướng W A S D, mỗi 0,04 giây chọn hướng gần nhất với điểm kế trên đường.
test('bot bấm W A S D tới được cả tám phòng, bấm E mở đúng phòng', () => {
  const HUONG = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]);
  const ghi = [];
  for (const id of PHONG) {
    const ctx = tao();
    veTram(ctx);
    tram.toiPhong(ctx, id);
    const diem = ctx.tram.duong.map(([x, y]) => tram.tuTranh(x, y));
    let n = 0;
    while (ctx.tram.prompt?.id !== id && n < 500) {
      while (diem.length > 1 && Math.hypot(diem[0].x - ctx.tram.x, diem[0].z - ctx.tram.z) < 0.3) diem.shift();
      const [dx, dz] = [diem[0].x - ctx.tram.x, diem[0].z - ctx.tram.z];
      const [mx, mz] = HUONG.reduce((a, b) => (b[0] * dx + b[1] * dz > a[0] * dx + a[1] * dz ? b : a));
      buoc(ctx, { moveX: mx, moveZ: mz }, 2);
      n += 2;
    }
    ghi.push(`${id} ${(n * DT).toFixed(1)}`);
    assert.ok(n < 500, `${id}: bot kẹt ở ${JSON.stringify(chan(ctx))}`);
    buoc(ctx, { interact: true, interactHeld: true });
    assert.deepEqual(ctx.mo, [id]);
    buoc(ctx, { interactHeld: true }, 10);
    assert.equal(ctx.mo.length, 1, 'giữ E không mở lại');
  }
  console.log(`    ${ghi.join(', ')} giây`);
});

test('đi bằng tay: 5,5 u/s, trượt dọc vách chéo, đâm thẳng vào vách thì đứng yên', () => {
  const ctx = tao();
  Object.assign(ctx.tram, tuTranh(820, 640)); // sàn trống phía nam bàn holo
  const x0 = ctx.tram.x;
  buoc(ctx, { moveX: 1 }, 25);
  gan(ctx.tram.x - x0, 2.75, 1e-6, 'nửa giây');
  gan(ctx.tram.vx, 5.5, 1e-6);
  // Vách tây bắc của trung tâm nằm chéo: giữ lên thì trượt theo vách, không dính.
  Object.assign(ctx.tram, tuTranh(560, 560));
  buoc(ctx, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 }, 60);
  const p = chan(ctx);
  assert.ok(p.y < 440 + LY && p.x > 600 + LX, `trượt tới ${p.x.toFixed(0)}, ${p.y.toFixed(0)}`);
  // Vách bắc nằm ngang.
  Object.assign(ctx.tram, tuTranh(760, 500));
  buoc(ctx, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 }, 50);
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
  assert.ok(chan(ctx).y < p.y - 20);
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

test('Ingrid và Linh chỉ có mặt sau khi được cứu, đứng trên sàn, chưa có thoại thì không hiện Nói chuyện', () => {
  const chua = tao();
  for (const ma of Object.keys(tram.NPC)) assert.equal(tram.coNguoi(chua.game, ma), false);
  for (const g of [game([], { 'C1.4': 1, 'C1.6': 1 }), DU()]) {
    const ctx = tao(g);
    const san = tram.taoSan(g);
    for (const [ma, { cho }] of Object.entries(tram.NPC)) {
      assert.ok(tram.diDuoc(san, ...cho), `${ma} đứng ngoài sàn`);
      Object.assign(ctx.tram, tram.tuTranh(...cho));
      buoc(ctx);
      assert.ok(tram.PHONG[ctx.tram.prompt?.id ?? 'kho'], `${ma}: lời nhắc không phải của phòng`);
    }
  }
});

test('che: chân sau đường chân thì bị che, chân trước thì không, mảnh theo đúng bản của phòng', () => {
  assert.deepEqual([-5, 5, 99].map((x) => yChan([[0, 0], [10, 20]], x)), [0, 10, 20]);
  const idCua = Object.fromEntries(PHONG.map((id) => [tram.PHONG[id].kh, id]));
  for (const g of [game(), DU()]) {
    const cuaBan = CHE.filter((m) => m.ban === (idCua[m.k] && tram.tranhDaSua(g, idCua[m.k]) ? 'da_sua' : 'hong'));
    for (const m of cuaBan) {
      const x = (m.chan[0][0] + m.chan[1][0]) / 2;
      const y = yChan(m.chan, x);
      assert.ok(manhChe(g, { x, y: y - 3 }).includes(m), `${m.k} ${m.ban} tại ${x}, ${y}: đứng sau mà không che`);
      assert.ok(!manhChe(g, { x, y: y + 3 }).includes(m), `${m.k} ${m.ban}: đứng trước mà vẫn che`);
    }
    assert.ok(manhChe(g, { x: 1168 + LX, y: 700 + LY }).every((m) => cuaBan.includes(m)));
  }
});

test('bảng tên không nằm dưới dải nút và thẻ mục tiêu, mép Xưởng không khuất sau vách Buồng ngủ đông', () => {
  assert.equal(tranhHud(20, 900), 128);
  assert.equal(tranhHud(20, 900, 64), 192, 'chừa chỗ cho mũi tên');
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

test('từng khoang giữ bản riêng: sửa Xưởng không đổi sàn và mảnh che của phòng khác', () => {
  const [a, b] = [tram.taoSan(game()), tram.taoSan(game(['KH05']))];
  const phong = new Set();
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) phong.add(tram.phongTai(((i % NX) + 0.5) * O, (Math.floor(i / NX) + 0.5) * O));
  assert.deepEqual([...phong], ['KH05']);
  const mot = game(['KH05']);
  for (const m of manhChe(mot, { x: 660 + LX, y: 330 + LY })) assert.equal(m.ban, m.k === 'KH05' ? 'da_sua' : 'hong');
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
      gan(co, ctx.tram.phong && ctx.tram.phong !== 'KH07' ? 4.2 : khung, 1e-9, `${id}: phòng nhỏ thì lại gần`);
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

test('qua cửa thì cỡ khung đổi êm trong 0,4 giây, giảm chuyển động thì đổi ngay', () => {
  const ctx = tao();
  diToi(ctx, 'kho');
  buoc(ctx, {}, 60);
  assert.equal(ctx.tram.cam.size, 4.2);
  Object.assign(ctx.tram, tuTranh(820, 640), { duong: [] });
  const co = [];
  for (let i = 0; i < 21; i++) { buoc(ctx); co.push(ctx.tram.cam.size); }
  assert.ok(co[0] < 4.3 && co[9] > 4.7 && co[9] < 5.2, co.join(' '));
  gan(co[20], 5.7, 1e-9);
  assert.ok(co.every((v, i) => !i || v >= co[i - 1]));
  try {
    datCaiDat({ giamChuyenDong: true });
    diToi(ctx, 'kho');
    buoc(ctx);
    assert.equal(ctx.tram.cam.size, 4.2);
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
