#!/usr/bin/env node
// Số nằm trong mã web mà chưa có trong CSV (GD-141): ra ban-giao/unity/so-trong-ma.csv.
//   node projects/game-moi/tools/xuat-so-trong-ma.mjs [file ra]
// Đọc cây cú pháp nên không sót. Nghĩa, đơn vị, nhãn, nguồn lấy từ chú thích cạnh số trong mã, chú thích không nói thì để "chưa ghi", không đoán.
// Cần TypeScript có sẵn trong VS Code, nên chạy bằng Code.exe (ELECTRON_RUN_AS_NODE=1) như gom.mjs.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docCsvDu } from './xuat-json-unity.mjs';

const GAME = resolve(fileURLToPath(new URL('../', import.meta.url)));
const SRC = join(GAME, 'greybox-web/src');
const goc = dirname(process.execPath);
const tim = [goc, ...readdirSync(goc, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(goc, d.name))].map((d) => join(d, 'resources/app/extensions/node_modules/typescript/lib/typescript.js')).find(existsSync);
if (!tim) throw new Error('Không thấy TypeScript của VS Code. Chạy bằng Code.exe với ELECTRON_RUN_AS_NODE=1');
const ts = createRequire(import.meta.url)(tim);
const K = ts.SyntaxKind;

// [đường dẫn, hệ thống, cần cho Unity, có liệt kê cả số trong công thức]. Dòng đầu khớp thì lấy.
const NHOM = [
  [/^(nhan-vat\/(so-do|mau|dung|khoi|hinh-2d)|am-thanh\/nhac-a|tram\/du-lieu|data\/(ho-song|chuong-1|dev))/, null], // dữ liệu sinh ra hay hình khối của model, có file riêng trong gói
  [/^core\/camera/, 'Camera', 'Có', true],
  [/^core\/(loop|noi-suy|input|world)/, 'Bước mô phỏng, điều khiển', 'Có', true],
  [/^(core|do-toc-do|trinh-chieu|splash|main)|^render\/(nong|dan|cuon|phu-nap|ghep-hinh|anh|cho|goc-nhin|hinh)\b/, 'Riêng bản web (tải trang, bộ nhớ, trình duyệt)', 'Không', false],
  [/^player/, 'Người chơi', 'Có', true],
  [/^gear/, 'Dụng cụ, vũ khí', 'Có', true],
  [/^creature/, 'Driftlife, Scrapmaw', 'Có', true],
  [/^hazard/, 'Hazard', 'Có', true],
  [/^map/, 'Map', 'Có', true],
  [/^(game|data|params)/, 'Tiến trình, cài đặt', 'Có', true],
  [/^trade/, 'Cảng, giao thương', 'Có', true],
  [/^tram\/index/, 'Trạm', 'Có', true],
  [/^metrics/, 'Số đo chơi thử', 'Tham khảo', false],
  [/^am-thanh\/(index|may|giong)/, 'Âm thanh, nhạc', 'Có', true],
  [/^am-thanh/, 'Âm thanh, nhạc', 'Có', false], // số trong công thức của nhac*.mjs là nốt và tiếng đàn, đã ra WAV
  [/^nhan-vat\/(dang|buoc|viec)/, 'Dáng nhân vật', 'Có', true],
  [/^nhan-vat/, 'Dáng nhân vật', 'Có', false], // số trong công thức của vu-khi.mjs là hình khối súng
  [/^render\/(hieu-ung-nguoi|dap-denh)/, 'Phản hồi, hiệu ứng, ánh sáng', 'Có', true], // rung, giật, trúng đòn, trôi
  [/^render\/(hieu-ung|troi|vfx|vo-node|bat|dung-cu|dem|anh-sang|khong-gian|hazard|song)/, 'Phản hồi, hiệu ứng, ánh sáng', 'Có', false],
  [/^render/, 'Cách vẽ trên web', 'Tham khảo', false],
  [/^(ui|tools|tram)/, 'Giao diện, chỉ dẫn', 'Tham khảo', false],
];
const nhomCua = (f) => NHOM.find(([re]) => re.test(f));

