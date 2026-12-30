import { readFileSync } from 'node:fs';
import { batVip } from '../src/game/fizzo.mjs';
import { test, assert, busGia } from './khung.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { CANH_FIZZO, canhCua, KHACH_VIP, cauGheVip } from '../src/data/thoai.mjs';
import * as game from '../src/game/index.mjs';
import { hanhDong, moHinhTram } from '../src/tools/tram.mjs';
import { products } from '../src/trade/menu.mjs';
import * as trade from '../src/trade/index.mjs';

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

test('GD-195: tải lại ngay lúc khách nói vẫn nhớ lượt ghé', async () => {
  const { ctx, kho, g } = await daGap();
  game.ngu(ctx);
  g.flags.dobu = { buoc: 'xong' };
  g.phase = 'evening';
  g.storage.items['CGO-101'] = 1;
  ctx.input = {};
  trade.init(ctx);
  assert.ok(game.moPhien(ctx, [{ key: 'CGO-101', qty: 1 }]).ok);
  ctx.trade.time = ctx.trade.duration * 0.6;
  trade.step(ctx, 0.02);
  assert.equal(ctx.trade.gheVip.id, 'fizzo');
  const lai = await moi(true, kho);
  assert.equal(lai.g.flags.fizzo.soGhe, 1);
  assert.equal(lai.g.flags.fizzo.ghePhien, g.flags.soPhien + 1);
});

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
    assert.equal(ds[1].cau, 'Trạm báo có tàu vừa húc vô bến.');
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
    assert.ok(ds[8].cau.startsWith('Nó chạy.'));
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
    assert.deepEqual(w.xem().mo.noiDung, ['Elonko. Nổ mười tám lần, được mười tám bộ dữ liệu.']);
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

const bang = 'QST-DOBU';
const ray = (star, live = true) => ({ ...mau(star, live), speciesId: 'DL-G02' });

async function gapDobu() {
  const v = await daGap();
  game.ngu(v.ctx);
  ban(v.ctx);
  assert.equal(game.canhDau(v.ctx), 'dobu-gap');
  v.lam.boThoai();
  return v;
}

test('Trumbo chờ phiên đủ dock sau tối gặp Elonko và cần Linh, chưa cần giao lõi', async () => {
  const { ctx, g } = await daGap();
  ban(ctx);
  assert.ok(!g.flags.dobu);
  for (const lyDo of ['tam', 'KH06', 'KH07', 'C1.6']) {
    game.ngu(ctx);
    const ds = lyDo === 'C1.6' ? g.milestones : g.rooms;
    const cu = ds[lyDo];
    if (lyDo !== 'tam') delete ds[lyDo];
    ban(ctx, { tam: lyDo === 'tam' });
    assert.ok(!g.flags.dobu);
    if (lyDo !== 'tam') ds[lyDo] = cu;
  }
  game.ngu(ctx);
  g.phase = 'evening';
  assert.ok(!game.gapTruocNgu(ctx));
  ban(ctx);
  assert.equal(game.canhDau(ctx), 'dobu-gap');
  assert.equal(g.flags.fizzo.buoc, 'che');
  assert.equal(game.congThuc(ctx, bang), null);
});

test('Cảnh chính trước, Elonko trước Trumbo, loa Trumbo dùng nguyên lời', async () => {
  const { ctx, g } = await daGap();
  game.ngu(ctx);
  g.storage.specimens = [mau(1)];
  g.storage.items = { ...du };
  assert.ok(game.che(ctx, ma).ok);
  g.flags.canh = ['khen-mau'];
  ban(ctx);
  assert.equal(game.canhDau(ctx), 'khen-mau');
  game.xongCanh(ctx);
  assert.ok(!game.gapTruocNgu(ctx));
  game.ngu(ctx);
  g.phase = 'evening';
  assert.ok(game.gapTruocNgu(ctx));
  assert.equal(game.canhDau(ctx), 'fizzo-nhan');
  game.xongCanh(ctx);
  assert.ok(!game.gapTruocNgu(ctx));
  game.ngu(ctx);
  g.phase = 'evening';
  assert.ok(game.gapTruocNgu(ctx));
  assert.equal(game.canhDau(ctx), 'dobu-loa');
  assert.deepEqual(canhCua(g, 'dobu-loa'), canhCua(g, 'dobu-gap'));
});

