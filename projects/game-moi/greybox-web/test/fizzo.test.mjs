import { test, assert, busGia } from './khung.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { CANH_FIZZO, canhCua } from '../src/data/thoai.mjs';
import * as game from '../src/game/index.mjs';
import { hanhDong, moHinhTram } from '../src/tools/tram.mjs';
import { products } from '../src/trade/menu.mjs';

const c1 = await napC1();
const ma = 'QST-FIZZO';
const mau = (star, live = star > 0) => ({ speciesId: 'DL-G05', star, live, kg: 6 });
const du = { 'RES-106': 3, 'RES-104': 1 };

async function moi(fizzo = true, kho = game.khoBoNho()) {
  const ctx = { c1, events: busGia(), params: {}, fizzo };
  await game.init(ctx);
  if (kho.doc()) assert.ok(game.choiTiep(ctx, { kho }).ok);
  else {
    game.choiMoi(ctx, { kho });
    Object.assign(ctx.game.rooms, { KH04: true, KH05: true, KH06: true, KH07: true });
    Object.assign(ctx.game.milestones, { 'C1.6': 1, 'C1.8': 1 });
  }
  const ui = {};
  const viec = { ve() {} };
  return { ctx, kho, g: ctx.game, ui, lam: hanhDong(ctx, ui, viec), xem: () => moHinhTram(ctx, ui, viec) };
}

function ban(ctx, report = {}) {
  ctx.game.phase = 'evening';
  ctx.game.storage.items['CGO-101'] = 1;
  assert.ok(game.moPhien(ctx, [{ key: 'CGO-101', qty: 1 }]).ok);
  ctx.events.emit('trade:end', { report });
}

async function daGap() {
  const v = await moi();
  ban(v.ctx);
  assert.ok(game.xongCanh(v.ctx).ok);
  return v;
}

test('Tắt công tắc giữ nguyên màn và bản lưu', async () => {
  const { ctx, g, kho, lam, xem } = await moi(false);
  g.storage.specimens = [mau(3)];
  ban(ctx);
  assert.ok(!Object.hasOwn(JSON.parse(kho.doc()).flags, 'fizzo'));
  lam.moPhong('KH05');
  const ds = c1.Recipe.filter((r) => r.OutputID && ['Refine', 'Craft', 'Quest'].includes(r.Use));
  assert.equal(xem().mo.ds.length, ds.length);
  assert.equal(game.coTrongKho(ctx, 'DL-G05'), 0);
});

test('Bản lưu đủ dock nhưng chưa có Linh phải chờ phiên đầu sau khi Linh về', async () => {
  const cu = await moi();
  delete cu.g.milestones['C1.6'];
  game.ghiLuu(cu.ctx);
  const { ctx, g } = await moi(true, cu.kho);
  ban(ctx);
  assert.ok(!game.canhDau(ctx));
  game.ngu(ctx);
  g.phase = 'evening';
  assert.ok(!game.gapTruocNgu(ctx));
  g.milestones['C1.6'] = g.day;
  assert.ok(!game.gapTruocNgu(ctx));
  ban(ctx);
  assert.equal(game.canhDau(ctx), 'fizzo-gap');
});

test('Chỉ gặp sau tổng kết đủ hai khoang, đủ bảy câu', async () => {
  const { ctx, g, ui, lam, xem } = await moi();
  for (const id of ['KH06', 'KH07']) {
    g.rooms[id] = false;
    ban(ctx);
    assert.ok(!game.canhDau(ctx));
    game.ngu(ctx);
    g.rooms[id] = true;
  }
  g.phase = 'evening';
  assert.ok(!game.gapTruocNgu(ctx));
  ban(ctx);
  ui.xemBaoCao = true;
  assert.equal(xem().loai, 'baocao');
  assert.equal(game.congThuc(ctx, ma), null);
  lam.xongBaoCao();
  assert.equal(CANH_FIZZO['fizzo-gap'].length, 7);
  for (const c of CANH_FIZZO['fizzo-gap']) {
    assert.equal(xem().mo.cau, c.cau);
    lam.tiepCanh();
  }
  lam.moPhong('KH05');
  lam.chonCongThuc(ma);
  assert.equal(xem().mo.chiTiet.ten, 'Lõi đẩy đặt riêng');
});

test('Nhường cảnh chính đang chờ hoặc vừa xem, tối sau gặp qua loa', async () => {
  for (const xemTruoc of [true, false]) {
    const { ctx, g, lam, xem } = await moi();
    g.phase = 'evening';
    g.flags.canh = ['khen-mau'];
    if (xemTruoc) game.xongCanh(ctx);
    ban(ctx);
    if (!xemTruoc) {
      assert.equal(game.canhDau(ctx), 'khen-mau');
      game.xongCanh(ctx);
    }
    assert.ok(!game.canhDau(ctx));
    game.ngu(ctx);
    g.phase = 'evening';
    lam.moPhong('ngu');
    assert.equal(xem().loai, 'thoai');
    const ds = canhCua(g, game.canhDau(ctx));
    assert.equal(ds[1].cau, 'Trạm báo đuôi tàu ông có khói kìa.');
    assert.equal(ds[6].cau, 'Nghe tiếng là biết. Ống xả lắp ngược. Đừng lắp thêm gì mạnh.');
  }
});