// Hằng số mã không có chú thích: nghĩa đọc từ chỗ dùng. [đơn vị, nghĩa]
const NGHIA = {
  'core/loop.mjs DT': ['giây', 'một bước mô phỏng, 1/50 giây'],
  'core/loop.mjs MAX_STEPS_PER_FRAME': ['bước', 'mỗi khung hình chạy bù nhiều nhất chừng này bước, máy chậm hơn thì game chậm lại'],
  'core/camera.mjs SCREEN_H': ['px', 'chiều cao khung thiết kế, đi cùng SCREEN_W'],
  'core/camera.mjs BASE_SIZE': ['u', 'orthographic size chuẩn (nửa chiều cao khung), PX_U tính theo số này. Cỡ đang chơi ở bảng Camera của GreyboxMap.json'],
  'core/camera.mjs PX_U': ['px', '1 u dài 108 px trên màn 1080 khi size là 5, chưa tính góc'],
  'core/camera.mjs PX_X': ['px', 'phần ngang trên màn của 1 u theo X hoặc Z, ở góc 45, 45'],
  'core/camera.mjs PX_Y': ['px', 'phần dọc trên màn của 1 u theo X hoặc Z, ở góc 45, 45'],
  'core/camera.mjs PX_H': ['px', 'phần dọc trên màn của 1 u chiều cao'],
  'core/camera.mjs YAW': ['độ', 'camera xoay quanh trục đứng'],
  'core/camera.mjs PITCH': ['độ', 'camera chúi xuống'],
  'creature/duong.mjs BUOC': ['', 'tám hướng đi của ô khi dò đường: [dx, dz, độ dài bước]'],
  'creature/duong.mjs N': ['', 'cỡ lưới để đổi ô thành một số, chỉ là cách lưu'],
  'creature/duong.mjs GOC': ['độ', 'các góc lệch thử dần sang hai bên khi hướng thẳng bị chặn'],
  'map/ghep-dang.mjs LAN_THU': ['', 'số lần thử ghép lại khi một seed không ghép được, hết thì dùng map dự phòng'],
  'map/ghep.mjs SIDES.E': ['', 'hướng cổng của chunk: [dx, dy, cổng đối diện]'],
  'map/ghep.mjs SIDES.W': ['', 'như SIDES.E'],
  'map/ghep.mjs SIDES.N': ['', 'như SIDES.E'],
  'map/ghep.mjs SIDES.S': ['', 'như SIDES.E'],
  'player/collision.mjs MAX_ITER': ['', 'số lần đẩy ra khỏi vật cản nhiều nhất trong một bước'],
  'render/bat.mjs RING_PAD': ['px', 'vòng bắt rộng hơn thân con vật'],
  'render/bat.mjs RING_MIN': ['px', 'đường kính nhỏ nhất của vòng bắt'],
  'render/bat.mjs DASH': ['px', 'nét đứt của vòng: vẽ, hở'],
  'render/bat.mjs CARD.w': ['px', 'thẻ phản hồi lúc bắt: rộng'],
  'render/bat.mjs CARD.h': ['px', 'thẻ phản hồi lúc bắt: cao'],
  'render/bat.mjs CARD.lift': ['px', 'thẻ phản hồi lúc bắt: cách con vật lên trên'],
  'render/dem.mjs NIGHT_MAX': ['', 'mức tối ban đêm cao nhất cho phép, từ 0 tới 1'],
  'render/dem.mjs THAN_BU': ['', 'phần sáng bù cho thân tàu ban đêm'],
  'render/hazard.mjs HOLD': ['giây', 'mũi tên báo hazard ở mép màn giữ nguyên chỗ thêm chừng này sau khi hết điều kiện'],
  'render/hieu-ung-song.mjs VIEN_KHUC': ['px', 'đường viền của một mảnh vỡ khi Driftlife chết'],
  'render/song-sau.mjs TRAN_CON': ['con', 'số Driftlife nền nhiều nhất cùng lúc, chỉ là hình'],
  'render/song-sau.mjs SO.Near.L2': ['con', 'số con mỗi đàn ở lớp L2 khu Gần: ít nhất, nhiều nhất'],
  'render/song-sau.mjs SO.Mid.L2': ['con', 'như trên, khu Giữa'],
  'render/song-sau.mjs SO.Far.L2': ['con', 'như trên, khu Xa'],
  'render/song.mjs SPECIES.DL-G01.height': ['u', 'chiều cao thân dùng để đặt nhãn và đổ bóng, Driftmoth'],
  'render/song.mjs SPECIES.DL-G02.height': ['u', 'như trên, Skitter Ray'],
  'render/song.mjs SPECIES.DL-G04.height': ['u', 'như trên, Sting Krill'],
  'render/song.mjs SPECIES.DL-G05.height': ['u', 'như trên, Arc Eel'],
  'render/song.mjs UNKNOWN.height': ['u', 'như trên, loài chưa khai'],
  'render/song.mjs BOSS_BODY.height': ['u', 'như trên, thân Scrapmaw'],
  'render/song.mjs BOSS_ANCHOR.height': ['u', 'như trên, neo Scrapmaw'],
  'render/song.mjs GIAY_GAP': ['giây', 'vừa đụng độ một con thì còn hiện thanh máu của nó thêm chừng này'],
  'data/cai-dat.mjs CO_GIAO_DIEN': ['lần', 'các cỡ chữ chọn được trong Cài đặt'],
  'game/index.mjs PHIEN_BAN': ['', 'phiên bản bản lưu của web'],
  'game/so-tam.mjs HE_SO_SUIT_CAP_1': ['lần', 'UPG-ENV-1: hệ số hao Oxy khi có nâng cấp Suit cấp 1'],
  'tram/index.mjs PX_U_TRANH': ['px', 'tranh trạm vẽ 55 px cho 1 u'],
};
// Bỏ: đổi radian và độ, bảng thứ tự file, và những bảng đã có file riêng trong gói (05_AmThanh/bang-am.csv).
const DOI_GOC = [Math.PI * 2, Math.PI / 180, 180 / Math.PI, -Math.PI / 2, Math.PI].map((v) => String(Number(v.toPrecision(10))));
const BO = (s) => DOI_GOC.includes(String(s.giaTri)) || /^am-thanh\/bang\.mjs AM\./.test(s.khoa) || /^am-thanh\/index\.mjs (LOAI|DON|TAU|NUT)\b/.test(s.khoa) || /^nhan-vat\/dang\.mjs DANG_THANG/.test(s.khoa)
  || /^player\/params\.mjs OPTIONAL\./.test(s.khoa) || /\bparam\(ctx, '/.test(s.ma ?? '') // số dự phòng khi thiếu dữ liệu, số thật ở CSV và map
  || (/Math\.PI/.test(s.ma ?? '') && /^(180|360)(; (180|360))*$/.test(s.giaTri));

/** Đơn vị, chỉ nhận khi lời chú thích mở đầu bằng đơn vị ("u, chỗ khí rò", "giây"). Nhắc giữa câu thì có khi là đơn vị của thứ khác. */
export const donVi = (chu) => /^(u\/s|u|giây|ms|px|độ|%|bước)(?=$|[,.:;)]| (?:mỗi|của|theo|kể|thêm|tính))/.exec(chu)?.[1] ?? '';
export const nhanCua = (chu) => /\b(LOCKED|PROTOTYPE|REFERENCE|PROPOSED|TBD)\b/.exec(chu)?.[1] ?? (/TẠM|số GDM điền/.test(chu) ? 'PROPOSED' : 'chưa ghi');
export const nguonCua = (chu) => [...new Set(chu.match(/[\w-]+\.md(?: (?:mục |bảng |luật )?[\w.]+)?|\bGD-\d+|\bTBD-\d+|\bDEC-\d+|\bART-\d+|\blog-gdm-tu-quyet \d+|Lead \d{4}-\d\d-\d\d|\bB\d+(?:\.\d+)?\b/g) ?? [])].join(' '); // chỉ những gì chú thích nêu

