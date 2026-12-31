#!/usr/bin/env node
// Gom đúng những file trang cần để đăng lên Artifact. Không sửa gì trong src/, chỉ đổi đường dẫn ở bản gom.
//   node artifact/gom.mjs <thư mục ra> [--gio "HH:MM ngày D/M"] [--nho <thư mục do art/C/31-hinh-dien-thoai/xuat_nho.py ra>]
// Thư mục ra phải chưa có hoặc do chính script này tạo (có file .gom).
// Chỉ gom theo danh sách cho phép, nên test/, md, phuc-vu.mjs không lọt vào.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { rutGon } from './rut-gon.mjs';
import { gopMa } from './gop-ma.mjs';
import { gopTrung, gopNho, soatTrung, soatDen } from './soat-hinh.mjs';

const WEB = resolve(fileURLToPath(new URL('../', import.meta.url)));
const GAME = resolve(WEB, '..');
const { MODULE_ORDER } = await import(new URL('../src/core/world.mjs', import.meta.url));
const { PHAN, TONG } = await import(new URL('../src/splash.mjs', import.meta.url));
const { HINH: HINH_3D } = await import(new URL('../src/trum-3d/noi.mjs', import.meta.url));
const { BANG } = await import(new URL('../src/data/chuong-1.mjs', import.meta.url));

const ra = process.argv[2] && resolve(process.argv[2]);
if (!ra) throw new Error('Thiếu thư mục ra');
if (existsSync(ra)) {
  if (!existsSync(join(ra, '.gom'))) throw new Error(`${ra} không phải do gom.mjs tạo, không ghi đè`);
  rmSync(ra, { recursive: true });
}
mkdirSync(ra, { recursive: true });
writeFileSync(join(ra, '.gom'), '');

const file = [];
const ghi = (as, noi) => {
  mkdirSync(dirname(join(ra, as)), { recursive: true });
  writeFileSync(join(ra, as), noi);
  file.push(as);
};
const doc = (...p) => readFileSync(join(...p), 'utf8');
// Neo phải có đúng số lần đã biết. Dev đổi code làm mất neo thì gom dừng, không đăng bản hỏng.
const thay = (chu, neo, moi, lan = 1) => {
  const n = chu.split(neo).length - 1;
  if (n !== lan) throw new Error(`Neo "${neo}" có ${n} chỗ, cần ${lan}`);
  return chu.split(neo).join(moi);
};

// Code
// Artifact chỉ chứa 512 file một bản: icon và hình khung nhỏ nhúng thẳng vào bảng hình và CSS.
const nhung = (f) => {
  const b = readFileSync(join(WEB, 'anh', f));
  if (!f.endsWith('.webp') || b.toString('latin1', 0, 4) !== 'RIFF' || b.readUInt32LE(4) + 8 !== b.length) throw new Error(`Hình hỏng hoặc chép dở: ${f}`);
  return `data:image/webp;base64,${b.toString('base64')}`;
};
const bang = JSON.parse(doc(WEB, 'anh/bang-anh.json'));
// Bảng khớp của sinh vật cắt bộ phận nhét thẳng vào bảng hình, ảnh gom đi theo như mọi hình trong bảng.
for (const e of Object.values(bang.images)) if (typeof e.khop === 'string') e.khop = JSON.parse(doc(WEB, 'anh', e.khop));
const khungCss = Object.fromEntries(Object.entries(bang.giaoDien).filter(([k]) => !/^(dau:|dau-ve-|may-|ngam-)/.test(k)).map(([k, f]) => [k, nhung(f)]));
// Hình canvas cần: dấu trên bản đồ, thanh kiên nhẫn, thanh dọc ở cảng.
bang.giaoDien = Object.fromEntries(Object.entries(bang.giaoDien).filter(([k]) => /^(dau:|dau-ve-|kien-nhan-|doc-|may-|ngam-|huy-hieu-canh-bao$|khung-phu-nho$)/.test(k)).map(([k, f]) => [k, nhung(f)]));
// Icon món đồ để file riêng, main.mjs nạp sau Home.
const icons = Object.fromEntries(Object.entries(bang.icons).map(([k, f]) => [k, nhung(f)]));
delete bang.icons;
const TOI_DA_FILE = 512;

