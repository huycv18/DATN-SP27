// Icon tra theo tên trên màn, và chuyển động bằng code của Driftlife.
import { test, assert, docJson } from './khung.mjs';
import { existsSync } from 'node:fs';
import { napHinhVat, maTheoTen, hinhMa, hinhVat, hinhHaiBac, napHinhMan, hinhMan, srcMan } from '../src/ui/hinh-vat.mjs';
import { nhipLoai, NONG, dauDungCu } from '../src/render/dung-cu.mjs';

test('icon: tên trên màn có số lượng, sao, ghi chú vẫn ra đúng món', () => {
  const ten = { 'RES-101': 'Mảnh vỏ Cradle', 'TOL-604': 'Mining Drill', 'CGO-161': 'Lõi lọc khí' };
  const icons = Object.fromEntries([...Object.keys(ten), 'LIV-111', 'SMP-111'].map((ma) => [ma, `${ma}.webp`]));
  napHinhVat(icons, (ma) => ten[ma] ?? null, { 'DL-G01': 'Driftmoth' });
  const dung = {
    'Mảnh vỏ Cradle': 'RES-101', '+3 Mảnh vỏ Cradle (1,5 kg)': 'RES-101', '1 Mảnh vỏ Cradle': 'RES-101', 'Mảnh vỏ Cradle x8': 'RES-101', '◆ Mảnh vỏ Cradle': 'RES-101',
    'Mining Drill (cố định)': 'TOL-604', 'Lõi lọc khí (2 sao)': 'CGO-161', 'Lõi lọc khí 2★': 'CGO-161',
    'Driftmoth ★★☆': 'LIV-111', 'Driftmoth sống 3 sao': 'LIV-111', 'Driftmoth ✕ Chết': 'SMP-111', 'Driftmoth (chết)': 'SMP-111',
  };
  for (const [chu, ma] of Object.entries(dung)) assert.equal(maTheoTen(chu), ma, chu);
  for (const chu of ['Tally cần', 'Ô 1', '', null, 12, 'x3']) assert.equal(maTheoTen(chu), null, String(chu));
  assert.equal(maTheoTen('Driftmoth', true), 'SMP-111');
  napHinhVat();
});

test('icon dụng cụ theo bậc đang có, chưa vẽ bậc 2 thì giữ hình cũ, sáu dụng cụ đều có hình bậc 2 (GD-114)', () => {
  const cu = globalThis.document;
  globalThis.document = { createElement: () => ({}) };
  try {
    const co = { 'TOL-601': 1, 'TOL-604': 2 };
    const ten = { 'TOL-601': 'Plasma Tether', 'TOL-601_b2': 'Plasma Tether', 'TOL-604': 'Mining Drill' };
    napHinhVat({ 'TOL-601': 'a.webp', 'TOL-601_b2': 'a2.webp', 'TOL-604': 'd.webp' }, (ma) => ten[ma] ?? null, {}, (ma) => co[ma] ?? 1);
    assert.equal(hinhVat('Plasma Tether').src, 'anh/a.webp');
    co['TOL-601'] = 2;
    assert.equal(hinhVat('Plasma Tether').src, 'anh/a2.webp', 'nâng xong thì đổi');
    assert.equal(hinhVat('Mining Drill').src, 'anh/d.webp', 'chưa vẽ bậc 2');
    assert.deepEqual(hinhHaiBac('TOL-601').map((e) => e.src), ['anh/a.webp', 'anh/a2.webp']);
    assert.equal(hinhHaiBac('TOL-604'), null);
    assert.equal(hinhMa('khong-co'), null);
  } finally { globalThis.document = cu; napHinhVat(); }
  const { icons } = docJson('anh/bang-anh.json');
  for (let i = 1; i <= 6; i++) assert.ok(icons[`TOL-60${i}_b2`], `TOL-60${i}_b2`);
});

test('icon: mọi mã trong bảng ảnh có file, đủ đồ chương 1', () => {
  const { icons } = docJson('anh/bang-anh.json');
  for (const [ma, f] of Object.entries(icons)) assert.ok(existsSync(new URL(`../anh/${f}`, import.meta.url)), ma);
  for (const ma of ['RES-101', 'COM-101', 'CGO-101', 'CON-101', 'TOL-601', 'TOL-604', 'LIV-111', 'SMP-114']) assert.ok(icons[ma], ma);
});

test('Driftlife: bốn loài nhúc nhích khác nhau, tê liệt hay Giảm chuyển động thì đứng yên', () => {
  const con = (speciesId, them = {}) => ({ id: 'a:0', speciesId, state: 'drift', attack: null, ...them });
  const day = (id) => Array.from({ length: 40 }, (_, i) => nhipLoai(con(id), i / 20));
  const bien = (ds, k) => Math.max(...ds.map((n) => n[k])) - Math.min(...ds.map((n) => n[k]));
  assert.ok(bien(day('DL-G01'), 'sx') > 0.1);
  assert.ok(bien(day('DL-G02'), 'sy') > 0.1);
  assert.ok(bien(day('DL-G04'), 'xoay') > 0.1);
  assert.ok(day('DL-G05').every((n) => n.uon === 0), 'Arc Eel uốn bằng dải của tấm khớp, không uốn cả tấm');
  assert.deepEqual(nhipLoai(con('DL-G05', { state: 'stasis' }), 3), nhipLoai(con('DL-G01'), 7, true));
});

