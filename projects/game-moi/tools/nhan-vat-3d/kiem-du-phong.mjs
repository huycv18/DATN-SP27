// GD-129: chạy ván thật trong Edge ở các ca hỏng đồ họa, đếm khung nào người chơi không vẽ được (tức ra khối trụ).
// node tools/nhan-vat-3d/kiem-du-phong.mjs [thư mục chụp]
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moEdge } from '../am-thanh/edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const ra = process.argv[2];
if (ra) mkdirSync(ra, { recursive: true });
let cham = null; // RegExp của file phải chờ 5 giây
const may = createServer((q, s) => (cham?.test(q.url) ? setTimeout(() => handle(q, s), 5000) : handle(q, s)));
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const goc = `http://127.0.0.1:${may.address().port}/greybox-web/`;

// Cài trước khi trang chạy: greybox được gán trước khung đầu, nên đếm được từ khung đầu.
function gai() {
  const gl = [];
  const cu = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kieu, them) { const c = cu.call(this, kieu, them); if (c && /^webgl/.test(kieu) && !them?.failIfMajorPerformanceCaveat) gl.push(c); return c; };
  window.mat = () => { const e = gl.at(-1).getExtension('WEBGL_lose_context'); e.loseContext(); return e; };
  const k = window.dem = { khung: 0, ba: 0, hai: 0, tru: 0, ms: [] };
  let g;
  Object.defineProperty(window, 'greybox', { get: () => g, set(v) {
    g = v;
    const r = v.ctx.render;
    const boc = (o, ten) => { if (!o || o.boc) return; const ve = o.ve; o.boc = 1; o.ve = function (...a) { const duoc = ve.apply(this, a); if (duoc) k[ten]++; else k.tru++; return duoc; }; };
    const draw = v.renderer.draw;
    let truoc = 0;
    v.renderer.draw = (...a) => {
      boc(r.nhanVat, 'ba'); boc(r.nguoi2d, 'hai');
      if ((!r.nhanVat || r.nhanVat.mat) && !r.nguoi2d) k.tru++;
      const t = performance.now(); if (truoc) k.ms.push(t - truoc); truoc = t; k.khung++;
      return draw(...a);
    };
  } });
}
const phim = "((c, x) => window.dispatchEvent(new KeyboardEvent(x, { code: c, key: c, bubbles: true })))";

async function ca(ten, { co = [], cho = null, lam = null, dich = '?choi=1' }) {
  cham = cho;
  const e = await moEdge(1920, 1080, co);
  try {
    await e.lenh('Page.enable');
    await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: `(${gai})()` });
    await e.toi(goc + dich);
    for (let i = 0; i < 60 && !(await e.chay('!!window.greybox')); i++) await e.ngu(250);
    for (const c of ['KeyD', 'KeyS']) { await e.chay(`${phim}('${c}', 'keydown')`); await e.ngu(1200); await e.chay(`${phim}('${c}', 'keyup')`); }
    if (lam) await lam(e);
    if (ra) writeFileSync(join(ra, `${ten}.png`), await e.chup());
    const k = await e.chay("(() => { const m = dem.ms.slice(10).sort((a, b) => a - b); return { ...dem, ms: undefined, giua: +m[m.length >> 1].toFixed(1), p95: +m[Math.floor(m.length * 0.95)].toFixed(1), net: greybox.ctx.render.canvas.width, ba3d: !!greybox.ctx.render.nhanVat }; })()");
    const dat = k.khung > 30 && k.tru === 0 && k.ba + k.hai > 0;
    console.log(`${dat ? 'ĐẠT' : 'RỚT'} ${ten} ${JSON.stringify(k)}`);
    return { dat, ...k };
  } finally { await e.dong(); }
}

const KHONG = ['--disable-gpu', '--disable-3d-apis'];
const ds = [];
try {
  ds.push(await ca('khong-webgl-tram', { co: KHONG }));
  ds.push(await ca('khong-webgl-ngoai', { co: KHONG, dich: '?map=seed:7', lam: (e) => e.ngu(5000) }));
  ds.push(await ca('mat-giua-chung', { lam: async (e) => { // mất rồi trình duyệt trả lại
    await e.chay('void (window.lai = window.mat())'); await e.ngu(1500);
    await e.chay('window.lai.restoreContext()'); await e.ngu(700);
    if (await e.chay('greybox.ctx.render.nhanVat.mat')) throw new Error('trả lại ngữ cảnh mà vẫn coi là mất');
  } }));
  ds.push(await ca('mat-han', { lam: async (e) => { // không trả lại, game tự dựng mới sau 5 giây
    await e.chay('void window.mat()'); await e.ngu(6500);
    if (await e.chay('greybox.ctx.render.nhanVat.mat')) throw new Error('không tự dựng lại');
  } }));
  ds.push(await ca('nap-cham-3d', { cho: /three\.module/, lam: (e) => e.ngu(1500) }));
  ds.push(await ca('nap-cham-het', { cho: /three\.module|anh\/nhan-vat/ }));
} finally { may.closeAllConnections(); may.close(); }
process.exitCode = ds.length === 6 && ds.every((d) => d.dat) ? 0 : 1;
