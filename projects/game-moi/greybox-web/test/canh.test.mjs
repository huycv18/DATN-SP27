// Đường ống file cảnh PhotoCraft (GD-113): chân món, chia lớp, lớp sâu trôi. Không cần PhotoCraft.
import { test, assert } from './khung.mjs';
import { chanTuKhung, chanDaDoi, chanCheo } from '../../tools/canh/xuat.mjs';
import { veSan } from '../../tools/canh/sinh.mjs';
import { basePoint, readImage } from '../src/render/anh.mjs';
import { chiaLop, doanTroi, khungHinh, lechXe, theoVung } from '../src/render/canh.mjs';
import { DEFAULT_PROJECTION as P } from '../src/core/camera.mjs';

const gan = (a, b, lech = 0.02) => assert.ok(Math.abs(a - b) <= lech, `${a} khác ${b}`);
/** Khung hình của một hộp đặt ở (x, z), rộng w theo X, sâu d theo Z, cao h. */
const khungHop = (x, z, w, d, h) => {
  const p = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]].flatMap(([a, b]) => [basePoint(a, b), basePoint(a, b, h)]);
  const [xs, ys] = [p.map((q) => q[0]), p.map((q) => q[1])];
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
};

test('món mới trong file cảnh: chân đế ra đúng chỗ, có ghi cỡ hay không', () => {
  const [sx, sz] = veSan(...basePoint(3.2, 7.5));
  gan(sx, 3.2); gan(sz, 7.5);
  const vuong = chanTuKhung('Thùng', khungHop(2, 5, 0.8, 0.8, 1));
  gan(vuong.foot[0][0], 2); gan(vuong.foot[0][1], 5); gan(vuong.foot[2][0], 2.8); gan(vuong.h, 1);
  const dai = chanTuKhung('Kệ dài [3,3x0,7 cao 1,6]', khungHop(1.2, 11.2, 3.3, 0.7, 1.6));
  gan(dai.foot[0][0], 1.2); gan(dai.foot[2][0], 4.5); gan(dai.foot[2][1], 11.9); gan(dai.h, 1.6);
  const roi = chanTuKhung('Bình hai bên cửa [0,6x2,1 cao 0,6]', khungHop(40, 0.5, 0.6, 11.1, 0.6)); // hai mảnh rời, tên ghi cỡ một mảnh
  gan(roi.foot[0][0], 40); gan(roi.foot[0][1], 0.5); gan(roi.foot[2][0], 40.6); gan(roi.foot[2][1], 11.6);
  assert.throws(() => chanTuKhung('Kệ [0x2]', khungHop(0, 0, 1, 1, 1)), /Cỡ chân sai/);
});

