// Phần giao diện kiểm được không cần trình duyệt. Chữ tràn, đè nhau, nút: xem-ui.html, window.kiemUi().
import { readFileSync, readdirSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MAN } from '../src/ui/danh-sach.mjs';
import * as kho from '../src/ui/man/kho.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

test('GD-195: Kho chỉ ghi đơn đặt riêng cho nguyên liệu chỉ VIP dùng', async () => {
  const c1 = await napC1();
  const storage = { items: { 'RES-101': 1 }, specimens: [
    { speciesId: 'DL-G02', live: true, star: 3, kg: 1 },
    { speciesId: 'DL-G02', live: true, star: 2, kg: 1 },
    { speciesId: 'DL-G05', live: false, star: 0, kg: 1 },
  ] };
  const ctx = { c1, game: { storage }, vip: false };
  const dung = (chon) => kho.moHinh(ctx, { chon }).chiTiet.dung;
  const thuong = dung('RES-101');
  assert.ok(thuong.length);
  for (const chon of ['mau:DL-G02:3', 'mau:DL-G05:0']) {
    ctx.vip = false;
    assert.deepEqual(dung(chon), []);
    ctx.vip = true;
    assert.deepEqual(dung(chon), ['Đơn đặt riêng']);
  }
  assert.deepEqual(dung('mau:DL-G02:2'), []);
  assert.deepEqual(dung('RES-101'), thuong);
});

test('GD-178: góc kim và câu đổi buổi chỉ theo lần đổi trong ngày', async () => {
  const { dongHo, capNhatTram } = await import('../src/tram/hud.mjs');
  const sang = { ngay: 2, pha: 'morning' };
  const chieu = { ngay: 2, pha: 'afternoon' };
  const toi = { ngay: 2, pha: 'evening' };
  const xem = (mo, cu, giam) => {
    const { mui, tu, goc, bao } = dongHo(mo, cu, giam);
    return [mui, tu, goc, bao];
  };
  assert.deepEqual(xem(sang), [1, -60, -60, null]);
  assert.deepEqual(xem(chieu, sang), [2, -60, 60, 'Buổi chiều']);
  assert.deepEqual(xem(toi, chieu), [3, 60, 180, 'Buổi tối']);
  assert.deepEqual(xem(toi, sang), [3, -60, 180, 'Buổi tối']);
  assert.deepEqual(xem(toi, sang, true), [3, 180, 180, 'Buổi tối']);
  assert.deepEqual(xem(toi, toi), [3, 180, 180, null]);
  assert.deepEqual(xem({ ...toi, pha: 'sleep' }, toi), [3, 180, 180, null]);
  assert.deepEqual(xem({ ...sang, ngay: 3 }, toi), [1, -60, -60, null]);
  for (const where of ['trip', 'port']) assert.equal(capNhatTram({ game: { where } }, sang), false);
  const gom = readFileSync(new URL('../artifact/gom.mjs', import.meta.url), 'utf8');
  for (const duoi of ['webp', 'json']) assert.ok(gom.includes(`ui/dong-ho-buoi.${duoi}`));
});

const GOC = new URL('../src/ui/', import.meta.url);
const tep = (thu = GOC) => readdirSync(thu, { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? tep(new URL(`${d.name}/`, thu)) : [new URL(d.name, thu)]));
const ten = (u) => u.pathname.split('/src/ui/')[1];

test('mã màu chỉ viết trong mau.mjs', () => {
  for (const u of tep()) {
    if (ten(u) === 'mau.mjs') continue;
    const sai = readFileSync(u, 'utf8').match(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g);
    assert.equal(sai, null, `${ten(u)}: ${sai}`);
  }
});

test('màu oxy chỉ dùng ở HUD', () => {
  for (const u of tep()) {
    if (['mau.mjs', 'hud.mjs', 'kieu.mjs'].includes(ten(u))) continue;
    assert.ok(!/mau:\s*'oxy'|--ui-oxy|MAU\.oxy/.test(readFileSync(u, 'utf8')), ten(u));
  }
});