const chuCua = (s) => s.split('\n').map((d) => d.replace(/^\s*(\/\*\*?|\*\/|\*|\/\/+)\s?/, '').replace(/\*\/\s*$/, '')).join(' ').replace(/\s+/g, ' ').trim();
const lam = (v) => (typeof v === 'number' ? String(Number(v.toPrecision(10))) : v);

/** Mọi số của một file. ma: nội dung. congThuc: kèm số nằm trong công thức. Trả [{ ten, giaTri, dong, yNghia, chu, loai }]. */
export function docSo(ma, congThuc = false) {
  const f = ts.createSourceFile('a.mjs', ma, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const dong = (n) => f.getLineAndCharacterOfPosition(n.getStart(f)).line;
  const cacDong = ma.split(/\r?\n/);
  const biet = new Map(Object.entries({ 'Math.PI': Math.PI, 'Math.SQRT2': Math.SQRT2, 'Math.SQRT1_2': Math.SQRT1_2 }));
  const tinh = (n) => { // giá trị tĩnh, undefined khi không tính được
    if (ts.isNumericLiteral(n)) return Number(n.text);
    if (ts.isParenthesizedExpression(n)) return tinh(n.expression);
    if (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken) { const v = tinh(n.operand); return typeof v === 'number' ? -v : undefined; }
    if (ts.isIdentifier(n) || ts.isPropertyAccessExpression(n)) return biet.get(n.getText(f));
    if (ts.isBinaryExpression(n)) {
      const [a, b] = [tinh(n.left), tinh(n.right)];
      if (typeof a !== 'number' || typeof b !== 'number') return undefined;
      return { [K.PlusToken]: a + b, [K.MinusToken]: a - b, [K.AsteriskToken]: a * b, [K.SlashToken]: a / b, [K.AsteriskAsteriskToken]: a ** b }[n.operatorToken.kind];
    }
    if (ts.isArrayLiteralExpression(n)) { const ds = n.elements.map((x) => (ts.isStringLiteral(x) ? x.text : tinh(x))); return ds.length && ds.every((v) => v !== undefined) ? ds : undefined; }
    if (ts.isCallExpression(n) && n.expression.getText(f) === 'Object.freeze') return tinh(n.arguments[0]);
    return undefined;
  };
  const coSo = (v) => (Array.isArray(v) ? v.some(coSo) : typeof v === 'number');
  const chuThich = (n) => { // cùng dòng với chỗ kết thúc, không có thì ngay phía trên
    const cuoi = ts.getTrailingCommentRanges(ma, n.end) ?? [];
    const sauPhay = /^[,;]/.test(ma.slice(n.end)) ? ts.getTrailingCommentRanges(ma, n.end + 1) ?? [] : [];
    const canh = [...cuoi, ...sauPhay];
    if (canh.length) return chuCua(canh.map((r) => ma.slice(r.pos, r.end)).join('\n'));
    const tren = (ts.getLeadingCommentRanges(ma, n.getFullStart()) ?? []).filter((r) => dongCuaViTri(r.pos) !== dongCuaViTri(n.getFullStart()) || n.getFullStart() === 0 || ma.slice(0, r.pos).endsWith('\n'));
    return chuCua(tren.slice(-3).map((r) => ma.slice(r.pos, r.end)).join('\n'));
  };
  const dongCuaViTri = (p) => f.getLineAndCharacterOfPosition(p).line;
  const ra = [];
  const daGhi = new Set(); // nút số đã thuộc một hằng số có tên
  const danhDau = (n) => { if (ts.isNumericLiteral(n)) daGhi.add(n.pos); ts.forEachChild(n, danhDau); };
  const them = (ten, n, giaTri, chu, cha) => { danhDau(n); ra.push({ ten, giaTri: Array.isArray(giaTri) ? JSON.stringify(giaTri) : lam(giaTri), dong: dong(n) + 1, chu: chu || cha, rieng: !!chu, loai: 'hằng số' }); };
  const mo = (ten, n, chu, cha) => {
    if (ts.isCallExpression(n) && n.expression.getText(f) === 'Object.freeze') { mo(ten, n.arguments[0], chu, cha); return; }
    const v = tinh(n);
    if (v !== undefined) { if (coSo(v)) them(ten, n, v, chu, cha); return; }
    if (ts.isObjectLiteralExpression(n)) {
      for (const p of n.properties) if (ts.isPropertyAssignment(p)) mo(`${ten}.${p.name.text ?? p.name.getText(f)}`, p.initializer, chuThich(p), chu || cha);
    } else if (ts.isArrayLiteralExpression(n)) n.elements.forEach((x, i) => mo(`${ten}[${i}]`, x, chuThich(x), chu || cha));
  };
  for (const s of f.statements) {
    if (!ts.isVariableStatement(s) || !(s.declarationList.flags & ts.NodeFlags.Const)) continue;
    const chu = chuThich(s);
    for (const d of s.declarationList.declarations) {
      if (!d.initializer) continue;
      if (ts.isArrayBindingPattern(d.name) && ts.isArrayLiteralExpression(d.initializer)) { d.name.elements.forEach((e, i) => { const n = d.initializer.elements[i]; const v = n && tinh(n); if (typeof v === 'number') { biet.set(e.name.text, v); them(e.name.text, n, v, chu, ''); } }); continue; }
      if (!ts.isIdentifier(d.name)) continue;
      const v = tinh(d.initializer);
      if (typeof v === 'number') biet.set(d.name.text, v);
      mo(d.name.text, d.initializer, chu, '');
    }
  }
  if (congThuc) {
    const ham = [];
    const theoDong = new Map();
    const chuHam = []; // lời chú thích của hàm đang ở trong
    const di = (n) => {
      const ten = (ts.isFunctionDeclaration(n) || ts.isMethodDeclaration(n)) && n.name ? n.name.getText(f)
        : ts.isVariableDeclaration(n) && n.initializer && (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer)) ? n.name.getText(f)
          : ts.isPropertyAssignment(n) && (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer)) ? n.name.getText(f) : null;
      if (ten) { ham.push(ten); const c = chuThich(ts.isVariableDeclaration(n) ? n.parent.parent : n); chuHam.push(c && /^\s*(\/\/|\/\*)/.test(ma.slice(n.getFullStart(), n.getStart(f)).trim() || ma.slice((ts.isVariableDeclaration(n) ? n.parent.parent : n).getFullStart(), (ts.isVariableDeclaration(n) ? n.parent.parent : n).getStart(f)).trim()) ? c : chuHam.at(-1) ?? ''); }
      if (ts.isNumericLiteral(n) && !daGhi.has(n.pos) && ![0, 1, 2].includes(Number(n.text)) && !ts.isElementAccessExpression(n.parent) && !(ts.isCallExpression(n.parent) && /\.(slice|substring|toFixed|padStart|toPrecision|toString|fill|at)$/.test(n.parent.expression.getText(f))) && Number(n.text) < 1e6 && !/^0x/i.test(n.getText(f)) && Number(n.text) > 1e-6) {
        const d = dong(n);
        const am = ts.isPrefixUnaryExpression(n.parent) && n.parent.operator === K.MinusToken;
        const dongMa = cacDong[d].trim();
        const tren = /^\s*\/\/\s*(.+)$/.exec(cacDong[d - 1] ?? '')?.[1];
        const rieng = /\/\/\s*(.+)$/.exec(dongMa)?.[1] ?? tren ?? '';
        const chu = rieng || (chuHam.at(-1) ? `Trong hàm: ${chuHam.at(-1)}` : '');
        const v = `${am ? '-' : ''}${lam(Number(n.text))}`;
        const cu = theoDong.get(d); // mỗi dòng mã một dòng bảng
        if (cu) { cu.giaTri += `; ${v}`; } else {
          const m = { ten: ham.length ? ham.join('.') : '(ngoài hàm)', giaTri: v, dong: d + 1, chu, rieng: !!rieng, loai: 'trong công thức', ma: dongMa.replace(/\s*\/\/.*$/, '') };
          theoDong.set(d, m);
          ra.push(m);
        }
      }
      ts.forEachChild(n, di);
      if (ten) { ham.pop(); chuHam.pop(); }
    };
    di(f);
  }
  return ra;
}

