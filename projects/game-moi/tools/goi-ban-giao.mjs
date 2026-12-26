#!/usr/bin/env node
// Gói bàn giao sang Unity (GD-141, briefs/dot54-ban-giao-unity.md). Chạy lại là có bản mới, thiếu phần nào thì báo chứ không dừng.
//   node projects/game-moi/tools/goi-ban-giao.mjs [--ra <thư mục>] [--khong-hinh] [--khong-tieng] [--zip <file.zip>]
// Tài liệu, dữ liệu: khai nguồn ở bảng KE. 04_Hinh và 08_ThamKhao là của goi_unity.py, --khong-hinh thì giữ nguyên hai thư mục đang có.
// 05_AmThanh: có sẵn ở goi-unity/_them/05_AmThanh thì dùng bản đó. Chưa có thì chạy am-thanh/xuat-unity.mjs (80 giây, 1,4 GB RAM), trừ khi có --khong-tieng.
// Thứ nặng không vào git (video, tiếng xuất riêng) thì đặt vào goi-unity/_them/<tên thư mục trong gói>/. File ai đặt tay thẳng vào gói cũng được giữ lại.
// Trong bản chép, đường dẫn repo được đổi sang đường dẫn trong gói, thông tin máy cá nhân bị xóa. File nguồn không bị sửa.
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, hostname, userInfo } from 'node:os';
import { basename, dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = resolve(fileURLToPath(new URL('../../../', import.meta.url)));
const G = 'projects/game-moi';
const U = `${G}/ban-giao/unity`;

/** [đường dẫn trong gói, nguồn trong repo, ai làm, lọc]. Nguồn là thư mục thì chép cả cây, trừ file không qua lọc. */
export const KE = [
  ['00_BAT-DAU-O-DAY.md', `${U}/00_BAT-DAU-O-DAY.md`, 'GDM'],
  ['01_ThietKe/00-doc-truoc.md', `${U}/01-doc-thiet-ke.md`, 'GDM'],
  ['01_ThietKe/quyet-dinh-con-hieu-luc.md', `${U}/quyet-dinh-con-hieu-luc.md`, 'GDM'],
  ['01_ThietKe/GDD/00-khung-game.md', `${G}/gdd/00-khung-game.md`, 'GDM'],
  ['01_ThietKe/GDD/he-thong', `${G}/gdd/he-thong`, 'GDM', /\.md$/],
  ['01_ThietKe/strings.tsv', `${G}/strings/strings.tsv`, 'GDM'],
  ['01_ThietKe/loi-thoai.md', `${U}/loi-thoai.md`, 'GDM'],
  ['01_ThietKe/so-hien-hanh.md', `${G}/so-hien-hanh.md`, 'GDM'],
  ['01_ThietKe/config-spec', `${G}/config`, 'GDM', /^[^/]+$/],
  ['02_KyThuat/ban-do-chuyen-doi.md', `${U}/ban-do-chuyen-doi.md`, 'Tech Lead'],
  ['02_KyThuat/lech-voi-unity.md', `${U}/lech-voi-unity.md`, 'Tech Lead'],
  ['02_KyThuat/thu-tu-lam.md', `${U}/thu-tu-lam.md`, 'Tech Lead'],
  ['02_KyThuat/bay-da-gap.md', `${U}/bay-da-gap.md`, 'Tech Lead'],
  ['02_KyThuat/so-trong-ma.csv', `${U}/so-trong-ma.csv`, 'Dev 6'],
  ['02_KyThuat/tung-phan', `${U}/_phan`, 'các Dev', /\.md$/],
  ['02_KyThuat/kien-truc-ban-web.md', `${G}/greybox-web/KIEN-TRUC.md`, 'Tech Lead'],
  ['02_KyThuat/nhan-vat-3d.md', `${G}/greybox-web/NHAN-VAT-3D.md`, 'Dev 2'],
  ['03_DuLieu/csv', `${G}/config/chuong-1`, 'Dev 6'],
  ['03_DuLieu/goc/greybox-map.json', `${G}/ban-giao/greybox-web/greybox-map.json`, 'Dev 6'],
  ['03_DuLieu/goc/map-dang-a.json', `${G}/ban-giao/greybox-web/map-dang-a.json`, 'Dev 6'],
  ['03_DuLieu/goc/map-dang-a-ten.json', `${G}/ban-giao/art/map-dang-a-ten.json`, 'Dev 6'],
  ['06_BanWeb/The-Novent-Demo.html', `${G}/ban-chay/The-Novent-Demo.html`, 'GDM'],
  ['07_NhatKy/00-doc-truoc.md', `${U}/07-doc-nhat-ky.md`, 'GDM'],
  ['07_NhatKy/lich-su-ban.md', `${U}/lich-su-ban.md`, 'GDM'],
  ['07_NhatKy/QuyetDinh/game.md', `${G}/DECISIONS.md`, 'GDM'],
  ['07_NhatKy/QuyetDinh/phong.md', 'production/DECISIONS.md', 'GDM'],
  ['07_NhatKy/QuyetDinh/art.md', 'art/production/DECISIONS.md', 'GDM'],
  ['07_NhatKy/QuyetDinh/gdm-tu-quyet.md', `${G}/log-gdm-tu-quyet.md`, 'GDM'],
  ['07_NhatKy/De', `${G}/briefs`, 'GDM', /\.md$/],
  ['07_NhatKy/SoViec.md', 'production/BACKLOG.md', 'GDM'],
  ['07_NhatKy/KiemDinh', `${G}/qa`, 'GDM', /\.(md|csv)$/],
  ['07_NhatKy/BaoCao', 'production/reports', 'GDM', /\.md$/],
];
// Phần do lệnh khác sinh ra: phải có sau khi chạy xong.
const SINH = [
  ['03_DuLieu/json', 'Dev 6'], ['03_DuLieu/csharp', 'Dev 6'], ['04_Hinh/AssetManifest.csv', 'Art Lead'], ['04_Hinh/SceneLayout.csv', 'Art Lead'], ['04_Hinh/dung-canh.md', 'Art Lead'],
  ['05_AmThanh/bang-am.csv', 'Dev 1'], ['05_AmThanh/README.md', 'Dev 1'],
  ['06_BanWeb/ma-nguon', 'GDM'], ['07_NhatKy/lich-su-commit.txt', 'GDM'], ['08_ThamKhao/Concept', 'Art Lead'], ['08_ThamKhao/man', 'Art Lead'], ['08_ThamKhao/video', 'Art Lead'],
];
const [CUA_ART, CUA_TIENG] = [['04_Hinh', '08_ThamKhao'], ['05_AmThanh']];
export const THU_MUC = ['01_ThietKe', '02_KyThuat', '03_DuLieu', '04_Hinh', '05_AmThanh', '06_BanWeb', '07_NhatKy', '08_ThamKhao'];

const CHU = /\.(md|csv|tsv|json|txt|cs|mjs|js|py|html|css)$/i;
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const gach = (p) => p.replaceAll('\\', '/');

/** Thông tin riêng: xóa khỏi bản chép. Khóa thì không xóa mà bỏ cả file, vì khóa đã lộ là phải đổi. */
export function luatRieng({ may = hostname(), nguoi = userInfo().username, nha = homedir() } = {}) {
  const ten = [may, ...(/^(user|admin|root)$/i.test(nguoi) ? [] : [nguoi])].filter((t) => t?.length > 2).map(thoat);
  return [
    ['email', /[\w.+-]+@(?!\d)[\w-]+(?:\.[\w-]+)*\.(?:com|vn|net|org|io|dev|edu|gov)\b/gi, '(email)'],
    ['đường dẫn máy', new RegExp(`(?:${thoat(gach(nha))}|${thoat(nha)}|(?<![A-Za-z])[A-Za-z]:[\\\\/]+(?:Users|DATN|GitHub)|/c/Users)[^\\s\`"'<>|),]*`, 'gi'), '(đường dẫn máy)'],
    ['tên máy', new RegExp(`\\bDESKTOP-[A-Z0-9]{5,}\\b|\\bLaptop Ahy G15\\b${ten.length ? `|(?<![\\w-])(?:${ten.join('|')})(?![\\w-])` : ''}`, 'g'), '(máy)'],
  ];
}
export const KHOA = /-----BEGIN [A-Z ]*PRIVATE KEY|\bAKIA[0-9A-Z]{16}\b|\bAIza[\w-]{35}\b|\bgh[pousr]_\w{30,}|\bgithub_pat_\w{30,}|\bxox[abprs]-[\w-]{10,}|\bsk-(?:ant-|proj-)?[\w-]{24,}/;

/** Đổi đường dẫn repo trong chữ sang đường dẫn trong gói. doi: Map đường dẫn repo -> trong gói. Link markdown tính theo chỗ file đứng, chữ thường tính từ gốc gói. */
export function doiDuongDan(chu, { nguon, dich, doi }) {
  const tim = (t, tu) => { const p = posix.normalize(posix.join(tu, t)); return doi.get(p); };
  return chu.replace(/(\]\()([^)\s#:]+)(#[^)]*)?(\))/g, (ca, a, t, neo = '', b) => {
    const co = tim(decodeURI(t), posix.dirname(nguon)) ?? tim(decodeURI(t), '.');
    return co ? `${a}${encodeURI(posix.relative(posix.dirname(dich), co) || posix.basename(co))}${neo}${b}` : ca;
  }).replace(/`([\w.\-/]+)`/g, (ca, t) => {
    if (!t.includes('/')) return ca;
    const co = tim(t.replace(/\/$/, ''), '.') ?? tim(t.replace(/\/$/, ''), G);
    return co ? `\`${co}${t.endsWith('/') ? '/' : ''}\`` : ca;
  });
}

/** Link markdown trong gói trỏ tới chỗ không có. ds: Set đường dẫn file trong gói. */
export function linkChet(chu, dich, co) {
  const ra = [];
  for (const [, t] of chu.replace(/```[\s\S]*?```/g, '').matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z][a-z+.-]*:/i.test(t)) continue;
    const p = posix.normalize(posix.join(posix.dirname(dich), decodeURI(t))).replace(/\/$/, '');
    if (!co(p)) ra.push(t);
  }
  return ra;
}

