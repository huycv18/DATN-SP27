#!/usr/bin/env node
// Dựng trang nghe thử một file: ban-chay/nghe-thu-sfx.html ở gốc repo. Chạy sau nen.mjs, đứng ở projects/game-moi:
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/am-thanh/trang.mjs
// Trang dùng đúng máy phát và mức âm của game (greybox-web/src/am-thanh), nên to nhỏ nghe ở đây là to nhỏ trong game.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const [bo, home] = ['bo-am', 'bo-home'].map((t) => JSON.parse(doc(`../../greybox-web/am-thanh/${t}.json`)));
const goi = JSON.stringify({ ...bo, am: [...bo.am, ...home.am] });
const ma = [doc('../../greybox-web/src/am-thanh/bang.mjs'), doc('../../greybox-web/src/am-thanh/may.mjs')]
  .join('\n').replace(/^import .*$/gm, '').replace(/^export /gm, '');

const trang = () => {
  const NHOM = [
    ['Mới: bước chân, cửa, sửa khoang', ['SFX_Step', 'SFX_Airlock_Cycle', 'SFX_Airlock_Breath', 'SFX_Door_Unlock', 'SFX_Repair_Confirm', 'SFX_Room_Online']],
    ['Mới: Fabricator và giao thương', ['SFX_Session_Start', 'SFX_Fabricator_Loop', 'SFX_Product_Ready', 'SFX_Heat_Warning', 'SFX_Machine_Stop', 'SFX_Cooling_Vent', 'SFX_Delivery_Accepted', 'SFX_Ship_Left']],
    ['Mới: dụng cụ cắt và quái', ['SFX_Mine_Thermal', 'SFX_Mine_Salvage', 'SFX_Enemy_Alert', 'SFX_Enemy_Telegraph', 'SFX_Enemy_Hit']],
    ['Mới: Scrapmaw', ['SFX_Anchor_Crack', 'SFX_Anchor_Break', 'SFX_Boss_Armor_Clank', 'SFX_Boss_Phase', 'SFX_Core_Expose_Loop', 'SFX_Core_Discharge', 'SFX_Core_Break']],
    ['Người chơi', ['SFX_Thrust_Loop', 'SFX_Brake', 'SFX_Dash', 'SFX_Oxy_Beep', 'SFX_Player_Hit']],
    ['Dụng cụ và đồ nhặt', ['SFX_Mine_Drill', 'SFX_Mine_Break', 'SFX_Pickup', 'SFX_Tether_Fire', 'SFX_Tether_Hold_Loop', 'SFX_Capture_Success', 'SFX_Stasis_Fire', 'SFX_Rifle_Fire']],
    ['Trạm và giao diện', ['SFX_Ship_Dock', 'SFX_UI_Click']],
    ['Âm nền', ['AMB_Station_Hum', 'AMB_Helmet_Breath', 'AMB_Void_Outer']],
  ];
  const goi = JSON.parse(document.getElementById('goi').textContent);
  const am = Object.fromEntries(goi.am.map((a) => [a.ten, a]));
  const KHOA = 'novent.nghe-thu-sfx.1';
  let y = {};
  try { y = JSON.parse(localStorage.getItem(KHOA)) ?? {}; } catch { /* trình duyệt chặn thì chỉ nhớ tới khi đóng trang */ }
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(y)); } catch { /* như trên */ } dem(); };
  const $ = (id) => document.getElementById(id);
  const tao = (the, lop, chu) => Object.assign(document.createElement(the), { className: lop ?? '', textContent: chu ?? '' });

  let ac = null;
  let may = null;
  let mo = null;
  const sanSang = () => (mo ??= (async () => {
    ac = new AudioContext();
    may = createMay(ac);
    await may.nap(goi);
    window.ngheThu = { ac, may };
    datTong();
  })().catch((e) => { $('bao').textContent = `Trình duyệt này không mở được âm (${e.message}). Dùng Edge hoặc Chrome.`; throw e; }));
  const datTong = () => may?.datMuc({ tong: Number($('tong').value) });
  $('tong').oninput = datTong;

  // Âm lặp: bấm để bật, bấm lại để tắt.
  const dangLap = new Map(); // tên -> { ban, nut }
  const datLap = (ten, ban, nut) => {
    const cu = dangLap.get(ten);
    cu?.nut.classList.remove('keu');
    if (!nut || cu?.nut === nut) { dangLap.delete(ten); may.lap(ten, 0); return; }
    dangLap.set(ten, { ban, nut, tu: ac.currentTime });
    nut.classList.add('keu');
  };
  setInterval(() => {
    for (const [ten, d] of dangLap) {
      if (ten === 'SFX_Thrust_Loop') {
        const v = Number($('toc').value) / 100;
        may.lap(ten, 0.25 + 0.75 * v, { cao: 0.92 + 0.12 * v });
      } else if (ten === 'SFX_Tether_Hold_Loop') may.lap(ten, 1, { cao: 1 + 0.35 * (((ac.currentTime - d.tu) % 3.5) / 3.5) });
      else may.lap(ten, 1, { ban: d.ban, tau: 0.3 });
    }
  }, 50);

  const nghe = async (ten, ban, nut) => {
    await sanSang();
    if (am[ten].lap) { datLap(ten, ban, nut); return; }
    may.phat(ten, { ban, muc: ten === 'SFX_UI_Click' && ban === 3 ? 0.4 : 1 });
    nut.classList.add('keu');
    setTimeout(() => nut.classList.remove('keu'), am[ten].file[ban].dai * 1000);
  };

  let so = 0;
  for (const [ten, ds] of NHOM) {
    const khoi = tao('section');
    khoi.append(tao('h2', '', ten));
    for (const t of ds) {
      const a = am[t];
      const hang = tao('article', 'am');
      hang.dataset.am = t;
      const chu = tao('div', 'chu');
      const h = tao('h3', '', `${++so}. ${a.viet}`);
      chu.append(h, tao('p', '', a.luc), tao('code', '', t));
      const nutNghe = tao('div', 'nghe');
      a.file.forEach((f, i) => {
        const b = tao('button', 'phat', f.ghiChu || (a.lap ? 'Bật, tắt' : 'Nghe'));
        b.onclick = () => nghe(t, i, b);
        nutNghe.append(b);
      });
      if (t === 'SFX_Thrust_Loop') {
        const l = tao('label', 'truot', 'Tốc độ bay ');
        l.append(Object.assign(document.createElement('input'), { type: 'range', id: 'toc', min: 5, max: 100, value: 70 }));
        nutNghe.append(l);
      }
      const cham = tao('div', 'cham');
      const nut = [['duoc', 'Được'], ['sua', 'Sửa lại']].map(([ma, ten]) => {
        const b = tao('button', ma, ten);
        b.setAttribute('aria-pressed', 'false');
        b.onclick = () => { y[t] = { ...y[t], cham: y[t]?.cham === ma ? null : ma }; ve(); luu(); };
        cham.append(b);
        return [ma, b];
      });
      const gopY = Object.assign(tao('input', 'gop-y'), { placeholder: 'Góp ý, ví dụ: trầm hơn, ngắn hơn', value: y[t]?.gopY ?? '' });
      gopY.setAttribute('aria-label', `Góp ý cho ${a.viet}`);
      gopY.oninput = () => { y[t] = { ...y[t], gopY: gopY.value }; luu(); };
      cham.append(gopY);
      const ve = () => { for (const [ma, b] of nut) b.setAttribute('aria-pressed', String(y[t]?.cham === ma)); };
      ve();
      hang.append(chu, nutNghe, cham);
      khoi.append(hang);
    }
    $('ds').append(khoi);
  }

  const TEN = NHOM.flatMap(([, ds]) => ds);
  function dem() {
    const n = (ma) => TEN.filter((t) => y[t]?.cham === ma).length;
    $('dem').textContent = `${n('duoc')} được, ${n('sua')} sửa lại, ${TEN.length - n('duoc') - n('sua')} chưa chấm`;
  }
  dem();
  $('chep').onclick = async () => {
    const dong = TEN.map((t) => `- ${am[t].viet} (${t}): ${{ duoc: 'Được', sua: 'Sửa lại' }[y[t]?.cham] ?? 'Chưa chấm'}${y[t]?.gopY ? `. ${y[t].gopY}` : ''}`);
    const chu = `Góp ý SFX đợt 1\n${dong.join('\n')}`;
    $('ra').value = chu;
    $('ra').hidden = false;
    try { await navigator.clipboard.writeText(chu); $('bao').textContent = 'Đã chép.'; } catch { $('ra').select(); $('bao').textContent = document.execCommand('copy') ? 'Đã chép.' : 'Chưa chép được, bấm Ctrl + C.'; }
  };

  // Một đoạn chơi mẫu để nghe các tiếng nằm chung với nhau.
  let hen = [];
  const dungHet = () => { hen.forEach(clearTimeout); hen = []; for (const t of [...dangLap.keys()]) datLap(t); for (const t of ['SFX_Thrust_Loop', 'SFX_Tether_Hold_Loop', 'AMB_Helmet_Breath', 'AMB_Void_Outer', 'AMB_Station_Hum']) may?.lap(t, 0); $('mau').classList.remove('keu'); };
  $('dung').onclick = dungHet;
  $('mau').onclick = async () => {
    await sanSang();
    dungHet();
    $('mau').classList.add('keu');
    const luc = (giay, fn) => hen.push(setTimeout(fn, giay * 1000));
    const phat = (giay, ten, them) => luc(giay, () => may.phat(ten, them));
    may.lap('AMB_Helmet_Breath', 1, { tau: 0.4 });
    may.lap('AMB_Void_Outer', 1, { tau: 0.8 });
    luc(1, () => may.lap('SFX_Thrust_Loop', 0.9));
    phat(2.4, 'SFX_Dash');
    phat(3.6, 'SFX_Brake');
    luc(3.7, () => may.lap('SFX_Thrust_Loop', 0));
    phat(4.1, 'SFX_Mine_Drill_Start');
    luc(4.6, () => may.lap('SFX_Mine_Drill', 1, { tau: 0.02 }));
    luc(7.1, () => may.lap('SFX_Mine_Drill', 0, { tau: 0.02 }));
    phat(7.1, 'SFX_Mine_Break');
    phat(8.5, 'SFX_Pickup');
    phat(8.95, 'SFX_Pickup');
    phat(10, 'SFX_Rifle_Fire');
    phat(11.4, 'SFX_Player_Hit');
    luc(11.6, () => may.lap('AMB_Helmet_Breath', 1, { ban: 2 }));
    phat(12.6, 'SFX_Oxy_Beep');
    phat(13.2, 'SFX_Tether_Fire');
    for (let i = 0; i <= 30; i++) luc(13.4 + i * 0.1, () => may.lap('SFX_Tether_Hold_Loop', i < 30 ? 1 : 0, { cao: 1 + 0.35 * (i / 30), tau: 0.05 }));
    phat(14.1, 'SFX_Oxy_Beep');
    phat(15.6, 'SFX_Oxy_Beep');
    phat(16.4, 'SFX_Capture_Success', { ban: 2 });
    luc(19, dungHet);
  };
};

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Novent - Nghe thử SFX đợt 1</title>
<style>
:root { color-scheme: dark; --nen: #10151f; --khoi: #19212f; --vien: #2c384c; --chu: #eef0ea; --mo: #a3aec0; --cam: #e8a33d; --xanh: #6fc39a; --do: #e58068; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--nen); color: var(--chu); font: 16px/1.5 "Segoe UI", system-ui, sans-serif; }
main, .dau > div { max-width: 1080px; margin: 0 auto; padding: 0 20px; }
main { padding-bottom: 60px; }
h1 { font-size: 26px; margin: 0; }
h2 { font-size: 18px; margin: 34px 0 10px; color: var(--cam); }
h3 { font-size: 17px; margin: 0; }
p { margin: 2px 0; color: var(--mo); font-size: 14.5px; }
code { font: 12.5px Consolas, monospace; color: #7f8ca2; }
.dau { position: sticky; top: 0; z-index: 1; background: var(--nen); border-bottom: 1px solid var(--vien); padding: 16px 0 12px; }
.thanh { display: flex; flex-wrap: wrap; gap: 10px 14px; align-items: center; margin-top: 10px; }
.am { display: grid; grid-template-columns: minmax(230px, 1fr) minmax(200px, 1fr) 330px; gap: 8px 20px; align-items: center; background: var(--khoi); border: 1px solid var(--vien); border-radius: 10px; padding: 12px 16px; margin-bottom: 8px; }
.nghe, .cham { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
button { font: inherit; font-size: 15px; color: var(--chu); background: #243047; border: 1px solid #3a4963; border-radius: 8px; padding: 7px 14px; min-height: 38px; cursor: pointer; }
button:hover { border-color: var(--mo); }
button:focus-visible, input:focus-visible { outline: 2px solid var(--cam); outline-offset: 2px; }
.keu { background: var(--cam); border-color: var(--cam); color: #1a1407; }
.duoc[aria-pressed=true] { background: var(--xanh); border-color: var(--xanh); color: #08170f; }
.sua[aria-pressed=true] { background: var(--do); border-color: var(--do); color: #1d0a06; }
.gop-y { flex: 1 1 100%; font: inherit; font-size: 14.5px; color: var(--chu); background: var(--nen); border: 1px solid var(--vien); border-radius: 8px; padding: 6px 10px; }
.truot { color: var(--mo); font-size: 14px; display: flex; gap: 8px; align-items: center; }
input[type=range] { accent-color: var(--cam); width: 120px; }
#ra { width: 100%; height: 190px; margin-top: 10px; font: 13px/1.5 Consolas, monospace; color: var(--chu); background: var(--khoi); border: 1px solid var(--vien); border-radius: 8px; padding: 10px; }
#dem, #bao { color: var(--mo); font-size: 14.5px; }
@media (max-width: 860px) { .am { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<div class="dau"><div>
<h1>Nghe thử SFX đợt 1</h1>
<div class="thanh">
<button id="mau">Nghe một đoạn chơi mẫu</button><button id="dung">Dừng hết</button>
<label class="truot">Âm lượng tổng <input type="range" id="tong" min="0" max="100" value="80"></label>
<span id="dem"></span><button id="chep">Chép danh sách góp ý</button><span id="bao" role="status"></span>
</div>
<textarea id="ra" hidden readonly aria-label="Danh sách góp ý"></textarea>
</div></div>
<main id="ds"></main>
<script type="application/json" id="goi">${goi.replaceAll('<', '\\u003c')}</script>
<script type="module">
${ma}
(${trang})();
</script>
</body>
</html>
`;
const ra = new URL('../../../../ban-chay/nghe-thu-sfx.html', import.meta.url);
mkdirSync(new URL('./', ra), { recursive: true });
writeFileSync(ra, html);
console.log(`ban-chay/nghe-thu-sfx.html: ${(html.length / 1e6).toFixed(2)} MB`);
