// GD-139: ban đêm vật cản sáng ít nhất 1,6 lần nền ngay sau nó. Cần Edge, chạy riêng, đứng ở greybox-web:
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" test/vat-dem.mjs [thư mục lưu ảnh đêm]
// Mỗi vật chụp đêm và ngày, có nó và không có nó. Điểm ảnh đổi ở cặp ngày là vật (kể cả bóng), so độ sáng cùng các điểm đó ở cặp đêm.
import { createServer } from 'node:http';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moEdge } from '../../tools/am-thanh/edge.mjs';
import { handle } from '../phuc-vu.mjs';

const SAN = 1.6;
const VAT = [['Gần', 'EMBER-004'], ['Gần', '0-7:V6'], ['Giữa', 'BO-DAC-258'], ['Xa', 'DA-Far-9-1'], ['Xa', '11-6:V5'], ['Xa', 'SONG-TAU-001-55'], ['Gần', 'BO-LON-001']];
const luu = process.argv[2];
const may = createServer((q, s) => handle(q, s));
await new Promise((r) => may.listen(0, '127.0.0.1', r));
const e = await moEdge(1920, 1080);
const het = setTimeout(async () => { console.log('RỚT quá 90 s'); await e.dong(); process.exit(1); }, 90000);
let rot = 0;
try {
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?choi=1`);
  for (let i = 0; i < 100 && !(await e.chay("!!window.greybox?.ctx && !document.getElementById('tai')")); i++) await e.ngu(100);
  await e.chay("(async () => { const G = await import('/greybox-web/src/game/index.mjs'); const c = greybox.ctx; if (!c.game) G.choiMoi(c, { seed: 7 }); c.game.flags.canh = []; c.game.phase = 'evening'; c.game.milestones['C1.8'] = 1; return G.xuatPhat(c); })()");
  await e.ngu(4000);
  await e.chay("[...document.querySelectorAll('button')].find((x) => x.textContent.includes('Bỏ qua'))?.click()");
  const chup = async (dem, cho) => { await e.chay(`greybox.ctx.game.flags.night = ${dem}`); await e.ngu(cho); return (await e.chup()).toString('base64'); };
  for (const [khu, id] of VAT) {
    const o = await e.chay(`(() => { const c = greybox.ctx, s = c.map.solids.find((v) => v.id === '${id}'); if (!s) return null;
      (c.debug ??= {}).paused = true; Object.assign(c.player, { x: s.x - 7, z: s.z + 3, vx: 0, vz: 0 }); Object.assign(c.camera, { x: s.x - 3, z: s.z + 1.5 }); c.game.flags.night = true; return s; })()`);
    if (!o) { console.log(`RỚT ${khu} ${id}: map không còn vật này, chọn vật khác`); rot++; continue; }
    await e.ngu(2000);
    const demCo = await chup(true, 300);
    const ngayCo = await chup(false, 1000);
    await e.chay(`(() => { const m = greybox.ctx.map; window.__giu = m.solids; m.solids = m.solids.filter((v) => v.id !== '${id}'); m.layoutHash += '!'; })()`);
    const ngayKhong = await chup(false, 1800);
    const demKhong = await chup(true, 1000);
    await e.chay("(() => { const m = greybox.ctx.map; m.solids = window.__giu; m.layoutHash = m.layoutHash.replace(/!$/, ''); })()");
    const k = await e.chay(`(async () => {
      const c = greybox.ctx, o = ${JSON.stringify(o)};
      const tam = c.camera.toScreen(o.x, o.z, (o.h ?? 1.2) / 2);
      const ban = Math.max(90, Math.abs(c.camera.toScreen(o.x + (o.r ?? Math.max(o.w, o.d) / 2), o.z, 0).x - c.camera.toScreen(o.x, o.z, 0).x) * 2.2);
      const x0 = Math.max(0, Math.round(tam.x - ban)), y0 = Math.max(0, Math.round(tam.y - ban));
      const w = Math.min(1920, Math.round(tam.x + ban)) - x0, h = Math.min(1080, Math.round(tam.y + ban)) - y0;
      const doc = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const v = new OffscreenCanvas(w, h).getContext('2d'); v.drawImage(img, -x0, -y0); const d = v.getImageData(0, 0, w, h).data; return Float32Array.from({ length: w * h }, (_, i) => 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]); };
      const [a, b, x, y] = await Promise.all(${JSON.stringify([ngayCo, ngayKhong, demCo, demKhong])}.map(doc));
      let n = 0, vat = 0, nen = 0;
      for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 2) { n++; vat += x[i]; nen += y[i]; }
      return { n, vat: vat / n, nen: nen / n };
    })()`);
    const ti = k.vat / k.nen;
    const dat = k.n > 500 && ti >= SAN;
    rot += dat ? 0 : 1;
    console.log(`${dat ? 'đạt' : 'RỚT'} ${khu} ${id}: vật ${k.vat.toFixed(1)}, nền ${k.nen.toFixed(1)}, ${ti.toFixed(2)} lần (sàn ${SAN}), ${k.n} điểm`);
    if (luu) writeFileSync(join(luu, `vat-dem-${id.replace(':', '-')}.png`), Buffer.from(demCo, 'base64'));
  }
} finally {
  clearTimeout(het);
  await e.dong();
  may.closeAllConnections();
  may.close();
}
console.log(`##KHUNG ${JSON.stringify({ dat: VAT.length - rot, rot })}`);
process.exit(rot ? 1 : 0);