test('Thiếu từng thứ hoặc nhiều thứ, từ chối chế nhiều, kho giữ nguyên', async () => {
  const { ctx, g } = await daGap();
  const k = g.storage;
  k.items = {};
  assert.equal(game.kiemChe(ctx, ma).lyDo, 'Thiếu 1 Arc Eel, 3 Đồ Trái Đất vụn, 1 Bo mạch cháy');
  for (const id of ['DL-G05', 'RES-106', 'RES-104']) {
    k.items = { ...du };
    k.specimens = [mau(1)];
    if (id === 'DL-G05') k.specimens = [];
    else k.items[id]--;
    const truoc = JSON.stringify(k);
    const r = game.che(ctx, ma, 1, { cheThieu: true });
    assert.equal(r.ok, false);
    assert.deepEqual(r.thieu, [{ itemId: id, qty: 1 }]);
    assert.ok(r.lyDo.includes(game.tenVat(ctx, id)));
    assert.equal(JSON.stringify(k), truoc);
  }
  k.items = { ...du };
  assert.equal(game.che(ctx, ma, 2).ok, false);
});

test('Chọn mẫu chết rồi sao thấp nhất, chế một lần, lõi nằm trong kho và không bán được', async () => {
  for (const sao of [0, 1, 2, 3]) {
    const { ctx, g, lam, xem } = await daGap();
    const ds = [mau(3), mau(2), mau(1), mau(3, false)].slice(0, 4 - sao);
    g.storage.specimens = ds.slice();
    g.storage.items = { 'RES-106': 4, 'RES-104': 2 };
    lam.moPhong('KH05');
    lam.chonCongThuc(ma);
    assert.equal(xem().mo.chiTiet.vatLieu[0].co, ds.length);
    assert.ok(lam.che().ok);
    assert.deepEqual(g.storage.specimens, ds.slice(0, -1));
    assert.deepEqual(g.storage.items, { 'RES-106': 1, 'RES-104': 1, [ma]: 1 });
    assert.equal(g.flags.fizzo.baSao, sao === 3);
    assert.equal(game.che(ctx, ma).ok, false);
    assert.ok(!xem().mo.ds.some((d) => d.id === ma));
    lam.kho();
    assert.ok(xem().mo.nhom.flatMap((n) => n.muc).some((m) => m.ten === 'Lõi đẩy đặt riêng'));
    game.ngu(ctx);
    g.phase = 'evening';
    assert.ok(!products(ctx).some((p) => p.key === ma));
    assert.equal(game.moPhien(ctx, [{ key: ma, qty: 1 }]).ok, false);
    assert.equal(g.storage.items[ma], 1);
  }
});

test('Giao sau tổng kết hoặc vào ngủ, mở lại từ đầu, chỉ cộng 15 RP một lần', async () => {
  for (const cach of ['ban', 'ngu', 'che']) {
    const { ctx, g, kho, lam, xem, ui } = await daGap();
    game.ngu(ctx);
    g.phase = 'evening';
    g.rp = 55;
    if (cach === 'che') ban(ctx);
    g.storage.items = { ...du };
    g.storage.specimens = [mau(3)];
    assert.ok(game.che(ctx, ma).ok);
    if (cach === 'ban') {
      ban(ctx);
      ui.xemBaoCao = true;
      assert.equal(xem().loai, 'baocao');
      lam.xongBaoCao();
    } else lam.toi.ngu();
    assert.equal(game.canhDau(ctx), 'fizzo-nhan');
    lam.tiepCanh();
    assert.equal(g.rp, 55);
    const v = await moi(true, kho);
    const ds = CANH_FIZZO['fizzo-nhan'];
    assert.equal(ds.length, 10);
    assert.equal(ds[7].cau, 'Thầy!');
    assert.ok(ds[8].cau.startsWith('Nó chạy!'));
    for (const c of ds) {
      assert.equal(v.xem().mo.cau, c.cau);
      assert.equal(v.g.storage.items[ma], 1);
      v.lam.tiepCanh();
    }
    assert.equal(v.g.storage.items[ma], undefined);
    assert.equal(v.g.hangCaoNhat, 2);
    assert.equal(game.xongCanh(v.ctx).ok, false);
    const w = await moi(true, kho);
    assert.equal(w.g.rp, 70);
    w.ui.phong = 'sotay';
    w.ui.soTay = { dong: 'fizzo' };
    assert.deepEqual(w.xem().mo.noiDung, ['Fizzo. Chủ hãng tên lửa. Số lần phóng: 18. Số lần gọi là thành công: 18.']);
  }
});

test('Tắt giữa cảnh nhận vẫn ngủ và bán được, bật lại giữ lõi và cảnh', async () => {
  const { ctx, g, kho } = await daGap();
  g.storage.items = { ...du };
  g.storage.specimens = [mau(3)];
  game.che(ctx, ma);
  game.ngu(ctx);
  ban(ctx);
  const v = await moi(false, kho);
  assert.notEqual(v.xem().loai, 'thoai');
  assert.equal(game.xongCanh(v.ctx).ok, false);
  game.ngu(v.ctx);
  ban(v.ctx);
  const w = await moi(true, kho);
  assert.equal(w.g.storage.items[ma], 1);
  assert.equal(w.g.flags.fizzo.baSao, true);
  assert.equal(game.canhDau(w.ctx), 'fizzo-nhan');
  w.lam.boThoai();
  assert.equal(w.g.rp, 15);
});
