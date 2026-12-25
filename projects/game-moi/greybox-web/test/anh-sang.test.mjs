// Khối sáng tối và bóng đổ (GD-120, bản thử). Chỉ kiểm phần tính, hình thì soi ảnh.
import { test, assert, gan } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { baoLoi, bongCua, createAnhSang, mucSong, vatTron } from '../src/render/anh-sang.mjs';
import { datCaiDat } from '../src/data/cai-dat.mjs';
import { docCsv } from '../src/data/chuong-1.mjs';

const bang = (ten) => docCsv(readFileSync(new URL(`../../config/chuong-1/${ten}.csv`, import.meta.url), 'utf8'));

test('bóng ngược phía nguồn, càng xa nguồn càng nhạt, ngoài tầm thì không có', () => {
  const den = { x: 0, z: 0, tam: 6, bong: 0.8 };
  const [gan1, xa] = [bongCua({ x: 1, z: 0, h: 1 }, den), bongCua({ x: 4, z: 0, h: 1 }, den)];
  gan(gan1.huong[0], 1, 1e-9);
  assert.ok(gan1.dam > xa.dam && xa.dam > 0 && xa.dai > gan1.dai);
  assert.equal(bongCua({ x: 7, z: 0, h: 1 }, den), null);
  assert.ok(bongCua({ x: 4, z: 0, h: 9 }, den).dai <= 4.6, 'vật rất cao thì bóng có trần');
  assert.deepEqual(bongCua({ x: 4, z: 0, h: 1 }, { bong: 0.5 }, [0, 1]).huong, [0, 1], 'ngoài trời theo một hướng nắng');
});

test('bao lồi: bỏ điểm trong, giữ đủ góc', () => {
  assert.equal(baoLoi([[0, 0], [4, 0], [4, 4], [0, 4], [2, 2], [1, 3]]).length, 4);
  assert.equal(vatTron(0, 0, 1, 1).foot.length, 8);
});

