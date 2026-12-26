#!/usr/bin/env node
// GD-138: trang nghe thử nhạc nền, một file. Chạy sau nhac.py và `nen.mjs nhac`, đứng ở projects/game-moi:
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/am-thanh/trang-nhac.mjs
// Âm nền và bộ đẩy phát bằng đúng máy phát và mức của game. Nhạc chưa nối vào game.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const CAN = ['AMB_Station_Hum', 'AMB_Void_Outer', 'AMB_Helmet_Breath', 'SFX_Thrust_Loop'];
const am = JSON.parse(doc('../../greybox-web/am-thanh/bo-am.json'));
am.am = am.am.filter((a) => CAN.includes(a.ten));
const nhac = doc('../../am-thanh/goc/nhac.json');
const ma = [doc('../../greybox-web/src/am-thanh/bang.mjs'), doc('../../greybox-web/src/am-thanh/may.mjs')]
  .join('\n').replace(/^import .*$/gm, '').replace(/^export /gm, '');

const trang = () => {
  const BAI = [
    ['Trong trạm ban ngày (BGM_Station_Day)', 'AMB_Station_Hum', [
      ['BGM_Station_Day_A', 'Bản A: phím điện, mõ gỗ, chổi quét', 'Nhịp 4, đung đưa, 84 phách một phút. Ấm và trầm, câu mõ gỗ hỏi đáp, gần cuối có tiếng sáo đất. 69 giây.'],
      ['BGM_Station_Day_B', 'Bản B: đàn dây gảy, hộp nhạc, sáo', 'Nhịp 3, như một tiệm nhỏ. Sáng hơn, nhiều giai điệu hơn, hóm hơn. 60 giây.'],
    ]],
    ['Ngoài bãi vỡ (BGM_Wake_Near)', 'AMB_Void_Outer', [
      ['BGM_Wake_Near_A', 'Bản A: nền dây rộng, chuông thủy tinh', 'Hợp âm trôi chậm, chủ đề bốn nốt cách nhau xa. Giữa: thêm nhịp rải và nhịp trầm. Xa: thêm tim đập và tiếng ngân chỏi. 72 giây.'],
      ['BGM_Wake_Near_B', 'Bản B: đàn gảy lẻ loi, tiếng hú rất xa', 'Gần như trống, một nền ngân và vài câu gảy. Giữa: thêm trống khung và bass gảy. Xa: thêm kèn trầm và cồng. 80 giây.'],
    ]],
  ];
  const KHU = ['Khu Gần', 'Khu Giữa', 'Khu Xa'];
  const LOP = ['', '_Mid', '_Far'];
  const goi = JSON.parse(document.getElementById('goi').textContent);
  const goiNhac = JSON.parse(document.getElementById('nhac').textContent);
  const KHOA = 'novent.nghe-thu-nhac.1';
  let y = {};
  try { y = JSON.parse(localStorage.getItem(KHOA)) ?? {}; } catch { /* trình duyệt chặn thì chỉ nhớ tới khi đóng trang */ }
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(y)); } catch { /* như trên */ } };
  const $ = (id) => document.getElementById(id);
  const tao = (the, lop, chu) => Object.assign(document.createElement(the), { className: lop ?? '', textContent: chu ?? '' });

  let ac = null;
  let may = null;
  let duongNhac = null;
  let mo = null;
  const dem = new Map(); // tên tệp -> { dem, dai }
  let dang = null; // { ten, nen, tu, dai, lop: [{ nguon, g }] }
  let khu = 0;
  const sanSang = () => (mo ??= (async () => {
    ac = new AudioContext();
    may = createMay(ac);
    await may.nap(goi);
    await Promise.all(goiNhac.am.map(async (a) => {
      const f = a.file[0];
      dem.set(a.ten, { dem: await ac.decodeAudioData(Uint8Array.from(atob(f.am), (c) => c.charCodeAt(0)).buffer), dai: f.dai });
    }));
    duongNhac = ac.createGain();
    duongNhac.connect(may.ngoRa);
    window.ngheThu = { ac, may, dem, trangThai: () => dang };
    datMuc();
  })().catch((e) => { $('bao').textContent = `Trình duyệt này không mở được âm (${e.message}). Dùng Edge hoặc Chrome.`; throw e; }));
  function datMuc() {
    if (!may) return;
    const tong = Number($('tong').value);
    may.datMuc({ tong });
    duongNhac.gain.setTargetAtTime(he(tong) * BU_TONG * he(Number($('muc').value)), ac.currentTime, 0.02);
  }
  $('tong').oninput = datMuc;
  $('muc').oninput = datMuc;

  function dung() {
    if (!dang) return;
    for (const l of dang.lop) { l.g.gain.setTargetAtTime(0, ac.currentTime, 0.1); l.nguon.stop(ac.currentTime + 0.6); }
    dang = null;
  }
  function phat(ten, nen, cuoi) {
    dung();
    const gio = ac.currentTime + 0.05;
    const lop = LOP.map((duoi, i) => [dem.get(ten + duoi), i]).filter(([d]) => d).map(([d, i]) => {
      const nguon = Object.assign(ac.createBufferSource(), { buffer: d.dem, loop: true, loopStart: goiNhac.le, loopEnd: goiNhac.le + d.dai });
      const g = ac.createGain();
      g.gain.value = i <= khu ? 1 : 0;
      nguon.connect(g).connect(duongNhac);
      nguon.start(gio, goiNhac.le + (cuoi ? d.dai - 6 : 0)); // ba lớp bắt đầu cùng một mẫu nên không bao giờ lệch nhau
      return { nguon, g };
    });
    const dai = dem.get(ten).dai;
    dang = { ten, nen, tu: gio - (cuoi ? dai - 6 : 0), dai, lop };
  }
  function datKhu(i) {
    khu = i;
    dang?.lop.forEach((l, k) => l.g.gain.setTargetAtTime(k <= khu ? 1 : 0, ac.currentTime, 0.8));
  }

  // Âm nền theo bài đang nghe, như trong game: trong trạm là tiếng máy trạm, ngoài là tiếng khoảng không và hơi thở.
  setInterval(() => {
    if (may) {
      const nen = $('nen').checked && dang ? dang.nen : null;
      const ngoai = dang ? dang.nen === 'AMB_Void_Outer' : true;
      may.lap('AMB_Station_Hum', nen === 'AMB_Station_Hum' ? 1 : 0, { tau: 0.4 });
      may.lap('AMB_Void_Outer', nen === 'AMB_Void_Outer' ? 1 : 0, { tau: 0.6 });
      may.lap('AMB_Helmet_Breath', nen === 'AMB_Void_Outer' ? 1 : 0, { tau: 0.4 });
      const t = (ac.currentTime % 9) / 9; // bay, nhả, bay: nghe được cả lúc có và không có bộ đẩy
      may.lap('SFX_Thrust_Loop', $('day').checked && ngoai && t < 0.65 ? 0.8 : 0, { cao: 1, tau: 0.15 });
    }
    for (const b of document.querySelectorAll('button[data-phat]')) {
      const keu = dang?.ten === b.dataset.phat;
      b.classList.toggle('keu', keu);
      b.textContent = keu ? 'Dừng' : 'Nghe';
    }
    for (const e of document.querySelectorAll('[data-gio]')) {
      const s = dang?.ten === e.dataset.gio ? Math.max(0, (ac.currentTime - dang.tu) % dang.dai) : null;
      e.textContent = s === null ? '' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')} / ${Math.floor(dang.dai / 60)}:${String(Math.floor(dang.dai % 60)).padStart(2, '0')}`;
    }
    for (const b of document.querySelectorAll('button[data-khu]')) b.setAttribute('aria-pressed', String(Number(b.dataset.khu) === khu));
  }, 100);

  const veChon = [];
  for (const [ten, nen, ban] of BAI) {
    const khoi = tao('section');
    khoi.append(tao('h2', '', ten));
    const khoa = ten.split('(')[1].slice(0, -1);
    for (const [ma, tenBan, ta] of ban) {
      const hang = tao('article', 'am');
      const chu = tao('div');
      chu.append(tao('h3', '', tenBan), tao('p', '', ta));
      const nghe = tao('div', 'nghe');
      const b = tao('button', 'phat', 'Nghe');
      b.dataset.phat = ma;
      b.onclick = async () => { await sanSang(); if (dang?.ten === ma) dung(); else phat(ma, nen); };
      const noi = tao('button', '', 'Nghe chỗ nối vòng');
      noi.onclick = async () => { await sanSang(); phat(ma, nen, true); };
      const gio = tao('code');
      gio.dataset.gio = ma;
      nghe.append(b, noi);
      if (nen === 'AMB_Void_Outer') {
        KHU.forEach((k, i) => {
          const n = tao('button', 'khu', k);
          n.dataset.khu = i;
          n.onclick = async () => { await sanSang(); datKhu(i); };
          nghe.append(n);
        });
      }
      nghe.append(gio);
      const chon = tao('button', 'duoc', 'Chọn bản này');
      chon.onclick = () => { y[khoa] = y[khoa] === ma ? null : ma; veChon.forEach((f) => f()); luu(); };
      veChon.push(() => chon.setAttribute('aria-pressed', String(y[khoa] === ma)));
      const gopY = Object.assign(tao('input', 'gop-y'), { placeholder: 'Góp ý, ví dụ: chậm hơn, bớt mõ gỗ, giống máy quá', value: y[ma] ?? '' });
      gopY.setAttribute('aria-label', `Góp ý cho ${tenBan}`);
      gopY.oninput = () => { y[ma] = gopY.value; luu(); };
      hang.append(chu, nghe, chon, gopY);
      khoi.append(hang);
    }
    $('ds').append(khoi);
  }
  veChon.forEach((f) => f());
  $('chep').onclick = async () => {
    const dong = BAI.flatMap(([ten, , ban]) => {
      const khoa = ten.split('(')[1].slice(0, -1);
      return [`${khoa}: ${ban.find(([ma]) => ma === y[khoa])?.[1] ?? 'chưa chọn'}`, ...ban.filter(([ma]) => y[ma]).map(([ma, t]) => `- ${t}: ${y[ma]}`)];
    });
    $('ra').value = `Góp ý nhạc nền\n${dong.join('\n')}`;
    $('ra').hidden = false;
    try { await navigator.clipboard.writeText($('ra').value); $('bao').textContent = 'Đã chép.'; } catch { $('ra').select(); $('bao').textContent = 'Chưa chép được, bấm Ctrl + C.'; }
  };
};

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Novent - Nghe thử nhạc nền</title>
<style>
:root { color-scheme: dark; --nen: #10151f; --khoi: #19212f; --vien: #2c384c; --chu: #eef0ea; --mo: #a3aec0; --cam: #e8a33d; --xanh: #6fc39a; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--nen); color: var(--chu); font: 16px/1.5 "Segoe UI", system-ui, sans-serif; }
main, .dau > div { max-width: 900px; margin: 0 auto; padding: 0 20px; }
main { padding-bottom: 60px; }
h1 { font-size: 26px; margin: 0; }
h2 { font-size: 18px; margin: 34px 0 10px; color: var(--cam); }
h3 { font-size: 17px; margin: 0; }
p { margin: 4px 0 0; color: var(--mo); font-size: 14.5px; }
code { font: 13px Consolas, monospace; color: var(--mo); }
.dau { position: sticky; top: 0; z-index: 1; background: var(--nen); border-bottom: 1px solid var(--vien); padding: 16px 0 12px; }
.thanh { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; margin-top: 10px; font-size: 14.5px; }
.thanh label { display: flex; gap: 8px; align-items: center; }
.am { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; background: var(--khoi); border: 1px solid var(--vien); border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; }
.nghe { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
button { font: inherit; font-size: 15px; color: var(--chu); background: #243047; border: 1px solid #3a4963; border-radius: 8px; padding: 7px 14px; min-height: 38px; cursor: pointer; }
button:hover { border-color: var(--mo); }
button:focus-visible, input:focus-visible { outline: 2px solid var(--cam); outline-offset: 2px; }
.keu, .khu[aria-pressed=true] { background: var(--cam); border-color: var(--cam); color: #1a1407; }
.duoc[aria-pressed=true] { background: var(--xanh); border-color: var(--xanh); color: #08170f; }
.gop-y { width: 100%; font: inherit; font-size: 14.5px; color: var(--chu); background: var(--nen); border: 1px solid var(--vien); border-radius: 8px; padding: 6px 10px; }
input[type=range], input[type=checkbox] { accent-color: var(--cam); }
#ra { width: 100%; height: 150px; margin-top: 10px; font: 13px/1.5 Consolas, monospace; color: var(--chu); background: var(--khoi); border: 1px solid var(--vien); border-radius: 8px; padding: 10px; }
#bao { color: var(--mo); }
</style>
</head>
<body>
<div class="dau"><div>
<h1>Nghe thử nhạc nền</h1>
<div class="thanh">
<label><input type="checkbox" id="nen" checked> Âm nền như trong game</label>
<label><input type="checkbox" id="day"> Tiếng bộ đẩy (khi ở ngoài)</label>
<label>Nhạc <input type="range" id="muc" min="0" max="100" value="70"></label>
<label>Âm lượng tổng <input type="range" id="tong" min="0" max="100" value="80"></label>
<button id="chep">Chép góp ý</button><span id="bao" role="status"></span>
</div>
<textarea id="ra" hidden readonly aria-label="Góp ý để chép"></textarea>
</div></div>
<main id="ds"></main>
<script type="application/json" id="goi">${JSON.stringify(am).replaceAll('<', '\\u003c')}</script>
<script type="application/json" id="nhac">${nhac.replaceAll('<', '\\u003c')}</script>
<script type="module">
${ma}
(${trang})();
</script>
</body>
</html>
`;
const ra = new URL('../../../../ban-chay/nghe-thu-nhac.html', import.meta.url);
mkdirSync(new URL('./', ra), { recursive: true });
writeFileSync(ra, html);
console.log(`ban-chay/nghe-thu-nhac.html: ${(html.length / 1e6).toFixed(2)} MB`);