// Hình và bảng của phần mở đầu (cảnh neo, tờ Tikko vẽ, bong bóng) dồn vào một file để đỡ tốn chỗ trong trần 512, urlHinh đọc từ đó.
const MO_DAU = ['ui/tranh/neo-canh.webp', 'ui/tranh/neo-canh.json', 'ui/tranh/ve-tikko.webp', 'ui/bong-tikko.webp', 'ui/bong-tikko.json', 'ui/tau-hong.webp', 'ui/tau-hong.json', 'ui/dong-ho-buoi.webp', 'ui/dong-ho-buoi.json'];
ghi('anh/mo-dau.json', JSON.stringify(Object.fromEntries(MO_DAU.map((f) => [f, f.endsWith('.json') ? JSON.parse(doc(WEB, 'anh', f)) : nhung(f)]))));

const code = readdirSync(join(WEB, 'src'), { recursive: true }).map((p) => `src/${p.replaceAll('\\', '/')}`).filter((p) => p.endsWith('.mjs') && !p.startsWith('src/trum-3d/'));
// Scrapmaw 3D (GD-169): chín module và mười bảy hình thành hai file.
const ma3D = Object.fromEntries(readdirSync(join(WEB, 'src/trum-3d')).map((t) => [t, doc(WEB, 'src/trum-3d', t).replaceAll('\r\n', '\n')]));
ma3D['noi.mjs'] = thay(ma3D['noi.mjs'], 'const GOI_HINH = false;', 'const GOI_HINH = true;');
ghi('src/trum-3d/noi.mjs', rutGon(gopMa(ma3D, 'noi.mjs')));
ghi('anh/trum-3d.json', JSON.stringify(Object.fromEntries(HINH_3D.map((t) => [t, nhung(t)]))));
for (const p of code) {
  let chu = doc(WEB, p);
  if (p === 'src/main.mjs') for (const t of ['greybox-map', 'map-dang-a']) chu = thay(chu, `'../ban-giao/greybox-web/${t}.json'`, `'du-lieu/${t}.json'`);
  if (p === 'src/main.mjs') chu = thay(chu, "'../ban-giao/art/map-dang-a-ten.json'", "'du-lieu/map-dang-a-ten.json'");
  if (p === 'src/main.mjs') chu = thay(chu, 'const GOI_CANH = false;', 'const GOI_CANH = true;');
  if (p === 'src/ui/phim-mo-dau.mjs') chu = thay(chu, 'const GOI_PHIM = false;', 'const GOI_PHIM = true;');
  if (p === 'src/data/phim-mo-dau.mjs' && process.argv.includes('--phim')) chu = thay(chu, 'export const BAT = false;', 'export const BAT = true;');
  if (p === 'src/data/chuong-1.mjs') { // bộ số luôn đọc đủ một lượt nên dồn vào một file
    chu = thay(chu, "new URL('../../../config/chuong-1/', import.meta.url)", "fetch(new URL('../../du-lieu/chuong-1.json', import.meta.url), { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(`Không đọc được bộ số (${r.status})`); return r.json(); })");
    chu = thay(chu, 'doc = docMacDinh', 'doc = async (ten) => (await GOC)[ten]');
  }
  if (p === 'src/ui/hinh-vat.mjs') chu = thay(chu, 'const GOI_MO_DAU = [];', `const GOI_MO_DAU = ${JSON.stringify(MO_DAU)};`);
  if (p === 'src/ui/kieu.mjs') {
    chu = thay(chu, 'const hinhUi = (ten) => `anh/ui/${ten}.webp`;', `const HINH_UI = ${JSON.stringify(khungCss)};\nconst hinhUi = (ten) => HINH_UI[ten];`);
    chu = chu.replace(/url\((anh\/ui\/dau\/[\w-]+\.webp)\)/g, (_, f) => `url(${nhung(f.slice(4))})`);
    chu = chu.replace(/url\(anh\/ui\/([\w-]+)\.webp\)/g, (_, k) => { if (!khungCss[k]) throw new Error(`CSS gọi hình không có trong bảng: ${k}`); return `url(\${hinhUi('${k}')})`; });
  }
  // Artifact không cho đọc ?..., vo.mjs đặt sẵn NOVENT_DIA_CHI.
  chu = chu.replace(/(?:cua\.)?\blocation\??\.search(?: \?\? '')?/g, 'globalThis.NOVENT_DIA_CHI');
  if (/ban-giao\/|\.\.\/config\/|location\??\.search/.test(chu.replace(/^\s*\/\/.*$/gm, ''))) throw new Error(`${p} còn đường dẫn ra ngoài bản gom`);
  ghi(p, rutGon(chu));
}
// three.js chỉ bỏ chú thích và khoảng trắng, giấy phép MIT giữ ở đầu mỗi file
for (const p of readdirSync(join(WEB, 'thu-vien')).filter((t) => t.endsWith('.js'))) ghi(`thu-vien/${p}`, rutGon(doc(WEB, 'thu-vien', p)));
ghi('modules.json', JSON.stringify([...MODULE_ORDER.filter((n) => code.includes(`src/${n}/index.mjs`)), 'tools']));
// Phim mở đầu (GD-207): cờ tắt thì gói không có hình, tiếng và giọng phim. --phim: đóng bản chạy thử có bật phim.
const phim = await import('../src/data/phim-mo-dau.mjs');
const coPhim = phim.BAT || process.argv.includes('--phim');
if (coPhim) ghi(`am-thanh/phim-am-${phim.BAN}.json`, doc(WEB, 'am-thanh', `phim-am-${phim.BAN}.json`));
for (const p of readdirSync(join(WEB, 'am-thanh')).filter((t) => /^bo-.+\.json$/.test(t))) {
  let chu = doc(WEB, 'am-thanh', p);
  if (p === 'bo-giong.json' && !coPhim) { const g = JSON.parse(chu); g.am = g.am.filter((a) => !a.ten.startsWith('intro.')); chu = JSON.stringify(g); } // lời kể phim chỉ đi cùng phim
  ghi(`am-thanh/${p}`, chu);
}