test('tên sinh vật: chỉ con đang ngắm, đang bắt, và con đầu của loài mới gặp trong chuyến', async () => {
  const { createTenLoai } = await import('../src/render/song.mjs');
  const con = (id, speciesId, x, z = 0) => ({ id, speciesId, x, z, radius: 0.4 });
  const ds = [con('m1', 'DL-G01', 3), con('m2', 'DL-G01', 5), con('k1', 'DL-G04', 0, 5), con('xa', 'DL-G05', 50)];
  const ten = createTenLoai();
  const luc = (time, them = {}) => [...ten.cua(ds, { pl: { x: 0, z: 0, faceX: -1, faceZ: 0 }, input: { aimActive: false }, giu: null, time, trongMan: (c) => c.x < 10, ...them })].sort();
  assert.deepEqual(luc(1), ['k1', 'm1'], 'loài mới gặp hiện một con, con ngoài màn chưa tính');
  assert.deepEqual(luc(6), []);
  assert.deepEqual(luc(6, { input: { aimActive: true, aimX: 9, aimZ: 0 } }), ['m1'], 'ngắm thì hiện con gần nhất trên đường ngắm');
  assert.deepEqual(luc(6, { giu: 'm2' }), ['m2']);
  ten.quen();
  assert.deepEqual(luc(7), ['k1', 'm1'], 'chuyến mới thì tính lại');
});

test('số lệch riêng: mã chỉ khác chữ cuối vẫn khác hẳn, lần nào cũng như nhau', async () => {
  const { lech } = await import('../src/render/dap-denh.mjs');
  const day = Array.from({ length: 40 }, (_, i) => lech(`TN-1:${i}`));
  assert.ok(Math.max(...day) - Math.min(...day) > 0.7 && day.every((v) => v >= 0 && v < 1));
  assert.ok(day.slice(1).filter((v, i) => Math.abs(v - day[i]) < 0.02).length < 5);
});

test('lớp môi trường: vật gần nhau lệch nhịp, không quá trần, theo khu, Giảm chuyển động còn ba phần mười, tê liệt thì trôi mạnh và chậm', async () => {
  const { createDapDenh } = await import('../src/render/dap-denh.mjs');
  const { napC1 } = await import('../src/data/chuong-1.mjs');
  const c1 = await napC1();
  const vong = (x) => [[x, 0], [x + 100, 0], [x + 100, 100], [x, 100]];
  const map = { areas: [{ id: 'Near', rings: [vong(0)] }, { id: 'Far', rings: [vong(100)] }] };
  let calm = false;
  const lop = createDapDenh({ c1, map }, { calm: () => calm });
  // Dò cả 20 giây, trả biên độ lên xuống và số lần đổi chiều qua 0.
  const do_ = (ho, id, x, z, them) => {
    let max = 0; let qua = 0; let cu = 0;
    for (let i = 0; i < 1000; i++) { const { dy } = lop.cua(ho, id, x, z, i * 0.02, them); max = Math.max(max, Math.abs(dy)); if (dy * cu < 0) qua++; cu = dy; }
    return { max, qua };
  };
  const gan = do_('container', 'a', 10, 10);
  assert.ok(Math.abs(gan.max - 0.05) < 0.002);
  assert.ok(Math.abs(do_('container', 'b', 150, 10).max - 0.065) < 0.002, 'khu Xa mạnh hơn 1,3 lần');
  assert.notEqual(lop.cua('rock', 'c', 10, 10, 3).dy, lop.cua('rock', 'd', 13, 10, 3).dy, 'hai cục quặng cạnh nhau lệch nhịp');
  for (const r of c1.FloatProfile) assert.ok(do_(r.FloatProfileID, `t:${r.FloatProfileID}`, 150, 50, { te: true }).max <= 0.2, r.FloatProfileID);
  const [thuong, te] = [do_('DL-G05', 'e', 10, 10), do_('DL-G05', 'f', 10, 10, { te: true })];
  assert.ok(te.max > thuong.max * 1.4 && te.qua < thuong.qua * 0.7);
  calm = true;
  assert.ok(Math.abs(do_('container', 'g', 10, 10).max - 0.015) < 0.001);
  assert.deepEqual(lop.cua('khong-co', 'x', 0, 0, 1), { dy: 0, xoay: 0, t: 1 }, 'không có hồ sơ thì đứng yên hẳn');
});