test('vách nam Trung tâm nằm ngang màn: người đứng phía sau thì bị che, bảng ảnh và lệnh xuất cùng một chân', async () => {
  const { readFileSync } = await import('node:fs');
  const { cheNguoi } = await import('../src/tram/ve.mjs');
  const chieu = (x, z) => [P.X(x, z), P.Y(x, z)];
  for (const ma of ['HUB-hong', 'HUB-da-sua']) {
    const { images } = JSON.parse(readFileSync(new URL(`../anh/canh/${ma}.json`, import.meta.url), 'utf8'));
    const ds = Object.entries(images).filter(([ten]) => chanCheo(ma, ten.split('|').pop()));
    assert.equal(ds.length, 2);
    for (const [ten, e] of ds) assert.deepEqual(e.foot, chanCheo(ma, ten.split('|').pop()), ten);
    const vach = ds.find(([ten]) => ten.includes('|Vách nam ['))[1];
    assert.ok(cheNguoi(vach.foot, chieu, chieu(-5.86, -3.27 + 1.5)), 'đứng trong phòng, sau vách');
    assert.ok(!cheNguoi(vach.foot, chieu, chieu(-8.5, -2)), 'đứng ngoài, trước vách');
  }
  const cang = Object.entries(JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8')).images).filter(([ten]) => ten.startsWith('KH07-giao-thuong|L1|'));
  assert.equal(cang.length, 15);
  for (const [ten, e] of cang) assert.deepEqual(e.foot, chanCheo('KH07-giao-thuong', ten.split('|').pop()), ten);
  assert.equal(chanCheo('KH04-hong', 'Vách nam [0,4x0,4 cao 0,6]'), null);
});

test('món có sẵn: kéo trong PhotoCraft thì chân đi theo, vẽ thêm một bên thì chân đứng yên', () => {
  const e = { foot: [[1, 11], [4, 11], [4, 12], [1, 12]], h: 1.6 };
  const cu = khungHop(1, 11, 3, 1, 1.6);
  const keo = basePoint(2, -3);
  const doi = chanDaDoi(e, cu, [cu[0] + keo[0], cu[1] + keo[1], cu[2], cu[3]]);
  gan(doi.foot[0][0], 3); gan(doi.foot[0][1], 8); gan(doi.foot[2][1], 9);
  assert.deepEqual(chanDaDoi(e, cu, cu).foot, e.foot);
  assert.deepEqual(chanDaDoi(e, cu, [cu[0] - 40, cu[1], cu[2] + 40, cu[3]]).foot, e.foot);
});

test('lớp của file cảnh: sàn dưới chân, đồ xếp cùng người, đèn và lớp sâu vẽ riêng', () => {
  const mon = (them) => ({ entry: readImage({ type: 'room', file: 'canh/C1/a.webp', at: [0, 0], anchor: [0, 0], room: 'C1', ...them }) });
  const foot = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const { nen, che, khac } = chiaLop([mon({}), mon({ foot }), mon({ lop: 'san' }), mon({ lop: 'L1', foot }), mon({ lop: 'sang', chop: 3 }), mon({ lop: 'L2', tam: [4, 6] }), mon({ lop: 'L0' })]);
  assert.deepEqual([nen.length, che.length, khac.length], [2, 2, 3]);
  assert.equal(khac[0].entry.room.chop, 3);
  assert.deepEqual(doanTroi(0.85, [4, 6], { x: 4, z: 6 }, P).map(Math.abs), [0, 0], 'camera ở tâm cảnh thì lớp sâu đúng chỗ đã vẽ');
  const [x] = doanTroi(0.85, [4, 6], { x: 14, z: 6 }, P);
  gan(x, 0.15 * P.X(10, 0), 1e-6);
});

test('phòng Cinder đã xuất từ file cảnh: vách và đồ nằm đúng phòng', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const doc = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
  const phong = doc('../../ban-giao/greybox-web/greybox-map.json').CinderScene.Zones;
  for (const f of readdirSync(new URL('../anh/canh/', import.meta.url)).filter((t) => /^C\d\.json$/.test(t))) {
    const z = phong.find((v) => v.ZoneID === f.slice(0, 2));
    for (const [ten, e] of Object.entries(doc(`../anh/canh/${f}`).images)) {
      if (!e.foot) continue;
      const [x, zz] = [0, 1].map((i) => e.foot.reduce((s, p) => s + p[i], 0) / 4);
      assert.ok(x > z.Min[0] - 1.5 && x < z.Max[0] + 1.5 && zz > z.Min[1] - 1.5 && zz < z.Max[1] + 1.5, `${ten} ở (${x}; ${zz}), ngoài phòng`);
    }
  }
});

test('món động: đọc từ tên lớp, chu kỳ không dưới 1 giây, mỗi khung hình tối đa sáu chỗ', async () => {
  const { dongTuTen, tachMon } = await import('../../tools/canh/xuat.mjs');
  const { dangLuc, chonDong } = await import('../src/render/canh.mjs');
  assert.deepEqual(dongTuTen('Đèn (chớp 0,2)'), { chop: 1 });
  assert.deepEqual(dongTuTen('Màn (chạy 3)', 1, 3), { nhip: [1, 3, 3] });
  assert.deepEqual(dongTuTen('Quạt sàn (quay nằm 8)'), { quay: [8, true] });
  assert.deepEqual(dongTuTen('Tủ máy'), {});
  assert.equal(tachMon('Tủ', ['Nét', 'Màu']), null);
  const p = tachMon('Màn hình (chạy 2)', ['Khung 2', 'Khung 1', 'Nền máy', 'Bóng sàn']);
  assert.deepEqual(p.map((v) => [v.vai, v.i, v.chi]), [['khung', 1, [0]], ['khung', 0, [1]], ['than', undefined, [2]], ['bong', undefined, [3]]]);
  const nhip = (i) => ({ nhip: [i, 2, 2] });
  assert.deepEqual([0.5, 1.5].map((t) => [0, 1].map((i) => dangLuc(nhip(i), t, true).hien)), [[true, false], [false, true]]);
  assert.deepEqual([0, 1].map((i) => dangLuc(nhip(i), 1.5, false).hien), [true, false], 'đứng yên thì hiện khung đầu');
  assert.ok(dangLuc({ chop: 3 }, 2, false).hien && !dangLuc({ chop: 3 }, 2, true).hien);
  const ds = Array.from({ length: 9 }, (_, i) => ({ entry: { room: { id: 'C1', mon: i, chop: 2 } }, box: { x0: i * 100, x1: i * 100 + 10, y0: 0, y1: 10 } }));
  assert.deepEqual([...chonDong(ds, [0, 0], () => true)], [0, 1, 2, 3, 4, 5].map((i) => `C1|${i}`));
});

