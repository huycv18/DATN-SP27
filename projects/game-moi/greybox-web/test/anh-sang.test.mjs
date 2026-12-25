// Khối sáng tối và bóng đổ (GD-120, bản thử). Chỉ kiểm phần tính, hình thì soi ảnh.
import { test, assert, gan, docJson } from './khung.mjs';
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
    const ds = den.filter((d) => d.SceneLightID === n.SceneLightID && !['Flash', 'FarFlash'].includes(d.FlickerKind)); // chớp tắt hẳn lúc nghỉ nên không tính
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

test('các kiểu đèn: đúng mức, lệch pha nhau, chập không quá ba lần mỗi giây, nguồn chính không tắt hẳn', () => {
  const so = Object.fromEntries(bang('LightFlicker').map((f) => [f.FlickerKind, f]));
  const doc = (id, kieu, chinh = false) => Array.from({ length: 6000 }, (_, i) => mucSong({ id, kieu, chinh }, so[kieu], i / 50));
  for (const [kieu, s] of Object.entries(so)) {
    const k = doc('a', kieu).map((v) => v.k);
    assert.ok(k.every((v) => v >= 0 && v <= 1), kieu);
    if (!['Flicker', 'Screen', 'Flash', 'FarFlash'].includes(kieu)) assert.ok(Math.min(...k) >= Number(s.LevelMin) - 1e-9 && Math.max(...k) <= Number(s.LevelMax) + 1e-9, kieu);
    if (kieu !== 'Static') assert.ok(doc('b', kieu).some((v, i) => Math.abs(v.k - k[i]) > 0.02), `${kieu}: hai đèn phải lệch nhau`);
  }
  for (const id of ['a', 'b', 'c', 'd']) {
    const k = doc(id, 'Flicker', true).map((v) => v.k);
    assert.ok(Math.min(...k) >= 0.35, 'nguồn chính');
    const tat = k.flatMap((v, i) => (i && v < 0.9 && k[i - 1] >= 0.9 ? [i / 50] : []));
    assert.ok(tat.length > 10 && tat.every((t) => tat.filter((u) => u >= t && u < t + 1).length <= 3), `${id}: ${tat.length} lần chập`);
    assert.ok(k.filter((v) => v < 0.9).length / k.length < 0.25, 'phần lớn thời gian vẫn sáng ổn');
  }
});

// Lần sáng tối đột ngột trên cả khung: đèn chập thì tính lúc tắt, chớp thì tính lúc lóe. Nhiều nguồn đổi cùng lúc tính là một.
function demChop(a, id, canh, giay, cam, tu = 0) {
  const cu = new Map();
  const luc = [];
  for (let t = tu; t < tu + giay; t += 1 / 50) {
    const n = a.chon(id, canh, t, { cam, dem: 1 });
    let co = false;
    for (const d of [...n.den, ...n.xa]) {
      const [k0, chop] = [cu.get(d.id) ?? (['Flash', 'FarFlash'].includes(d.kieu) ? 0 : d.k), ['Flash', 'FarFlash'].includes(d.kieu)];
      if (chop ? d.k > k0 + 0.1 : d.k < k0 - 0.11) co = true;
      cu.set(d.id, d.k);
    }
    for (const ma of cu.keys()) if (![...n.den, ...n.xa].some((d) => d.id === ma)) cu.set(ma, 0); // chớp xa đang nghỉ
    if (co && !(t - luc.at(-1) < 0.05)) luc.push(t);
  }
  return { luc, nhieu: Math.max(0, ...luc.map((t) => luc.filter((u) => u >= t && u < t + 1 - 1e-6).length)) };
}

