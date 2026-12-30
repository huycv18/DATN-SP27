// GD-210: hình thay nét nháp được chọn đúng nấc và đúng trạng thái.
import assert from 'node:assert/strict';
import { test } from './khung.mjs';
import { taoKheNut } from '../src/render/song.mjs';
import { createCaptureHud } from '../src/render/bat.mjs';

const gia = (ve = []) => new Proxy({ canvas: { width: 1920 }, drawImage: (img) => ve.push(img) }, { get: (o, k) => (k in o ? o[k] : k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
const cam = { scale: () => 1, toScreen: (x, z) => ({ x: x * 108, y: z * 108 }) };

test('khe nứt: chưa mòn thì không vẽ, đổi nấc ở 5%, 40%, 75%, cắt trong hình đá', () => {
  const hoi = [];
  const ve = [];
  const canvas = () => ({ getContext: () => gia(ve) });
  const kheNut = taoKheNut(canvas, (ten) => (hoi.push(ten), ten), () => ({ img: 'da', dx: -50, dy: -90, w: 100, h: 100 }));
  for (const [con, nac] of [[1, null], [0.95, 1], [0.6, 2], [0.25, 3]]) {
    hoi.length = ve.length = 0;
    kheNut(gia(), cam, { id: con, x: 1, z: 1, durability: con * 100, maxDurability: 100 }, 0.8, null, 10, true);
    assert.equal(hoi[0], nac ? `khai-thac-${nac}` : undefined);
    assert.equal(ve.at(-1), nac ? 'da' : undefined); // tấm đá vẽ sau cùng để cắt
  }
});

test('khi bắt: có hình thì vẽ vòng và ngàm theo trạng thái', () => {
  for (const [state, grace, hau] of [['holding', 1, 'thuong'], ['slipping', 0.8, 'lech'], ['slipping', 0.1, 'thoat']]) {
    const ve = [];
    const ctx = { creatures: [{ id: 'c1', speciesId: 'DL-G01', x: 1, z: 1, radius: 0.3 }], render: { tim: ([ten]) => ({ img: ten }) }, gear: { tick: 1, beam: { state, targetId: 'c1', progress: 0.5, grace, graceMax: 1 }, feedback: [] } };
    createCaptureHud({ calm: () => true })(gia(ve), cam, ctx, { x: 0, z: 0 }, 1);
    assert.deepEqual([...new Set(ve)], ['bat-vong-nen', `bat-vong-${hau}`, `bat-ngam-${hau}`]);
  }
});