const cay = (goc) => (existsSync(goc) ? readdirSync(goc, { recursive: true }).map(gach).filter((p) => statSync(join(goc, p)).isFile()).sort() : []);

function main() {
  const tham = (t) => { const i = process.argv.indexOf(t); return i > 0 ? process.argv[i + 1] : null; };
  const ra = resolve(tham('--ra') ?? join(REPO, 'goi-unity/TheNovent_Unity_Handover'));
  const nhap = `${ra}.dang-lam`;
  // Thư mục lạ thì không đụng: chỉ nhận thư mục gói, tức mọi thứ bên trong đều thuộc cây của gói
  const la = existsSync(ra) ? readdirSync(ra).filter((t) => !THU_MUC.includes(t) && !['.goi', 'BANG-KE.md', '00_BAT-DAU-O-DAY.md'].includes(t)) : [];
  if (la.length) throw new Error(`${ra} có thứ không thuộc gói (${la.slice(0, 3).join(', ')}), không ghi đè`);
  rmSync(nhap, { recursive: true, force: true });
  for (const d of THU_MUC) mkdirSync(join(nhap, d), { recursive: true });
  const thieu = []; // [đường dẫn trong gói, ai làm, vì sao]
  const luuY = [];
  const doi = new Map(); // đường dẫn repo -> trong gói, để đổi link
  const nguonCua = new Map(); // trong gói -> đường dẫn repo
  const chep = (nguon, dich) => {
    mkdirSync(dirname(join(nhap, dich)), { recursive: true });
    copyFileSync(nguon, join(nhap, dich));
  };
  const chay = (lenh, ts, ten) => {
    const r = spawnSync(lenh, ts, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true, env: process.env });
    if (r.status === 0) return r.stdout;
    luuY.push(`${ten} không chạy được: ${(r.error?.message ?? r.stderr ?? '').trim().split('\n').at(-1)?.slice(0, 300)}`);
    return null;
  };

  // Hình đi trước, vì goi_unity.py xóa hai thư mục của nó rồi dựng lại
  const giuCu = (ds) => { for (const d of ds) if (existsSync(join(ra, d))) cpSync(join(ra, d), join(nhap, d), { recursive: true }); };
  if (process.argv.includes('--khong-hinh')) giuCu(CUA_ART);
  else chay('python', ['-X', 'utf8', `${G}/tools/goi_unity.py`, nhap], 'goi_unity.py');
  const tiengSan = join(REPO, 'goi-unity/_them/05_AmThanh/bang-am.csv');
  if (existsSync(tiengSan)) luuY.push(`Tiếng lấy bản đã xuất lúc ${statSync(tiengSan).mtime.toLocaleString('vi-VN')} ở goi-unity/_them/05_AmThanh. Tiếng đổi thì chạy tools/am-thanh/xuat-unity.mjs vào đó trước`);
  else if (process.argv.includes('--khong-tieng')) giuCu(CUA_TIENG);
  else chay(process.execPath, [join(REPO, G, 'tools/am-thanh/xuat-unity.mjs'), join(nhap, '05_AmThanh')], 'xuat-unity.mjs');

  for (const [dich, nguon, ai, loc] of KE) {
    const goc = join(REPO, nguon);
    if (!existsSync(goc)) { thieu.push([dich, ai, `chưa có ${nguon}`]); continue; }
    if (statSync(goc).isFile()) { chep(goc, dich); doi.set(nguon, dich); nguonCua.set(dich, nguon); continue; }
    const ds = cay(goc).filter((p) => !loc || loc.test(p));
    if (!ds.length) thieu.push([dich, ai, `${nguon} đang trống`]);
    doi.set(nguon, dich);
    for (const p of ds) { chep(join(goc, p), `${dich}/${p}`); if (!doi.has(`${nguon}/${p}`)) doi.set(`${nguon}/${p}`, `${dich}/${p}`); nguonCua.set(`${dich}/${p}`, `${nguon}/${p}`); }
  }

  // Dữ liệu cho JsonUtility
  const boChuyen = join(REPO, G, 'tools/xuat-json-unity.mjs');
  if (existsSync(boChuyen)) chay(process.execPath, [boChuyen, join(nhap, '03_DuLieu')], 'xuat-json-unity.mjs');
  // Mã web còn đổi: trích lại cho đúng lúc đóng gói. Không chạy được (máy không có VS Code) thì giữ bản đã commit
  chay(process.execPath, [join(REPO, G, 'tools/xuat-so-trong-ma.mjs'), join(nhap, '02_KyThuat/so-trong-ma.csv')], 'xuat-so-trong-ma.mjs');

  // Mã web: đúng những gì đã commit, giữ cây thư mục để chạy được phép kiểm
  const tar = join(nhap, 'ma.tar');
  if (chay('git', ['archive', '-o', tar, 'HEAD', ...['greybox-web', 'config', 'ban-giao/greybox-web', 'ban-giao/art/map-dang-a-ten.json', 'strings', 'gdd/he-thong', 'tools/canh/den-giu-co.json'].map((p) => `${G}/${p}`).filter((p) => existsSync(join(REPO, p)))], 'git archive') !== null) {
    mkdirSync(join(nhap, '06_BanWeb/ma-nguon'), { recursive: true });
    chay('tar', ['--force-local', '-xf', gach(tar), '-C', gach(join(nhap, '06_BanWeb/ma-nguon')), '--strip-components=2'], 'giải nén mã web') ?? chay('tar', ['-xf', tar, '-C', join(nhap, '06_BanWeb/ma-nguon'), '--strip-components=2'], 'giải nén mã web, cách hai');
  }
  rmSync(tar, { force: true });
  for (const p of cay(join(nhap, '06_BanWeb/ma-nguon'))) if (!doi.has(`${G}/${p}`)) doi.set(`${G}/${p}`, `06_BanWeb/ma-nguon/${p}`);
  const lichSu = chay('git', ['log', '--date=short', '--format=%h %ad %s'], 'git log');
  if (lichSu) writeFileSync(join(nhap, '07_NhatKy/lich-su-commit.txt'), lichSu);

  // Thứ nặng mọi người tự đặt vào
  const them = join(REPO, 'goi-unity/_them');
  for (const p of cay(them)) {
    if (!THU_MUC.includes(p.split('/')[0])) { luuY.push(`goi-unity/_them/${p} không nằm trong thư mục nào của gói, bỏ qua`); continue; }
    chep(join(them, p), p);
  }
  // File đặt tay thẳng vào gói từ lần trước. .goi ghi những file do script sinh ra, nên file không có tên ở đó là của người.
  const cuSinh = existsSync(join(ra, '.goi')) ? new Set(readFileSync(join(ra, '.goi'), 'utf8').split('\n')) : new Set();
  const datTay = cay(ra).filter((p) => p !== '.goi' && !cuSinh.has(p) && ![...CUA_ART, ...CUA_TIENG].includes(p.split('/')[0]) && !existsSync(join(nhap, p)));
  const daSinh = cay(nhap);
  for (const p of datTay) chep(join(ra, p), p);
  if (datTay.length) luuY.push(`Giữ lại ${datTay.length} file đặt tay trong gói: ${datTay.slice(0, 5).join(', ')}${datTay.length > 5 ? '...' : ''}`);
  for (const [p, ai] of SINH) if (!existsSync(join(nhap, p))) thieu.push([p, ai, 'chưa có nguồn hay lệnh sinh ra']);

  // Sửa chữ trong bản chép, rồi soát
  const luat = luatRieng();
  const tatCa = () => cay(nhap);
  const loi = [];
  let daXoa = 0;
  // Hình mà tài liệu nhúng thì kéo theo vào gói
  for (const [p, nguon] of nguonCua) {
    if (!p.endsWith('.md')) continue;
    for (const [, t] of readFileSync(join(nhap, p), 'utf8').matchAll(/\]\(([^)\s#:]+\.(?:png|jpe?g|webp|svg|gif))\)/gi)) {
      const tu = [posix.join(posix.dirname(nguon), decodeURI(t)), posix.join(G, decodeURI(t)), posix.normalize(decodeURI(t))].find((q) => !q.startsWith('..') && existsSync(join(REPO, q)));
      if (!tu || doi.has(tu)) continue;
      const den = `${p.split('/')[0]}/_hinh/${tu.replaceAll('/', '_').slice(-80)}`;
      chep(join(REPO, tu), den);
      doi.set(tu, den);
      daSinh.push(den);
    }
  }
  for (const p of tatCa().filter((t) => CHU.test(t))) {
    const cu = readFileSync(join(nhap, p), 'utf8');
    if (KHOA.test(cu)) { loi.push(`${p}: có chuỗi giống khóa, đã bỏ file`); rmSync(join(nhap, p)); continue; }
    let moi = cu;
    if (nguonCua.has(p) && p.endsWith('.md')) moi = doiDuongDan(moi, { nguon: nguonCua.get(p), dich: p, doi });
    if (!p.endsWith('.html')) for (const [, re, thay] of luat) moi = moi.replace(re, () => { daXoa++; return thay; });
    if (moi !== cu) writeFileSync(join(nhap, p), moi);
  }
  const ds = tatCa();
  const coFile = new Set(ds);
  for (const p of ds) { let d = posix.dirname(p); while (d !== '.' && !coFile.has(d)) { coFile.add(d); d = posix.dirname(d); } }
  // Link tới tài liệu không kèm theo thì bỏ link, giữ chữ
  for (const p of nguonCua.keys()) {
    if (!p.endsWith('.md') || !coFile.has(p)) continue;
    const cu = readFileSync(join(nhap, p), 'utf8');
    const chet = new Set(linkChet(cu, p, (q) => coFile.has(q)));
    if (!chet.size) continue;
    writeFileSync(join(nhap, p), cu.replace(/!?\[([^\]]*)\]\(([^)\s#]+)(?:#[^)]*)?\)/g, (ca, chu, t) => (chet.has(t) ? `${chu} (không kèm trong gói)` : ca)));
    luuY.push(`${p}: bỏ ${chet.size} link tới file không kèm: ${[...chet].slice(0, 3).join(', ')}`);
  }
  for (const p of ds) {
    const b = readFileSync(join(nhap, p));
    if (!b.length) luuY.push(`${p}: file rỗng`);
    // File nhị phân cũng có thể ghi đường dẫn máy trong phần mô tả
    const chu = b.toString(CHU.test(p) ? 'utf8' : 'latin1').replace(/(<script type="text\/plain" id="goi">)[\s\S]*?<\/script>/, '$1</script>'); // bản Demo nhúng byte của hình trong trang
    if (CHU.test(p)) { for (const [ten, re] of luat) { re.lastIndex = 0; const m = re.exec(chu); if (m) loi.push(`${p}: còn ${ten} (${m[0].slice(0, 12)}...)`); } } else if (/[A-Za-z]:[\\/]Users[\\/]/.test(chu)) luuY.push(`${p}: phần mô tả của file có đường dẫn máy`);
    if (p.endsWith('.json')) { try { JSON.parse(chu.replace(/^\uFEFF/, '')); } catch (e) { loi.push(`${p}: JSON không đọc được, ${e.message}`); } }
    if (p.endsWith('.md') && !p.startsWith('06_BanWeb/')) for (const t of linkChet(chu, p, (q) => coFile.has(q))) loi.push(`${p}: link chết: ${t}`);
  }

  const byte = (d) => ds.filter((p) => p.startsWith(`${d}/`)).reduce((s, p) => s + statSync(join(nhap, p)).size, 0);
  const mb = (b) => (b / 1e6).toFixed(1).replace('.', ',');
  const bang = THU_MUC.map((d) => [d, ds.filter((p) => p.startsWith(`${d}/`)).length, byte(d), thieu.filter(([p]) => p.startsWith(`${d}/`)).length]);
  const maCommit = (chay('git', ['rev-parse', '--short', 'HEAD'], 'git rev-parse') ?? '?').trim();
  const nay = new Date();
  writeFileSync(join(nhap, 'BANG-KE.md'), [
    '# Bảng kê gói bàn giao', '', `Đóng ngày ${nay.getDate()}/${nay.getMonth() + 1}/${nay.getFullYear()}, theo commit \`${maCommit}\` của repo thiết kế. File này do script ghi.`, '',
    '| Thư mục | Số file | MB | Còn thiếu |', '|---|---|---|---|', ...bang.map(([d, n, b, t]) => `| \`${d}/\` | ${n} | ${mb(b)} | ${t || 'không'} |`), '',
    '## Chưa có trong gói', '', ...(thieu.length ? ['| Thứ | Ai làm | Vì sao |', '|---|---|---|', ...thieu.map(([p, ai, vi]) => `| \`${p}\` | ${ai} | ${vi.replace(/chưa có (\S+)/, 'chưa có bản gốc')} |`)] : ['Không thiếu gì.']), '',
  ].join('\n'));
  writeFileSync(join(nhap, '.goi'), [...daSinh, 'BANG-KE.md'].join('\n'));
  rmSync(ra, { recursive: true, force: true });
  renameSync(nhap, ra);

  console.log(`Gói: ${ra}\n`);
  for (const [d, n, b, t] of bang) console.log(`${d.padEnd(12)} ${String(n).padStart(5)} file ${mb(b).padStart(8)} MB${n ? '' : '  TRỐNG'}${t ? `  thiếu ${t} thứ` : ''}`);
  if (thieu.length) console.log(`\nTHIẾU (${thieu.length}):\n${thieu.map(([p, ai, vi]) => `  ${p}  [${ai}]  ${vi}`).join('\n')}`);
  if (luuY.length) console.log(`\nLƯU Ý (${luuY.length}):\n${luuY.slice(0, 40).map((t) => `  ${t}`).join('\n')}${luuY.length > 40 ? `\n  ... còn ${luuY.length - 40}` : ''}`);
  if (loi.length) console.log(`\nLỖI (${loi.length}):\n${loi.map((t) => `  ${t}`).join('\n')}`);
  console.log(`\nĐã xóa ${daXoa} chỗ email, đường dẫn máy, tên máy khỏi bản chép. ${loi.length ? 'CHƯA ĐẠT, xem LỖI' : 'Soát đạt'}${thieu.length ? `, còn thiếu ${thieu.length} thứ` : ''}.`);
  const zip = tham('--zip');
  if (zip && loi.length) console.log('Chưa nén vì còn lỗi.');
  else if (zip) {
    const r = spawnSync(join(process.env.SystemRoot ?? 'C:/Windows', 'System32/tar.exe'), ['-a', '-cf', resolve(zip), '--exclude', '.goi', '-C', dirname(ra), basename(ra)], { encoding: 'utf8', windowsHide: true });
    console.log(r.status === 0 ? `Đã nén: ${resolve(zip)}` : `Nén hỏng: ${r.error?.message ?? r.stderr}`);
    if (r.status !== 0) loi.push('nén hỏng');
  }
  process.exit(loi.length ? 1 : 0);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
