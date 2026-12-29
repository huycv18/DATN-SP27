// Trang nghe thử bốn bài chặng 3 (GD-140), một file HTML: chơi từ nốt bằng đúng bộ phát của game, mỗi lớp một nút.
//   node tools/am-thanh/trang-chang3.mjs <file.html>   (đứng ở projects/game-moi)
import { readFileSync, writeFileSync } from 'node:fs';

const doc = (ten) => readFileSync(new URL(`../../greybox-web/src/am-thanh/${ten}`, import.meta.url), 'utf8');
const may = doc('nhac-may.mjs').replace(/^export /gm, '');
const du = doc('nhac-a.mjs').replace('export default', 'const DU =');
const muc = JSON.stringify((await import('../../greybox-web/src/am-thanh/nhac.mjs')).SO.MUC);
const BAI = [['boss', 'Trận Scrapmaw, 120 nhịp', { nen: 'Scrapmaw động đậy', neo1: 'Vỡ neo 1', neo2: 'Vỡ neo 2', neo3: 'Vỡ neo 3', loi: 'Lõi lộ' }],
  ['cang', 'Giờ giao thương, 108 nhịp', { nen: 'Mở bán', tau1: '1 tàu đậu', tau2: '2 tàu', tau3: '3 tàu' }],
  ['cinder', 'Station Cinder, 60 nhịp', { nen: 'Nền', phim: 'Phím lệch tông', may: 'Tiếng máy' }],
  ['menu', 'Menu chính', { phim: 'Phím điện' }]];

writeFileSync(process.argv[2], `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The Novent - Nghe thử bốn bài</title>
<style>body{font:16px/1.5 system-ui;margin:2rem auto;max-width:44rem;padding:0 1rem;background:#14111f;color:#eee}button,label{font:inherit}button{min-height:44px;padding:0 1rem}label{display:inline-block;margin:0 1rem .3rem 0}section{border-top:1px solid #443c5c;padding:.5rem 0 1rem}</style>
<h1>Bốn bài nhạc chặng 3 (GD-140)</h1><p>Bấm Nghe một bài, rồi bật tắt từng lớp. Trong game lớp tự mở đóng theo cảnh. Chưa ai nghe bằng tai.</p><div id="ds"></div>
<script type="module">
${may}
${du}
const MUC = ${muc}, BAI = ${JSON.stringify(BAI)};
let ac, bai = null, hen = 0, dang = null;
const ds = document.getElementById('ds');
function dungBai() { clearInterval(hen); bai?.dong(0.5); bai = null; dang = null; for (const b of ds.querySelectorAll('button')) b.textContent = 'Nghe'; }
for (const [ma, ten, lop] of BAI) {
  const s = document.createElement('section');
  s.innerHTML = '<h2>' + ten + '</h2><button>Nghe</button> ' + Object.entries(lop).map(([k, v], i) => '<label><input type="checkbox" data-lop="' + k + '"' + (i ? '' : ' checked') + '> ' + v + '</label>').join('');
  const dat = () => { if (dang === ma) for (const o of s.querySelectorAll('input')) bai.muc(o.dataset.lop, o.checked ? 1 : 0, 0.4); };
  s.querySelector('button').onclick = async (e) => {
    const chay = dang === ma;
    dungBai();
    if (chay) return;
    ac ??= new AudioContext();
    await ac.resume();
    bai = moBai(ac, { ...DU[ma], muc: DU[ma].muc * MUC[ma] }, ac.destination, {});
    dang = ma;
    dat();
    bai.lich(ac.currentTime + 1);
    hen = setInterval(() => bai.lich(ac.currentTime + 1), 250);
    e.target.textContent = 'Dừng';
  };
  s.onchange = dat;
  ds.append(s);
}
</script></html>`);
console.log('đã ghi', process.argv[2]);
