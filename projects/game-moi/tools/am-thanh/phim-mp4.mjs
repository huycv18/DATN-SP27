#!/usr/bin/env node
// GD-207: xuất cả phim (hình, phụ đề, tiếng) ra mp4 bằng đúng bộ chiếu và bộ phát của game, trong Edge ẩn, không ra loa. In độ to từng cảnh.
// Đứng ở projects/game-moi:  ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/phim-mp4.mjs <A|B> <file ra.mp4>. Có giọng kể (bo-giong.json).
import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { moEdge } from './edge.mjs';
const [, , BAN, RA] = process.argv;
if (!/^[AB]$/.test(BAN ?? '') || !RA) throw new Error('Cách dùng: phim-mp4.mjs <A|B> <file ra.mp4>');
const WEB = fileURLToPath(new URL('../../greybox-web', import.meta.url));
const KIEU = { '.mjs': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp' };
const TRANG = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#000}#k{position:relative;width:750px;height:260px}</style><div id=k></div><script type=module>
const nap = (p) => import('/' + p);
const [{ dung }, { createMay }, { createTiengPhim }, { MUC_MAC_DINH }, { createGiong }] = await Promise.all(['src/ui/phim-mo-dau.mjs', 'src/am-thanh/may.mjs', 'src/am-thanh/phim.mjs', 'src/am-thanh/bang.mjs', 'src/am-thanh/giong.mjs'].map(nap));
const lay = (p) => fetch('/' + p).then((r) => r.json());
window.chay = async () => {
  const ac = new AudioContext({ sampleRate: 48000 });
  const ra = ac.createMediaStreamDestination(); // không nối loa
  Object.defineProperty(ac, 'destination', { get: () => ra });
  await ac.resume();
  const may = createMay(ac, { ngau: () => 0.5 });
  may.datMuc(MUC_MAC_DINH);
  await may.nap(await lay('am-thanh/phim-am-__BAN__.json'));
  const bo = createTiengPhim(may);
  const giong = createGiong({ may: () => may, gio: () => ac.currentTime, layGoi: () => lay('am-thanh/bo-giong.json'), giai: (b) => ac.decodeAudioData(Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer) });
  await giong.nap();
  const cv = Object.assign(document.createElement('canvas'), { width: 1500, height: 520 });
  const g = cv.getContext('2d');
  const luong = new MediaStream([...cv.captureStream(30).getVideoTracks(), ...ra.stream.getAudioTracks()]);
  const may_ghi = new MediaRecorder(luong, { mimeType: 'video/mp4', videoBitsPerSecond: 5e6, audioBitsPerSecond: 160000 });
  const manh = []; may_ghi.ondataavailable = (e) => manh.push(e.data);
  const moc = [];
  let xong, canh = null, t0;
  const het = new Promise((r) => { xong = r; });
  may_ghi.start(1000); t0 = performance.now();
  const goc = dung(true, {
    xongPhim: () => xong(),
    tiengPhim: (ma) => bo.keu(ma),
    giongPhim: (ma) => giong.canh(ma ? [ma] : []),
    dangNoi: () => giong.dangDoc(),
  });
  document.getElementById('k').append(goc);
  let dang = true;
  const ve = () => {
    if (!dang) return;
    requestAnimationFrame(ve);
    const c = goc.querySelector('canvas'), p = goc.querySelector('p');
    if (goc.dataset.canh !== canh) { canh = goc.dataset.canh; moc.push([+canh, (performance.now() - t0) / 1000]); }
    if (!canh) return;
    g.drawImage(c, 0, 0, 1500, 520);
    if (!p.hidden) { // phụ đề là lớp DOM, vẽ lại lên video theo đúng cỡ chữ trang đang tính
      const co = parseFloat(getComputedStyle(p).fontSize) * 2, chu = p.textContent;
      g.font = co + 'px "Segoe UI", sans-serif'; g.textAlign = 'center'; g.fillStyle = '#F3EFE6';
      const dong = [chu];
      if (g.measureText(chu).width > co * 40) { const k = chu.indexOf(' ', chu.length / 2); dong.splice(0, 1, chu.slice(0, k), chu.slice(k + 1)); }
      g.shadowColor = '#1D2045';
      dong.forEach((d, i) => { const y = 520 - co * 0.55 - (dong.length - 1 - i) * co * 1.3; for (const mo of [co * 0.6, co * 0.25, 3]) { g.shadowBlur = mo; g.fillText(d, 750, y); } });
      g.shadowBlur = 0;
    }
  };
  ve();
  await het;
  const hetLuc = (performance.now() - t0) / 1000;
  bo.keu(null); giong.canh([]);
  await new Promise((r) => setTimeout(r, 1200));
  dang = false;
  await new Promise((r) => { may_ghi.onstop = r; may_ghi.stop(); });
  const blob = new Blob(manh, { type: 'video/mp4' });

  // Đo trên chính file đã ghi: LKFS (lọc K gần đúng, không cổng), đỉnh mẫu.
  const am = await ac.decodeAudioData(await blob.arrayBuffer());
  const off = new OfflineAudioContext(am.numberOfChannels, am.length, am.sampleRate);
  const s = off.createBufferSource(); s.buffer = am;
  const cao = new BiquadFilterNode(off, { type: 'highshelf', frequency: 1681, gain: 4 }), thap = new BiquadFilterNode(off, { type: 'highpass', frequency: 38, Q: 0.5 });
  s.connect(cao).connect(thap).connect(off.destination); s.start();
  const k = await off.startRendering();
  const off2 = new OfflineAudioContext(1, am.length, am.sampleRate), s2 = off2.createBufferSource(); s2.buffer = am;
  s2.connect(new BiquadFilterNode(off2, { type: 'highpass', frequency: 300 })).connect(new BiquadFilterNode(off2, { type: 'lowpass', frequency: 3000 })).connect(off2.destination); s2.start();
  const giua = (await off2.startRendering()).getChannelData(0);
  const dbGiua = (a, b) => { const i0 = Math.round(a * am.sampleRate), i1 = Math.min(am.length, Math.round(b * am.sampleRate)); let q = 0; for (let i = i0; i < i1; i++) q += giua[i] ** 2; return +(10 * Math.log10(q / (i1 - i0) + 1e-12)).toFixed(1); };
  const db = (x) => +(10 * Math.log10(x + 1e-12)).toFixed(1);
  const do_ = (a, b) => {
    const sr = am.sampleRate, i0 = Math.round(a * sr), i1 = Math.min(am.length, Math.round(b * sr));
    let tong = 0, dinh = 0, to = 0, kep = 0;
    for (let c = 0; c < am.numberOfChannels; c++) {
      const x = am.getChannelData(c), y = k.getChannelData(c);
      for (let i = i0; i < i1; i++) { tong += y[i] * y[i]; const v = Math.abs(x[i]); if (v > dinh) dinh = v; if (v >= 0.999) kep++; }
      for (let j = i0; j + sr * 0.4 <= i1; j += sr * 0.1) { let p = 0; for (let i = j; i < j + sr * 0.4; i++) p += y[i | 0] ** 2; to = Math.max(to, p / (sr * 0.4)); }
    }
    return { lkfs: +(db(tong / ((i1 - i0) * am.numberOfChannels)) - 0.7).toFixed(1), toNhat: +(db(to) - 0.7).toFixed(1), dinh: +(20 * Math.log10(dinh + 1e-12)).toFixed(1), kep };
  };
  const bang = moc.map(([n, a], i) => ({ canh: n, tu: +a.toFixed(2), dai: +((moc[i + 1]?.[1] ?? hetLuc) - a).toFixed(2), ...do_(a, moc[i + 1]?.[1] ?? hetLuc), giua: dbGiua(a, moc[i + 1]?.[1] ?? hetLuc) }));
  const u = new Uint8Array(await blob.arrayBuffer());
  window.__b64 = ''; for (let i = 0; i < u.length; i += 32766) window.__b64 += btoa(String.fromCharCode(...u.subarray(i, i + 32766)));
  return { het: +hetLuc.toFixed(1), dai: window.__b64.length, bang };
};
window.sanSang = true;
</script>`;
const chu = createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(TRANG.replace('__BAN__', BAN)); }
  try { const d = readFileSync(join(WEB, p)); res.writeHead(200, { 'Content-Type': KIEU[extname(p)] ?? 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => chu.listen(0, '127.0.0.1', r));
const edge = await moEdge(750, 260, ['--autoplay-policy=no-user-gesture-required']);
try {
  await edge.lenh('Emulation.setDeviceMetricsOverride', { width: 750, height: 260, deviceScaleFactor: 2, mobile: false });
  await edge.toi(`http://127.0.0.1:${chu.address().port}/`);
  for (let i = 0; i < 50 && !(await edge.chay('!!window.sanSang')); i++) await edge.ngu(200);
  const kq = await edge.chay('chay()');
  let b = '';
  for (let i = 0; i < kq.dai; i += 2e6) b += await edge.chay(`window.__b64.slice(${i},${i + 2e6})`);
  writeFileSync(RA, Buffer.from(b, 'base64'));
  console.log(`bản ${BAN}, phim ${kq.het} giây. giua: mức dải 300 tới 3000 Hz (dB RMS)`); console.table(kq.bang);
} finally { await edge.dong(); chu.close(); }