test('mô hình mẫu không lộ mã nội bộ, mỗi màn có ít nhất hai trạng thái', () => {
  const MA = /(RES-|SMP-|TOL-|KH0|UI-|HUD-)/;
  const chu = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => !['khoa', 'id', 'loc'].includes(k)).flatMap(([, x]) => chu(x)) : []);
  for (const m of MAN) {
    assert.ok(Object.keys(m.mau).length >= 2, m.id);
    for (const [tt, mo] of Object.entries(m.mau)) assert.deepEqual(chu(mo).filter((s) => MA.test(s)), [], `${m.id} ${tt}`);
  }
});

test('Kho: gộp mẫu theo loài và sao, sáu nhóm, lọc theo nhóm, kho trống', async () => {
  const c1 = await napC1();
  const mauVat = (speciesId, star, live = true) => ({ speciesId, star, live, kg: 1.2 });
  const ctx = { c1, game: { storage: { items: { 'RES-101': 4, 'RES-103': 2, 'COM-101': 0 }, specimens: [mauVat('DL-G01', 3), mauVat('DL-G01', 3), mauVat('DL-G01', 0, false)] } } };
  const mo = kho.moHinh(ctx, {});
  assert.equal(mo.rong, null);
  assert.deepEqual(mo.nhom.map((g) => g.ten), ['Vật liệu', 'Mẫu sống', 'Mẫu chết'], 'nhóm trống thì ẩn');
  assert.deepEqual(mo.nhom.slice(1).flatMap((g) => g.muc).map((m) => [m.soLuong, m.sao, m.chet]), [['x2', 3, false], ['x1', 0, true]]);
  assert.equal(mo.nhom[1].muc[0].phu, '2,4 kg');
  assert.ok(!mo.nhom.flatMap((g) => g.muc).some((m) => m.khoa === 'COM-101'), 'số 0 thì không hiện');
  assert.ok(!JSON.stringify(mo.nhom.map((g) => g.muc.map((m) => m.ten))).match(/RES-|DL-/));
  assert.deepEqual(kho.moHinh(ctx, { loc: 'vatlieu' }).nhom.map((g) => g.ten), ['Vật liệu']);
  assert.equal(kho.moHinh({ c1, game: { storage: { items: {}, specimens: [] } } }, {}).rong, 'Kho chưa có gì. Ra ngoài nhặt về.');
});

test('HUD: chỉ hiện lúc bay, báo đồ vừa nhặt gộp loại trong 3 giây, tên khu 2 giây', async () => {
  const { moHinhHudUi } = await import('../src/ui/hud.mjs');
  const ctx = {
    tick: 0,
    params: { 'CargoStats.CapacityKg': 30, 'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25,
      'OxyWarningProfile.EmergencyThreshold': 0.1, 'ExtractionProfile.RecallCancelRange': 4 },
    player: { x: 0, z: 0, oxygen: 82, oxygenMax: 330, bottles: 2, bottleLeft: 110.6 },
    trip: { cargoKg: 0 },
    map: { zones: [{ id: 'Near', minX: -10, maxX: 10 }] },
    cargo: { stacks: [] },
  };
  const nho = {};
  const trang = { lucCham: -99, lucNhan: -99 };
  let mo = moHinhHudUi(ctx, trang, 0, nho);
  assert.equal(mo.muc, 25);
  assert.equal(mo.canhBao, 'Oxy thấp');
  assert.equal(mo.hoi, 'Còn hồi được 110 Oxy');
  assert.equal(mo.khu, 'Vành đai ngoài, khu Gần');
  ctx.map.spawn = { x: 3, z: 4.4 };
  const met = () => moHinhHudUi(ctx, trang, 0, nho).met;
  assert.equal(met(), '5 m');
  ctx.c1 = { so: { OxygenHudRule: { c1: { OneMarkMultiplier: 1.1, TwoMarkMultiplier: 1.2 } } } };
  ctx.params['TowProfile.TowOxyMultiplier'] = 1.25;
  ctx.tow = { attachedId: 'p' };
  assert.equal(met(), '5 m ››');
  ctx.tow = null;
  ctx.params['EnvironmentProfile.BaseOxyMultiplier'] = 1.1;
  assert.equal(met(), '5 m ›');
  ctx.map.scene = 'cinder';
  assert.equal(met(), '›');
  ctx.params['EnvironmentProfile.BaseOxyMultiplier'] = 1;
  assert.equal(met(), '');
  delete ctx.c1;
  for (const u of tep()) assert.doesNotMatch(readFileSync(u, 'utf8'), /Hao nhanh/);
  assert.deepEqual(mo.nhat, []);

  ctx.cargo.stacks = [{ itemId: 'x', qty: 2, unitKg: 0.5 }];
  mo = moHinhHudUi(ctx, trang, 1, nho);
  assert.deepEqual(mo.nhat, ['+2 x (1 kg)']);
  ctx.cargo.stacks = [{ itemId: 'x', qty: 3, unitKg: 0.5 }];
  mo = moHinhHudUi(ctx, trang, 2.5, nho);
  assert.deepEqual(mo.nhat, ['+3 x (1,5 kg)'], 'cùng loại thì cộng vào dòng đang hiện');
  assert.equal(mo.khu, null);
  assert.deepEqual(moHinhHudUi(ctx, trang, 6, nho).nhat, []);

  ctx.game = { where: 'station' };
  assert.equal(moHinhHudUi(ctx, trang, 7, nho), null);
});