test('nạp hình: hình phòng về sau phần cần ngay, nạp lại lúc đang chơi thì chờ đủ mới đổi', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const cho = [];
  const store = createImageStore({ load: (file) => (file.startsWith('cham') ? new Promise((ok) => cho.push(() => ok({ width: 4, height: 4 }))) : Promise.resolve({ width: 4, height: 4 })), warn: () => {} });
  const bang = { images: { a: { type: 'sprite', file: 'a.webp' }, 'BEN-1': { type: 'room', file: 'ben.webp', at: [0, 0], anchor: [0, 0], room: 'BEN' }, 'C1-1': { type: 'room', file: 'cham.webp', at: [0, 0], anchor: [0, 0], room: 'C1' } }, use: { 'room:C1': ['C1-1'], 'canh:wake': ['BEN-1'] } };
  await store.load(bang, { canNgay: (t) => t.startsWith('BEN') });
  assert.deepEqual([store.size, store.all('canh:wake').length, store.all('room:C1').length], [2, 1, 0]);
  cho.shift()();
  await store.sau;
  assert.deepEqual([store.size, store.all('room:C1').length, store.version], [3, 1, 2]);
  const lai = store.load(bang, { canNgay: () => false });
  await Promise.resolve();
  assert.equal(store.all('room:C1').length, 1, 'đang nạp lại vẫn còn hình cũ');
  await new Promise((r) => setTimeout(r));
  cho.shift()();
  await lai;
  assert.equal(store.size, 3);
});

test('tranh theo vùng: trong vùng có tranh thì tắt mảnh tự rải, tranh vùng xa không lấn sang', () => {
  const o = (x) => ({ vong: [[[x, 0], [x + 100, 0], [x + 100, 100], [x, 100]]] });
  const vung = [o(0), o(100), o(300)];
  const ds = ['VG1', 'VG3', 'BEN-EMBER'].map((id) => ({ entry: { room: { id } } }));
  const xem = (x) => { const { tranh, rai } = theoVung(ds, vung, x, 50); return [tranh.get('VG1'), tranh.get('VG3'), rai]; };
  assert.deepEqual(xem(50), [1, 0, 0]);
  assert.deepEqual(xem(100), [1, 0, 0.5]);
  assert.deepEqual(xem(150), [0, 0, 1], 'vùng chưa có tranh thì vẫn rải');
  assert.deepEqual(xem(294), [0, 0.5, 0], 'ngoài ranh 6 u thì tranh còn một nửa');
  assert.deepEqual(xem(250), [0, 0, 0], 'hẻm có nền riêng nên không rải');
  assert.equal(theoVung(ds, vung, 50, 50).tranh.has('BEN-EMBER'), false);
});

test('một hình đặt nhiều chỗ: chỉ tải một lần, lớp sâu chỉ làm mờ một lần', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const { createCanh } = await import('../src/render/canh.mjs');
  let tai = 0;
  const store = createImageStore({ load: async () => { tai++; return { width: 100, height: 100 }; }, warn: () => {} });
  const dong = (x) => ({ type: 'room', file: 'canh/mon/a.webp', pxPerU: 108, at: [x, 0], anchor: [50, 50], room: 'VG1', lop: 'L2', tam: [0, 0] });
  await store.load({ images: { 'VG1|a': dong(0), 'VG1|b': dong(1), 'VG1|c': dong(2) }, use: { 'canh:wake': ['VG1|a', 'VG1|b', 'VG1|c'] } });
  let [mo, ve] = [0, 0];
  const g = { drawImage() { ve++; } };
  const canh = createCanh({ g, painter: { bake: (img) => { mo++; return { ...img }; } }, ctx: { data: { LayerVisualProfile: [{ LayerID: 'L2', Parallax: 0.85 }] }, params: {} }, calm: () => true });
  const cam = { x: 0, z: 0, scale: () => 1 };
  canh.sau(cam, canh.ngoai(store, P).khac, P, store.version, 'L2', 0);
  assert.deepEqual([tai, mo, ve], [1, 1, 3]);
});

test('lớp sâu không ai vẽ quá 10 giây thì thả bản mờ, vẽ lại thì làm lại', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const { createCanh } = await import('../src/render/canh.mjs');
  const store = createImageStore({ load: async () => ({ width: 100, height: 100 }), warn: () => {} });
  await store.load({ images: { 'VG1|a': { type: 'room', file: 'canh/mon/a.webp', pxPerU: 108, at: [0, 0], anchor: [50, 50], room: 'VG1', lop: 'L2', tam: [0, 0] } }, use: { 'canh:wake': ['VG1|a'] } });
  let mo = 0;
  const ban = [];
  const canh = createCanh({ g: { drawImage() {} }, painter: { bake: (img) => { mo++; ban.push({ ...img }); return ban.at(-1); } }, ctx: { data: { LayerVisualProfile: [{ LayerID: 'L2', Parallax: 0.85 }] }, params: {} }, calm: () => true });
  const cam = { x: 0, z: 0, scale: () => 1 };
  const ds = canh.ngoai(store, P).khac;
  const ve = () => canh.sau(cam, ds, P, store.version, 'L2', 0);
  ve();
  for (let i = 0; i < 599; i++) canh.chon(cam, ds, P, () => false);
  ve();
  assert.equal(mo, 1, 'còn trong hạn thì giữ');
  for (let i = 0; i < 600; i++) canh.chon(cam, ds, P, () => false);
  assert.equal(ban[0].width, 0, 'quá hạn thì trả bộ nhớ');
  ve();
  assert.equal(mo, 2);
});

