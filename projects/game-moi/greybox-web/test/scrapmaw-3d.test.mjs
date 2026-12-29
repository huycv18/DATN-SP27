// Khối thô Scrapmaw 3D (GD-163): trần tam giác, vỏ viền không lộn mặt, cổ và xúc tu nối đúng chỗ ở mọi hướng.
import { test, assert } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { taoKhoi, duongCo, duongXucTu, SO } from '../src/trum-3d/khoi.mjs';

const NEO = [{ id: 'NEO-N', x: 0, z: 6, h: 1.35 }, { id: 'NEO-S', x: 0, z: -6, h: 1.35 }, { id: 'NEO-E', x: 8, z: 0, h: 1.35 }];

test('Khối thô không quá 15 nghìn tam giác kể cả vỏ viền, và mặt quay ra ngoài', () => {
  const k = taoKhoi(T, taoDoNghe(T));
  k.datNeo(NEO);
  k.datDau(1);
  const n = k.tamGiac();
  console.log(`            ${n} tam giác`);
  assert.ok(n <= 15000, `${n}`);
  const [a, b, c, na] = [0, 1, 2, 3].map(() => new T.Vector3());
  k.goc.traverse((m) => {
    const g = m.geometry;
    if (!g?.attributes.mau) return;
    let [sai, tong] = [0, 0];
    for (let i = 0; i < g.index.count; i += 3) {
      const [p, q, r] = [0, 1, 2].map((j) => g.index.getX(i + j));
      a.fromBufferAttribute(g.attributes.position, p); b.fromBufferAttribute(g.attributes.position, q); c.fromBufferAttribute(g.attributes.position, r);
      const mat = b.sub(a).cross(c.sub(a));
      if (mat.length() < 1e-7) continue;
      na.set(0, 0, 0);
      for (const v of [p, q, r]) na.add(a.fromBufferAttribute(g.attributes.normal, v));
      tong++;
      if (mat.dot(na) < 0) sai++;
    }
    assert.ok(sai <= tong * 0.01, `${sai} trên ${tong} mặt lộn`);
  });
});

test('Đầu quay đủ vòng: gốc cổ luôn cắm trong vòng quấn, ngọn cổ ở trên trụ', () => {
  for (let d = 0; d < 360; d += 15) {
    const g = (d * Math.PI) / 180;
    const ds = duongCo(g);
    const [x, , z] = ds.at(-1);
    assert.ok(Math.hypot(x, z) < 0.5, 'ngọn cổ ở trên trụ');
    const [t, , n] = ds[1];
    assert.ok(t * Math.cos(g) + n * Math.sin(g) > 1, 'cuộn trên trượt theo hướng nhìn');
    assert.ok(Math.abs(Math.hypot(ds[0][0], ds[0][2]) - SO.vong.R) < 0.1, 'gốc cổ nằm trong vòng quấn');
  }
});

test('Xúc tu đi từ trong thân tới tâm tấm neo và võng ở giữa', () => {
  for (const n of NEO) {
    const ds = duongXucTu(n);
    assert.ok(Math.hypot(ds[0][0], ds[0][2]) < SO.vong.R + SO.vong.r);
    assert.ok(Math.hypot(ds.at(-1)[0] - n.x, ds.at(-1)[1] - n.h, ds.at(-1)[2] - n.z) < 1e-9);
    assert.ok(ds[3][1] < (ds[0][1] + ds.at(-1)[1]) / 2 - 0.2);
    assert.ok(Math.min(...ds.map((q) => q[1] - q[3])) > 0, 'không chìm xuống sàn');
  }
});
