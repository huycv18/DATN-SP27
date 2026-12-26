#!/usr/bin/env node
// Gói bàn giao sang Unity (GD-141, briefs/dot54-ban-giao-unity.md). Chạy lại là có bản mới, thiếu phần nào thì báo chứ không dừng.
//   node projects/game-moi/tools/goi-ban-giao.mjs [--ra <thư mục>] [--zip <file.zip>] [--cho-bot 06_BanWeb,...] [--thu]
// Mã web, phép kiểm hay bộ số còn thay đổi chưa commit thì dừng. Gom thử thì thêm --thu.
// Chạy bằng Code.exe (ELECTRON_RUN_AS_NODE=1) để trích được số trong mã.
// Mỗi thư mục một chủ: 04_Hinh và 08_ThamKhao do goi_unity.py ghi thẳng, script này chỉ đọc để soát. 05_AmThanh lấy ở goi-unity/_them. Còn lại khai ở bảng KE.
// Thứ nặng không vào git thì đặt vào goi-unity/_them/<tên thư mục trong gói>/. File đặt tay thẳng vào gói vẫn được giữ.
// Đang ghi gói thì có file khóa .dang-gom.json cạnh thư mục gói. goi_unity.py và script này thấy khóa thì dừng.
// Trong bản chép, đường dẫn repo được đổi sang đường dẫn trong gói, thông tin máy cá nhân bị xóa. File nguồn không bị sửa.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, rmdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homedir, hostname, userInfo } from 'node:os';
import { basename, dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { docCsvDu } from './xuat-json-unity.mjs';

const REPO = resolve(fileURLToPath(new URL('../../../', import.meta.url)));
const G = 'projects/game-moi';
const U = `${G}/ban-giao/unity`;

/** [đường dẫn trong gói, nguồn trong repo, ai làm, lọc]. Nguồn là thư mục thì chép cả cây, trừ file không qua lọc. */
export const KE = [
  ['00_BAT-DAU-O-DAY.md', `${U}/00_BAT-DAU-O-DAY.md`, 'GDM'],
  ['01_ThietKe/README.md', `${U}/01-doc-thiet-ke.md`, 'GDM'],
  ['01_ThietKe/quyet-dinh-con-hieu-luc.md', `${U}/quyet-dinh-con-hieu-luc.md`, 'GDM'],
  ['01_ThietKe/GDD', `${G}/gdd`, 'GDM', /^(?!sheet\/).+\.md$/],
  ['01_ThietKe/strings.tsv', `${G}/strings/strings.tsv`, 'GDM'],
  ['01_ThietKe/loi-thoai.md', `${U}/loi-thoai.md`, 'GDM'],
  ['01_ThietKe/so-hien-hanh.md', `${G}/so-hien-hanh.md`, 'GDM'],
  ['01_ThietKe/ux-tung-man.md', `${G}/ban-giao/ui-concept/ux-tung-man.md`, 'GDM'],
  ['01_ThietKe/config-spec', `${G}/config`, 'GDM', /^[^/]+\.(md|csv)$/],
  ['02_KyThuat/ban-do-chuyen-doi.md', `${U}/ban-do-chuyen-doi.md`, 'Tech Lead'],
  ['02_KyThuat/thu-tu-lam.md', `${U}/thu-tu-lam.md`, 'Tech Lead'],
  ['02_KyThuat/bay-da-gap.md', `${U}/bay-da-gap.md`, 'Tech Lead'],
  ['02_KyThuat/so-trong-ma.csv', `${U}/so-trong-ma.csv`, 'Dev 6'],
  ['02_KyThuat/hieu-ung-ve-bang-ma.csv', `${U}/hieu-ung-ve-bang-ma.csv`, 'Dev 6'],
  ['03_DuLieu/csv', `${G}/config/chuong-1`, 'Dev 6'],
  ['03_DuLieu/goc/greybox-map.json', `${G}/ban-giao/greybox-web/greybox-map.json`, 'Dev 6'],
  ['03_DuLieu/goc/map-dang-a.json', `${G}/ban-giao/greybox-web/map-dang-a.json`, 'Dev 6'],
  ['03_DuLieu/goc/map-dang-a-ten.json', `${G}/ban-giao/art/map-dang-a-ten.json`, 'Dev 6'],
  ...['map-vung', 'khoang', 'tram-che'].map((t) => [`03_DuLieu/goc/${t}.json`, `${G}/greybox-web/anh/ui/tranh/${t}.json`, 'Dev 6']),
  ['03_DuLieu/cong-cu/xuat-json-unity.mjs', `${G}/tools/xuat-json-unity.mjs`, 'Dev 6'],
  ['06_BanWeb/The-Novent-Demo.html', `${G}/ban-chay/The-Novent-Demo.html`, 'GDM'],
  ['07_NhatKy/README.md', `${U}/07-doc-nhat-ky.md`, 'GDM'],
  ['07_NhatKy/lich-su-ban.md', `${U}/lich-su-ban.md`, 'GDM'],
  ['07_NhatKy/QuyetDinh/game.md', `${G}/DECISIONS.md`, 'GDM'],
  ['07_NhatKy/QuyetDinh/phong.md', 'production/DECISIONS.md', 'GDM'],
  ['07_NhatKy/QuyetDinh/art.md', 'art/production/DECISIONS.md', 'GDM'],
  ['07_NhatKy/De', `${G}/briefs`, 'GDM', /\.md$/],
  ['07_NhatKy/SoViec.md', 'production/BACKLOG.md', 'GDM'],
  ['07_NhatKy/KiemDinh', `${G}/qa`, 'GDM', /^(?!GD-141-(?:cau-hoi|nghiem-thu)).*\.(md|csv)$/], // đề và bài nghiệm thu chính gói này
  ['07_NhatKy/BaoCao', 'production/reports', 'GDM', /\.md$/],
];
// Phần do lệnh khác sinh ra hay người khác ghi: phải có sau khi chạy xong.
const SINH = [
  ['03_DuLieu/json', 'Dev 6'], ['03_DuLieu/csharp', 'Dev 6'], ['04_Hinh/AssetManifest.csv', 'Art Lead'], ['04_Hinh/SceneLayout.csv', 'Art Lead'], ['04_Hinh/dung-canh.md', 'Art Lead'],
  ['05_AmThanh/bang-am.csv', 'Dev 1'], ['05_AmThanh/README.md', 'Dev 1'],
  ['06_BanWeb/ma-nguon', 'Dev 6'], ['07_NhatKy/lich-su-commit.txt', 'Dev 6'], ['08_ThamKhao/Concept', 'Art Lead'], ['08_ThamKhao/man', 'Art Lead'],
];
const CUA_ART = ['04_Hinh', '08_ThamKhao']; // script này không ghi, không xóa
const CUA_TOI = ['01_ThietKe', '02_KyThuat', '03_DuLieu', '05_AmThanh', '06_BanWeb', '07_NhatKy'];
export const THU_MUC = [...CUA_TOI, ...CUA_ART].sort();
const FILE_GOC = ['00_BAT-DAU-O-DAY.md', 'BANG-KE.md', '.goi'];

/** Gói giao cho một dự án Unity mới, nên không được nhắc repo Unity cũ. Tên file kiểu The-Novent-Demo.html thì được. Nhật ký giữ nguyên văn nên không soát. */
export const CAM = /huyhao27|The-Novent(?!-[\w-]+\.(?:html|md)\b)|lech-voi-unity|doi-chieu-code-gdd|nhap-issue|Assets\/_Project/;

/** Tên công ty và link công cụ nội bộ, soát mọi file chữ trừ nhật ký. Đoạn base64 (từ 200 ký tự liền) bỏ qua, chữ trùng ở đó là ngẫu nhiên. */
export const noiBo = (chu) => /chatgpt\.site|ikame/i.exec(chu.replace(/[A-Za-z0-9+/=]{200,}/g, ''))?.[0];

/** Những thứ gói chưa có và chưa ai kiểm, để BANG-KE.md nói thật. doc(đường dẫn) trả chữ của file trong gói, có(đường dẫn) cho biết có file hay thư mục đó không. */
export function noiThat(doc, co) {
  const cot = (p) => docCsvDu(doc(p).replace(/^\uFEFF/, ''));
  const am = cot('05_AmThanh/am-con-thieu.csv').filter((h) => h.nhan === 'MVP').length;
  const so = cot('02_KyThuat/so-trong-ma.csv').filter((h) => h.CanChoUnity === 'Có' && h.YNghia === 'chưa ghi').length;
  return {
    chuaCo: [
      ...(co('08_ThamKhao/HieuUng') ? [] : [['Ảnh hiệu ứng', 'chưa chụp xong. Thông số ở `02_KyThuat/hieu-ung-ve-bang-ma.csv`']]),
      ...(am ? [[`${am} âm của MVP`, 'chưa có file, danh sách ở `05_AmThanh/am-con-thieu.csv`']] : []),
      ['Hoạt ảnh quái', 'mỗi trạng thái mới có một hình tĩnh, xem `04_Hinh/hoat-anh-can-ve.md`'],
      ['Bản mẫu co-op', 'chưa có, bản web chỉ chơi một mình'],
      ['Màn đổi phím', 'chưa làm'],
      ['Tay cầm khi chơi', 'chưa làm'],
      ['Lớp nhạc Đêm', 'chưa làm'],
      ['File font TTF', 'mới có bản cho web, `04_Hinh/UI/Fonts/montserrat.woff`'],
      ['Shader tô bóng và viền', 'chưa có bản cho Unity'],
      ['Nhạc riêng cho Cinder, trận Scrapmaw, Cảng và menu', 'chưa làm, ý đồ từng bài ở `01_ThietKe/GDD/he-thong/am-nhac.md`'],
    ],
    chuaKiem: [
      'Chưa mở thử gói này trong Unity.',
      'Cảnh ngoài trời dựng từ `04_Hinh` chưa so với game.',
      'Co-op chưa từng chơi thử.',
      ...(so ? [`${so} số trong \`02_KyThuat/so-trong-ma.csv\` cần cho Unity mà chưa ghi nghĩa.`] : []),
    ],
  };
}

/** Khóa để không hai script cùng ghi một gói. Trả hàm mở khóa. */
export function khoaGoi(thuMuc, ai) {
  const f = join(thuMuc, '.dang-gom.json');
  mkdirSync(thuMuc, { recursive: true });
  try { writeFileSync(f, JSON.stringify({ ai, luc: new Date().toISOString(), pid: process.pid }), { flag: 'wx' }); } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    let cu = {};
    try { cu = JSON.parse(readFileSync(f, 'utf8')); } catch { /* đang ghi dở hay hỏng thì vẫn coi là có khóa */ }
    const phut = Math.round((Date.now() - (Date.parse(cu.luc) || statSync(f).mtimeMs)) / 60000);
    throw new Error(`Gói đang bị khóa bởi ${cu.ai ?? 'không rõ'} từ ${phut} phút trước (${f}).${phut > 30 ? ' Khóa quá 30 phút: hỏi người giữ, chắc là đã dừng thì tự xóa file này.' : ' Chờ xong rồi chạy lại.'}`);
  }
  return () => rmSync(f, { force: true });
}

