// Máy chủ tĩnh của greybox web. Chỉ nghe 127.0.0.1, gốc là projects/game-moi/ để đọc được ban-giao/.
// Chạy: mục "greybox" trong .claude/launch.json.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync, watch } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname, join } from 'node:path';
import { MODULE_ORDER } from './src/core/world.mjs';

export const ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)));
const PORT = 8797;
const MODULES = [...MODULE_ORDER, 'tools'];
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.csv': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
};

// File cảnh PhotoCraft vừa lưu thì xuất hình rồi báo các trang đang mở nạp lại (GD-113).
const CANH = join(ROOT, '../../file-craft/PhotoCraft/canh');
const trang = new Set();
/** Cảnh nào đang đặt món mon trong kho canh/mon/: chỉ xuất lại các cảnh đó. Khóa hình có dạng "VG1|L3|004|<mon>...". */
export function canhDungMon(mon, thu = join(ROOT, 'greybox-web/anh/canh')) {
  const co = new RegExp(`\\|${mon}(?![\\w-])`);
  return readdirSync(thu).filter((t) => t.endsWith('.json') && Object.keys(JSON.parse(readFileSync(join(thu, t), 'utf8')).images).some((k) => co.test(k))).map((t) => t.slice(0, -5));
}
export function canhFileCanh(thu = CANH, lenh = ['tools/canh/xuat.mjs']) {
  if (!existsSync(thu)) return null;
  const doi = new Set();
  let hen = null;
  let dangChay = false;
  const chay = () => {
    if (dangChay || !doi.size) return;
    dangChay = true;
    const ma = [...doi];
    doi.clear();
    const p = spawn(process.execPath, [...lenh, ...ma], { cwd: ROOT, stdio: ['ignore', 'inherit', 'inherit'], windowsHide: true });
    p.on('error', (e) => console.error(e.message));
    p.on('close', (m) => {
      dangChay = false;
      console.log(m ? `Cảnh ${ma}: xuất hỏng, trang giữ hình cũ` : `Cảnh ${ma}: đã nạp`);
      if (!m) for (const r of trang) r.write(`data: ${ma}\n\n`);
      chay();
    });
  };
  return watch(thu, { recursive: true }, (_, ten) => {
    const m = /^(mon[\\/])?([\w-]+)\.pcraft$/.exec(ten ?? '');
    if (!m || !existsSync(join(thu, ten))) return;
    for (const c of m[1] ? canhDungMon(m[2]) : [m[2]]) doi.add(c);
    if (!doi.size) return; // món mới, chưa cảnh nào đặt
    clearTimeout(hen);
    hen = setTimeout(chay, 400); // PhotoCraft ghi file làm nhiều nhịp
  });
}

// Đường dẫn URL ra file trong ROOT, hoặc null nếu đi ra ngoài.
export function resolvePath(urlPath) {
  let path;
  try { path = decodeURIComponent(urlPath); } catch { return null; }
  if (path.includes('\0') || path.includes('\\') || path.includes(':')) return null;
  if (path.split('/').includes('..')) return null;
  const file = resolve(ROOT, `.${path.startsWith('/') ? path : `/${path}`}`);
  return file === ROOT || file.startsWith(ROOT + sep) ? file : null;
}

export async function handle(req, res) {
  const send = (code, body, type = 'text/plain; charset=utf-8', extra = {}) => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', ...extra });
    res.end(req.method === 'HEAD' ? undefined : body);
  };
  // Chặn trang ngoài trỏ tên miền về 127.0.0.1 để đọc file.
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host ?? '')) return send(403, 'Sai host');
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'Chỉ GET');
  const urlPath = req.url.split('?')[0];
  if (urlPath === '/') return send(302, '', 'text/plain', { Location: '/greybox-web/' });
  // Phần nào đã có index.mjs, để trang chỉ nạp module đang tồn tại.
  if (urlPath === '/greybox-web/modules.json') {
    const have = MODULES.filter((n) => existsSync(join(ROOT, 'greybox-web', 'src', n, 'index.mjs')));
    return send(200, JSON.stringify(have), TYPES['.json']);
  }
  if (urlPath === '/greybox-web/canh-moi') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
    res.write(':\n\n');
    trang.add(res);
    req.on('close', () => trang.delete(res));
    return undefined;
  }
  if (urlPath === '/favicon.ico') return send(204, '');
  let file = resolvePath(urlPath);
  if (!file) return send(403, 'Ngoài phạm vi');
  try {
    if ((await stat(file)).isDirectory()) {
      if (!urlPath.endsWith('/')) return send(302, '', 'text/plain', { Location: `${urlPath}/` });
      file = join(file, 'index.html');
    }
    send(200, await readFile(file), TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream');
  } catch {
    // Ảnh thử chưa có thì trả rỗng, để trang vẽ khối mà console không báo lỗi.
    if (urlPath.startsWith('/greybox-web/anh/') && /\.(png|webp|jpg|json)$/i.test(urlPath)) return send(204, '');
    send(404, 'Không có file');
  }
}

export function start(port = PORT) {
  const server = createServer(handle);
  return new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, '127.0.0.1', () => ok(server));
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await start();
  canhFileCanh();
  console.log(`Greybox web: http://127.0.0.1:${PORT}/greybox-web/`);
}