test('an toàn mắt: cả khung không quá ba lần sáng tối mỗi giây ở mọi nơi, kể cả khi nhồi đầy đèn chập và chớp (GD-126)', () => {
  const [noi, den, sac] = [bang('SceneLight'), bang('LightSource'), bang('LightFlicker')];
  const may = (LightSource, them = {}) => createAnhSang({ g: null, ctx: { render: {}, c1: { SceneLight: noi, LightSource, LightFlicker: sac }, ...them }, makeCanvas: null, itNhay: () => false });
  for (const n of noi) {
    const { nhieu } = demChop(may(den), n.SceneLightID, 'x', 30);
    assert.ok(nhieu <= 3, `${n.SceneLightID}: ${nhieu} lần trong một giây`);
  }
  // Sáu hạt giống, mỗi lần tám đèn chập, sáu chỗ chớp, hai chớp xa cùng một chỗ.
  let tong = 0;
  for (let hat = 0; hat < 6; hat++) {
    const mau = den.find((d) => d.SceneLightID === 'KH05-hong');
    const dong = (ma, kieu, so) => Array.from({ length: so }, (_, i) => ({ ...mau, LightSourceID: `${ma}-${hat}-${i}`, FlickerKind: kieu, Layer: kieu === 'FarFlash' ? 'L3' : null }));
    const a = may([...dong('chap', 'Flicker', 8), ...dong('chop', 'Flash', 6), ...dong('xa', 'FarFlash', 2), ...dong('man', 'Screen', 3)]);
    const { luc, nhieu } = demChop(a, 'KH05-hong', 'x', 60);
    assert.ok(nhieu <= 3, `hạt ${hat}: ${nhieu} lần trong một giây`);
    tong += luc.length;
  }
  assert.ok(tong / 360 > 0.8, `nhồi đầy thì vẫn phải thấy chớp, đang ${(tong / 360).toFixed(2)} lần mỗi giây`);
  // Neo Scrapmaw rạn cả ba.
  const anchors = den.filter((d) => d.SceneLightID === 'C6' && d.Follow && d.Follow !== 'CORE').map((d) => ({ id: d.Follow }));
  const boss = may(den, { boss: { state: 'p1', anchors }, creatures: anchors.map((v) => ({ id: `BS-1:${v.id}`, hp: 1, maxHp: 10 })) });
  const kq = demChop(boss, 'C6', 'x', 40);
  assert.ok(kq.luc.length > 10 && kq.nhieu <= 3, `Scrapmaw: ${kq.luc.length} lần, nhiều nhất ${kq.nhieu}`);
  // Vừa sửa xong phòng: đèn bật lần lượt.
  const sua = may(den);
  sua.chon('HUB-hong', 'x', 0);
  assert.ok(demChop(sua, 'HUB-da-sua', 'x', 4, undefined, 0.05).nhieu <= 3, 'lúc đèn bật lên');
});

test('viền chớp xa: chỉ nhớ hình khi có chớp ở lớp sâu hơn, vẽ xong trả g về như cũ, hết khung thì quên (GD-126)', () => {
  const goi = [];
  const gia = (ten) => new Proxy({ canvas: { width: 192, height: 108 }, globalAlpha: 1, globalCompositeOperation: 'source-over' }, {
    get: (o, k) => (k in o ? o[k] : k === 'getTransform' ? () => 'm' : k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : (...v) => goi.push([ten, k, v[0]])),
    set: (o, k, v) => { o[k] = v; return true; },
  });
  const g = gia('chinh');
  let tam = 0;
  const makeCanvas = (width, height) => { const c = gia(`tam${++tam}`); c.canvas = { width, height, ten: `tam${tam}` }; return { getContext: () => c }; };
  const a = createAnhSang({ g, ctx: { render: {}, c1: {} }, makeCanvas, itNhay: () => false });
  const cam = { toScreen: () => ({ x: 96, y: 54 }), scale: () => 1 };
  const n = { xa: [{ x: 0, z: 0, tam: 9, k: 1, manh: 1, lop: 'L4' }] };
  const ve = () => { g.drawImage('anh', 0, 0); g.fill({}); };
  a.ghi({ xa: [] }, 'L2', ve);
  a.ghi({ xa: [{ lop: 'L2' }] }, 'L3', ve);
  a.vienXa(cam, n);
  assert.equal(tam, 0, 'không có chớp phía sau thì không tạo tấm nháp');
  const cu = g.drawImage;
  assert.throws(() => a.ghi(n, 'L2', () => { throw new Error('hỏng'); }), /hỏng/);
  assert.equal(String(g.drawImage), String(cu), 'vẽ hỏng vẫn trả hàm vẽ');
  a.ghi(n, 'L2', ve);
  goi.length = 0;
  a.vienXa(cam, n);
  assert.equal(goi.filter(([ten, k, v]) => ten === 'tam1' && k === 'drawImage' && v === 'anh').length, 1, 'vật đặc khoét vào khe hở');
  assert.equal(goi.filter(([ten, k]) => ten === 'chinh' && k === 'drawImage').length, 1, 'viền vẽ lên cảnh một lần');
  goi.length = 0;
  a.vienXa(cam, n);
  assert.equal(goi.length, 0, 'khung sau bắt đầu lại từ đầu');
});

