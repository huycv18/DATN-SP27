#!/usr/bin/env node
// Gói Demo thành một file HTML, bấm đúp là chơi, không cần mạng hay máy chủ.
//   node artifact/gom.mjs <thư mục gom>          chạy trước
//   node artifact/mot-file.mjs <thư mục gom> <file.html>
// Trang mở từ file:// không cho import hay fetch file bên cạnh, nên code thành blob qua import map,
// dữ liệu và hình nằm sẵn trong trang.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const [vao, raFile] = process.argv.slice(2);
if (!vao || !raFile) throw new Error('Cách dùng: node artifact/mot-file.mjs <thư mục gom> <file.html>');
const GOC = 'https://demo.local/'; // địa chỉ giả, chỉ để ghép đường dẫn, không gọi mạng
const goi = resolve(vao);
const tep = readdirSync(goi, { recursive: true }).map((p) => p.replaceAll('\\', '/'))
  .filter((p) => statSync(join(goi, p)).isFile() && p !== '.gom' && p !== 'index.html' && !p.startsWith('vo/') && (!p.startsWith('anh/splash/') || /splash\/(ngu-dong-xa|ngu-dong-giua|nhin-tren-gan)\./.test(p)) && !p.startsWith('anh/nho/')); // splash nhúng vào khung trang ở dưới, thiếu anh/nho thì game dùng hình thường
const KIEU = { webp: 'image/webp', png: 'image/png', woff: 'font/woff' };
const doc = (p) => readFileSync(join(goi, p));
const b64 = (p) => doc(p).toString('base64');