/** Nghĩa do người viết mã ghi thêm, khớp theo File, Ten, GiaTri. Trùng khóa thì áp cho mọi dòng. */
const NGHIA_THEM = join(GAME, 'ban-giao/unity/_phan/nghia-so.csv');
export const docNghia = (chu) => new Map(docCsvDu(chu.replace(/^\uFEFF/, '')).filter((h) => h.YNghia).map((h) => [`${h.File}|${h.Ten}|${h.GiaTri}`, h]));

export function gomSo(nghiaThem = existsSync(NGHIA_THEM) ? docNghia(readFileSync(NGHIA_THEM, 'utf8')) : new Map()) {
  const ra = [];
  for (const p of readdirSync(SRC, { recursive: true }).map((t) => t.replaceAll('\\', '/')).filter((t) => t.endsWith('.mjs')).sort()) {
    const nhom = nhomCua(p);
    if (!nhom) throw new Error(`${p} chưa thuộc nhóm nào trong NHOM`);
    if (!nhom[1]) continue;
    for (const s of docSo(readFileSync(join(SRC, p), 'utf8'), nhom[3])) {
      s.khoa = `${p} ${s.ten}`;
      if (BO(s)) continue;
      const them = s.loai === 'hằng số' && NGHIA[s.khoa];
      const file = `greybox-web/src/${p}`;
      const nguoi = nghiaThem.get(`${file}|${s.ten}|${s.giaTri}`);
      ra.push({ ...s, ...(them && { chu: them[1], dv: them[0] }), ...(nguoi && { chu: nguoi.YNghia, nhan: nguoi.Nhan === 'chưa ghi' ? '' : nguoi.Nhan, themTay: true }), file, he: nhom[1], can: nhom[2] });
    }
  }
  const thu = ['Có', 'Tham khảo', 'Không'];
  return ra.sort((a, b) => thu.indexOf(a.can) - thu.indexOf(b.can) || a.he.localeCompare(b.he, 'vi') || (a.loai === b.loai ? 0 : a.loai === 'hằng số' ? -1 : 1));
}

