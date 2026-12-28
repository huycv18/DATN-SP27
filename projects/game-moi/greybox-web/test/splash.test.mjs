// Màn splash (GD-134): thanh chỉ tăng, phần hỏng không kẹt, mạng đứng thì có đường vào.
import { readFileSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MEO, MEO_CHAM, PHAN, createTienDo, createSplash } from '../src/splash.mjs';

const ngu = (ms) => new Promise((xong) => { setTimeout(xong, ms); });
const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
/** #tai giả: đủ cho createSplash. */
function gia() {
  const nut = {};
  const cham = { hidden: true };
  const meo = { textContent: '' };
  const goc = { con: true, lop: [], classList: { add: (l) => goc.lop.push(l) }, contains: () => false, remove: () => { goc.con = false; }, querySelector: (q) => ({ button: nut, '.cham': cham, '.meo': meo })[q] };
  return { goc, nut, cham, meo };
}
const cua = { addEventListener() {}, removeEventListener() {} };

test('thanh không chạy lùi, đủ mọi phần thì đúng 1', () => {
  const ra = [];
  const t = createTienDo((v) => ra.push(v));
  for (const k of Object.keys(PHAN)) { t.dat(k, 0.6); t.dat(k, 0.2); t.dat(k, 5); }
  assert.ok(ra.every((v, i) => !i || v > ra[i - 1]), ra.join());
  assert.equal(t.nay(), 1);
});

test('một phần tải hỏng vẫn vào được Home', async () => {
  const { goc } = gia();
  const ve = [];
  const s = createSplash({ goc, cua, itNhat: 0, ve: (v) => ve.push(v) });
  s.theo('bang', Promise.reject(new Error('hỏng')), 1);
  let n = 0;
  s.hoi('tram', () => (n += 0.5));
  await s.xong();
  assert.ok(goc.lop.includes('mo') && !goc.con);
  assert.equal(ve.at(-1), 1);
});

test('đang kẹt mà bấm Vào luôn thì vào', async () => {
  const { goc, nut } = gia();
  const s = createSplash({ goc, cua, itNhat: 0 });
  s.theo('home', new Promise(() => {}));
  const xong = s.xong();
  await ngu(60);
  assert.ok(goc.con);
  assert.equal(nut.textContent, 'Vào luôn');
  nut.onclick();
  await xong;
  assert.equal(goc.con, false);
});

test('20 giây không tiến thêm thì báo mạng chậm, tiến thì đếm lại, thanh không lùi', () => {
  const ma = /globalThis\.NOVENT_TAI = [\s\S]*?\n(?=NOVENT_TAI\(0\))/.exec(doc('../index.html'))[0];
  const { goc, cham } = gia();
  const hen = new Map();
  let so = 0;
  const thanh = { setAttribute() {}, firstChild: { style: {} } };
  const chu = {};
  goc.dataset = {};
  const hoi = goc.querySelector;
  goc.querySelector = (q) => hoi(q) ?? { '.thanh': thanh, '.so': chu }[q];
  const g = {};
  new Function('globalThis', 'document', 'setTimeout', 'clearTimeout', `let NOVENT_TAI; ${ma} NOVENT_TAI = globalThis.NOVENT_TAI; NOVENT_TAI(0); globalThis.goi = NOVENT_TAI;`)(g, { getElementById: () => goc }, (f, ms) => { hen.set(++so, [f, ms]); return so; }, (k) => hen.delete(k));
  g.goi(0.5);
  g.goi(0.3);
  assert.equal(chu.textContent, '50%');
  assert.deepEqual([...hen.values()].map(([, ms]) => ms), [20000]);
  [...hen.values()][0][0]();
  assert.equal(cham.hidden, false);
  g.goi(0.6);
  assert.equal(cham.hidden, true);
});

test('mẹo và chữ khớp strings.tsv, index.html đủ chỗ cho thanh', () => {
  const chuoi = Object.fromEntries(doc('../../strings/strings.tsv').split(/\r?\n/).map((d) => d.split('\t')));
  for (const [ma, chu] of Object.entries(MEO)) assert.equal(chu, chuoi[ma], ma);
  const html = doc('../index.html');
  assert.deepEqual(Object.keys(MEO_CHAM), Object.keys(MEO));
  for (const chu of [MEO.UI_TIP_01, MEO_CHAM.UI_TIP_01, chuoi.UI_SPLASH_CHAM, chuoi.UI_SPLASH_LAI, 'class="meo"', 'class="thanh"', 'class="so"', 'class="cham"']) assert.ok(html.includes(chu), chu);
});

test('mở 20 lần: lần đầu là tranh đầu danh sách, không lần nào trùng lần trước, chỉ tải tranh được chọn', () => {
  const ma = /<script>\r?\n([\s\S]*?const TRANH = )\[[\s\S]*?\n\];([\s\S]*?)<\/script>/.exec(doc('../index.html'));
  const chay = (kho) => { const tai = []; const g = {}; class Image { set src(f) { tai.push(f); } } new Function('localStorage', 'Image', 'globalThis', `${ma[1]}['a', 'b', 'c'].map((k) => [k, k + 'mo', k + 1, k + 2, k + 3]);${ma[2]}`)(kho, Image, g); return { ten: g.NOVENT_TRANH[0], tai }; };
  let nho = null;
  const kho = { getItem: () => nho, setItem: (_, v) => { nho = v; } };
  const ra = Array.from({ length: 20 }, () => chay(kho));
  assert.equal(ra[0].ten, 'a');
  ra.forEach(({ ten, tai }, i) => { assert.deepEqual(tai, [ten + 1, ten + 2, ten + 3]); if (i) assert.notEqual(ten, ra[i - 1].ten); });
  const chan = { getItem() { throw new Error('chặn'); }, setItem() { throw new Error('chặn'); } };
  assert.ok(['a', 'b', 'c'].includes(chay(chan).ten));
});