test('HUD: mở bản đồ lớn thì chỉ còn Oxy, nằm ngoài khung bản đồ', async () => {
  const { moHinhHudUi, mau } = await import('../src/ui/hud.mjs');
  const { KIEU } = await import('../src/ui/kieu.mjs');
  const ctx = {
    tick: 0,
    params: { 'CargoStats.CapacityKg': 30, 'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25,
      'OxyWarningProfile.EmergencyThreshold': 0.1, 'ExtractionProfile.RecallCancelRange': 4 },
    player: { x: 0, z: 0, oxygen: 82, oxygenMax: 330, bottles: 2, bottleLeft: 110.6 },
    trip: { cargoKg: 0 },
    map: { zones: [{ id: 'Near', minX: -10, maxX: 10 }] },
    cargo: { stacks: [] },
  };
  const trang = { lucCham: -99, lucNhan: 0, nhan: 'Đã đánh dấu', banDoMo: true };
  const mo = moHinhHudUi(ctx, trang, 0, {});
  assert.equal(mo.oxy, 82);
  assert.equal(mo.canhBao, 'Oxy thấp');
  // Trường mới thêm vào HUD cũng phải trống khi mở bản đồ, trừ nhóm Oxy.
  const OXY = ['oxy', 'oxyMax', 'muc', 'canhBao', 'nhay', 'haoNhanh', 'banDo'];
  for (const [khoa, v] of Object.entries(mo)) {
    if (!OXY.includes(khoa)) assert.ok(v === null || v === false || (Array.isArray(v) && !v.length), `${khoa} còn hiện khi mở bản đồ`);
  }
  assert.ok(mau['Mở bản đồ, Sắp hết Oxy'].banDo, 'xem-ui và kiemUi có trạng thái này');
  // Khung World Map hết ở x 1522, lề phải của màn ở 1862.
  const [, trai, rong] = KIEU.match(/\.ui-hud-man\.ban-do \.ui-hud-duoi-trai\{left:(\d+)px;[^}]*?width:(\d+)px/);
  assert.ok(Number(trai) > 1522 && Number(trai) + Number(rong) <= 1862);
});

test('HUD: tối đa ba thông báo một lúc, việc gấp đứng trước', async () => {
  const { mau } = await import('../src/ui/hud.mjs');
  const mo = mau['Đầy đủ'];
  assert.deepEqual([mo.canhBao, mo.thieuDash, mo.baoLoi], ['Oxy thấp', true, 'chưa đủ yếu']);
  assert.deepEqual([mo.haoNhanh, mo.dong, mo.nhat, mo.nhan, mo.khu, mo.moMucTieu], [true, [], [], null, null, false]);
  assert.equal(mo.met, '120 m ›');
  assert.ok(mo.binh, 'bình Oxy là phần cố định, không tính vào ba thông báo');
});

