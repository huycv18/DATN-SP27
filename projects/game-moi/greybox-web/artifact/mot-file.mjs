#!/usr/bin/env node
// Gói Demo thành một file HTML, bấm đúp là chơi, không cần mạng hay máy chủ.
//   node artifact/gom.mjs <thư mục gom>          chạy trước
//   node artifact/mot-file.mjs <thư mục gom> <file.html>
// Trang mở từ file:// không cho import hay fetch file bên cạnh, nên code thành blob qua import map,
// dữ liệu và hình nằm sẵn trong trang.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [vao, raFile] = process.argv.slice(2);
if (!vao || !raFile) throw new Error('Cách dùng: node artifact/mot-file.mjs <thư mục gom> <file.html>');
const GOC = 'https://demo.local/'; // địa chỉ giả, chỉ để ghép đường dẫn, không gọi mạng
const goi = resolve(vao);
const tep = readdirSync(goi, { recursive: true }).map((p) => p.replaceAll('\\', '/'))
  .filter((p) => statSync(join(goi, p)).isFile() && p !== '.gom' && p !== 'index.html' && !p.startsWith('vo/') && !p.startsWith('anh/splash/')); // splash nhúng vào khung trang ở dưới
const KIEU = { webp: 'image/webp', png: 'image/png', woff: 'font/woff' };
const b64 = (p) => readFileSync(join(goi, p)).toString('base64');

const ma = {}, chu = {}, hinh = {};
for (const p of tep) {
  const duoi = p.split('.').pop();
  if (duoi === 'mjs' || duoi === 'js') {
    ma[p] = readFileSync(join(goi, p), 'utf8')
      .replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"`])((?:\.\.?\/)+)/g, (_, dau, nhay, duong) => dau + nhay + new URL(duong, GOC + p).href)
      .replaceAll('import.meta.url', JSON.stringify(GOC + p))
      .replace(/url\((phong\/[\w.-]+)\)/g, (_, f) => `url(data:font/woff;base64,${b64(f)})`);
    if (/url\((anh|phong)\//.test(ma[p])) throw new Error(`${p} còn gọi hình ngoài gói`);
  } else if (KIEU[duoi]) { if (duoi !== 'woff') hinh[p] = b64(p); } else chu[p] = readFileSync(join(goi, p), 'utf8');
}

// Chạy trong trang, trước mọi module.
const khoiDong = (GOC, KIEU) => {
  const { ma, chu, hinh } = JSON.parse(document.getElementById('goi').textContent);
  document.getElementById('goi').remove();
  globalThis.NOVENT_DIA_CHI = location.search;
  const ten = (u) => decodeURIComponent(String(u?.url ?? u).replace(GOC, '').replace(/^\.\//, ''));
  const goc = globalThis.fetch?.bind(globalThis);
  globalThis.fetch = async (u, ...them) => (ten(u) in chu ? new Response(chu[ten(u)]) : goc(u, ...them));
  const nho = {};
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(u) {
    const p = ten(u);
    if (p in hinh) nho[p] ??= URL.createObjectURL(new Blob([Uint8Array.from(atob(hinh[p]), (c) => c.charCodeAt(0))], { type: KIEU[p.split('.').pop()] }));
    src.set.call(this, nho[p] ?? u);
  } });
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
const co = html.replaceAll('\r\n', '\n').split(neo);
if (co.length !== 2) throw new Error('index.html không còn hai thẻ script đã biết');
const noi = JSON.stringify({ ma, chu, hinh }).replaceAll('<', '\\u003c');
html = `${co[0]}<script type="application/json" id="goi">${noi}</script>\n<script>(${khoiDong})(${JSON.stringify(GOC)}, ${JSON.stringify(KIEU)})</script>${co[1]}`
  .replace(/<title>[^<]*<\/title>/, '<title>The Novent - Demo chương 1</title>');
writeFileSync(resolve(raFile), html);
console.log(`${raFile}: ${Object.keys(ma).length} file code, ${Object.keys(hinh).length} hình, ${(html.length / 1e6).toFixed(1)} MB`);
