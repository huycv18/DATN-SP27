// Sinh vật cắt bộ phận có khớp (GD-149).
import { readFileSync, existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { DANG, LE, SO_CANVAS, SO_KHUNG, createKhop, dangKhop, dangTrum, ghepKhop, gocCua, gocKhung, noiDang, themGoc, tron } from '../src/render/khop.mjs';
import { readImage } from '../src/render/anh.mjs';

const WEB = new URL('../', import.meta.url);
const doc = (f) => JSON.parse(readFileSync(new URL(f, WEB), 'utf8'));
const BANG = doc('anh/bang-anh.json').images;
const rigCua = (ma) => doc(`anh/${BANG[ma.startsWith('BS-1') ? `BS-1_${ma.slice(-2)}` : `${ma}_drift`].khop}`);
const ctxGia = () => {
  const ra = [];
  const c = new Proxy({}, { get: (_, ten) => (...a) => ra.push([ten, ...a]), set: () => true });
  return { c, ra };
};

test('khớp: mọi dáng chỉ gọi bộ phận có thật và nằm lệch góc an toàn của Art không quá 8 độ', () => {
  for (const [ma, ds] of Object.entries(DANG)) {
    const rig = rigCua(ma);
    assert.ok(existsSync(new URL(`anh/${rig.anh}`, WEB)), rig.anh);
    const bp = new Map(rig.boPhan.map((b) => [b.ten, b]));
    for (const [dang, d] of Object.entries(ds)) {
      if (['bung', 'ru'].includes(dang) || /^(vo|noi)T?$/.test(dang)) continue; // vỡ tổ và chết cho quá tầm khớp
      for (let i = 0; i < SO_KHUNG; i += 0.125) {
        for (const [ten, so] of Object.entries(gocKhung(d, i))) {
          const b = bp.get(ten);
          assert.ok(b, `${ma} ${dang}: không có ${ten}`);
          if (b.doan) { // dải uốn: mỗi khúc một góc
            assert.equal(so.length, b.doan, `${ma} ${dang} ${ten}`);
            for (const g of so) assert.ok(g >= b.goc[0] - 8 && g <= b.goc[1] + 8, `${ma} ${dang} ${ten}: ${g}`);
            continue;
          }
          const [goc, co] = so;
          assert.ok(goc >= b.goc[0] - 8 && goc <= b.goc[1] + 8, `${ma} ${dang} ${ten}: ${goc}`);
          const c = Math.abs(co); // co âm là lật: đầu và vỏ Scrapmaw
          assert.ok(c >= 0.42 - 1e-9 && c <= 1.15 + 1e-9, `${ma} ${dang} ${ten}: co ${co}`);
          assert.equal(Math.sign(co), Math.sign(gocKhung(d, 0)[ten]?.[1] ?? 1), `${ma} ${dang} ${ten}: đổi mặt giữa dáng thì bẹp`);
        }
      }
    }
  }
});

test('khớp: khung 0 là dáng mốc đầu, góc 0 thì ráp đúng chỗ theo thứ tự z', () => {
  assert.deepEqual(gocKhung(DANG['DL-G01'].troi, 0).canhTruocP, [-22, 0.52, 0, 0]);
  const rig = rigCua('DL-G01');
  const { c, ra } = ctxGia();
  ghepKhop(c, rig, 'anh', {});
  assert.ok(ra.filter((x) => x[0] === 'rotate').every((x) => Math.abs(x[1]) === 0));
  const ve = ra.filter((x) => x[0] === 'drawImage');
  assert.deepEqual(ve.map((x) => x.slice(2)), [...rig.boPhan].sort((a, b) => a.z - b.z).map((b) => [...b.o, ...b.dat, b.o[2], b.o[3]]));
});

test('khớp: bộ phận co gần hết thì không vẽ, khỏi còn một vạch', () => {
  const { c, ra } = ctxGia();
  const rig = rigCua('DL-G01');
  ghepKhop(c, rig, 'anh', { [rig.boPhan[0].ten]: [0, 0.01, 0, 0] });
  assert.equal(ra.filter((x) => x[0] === 'drawImage').length, rig.boPhan.length - 1);
});

test('khớp: gọi mỗi khung màn thì ghép lại mỗi lần trên canvas riêng của con đó, khung vẽ nới đều để hình không xê', () => {
  const rig = rigCua('DL-G01');
  let dung = 0;
  let ve = 0;
  const khop = createKhop((w, h) => { dung += 1; return { width: w, height: h, getContext: () => new Proxy({}, { get: (_, ten) => () => { if (ten === 'drawImage') ve += 1; }, set: () => true }) }; });
  const entry = { khop: rig, khopAnh: 'anh', pxPerU: 216 };
  const box = { x0: 10, y0: 20, x1: 154, y1: 148 };
  const a = khop.song(entry, 'DL-G01', 'troi', 0, box, { khoa: 'c1' });
  const motLan = ve;
  assert.equal(khop.song(entry, 'DL-G01', 'troi', 1 / 33, box, { khoa: 'c1' }).img, a.img);
  assert.deepEqual([dung, ve], [1, 2 * motLan]);
  assert.ok(a.img.song);
  assert.deepEqual([a.img.width, a.img.height], [144 + 2 * LE, 128 + 2 * LE]);
  assert.deepEqual(a.box, { x0: 10 - LE, y0: 20 - LE, x1: 154 + LE, y1: 148 + LE });
  assert.notEqual(khop.song(entry, 'DL-G01', 'troi', 0, box, { khoa: 'c2' }).img, a.img);
  for (let i = 0; i < SO_CANVAS; i++) khop.song(entry, 'DL-G01', 'troi', 0, box, { khoa: `them${i}` });
  assert.notEqual(khop.song(entry, 'DL-G01', 'troi', 0, box, { khoa: 'c1' }).img, a.img, 'con lâu không vẽ nhất đã bị bỏ');
});

// GD-162: chống tái phạm "Driftlife giật".
const LOAI = ['DL-G01', 'DL-G02', 'DL-G04', 'DL-G05'];
const soGoc = (goc) => Object.entries(goc).flatMap(([ten, v]) => (ten.endsWith('Dai') ? v.map((g, i) => [`${ten}${i}`, g]) : [[ten, v[0]]]));

test('khớp trôi: mỗi khung màn 60 Hz góc đều đổi', () => {
  for (const ma of LOAI) {
    const n = Math.round(DANG[ma].troi.giay * 60);
    const tai = (f) => soGoc(gocCua(ma, 'troi', 0.0137 + f / (DANG[ma].troi.giay * 60))); // lệch pha như mỗi con trong game
    let truoc = tai(0);
    for (let f = 1; f <= n; f++) {
      const nay = tai(f);
      assert.ok(nay.some(([, g], i) => Math.abs(g - truoc[i][1]) > 1e-6), `${ma} khung ${f} đứng im`);
      truoc = nay;
    }
  }
});

// Tốc độ góc của từng bộ phận quanh chỗ i (đơn vị gocKhung) của dáng trôi.
const tocTroi = (ma, i) => {
  const tai = (j) => soGoc(gocKhung(DANG[ma].troi, ((j % SO_KHUNG) + SO_KHUNG) % SO_KHUNG));
  const [a, b] = [tai(i - 1e-4), tai(i + 1e-4)];
  return new Map(a.map(([ten, g], n) => [ten, Math.abs(b[n][1] - g) / 2e-4]));
};
const nhanhNhat = (ma, ten) => Math.max(...Array.from({ length: 480 }, (_, j) => tocTroi(ma, (j / 480) * SO_KHUNG + 2e-4).get(ten)));

test('khớp trôi: qua mốc giữa (dáng nghỉ) không khựng, tốc độ còn ít nhất nửa lúc nhanh nhất của cú quạt', () => {
  for (const ma of ['DL-G01', 'DL-G02', 'DL-G04']) { // vòng bốn mốc, hai mốc dáng nghỉ xen giữa hai đầu hành trình
    const { moc } = DANG[ma].troi;
    const giua = [0, 1, 2, 3].filter((m) => !Object.keys(moc[m]).length);
    assert.equal(giua.length, 2, ma);
    for (const m of giua) {
      for (const [ten, v] of tocTroi(ma, (m * SO_KHUNG) / 4)) {
        const max = nhanhNhat(ma, ten);
        if (max > 0) assert.ok(v >= 0.5 * max, `${ma} ${ten} mốc ${m}: ${(v / max).toFixed(2)}`);
      }
    }
  }
});

test('khớp trôi Arc Eel: sóng chạy dọc thân, không mốc nào cả thân cùng đứng lại', () => {
  const tren = (i) => Math.max(...tocTroi('DL-G05', i).values());
  const max = Math.max(...Array.from({ length: 480 }, (_, j) => tren((j / 480) * SO_KHUNG + 2e-4)));
  for (let m = 0; m < 4; m++) assert.ok(tren((m * SO_KHUNG) / 4) >= 0.4 * max, `mốc ${m}: ${(tren((m * SO_KHUNG) / 4) / max).toFixed(2)}`);
});

test('khớp: ghép mỗi khung một con không quá 60 lượt vẽ, kể cả con có dải uốn', () => {
  for (const ma of LOAI) {
    const { c, ra } = ctxGia();
    ghepKhop(c, rigCua(ma), 'anh', {}, { vien: 'vien' });
    const n = ra.filter((x) => x[0] === 'drawImage').length;
    assert.ok(n <= 60, `${ma}: ${n} lượt`);
  }
});

test('khớp: dải uốn vẫn vẽ khi góc khúc đi qua 0', () => {
  for (const ma of ['DL-G02', 'DL-G05']) {
    const rig = rigCua(ma);
    const dai = rig.boPhan.filter((b) => b.doan);
    const dem = (goc) => { const { c, ra } = ctxGia(); ghepKhop(c, rig, 'anh', goc); return ra.filter((x) => x[0] === 'drawImage').length; };
    assert.ok(dai.length);
    assert.equal(dem(Object.fromEntries(dai.map((b) => [b.ten, Array(b.doan).fill(0)]))), dem({}), ma);
  }
});

test('khớp: đòn, lấy đà, trúng đòn vẫn dừng ở từng dáng mốc như cũ', () => {
  for (const [ma, ds] of Object.entries(DANG)) {
    for (const [dang, d] of Object.entries(ds).filter(([, v]) => (v.motLan || v.tienDo) && v.moc.length > 1)) {
      for (let m = 0; m < d.moc.length; m++) {
        const i = (m * SO_KHUNG) / d.moc.length;
        const [a, b] = [i, i + 1e-4].map((j) => soGoc(gocKhung(d, j)));
        for (let n = 0; n < a.length; n++) assert.ok(Math.abs(b[n][1] - a[n][1]) / 1e-4 < 0.05, `${ma} ${dang} ${a[n][0]} mốc ${m}`);
      }
    }
  }
});

test('khớp: dáng theo trạng thái, bảng hình mang ảnh gom theo tấm nghỉ', () => {
  assert.deepEqual(['drift', 'alert', 'flee', 'held', 'stasis'].map((s) => dangKhop('DL-G01', s, false)), ['troi', 'canhGiac', 'hoang', 'hoang', 'te']);
  assert.equal(dangKhop('DL-G01', 'drift', true), 'trung');
  assert.equal(dangKhop('DL-G01', 'stasis', true), 'te');
  assert.deepEqual(['telegraph', 'active', 'recover'].map((p) => dangKhop('DL-G04', 'attack', false, p)), ['bao', 'danh', 'canhGiac']);
  assert.equal(dangKhop('DL-G01', 'attack', false, 'telegraph'), 'canhGiac', 'con không có dáng đòn');
  const raw = { ...BANG['DL-G01_drift'], khop: rigCua('DL-G01') };
  assert.equal(readImage(raw).files.khopAnh, 'sinh-vat/DL-G01.webp');
  assert.deepEqual(Object.keys(readImage(BANG['DL-G01_drift']).files), ['file'], 'chưa thay bảng thì là hình tĩnh');
});

test('khớp: ảnh viền vẽ trước, đòn đổi màu càng', () => {
  const rig = rigCua('DL-G04');
  const { c, ra } = ctxGia();
  ghepKhop(c, rig, 'anh', {}, { vien: 'vien', nhuom: (b) => (b.ten === 'cangGan' ? 'cam' : null) });
  const ve = ra.filter((x) => x[0] === 'drawImage').map((x) => x[1]);
  const n = rig.boPhan.filter((b) => !b.an).length;
  assert.deepEqual([ve.length, ve.slice(0, n).every((x) => x === 'vien'), ve.slice(n).filter((x) => x === 'cam').length], [2 * n, true, 1]);
});

test('khớp Scrapmaw: dáng theo pha, hướng và đòn. Lõi chỉ hiện khi vỏ mở', () => {
  const p1 = (don, o) => dangTrum({ state: 'p1' }, don, o).join(' ');
  assert.equal(p1(null), 'BS-1-p1 troi');
  assert.equal(p1({ phase: 'telegraph' }, { trai: true }), 'BS-1-p1 baoT');
  assert.equal(p1({ phase: 'active' }), 'BS-1-p1 danh');
  assert.equal(p1(null, { trung: true, trai: true }), 'BS-1-p1 trung');
  // Đổi sang trái: thu bẹp mặt cũ (phải) rồi mặt mới (trái), xong mới vào dáng.
  assert.equal(p1(null, { trai: true, quay: 0.05 }), 'BS-1-p1 quay');
  assert.equal(p1(null, { trai: true, quay: 0.12 }), 'BS-1-p1 quayT');
  assert.equal(p1(null, { trai: true, quay: 0.2 }), 'BS-1-p1 troiT');
  assert.deepEqual(dangTrum({ state: 'p2', exposed: true }, { phase: 'active' }), ['BS-1-p2', 'mo']);
  assert.deepEqual(dangTrum({ state: 'p2', staggered: true, exposed: true }, null), ['BS-1-p2', 'mo']);
  assert.deepEqual(dangTrum({ state: 'p2', staggered: true, exposed: true }, null, { vuaDam: true }), ['BS-1-p2', 'khung']);
  for (const ma of ['BS-1-p1', 'BS-1-p2']) {
    const rig = rigCua(ma);
    for (const [dang, d] of Object.entries(DANG[ma])) for (const ten of d.hien ?? []) assert.ok(rig.boPhan.find((b) => b.ten === ten)?.an, `${dang} ${ten}`);
  }
});

test('nối dáng: bắt đầu từ góc đang vẽ, hết giờ mới vào dáng mới, lõi còn hiện tới khi vỏ khép xong', () => {
  const nho = {};
  assert.equal(noiDang(nho, 'BS-1-p2', 'mo', 0, 0), null);
  const dau = noiDang(nho, 'BS-1-p2', 'troi', 0, 1);
  assert.deepEqual(dau.voT, gocCua('BS-1-p2', 'mo', 0).voT);
  assert.ok(nho.hien.includes('loi'));
  const giua = noiDang(nho, 'BS-1-p2', 'troi', 0, 1.06).voT[1];
  assert.ok(giua > -0.75 && giua < 1, `vỏ đi qua giữa: ${giua}`);
  assert.equal(noiDang(nho, 'BS-1-p2', 'troi', 0, 1.2), null);
  assert.ok(!nho.hien?.includes('loi'));
});

test('nối dáng: đầu quay mặt thì độ co nhảy thẳng, góc vẫn trộn. Lấy đà cúi sâu dần, thở cộng lên mọi dáng', () => {
  const [a, b] = [{ dau: [0, 1, 0, 0] }, { dau: [10, -1, 0, 0] }];
  assert.deepEqual(tron(a, b, 0.5).dau, [5, -1, 0, 0]);
  const y = [0, 0.5, 1].map((p) => gocCua('BS-1-p1', 'bao', p).dau[3]);
  assert.ok(y[0] < y[1] && y[1] < y[2], y.join());
  assert.notEqual(themGoc(gocCua('BS-1-p1', 'bao', 1), 'BS-1-p1', { tho: 1 }).dau[3], y[2]);
});

test('vỡ tổ và chết: theo giờ GDM chốt, dùng bộ phận hai pha, chết 1,5 giây', () => {
  const trum = (state, doi, them) => dangTrum({ state }, null, { doi, ...them }).join(' ');
  assert.deepEqual([0, 0.8, 1.25, 1.9].map((s) => trum('transition', s)), ['BS-1-p1 vo', 'BS-1-p1 noi', 'BS-1-p2 gam', 'BS-1-p2 troi']);
  assert.equal(trum('transition', 1.25, { tam: 'p1', trai: true }), 'BS-1-p1 noiT');
  assert.deepEqual([0, 0.4, 1].map((s) => trum('dead', s)), ['BS-1-p2 sung', 'BS-1-p2 bung', 'BS-1-p2 ru']);
  const [som, cuoi] = [gocCua('BS-1-p2', 'ru', 0.25), gocCua('BS-1-p2', 'ru', 1)];
  assert.ok(som.dau[0] > 20 && som.duoi3[0] < 0 && cuoi.duoi3[0] > 0, 'đầu rũ trước, đuôi rũ sau');
  assert.ok(gocCua('BS-1-p1', 'noi', 1).loi[1] < 0.05, 'thân nới thì lõi trong tấm co mất');
  for (const [ma, dang] of [['BS-1-p1', 'vo'], ['BS-1-p1', 'noiT']]) {
    const ten = new Set(rigCua(ma).boPhan.map((b) => b.ten));
    for (const bp of Object.keys(gocCua(ma, dang, 1)).filter((k) => !k.endsWith('Dai'))) assert.ok(ten.has(bp), `${ma} ${dang}: không có ${bp}`);
  }
});
