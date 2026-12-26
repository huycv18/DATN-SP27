// Chạy: node projects/game-moi/tools/xuat-hieu-ung.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gomHieuUng } from './xuat-hieu-ung.mjs';

const ds = gomHieuUng(); // tự dừng khi có sự kiện, dáng hay chỗ phát chưa ghi
const chu = readFileSync(new URL('../config/chuong-1/VfxProfile.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1).map((d) => d.split(',')[0]);
const co = ds.filter((d) => d.VfxProfile !== 'không có').flatMap((d) => d.VfxProfile.split(' '));
assert.deepEqual(co.sort(), chu.sort(), 'mỗi lớp của VfxProfile nằm trong đúng một hiệu ứng');
const lay = (ev, kq = '') => ds.find((d) => d.HieuUng === ev && d.KetQua === kq);
assert.equal(lay('player:jet').Kieu, 'kéo dài');
assert.equal(lay('player:hit', 'Heavy').Dang, 'Shake: rung màn hình');
assert.ok(ds.every((d) => d.KhiNaoPhat && d.Dang && d.FileMa));
console.log(`xuat-hieu-ung: đạt, ${ds.length} hiệu ứng`);
