// Chạy: node projects/game-moi/tools/goi-ban-giao.test.mjs
import assert from 'node:assert/strict';
import { doiDuongDan, KHOA, linkChet, luatRieng } from './goi-ban-giao.mjs';

const doi = new Map([['projects/game-moi/gdd/he-thong/map.md', '01_ThietKe/GDD/he-thong/map.md'], ['projects/game-moi/strings/strings.tsv', '01_ThietKe/strings.tsv'], ['projects/game-moi/config/chuong-1', '03_DuLieu/csv']]);
const o = { nguon: 'projects/game-moi/briefs/dot1.md', dich: '07_NhatKy/De/dot1.md', doi };
assert.equal(doiDuongDan('[map](../gdd/he-thong/map.md#cua) `gdd/he-thong/map.md` `projects/game-moi/strings/strings.tsv` `config/chuong-1/`', o),
  '[map](../../01_ThietKe/GDD/he-thong/map.md#cua) `01_ThietKe/GDD/he-thong/map.md` `01_ThietKe/strings.tsv` `03_DuLieu/csv/`');
assert.equal(doiDuongDan('[web](https://a.vn/x.md) `map.md` `src/main.mjs` [mục](#cua)', o), '[web](https://a.vn/x.md) `map.md` `src/main.mjs` [mục](#cua)', 'không có trong bảng thì để nguyên');

const co = new Set(['01_ThietKe/a.md', '01_ThietKe']);
assert.deepEqual(linkChet('[a](a.md) [b](b.md#x) [w](https://x.vn) [m](#muc) [t](../01_ThietKe/)\n```\n[c](c.md)\n```', '01_ThietKe/x.md', (p) => co.has(p)), ['b.md']);

const luat = luatRieng({ may: 'MAY-CUA-A', nguoi: 'nguoia', nha: 'C:\\Users\\nguoia' });
const xoa = (s) => luat.reduce((t, [, re, thay]) => t.replace(re, thay), s);
assert.equal(xoa('gửi a.b@congty.com, xem C:\\Users\\nguoia\\x y và C:/Users/khac/z, trên MAY-CUA-A của nguoia'), 'gửi (email), xem (đường dẫn máy) y và (đường dẫn máy), trên (máy) của (máy)');
assert.equal(xoa('`@types/node` anh/2x@3 https://demo.local/src D:1 nguoiax'), '`@types/node` anh/2x@3 https://demo.local/src D:1 nguoiax');
assert.ok(KHOA.test(`x ${'gh'}p_${'a'.repeat(36)}`) && !KHOA.test('task-ban-giao-toan-bo-sang-unity-cho-dev-moi'));
console.log('goi-ban-giao: đạt');
