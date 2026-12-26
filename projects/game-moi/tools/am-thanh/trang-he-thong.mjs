#!/usr/bin/env node
// Trang nghe thử cả hệ thống nhạc nền (GD-140): một file HTML, chạy đúng mã của game, có bảng điều khiển thay cho việc chơi tới đúng chỗ.
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/am-thanh/trang-he-thong.mjs
// Ra ban-chay/nghe-thu-nhac-he-thong.html, mở bằng trình duyệt là chạy, đăng Artifact được.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const doc = (t) => readFileSync(new URL(`../../greybox-web/src/am-thanh/${t}.mjs`, import.meta.url), 'utf8');
const moDun = (ten, tra) => `const ${ten} = (() => {\n${doc(tra[0]).replace(/^import .*$/gm, '').replace(/^export default /m, 'return ').replace(/^export /gm, '')}\n${tra[1] ?? ''}})();`;
const ma = [
  moDun('MAY', ['nhac-may', 'return { moBai, taoKho, datNot };\n']),
  moDun('BAI', ['nhac-a']),
  moDun('NHAC', ['nhac', 'return { createNhac };\n']),
].join('\n').replaceAll('</script', '<\\/script');

const o = (nhom, ds) => ds.map(([v, chu], i) => `<label><input type="radio" name="${nhom}" value="${v}"${i ? '' : ' checked'}> ${chu}</label>`).join(' ');
const hop = (ds) => ds.map(([v, chu]) => `<label><input type="checkbox" id="${v}"> ${chu}</label>`).join(' ');
const truot = (id, chu, v, don) => `<label class="truot">${chu} <input type="range" id="${id}" min="0" max="100" value="${v}"> <output id="${id}-so">${v}</output>${don}</label>`;
const CAU_NUT = [['sao3', 'Bắt mẫu ba sao'], ['banVe', 'Nhặt bản vẽ'], ['sua:KH04', 'Sửa Khoang neo'], ['sua:KH05', 'Sửa Xưởng'], ['sua:KH06', 'Sửa Liên lạc'],
  ['sua:KH07', 'Sửa Cảng'], ['sua:ENG1', 'Lắp Động cơ'], ['ve', 'Về an toàn'], ['hong', 'Chuyến thất bại'], ['ngayMoi', 'Sang ngày mới']];

