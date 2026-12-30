// GD-205: ở ba cỡ điện thoại, không chữ nào trên bất kỳ màn mẫu nào nhỏ hơn 13 px thật. Mở Edge (tự tắt, tối đa 90 giây).
//   cd projects/game-moi && node tools/soi-chu.mjs [rộng cao] [--anh <thư mục>] [--chi ngu,khoang,tram]
// Cả bộ mẫu lâu hơn 90 giây thì chạy theo nhóm bằng --chi.
// GD-212: hộp giữa màn (tên, nút X, nút bấm, dòng lý do) phải nằm trọn trong màn.
// Thoát 1 nếu có chữ nhỏ hơn mức hoặc hộp bị cắt. Chữ vẽ trên canvas và trong hình thì không đo được.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { moEdge } from './am-thanh/edge.mjs';
import { MODULE_ORDER } from '../greybox-web/src/core/world.mjs';

const GOC = fileURLToPath(new URL('../', import.meta.url));
const TOI_THIEU = 13;
const CO = [[750, 260], [962, 325], [667, 375]];
const tham = process.argv.slice(2);
const lay = (co) => { const i = tham.indexOf(co); return i < 0 ? null : tham[i + 1]; };
const anh = lay('--anh'), chi = lay('--chi')?.split(',');
const co = /^\d+$/.test(tham[0] ?? '') ? [[+tham[0], +tham[1]]] : CO;
if (anh) mkdirSync(anh, { recursive: true });

const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.css': 'text/css', '.csv': 'text/csv' };
const may = createServer((q, s) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  // Máy chủ dev khai module đang có; thiếu 'tools' thì trạm không có HUD của người chơi.
  if (p.endsWith('/greybox-web/modules.json')) { s.writeHead(200, { 'content-type': K['.json'] }); return s.end(JSON.stringify([...MODULE_ORDER, 'tools'])); }
  try { const d = readFileSync(join(GOC, p.endsWith('/') ? `${p}index.html` : p)); s.writeHead(200, { 'content-type': K[extname(p) || '.html'] ?? 'application/octet-stream' }); s.end(d); } catch { s.writeHead(404); s.end(); }
});
await new Promise((r) => may.listen(0, '127.0.0.1', r));
const e = await moEdge(1100, 700);
const dong = async (ma) => { await e.dong(); may.closeAllConnections(); may.close(); process.exit(ma); };
setTimeout(() => { console.log('HẾT GIỜ'); dong(2); }, 88000).unref();

// Cỡ thật = font-size nhân mọi transform scale của các lớp bọc ngoài.
const DO = `(() => {
  const ti = (n) => { let t = 1; for (; n && n !== document.body; n = n.parentElement) { const m = getComputedStyle(n).transform; if (m !== 'none') t *= Math.abs(new DOMMatrix(m).d); } return t; };
  const ra = [];
  const di = document.createTreeWalker(document.querySelector('.ui-goc'), NodeFilter.SHOW_TEXT);
  for (let n; (n = di.nextNode());) {
    const e = n.parentElement, chu = n.textContent.trim();
    if (!chu || !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) continue;
    const px = parseFloat(getComputedStyle(e).fontSize) * ti(e);
    if (px < ${TOI_THIEU} - 0.05) ra.push([Math.round(px * 10) / 10, chu.slice(0, 24), e.className || e.tagName]);
  }
  return ra;
})()`;

const DO_HOP = `[...document.querySelectorAll('.ui-hop, .ui-hop :is(h2, .ui-x, .ui-nut, .ui-ly-do)')].filter((e) => e.getClientRects().length)
  .filter((e) => { const r = e.getBoundingClientRect(); return r.top < -0.5 || r.left < -0.5 || r.bottom > innerHeight + 0.5 || r.right > innerWidth + 0.5; })
  .map((e) => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, Math.round(r.top), Math.round(r.bottom)]; })`;