const o = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; };
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ds = gomSo();
  const ra = resolve(process.argv[2] ?? join(GAME, 'ban-giao/unity/so-trong-ma.csv'));
  const dau = ['HeThong', 'CanChoUnity', 'Loai', 'Ten', 'GiaTri', 'DonVi', 'YNghia', 'Nhan', 'Nguon', 'File', 'Dong', 'DoanMa'];
  writeFileSync(ra, `\uFEFF${[dau, ...ds.map((s) => [s.he, s.can, s.loai, s.ten, s.giaTri, s.dv ?? (s.rieng ? donVi(s.chu) : ''), s.chu || 'chưa ghi', s.nhan || nhanCua(s.chu), nguonCua(s.chu), s.file, s.dong, s.ma ?? ''])].map((h) => h.map(o).join(',')).join('\r\n')}\r\n`);
  const dem = {};
  for (const s of ds) { const k = `${s.can} | ${s.he}`; (dem[k] ??= [0, 0, 0])[s.loai === 'hằng số' ? 0 : 1]++; if (!s.chu) dem[k][2]++; }
  console.log(`${ds.length} số, ${ds.filter((s) => s.themTay).length} dòng lấy nghĩa ở nghia-so.csv -> ${ra}`);
  for (const [k, [a, b, c]] of Object.entries(dem)) console.log(`  ${k}: ${a} hằng số, ${b} trong công thức, ${c} chưa ghi nghĩa`);
}
