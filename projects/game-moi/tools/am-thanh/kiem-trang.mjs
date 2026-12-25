#!/usr/bin/env node
// Mở trang nghe thử bằng Edge ẩn, bấm từng nút bằng chuột và đo tín hiệu ra bằng AnalyserNode. Chạy sau trang.mjs.
//   ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/kiem-trang.mjs [ảnh chụp.png]
import { writeFileSync } from 'node:fs';
import { moEdge } from './edge.mjs';

const edge = await moEdge(1280, 1000);
let hong = 0;
try {
  await edge.lenh('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
  await edge.toi(new URL('../../../../ban-chay/nghe-thu-sfx.html', import.meta.url).href);
  if (process.argv[2]) writeFileSync(process.argv[2], await edge.chup());
  const cho = (sel) => edge.chay(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const n = await edge.chay('document.querySelectorAll(".phat").length');
  await edge.chay('document.querySelectorAll(".phat").forEach((b, i) => { b.id = "p" + i; })');
  // Lần bấm đầu mở máy phát
  await edge.bam(...await cho('#p0'));
  for (let i = 0; i < 60 && !await edge.chay('!!window.ngheThu'); i++) await edge.ngu(100);
  await edge.chay(`(() => {
    const { ac, may } = window.ngheThu, an = ac.createAnalyser(), d = new Float32Array(an.fftSize = 8192);
    may.ngoRa.connect(an);
    window.dinh = 0;
    setInterval(() => { an.getFloatTimeDomainData(d); for (const v of d) window.dinh = Math.max(window.dinh, Math.abs(v)); }, 40);
  })()`);
  await edge.ngu(300);
  await edge.bam(...await cho('#dung'));
  await edge.ngu(1500);
  const lang = await edge.chay('(window.dinh = 0, new Promise((x) => setTimeout(() => x(window.dinh), 500)))');
  console.log(`Lúc im: ${lang.toFixed(5)}`);
  if (lang > 1e-3) hong++;
  for (let i = 0; i < n; i++) {
    const xy = await cho(`#p${i}`);
    await edge.chay('window.dinh = 0');
    await edge.bam(...xy);
    await edge.ngu(650);
    const [dinh, ten, lap] = await edge.chay(`[window.dinh, document.querySelector("#p${i}").closest("article").dataset.am + ": " + document.querySelector("#p${i}").textContent, document.querySelector("#p${i}").classList.contains("keu") && window.ngheThu.may.dangKeu().some((t) => /Loop|AMB/.test(t))]`);
    const dat = dinh > 0.003 && dinh < 1;
    if (!dat) hong++;
    console.log(`${dat ? 'ĐẠT' : 'RỚT'}  ${ten.padEnd(48)} đỉnh ra ${(20 * Math.log10(dinh + 1e-9)).toFixed(1)} dBFS`);
    if (lap) await edge.bam(...await cho('#dung'));
    await edge.ngu(lap ? 1300 : 250);
  }
  // Đoạn mẫu, và nút chép
  await edge.chay('window.dinh = 0');
  await edge.bam(...await cho('#mau'));
  await edge.ngu(19500);
  const mau = await edge.chay('[window.dinh, window.ngheThu.may.soTieng()]');
  console.log(`Đoạn mẫu: đỉnh ${(20 * Math.log10(mau[0])).toFixed(1)} dBFS, còn ${mau[1]} tiếng sau khi hết`);
  if (mau[0] >= 1 || mau[0] < 0.01) hong++;
  await edge.bam(...await cho('article[data-am=SFX_Dash] .sua'));
  await edge.bam(...await cho('#chep'));
  await edge.ngu(300);
  const chep = await edge.chay('[document.getElementById("ra").value, document.getElementById("dem").textContent]');
  console.log(`${chep[1]}\n${chep[0].split('\n').slice(0, 4).join('\n')}`);
  if (!chep[0].includes('Dash (SFX_Dash): Sửa lại')) hong++;
} finally { await edge.dong(); }
console.log(hong ? `${hong} RỚT` : 'ĐẠT hết');
process.exit(hong ? 1 : 0);