test('Xưởng chỉ lấy hai Ray sống 3 sao và bốn vỏ, thiếu thì giữ nguyên kho', async () => {
  const { ctx, g, lam, xem } = await gapDobu();
  const k = g.storage;
  const giu = [ray(3, false), ray(2), ray(1), mau(3)];
  k.specimens = [...giu, ray(3)];
  k.items = { 'RES-101': 2 };
  lam.moPhong('KH05');
  lam.chonCongThuc(bang);
  const ct = xem().mo.chiTiet;
  assert.equal(ct.ten, 'Bảng tên khổng lồ');
  assert.equal(ct.vatLieu[0].co, 1);
  for (const lyDo of ['Thiếu 1 Skitter Ray sống 3 sao, 2 Mảnh vỏ Cradle', 'Thiếu 2 Mảnh vỏ Cradle']) {
    const truoc = JSON.stringify(k);
    assert.equal(game.che(ctx, bang, 1, { cheThieu: true }).lyDo, lyDo);
    assert.equal(JSON.stringify(k), truoc);
    k.specimens.push(ray(3));
  }
  k.items['RES-101'] = 5;
  g.rooms.KH05 = false;
  assert.ok(!game.che(ctx, bang).ok);
  g.rooms.KH05 = true;
  assert.ok(!game.che(ctx, bang, 2).ok);
  assert.ok(lam.che().ok);
  assert.deepEqual(k.specimens, [...giu, ray(3)]);
  assert.deepEqual(k.items, { 'RES-101': 1, [bang]: 1 });
  assert.ok(!game.che(ctx, bang).ok);
  assert.ok(!products(ctx).some((p) => p.key === bang));
  assert.ok(!game.moPhien(ctx, [{ key: bang, qty: 1 }]).ok);
});

test('Giao bảng sau tổng kết hoặc lúc ngủ, lưu cờ treo và thưởng đúng một lần', async () => {
  for (const coBan of [true, false]) {
    const { ctx, g, kho } = await gapDobu();
    g.storage.specimens = [ray(3), ray(3)];
    g.storage.items = { 'RES-101': 4 };
    assert.ok(game.che(ctx, bang).ok);
    assert.ok(!game.gapTruocNgu(ctx));
    game.ngu(ctx);
    g.phase = 'evening';
    if (coBan) ban(ctx);
    else game.gapTruocNgu(ctx);
    assert.equal(game.canhDau(ctx), 'dobu-nhan');
    const v = await moi(true, kho);
    assert.equal(v.g.tally, 0);
    v.lam.boThoai();
    assert.equal(v.g.storage.items[bang], undefined);
    assert.ok(!game.xongCanh(v.ctx).ok);
    const w = await moi(true, kho);
    assert.equal(w.g.tally, 180);
    assert.equal(w.g.rp, 15);
    assert.equal(w.g.flags.dobu.daTreoBang, true);
    w.ui.phong = 'sotay';
    w.ui.soTay = { dong: 'dobu' };
    assert.deepEqual(w.xem().mo.noiDung, [KHACH_VIP.dobu.ghiChu]);
    game.ngu(w.ctx);
    ban(w.ctx);
    assert.ok(!game.canhDau(w.ctx));
  }
});