test('sửa một món trong kho thì chỉ xuất lại cảnh đang đặt món đó', async () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { canhDungMon } = await import('../phuc-vu.mjs');
  const thu = mkdtempSync(join(tmpdir(), 'mon-'));
  const ghi = (ma, ten) => writeFileSync(join(thu, `${ma}.json`), JSON.stringify({ images: { [`${ma}|L3|000|${ten}`]: {} } }));
  ghi('VG1', 'vg1-nen copy 3');
  ghi('VG2', 'vg1-nen-man');
  assert.deepEqual([canhDungMon('vg1-nen', thu), canhDungMon('vg1-nen-man', thu), canhDungMon('la', thu)], [['VG1'], ['VG2'], []]);
  rmSync(thu, { recursive: true });
});

test('hình phẳng quá lớn: cắt ô phủ kín, hình nhỏ và món có chân thì để nguyên', async () => {
  const { chiaO } = await import('../../tools/canh/xuat.mjs');
  assert.equal(chiaO(1900, 2000, 'san'), null);
  assert.equal(chiaO(5000, 3000, 'L1'), null);
  const o = chiaO(5000, 3000, 'sang');
  assert.equal(o.reduce((s, [, , w, h]) => s + w * h, 0), 5000 * 3000, 'ánh sáng không chồng nhau');
  const s = chiaO(5000, 3000, 'san');
  assert.ok(s.length === 15 && s[0][2] === 1026 && s.every(([x, y, w, h]) => x + w <= 5000 && y + h <= 3000));
});

test('hình chạm mép khổ giấy: đúng cạnh bị cắt, hình nằm trong thì không cạnh nào', async () => {
  const { canhCat } = await import('../../tools/canh/xuat.mjs');
  assert.deepEqual(canhCat([0, 40, 100, 160], 400, 200), [true, false, false, true]);
  assert.deepEqual(canhCat([10, 0, 390, 50], 400, 200), [false, true, true, false]);
  assert.deepEqual(canhCat([5, 5, 100, 100], 400, 200), [false, false, false, false]);
});

test('màn hình cũ xé ngang 0,2 giây đầu mỗi lần sáng, mỗi dải lệch một kiểu, đèn đứng yên thì không (GD-126)', () => {
  const o = [0, 1, 2, 3].map((i) => lechXe(5, 10.05, i));
  assert.ok(o.every((v) => Math.abs(v) <= 0.12) && new Set(o).size === 4);
  assert.equal(lechXe(5, 10.21, 0), null);
  assert.equal(lechXe(null, 10.05, 0), null);
});

test('hình bối cảnh có ghi cỡ thì chưa tải gì cho tới lúc vẽ, cùng file thì tải một lần', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const { createNong } = await import('../src/render/nong.mjs');
  let tai = 0;
  const store = createImageStore({ load: async () => { tai++; return { width: 1, height: 1, src: 'x' }; }, noi: async (f) => { tai++; return f; }, warn: () => {} });
  const dong = (x) => ({ type: 'room', file: 'canh/a.webp', pxPerU: 108, at: [x, 0], anchor: [0, 0], room: 'C1', px: [200, 100] });
  await store.load({ images: { a: dong(0), b: dong(5) }, use: { 'room:C1': ['a', 'b'] } });
  await store.sau;
  const [a, b] = store.all('room:C1');
  assert.deepEqual([tai, a.rong, a.cao, a.tho === b.tho], [0, 200, 100, true]);
  assert.deepEqual(khungHinh(b, P).x1 - khungHinh(b, P).x0, 200);
  const rong = {};
  let hong = true;
  const nong = createNong({ tran: () => 1e9, trong: () => rong, tao: async (i) => { const f = await i.tai(); if (hong) throw new Error('mất mạng'); return { f }; } });
  assert.equal(nong.lay(a.tho), rong);
  await new Promise((r) => { setTimeout(r); });
  assert.equal(nong.lay(a.tho), rong, 'tải hỏng thì vẫn để trống, không ném lỗi');
  assert.equal(tai, 1, 'không xin lại ở từng khung');
  hong = false;
});