test('Cargo: gộp theo món, mỗi mẫu một ô, chọn số trong tồn, thả phát đúng lệnh', async () => {
  const cargo = await import('../src/ui/man/cargo.mjs');
  const phat = [];
  const ctx = {
    c1: { ItemDefinition: [{ ItemDefinitionID: 'x', DisplayName: 'Mảnh thử', NameVi: 'Mảnh thử' }] },
    cargo: { kg: 2.2, capKg: 30, stacks: [{ itemId: 'x', qty: 2, unitKg: 0.5 }], specimens: [{ uid: 'u1', speciesId: 'z', live: false, star: 0, kg: 1.2 }] },
    gear: { slots: ['a', null], active: 0, ammo: {} },
    trip: { state: 'flying' },
    events: { emit: (ten, d) => phat.push([ten, d]) },
  };
  const ui = { chon: 'x', n: 9 };
  let mo = cargo.moHinh(ctx, ui);
  assert.equal(mo.mon.length, 2);
  assert.equal(mo.chon.n, 2, 'không chọn quá tồn');
  assert.deepEqual(mo.chon.tha, { itemId: 'x', qty: 2 });
  assert.equal(mo.day, false);

  const lam = cargo.thaoTac(ctx, ui, { ve: () => {}, dong: () => {} });
  lam.chon('u1');
  mo = cargo.moHinh(ctx, ui);
  assert.match(mo.chon.phu, /^Mẫu chết\. Thả xong còn 29 kg trống$/);
  assert.deepEqual(mo.mon.map((m) => m.khoa), ['u1', 'x'], 'mẫu chết nên thả trước nên đứng đầu');
  lam.tha(mo.chon.tha);
  assert.deepEqual(phat, [['cargo:drop', { uid: 'u1' }]]);

  // Túi điện thoại: "Trống {x} kg" là chỗ sau khi thả đúng số đang chọn.
  ui.chon = 'x';
  ui.n = 1;
  assert.equal(cargo.moHinh(ctx, ui).chon.trong, '28,3');
  ui.n = 2;
  assert.equal(cargo.moHinh(ctx, ui).chon.trong, '28,8');
  lam.chon('u1');

  ctx.trip.state = 'failed';
  ctx.player = { oxygen: 0 };
  assert.equal(cargo.moHinh(ctx, ui).lyDo, 'Đang ngạt');
});

test('Cargo: chỉ còn bình Oxy thì bình là ô được chọn, không "Túi trống", không nút Thả', async () => {
  const cargo = await import('../src/ui/man/cargo.mjs');
  const { datNhap } = await import('../src/data/nhan-phim.mjs');
  const ctx = {
    c1: { ItemDefinition: [{ ItemDefinitionID: 'CON-101', NameKey: 'Bình Oxy dự phòng', UnitWeightKg: '1' }] },
    cargo: { kg: 2, capKg: 30, stacks: [], specimens: [] }, trip: { state: 'flying' }, player: { bottles: 2, oxygen: 100 },
  };
  const mo = cargo.moHinh(ctx, {});
  assert.deepEqual(mo.mon.map((m) => [m.khoa, m.soLuong, m.binh, m.chon]), [['binh', 'x2', true, true]]);
  assert.equal(mo.chon.tha, null);
  const chu = [];
  for (const [nhap, mong] of [['cham', 'Dùng nút bình'], ['tay', 'Dùng D-pad ↓'], ['phim', 'Dùng phím G']]) {
    datNhap(nhap);
    assert.equal(cargo.moHinh(ctx, {}).chon.phu, mong);
  }
  // Vẽ cả hai bản (máy tính, điện thoại) rồi soát chữ và khóa nút.
  const tao = () => {
    const e = { nodeType: 1, con: [], style: {}, dataset: {}, classList: { add() {}, toggle() {} },
      append: (...c) => e.con.push(...c), setAttribute() {}, addEventListener() {} };
    return e;
  };
  const cu = globalThis.document;
  try {
    for (const cham of [false, true]) {
      const doc = { createElement: tao, head: tao(), getElementById: () => null, querySelector: (s) => (cham && s === '.ui-goc.dt-may' ? {} : null) };
      globalThis.document = doc;
      const chu = [];
      const khoa = [];
      const duyet = (e) => {
        if (typeof e === 'string') return chu.push(e);
        if (e.textContent) chu.push(e.textContent);
        if (e.dataset?.khoa) khoa.push(e.dataset.khoa);
        return e.con?.forEach(duyet);
      };
      duyet(cargo.dung(cargo.moHinh(ctx, {})));
      assert.ok(chu.some((s) => s.startsWith('Dùng ')), `${cham}`);
      assert.ok(!chu.includes('Túi trống'), `${cham}`);
      assert.ok(khoa.includes('binh') && !khoa.includes('tha'), `${cham}: ${khoa}`);
    }
  } finally { globalThis.document = cu; datNhap(null); }
});