test('chớp: tắt hẳn lúc nghỉ, lóe lại yếu hơn, hai chỗ cách nhau từ một giây, văng tia, giảm nhấp nháy thì không có (GD-126)', () => {
  const s = Object.fromEntries(bang('LightFlicker').map((f) => [f.FlickerKind, f]));
  const k = Array.from({ length: 6000 }, (_, i) => mucSong({ id: 'a', kieu: 'Flash' }, s.Flash, i / 50));
  assert.ok(k.filter((v) => v.k === 0).length / k.length > 0.7 && Math.max(...k.map((v) => v.k)) === 1);
  for (const v of k) if (v.nhip && !v.nhip.endsWith(':0')) assert.ok(v.k <= Number(s.Flash.LevelMax) + 1e-9, 'lóe lại yếu hơn');
  assert.ok(Number(s.Flash.BurstGap) >= 0.34 && Number(s.FarFlash.BurstGap) >= 0.34 && Number(s.Flicker.BurstGap) >= 0.34);
  // Ban đêm chớp xa dày gấp đôi.
  const dot = (dem) => new Set(Array.from({ length: 60000 }, (_, i) => mucSong({ id: 'x', kieu: 'FarFlash', dem }, s.FarFlash, i / 50)).filter((v) => v.k > 0).map((v) => v.nhip.split(':')[0])).size;
  gan(dot(1) / dot(0), 2, 0.1);
  // Mức đêm thật của game là 0,55: chớp xa vẫn dày gấp đôi, độ sáng như ban ngày (Art đặt ở Strength).
  const xa = bang('LightSource').find((d) => d.FlickerKind === 'FarFlash');
  const quet = (dem) => {
    const a = createAnhSang({ g: null, ctx: { render: {}, c1: { SceneLight: bang('SceneLight'), LightSource: [xa], LightFlicker: bang('LightFlicker') } }, makeCanvas: null, itNhay: () => false });
    let [so, dinh, cu] = [0, 0, 0];
    for (let t = 0; t < 1200; t += 0.02) { const [d] = a.chon(xa.SceneLightID, 'wake', t, { dem }).xa; if (d && d.k > 0.95 && cu <= 0.95) so++; cu = d?.k ?? 0; if (d) dinh = Math.max(dinh, d.manh * d.k); }
    return [so, dinh];
  };
  const [[soNgay, dinhNgay], [soDem, dinhDem]] = [quet(0), quet(0.55)];
  gan(soDem / soNgay, 2, 0.1);
  gan(dinhDem, dinhNgay, 1e-9);
  const mau = bang('LightSource').find((d) => d.SceneLightID === 'KH05-hong');
  const LightSource = [mau, ...['m', 'n', 'o', 'p'].map((ma, i) => ({ ...mau, LightSourceID: ma, X: i, FlickerKind: 'Flash' }))];
  const tia = [];
  const may = (yen) => createAnhSang({ g: null, ctx: { render: {}, events: { emit: (ten, o) => tia.push([ten, o.x]) }, c1: { SceneLight: bang('SceneLight'), LightSource, LightFlicker: bang('LightFlicker') } }, makeCanvas: null, itNhay: () => yen });
  const a = may(false);
  const dau = [];
  const cu = {};
  for (let t = 0; t < 90; t += 1 / 50) for (const d of a.chon('KH05-hong', 'x', t).den.filter((v) => v.kieu === 'Flash')) { if (d.k === 1 && !(cu[d.id] === 1)) dau.push([t, d.id]); cu[d.id] = d.k; }
  assert.ok(dau.length > 15, `${dau.length} đợt`);
  for (let i = 1; i < dau.length; i++) assert.ok(dau[i][0] - dau[i - 1][0] >= 1 - 1e-6 || dau[i][1] === dau[i - 1][1], 'hai chỗ chớp sát nhau');
  assert.ok(tia.length >= dau.length * 3);
  // Đèn gắn lớp sâu thì tia lửa văng đúng chỗ đèn đang hiện, không ở tọa độ gốc.
  const ngoai = bang('LightSource').find((d) => d.FlickerKind === 'Flash' && d.Layer);
  const noiTia = [];
  const c = createAnhSang({ g: null, ctx: { render: {}, data: docJson('../ban-giao/greybox-web/greybox-map.json'), params: {}, events: { emit: (ten, o) => noiTia.push(o) }, c1: { SceneLight: bang('SceneLight'), LightSource: [ngoai], LightFlicker: bang('LightFlicker') } }, makeCanvas: null, itNhay: () => false });
  let den;
  const cam = { x: Number(ngoai.X) + 6, z: Number(ngoai.Z) - 4 };
  for (let t = 0; t < 30 && !noiTia.length; t += 0.02) [den] = c.chon(ngoai.SceneLightID, 'wake', t, { cam }).den;
  assert.ok(Math.hypot(den.x - Number(ngoai.X), den.z - Number(ngoai.Z)) > 0.1, 'đèn phải trôi theo lớp');
  assert.deepEqual([noiTia[0].x, noiTia[0].z], [den.x, den.z]);
  const b = may(true);
  for (let t = 0; t < 30; t += 0.05) assert.ok(b.chon('KH05-hong', 'x', t).den.every((d) => (d.kieu === 'Flash' ? d.k === 0 : d.k === 1)), 'giảm nhấp nháy');
});