test('mạng chậm: cảnh được khai ngay khi có bảng hình, không chờ hình vật thể, để không vẽ khối', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const cho = [];
  const store = createImageStore({ load: () => new Promise((ok) => cho.push(() => ok({ width: 4, height: 4 }))), noi: async (f) => f, warn: () => {} });
  const xong = store.load({ images: { a: { type: 'sprite', file: 'a.webp' }, 'BEN-1': { type: 'room', file: 'canh/b.webp', at: [0, 0], anchor: [0, 0], room: 'BEN-EMBER', px: [9, 9] } }, use: { 'canh:wake': ['BEN-1'], AN: ['a'] } }, { canNgay: (t) => t.startsWith('BEN-') });
  await new Promise((r) => { setTimeout(r); });
  assert.deepEqual([store.all('canh:wake').length, store.all('AN').length, cho.length], [1, 0, 1]);
  cho[0]();
  await xong;
  assert.deepEqual([store.all('canh:wake').length, store.all('AN').length], [1, 1]);
});

test('kho hình: thả đúng hình được chỉ, hình vừa vẽ thì giữ', async () => {
  const { createNong } = await import('../src/render/nong.mjs');
  let nay = 0;
  const nong = createNong({ laHinh: () => true, tran: () => 1e9, gio: () => nay, trong: () => ({}), tao: async () => ({ close() {} }) });
  const [ben, moi, khac] = [1, 2, 3].map(() => ({ width: 1000, height: 1000, san: true }));
  nong(ben); nong(khac);
  nay = 3000; nong(moi);
  nong.tha([ben, moi], 2000);
  assert.equal(nong.tong(), 8e6);
});

test('kho hình giải nén sẵn: chưa xong thì vẽ hình gốc, xong thì vẽ bản sẵn, đầy thì thả hình lâu không vẽ', async () => {
  const { createNong } = await import('../src/render/nong.mjs');
  let nay = 0;
  const dong = [];
  const hinh = (ten) => ({ ten, width: 1000, height: 1000 }); // 4 MB
  const rong = { width: 1, height: 1 };
  const nong = createNong({ laHinh: (i) => !!i.ten, tran: () => 8e6, trong: () => rong, gio: () => nay, tao: async (i) => { if (i.ten === 'hong') throw new Error('hỏng'); return { cua: i.ten, close: () => dong.push(i.ten) }; } });
  const [a, b, c, h] = ['a', 'b', 'c', 'hong'].map(hinh);
  assert.equal(nong(a), a);
  assert.ok(nong.cho(a));
  assert.equal(nong.lay(a), rong, 'chưa xong thì hình rỗng');
  assert.ok(nong.laTrong(rong) && nong.cho(rong));
  nong(b);
  await null; await null;
  assert.equal(nong(a).cua, 'a');
  assert.equal(nong.lay(b).cua, 'b');
  const pha = { width: 500, height: 500 }; // bản pha màu đêm của b, 1 MB
  nong.kem(nong(b), pha);
  assert.equal(nong.tong(), 9e6);
  assert.ok(!nong.cho(a));
  nong(c); // quá 8 MB nhưng a, b vừa vẽ xong nên chưa thả
  assert.deepEqual(dong, []);
  nay = 5000;
  nong(a);
  nong(h);
  await null; await null; await null;
  assert.deepEqual(dong, ['b', 'c'], 'thả hình lâu không vẽ trước');
  assert.deepEqual([pha.width, nong.tong()], [0, 8e6], 'canvas làm từ hình đó thả theo');
  assert.equal(nong(h), h, 'giải nén hỏng thì vẽ hình gốc');
  assert.ok(!nong.cho(h));
  const nho = { ten: 'nho', width: 10, height: 10 };
  assert.equal(nong(nho), nho);
  assert.ok(!nong.cho(nho));
  const [nen, d] = [{ ...hinh('nen'), san: true }, hinh('d')];
  nong(nen); nong(d);
  await null; await null; await null;
  nay = 10000;
  nong(a);
  assert.ok(!dong.includes('nen') && dong.includes('d'), 'kho đầy thì hình sàn thả sau cùng');
});

test('hình khai mà chưa về thì kho báo đang tải, về rồi hoặc hỏng thì thôi', async () => {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const xong = {};
  const kho = createImageStore({ load: (f) => new Promise((ok, hong) => { xong[f] = { ok, hong }; }), warn: () => {} });
  const nap = kho.load({ images: { a: { type: 'sprite', file: 'a.webp' }, b: { type: 'sprite', file: 'b.webp' } }, use: { quang: ['a'], thung: ['b'] } });
  assert.deepEqual([kho.dangTai([null, 'quang']), kho.dangTai(['thung']), kho.dangTai(['khong-khai'])], [true, true, false]);
  xong['a.webp'].ok({ width: 4, height: 4 });
  xong['b.webp'].hong(new Error('404'));
  await nap;
  await kho.sau;
  assert.ok(kho.find(['quang']));
  assert.deepEqual([kho.dangTai(['quang']), kho.dangTai(['thung'])], [false, false], 'hình hỏng thì chỗ đó vẽ khối như cũ');
});

