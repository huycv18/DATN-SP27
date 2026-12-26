// Chạy: node projects/game-moi/tools/goi-ban-giao.test.mjs
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { botDi, CAM, dongDo, doiDuongDan, goiFile, KE, KHOA, khoaGoi, linkChet, luatRieng, noiBo, noiThat } from './goi-ban-giao.mjs';

const doi = new Map([['projects/game-moi/gdd/he-thong/map.md', '01_ThietKe/GDD/he-thong/map.md'], ['projects/game-moi/strings/strings.tsv', '01_ThietKe/strings.tsv'], ['projects/game-moi/config/chuong-1', '03_DuLieu/csv']]);
const o = { nguon: 'projects/game-moi/briefs/dot1.md', dich: '07_NhatKy/De/dot1.md', doi };
assert.equal(doiDuongDan('[map](../gdd/he-thong/map.md#cua) `gdd/he-thong/map.md` `projects/game-moi/strings/strings.tsv` `config/chuong-1/`', o),
  '[map](../../01_ThietKe/GDD/he-thong/map.md#cua) `01_ThietKe/GDD/he-thong/map.md` `01_ThietKe/strings.tsv` `03_DuLieu/csv/`');
assert.equal(doiDuongDan('[web](https://a.vn/x.md) `map.md` `src/main.mjs` [mục](#cua)', o), '[web](https://a.vn/x.md) `map.md` `src/main.mjs` [mục](#cua)', 'không có trong bảng thì để nguyên');

const co = new Set(['01_ThietKe/a.md', '01_ThietKe']);
assert.deepEqual(linkChet('[a](a.md) [b](b.md#x) [w](https://x.vn) [m](#muc) [t](../01_ThietKe/)\n```\n[c](c.md)\n```', '01_ThietKe/x.md', (p) => co.has(p)), ['b.md']);

assert.deepEqual(goiFile("import a from '../a.mjs';\nconst b = await import('./b.mjs');\nnew URL('../c/', import.meta.url); new URL(`../${x}.json`, u); // from './d.mjs'\n// import '../e.mjs'\nimport fs from 'node:fs';"), ['../a.mjs', './b.mjs', '../c', './d.mjs']);

const luat = luatRieng({ may: 'MAY-CUA-A', nguoi: 'nguoia', nha: 'C:\\Users\\nguoia' });
const xoa = (s) => luat.reduce((t, [, re, thay]) => t.replace(re, thay), s);
assert.equal(xoa('gửi a.b@congty.com, xem C:\\Users\\nguoia\\x y và C:/Users/khac/z, trên MAY-CUA-A của nguoia'), 'gửi (email), xem (đường dẫn máy) y và (đường dẫn máy), trên (máy) của (máy)');
assert.equal(xoa('`@types/node` anh/2x@3 https://demo.local/src D:1 nguoiax'), '`@types/node` anh/2x@3 https://demo.local/src D:1 nguoiax');
assert.ok(KHOA.test(`x ${'gh'}p_${'a'.repeat(36)}`) && !KHOA.test('task-ban-giao-toan-bo-sang-unity-cho-dev-moi'));
assert.equal(doiDuongDan('[map](../gdd/he-thong/map.md) `gdd/he-thong/map.md`', { ...o, chiLink: true }), '[map](../../01_ThietKe/GDD/he-thong/map.md) `gdd/he-thong/map.md`', 'nhật ký chỉ đổi đích link');

// Repo Unity cũ không được nhắc, tên file của gói thì được
for (const t of ['github.com/huyhao27/x', 'repo The-Novent', 'xem lech-voi-unity.md', 'doi-chieu-code-gdd', 'nhap-issue', 'Assets/_Project/Code']) assert.ok(CAM.test(t), t);
for (const t of ['mở The-Novent-Demo.html', 'Original-Sources/The-Novent-tong-hop-1.md', 'The Novent', 'TheNovent_Unity_Handover']) assert.ok(!CAM.test(t), t);
assert.ok(!KE.some(([d, n]) => /_phan|lech-voi-unity/.test(d + n)));
const qa = KE.find(([d]) => d === '07_NhatKy/KiemDinh')[3];
assert.deepEqual(['GD-141-cau-hoi.md', 'GD-141-nghiem-thu.md', 'GD-095-ria-map-mo.md'].map((t) => qa.test(t)), [false, false, true]);

const b64 = 'q'.repeat(150);
assert.deepEqual([noiBo('xem https://a.chatgpt.site/x'), noiBo('của iKame'), noiBo(`"data:font;base64,${b64}IKamE${b64}=="`), noiBo('The Novent')], ['chatgpt.site', 'iKame', undefined, undefined]);
const trongGoi = { '05_AmThanh/am-con-thieu.csv': '\uFEFFten_am,mo_ta,nhan\nA,"x, y",MVP\nB,z,Sau MVP\nC,z,MVP\n', '02_KyThuat/so-trong-ma.csv': 'CanChoUnity,YNghia\nCó,chưa ghi\nCó,tốc độ\nKhông,chưa ghi\n' };
const that = noiThat((p) => trongGoi[p] ?? '', () => false);
assert.deepEqual([that.chuaCo.length, that.chuaCo[0][0], that.chuaCo[1][0], that.chuaKiem.at(-1).slice(0, 4)], [10, 'Ảnh hiệu ứng', '2 âm của MVP', '1 số']);
assert.equal(noiThat((p) => trongGoi[p] ?? '', () => true).chuaCo[0][0], '2 âm của MVP', 'có ảnh hiệu ứng rồi thì bỏ dòng đó');

assert.deepEqual(botDi({ a: 3, b: 2, c: 0, d: 5 }, { a: 2, b: 2, c: 1 }, ['d']), ['a: 3 file xuống 2']);
assert.deepEqual(dongDo(' M a/src/x.mjs\n?? a/test/_do.mjs\n?? a/test/k.log\n?? a/src/moi.mjs\n'), ['M a/src/x.mjs', '?? a/src/moi.mjs']);
assert.deepEqual(botDi({ a: 3 }, {}), ['a: 3 file xuống 0']);

const tam = mkdtempSync(join(tmpdir(), 'novent-khoa-'));
try {
  const mo = khoaGoi(tam, 'A');
  assert.throws(() => khoaGoi(tam, 'B'), /khóa bởi A từ 0 phút/);
  mo();
  assert.ok(!existsSync(join(tam, '.dang-gom.json')));
  writeFileSync(join(tam, '.dang-gom.json'), JSON.stringify({ ai: 'C', luc: new Date(Date.now() - 40 * 60000).toISOString() }));
  assert.throws(() => khoaGoi(tam, 'B'), /C từ 40 phút.*quá 30 phút/);
} finally { rmSync(tam, { recursive: true, force: true }); }
console.log('goi-ban-giao: đạt');
