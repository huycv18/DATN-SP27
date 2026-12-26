// Rút gọn mã lúc đóng gói: chỉ bỏ chú thích và khoảng trắng giữa các từ, không đổi tên, không đổi thứ tự.
// Dùng bộ đọc TypeScript có sẵn trong VS Code đang chạy script này, không tải gì thêm.
import { readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const DUOI = 'resources/app/extensions/node_modules/typescript/lib/typescript.js';
const goc = dirname(process.execPath);
const tim = [goc, ...readdirSync(goc, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(goc, d.name))].map((d) => join(d, DUOI)).find(existsSync);
const ts = tim && createRequire(import.meta.url)(tim);
if (!ts) console.warn('Không thấy TypeScript của VS Code, mã đóng gói giữ nguyên bản đọc được (nặng hơn chừng 2 MB)');

/** Các từ của mã, theo thứ tự. */
function tu(ma) {
  const f = ts.createSourceFile('a.mjs', ma, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
  if (f.parseDiagnostics.length) throw new Error(`mã hỏng: ${ts.flattenDiagnosticMessageText(f.parseDiagnostics[0].messageText, ' ')}`);
  const ra = [];
  const di = (n) => {
    if (n.kind >= ts.SyntaxKind.FirstJSDocNode && n.kind <= ts.SyntaxKind.LastJSDocNode) return;
    const con = n.getChildren(f);
    if (con.length) { for (const c of con) di(c); return; }
    const [dau, cuoi] = [n.getStart(f), n.end];
    if (cuoi > dau) ra.push([dau, cuoi]);
  };
  di(f);
  return ra;
}

export function rutGon(ma) {
  if (!ts) return ma;
  const ds = tu(ma);
  let ra = /^\s*\/\*[\s\S]*?\*\//.exec(ma)?.[0] ?? '';
  ra = /@license/.test(ra) ? `${ra.trim()}\n` : ''; // giữ giấy phép
  let cuoi = null;
  for (const [a, b] of ds) {
    if (cuoi !== null && a > cuoi) {
      const truoc = ma[cuoi - 1];
      const sau = ma[a];
      // Xuống dòng có thể đang thay dấu chấm phẩy, nên chỉ bỏ sau dấu chắc chắn chưa hết câu.
      if (/[\r\n]/.test(ma.slice(cuoi, a))) ra += /[{;,([]/.test(truoc) ? '' : '\n';
      else if (/[\w$+\-/"'`\\\u0080-\uffff]/.test(truoc) && /[\w$+\-/"'`#\\\u0080-\uffff]/.test(sau) || /\d/.test(truoc) && sau === '.') ra += ' ';
    }
    ra += ma.slice(a, b);
    cuoi = b;
  }
  // Tự kiểm: dãy từ trước và sau phải giống hệt.
  const lai = tu(ra);
  if (lai.length !== ds.length || lai.some(([a, b], i) => ra.slice(a, b) !== ma.slice(...ds[i]))) throw new Error('rút gọn làm đổi mã');
  return ra;
}