test('map chuyến kế dựng dần ở trạm: giống hệt dựng một lần, kể cả khi đi lúc đang dựng dở, và chỉ dùng cho đúng chuyến', async () => {
  const { readFileSync } = await import('node:fs');
  const { createWorld } = await import('../src/core/world.mjs');
  const { napC1 } = await import('../src/data/chuong-1.mjs');
  const { buildDecor, soanDecor } = await import('../src/render/lop.mjs');
  const game = await import('../src/game/index.mjs');
  const doc = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));
  const data = { ...doc('ban-giao/greybox-web/greybox-map.json'), MapShape: doc('ban-giao/greybox-web/map-dang-a.json') };
  const chu = (o) => JSON.stringify(o, (k, v) => (typeof v === 'function' ? undefined : v instanceof Map ? [...v] : v));
  let khung = [];
  globalThis.requestAnimationFrame = (f) => { khung.push(f); }; // giả khung hình để hàng chờ chạy
  const chayKhung = () => { const ds = khung; khung = []; for (const f of ds) f(); };
  try {
  const manh = (ctx) => chu(Object.values(buildDecor(ctx.data, ctx.map, ctx.rng, ctx.params)).map((l) => l.pieces));
  for (const buoc of [600, 3, 0]) { // xong hẳn, dở dang, chưa bắt đầu
    const w = await createWorld(data, { seed: 1 });
    const { ctx } = w;
    ctx.c1 ??= await napC1();
    let san = null;
    ctx.events.on('map:soan-xong', ({ map }) => { san = map; });
    assert.equal(game.choiMoi(ctx, { seed: 5 }).ok, true);
    for (let i = 0; i < buoc; i++) chayKhung();
    assert.equal(!!san, buoc === 600);
    if (san) for (let i = 0; i < 6; i++) soanDecor(ctx.data, san, ctx.rng, ctx.params); // lớp nền cũng dở dang
    assert.equal(game.xuatPhat(ctx).ok, true);
    assert.equal(ctx.map === san, buoc === 600, 'dựng xong thì chuyến dùng đúng bản đó');
    const [nenSan, mapSan, { seed, phase }] = [manh(ctx), ctx.map, ctx.map];
    const [chuSan, nodes] = [chu({ ...mapSan, portals: null }), mapSan.nodes.length];
    ctx.events.emit('map:request', { layout: 'seed', seed, phase });
    assert.notEqual(ctx.map, mapSan, 'bản dựng sẵn không dùng lần hai');
    assert.equal(ctx.map.nodes.length, nodes);
    assert.equal(chu({ ...ctx.map, portals: null }), chuSan, `map lệch khi đi sau ${buoc} bước`);
    assert.equal(manh(ctx), nenSan, `lớp nền lệch khi đi sau ${buoc} bước`);
    chayKhung(); // phần còn treo của chuyến đã đi thì bỏ, không làm lại
  }
  } finally { delete globalThis.requestAnimationFrame; }
});

test('hàng chờ chung: mỗi khung không quá hạn, việc gấp làm trước, việc hỏng không chặn việc sau', async () => {
  const { createHang } = await import('../src/core/hang-cho.mjs');
  let [gio, ke] = [0, null];
  const h = createHang({ han: 4, gio: () => gio, khung: () => (f) => { ke = f; } });
  const nhat = [];
  const viec = (ten, lat) => () => { gio += 1.5; nhat.push(ten); return --lat > 0; };
  h.xep(viec('sau', 2));
  h.xep(viec('gấp', 4), { gap: true });
  const mot = () => { const [f, dau] = [ke, gio]; ke = null; f?.(); return gio - dau; };
  assert.ok(mot() <= 4 + 1.5);
  assert.deepEqual(nhat, ['gấp', 'gấp', 'gấp']);
  while (ke) mot();
  assert.deepEqual(nhat, ['gấp', 'gấp', 'gấp', 'gấp', 'sau', 'sau']);
  const lam = () => h.lam(() => { gio += 3; return 'xong'; });
  assert.deepEqual([lam(), lam(), lam()], ['xong', 'xong', undefined]); // quá 4 ms thì đợi khung sau
  mot();
  assert.equal(lam(), 'xong');
  h.xep(() => { throw new Error('hỏng'); });
  h.xep(viec('kế', 1));
  assert.throws(mot, /hỏng/);
  mot();
  assert.equal(nhat.at(-1), 'kế');
  nhat.length = 0; // máy quá tải, một lát đã quá hạn: hình sàn vẫn được bốn lát mỗi khung và đi trước
  const cham = (ten, lat) => () => { gio += 9; nhat.push(ten); return --lat > 0; };
  h.xep(cham('vách', 1), { gap: true });
  h.xep(cham('sàn', 5), { gap: true, san: true });
  mot();
  assert.deepEqual(nhat, ['sàn', 'sàn', 'sàn', 'sàn']);
  mot(); mot();
  assert.deepEqual(nhat.slice(4), ['sàn', 'vách']);
  assert.equal(createHang({ khung: () => null }).lam(() => 5), 5);
});