test('Kho: cột chi tiết biết mẫu đang chọn đã chết hay còn mấy sao', async () => {
  const kho = await import('../src/ui/man/kho.mjs');
  const ctx = { c1: { ItemDefinition: [] }, game: { blueprints: [], storage: { items: {}, specimens: [
    { speciesId: 'DL-G05', live: false, star: 0, kg: 2.6 }, { speciesId: 'DL-G01', live: true, star: 3, kg: 1.2 },
  ] } } };
  const xem = (chon) => { const c = kho.moHinh(ctx, { chon }).chiTiet; return [c.chet, c.sao]; };
  assert.deepEqual(xem('mau:DL-G05:0'), [true, 0]);
  assert.deepEqual(xem('mau:DL-G01:3'), [false, 3]);
});

test('mọi biến --ui-* dùng trong CSS đều có khai báo (thiếu thì trình duyệt bỏ cả dòng, chữ dính mép)', async () => {
  const { KIEU } = await import('../src/ui/kieu.mjs');
  const { bienCss } = await import('../src/ui/mau.mjs');
  const co = new Set([...(bienCss() + KIEU).matchAll(/(--ui-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const moCoi = [...KIEU.matchAll(/var\((--ui-[a-z0-9-]+)\)/g)].map((m) => m[1]).filter((v) => !co.has(v));
  assert.deepEqual([...new Set(moCoi)], []);
});

test('chế độ thử: mặc định tắt, ?dev=1 thì bật, đổi bằng phím thì nhớ trên máy', async () => {
  const { napDev, laDev, doiDev } = await import('../src/data/dev.mjs');
  const kho = new Map();
  const luu = { getItem: (k) => kho.get(k) ?? null, setItem: (k, v) => kho.set(k, v) };
  assert.equal(napDev('', luu), false);
  assert.equal(napDev('?dev=1', luu), true);
  assert.equal(napDev('', luu), false, 'địa chỉ chỉ có tác dụng lần đó');
  assert.equal(doiDev(), true);
  assert.equal(napDev('', luu), true);
  assert.equal(napDev('?dev=0', luu), false);
  assert.equal(laDev(), false);
});

test('Cài đặt: tám mục lưu được, giá trị lạ về mặc định, khóa thừa của bản cũ bị bỏ qua', async () => {
  const cd = await import('../src/data/cai-dat.mjs');
  const { cssCoGiaoDien } = await import('../src/ui/man/cai-dat.mjs');
  const o = new Map();
  const storage = { getItem: (k) => o.get(k) ?? null, setItem: (k, v) => o.set(k, v) };
  const doc = () => [cd.doSang(), cd.chatLuong(), cd.coGiaoDien(), cd.giuHayBam(), cd.goiY(), cd.giamNhapNhay()];
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [60, 'vua', 1, 'giu', true, false]);
  cd.datCaiDat({ doSang: 90, chatLuong: 'dep', coGiaoDien: 0.9, giuBam: 'bam', goiY: false, nhapNhay: true });
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [90, 'dep', 0.9, 'bam', false, true]);
  assert.equal(cd.heSoSang(), 1.5);
  // Bản lưu của bản 2 còn khung nhìn, bụi, đèn, tên vật, số khung hình.
  o.set(cd.KHOA_CAI_DAT, '{"doSang":80,"khungNhin":6.5,"bui":"it","den":false,"tenVat":false,"hienFps":true,"coGiaoDien":1.25}');
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [80, 'vua', 1.25, 'giu', true, false]);
  cd.datCaiDat({ goiY: true });
  assert.deepEqual(Object.keys(JSON.parse(o.get(cd.KHOA_CAI_DAT))).sort(), Object.keys(cd.MAC_DINH).sort(), 'lưu lại thì khóa thừa mất');
  o.set(cd.KHOA_CAI_DAT, '{"doSang":10,"chatLuong":"toString","giuBam":"x","nhapNhay":1}');
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [60, 'vua', 1, 'giu', true, false]);
  // Mức âm: lưu được, số ngoài 0 tới 100 thì về mặc định (GD-127).
  cd.datCaiDat({ amTong: 0, amHieuUng: 30 });
  cd.napCaiDat(storage);
  assert.deepEqual(cd.mucAm(), { tong: 0, nhac: 70, hieuUng: 30, canhBao: 90, giong: 100 });
  o.set(cd.KHOA_CAI_DAT, '{"amTong":300,"amHieuUng":-1,"amCanhBao":"to","amGiong":null}');
  cd.napCaiDat(storage);
  assert.deepEqual(cd.mucAm(), { tong: 80, nhac: 70, hieuUng: 80, canhBao: 90, giong: 100 });
  const muc = Object.keys(cd.CHAT_LUONG).map((chatLuong) => { cd.datCaiDat({ chatLuong }); return [cd.mucBui(), cd.mucDen()]; });
  assert.deepEqual(muc, [[0.4, 0], [1, 1], [1.6, 1]]);
  cd.napCaiDat(null);
  const css = cssCoGiaoDien(0.9);
  assert.match(css, /--ui-co-phu:20px/);
  assert.match(css, /--ui-co-ten:38px/);
});

