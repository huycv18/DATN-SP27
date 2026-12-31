// GD-217: vừa đi vừa xoay người thì hai chân không được vắt chéo. Đo trên bộ xương: bàn chân trái, phải luôn ở đúng bên của hông.
import * as T from '../thu-vien/three.module.js';
import { test, assert } from './khung.mjs';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { dangCua, tronDang } from '../src/nhan-vat/dang.mjs';
import { dungNguoiDa } from '../src/nhan-vat/dung-da.mjs';
import { createDongTac } from '../src/nhan-vat/dong-tac.mjs';
import { createDongTacBay } from '../src/nhan-vat/dong-tac-bay.mjs';

const k = taoDoNghe(T);
const SO = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
const RAD = Math.PI / 180;
const DT = 1 / 60;
const gan = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const NGUOI_DA = {};

/** Chạy kich(t) -> { di, mat (độ), v } trong giay giây. Trả hep: khoảng hẹp nhất của chân tính theo phía của hông (âm là đã vắt chéo) và độ vặn thân lớn nhất (độ). */
function quay(id, bay, giay, kich) {
  const bo = bay ? 'ngoai' : 'tram';
  const m = NGUOI_DA[id + bo] ??= dungNguoiDa(k, id, bo, () => k.chatVe(null));
  const dong = bay ? createDongTacBay(T) : createDongTac(T);
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, nhinX: 1, nhinZ: 0 };
  const cho = (t) => m.xuong[t].getWorldPosition(new T.Vector3());
  const ngang = (t) => new T.Vector3(1, 0, 0).applyQuaternion(m.xuong[t].getWorldQuaternion(new T.Quaternion())).setY(0).normalize();
  let d = null;
  let [hep, van] = [Infinity, 0];
  for (let i = 0; i < giay * 60; i++) {
    const { di, mat, v } = kich(i * DT);
    Object.assign(pl, { vx: Math.cos(di * RAD) * v, vz: Math.sin(di * RAD) * v, faceX: Math.cos(mat * RAD), faceZ: Math.sin(mat * RAD) });
    Object.assign(pl, { nhinX: pl.faceX, nhinZ: pl.faceZ, x: pl.x + pl.vx * DT, z: pl.z + pl.vz * DT });
    d = tronDang(d, dangCua(pl, i * DT, { dung: !bay, id }), DT);
    dong.dat(m, { ...d }, pl, DT, { id, so: SO });
    m.goc.updateMatrixWorld(true);
    if (i < 60) continue;
    const [truc, giua] = [ngang('hong'), cho('hong')];
    const [p, t] = ['P', 'T'].map((b) => cho(`banChan${b}`).sub(giua).dot(truc) * Math.sign(m.cho[`dui${b}`][0] - m.cho.hong[0]));
    // Đi trên sàn: mỗi chân ở nửa của nó. Bay: hai chân cùng bị cuốn sang một bên được, miễn không đổi chỗ cho nhau.
    hep = Math.min(hep, bay ? p + t : Math.min(p, t));
    const [a, c] = [ngang('hong'), ngang('song3')];
    van = Math.max(van, Math.abs(gan(Math.atan2(c.x, c.z) - Math.atan2(a.x, a.z))) / RAD);
  }
  return { hep, van };
}

const DI = [1.4, 2.3];
const KICH = {
  'mọi góc giữa hướng đi và hướng mặt': DI.flatMap((v) => Array.from({ length: 24 }, (_, i) => [`${v} ${i * 15}`, 3, () => ({ di: 0, mat: i * 15, v })])),
  'đang đi mà xoay liên tục': DI.flatMap((v) => [90, 270, -540].map((w) => [`${v} ${w}/s`, 5, (t) => ({ di: 0, mat: w * t, v })])),
  'quay đầu, mặt theo sau': DI.flatMap((v) => [240, 720].map((w) => [`${v} ${w}/s`, 4, (t) => ({ di: t < 2 ? 0 : 180, mat: Math.min(180, Math.max(0, (t - 2) * w)), v })])),
  'đứng yên mà xoay': [90, 360, 1800].map((w) => [`${w}/s`, 4, (t) => ({ di: 0, mat: t < 1.5 ? 0 : Math.min(200, (t - 1.5) * w), v: 0 })]),
};

for (const id of ['viet', 'niamh']) {
  for (const [ten, ds] of Object.entries(KICH)) {
    test(`trong trạm, ${id}: ${ten} thì chân không vắt chéo, thân vặn trong giới hạn`, () => {
      const sai = ds.map(([nhan, giay, kich]) => ({ nhan, ...quay(id, false, giay, kich) })).filter((r) => !(r.hep > 0.01 && r.van < 100));
      assert.deepEqual(sai.map((r) => `${r.nhan}: chân ${r.hep.toFixed(3)}, vặn ${r.van.toFixed(0)}`), []);
    });
  }
  test(`lúc bay, ${id}: mọi góc và đang xoay, chân không vắt chéo`, () => {
    const ds = [...KICH['mọi góc giữa hướng đi và hướng mặt'], ...KICH['đang đi mà xoay liên tục']];
    const sai = ds.map(([nhan, giay, kich]) => ({ nhan, ...quay(id, true, giay, (t) => ({ ...kich(t), v: 4.8 })) })).filter((r) => !(r.hep > 0));
    assert.deepEqual(sai.map((r) => `${r.nhan}: chân ${r.hep.toFixed(3)}`), []);
  });
}

test('đứng yên xoay nửa vòng thì bước xoay tại chỗ, không trượt cả người', () => {
  const m = dungNguoiDa(k, 'viet', 'tram', () => k.chatVe(null));
  const dong = createDongTac(T);
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, nhinX: 1, nhinZ: 0 };
  let d = null;
  let nhac = 0;
  let cu = { P: true, T: true };
  for (let i = 0; i < 240; i++) {
    if (i === 90) Object.assign(pl, { faceX: -1, nhinX: -1 });
    d = tronDang(d, dangCua(pl, i * DT, { dung: true, id: 'viet' }), DT);
    dong.dat(m, { ...d }, pl, DT, { id: 'viet', so: SO });
    if (i > 90) for (const b of ['P', 'T']) if (cu[b] && !dong.tru[b]) nhac += 1;
    assert.ok(dong.tru.P || dong.tru.T, `khung ${i}: cả hai chân rời sàn`);
    cu = { ...dong.tru };
  }
  assert.ok(nhac >= 2, `chỉ ${nhac} lần nhấc chân`);
});