test('tách hình theo khe trống: đủ mọi điểm có nét, mảnh không chồng nhau, trên tờ gọn cũng không', async () => {
  const { danhDau, soCot, tachHinh } = await import('../src/render/ghep-hinh.mjs');
  const { createRng } = await import('../src/core/rng.mjs');
  const r = createRng(7);
  let tach = 0;
  for (let lan = 0; lan < 60; lan++) {
    const [rong, cao] = [40 + r.int(500), 40 + r.int(500)];
    const diem = new Uint32Array(rong * cao);
    for (let k = 0; k < 1 + r.int(9); k++) { // vài mảng chữ nhật rời nhau, có cái chạm mép
      const [x, y, w, h] = [r.int(rong), r.int(cao), 1 + r.int(90), 1 + r.int(90)];
      for (let j = y; j < Math.min(cao, y + h); j++) for (let i = x; i < Math.min(rong, x + w); i++) diem[j * rong + i] = 0x40000001 + lan;
    }
    const cot = soCot(rong);
    const co = new Uint8Array(cot * Math.ceil(cao / 16));
    for (let y = 0; y < cao; y += 100) danhDau(co, cot, diem.subarray(y * rong, Math.min(cao, y + 100) * rong), rong, y);
    const to = tachHinh(co, rong, cao);
    if (!to) continue;
    tach++;
    const [phu, tren] = [new Uint8Array(rong * cao), new Uint8Array(to.rong * to.cao)];
    for (const [sx, sy, w, h, x, y] of to.manh) {
      assert.ok(x >= 0 && y >= 0 && x + w <= rong && y + h <= cao && sx + w <= to.rong && sy + h <= to.cao);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        assert.equal(tren[(sy + j) * to.rong + sx + i]++, 0, 'chồng trên tờ gọn');
        const p = (y + j) * rong + x + i;
        if (diem[p]) assert.equal(phu[p]++, 0, 'một điểm vẽ hai lần');
        else phu[p] = 1;
      }
    }
    for (let p = 0; p < diem.length; p++) if (diem[p]) assert.ok(phu[p], 'sót điểm có nét');
  }
  assert.ok(tach > 20, `chỉ ${tach} hình được tách`);
});

test('vách nằm chéo vẫn cắt được, mép cắt rơi đúng điểm ảnh chẵn và lấy đúng phần hình', async () => {
  const { soCot, danhDau, tachHinh, dan } = await import('../src/render/ghep-hinh.mjs');
  const [rong, cao] = [1000, 700];
  const diem = new Uint32Array(rong * cao);
  for (let y = 0; y < cao; y++) for (let x = 0; x < rong; x++) if (Math.abs(y - x * 0.6) < 30) diem[y * rong + x] = 0xff000001;
  const co = new Uint8Array(soCot(rong) * soCot(cao));
  danhDau(co, soCot(rong), diem, rong, 0);
  const to = tachHinh(co, rong, cao);
  assert.ok(to.rong * to.cao < rong * cao * 0.4, 'không có hàng hay cột trống nào mà tờ còn dưới bốn phần mười');
  const [x, y, k, net] = [10.3, -4.7, 0.877, 0.75]; // chỗ lẻ, co lẻ, khung vẽ thấp hơn màn
  const ve = [];
  const g = { getTransform: () => ({ a: net, b: 0, c: 0, d: net, e: 0, f: 0 }), drawImage: (_, ...a) => ve.push(a) };
  dan(g, { width: rong, height: cao, canvas: {}, manh: to.manh }, x, y, rong * k, cao * k);
  assert.equal(ve.length, to.manh.length);
  ve.forEach(([sx, sy, sw, sh, dx, dy, dw, dh], i) => {
    const [mx, my, , , gx, gy] = to.manh[i];
    for (const [v, goc] of [[dx, x], [dx + dw, x + rong * k], [dy, y], [dy + dh, y + cao * k]]) assert.ok(Math.abs(v - goc) < 1e-6 || Math.abs(v * net - Math.round(v * net)) < 1e-6, 'mép lưng chừng điểm ảnh');
    assert.ok(Math.abs(x + (sx - mx + gx) * k - dx) < 1e-6 && Math.abs(y + (sy - my + gy) * k - dy) < 1e-6 && Math.abs(sw * k - dw) < 1e-6 && Math.abs(sh * k - dh) < 1e-6, 'lấy lệch hình');
  });
});

