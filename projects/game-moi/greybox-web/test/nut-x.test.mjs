// GD-205: mọi bảng có đúng một nút X, không còn nút Đóng hay Quay lại riêng. Chỗ đứng và cỡ thật đo trên trình duyệt.
import { readFileSync } from 'node:fs';
import { test, assert } from './khung.mjs';

const tao = (tag) => {
  const e = { nodeType: 1, tag, con: [], className: '', dataset: {}, textContent: '', style: { setProperty() {} },
    classList: { add: (...t) => { e.className += ` ${t.join(' ')}`; }, toggle() {}, remove() {}, contains: () => false },
    append: (...c) => e.con.push(...c), replaceChildren: (...c) => { e.con = c; }, setAttribute() {}, removeAttribute() {},
    addEventListener() {}, animate() {}, focus() {}, closest: () => null, querySelector: () => tao(), querySelectorAll: () => [] };
  return e;
};
const chu = (e) => (typeof e === 'string' ? e : (e.textContent || '') + (e.con ?? []).map(chu).join(''));
const duyet = (e, ds = []) => { if (e && typeof e === 'object') { ds.push(e); e.con?.forEach((c) => duyet(c, ds)); } return ds; };

// Không có ở đây: Kết chuyến bắt chọn một món, Báo cáo phiên và Hết chương giữ nút, thoại và cảnh có nút Bỏ qua.
const BANG = ['buoi-toi', 'cai-dat', 'cargo', 'chuan-bi-ban', 'cua-khi', 'kho', 'khoang', 'ngu', 'shop', 'so-tay', 'tam-dung', 'xuong'];

test('mỗi bảng đúng một nút X, không còn nút Đóng hay Quay lại (máy tính và điện thoại)', async () => {
  const cu = globalThis.document;
  try {
    for (const dt of [false, true]) {
      for (const ten of BANG) {
        const m = await import(`../src/ui/man/${ten}.mjs`);
        for (const [mau, mo] of Object.entries(m.mau)) {
          if (mo.hoi) continue; // hộp hỏi hai lựa chọn đè lên bảng, giữ nút
          globalThis.document = { createElement: tao, head: tao(), body: tao(), getElementById: () => null, addEventListener() {}, removeEventListener() {}, querySelector: (s) => (dt && s === '.ui-goc.dt-may' ? {} : null) };
          const nut = duyet(m.dung(structuredClone(mo), {}));
          const noi = `${ten} / ${mau} / ${dt ? 'điện thoại' : 'máy tính'}`;
          const x = nut.filter((e) => e.className?.split(' ').includes('ui-x'));
          // Tạm dừng bản máy tính là bốn mục menu, X đứng thêm ở góc.
          assert.equal(x.length, 1, noi);
          assert.equal(x[0].dataset.lui, '1', `Esc bấm được X: ${noi}`);
          assert.deepEqual(nut.filter((e) => e.tag === 'button' && /(Đóng|Quay lại)$/.test(chu(e))).map(chu), [], noi);
        }
      }
    }
  } finally { globalThis.document = cu; }
});

test('X 59 x 61 px màn thật (thấy được 48) ở mọi lớp giao diện', () => {
  const doc = (f) => readFileSync(new URL(`../src/ui/${f}`, import.meta.url), 'utf8');
  assert.match(doc('kieu.mjs'), /\.ui-goc \.ui-x\{[^}]*width:calc\(59px\*var\(--px,1\)\);height:calc\(61px\*var\(--px,1\)\)/);
  for (const f of ['man-dt.mjs', 'tui.mjs']) assert.match(doc(f), /\.ui-x\{[^}]*width:59px;height:61px/, f);
  assert.match(doc('cham.mjs'), /\.dong-ban-do\{[^}]*width:59px;height:61px/);
});
