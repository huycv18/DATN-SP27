#!/usr/bin/env node
// node artifact/goi-rieng.mjs <thư mục gom> <thư mục ra>
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const [vao, ra] = process.argv.slice(2);
if (!vao || !ra) throw new Error('Cách dùng: node artifact/goi-rieng.mjs <thư mục gom> <thư mục ra>');
if (existsSync(ra) && readdirSync(ra).length) throw new Error(`${ra} đã có đồ, không ghi đè`);

const icon = [180, 512].map((n) => ({
  src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png',
}));
const manifest = {
  name: 'The Novent', short_name: 'The Novent', lang: 'vi',
  display: 'fullscreen', display_override: ['fullscreen', 'standalone'],
  orientation: 'landscape', start_url: './', scope: './',
  background_color: '#000', theme_color: '#000', icons: icon,
};

// gom.mjs đổi location.search thành NOVENT_DIA_CHI vì khung Claude chặn truy vấn.
const html = readFileSync(join(vao, 'index.html'), 'utf8')
  .replace(/<meta name="claude:search"[^>]*>\r?\n?/, '')
  .replace('<script type="module" src="vo/vo.mjs"></script>', '<script>globalThis.NOVENT_DIA_CHI = location.search;</script>')
  .replace(/(<meta name="viewport" content="[^"]+)">/, `$1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="The Novent">
<meta name="theme-color" content="#000">
<meta name="robots" content="noindex,nofollow">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" sizes="32x32" href="icon-32.png">`);

const file = readdirSync(vao, { recursive: true }).filter((p) => p !== '.gom' && p !== 'index.html' && statSync(join(vao, p)).isFile());
const TEP = ['icon-32.png', ...icon.map(({ src }) => src)]; // 32 cho tab trình duyệt, không vào manifest
const hinh = TEP.map((src) => readFileSync(new URL(`rieng/${src}`, import.meta.url)));
mkdirSync(ra, { recursive: true });
for (const p of file) {
  mkdirSync(dirname(join(ra, p)), { recursive: true });
  copyFileSync(join(vao, p), join(ra, p));
}
writeFileSync(join(ra, 'index.html'), html);
writeFileSync(join(ra, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));
TEP.forEach((src, i) => writeFileSync(join(ra, src), hinh[i]));
file.push('index.html', 'manifest.webmanifest', ...TEP);
const dai = file.reduce((tong, p) => tong + statSync(join(ra, p)).size, 0);
console.log(`${resolve(ra)}: ${file.length} file, ${dai} byte`);