/** Các file còn dở, từ lời của git status --porcelain. File mới tên _... hay .log là nháp của người khác, git không giữ nên cũng không vào gói. */
export const dongDo = (chu) => chu.split('\n').filter((d) => d.trim() && !/^\?\? .*(?:\/_[^/]*|\.log)$/.test(d)).map((d) => d.trim());

/** Thư mục nào bản mới ít file hơn bản cũ. dem: { tên: số file }. */
export const botDi = (cu, moi, cho = []) => Object.keys(cu).filter((d) => (moi[d] ?? 0) < cu[d] && !cho.includes(d)).map((d) => `${d}: ${cu[d]} file xuống ${moi[d] ?? 0}`);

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
export function doiDuongDan(chu, { nguon, dich, doi, chiLink = false }) {
  const tim = (t, tu) => { const p = posix.normalize(posix.join(tu, t)); return doi.get(p); };
  const moi = chu.replace(/(\]\()([^)\s#:]+)(#[^)]*)?(\))/g, (ca, a, t, neo = '', b) => {
    const co = tim(decodeURI(t), posix.dirname(nguon)) ?? tim(decodeURI(t), '.');
    return co ? `${a}${encodeURI(posix.relative(posix.dirname(dich), co) || posix.basename(co))}${neo}${b}` : ca;
  });
  return chiLink ? moi : moi.replace(/`([\w.\-/]+)`/g, (ca, t) => {
    if (!t.includes('/')) return ca;
    const co = t.startsWith('.') ? tim(t.replace(/\/$/, ''), posix.dirname(nguon)) : tim(t.replace(/\/$/, ''), '.') ?? tim(t.replace(/\/$/, ''), G);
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

/** Đường dẫn tương đối viết cứng trong một file mã: import, new URL(..., import.meta.url). Có chỗ điền biến thì bỏ qua. */
export const goiFile = (ma) => [...ma.replace(/^\s*\/\/.*$/gm, '').matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|new URL\(\s*)(['"`])(\.\.?\/[^'"`$]+)\1/g)].map(([, , t]) => t.replace(/\/$/, ''));

/** Hình mà phép kiểm trong mã web phải có: icon và hình nhân vật. Hình khác đã nằm ở 04_Hinh. */
const hinhCanGiu = (p, icon) => !/\.(webp|png|jpg)$/.test(p) || p.startsWith('greybox-web/anh/nhan-vat/') || icon.has(p.replace('greybox-web/anh/', ''));

/** Kho thiết kế sửa số bằng sim và script đồng bộ Sheet, gói không có những thứ đó. */
const SUA_SO = `## Sửa số thế nào

Cần Node 20 trở lên, không phải cài thêm gì. Giữ nguyên cây thư mục của gói, vì script đọc cả \`01_ThietKe/\`.

1. Sửa CSV ở đây, lưu dạng UTF-8, ngăn bằng dấu phẩy. Dấu thập phân là dấu chấm, không dùng dấu phẩy trong ô. Chữ trong game thì sửa ở \`01_ThietKe/strings.tsv\`.
2. Đứng ở \`03_DuLieu\`, chạy \`node cong-cu/xuat-json-unity.mjs\`. Script ghi lại \`json/\`, \`csharp/\` và in tên những file vừa đổi. CSV sai thì script dừng, báo bảng và dòng sai, không ghi file nào.
3. Chép những file vừa đổi vào Unity. Có tên file trong \`csharp/\` nghĩa là kiểu của một cột đã đổi, chép cả lớp đó.

Đừng sửa tay \`json/\`, lần chạy sau sẽ ghi đè. Số nhắc trong GDD và bản web ở \`06_BanWeb/\` không tự đổi theo.
`;

const DOC_WEB = `# Bản web

Bản chơi được là bản 130. Mã nguồn mới hơn hai chỗ: Cài đặt có thanh Nhạc, và Kho hiện hình hai bản thiết kế súng.

| Thứ | Là gì |
|---|---|
| \`The-Novent-Demo.html\` | Bản chơi được, một file, mở bằng Edge hoặc Chrome, không cần mạng |
| \`ma-nguon/greybox-web/src\` | Mã của bản web, để tra cách xử lý |
| \`ma-nguon/greybox-web/test\` | Phép kiểm luật chơi |
| \`ma-nguon/config\`, \`ma-nguon/ban-giao\`, \`ma-nguon/strings\` | Dữ liệu mà mã và phép kiểm đọc |
| \`ma-nguon/greybox-web/KIEN-TRUC.md\` | Các phần của mã nối với nhau ra sao |
| \`ma-nguon/greybox-web/CHOI-MOT-MINH.md\` | Luồng chơi một mình, từ lúc mở trang tới hết chương |
| \`ma-nguon/greybox-web/GIAO-DIEN.md\` | Luật giao diện |
| \`ma-nguon/greybox-web/NHAN-VAT-3D.md\` | Model, dáng và bước chân của nhân vật |

## Chạy phép kiểm

Cần Node 22 trở lên, không phải cài thêm gì. Đứng ở \`ma-nguon/greybox-web\`:

\`\`\`
node test/chay.mjs                    chạy hết
node test/player.test.mjs             chạy một file
\`\`\`

Máy chậm thì thêm \`--han 120 --tong 1800 --song 2\` (số giây cho mỗi file, cho cả bộ, và số file chạy cùng lúc).

Mã nguồn ở đây không kèm hình của cảnh và giao diện, vì hình đã có ở \`04_Hinh/\`. Muốn chơi thì mở file HTML ở trên.
`;

function main() {
  const tham = (t) => { const i = process.argv.indexOf(t); return i > 0 ? process.argv[i + 1] : null; };
  const ra = resolve(tham('--ra') ?? join(REPO, 'goi-unity/TheNovent_Unity_Handover'));
  // Mã web trong gói lấy ở commit, còn bảng số và JSON đọc từ đĩa: hai bên phải là một
  const dangDo = ['greybox-web/src', 'greybox-web/test', 'greybox-web/anh', 'config', 'ban-giao/greybox-web', 'strings', 'gdd'].map((p) => `${G}/${p}`);
  const git = spawnSync('git', ['-c', 'core.quotepath=off', 'status', '--porcelain', '--', ...dangDo], { cwd: REPO, encoding: 'utf8', windowsHide: true });
  if (git.status !== 0) throw new Error(`git status không chạy được: ${git.stderr}`);
  const do_ = dongDo(git.stdout);
  if (do_.length && !process.argv.includes('--thu')) throw new Error(`Còn ${do_.length} file chưa commit, gom lúc này là lọt thứ chưa kiểm:\n${do_.slice(0, 20).map((t) => `  ${t}`).join('\n')}`);
  const moKhoa = khoaGoi(dirname(ra), 'goi-ban-giao.mjs (Dev 6)');
  process.on('exit', moKhoa);
  for (const t of ['SIGINT', 'SIGTERM']) process.on(t, () => process.exit(1));
  const [nhap, luu] = [`${ra}.dang-lam`, `${ra}.ban-truoc`];
  // Thư mục lạ thì không đụng: mọi thứ bên trong phải thuộc cây của gói
  mkdirSync(ra, { recursive: true });
  const la = readdirSync(ra).filter((t) => !THU_MUC.includes(t) && !FILE_GOC.includes(t));
  if (la.length) throw new Error(`${ra} có thứ không thuộc gói (${la.slice(0, 3).join(', ')}), không ghi đè`);
  // Lần trước hỏng giữa lúc thay: trả lại thư mục còn nằm ở bản lưu
  if (existsSync(luu)) {
    for (const t of readdirSync(luu)) if (!existsSync(join(ra, t))) renameSync(join(luu, t), join(ra, t));
    rmSync(luu, { recursive: true, force: true });
  }
  rmSync(nhap, { recursive: true, force: true });
  for (const d of CUA_TOI) mkdirSync(join(nhap, d), { recursive: true });
  const thieu = []; // [đường dẫn trong gói, ai làm, vì sao]
  const luuY = [];
  const loi = [];
  const doi = new Map(); // đường dẫn repo -> trong gói, để đổi link
  const nguonCua = new Map(); // trong gói -> đường dẫn repo
  const chep = (nguon, dich) => {
    mkdirSync(dirname(join(nhap, dich)), { recursive: true });
    copyFileSync(nguon, join(nhap, dich));
  };
  const chay = (lenh, ts, ten, cwd = REPO) => {
    const r = spawnSync(lenh, ts, { cwd, encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
    if (r.status === 0) return r.stdout;
    loi.push(`${ten} không chạy được: ${(r.error?.message ?? r.stderr ?? '').trim().split('\n').at(-1)?.slice(0, 300)}`);
    return null;
  };

  chay(process.execPath, [join(REPO, U, '_phan/gop.mjs')], '_phan/gop.mjs'); // gộp phần của từng người thành ban-do-chuyen-doi.md, bay-da-gap.md
  chay(process.execPath, [join(REPO, G, 'tools/loi-thoai.mjs')], 'loi-thoai.mjs'); // thoại đang chạy trong mã
  for (const [dich, nguon, ai, loc] of KE) {
    const goc = join(REPO, nguon);
    if (!existsSync(goc)) { thieu.push([dich, ai, 'chưa có bản gốc']); continue; }
    if (statSync(goc).isFile()) { chep(goc, dich); doi.set(nguon, dich); nguonCua.set(dich, nguon); continue; }
    const ds = cay(goc).filter((p) => !loc || loc.test(p));
    if (!ds.length) thieu.push([dich, ai, 'bản gốc đang trống']);
    doi.set(nguon, dich);
    for (const p of ds) { chep(join(goc, p), `${dich}/${p}`); if (!doi.has(`${nguon}/${p}`)) doi.set(`${nguon}/${p}`, `${dich}/${p}`); nguonCua.set(`${dich}/${p}`, `${nguon}/${p}`);
      for (let d = posix.dirname(p); d !== '.'; d = posix.dirname(d)) if (!doi.has(`${nguon}/${d}`)) doi.set(`${nguon}/${d}`, `${dich}/${d}`); } // thư mục con cũng trỏ vào đây, không trỏ sang bản chép trong mã web
  }
  for (const f of ['dung-canh.md', 'hoat-anh-can-ve.md', 'bang-am.csv']) doi.set(`${U}/${f}`, `${f === 'bang-am.csv' ? '05_AmThanh' : '04_Hinh'}/${f}`); // chủ của hai thư mục đó tự chép

  const csvDoc = join(nhap, '03_DuLieu/csv/README.md');
  const csvCu = readFileSync(csvDoc, 'utf8');
  const csvMoi = csvCu.replace(/## Sửa số thế nào\r?\n[\s\S]*?(?=\n## File)/, SUA_SO);
  if (csvMoi === csvCu) loi.push('config/chuong-1/README.md: không thấy mục "Sửa số thế nào" để viết lại cho gói');
  writeFileSync(csvDoc, csvMoi);

  // Dữ liệu cho JsonUtility
  chay(process.execPath, [join(REPO, G, 'tools/xuat-json-unity.mjs'), join(nhap, '03_DuLieu')], 'xuat-json-unity.mjs');
  // Mã web còn đổi: trích lại cho đúng lúc đóng gói. Không chạy được (máy không có VS Code) thì giữ bản đã commit
  chay(process.execPath, [join(REPO, G, 'tools/xuat-so-trong-ma.mjs'), join(nhap, '02_KyThuat/so-trong-ma.csv')], 'xuat-so-trong-ma.mjs');
  chay(process.execPath, [join(REPO, G, 'tools/xuat-hieu-ung.mjs'), join(nhap, '02_KyThuat/hieu-ung-ve-bang-ma.csv')], 'xuat-hieu-ung.mjs');
  const lichSuBan = chay('python', ['-X', 'utf8', `${G}/tools/lich-su-ban.py`], 'lich-su-ban.py');
  if (lichSuBan) writeFileSync(join(nhap, '07_NhatKy/lich-su-ban.md'), lichSuBan);
  const lichSu = chay('git', ['log', '--date=short', '--format=%h %ad %s'], 'git log');
  if (lichSu) writeFileSync(join(nhap, '07_NhatKy/lich-su-commit.txt'), lichSu);

  // Mã web: đúng những gì đã commit, giữ cây thư mục để chạy được phép kiểm. Hình đã có ở 04_Hinh thì bỏ, chỉ giữ hình phép kiểm cần
  const tar = join(nhap, 'ma.tar');
  const maNguon = join(nhap, '06_BanWeb/ma-nguon');
  if (chay('git', ['archive', '-o', tar, 'HEAD', ...['greybox-web', 'config', 'ban-giao/greybox-web', 'ban-giao/art/map-dang-a-ten.json', 'ban-giao/art/vu-khi-bac-1.md', 'strings', 'gdd/he-thong', ...['canh/xuat', 'canh/sinh', 'kiem-greybox', 'kiem-greybox-so', 'lib', 'am-thanh/edge'].map((t) => `tools/${t}.mjs`)].map((p) => `${G}/${p}`)], 'git archive') !== null) {
    mkdirSync(maNguon, { recursive: true });
    chay(join(process.env.SystemRoot ?? 'C:/Windows', 'System32/tar.exe'), ['-xf', 'ma.tar', '-C', '06_BanWeb/ma-nguon', '--strip-components=2'], 'giải nén mã web', nhap); // tar.exe không mở được đường dẫn có dấu, nên đứng ở trong rồi gọi tên ngắn
    const bang = join(maNguon, 'greybox-web/anh/bang-anh.json');
    const icon = new Set(existsSync(bang) ? Object.values(JSON.parse(readFileSync(bang, 'utf8')).icons) : []);
    let bo = 0;
    rmSync(join(maNguon, 'greybox-web/test/gom.test.mjs'), { force: true }); // kiểm bước đóng gói của trang web, cần đủ cả nghìn hình
    for (const p of cay(maNguon)) if (p.startsWith('greybox-web/anh/') && !hinhCanGiu(p, icon)) { bo += statSync(join(maNguon, p)).size; rmSync(join(maNguon, p)); }
    luuY.push(`Mã web bỏ ${(bo / 1e6).toFixed(0)} MB hình đã có ở 04_Hinh, giữ hình phép kiểm cần`);
  }
  rmSync(tar, { force: true });
  writeFileSync(join(nhap, '06_BanWeb/README.md'), DOC_WEB);
  for (const p of cay(maNguon)) { if (!doi.has(`${G}/${p}`)) doi.set(`${G}/${p}`, `06_BanWeb/ma-nguon/${p}`); for (let d = posix.dirname(p); d !== '.'; d = posix.dirname(d)) if (!doi.has(`${G}/${d}`)) doi.set(`${G}/${d}`, `06_BanWeb/ma-nguon/${d}`); }

  // Thứ nặng mọi người tự đặt vào
  const them = join(REPO, 'goi-unity/_them');
  for (const p of cay(them)) {
    if (!CUA_TOI.includes(p.split('/')[0])) { luuY.push(`goi-unity/_them/${p}: thư mục đầu không phải phần script này ghi, bỏ qua`); continue; }
    chep(join(them, p), p);
  }
  const tieng = join(them, '05_AmThanh/bang-am.csv');
  if (existsSync(tieng)) luuY.push(`Tiếng lấy bản xuất lúc ${statSync(tieng).mtime.toLocaleString('vi-VN')} ở goi-unity/_them/05_AmThanh`);
  const daSinh = cay(nhap);
  // File đặt tay thẳng vào gói từ lần trước. .goi ghi những file do script sinh ra, nên file không có tên ở đó là của người. Tiếng thì chỉ theo _them.
  const cuSinh = existsSync(join(ra, '.goi')) ? new Set(readFileSync(join(ra, '.goi'), 'utf8').split('\n')) : null;
  const datTay = cuSinh ? CUA_TOI.filter((d) => d !== '05_AmThanh').flatMap((d) => cay(join(ra, d)).map((p) => `${d}/${p}`)).filter((p) => !cuSinh.has(p) && !existsSync(join(nhap, p))) : [];
  for (const p of datTay) chep(join(ra, p), p);
  if (datTay.length) luuY.push(`Giữ lại ${datTay.length} file đặt tay trong gói: ${datTay.slice(0, 5).join(', ')}${datTay.length > 5 ? '...' : ''}`);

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

  // Sửa chữ trong bản chép. Nhật ký giữ nguyên văn, chỉ đổi đích của link và xóa thông tin riêng
  const luat = luatRieng();
  const nhatKy = (p) => p.startsWith('07_NhatKy/') && p !== '07_NhatKy/README.md';
  let daXoa = 0;
  for (const p of cay(nhap).filter((t) => CHU.test(t))) {
    const cu = readFileSync(join(nhap, p), 'utf8');
    if (KHOA.test(cu)) { loi.push(`${p}: có chuỗi giống khóa`); continue; }
    let moi = cu;
    if (nguonCua.has(p) && p.endsWith('.md')) moi = doiDuongDan(moi, { nguon: nguonCua.get(p), dich: p, doi, chiLink: nhatKy(p) });
    if (!p.endsWith('.html')) for (const [, re, thay] of luat) moi = moi.replace(re, () => { daXoa++; return thay; });
    if (moi !== cu) writeFileSync(join(nhap, p), moi);
  }

  // Soát cả gói: phần mới ở nhap, phần của Art ở ra
  const cho = (p) => join(CUA_ART.includes(p.split('/')[0]) ? ra : nhap, p);
  const ds = [...cay(nhap), ...CUA_ART.flatMap((d) => cay(join(ra, d)).map((p) => `${d}/${p}`))].sort();
  for (const [p, ai] of SINH) if (!ds.some((t) => t === p || t.startsWith(`${p}/`))) thieu.push([p, ai, 'chưa ai ghi']);
  const coFile = new Set([...ds, 'BANG-KE.md']);
  for (const p of ds) { let d = posix.dirname(p); while (d !== '.' && !coFile.has(d)) { coFile.add(d); d = posix.dirname(d); } }
  for (const p of nguonCua.keys()) { // link tới tài liệu không kèm theo thì bỏ link, giữ chữ
    if (!p.endsWith('.md') || nhatKy(p) || !coFile.has(p)) continue;
    const cu = readFileSync(cho(p), 'utf8');
    const chet = new Set(linkChet(cu, p, (q) => coFile.has(q)));
    if (!chet.size) continue;
    writeFileSync(cho(p), cu.replace(/!?\[([^\]]*)\]\(([^)\s#]+)(?:#[^)]*)?\)/g, (ca, chu, t) => (chet.has(t) ? `${chu} (không kèm trong gói)` : ca)));
    luuY.push(`${p}: bỏ ${chet.size} link tới file không kèm: ${[...chet].slice(0, 3).join(', ')}`);
  }
  const theoCo = new Map(); // dung lượng -> các file, để tìm file giống hệt
  for (const p of ds) {
    const co = statSync(cho(p)).size;
    theoCo.set(co, [...(theoCo.get(co) ?? []), p]);
    if (!co) { luuY.push(`${p}: file rỗng`); continue; }
    const laChu = CHU.test(p);
    if (!laChu && co > 5e7) continue;
    const chu = readFileSync(cho(p)).toString(laChu ? 'utf8' : 'latin1').replace(/(<script type="text\/plain" id="goi">)[\s\S]*?<\/script>/, '$1</script>'); // bản Demo nhúng byte của hình trong trang
    if (laChu) {
      if (KHOA.test(chu)) loi.push(`${p}: có chuỗi giống khóa`);
      for (const [ten, re] of luat) { re.lastIndex = 0; const m = re.exec(chu); if (m) loi.push(`${p}: còn ${ten} (${m[0].slice(0, 12)}...)`); }
    } else if (/[A-Za-z]:[\\/]Users[\\/]/.test(chu)) loi.push(`${p}: phần mô tả của file có đường dẫn máy`);
    if (laChu && !p.startsWith('07_NhatKy/')) { const m = noiBo(chu); if (m) loi.push(`${p}: có tên hay link nội bộ "${m}"`); }
    if (/\.(md|csv|cs)$/.test(p) && !p.startsWith('07_NhatKy/')) chu.split('\n').forEach((d, i) => { const m = CAM.exec(d); if (m) loi.push(`${p}:${i + 1}: còn nhắc "${m[0]}"`); });
    if (p.startsWith('06_BanWeb/ma-nguon/') && p.endsWith('.mjs')) for (const t of goiFile(chu)) { const q = posix.join(posix.dirname(p), t); if (!coFile.has(q)) (p.includes('/test/') || p.includes('/src/') ? loi : luuY).push(`${p}: gọi ${t} mà gói không có`); }
    if (p.endsWith('.json')) { try { JSON.parse(chu.replace(/^\uFEFF/, '')); } catch (e) { loi.push(`${p}: JSON không đọc được, ${e.message}`); } }
    if (p.endsWith('.md') && !p.startsWith('06_BanWeb/ma-nguon/')) {
      for (const t of linkChet(chu, p, (q) => coFile.has(q))) (nhatKy(p) ? luuY : loi).push(`${p}: link chết: ${t}`);
      if (/^0[0-5]/.test(p)) { // đường dẫn viết trong dấu ` mà gói không có. Chỉ ghi lại, vì có chỗ nói về file của máy người đọc
        const la = [...new Set([...chu.matchAll(/`((?:[\w.-]+\/)+[\w.-]+\.\w{2,4})`/g)].map(([, t]) => t).filter((t) => !coFile.has(t) && !coFile.has(posix.join(posix.dirname(p), t)) && !ds.some((q) => q.endsWith(`/${t}`))))];
        if (la.length) luuY.push(`${p}: ${la.length} đường dẫn không thấy trong gói: ${la.slice(0, 6).join(', ')}`);
      }
    }
  }
  // File giống hệt nhau ở hai thư mục
  let trung = 0;
  const cap = {};
  for (const [co, nhom] of theoCo) {
    if (nhom.length < 2 || co < 1000 || new Set(nhom.map((p) => p.split('/')[0])).size < 2) continue;
    const theoMa = new Map();
    for (const p of nhom) { const m = createHash('sha256').update(readFileSync(cho(p))).digest('hex'); theoMa.set(m, [...(theoMa.get(m) ?? []), p]); }
    for (const g of theoMa.values()) { const o = [...new Set(g.map((p) => p.split('/')[0]))]; if (o.length > 1) { trung += co * (g.length - 1); cap[o.join(' và ')] = (cap[o.join(' và ')] ?? 0) + co * (g.length - 1); } }
  }

  const mb = (b) => (b / 1e6).toFixed(1).replace('.', ',');
  const bang = THU_MUC.map((d) => { const f = ds.filter((p) => p.startsWith(`${d}/`)); return [d, f.length, f.reduce((s, p) => s + statSync(cho(p)).size, 0), thieu.filter(([p]) => p.startsWith(`${d}/`)).length]; });
  const maCommit = (chay('git', ['rev-parse', '--short', 'HEAD'], 'git rev-parse') ?? '?').trim();
  const banWeb = /bản (\d{2,3})\b/.exec(chay('git', ['log', '-1', '--format=%s', '--grep=Sổ bản đã đưa lên Artifact'], 'git log') ?? '')?.[1] ?? 'không rõ';
  const { chuaCo, chuaKiem } = noiThat((p) => (existsSync(cho(p)) ? readFileSync(cho(p), 'utf8') : ''), (p) => coFile.has(p));
  const nay = new Date();
  writeFileSync(join(nhap, 'BANG-KE.md'), [
    '# Bảng kê gói bàn giao', '', `Đóng ngày ${nay.getDate()}/${nay.getMonth() + 1}/${nay.getFullYear()}. Bản web số ${banWeb}, commit \`${maCommit}\` của repo thiết kế. File này do script ghi.`, '',
    '| Thư mục | Số file | MB | Còn thiếu |', '|---|---|---|---|', ...bang.map(([d, n, b, t]) => `| \`${d}/\` | ${n} | ${mb(b)} | ${t || 'không'} |`), `| **Tổng** | ${ds.length} | ${mb(bang.reduce((s, h) => s + h[2], 0))} | ${thieu.length || 'không'} |`, '',
    'Tài liệu còn nhắc vài file của kho thiết kế không kèm ở đây, như `sim/`, `tools/`, `nguon/`, `luu-tru/`. Đó là nguồn tra cứu của người thiết kế, dựng game không cần tới.', '',
    '## Chưa có trong gói', '', '| Thứ | Vì sao |', '|---|---|', ...thieu.map(([p, , vi]) => `| \`${p}\` | ${vi} |`), ...chuaCo.map(([t, vi]) => `| ${t} | ${vi} |`), '',
    '## Chưa kiểm', '', ...chuaKiem.map((t) => `- ${t}`), '',
  ].join('\n'));
  writeFileSync(join(nhap, '.goi'), [...daSinh, 'BANG-KE.md'].join('\n'));

  console.log(`Gói: ${ra}, bản web ${banWeb}, commit ${maCommit}\n`);
  for (const [d, n, b, t] of bang) console.log(`${d.padEnd(12)} ${String(n).padStart(5)} file ${mb(b).padStart(8)} MB${n ? '' : '  TRỐNG'}${t ? `  thiếu ${t} thứ` : ''}`);
  console.log(`${'Tổng'.padEnd(12)} ${String(ds.length).padStart(5)} file ${mb(bang.reduce((s, h) => s + h[2], 0)).padStart(8)} MB`);
  console.log(`\nFile giống hệt nhau ở hai thư mục: ${mb(trung)} MB${Object.entries(cap).map(([k, v]) => `\n  ${k}: ${mb(v)} MB`).join('')}`);
  if (thieu.length) console.log(`\nTHIẾU (${thieu.length}):\n${thieu.map(([p, ai, vi]) => `  ${p}  [${ai}]  ${vi}`).join('\n')}`);
  if (luuY.length) console.log(`\nLƯU Ý (${luuY.length}):\n${luuY.slice(0, 60).map((t) => `  ${t}`).join('\n')}${luuY.length > 60 ? `\n  ... còn ${luuY.length - 60}` : ''}`);
  if (loi.length) console.log(`\nLỖI (${loi.length}):\n${loi.slice(0, 80).map((t) => `  ${t}`).join('\n')}`);
  console.log(`\nĐã xóa ${daXoa} chỗ email, đường dẫn máy, tên máy khỏi bản chép.`);

  // Thay từng thư mục. Bản cũ được đổi tên trước, thay xong hết mới xóa, nên hỏng giữa chừng vẫn còn
  const dem = (goc) => Object.fromEntries(CUA_TOI.map((d) => [d, cay(join(goc, d)).length]));
  const bot = botDi(dem(ra), dem(nhap), (tham('--cho-bot') ?? '').split(','));
  if (bot.length) {
    console.log(`\nDỪNG, chưa thay gói cũ. Bản mới ít file hơn ở:\n${bot.map((t) => `  ${t}`).join('\n')}\nBản mới nằm ở ${nhap}. Cố ý bớt thì chạy lại với --cho-bot ${bot.map((t) => t.split(':')[0]).join(',')}`);
    process.exit(1);
  }
  mkdirSync(luu, { recursive: true });
  const muc = readdirSync(nhap);
  try {
    for (const t of muc) { if (existsSync(join(ra, t))) renameSync(join(ra, t), join(luu, t)); renameSync(join(nhap, t), join(ra, t)); }
  } catch (e) {
    for (const t of readdirSync(luu)) { if (existsSync(join(ra, t))) renameSync(join(ra, t), join(nhap, t)); renameSync(join(luu, t), join(ra, t)); }
    throw new Error(`Thay gói hỏng, đã trả lại bản cũ: ${e.message}`);
  }
  rmSync(luu, { recursive: true, force: true });
  rmdirSync(nhap);
  console.log(`\n${loi.length ? 'CHƯA ĐẠT, xem LỖI' : 'Soát đạt'}${thieu.length ? `, còn thiếu ${thieu.length} thứ` : ''}.`);

  const zip = tham('--zip');
  if (zip && loi.length) console.log('Chưa nén vì còn lỗi.');
  else if (zip) {
    const f = resolve(zip);
    const tam = 'dang-nen.zip'; // nén tại chỗ rồi mới chuyển đi, cũng vì tar.exe không nhận đường dẫn có dấu
    const r = spawnSync(join(process.env.SystemRoot ?? 'C:/Windows', 'System32/tar.exe'), ['-a', '-cf', tam, '--exclude', '.goi', basename(ra)], { cwd: dirname(ra), encoding: 'utf8', windowsHide: true });
    if (r.status === 0) { rmSync(f, { force: true }); copyFileSync(join(dirname(ra), tam), f); console.log(`Đã nén: ${f}, ${mb(statSync(f).size)} MB`); } else { console.log(`Nén hỏng: ${r.error?.message ?? r.stderr}`); loi.push('nén hỏng'); }
    rmSync(join(dirname(ra), tam), { force: true });
  }
  process.exit(loi.length ? 1 : 0);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
