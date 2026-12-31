// Từ gốc repo. Xem, đo, ghi phim mở đầu (art/C/47-phim-mo-dau) bằng Edge ẩn:
//   node art/tools/xem/phim.mjs chup <cảnh> <thư mục ra> 844 390 1 0.5,2,4   chụp khung ở các giây
//   node art/tools/xem/phim.mjs do <cảnh> - 750 260 3                        tốc độ khung, CPU chậm 4 lần
//   node art/tools/xem/phim.mjs ghi tat <file ra, không đuôi> 1080 498 1     ghi cả phim thành mp4
import { createServer } from 'node:http'; import { readFileSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';
const [, , kieu, canh, ra, w, h, d, ds] = process.argv; const { moEdge } = await import(pathToFileURL(process.cwd() + '/projects/game-moi/tools/am-thanh/edge.mjs')); const G = 'art/C/47-phim-mo-dau', TEP = { mjs: 'text/javascript', html: 'text/html', webp: 'image/webp' };
const may = createServer((q, s) => { try { const p = decodeURIComponent(q.url.split('?')[0]), b = readFileSync(G + p); s.writeHead(200, { 'content-type': TEP[p.split('.').pop()] }); s.end(b); } catch { s.writeHead(404); s.end(); } }); await new Promise((r) => may.listen(0, '127.0.0.1', r));
const e = await moEdge(+w, +h); setTimeout(async () => { console.log('HẾT GIỜ'); await e.dong(); process.exit(2); }, 240000).unref();
try {
  await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: +d, mobile: false }); await e.toi(`http://127.0.0.1:${may.address().port}/xem.html?${kieu === 'ghi' ? '' : `canh=${canh}&`}t=0`); for (let i = 0; i < 100 && !(await e.chay('window.san||0')); i++) await e.ngu(100);
  if (kieu === 'chup') for (const t of ds.split(',')) { await e.chay(`khung(${t})`); await e.ngu(60); writeFileSync(`${ra}/p${canh}-${t}.png`, await e.chup()); }
  if (kieu === 'do') { await e.lenh('Emulation.setCPUThrottlingRate', { rate: 4 }); console.log(canh, await e.chay(`(async()=>{const d=[];let c=performance.now();const t0=c;await new Promise((ok)=>{const f=()=>{const n=performance.now();d.push(n-c);c=n;const s=(n-t0)/1000;if(s>tong)return ok();khung(s);requestAnimationFrame(f)};requestAnimationFrame(f)});const x=(p)=>d.slice(1).sort((a,b)=>a-b)[Math.floor((d.length-1)*p)].toFixed(1);return JSON.stringify({fps:Math.round(d.length/tong),giuaMs:x(.5),p95Ms:x(.95)})})()`)); }
  if (kieu === 'ghi') {
    const r = await e.chay(`(async()=>{const c=document.querySelector('canvas');khung(0);const m=new MediaRecorder(c.captureStream(30),{mimeType:'video/mp4',videoBitsPerSecond:1500000}),B=[];m.ondataavailable=(x)=>B.push(x.data);m.start(1000);const d=performance.now();await new Promise((ok)=>{const f=()=>{const s=(performance.now()-d)/1000;if(s>=tong)return ok();khung(s);requestAnimationFrame(f)};f()});await new Promise((ok)=>{m.onstop=ok;m.stop()});const u=new Uint8Array(await new Blob(B).arrayBuffer());let z='';for(let i=0;i<u.length;i+=32768)z+=String.fromCharCode(...u.subarray(i,i+32768));window.__v=btoa(z);return __v.length})()`);
    let z = ''; for (let i = 0; i < r; i += 900000) z += await e.chay(`__v.slice(${i},${i + 900000})`); writeFileSync(ra + '.mp4', Buffer.from(z, 'base64'));
  }
} catch (l) { console.log(l.message); } finally { await e.dong(); may.closeAllConnections(); may.close(); } process.exit(0);
