// Khối thô Scrapmaw 3D (GD-163): trần tam giác, mặt không lộn, thân theo số đo của Art, đầu quay đủ vòng không giật, mẫu không lọt vào mã chung.
import { readdirSync, readFileSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { taoKhoi, duongThan, gocXucTu, vongXucTu, DAI_THAN, NHOM, SO } from '../src/trum-3d/khoi.mjs';

const NEO = [{ id: 'NEO-N', x: 0, z: 6, h: 1.3 }, { id: 'NEO-S', x: 0, z: -6, h: 1.3 }, { id: 'NEO-E', x: 8, z: 0, h: 1.3 }];
const RA_CAMERA = (-135 * Math.PI) / 180;

test('Khối thô không quá 18 nghìn tam giác kể cả vỏ viền, mặt quay ra ngoài ở mọi hướng nhìn, đỉnh nào cũng có nhóm', () => {
  const k = taoKhoi(T, taoDoNghe(T));
  const [a, b, c, na] = [0, 1, 2, 3].map(() => new T.Vector3());
  for (let d = 0; d < 360; d += 30) {
    k.dat({ neo: NEO, nhin: RA_CAMERA + (d * Math.PI) / 180, tho: d / 40 });
    k.goc.traverse((m) => {
      const g = m.geometry;
      if (!g?.attributes.mau) return;
      let [sai, tong] = [0, 0];
      for (let i = 0; i < g.index.count; i += 3) {
        const v = [0, 1, 2].map((j) => g.index.getX(i + j));
        a.fromBufferAttribute(g.attributes.position, v[0]); b.fromBufferAttribute(g.attributes.position, v[1]); c.fromBufferAttribute(g.attributes.position, v[2]);
        const mat = b.sub(a).cross(c.sub(a));
        assert.ok(Number.isFinite(mat.length()));
        if (mat.length() < 1e-7) continue;
        na.set(0, 0, 0);
        for (const q of v) na.add(a.fromBufferAttribute(g.attributes.normal, q));
        tong++;
        if (mat.dot(na) < 0) sai++;
      }
      assert.ok(sai <= tong * 0.02, `hướng ${d}: ${sai} trên ${tong} mặt lộn, nhóm ${NHOM[g.attributes.nhom.getX(0)]}`);
      for (let i = 0; i < g.attributes.nhom.count; i++) assert.ok(g.attributes.nhom.getX(i) >= 0);
    });
  }
  const n = k.tamGiac();
  console.log(`            ${n} tam giác`);
  assert.ok(n <= 18000, `${n}`);
});

test('Lúc nghỉ thân đi đúng 15 mốc của Art, to hơn 1,15 lần', () => {
  assert.ok(Math.abs(DAI_THAN - 14.4 * 1.15) < 0.15, `${DAI_THAN}`);
  const duong = duongThan(0, 0);
  for (const m of SO.than) {
    let gan = 9;
    for (let v = 0; v <= 1; v += 0.002) { const q = duong(v); gan = Math.min(gan, Math.hypot(...[0, 1, 2].map((i) => q[i] - 1.15 * m[i]))); }
    assert.ok(gan < 0.04, `${m}: ${gan}`);
  }
});

test('Đầu quay đủ vòng: khúc dưới chỉ trượt khi lệch quá 60 độ, gốc xúc tu trượt liền', () => {
  const k = taoKhoi(T, taoDoNghe(T));
  const dau = k.dat({ neo: [], nhin: RA_CAMERA });
  const mot = k.dat({ neo: [], nhin: RA_CAMERA + 1 });
  assert.ok(Math.abs(mot.gDuoi - dau.gDuoi) < 1e-9, 'lệch 57 độ thì đuôi đứng yên');
  let truoc = null;
  for (let d = 0; d <= 720; d += 1) {
    const { gDuoi, gDau } = k.dat({ neo: [], nhin: RA_CAMERA + (d * Math.PI) / 180 });
    const lech = Math.atan2(Math.sin(gDau - gDuoi), Math.cos(gDau - gDuoi));
    const duong = duongThan(gDuoi + lech, gDuoi);
    const nay = NEO.map((n) => gocXucTu(duong, [n.x, n.z].map((v) => v / Math.hypot(n.x, n.z))));
    if (truoc) nay.forEach((q, i) => assert.ok(Math.hypot(...[0, 1, 2].map((j) => q[j] - truoc[i][j])) < 0.35, `${NEO[i].id} nhảy ở ${d} độ`));
    truoc = nay;
  }
});

test('Xúc tu loe ra ở gốc, thon về neo, võng ở giữa và không chạm sàn', () => {
  const duong = duongThan(-Math.PI / 4, -Math.PI / 4);
  for (const n of NEO) {
    const ds = vongXucTu(duong, n);
    const cuoi = ds.at(-1);
    assert.ok(Math.hypot(cuoi.p[0] - n.x, cuoi.p[1] - n.h, cuoi.p[2] - n.z) < 1e-9);
    assert.ok(ds[0].r > 0.5 && Math.abs(cuoi.r - SO.xucTu.ngon) < 1e-9 && ds[0].r > 2 * cuoi.r);
    assert.ok(Math.min(...ds.slice(3).map((q) => q.p[1] - q.r)) > -0.1, n.id);
  }
});

test('Mã chung không import tĩnh tới mẫu Scrapmaw 3D', () => {
  const src = new URL('../src/', import.meta.url);
  for (const f of readdirSync(src, { recursive: true }).map((p) => p.replaceAll('\\', '/')).filter((p) => p.endsWith('.mjs') && !p.startsWith('trum-3d/'))) {
    assert.ok(!/^\s*(?:import|export)[^;(]*from\s*['"][^'"]*trum-3d/m.test(readFileSync(new URL(f, src), 'utf8')), f);
  }
});