let hong = 0;
try {
  await e.lenh('Page.enable');
  for (const [w, h] of co) {
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: anh ? 3 : 1, mobile: true });
    await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?cham=1`);
    for (let i = 0; i < 150 && !(await e.chay("!!document.querySelector('.cot-menu')").catch(() => false)); i++) await e.ngu(200);
    const ds = await e.chay("import('/greybox-web/src/ui/danh-sach.mjs').then((m) => m.MAN.flatMap((x, i) => Object.keys(x.mau ?? {}).map((mau) => [i, x.id, mau])))");
    let soMau = 0;
    for (const [i, ten, mau] of ds.filter((x) => !['hud', 'tram', 'cang'].includes(x[1]))) {
      if (chi && !chi.includes(ten)) continue;
      const loi = await e.chay(`(async () => {
        const [{ MAN }, L] = await Promise.all([import('/greybox-web/src/ui/danh-sach.mjs'), import('/greybox-web/src/ui/lop.mjs')]);
        const m = MAN[${i}], lop = L.lopChung(document.querySelector('canvas'));
        lop.dong(); window.soiHud?.remove(); document.querySelector('.ui-goc .ui-mo-dau')?.remove();
        const mo = structuredClone(m.mau[${JSON.stringify(mau)}]);
        try { if (m.hud) { window.soiHud = m.dung(mo, {}); lop.hud.append(window.soiHud); } else lop.mo('soi-' + ${i} + ${JSON.stringify(mau)}, mo, (x) => m.dung(x, {})); } catch (l) { return String(l); }
        return null;
      })()`);
      await e.ngu(120);
      if (loi) { console.log(`${w}x${h} ${ten} / ${mau}: LỖI ${loi.slice(0, 120)}`); hong++; continue; }
      soMau++;
      const cat = await e.chay(DO_HOP);
      if (cat.length) { hong++; console.log(`${w}x${h} ${ten} / ${mau}: hộp bị cắt ${JSON.stringify(cat.slice(0, 4))}`); }
      const nho = await e.chay(DO);
      if (nho.length) { hong++; console.log(`${w}x${h} ${ten} / ${mau}: ${nho.length} chữ, nhỏ nhất ${Math.min(...nho.map((x) => x[0]))} px: ${JSON.stringify(nho.slice(0, 3))}`); }
      if (anh) { await e.ngu(600); writeFileSync(join(anh, `${w}-${ten}-${mau.replace(/[^\p{L}\p{N}]+/gu, '-')}.png`), await e.chup()); }
    }
    if (!chi || chi.includes('tram')) { // trạm của một ván mới, đúng HUD người chơi thấy
      await e.lenh('Page.reload');
      for (let i = 0; i < 150 && !(await e.chay("!!document.querySelector('.cot-menu') && !document.getElementById('tai')").catch(() => false)); i++) await e.ngu(200);
      await e.ngu(2000);
      await e.chay("(async () => { const G = await import('/greybox-web/src/game/index.mjs'); const c = greybox.ctx; G.choiMoi(c, { seed: 7, kho: G.khoTrinhDuyet(localStorage) }); c.game.flags.canh = []; })()");
      for (let i = 0; i < 100 && !(await e.chay("!!document.querySelector('.ui-the-muc-tieu')?.getClientRects().length")); i++) await e.ngu(200);
      await e.ngu(800);
      if (!(await e.chay("!!document.querySelector('.ui-the-muc-tieu')?.getClientRects().length"))) { hong++; console.log(`${w}x${h}: trạm không hiện ô nhiệm vụ`); }
      for (const buoc of ['trạm', 'mở ô nhiệm vụ']) {
        if (buoc !== 'trạm') { await e.chay("document.querySelector('.ui-the-muc-tieu')?.click()"); await e.ngu(500); }
        const nho = await e.chay(DO);
        if (nho.length) { hong++; console.log(`${w}x${h} ${buoc}: ${nho.length} chữ, nhỏ nhất ${Math.min(...nho.map((x) => x[0]))} px: ${JSON.stringify(nho.slice(0, 4))}`); }
        if (anh) writeFileSync(join(anh, `${w}-that-${buoc.replaceAll(' ', '-')}.png`), await e.chup());
      }
    }
    console.log(`${w}x${h}: đã đo ${soMau} màn mẫu`);
  }
} catch (l) { console.log('HỎNG', l.message); hong++; }
console.log(hong ? `RỚT ${hong}` : 'ĐẠT');
await dong(hong ? 1 : 0);