test('phòng Cinder: hiện đúng vách của phòng đang đứng, phòng sau cửa đóng thì ẩn', async () => {
  const { lopHien, phongAn } = await import('../src/render/phong.mjs');
  const { readImage } = await import('../src/render/anh.mjs');
  const bang = docJson('anh/bang-anh.json');
  const lop = Object.entries(bang.images).filter(([, v]) => v.type === 'room').map(([name, v]) => { const r = readImage(v); assert.ok(r, name); return { name, ...r }; });
  const ten = (o, dong) => lopHien(lop, o, dong).map((l) => l.name.split('|').pop()); // phòng đã xuất từ file cảnh có thêm mã ở đầu tên
  const sanCua = (o, dong) => new Set(lopHien(lop, o, dong).filter((l) => !l.room.foot).map((l) => l.room.id)); // phòng nào hiện sàn, không dựa vào tên lớp của Art
  const c2 = ten('C2', ['D1', 'D2', 'D3']);
  const san2 = sanCua('C2', ['D1', 'D2', 'D3']);
  assert.ok(c2.includes('PH-C2_D1_dong') && san2.has('C3') && !['C5', 'C6', 'C7'].some((p) => san2.has(p)));
  assert.ok(!c2.includes('PH-C1_ngang-cua') && c2.includes('PH-C2_ngang-D1'), 'vách chung chỉ hiện bản của phòng đang đứng');
  const c6 = ten('C6', ['D3']);
  const san6 = sanCua('C6', ['D3']);
  assert.ok(san6.has('C5') && !c6.includes('PH-C2_D2_dong') && !san6.has('C7'));
  assert.deepEqual([...phongAn(['D2'])], ['C6', 'C7']);
  assert.deepEqual(bang.use['BS-1'].map((t) => bang.images[t].state), ['p1', 'p2'], 'ảnh dự phòng của Scrapmaw');
});

test('đầu nòng: số khớp bảng của Art, tia ra ở trước mặt và quay hai bên thì đối xứng', async () => {
  const { readFileSync } = await import('node:fs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const bang = readFileSync(new URL('../../ban-giao/art/vu-khi-bac-1.md', import.meta.url), 'utf8');
  for (const [ma, so] of Object.entries(NONG)) assert.equal(bang.split('\n').find((d) => d.startsWith(`| ${ma} `)).split('|')[5].trim().replace(',', '.'), String(so), ma);
  const cam = createCamera();
  const o = Math.SQRT1_2;
  const [phai, trai] = [[o, -o], [-o, o]].map(([faceX, faceZ]) => { // sang phải và sang trái màn
    const pl = { x: 0, z: 0, faceX, faceZ };
    const [tay, dau] = [dauDungCu(cam, pl), dauDungCu(cam, pl, 'TOL-603')];
    return [dau.x - tay.x, dau.y - tay.y];
  });
  assert.ok(phai[0] > 60 && Math.abs(phai[0] + trai[0]) < 0.01, `${phai} ${trai}`);
  assert.ok(phai[1] > 0 && Math.abs(phai[1] - trai[1]) < 0.01, 'nòng chúc xuống ở cả hai bên');
});

test('bộ hình nhẹ: tranh màn lấy từ gói, ngoài gói hay gói hỏng thì lấy file thường (GD-151)', async () => {
  const cu = globalThis.document;
  globalThis.document = { createElement: () => ({}) };
  try {
    napHinhMan({ a: 'ui/a.webp', b: 'ui/b.webp', c: 'ui/c.webp' }, {}, [], (f) => (f === 'ui/a.webp' ? Promise.resolve('data:A') : f === 'ui/b.webp' ? Promise.reject(new Error('mạng')) : null));
    const ra = [hinhMan('a'), hinhMan('b'), hinhMan('c')];
    assert.deepEqual(await Promise.all(['a', 'b', 'c', 'khong-co'].map(srcMan)), ['data:A', 'anh/ui/b.webp', 'anh/ui/c.webp', null]);
    assert.deepEqual(ra.map((e) => e.src), ['data:A', 'anh/ui/b.webp', 'anh/ui/c.webp']);
  } finally { globalThis.document = cu; napHinhMan(); }
});

test('chữ Tally cạnh con số thành đồng tiền, câu thường và lúc chưa có hình thì giữ chữ', async () => {
  const { tachTien, napHinhVat } = await import('../src/ui/hinh-vat.mjs');
  const cu = globalThis.document;
  globalThis.document = { createElement: () => ({ style: {}, append(t) { this.textContent = t; } }) };
  const xem = (s) => tachTien(s).map((p) => (typeof p === 'string' ? p : `[${p.textContent}]`)).join('|');
  try {
    napHinhVat({});
    assert.equal(xem('35 Tally'), '35 Tally');
    napHinhVat({ TALLY: 'x.webp' });
    assert.equal(xem('Cần 35 Tally, còn 8'), 'Cần 35 |[Tally]|, còn 8');
    assert.equal(xem('Tally 0'), '[Tally]| 0');
    assert.equal(xem('Không đủ Tally'), 'Không đủ |[Tally]');
    assert.equal(xem('Kiếm Tally và nâng cấp'), 'Kiếm |Tally| và nâng cấp');
  } finally { globalThis.document = cu; napHinhVat({}); }
});