test('hình và canvas phụ 20 giây không vẽ thì thả, dù kho chưa đầy', async () => {
  const { createNong, createPhu } = await import('../src/render/nong.mjs');
  let nay = 0;
  const dong = [];
  const hinh = (ten) => ({ ten, width: 100, height: 100 });
  const nong = createNong({ laHinh: () => true, tran: () => 1e9, gio: () => nay, trong: () => ({ width: 1 }), tao: async (i) => ({ close: () => dong.push(i.ten) }) });
  const phu = createPhu({ gio: () => nay });
  const [bay, tram] = [hinh('bay'), hinh('trạm')];
  const vien = { width: 10, height: 10 };
  nong(bay);
  phu.lay(bay, 'viền', () => vien);
  await null; await null;
  for (; nay < 19000; nay += 1000) nong(tram);
  assert.deepEqual([dong, vien.width], [[], 10]);
  assert.deepEqual(nong.vua(), [], 'cách lần vẽ cuối một giây');
  nong(tram);
  assert.deepEqual(nong.vua(), [tram]);
  for (; nay < 24000; nay += 1000) nong(tram);
  assert.deepEqual([dong, vien.width, phu.tong(), nong.tong()], [['bay'], 0, 0, 40000]);
  // đổi nơi: thả ngay cái không còn dùng, không đợi
  const [xa, ben, do_] = [hinh('xa'), hinh('bến'), hinh('dở')];
  const vienXa = { width: 10, height: 10 };
  nong(xa);
  phu.lay(xa, 'viền', () => vienXa);
  await null; await null;
  nay += 10;
  nong(ben);
  nay -= 5;
  nong(do_); // đang giải nén dở
  nay += 5;
  nong(ben);
  nong.thaCu(nay);
  await null; await null;
  assert.deepEqual([dong.slice(1).sort(), vienXa.width, nong.tong()], [['dở', 'trạm', 'xa'], 0, 40000]);
});

test('đêm đã ổn định thì thả hình gốc, sang ngày thì nạp lại và trong lúc chờ vẫn có hình', async () => {
  const { goiHinh } = await import('../src/render/ghep-hinh.mjs');
  const { createNong } = await import('../src/render/nong.mjs');
  const mo = () => { const c = { width: 100, height: 100 }; return goiHinh(c, () => { c.width = c.height = 0; }); };
  let lam = 0;
  const nong = createNong({ laHinh: () => true, tran: () => 1e9, gio: () => 0, trong: () => ({ width: 1 }), tao: async () => { lam++; return mo(); } });
  const tho = { width: 100, height: 100, tai() {} };
  nong.lay(tho);
  await null; await null;
  const ban = nong.lay(tho);
  nong.kem(ban, { width: 100, height: 100 }); // bản pha đêm
  assert.equal(nong.tong(), 80000);
  nong.thaGoc(ban);
  nong.thaGoc(ban);
  assert.deepEqual([nong.tong(), ban.mat, ban.width, ban.canvas.width, nong.lay(tho) === ban], [40000, true, 100, 0, true]);
  nong.layGoc(ban);
  nong.layGoc(ban);
  await null; await null;
  assert.deepEqual([lam, nong.tong(), ban.mat, ban.canvas.width], [2, 80000, false, 100]);
  nong.layGoc(ban);
  assert.equal(lam, 2, 'còn hình gốc thì không nạp lại');
});

test('đèn xuyên vách (GD-130, bản 119): vách phòng nào đứng trước phòng nào', async () => {
  const { dungTruoc } = await import('../src/render/canh.mjs');
  const { DEFAULT_PROJECTION: P } = await import('../src/core/camera.mjs');
  const [c1, c2, c5] = [{ minX: 0, maxX: 8, minZ: 0, maxZ: 12 }, { minX: 8, maxX: 40, minZ: 0, maxZ: 12 }, { minX: 26, maxX: 40, minZ: 12, maxZ: 24 }];
  const vach = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const chung = vach(7.8, 0, 8.2, 12); // vách giữa C1 và C2: che đèn C2, không che đèn C1
  assert.equal(dungTruoc(chung, c2, P), true);
  assert.equal(dungTruoc(chung, c1, P), false);
  const bac = vach(26, 11.8, 40, 12.2); // vách giữa C2 và C5
  assert.equal(dungTruoc(bac, c5, P), true);
  assert.equal(dungTruoc(bac, c2, P), false);
});

test('đèn gắn trên vách ẩn cùng vách (ART-68)', async () => {
  const { lopHien } = await import('../src/render/phong.mjs');
  const chan = [[8, 4], [8.5, 8]];
  const lop = [
    { name: 'C1|L1|032|PH-C1_ngang-cua', room: { id: 'C1', lop: 'L1', foot: chan, show: 'own', shared: 'C2' } },
    { name: 'C1|sang|004|Đèn và màn ngang-cua', room: { id: 'C1', lop: 'sang' } },
    { name: 'C1|sang|000|Đèn chân vách và nắng ngoài cửa', room: { id: 'C1', lop: 'sang' } },
  ];
  assert.equal(lopHien(lop, 'C1', []).length, 3);
  assert.deepEqual(lopHien(lop, 'C2', []).map((e) => e.name), ['C1|sang|000|Đèn chân vách và nắng ngoài cửa']);
});
