// Phần giao diện kiểm được không cần trình duyệt. Chữ tràn, đè nhau, nút: xem-ui.html, window.kiemUi().
import { readFileSync, readdirSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MAN } from '../src/ui/danh-sach.mjs';
import * as kho from '../src/ui/man/kho.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';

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
  assert.deepEqual([mo.haoNhanh, mo.dong, mo.nhat, mo.nhan, mo.khu, mo.moMucTieu], [false, [], [], null, null, false]);
  assert.ok(mo.binh, 'bình Oxy là phần cố định, không tính vào ba thông báo');
});

test('Trạm trên tranh: mũi tên chỉ tới khoang có thật, từ khoang nào cũng đi được tới mọi khoang', async () => {
  const { benCua } = await import('../src/ui/man/tram.mjs');
  const ds = ['ngu', 'KH05', 'cuakhi', 'kho', 'KH07', 'KH06', 'KH04', 'ENG1'];
  for (const dau of ds) {
    const toi = new Set([dau]);
    for (const k of toi) for (const n of Object.values(benCua(k))) if (n) toi.add(n);
    assert.deepEqual([...toi].sort(), [...ds].sort());
  }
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

  ctx.trip.state = 'failed';
  ctx.player = { oxygen: 0 };
  assert.equal(cargo.moHinh(ctx, ui).lyDo, 'Đang ngạt');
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

test('GD-115: độ sáng và khung hình lưu được, giá trị lạ về mặc định, cỡ 90% không kéo chữ dưới 20 px', async () => {
  const cd = await import('../src/data/cai-dat.mjs');
  const { cssCoGiaoDien, heSoSang } = await import('../src/ui/man/cai-dat.mjs');
  const o = new Map();
  const storage = { getItem: (k) => o.get(k) ?? null, setItem: (k, v) => o.set(k, v) };
  cd.napCaiDat(storage);
  assert.deepEqual([cd.doSang(), cd.hienFps()], [60, false]);
  cd.datCaiDat({ doSang: 90, hienFps: true, coGiaoDien: 0.9 });
  cd.napCaiDat(storage);
  assert.deepEqual([cd.doSang(), cd.hienFps(), cd.coGiaoDien()], [90, true, 0.9]);
  o.set(cd.KHOA_CAI_DAT, '{"doSang":10,"hienFps":"co","coGiaoDien":1.25}'); // bản cũ hay giá trị lạ
  cd.napCaiDat(storage);
  assert.deepEqual([cd.doSang(), cd.hienFps(), cd.coGiaoDien()], [60, false, 1.25]);
  cd.napCaiDat(null);
  const css = cssCoGiaoDien(0.9);
  assert.match(css, /--ui-co-phu:20px/);
  assert.match(css, /--ui-co-ten:38px/);
  assert.deepEqual([heSoSang(60), heSoSang(90)], [1, 1.5]);
});

test('GD-115: chữ trên thẻ Chơi tiếp', async () => {
  const { tomTat } = await import('../src/ui/man/mo-dau.mjs');
  assert.deepEqual(tomTat('Lần lưu: Ngày 3, Tối', 'Chuyến đang dở. ... đã dùng pha Tối'), { luu: 'Ngày 3, buổi Tối. Chương 1', canh: 'Chuyến dở sẽ mất đồ và mất pha Tối' });
});

test('GD-115 bản 2: mục chạm cảnh lưu được, giá trị lạ về mặc định, Mức nhanh và mũi tên Home', async () => {
  const cd = await import('../src/data/cai-dat.mjs');
  const { mucNhanh } = await import('../src/ui/man/cai-dat.mjs');
  const { benHome } = await import('../src/ui/man/mo-dau.mjs');
  const o = new Map();
  const storage = { getItem: (k) => o.get(k) ?? null, setItem: (k, v) => o.set(k, v) };
  const doc = () => [cd.khungNhin(), cd.mucBui(), cd.mucDen(), cd.giamNhapNhay(), cd.giuHayBam()];
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [5.7, 1, 1, false, 'giu']);
  cd.datCaiDat({ khungNhin: 6.5, bui: 'it', den: false, nhapNhay: true, giuBam: 'bam' });
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [6.5, 0.4, 0, true, 'bam']);
  o.set(cd.KHOA_CAI_DAT, '{"khungNhin":9,"bui":"toString","den":"co","nhapNhay":1,"giuBam":"x"}');
  cd.napCaiDat(storage);
  assert.deepEqual(doc(), [5.7, 1, 1, false, 'giu']);
  cd.napCaiDat(null);
  assert.deepEqual([mucNhanh('vua', true), mucNhanh('it', false), mucNhanh('it', true)], ['vua', 'nhe', null]);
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