// Dữ liệu
for (const t of ['greybox-map', 'map-dang-a']) ghi(`du-lieu/${t}.json`, JSON.stringify(JSON.parse(doc(GAME, `ban-giao/greybox-web/${t}.json`))));
ghi('du-lieu/chuong-1.json', JSON.stringify(Object.fromEntries(BANG.map((b) => [b, doc(GAME, `config/chuong-1/${b}.csv`)]))));

ghi('du-lieu/map-dang-a-ten.json', doc(GAME, 'ban-giao/art/map-dang-a-ten.json'));

// Hình: chỉ file có trong bảng, thêm logo
const GIU_CO = join(GAME, 'tools/canh/den-giu-co.json');
if (soatDen(bang.images, existsSync(GIU_CO) ? JSON.parse(readFileSync(GIU_CO, 'utf8')) : {}) === 'cu') console.warn('Hình đèn còn bộ cũ, chặn theo mức cũ (ART-81)');
// Hình trùng từng byte chỉ gói một lần, bảng trỏ về một tên. Thư mục nguồn giữ nguyên.
const docHinh = (ten) => (existsSync(join(WEB, 'anh', ten)) ? readFileSync(join(WEB, 'anh', ten)) : null);
const { bangAnh, nguon } = gopNho(gopTrung(bang, docHinh), docHinh);
ghi('anh/bang-anh.json', bangAnh);
ghi('anh/icon.json', JSON.stringify(icons));
const LOGO = 'the-novent-logo.png'; // màn mở đầu dùng thẳng, không qua bảng
const goiCanh = {}; // cảnh -> { tên hình: data URI }, main.mjs đọc khi GOI_CANH bật
const MENU = readdirSync(join(WEB, 'anh/menu')).map((t) => `menu/${t}`); // nền và nét phấn menu, gọi thẳng như logo
for (const ten of new Set([LOGO, ...MENU, ...(bangAnh.match(/[^"\\]+\.(?:png|webp|jpg)/g) ?? [])])) {
  if (ten.includes('..') || ten.includes(':') || ten.startsWith('/')) throw new Error(`Đường dẫn hình lạ: ${ten}`);
  const goc = nguon.get(ten) ?? ten;
  if (!existsSync(join(WEB, 'anh', goc))) { console.warn(`Bảng hình có ${ten} nhưng chưa có file, trang sẽ vẽ khối`); continue; }
  const [, canh, hinh] = /^canh\/([\w-]+)\/(.+)$/.exec(ten) ?? [];
  if (canh) { (goiCanh[canh] ??= {})[hinh] = nhung(goc); continue; }
  mkdirSync(dirname(join(ra, 'anh', ten)), { recursive: true });
  copyFileSync(join(WEB, 'anh', ten), join(ra, 'anh', ten));
  file.push(`anh/${ten}`);
}
for (const [canh, hinh] of Object.entries(goiCanh)) ghi(`anh/canh/${canh}.json`, JSON.stringify(hinh));
if (coPhim) {
  const { CANH } = await import('../src/render/phim-ve.mjs');
  const daCo = new Set();
  for (const [k, c] of Object.entries(CANH)) ghi(`anh/phim-${k}.json`, JSON.stringify(Object.fromEntries(c.anh.filter((t) => !daCo.has(t) && daCo.add(t)).map((t) => [t, nhung(`phim/${t}.webp`)]))));
}

// Hình phủ nhân vật 3D và hình 2D dự phòng, tên cố định theo người và bộ đồ
const nguoi = readdirSync(join(WEB, 'anh/nhan-vat')).filter((t) => /^((viet|niamh|jonas|mei)-(ngoai|tram)(-2d)?|[a-z]+-3d|ingrid-colle)\.webp$/.test(t));
for (const p of nguoi) {
  mkdirSync(join(ra, 'anh/nhan-vat'), { recursive: true });
  copyFileSync(join(WEB, 'anh/nhan-vat', p), join(ra, 'anh/nhan-vat', p));
  file.push(`anh/nhan-vat/${p}`);
}

// Bộ hình nhẹ cho điện thoại (GD-151). Tranh màn vẫn lấy file của bản PC, nên tên tranh trong bảng nhẹ phải có sẵn trong bản gom.
const coNho = process.argv.indexOf('--nho');
if (coNho > 0) {
  const { dongGoi } = await import('../../../../art/C/31-hinh-dien-thoai/goi.mjs');
  const A = join(resolve(process.argv[coNho + 1]), 'anh');
  const bangNho = JSON.parse(doc(A, 'bang-anh.json'));
  for (const e of Object.values(bangNho.images)) if (typeof e.khop === 'string') e.khop = JSON.parse(doc(WEB, 'anh', e.khop));
  delete bangNho.icons;
  bangNho.giaoDien = bang.giaoDien;
  const nho = dongGoi(bangNho, (ten) => (existsSync(join(A, ten)) ? readFileSync(join(A, ten)) : null), nguoi.map((t) => `nhan-vat/${t}`));
  const thieu = Object.values(JSON.parse(nho.bangAnh).pictures ?? {}).filter((t) => !t.startsWith('data:') && !file.includes(`anh/${t}`));
  if (thieu.length) throw new Error(`Bộ nhẹ trỏ tranh màn không có trong bản gom: ${thieu.join(', ')}`);
  // Mảnh giao diện điện thoại (GD-154) đi chung gói tranh màn, lấy luôn hình 2x của bộ gốc. PC không tải.
  const { MANH_DT } = await import('../src/ui/manh-dt.mjs');
  for (const t of MANH_DT) nho.goi['tranh-man'][`ui/${t}.webp`] = nhung(`ui/${t}.webp`);
  ghi('anh/nho/bang-anh.json', nho.bangAnh);
  ghi('anh/nho/goi.json', JSON.stringify(Object.fromEntries(Object.entries(nho.goi).map(([k, g]) => [k, Object.keys(g)]))));
  for (const [k, g] of Object.entries(nho.goi)) ghi(`anh/nho/${k}.json`, JSON.stringify(g));
} else console.warn('Không có --nho: điện thoại sẽ đọc hình của bản PC.');

// Tranh splash theo danh sách TRANH trong index.html. Bản mờ nhúng thẳng để có ngay ở khung đầu, lớp nét chép kèm.
const vo = doc(WEB, 'index.html').replace(/'anh\/(splash\/[\w-]+-mo\.webp)'/g, (_, f) => `'${nhung(f)}'`);
const lopSplash = [...vo.matchAll(/'(anh\/splash\/[\w-]+\.webp)'/g)].map(([, f]) => f);
if (!lopSplash.length) throw new Error('index.html không còn danh sách tranh splash');
for (const p of lopSplash) {
  mkdirSync(join(ra, 'anh/splash'), { recursive: true });
  copyFileSync(join(WEB, p), join(ra, p));
  file.push(p);
}

// Vỏ riêng cho Artifact
// Phông của giao diện, kèm giấy phép OFL.
for (const p of readdirSync(join(WEB, 'phong'))) {
  mkdirSync(join(ra, 'phong'), { recursive: true });
  copyFileSync(join(WEB, 'phong', p), join(ra, 'phong', p));
  file.push(`phong/${p}`);
}

const n = new Date();
const co = process.argv.indexOf('--gio');
const gio = co > 0 ? process.argv[co + 1] : `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')} ngày ${n.getDate()}/${n.getMonth() + 1}`;
ghi('vo/vo.mjs', doc(WEB, 'artifact/vo.mjs'));
ghi('vo/ban-tin.json', JSON.stringify({ gio, ...JSON.parse(doc(WEB, 'artifact/ban-tin.json')) }));
let html = vo;
html = thay(html, '<script type="module" src="src/main.mjs"></script>', '<script type="module" src="vo/vo.mjs"></script>\n<script type="module" src="src/main.mjs"></script>');
html = html.replace(/(<title>[^<]*<\/title>)/, '$1\n<meta name="claude:search" content="Bản thử trên trình duyệt của The Novent, game phiêu lưu ngoài không gian nhìn chéo từ trên xuống. Người chơi bay quanh xác tàu, nhặt vật liệu, bắt sinh vật và về trạm trước khi hết Oxy. Có chế độ chơi chương 1 và chế độ bay thử, điều khiển bằng bàn phím và chuột.">');
// Nhường đường cho tranh splash (fetchpriority low). Thư viện 3D nạp sau Home nên không báo trước. Báo trước mọi file code để trình duyệt tải cùng lúc, không phải mở file này mới biết file kia. Phần trăm đếm theo chính các file đó.
const canTai = file.filter((p) => p.startsWith('src/')).filter((p) => !p.includes('do-toc-do'));
const tranhSplash = ['anh/the-novent-logo.png']; // tranh do index.html chọn rồi tự xin
const tranhHome = ['anh/menu/menu-nen.webp'];
// Máy chạm lấy tranh Home từ gói hình nhẹ nên không xin trước file của bản PC.
for (const p of [...tranhSplash, ...tranhHome]) if (!file.includes(p)) throw new Error(`Home thiếu hình ${p}`);
html = thay(html, '</head>', `<link rel="preload" as="font" type="font/woff" href="phong/montserrat.woff" crossorigin>\n${tranhSplash.map((p) => `<link rel="preload" as="image" href="${p}" fetchpriority="high">`).join('\n')}\n${canTai.filter((p) => !/\/cheat(-mau)?\.mjs$|\/trum-3d\//.test(p)) /* bảng cheat và Scrapmaw 3D chỉ tải khi bật */.map((p) => `<link rel="modulepreload" href="${p}" fetchpriority="low">`).join('\n')}\n${tranhHome.map((p) => `<link rel="preload" as="image" href="${p}" media="not all and (hover: none) and (pointer: coarse)">`).join('\n')}\n</head>`);
html = thay(html, '<div id="loi" hidden></div>', `<script>(() => { const ds = [...document.querySelectorAll('link[rel=modulepreload]')]; let n = 0; for (const l of ds) l.onload = l.onerror = () => NOVENT_TAI((++n / ds.length) * ${PHAN.ma / TONG}); })()</script>\n<div id="loi" hidden></div>`);
ghi('index.html', html);

// Rà lần cuối
for (const p of file) {
  // Hình bị chép đúng lúc Art đang ghi thì cụt đuôi: độ dài ghi ở đầu file webp phải khớp file.
  if (p.endsWith('.webp')) { const b = readFileSync(join(ra, p)); if (b.length < 12 || b.toString('latin1', 0, 4) !== 'RIFF' || b.readUInt32LE(4) + 8 !== b.length) throw new Error(`Hình hỏng hoặc chép dở: ${p}, gom lại`); }
  if (p.endsWith('.mjs')) for (const [, f] of doc(ra, p).matchAll(/url\((anh\/[^)$]+)\)/g)) if (!file.includes(f)) throw new Error(`${p} gọi ${f} nhưng gói không có`);
  if (/\.(md|psd|tsv)$/i.test(p) || p.startsWith('test/')) throw new Error(`File không được đăng: ${p}`);
  if (/\.(mjs|json|csv|html)$/.test(p) && /[\w.%+-]+@[\w-]+\.[a-z]{2,}/i.test(doc(ra, p))) throw new Error(`${p} có email`);
}
soatTrung([...file.filter((p) => !p.startsWith('anh/canh/')).map((p) => [p, readFileSync(join(ra, p))]),
  ...Object.entries(goiCanh).flatMap(([canh, hinh]) => Object.entries(hinh).map(([ten, uri]) => [`canh/${canh}/${ten}`, uri]))]);
// So với lần đăng trước (da-dang.json): chỉ cần đăng file đổi, và xóa file không còn dùng.
if (file.length > TOI_DA_FILE) throw new Error(`${file.length} file, quá ${TOI_DA_FILE} của một bản Artifact`);
const ma = Object.fromEntries(file.map((p) => [p, createHash('sha256').update(readFileSync(join(ra, p))).digest('hex').slice(0, 16)]));
const cu = existsSync(join(WEB, 'artifact/da-dang.json')) ? JSON.parse(doc(WEB, 'artifact/da-dang.json')).file : {};
writeFileSync(join(ra, '..', 'da-dang-moi.json'), JSON.stringify({ file: ma }, null, 1));
console.log(`${file.length} file, giờ ${gio}`);
console.log('Đăng (files):', JSON.stringify(file.filter((p) => cu[p] !== ma[p]).map((as) => ({ as, path: join(ra, as).replaceAll('\\', '/') }))));
console.log('Xóa (remove):', JSON.stringify(Object.keys(cu).filter((p) => !(p in ma))));
