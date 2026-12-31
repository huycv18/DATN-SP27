// kiem-cheat.mjs <gom> <ảnh> <edge>: trên gói sẽ đăng, chạm ở 962 x 325. Ván thật -> cheat -> tải lại trang -> Về ván thật -> phải y như trước
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]); const ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href);
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': KIEU[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); }); const url = `http://127.0.0.1:${may.address().port}/`;
let rot = 0; const ghi = (d, t, them = '') => { if (!d) rot++; console.log(d ? 'ĐẠT' : 'RỚT', t, them); };
const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ'); e.dong(); process.exit(2); }, 85000);
const cho = async () => { for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1200); };
const bam = async (chu, dung = false) => { const c = await e.chay(`(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).find((b)=>${dung ? `b.textContent.trim()==='${chu}'` : `b.textContent.includes('${chu}')`});b?.click();return b?b.textContent.trim().slice(0,60):null})()`); await e.ngu(700); return c; };
const luu = () => e.chay("localStorage.getItem('KHOA')".replace('KHOA', process.argv[5])); const gon = (t) => { const o = JSON.parse(t); return JSON.stringify(o); };
try {
  await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: 962, height: 325, deviceScaleFactor: 2, mobile: true }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.toi(url); await cho();
  await e.chay("(async()=>{const G=await import('/src/game/index.mjs');const c=greybox.ctx;G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});c.game.flags.canh=[];c.game.storage.items['RES-101']=9;localStorage.setItem('novent.choi',JSON.stringify(c.game));return 1})()"); await e.ngu(1500);
  await e.chay("(()=>{const k='novent.caidat';const d=JSON.parse(localStorage.getItem(k)||'{}');d.bangCheat=true;localStorage.setItem(k,JSON.stringify(d));return 1})()");
  await e.toi(url); await cho(); ghi(!!(await bam('Chơi tiếp')), 'mở lại ván thật'); await e.ngu(2500);
  const that = await luu(); const tallyThat = JSON.stringify(JSON.parse(that)?.storage?.items); ghi(!!that, 'có ván thật', `Kho ${tallyThat}, ${that.length} ký tự`);
  ghi(!!(await bam('Cheat', true)), 'nút Cheat bấm được'); await bam('Đồ và Tally'); ghi(!!(await bam('Tally +10.000')), 'cộng Tally'); await bam('Tiến trình'); ghi(!!(await bam('Ngay trước Scrapmaw')), 'nhảy mốc'); await e.ngu(1500);
  writeFileSync(join(ra, 'cheat.png'), await e.chup()); ghi((await luu()) !== that, 'ván đang chạy đã khác');
  const giu = await e.chay("localStorage.getItem('novent.choi.that')"); ghi(!!giu && giu.includes(that.slice(1, 200)) || giu === that, 'ván thật được giữ nguyên chuỗi', `${giu?.length} ký tự`);
  await e.toi(url); await cho(); await bam('Chơi tiếp'); await e.ngu(2500); ghi(/Ván cheat/.test(await e.chay('document.body.innerText')), 'tải lại trang vẫn ghi Ván cheat');
  for (let i = 0; i < 12 && ((await bam('Bỏ qua')) || (await bam('Tiếp', true))); i++);
  await bam('Cheat', true); ghi(!!(await bam('Về ván thật')), 'bấm Về ván thật'); writeFileSync(join(ra, 've-that.png'), await e.chup());
  await bam('Về ván thật');
  await e.ngu(2500); const sau = await luu(); const [a, b] = [JSON.parse(that), JSON.parse(sau)]; const lech = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
  ghi(gon(sau) === gon(that), 'ván trở lại y như trước', `lệch: ${lech.join(', ') || 'không'}`); ghi(!(await e.chay("localStorage.getItem('novent.choi.that')")), 'bản giữ đã dọn');
} catch (l) { ghi(false, 'lỗi', l.message); } finally { clearTimeout(het); await e.dong(); may.closeAllConnections(); may.close(); } console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); process.exit(rot ? 1 : 0);