const trang = `<!doctype html>
<html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nhạc nền The Novent</title>
<style>
  body { font: 16px/1.5 system-ui, sans-serif; max-width: 720px; margin: 0 auto; padding: 24px 16px; background: #0f1420; color: #e6ebf5; }
  h1 { font-size: 22px; margin: 0 0 4px; } h2 { font-size: 16px; margin: 0 0 8px; }
  section { border: 1px solid #2b3550; border-radius: 10px; padding: 14px 16px; margin: 14px 0; }
  label { display: inline-block; margin: 4px 14px 4px 0; cursor: pointer; } .truot { display: block; }
  input[type=range] { width: min(320px, 60vw); vertical-align: middle; }
  button { font: inherit; background: #243154; color: inherit; border: 1px solid #46598f; border-radius: 8px; padding: 7px 12px; margin: 4px 6px 4px 0; cursor: pointer; }
  #bat { background: #3457b8; } #trang-thai { color: #9fb0d8; min-height: 1.5em; } small { color: #9fb0d8; }
</style>
<h1>Nhạc nền The Novent</h1>
<small>Chạy đúng mã trong game. Bảng dưới thay cho việc chơi tới đúng chỗ. Chỉ có nhạc, không có tiếng khác của game.</small>
<p><button id="bat">Bấm để nghe</button> <span id="trang-thai"></span></p>
<section><h2>Đang ở đâu</h2>${o('cho', [['tram', 'Trong trạm'], ['ngoai', 'Ngoài không gian']])} ${hop([['dung', 'Tạm dừng'], ['noi', 'Đang có thoại']])}
${truot('am', 'Âm lượng Nhạc', 70, '%')}</section>
<section><h2>Trong trạm: khoang đã sửa</h2>${hop([['KH04', 'Khoang neo (trầm)'], ['KH05', 'Xưởng (mõ gỗ)'], ['KH06', 'Liên lạc (sáo)'], ['KH07', 'Cảng (chổi quét)'], ['ENG1', 'Động cơ (đủ dàn)']])}
<div>Đứng trong: ${o('phong', [['', 'chỗ khác'], ['KH05', 'Xưởng'], ['KH06', 'Liên lạc']])}</div></section>
<section><h2>Ngoài không gian</h2><div>${o('khu', [['Near', 'Khu Gần'], ['Mid', 'Khu Giữa'], ['Far', 'Khu Xa']])} ${hop([['nguy', 'Có Driftlife đang đuổi']])}</div>
${truot('cua', 'Cách cửa Ember', 80, ' u')}${truot('oxy', 'Oxy còn', 100, '%')}
<small>Đổi khu thì lớp đổi sau 3 giây. Về dưới 60 u nghe lớp Nhà. Chủ đề chơi 72 giây thì nghỉ, cứ hai vòng có một đoạn lặng hẳn.</small></section>
<section><h2>Câu nhấn</h2>${CAU_NUT.map(([v, chu]) => `<button data-cau="${v}">${chu}</button>`).join('')}</section>
<script type="module">
${ma}
const $ = (id) => document.getElementById(id);
const chon = (nhom) => document.querySelector('input[name=' + nhom + ']:checked').value;
let ac = null, ra = null, nhac = null;
const cho = [];
function moRa() {
  if (ac) { ac.resume(); return; }
  ac = new AudioContext();
  const nen = ac.createDynamicsCompressor();
  nen.connect(ac.destination);
  ra = ac.createGain();
  ra.connect(nen);
  nhac = NHAC.createNhac({ ac, dich: ra, nap: async () => ({ moBai: MAY.moBai, taoKho: MAY.taoKho, datNot: MAY.datNot, bai: BAI }) });
  window.thu = { ac, nhac };
  setInterval(cap, 50);
  $('bat').textContent = 'Đang nghe';
}
function cap() {
  const am = Number($('am').value);
  // cùng đường âm lượng với game: thanh Nhạc và thanh Tổng ở mức mặc định
  ra.gain.setTargetAtTime((am / 100) ** 2 * 0.64 * 10 ** (7.5 / 20), ac.currentTime, 0.02);
  const ngoai = chon('cho') === 'ngoai';
  nhac.cap({
    bat: am > 0, bai: chon('cho'), khu: chon('khu'), nguy: ngoai && $('nguy').checked, cuaXa: ngoai ? Number($('cua').value) : null,
    con: ngoai ? Number($('oxy').value) / 100 : 1, khoang: Object.fromEntries(['KH04', 'KH05', 'KH06', 'KH07', 'ENG1'].map((k) => [k, $(k).checked])),
    phong: chon('phong') || null, cau: cho.splice(0), dung: $('dung').checked, noi: $('noi').checked,
  });
  const t = nhac.trangThai();
  $('trang-thai').textContent = am === 0 ? 'Nhạc đang tắt' : t.cho > 0 ? 'Đang lặng, ' + Math.ceil(t.cho) + ' giây nữa nhạc vào'
    : t.bai === 'tram' ? 'Nhạc trạm' : { chu: 'Đủ nền và chủ đề', nghi: 'Chủ đề đang nghỉ', lang: 'Lặng hẳn' }[t.pha] ?? '';
}
$('bat').onclick = moRa;
for (const b of document.querySelectorAll('[data-cau]')) b.onclick = () => { moRa(); cho.push(b.dataset.cau); };
for (const i of document.querySelectorAll('input[type=range]')) i.oninput = () => { $(i.id + '-so').value = i.value; };
</script></html>
`;
const RA = new URL('../../../../ban-chay/', import.meta.url);
mkdirSync(RA, { recursive: true });
writeFileSync(new URL('nghe-thu-nhac-he-thong.html', RA), trang);
console.log(`ban-chay/nghe-thu-nhac-he-thong.html: ${(trang.length / 1024).toFixed(0)} KB`);