test('GD-172: bản lưu cài đặt cũ còn mục phím phanh thì bỏ qua, mục khác giữ nguyên', async () => {
  const cd = await import('../src/data/cai-dat.mjs');
  cd.napCaiDat({ getItem: () => '{"phim":{"brake":"Space"},"brake":"LT","amTong":30,"nhanVat":"mei"}', setItem: () => {} });
  assert.deepEqual([cd.mucAm().tong, cd.nhanVat()], [30, 'mei']);
  cd.napCaiDat(null);
});

test('Bảng phím ở Cài đặt khớp phím mà game đang đọc', async () => {
  const { phimTach } = await import('../src/ui/man/chung.mjs');
  const { createInput } = await import('../src/core/input.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const ds = Object.fromEntries(phimTach());
  assert.equal(Object.keys(ds).length, 11);
  assert.equal(ds.Space, undefined, 'GD-172: không còn phím phanh');
  assert.equal(ds.Tab, 'Túi đồ');
  assert.equal(ds.M, 'Bản đồ');
  const cua = new EventTarget();
  const vao = createInput(cua);
  const doc = (loai, them) => { cua.dispatchEvent(Object.assign(new Event(loai), them)); return vao.read(createCamera()); };
  assert.ok(ds['1 đến 4']);
  for (const n of [1, 2, 3, 4]) { assert.equal(doc('keydown', { code: `Digit${n}` }).slot, n); doc('keyup', { code: `Digit${n}` }); }
  const MA = { R: ['KeyR', 'decline'], Shift: ['ShiftLeft', 'dash'], E: ['KeyE', 'interactHeld'], F: ['KeyF', 'recallHeld'], G: ['KeyG', 'useOxygenHeld'] };
  for (const [phim, [code, viec]] of Object.entries(MA)) {
    assert.ok(ds[phim], phim);
    assert.equal(doc('keydown', { code })[viec], true, phim);
    doc('keyup', { code });
  }
  assert.equal(doc('keydown', { code: 'ShiftRight' }).runHeld, true); // cùng phím Shift, giữ trong trạm là chạy
  doc('keyup', { code: 'ShiftRight' });
  assert.ok(ds['W A S D'] && ds['Chuột trái'] && ds.Esc);
  for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) { const r = doc('keydown', { code }); assert.ok(r.moveX || r.moveZ, code); doc('keyup', { code }); }
  assert.equal(doc('mousedown', { button: 0 }).fire, true);
});