test('bảng ánh sáng: mỗi nơi một nguồn chính có bóng hoặc một hướng nắng, tối đa bốn nguồn phụ, không nguồn đỏ, tắt thì không đổi gì', () => {
  const [noi, den] = [bang('SceneLight'), bang('LightSource')];
  for (const n of noi) {
    const ds = den.filter((d) => d.SceneLightID === n.SceneLightID);
    const nhom = ds.filter((d) => d.Note.startsWith('Nhóm lam nhạt')).length; // các màn hình cạnh nhau đọc thành một nguồn
    const nang = n.SunDirDeg !== null && n.SunDirDeg !== '';
    assert.ok(nang || ds.some((d) => Number(d.ShadowStrength) > 0.5), `${n.SceneLightID} thiếu nguồn chính`);
    assert.ok(ds.length - Math.max(0, nhom - 1) <= (nang ? 6 : 5), n.SceneLightID); // ngoài trời khung không thấy hết cùng lúc
    assert.ok(Number(n.Ambient) >= 0.38 && Number(n.OutsideAmbient) >= 0.3, `${n.SceneLightID}: chỗ tối vẫn phải đọc được nét`);
    for (const d of ds) { const [r, g, b] = [1, 3, 5].map((i) => parseInt(d.Color.slice(i, i + 2), 16)); assert.ok(!(r > 200 && g < 100 && b < 100), `${d.LightSourceID}: đỏ chỉ dành cho nguy hiểm`); }
  }
  assert.deepEqual(den.filter((d) => !noi.some((n) => n.SceneLightID === d.SceneLightID)), []);
  const ctx = { render: {}, c1: { SceneLight: noi, LightSource: den, LightFlicker: bang('LightFlicker') } };
  const a = createAnhSang({ g: null, ctx, makeCanvas: null, itNhay: () => true });
  ctx.render.anhSang = false;
  assert.equal(a.noi('C6'), null);
  assert.equal(a.chon('C6', 'x', 0), null);
  delete ctx.render.anhSang; // mặc định bật
  assert.equal(a.noi('C6').den.length, 4);
  assert.equal(a.noi('khong-co'), null);
  // Bước sang nơi chưa có ánh sáng thì mờ dần 0,9 giây, quay lại thì sáng dần. Đổi hẳn cảnh thì vào thẳng.
  const di = (id, canh, tu, den_) => { let ra; for (let t = tu; t <= den_ + 1e-9; t += 0.05) ra = a.chon(id, canh, t); return ra; };
  assert.equal(a.chon('C6', 'cinder', 10).muc, 1);
  gan(di('khong-co', 'cinder', 10.05, 10.45).muc, 0.5, 0.01);
  assert.equal(a.chon('khong-co', 'cinder', 10.5).id, 'C6', 'vẫn giữ số của nơi vừa rời');
  assert.equal(di(null, 'cinder', 10.55, 11), null);
  gan(di('C6', 'cinder', 11.05, 11.45).muc, 0.5, 0.01);
  // Giữa hai nơi cùng có ánh sáng thì tổng luôn đủ một phần, nền đi thẳng từ mức này sang mức kia.
  di('C6', 'cinder', 11.5, 12.5);
  let cu = a.chon('C6', 'cinder', 12.55).toi;
  for (let t = 12.6; t < 13.6; t += 0.05) {
    const n = a.chon('C2', 'cinder', t);
    gan(n.muc, 1, 1e-6);
    gan(n.ds.reduce((s, v) => s + v.phan, 0), 1, 1e-9);
    assert.ok(n.toi >= cu - 1e-9 && n.toi - cu < 0.01, 'không nhảy');
    cu = n.toi;
  }
  assert.deepEqual(a.chon('C2', 'cinder', 13.7).ds.map((s) => s.id), ['C2']);
  const giua = a.chon({ 'BEN-EMBER': 0.25, VG1: 0.75 }, 'wake', 20);
  gan(giua.phan('VG1'), 0.75, 1e-9);
  // Sửa xong trước mắt: đèn bật lần lượt trong 1,5 giây.
  assert.equal(a.chon('HUB-hong', 'tram', 21).muc, 1);
  a.chon('HUB-da-sua', 'tram', 21.05);
  const bat = (t) => di('HUB-da-sua', 'tram', 21.1, t).den.filter((d) => d.noi === 'HUB-da-sua' && d.k > 0.5).length;
  const [som, muon] = [bat(21.45), bat(22.6)];
  assert.ok(som > 0 && som < muon, `${som} rồi ${muon}`);
  assert.equal(muon, den.filter((d) => d.SceneLightID === 'HUB-da-sua').length);
  assert.deepEqual(a.chon('KH05-da-sua', 'tram', 30).ds.map((s) => s.id), ['KH05-da-sua'], 'bỏ vẽ lâu thì vào thẳng');
  datCaiDat({ chatLuong: 'nhe' });
  assert.equal(a.chon('HUB-hong', 'tram', 30.1), null, 'mức hình Nhẹ thì tắt');
  datCaiDat({ chatLuong: 'vua' });
  assert.deepEqual(noi.filter((n) => !a.noi(n.SceneLightID).den.some((d) => d.chinh)).map((n) => n.SceneLightID), [], 'nơi nào cũng có nguồn chính');
  // Kiểu đèn nào cũng có số, đèn ngoài trời ở lớp sâu có mốc để trôi theo.
  for (const d of den) { assert.ok(bang('LightFlicker').some((f) => f.FlickerKind === d.FlickerKind), `${d.LightSourceID}: ${d.FlickerKind}`); if (d.Layer) assert.ok(noi.find((n) => n.SceneLightID === d.SceneLightID).AnchorX !== null, d.LightSourceID); }
  // Nguồn sáng tạm của hiệu ứng: bỏ cái đã tắt, giữ 8 cái mạnh nhất, có trần.
  assert.deepEqual(a.denTam(), []);
  ctx.render.denTam = [{ x: 0, z: 0, tam: 2, mau: '#FFE65A', manh: 0 }, ...Array.from({ length: 10 }, (_, i) => ({ x: i, z: 0, tam: 2, mau: '#FFE65A', manh: i + 1 }))];
  assert.deepEqual([a.denTam().length, a.denTam()[0].x, a.denTam()[0].manh, a.denTam()[0].mau], [8, 9, 2, [255, 230, 90]]);
});

test('sáu kiểu đèn: đúng mức, lệch pha nhau, chập không quá ba lần mỗi giây, nguồn chính không tắt hẳn', () => {
  const so = Object.fromEntries(bang('LightFlicker').map((f) => [f.FlickerKind, f]));
  const doc = (id, kieu, chinh = false) => Array.from({ length: 6000 }, (_, i) => mucSong({ id, kieu, chinh }, so[kieu], i / 50));
  for (const [kieu, s] of Object.entries(so)) {
    const k = doc('a', kieu).map((v) => v.k);
    assert.ok(k.every((v) => v >= 0 && v <= 1), kieu);
    if (!['Flicker', 'Screen'].includes(kieu)) assert.ok(Math.min(...k) >= Number(s.LevelMin) - 1e-9 && Math.max(...k) <= Number(s.LevelMax) + 1e-9, kieu);
    if (kieu !== 'Static') assert.ok(doc('b', kieu).some((v, i) => Math.abs(v.k - k[i]) > 0.02), `${kieu}: hai đèn phải lệch nhau`);
  }
  for (const id of ['a', 'b', 'c', 'd']) {
    const k = doc(id, 'Flicker', true).map((v) => v.k);
    assert.ok(Math.min(...k) >= 0.35, 'nguồn chính');
    const tat = k.flatMap((v, i) => (i && v < 0.9 && k[i - 1] >= 0.9 ? [i / 50] : []));
    assert.ok(tat.length > 10 && tat.every((t) => tat.filter((u) => u >= t && u < t + 1).length <= 3), `${id}: ${tat.length} lần chập`);
    assert.ok(k.filter((v) => v < 0.9).length / k.length < 0.12, 'phần lớn thời gian vẫn sáng ổn');
  }
});