const ma = {}, chu = {}, hinh = {};
const kho = []; // byte của mọi hình nối liền nhau
let dai = 0;
const them = (p, b) => { hinh[p] = [dai, b.length]; kho.push(b); dai += b.length; };
for (const p of tep) {
  const duoi = p.split('.').pop();
  if (duoi === 'mjs' || duoi === 'js') {
    ma[p] = readFileSync(join(goi, p), 'utf8')
      .replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"`])((?:\.\.?\/)+)/g, (_, dau, nhay, duong) => dau + nhay + new URL(duong, GOC + p).href)
      .replaceAll('import.meta.url', JSON.stringify(GOC + p))
      .replace(/url\(((?:phong|anh)\/[\w./-]+)\)/g, (_, f) => `url(data:${KIEU[f.split('.').pop()]};base64,${b64(f)})`);
    if (/url\((anh|phong)\//.test(ma[p])) throw new Error(`${p} còn gọi hình ngoài gói`);
  } else if (KIEU[duoi]) { if (duoi !== 'woff') them(p, doc(p)); } else if (/^anh\/canh\/[\w-]+\.json$/.test(p)) {
    // Gói cảnh chỉ để lách mức 512 file của Artifact, ở đây tháo ra từng hình
    for (const [ten, uri] of Object.entries(JSON.parse(doc(p)))) them(`${p.slice(0, -5)}/${ten}`, Buffer.from(uri.slice(uri.indexOf(',') + 1), 'base64'));
  } else chu[p] = readFileSync(join(goi, p), 'utf8');
}
const co = ma['src/main.mjs'].split(/\bGOI_CANH ?= ?true\b/);
if (co.length !== 2) throw new Error('src/main.mjs không còn cờ GOI_CANH');
ma['src/main.mjs'] = co.join('GOI_CANH=false');
// Khung nút điện thoại nằm trong gói hình nhẹ mà bản này bỏ. Máy cảm ứng vẫn cần, nên thả riêng chúng vào mo-dau.json, nơi urlHinh đọc sẵn.
if (existsSync(join(goi, 'anh/nho/tranh-man.json'))) {
  const { MANH_DT } = await import('../src/ui/manh-dt.mjs');
  const [nho, moDau] = [JSON.parse(doc('anh/nho/tranh-man.json')), JSON.parse(chu['anh/mo-dau.json'])];
  for (const t of MANH_DT.map((v) => `ui/${v}.webp`)) { if (!nho[t]) throw new Error(`Gói hình nhẹ thiếu ${t}`); moDau[t] = nho[t]; }
  const noi = ma['src/ui/hinh-vat.mjs'].split(/\bGOI_MO_DAU ?= ?\[[^\]]*\]/);
  if (noi.length !== 2) throw new Error('src/ui/hinh-vat.mjs không còn danh sách GOI_MO_DAU');
  ma['src/ui/hinh-vat.mjs'] = noi.join(`GOI_MO_DAU=${JSON.stringify(Object.keys(moDau))}`);
  chu['anh/mo-dau.json'] = JSON.stringify(moDau);
} else console.warn('Gói không có hình nhẹ (--nho): mở trên máy cảm ứng sẽ thiếu khung nút.');

// Trang khai bảng mã windows-1252 nên mỗi ký tự trong thẻ goi là đúng một byte, khỏi phồng một phần ba như base64.
// Bốn byte trình đọc HTML làm sai (NUL, CR, <) hoặc dùng làm dấu (=) thì ghi thành hai: = rồi byte + 64.
const maHoa = (b) => {
  const ra = Buffer.allocUnsafe(b.length * 2);
  let n = 0;
  for (const c of b) { if (c === 0 || c === 13 || c === 60 || c === 61) { ra[n++] = 61; ra[n++] = c + 64; } else ra[n++] = c; }
  return ra.subarray(0, n);
};

// Chạy trong trang, trước mọi module.
const khoiDong = async (GOC, KIEU, daiChu) => {
  const the = document.getElementById('goi');
  const noi = the.textContent;
  the.remove();
  const nguoc = new Uint8Array(65536);
  [...new TextDecoder('windows-1252').decode(Uint8Array.from({ length: 256 }, (_, i) => i))].forEach((c, i) => { nguoc[c.charCodeAt(0)] = i; });
  const byte = new Uint8Array(noi.length);
  let n = 0;
  for (let i = 0; i < noi.length; i++) { const c = nguoc[noi.charCodeAt(i)]; byte[n++] = c === 61 ? nguoc[noi.charCodeAt(++i)] - 64 : c; }
  const { ma, chu, hinh } = await new Response(new Blob([byte.subarray(0, daiChu)]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  for (const [p, [dau, dai]] of Object.entries(hinh)) hinh[p] = URL.createObjectURL(new Blob([byte.subarray(daiChu + dau, daiChu + dau + dai)], { type: KIEU[p.split('.').pop()] }));
  globalThis.NOVENT_DIA_CHI = location.search;
  const ten = (u) => decodeURIComponent(String(u?.url ?? u).replace(GOC, '').replace(/^\.\//, ''));
  const goc = globalThis.fetch?.bind(globalThis);
  globalThis.fetch = async (u, ...them) => (ten(u) in chu ? new Response(chu[ten(u)]) : goc(hinh[ten(u)] ?? u, ...them));
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(u) { src.set.call(this, hinh[ten(u)] ?? u); } });
  const imports = {};
  for (const [p, noi] of Object.entries(ma)) imports[GOC + p] = URL.createObjectURL(new Blob([noi], { type: 'text/javascript' }));
  const them = (type, noi) => document.body.append(Object.assign(document.createElement('script'), { type, textContent: noi }));
  them('importmap', JSON.stringify({ imports }));
  them('module', `import ${JSON.stringify(`${GOC}src/main.mjs`)};`);
};

let html = readFileSync(join(goi, 'index.html'), 'utf8').replace(/<link rel="(?:module)?preload"[^>]*>\r?\n/g, '').replace(/<script>\(\(\) => \{ const ds[^\n]*\n/, ''); // một file thì không có gì để tải trước
html = html.replace(/ src="(anh\/[^"]+)"|'(anh\/splash\/[^']+)'/g, (_, p, q) => { const f = p ?? q; const d = `data:${KIEU[f.split('.').pop()]};base64,${b64(f)}`; return p ? ` src="${d}"` : `'${d}'`; }); // splash hiện trước khi có mã
html = html.replace(/url\((phong\/[\w.-]+)\)/g, (_, f) => `url(data:font/woff;base64,${b64(f)})`);
const neo = '<script type="module" src="vo/vo.mjs"></script>\n<script type="module" src="src/main.mjs"></script>';
const doi = html.replaceAll('\r\n', '\n').split(neo);
if (doi.length !== 2) throw new Error('index.html không còn hai thẻ script đã biết');
const text = gzipSync(JSON.stringify({ ma, chu, hinh }), { level: 9 });
// Phần còn lại của trang phải toàn ASCII, vì trang không còn là utf-8: trong mã ghi \uXXXX, ngoài mã ghi &#...;
const ascii = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|[^\x00-\x7f]/gu, (d) => (d.startsWith('<script') ? d.replace(/[^\x00-\x7f]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)
  : d.startsWith('<style') ? d.replace(/[^\x00-\x7f]/gu, (c) => `\\${c.codePointAt(0).toString(16)} `) : `&#${d.codePointAt(0)};`));
const KHAI = '<meta charset="utf-8">';
if (doi[0].split(KHAI).length !== 2) throw new Error('index.html không còn dòng khai bảng mã');
const ra = Buffer.concat([
  Buffer.from(ascii(doi[0].replace(KHAI, '<meta charset="windows-1252">').replace(/<title>[^<]*<\/title>/, '<title>The Novent - Demo chương 1</title>')), 'latin1'),
  Buffer.from('<script type="text/plain" id="goi">'), maHoa(text), ...kho.map(maHoa),
  Buffer.from(ascii(`</script>\n<script>(${khoiDong})(${JSON.stringify(GOC)}, ${JSON.stringify(KIEU)}, ${text.length})</script>`), 'latin1'),
  Buffer.from(ascii(doi[1]), 'latin1'),
]);
writeFileSync(resolve(raFile), ra);
console.log(`${raFile}: ${Object.keys(ma).length} file code, ${Object.keys(hinh).length} hình, ${(ra.length / 1e6).toFixed(1)} MB (chữ và âm thanh ${(text.length / 1e6).toFixed(1)}, hình ${(dai / 1e6).toFixed(1)})`);