test('Tay cầm: nút thành phím, giữ hướng thì lặp, không có màn thì chỉ Start ăn', async () => {
  const { docTayCam } = await import('../src/ui/tay-cam.mjs');
  const pad = (nut = [], axes = [0, 0]) => ({ axes, buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: nut.includes(i) })) });
  const nho = {};
  assert.deepEqual(docTayCam(pad([5]), nho, 0, true), ['KeyE']);
  assert.deepEqual(docTayCam(pad([5]), nho, 1, true), [], 'giữ nút thì không lặp');
  assert.deepEqual(docTayCam(pad([4, 2, 1]), nho, 1.1, true).sort(), ['Escape', 'KeyQ', 'KeyR']);
  docTayCam(pad(), nho, 1.2, true);
  assert.deepEqual(docTayCam(pad([], [0, 0.9]), nho, 2, true), ['ArrowDown']);
  assert.deepEqual(docTayCam(pad([], [0, 0.9]), nho, 2.2, true), []);
  assert.deepEqual(docTayCam(pad([], [0, 0.9]), nho, 2.5, true), ['ArrowDown']);
  docTayCam(pad(), nho, 2.6, true);
  assert.deepEqual(docTayCam(pad([7]), nho, 2.7, true), ['Equal'], 'cò phải phóng bản đồ');
  assert.deepEqual(docTayCam(pad([7]), nho, 3.2, true), ['Equal'], 'giữ cò thì phóng tiếp');
  docTayCam(pad(), nho, 3.3, true);
  assert.deepEqual(docTayCam(pad([0, 5, 14], [1, 1]), nho, 4, false), []);
  assert.deepEqual(docTayCam(pad([9]), nho, 5, false), ['Escape']);
});

test('GD-115: chữ trên thẻ Chơi tiếp', async () => {
  const { tomTat } = await import('../src/ui/man/mo-dau.mjs');
  assert.deepEqual(tomTat('Lần lưu: Ngày 3, Tối', 'Chuyến đang dở. ... đã dùng pha Tối'), { luu: 'Ember, ngày 3, buổi Tối', canh: 'Chuyến dở sẽ mất đồ và mất pha Tối' });
});

test('GD-115: mũi tên ở Home bước qua hàng trống', async () => {
  const { benHome } = await import('../src/ui/man/mo-dau.mjs');
  const ben = benHome([['tiep'], [], ['cach', 'caidat']]);
  assert.deepEqual([ben.tiep.ArrowDown, ben.caidat.ArrowUp, ben.caidat.ArrowLeft, ben.cach.ArrowLeft], ['cach', 'tiep', 'cach', undefined]);
});

test('Giữ hay bấm: bấm một lần là giữ thay, bấm nữa hoặc xong việc thì nhả, súng bắn liên tục không đổi', async () => {
  const { createBamGiu } = await import('../src/core/input.mjs');
  const b = createBamGiu();
  const buoc = (giu, dangLam, them = {}) => b({ interactHeld: giu, recallHeld: false, useOxygenHeld: false, fireHeld: false, ...them }, { dangLam, suaNay: (k) => k !== 'fireHeld' });
  assert.equal(buoc(true, false).interactHeld, true);
  for (let i = 0; i < 40; i++) assert.equal(buoc(false, true).interactHeld, true, 'đang làm thì giữ thay');
  assert.equal(buoc(false, false).interactHeld, false, 'xong việc thì nhả');
  buoc(true, false); buoc(false, true);
  assert.equal(buoc(true, true).interactHeld, false, 'bấm lần nữa thì dừng');
  buoc(false, false); buoc(true, false);
  let n = 0;
  while (buoc(false, false).interactHeld) n++;
  assert.ok(n > 5 && n < 20, `không có gì để làm thì tự nhả sau ${n} bước`);
  assert.equal(buoc(false, false, { fireHeld: true }).fireHeld, true);
  assert.equal(buoc(false, false).fireHeld, false);
});