test('VIP mặc định bật, ?vip=0 hoặc ?fizzo=0 thì tắt, bản lưu fizzo cũ không phát lại', async () => {
  const cu = await moi();
  cu.g.flags.fizzo = { buoc: 'xong', toi: 1, baSao: true };
  cu.g.rp = 15;
  cu.g.day = 2;
  game.ghiLuu(cu.ctx);
  const truoc = globalThis.location;
  try {
    for (const search of ['', '?vip=1', '?vip=0', '?fizzo=0']) {
      globalThis.location = { search };
      const v = await moi(true, game.khoBoNho(cu.kho.doc()));
      delete v.ctx.fizzo;
      ban(v.ctx);
      const bat = !search.endsWith('=0');
      assert.equal(batVip(v.ctx), bat);
      assert.equal(game.canhDau(v.ctx), bat ? 'dobu-gap' : undefined);
      assert.equal(v.g.rp, 15);
      assert.deepEqual(v.g.flags.fizzo, cu.g.flags.fizzo);
      if (!bat) assert.ok(!Object.hasOwn(JSON.parse(v.kho.doc()).flags, 'dobu'));
    }
  } finally {
    globalThis.location = truoc;
  }
});

test('Tên khai một lần, đổi tên xuyên suốt, lời và Sổ tay đủ ngắn, ghé xoay vòng', async () => {
  const maNguon = readFileSync(new URL('../src/data/thoai.mjs', import.meta.url), 'utf8');
  const doi = maNguon.replace("'Elonko'", "'An'").replace("'Trumbo'", "'Bình'");
  const moi = await import('data:text/javascript;base64,' + Buffer.from(doi).toString('base64'));
  const cu = { CANH_FIZZO, KHACH_VIP };
  const thay = JSON.stringify(cu).replaceAll('Elonko', 'An').replaceAll('Trumbo', 'Bình').replaceAll('TRUMBO', 'BÌNH');
  assert.deepEqual(JSON.parse(JSON.stringify({ CANH_FIZZO: moi.CANH_FIZZO, KHACH_VIP: moi.KHACH_VIP })), JSON.parse(thay));
  for (const c of Object.values(CANH_FIZZO).flat()) assert.ok(c.cau.length <= 80, c.cau);
  for (const [id, v] of Object.entries(KHACH_VIP)) {
    assert.ok(v.ghiChu.length <= 60);
    for (const xong of [false, true]) {
      const ds = Array.from({ length: 6 }, (_, i) => cauGheVip(id, xong, i));
      assert.equal(new Set(ds).size, 3);
      assert.deepEqual(ds.slice(0, 3), ds.slice(3));
      for (const cau of ds) assert.ok(cau.length <= 80);
    }
  }
  assert.deepEqual(CANH_FIZZO['dobu-gap'].slice(-2).map((c) => c.cau), [
    'Một trăm tám mươi Tally.',
    'Một trăm tám mươi? Yếu. Ba trăm sáu mươi! Trumbo thắng. Thắng đậm.',
  ]);
});

test('Lời khách VIP trong game đúng bản 2 đã duyệt (GD-198)', () => {
  const md = readFileSync(new URL('../../ban-giao/hang-ban/loi-khach-vip-ban-2.md', import.meta.url), 'utf8');
  const o = md.split(/\r?\n/).filter((d) => d.startsWith('|')).map((d) => d.split('|').slice(1, -1).map((x) => x.trim()));
  const trongGame = new Map(Object.values(CANH_FIZZO).flat().map((c) => [c.ma, c.cau]));
  const loi = o.filter((h) => h[0].startsWith('VO_'));
  assert.equal(loi.length, trongGame.size);
  for (const [ma, , cu, moi] of loi) assert.equal(trongGame.get(ma), moi === 'Giữ' ? cu : moi, ma);
  const ghe = o.filter((h) => /^[123]$/.test(h[0])).map((h) => h[2]); // Elonko chưa có, đã xong, rồi Trumbo
  assert.deepEqual(ghe, Object.values(KHACH_VIP).flatMap((v) => [...v.che, ...v.xong]));
  assert.deepEqual(o.filter((h) => /^(Elonko|Trumbo)\./.test(h[0])).map((h) => h[1]), Object.values(KHACH_VIP).map((v) => v.ghiChu));
});
