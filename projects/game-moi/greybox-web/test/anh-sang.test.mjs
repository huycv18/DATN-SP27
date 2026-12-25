// Khối sáng tối và bóng đổ (GD-120, bản thử). Chỉ kiểm phần tính, hình thì soi ảnh.
import { test, assert, gan } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { baoLoi, bongCua, createAnhSang, vatTron } from '../src/render/anh-sang.mjs';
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
  const ctx = { render: {}, c1: { SceneLight: noi, LightSource: den } };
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
  gan(di('C5', 'cinder', 10.05, 10.45).muc, 0.5, 0.01);
  assert.equal(a.chon('C5', 'cinder', 10.5).id, 'C6', 'vẫn giữ số của nơi vừa rời');
  assert.equal(di('C5', 'cinder', 10.55, 11), null);
  gan(di('C6', 'cinder', 11.05, 11.45).muc, 0.5, 0.01);
  assert.equal(a.chon('HUB-hong', 'tram', 11.5).muc, 1);
  datCaiDat({ chatLuong: 'nhe' });
  assert.equal(a.chon('HUB-hong', 'tram', 11.6), null, 'mức hình Nhẹ thì tắt');
  datCaiDat({ chatLuong: 'vua' });
  // Nguồn sáng tạm của hiệu ứng: bỏ cái đã tắt, giữ 8 cái mạnh nhất, có trần.
  assert.deepEqual(a.denTam(), []);
  ctx.render.denTam = [{ x: 0, z: 0, tam: 2, mau: '#FFE65A', manh: 0 }, ...Array.from({ length: 10 }, (_, i) => ({ x: i, z: 0, tam: 2, mau: '#FFE65A', manh: i + 1 }))];
  assert.deepEqual([a.denTam().length, a.denTam()[0].x, a.denTam()[0].manh, a.denTam()[0].mau], [8, 9, 2, [255, 230, 90]]);
});