test('GD-185: điện thoại chạm nhanh hai lần không nhảy mất câu, máy tính giữ như cũ', async () => {
  const thoai = await import('../src/ui/man/thoai.mjs');
  const tinhDay = await import('../src/ui/man/tinh-day.mjs');
  const tao = () => {
    const nghe = {};
    const e = { nodeType: 1, con: [], style: {}, dataset: {}, className: '', textContent: '', classList: { add() {}, toggle() {} },
      append: (...c) => e.con.push(...c), remove() {}, setAttribute() {}, addEventListener: (loai, lam) => { nghe[loai] = lam; },
      cham: () => nghe.click({ target: { closest: () => null } }) };
    return e;
  };
  const tim = (e, dung) => (dung(e) ? e : e.con?.map((c) => tim(c, dung)).find(Boolean));
  const [cu, dongHo] = [globalThis.document, performance.now];
  let luc = 1000;
  performance.now = () => luc;
  try {
    for (const dt of [false, true]) {
      globalThis.document = { createElement: tao, head: tao(), getElementById: () => null, querySelector: (s) => (dt && s === '.ui-goc.dt-may' ? {} : null) };
      let sang = 0;
      const e = thoai.dung({ ten: 'Ingrid', cau: 'Một câu.' }, { tiepCanh: () => sang++ });
      luc += 100; e.cham();
      assert.equal(sang, dt ? 0 : 1);
      luc += 300; e.cham();
      assert.equal(sang, dt ? 1 : 2);
      assert.equal(!!tim(e, (x) => x.className === 'dau-tiep'), dt);
      // Cảnh tỉnh dậy: điện thoại sang câu rồi mới đóng, máy tính bấm một lần là bỏ.
      let bo = 0;
      const radio = [{ ten: 'Trạm Ember', cau: 'Câu một.' }, { ten: 'Trạm Ember', cau: 'Câu hai.' }];
      const c = tinhDay.dung({ buong: [true], radio }, { boCanh: () => bo++ });
      const chu = () => tim(c, (x) => x.textContent?.startsWith('Trạm Ember')).textContent;
      luc += 500; c.cham();
      assert.deepEqual([bo, chu()], dt ? [0, 'Trạm Ember: Câu hai.'] : [1, 'Trạm Ember: Câu một.']);
      c.cham(); // chạm đúp: câu hai chưa đọc thì không mất
      assert.equal(bo, dt ? 0 : 2);
      luc += 500; c.cham();
      assert.equal(bo, dt ? 1 : 3);
    }
  } finally { globalThis.document = cu; performance.now = dongHo; }
});

test('GD-194, GD-200: menu bản 6 có năm mục, chưa có ván thì bốn, Bay thử đứng ngoài', async () => {
  const man = await import('../src/ui/man/mo-dau.mjs');
  const src = (await import('node:fs')).readFileSync(new URL('../src/ui/man/mo-dau.mjs', import.meta.url), 'utf8');
  for (const chu of ['Chơi tiếp', 'Thế giới mới', 'Cách chơi', 'Cài đặt', 'Thoát', 'Bắt đầu']) assert.match(src, new RegExp(`dongMenu\\('\\w+', '${chu}'`), chu);
  assert.doesNotMatch(src, /Tham gia|nenTranh/);
  assert.match(src, /nutGoc\('nut-bay', 'Bay thử'/);
  assert.match((await import('node:fs')).readFileSync(new URL('../src/ui/man/cai-dat.mjs', import.meta.url), 'utf8'), /import \{[^}]*nenMenu/);
  assert.equal(typeof man.dung, 'function');
});
