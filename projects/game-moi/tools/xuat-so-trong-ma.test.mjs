// Chạy bằng Code.exe (ELECTRON_RUN_AS_NODE=1): projects/game-moi/tools/xuat-so-trong-ma.test.mjs
import assert from 'node:assert/strict';
import { docNghia, docSo, donVi, gomSo, nguonCua, nhanCua } from './xuat-so-trong-ma.mjs';

const ds = docSo(`// Nhóm: map.md 2.4
export const TUNE = {
  a: 1.5, // giây, rải (GD-097)
  b: { c: -0.12, ten: 'x' }, // TẠM: lùi
  d: [[1, 2], [3, 4]],
};
const K = 4; // u
const X = K / 8;
const [M, N] = [960, 540];
/** Kéo về giữa. */
function keo(p) {
  const t = ds[3] + (0.55 * p - 0.35) * 2;
  return t - 7; // u, dừng
}
`, true);
const lay = (t) => ds.filter((s) => s.ten === t).map((s) => s.giaTri);
assert.deepEqual([lay('TUNE.a'), lay('TUNE.b.c'), lay('TUNE.d'), lay('K'), lay('X'), lay('M'), lay('N')], [['1.5'], ['-0.12'], ['[[1,2],[3,4]]'], ['4'], ['0.5'], ['960'], ['540']]);
assert.deepEqual(lay('keo'), ['0.55; 0.35', '7'], 'số trong công thức gộp theo dòng, bỏ chỉ số mảng và 0, 1, 2');
assert.match(ds.find((s) => s.giaTri === '0.55; 0.35').chu, /Kéo về giữa/);
assert.equal(ds.find((s) => s.ten === 'TUNE.d').chu, 'Nhóm: map.md 2.4');
assert.deepEqual([donVi('giây, rải'), donVi('u'), donVi('áp lúc bắt đầu chuyến'), donVi('phần dọc của 1 u')], ['giây', 'u', '', '']);
assert.deepEqual([nhanCua('TẠM: lùi'), nhanCua('REFERENCE: từ 30%'), nhanCua('x')], ['PROPOSED', 'REFERENCE', 'chưa ghi']);
assert.equal(nguonCua('rải (GD-097), map.md 2.4 ý 10'), 'GD-097 map.md 2.4');

// Trên mã thật: mọi file có nhóm (gomSo tự dừng khi thiếu), và những số ai cũng phải thấy
const that = gomSo();
const co = (file, ten, v) => assert.ok(that.some((s) => s.file.endsWith(file) && s.ten === ten && String(s.giaTri) === String(v)), `thiếu ${file} ${ten} = ${v}`);
co('gear/so-tam.mjs', 'SO_TAM.starTwo', 0.3);
co('creature/so-tam.mjs', 'BOSS.coreDelay', 8);
co('trade/so-tam.mjs', 'SO_TAM.dichVu.vaGiay', 1.2);
co('core/camera.mjs', 'TRUOT', 4);
co('game/so-tam.mjs', 'HANG', '[0,70,150,300,500]');
const nghia = docNghia('\uFEFFFile,Ten,GiaTri,YNghia,Nhan\r\ngreybox-web/src/gear/so-tam.mjs,SO_TAM.starTwo,0.3,"hai sao, từ 30%",LOCKED\r\ngreybox-web/src/gear/so-tam.mjs,SO_TAM.starTwo,9,sai số,LOCKED\r\n');
const co2 = gomSo(nghia).filter((s) => s.themTay);
assert.deepEqual(co2.map((s) => [s.ten, s.chu, s.nhan]), [['SO_TAM.starTwo', 'hai sao, từ 30%', 'LOCKED']], 'khớp cả giá trị mới áp');
console.log(`xuat-so-trong-ma: đạt, ${that.length} dòng`);
