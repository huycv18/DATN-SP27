// Thước chung đo bộ nhớ hình của greybox (GD-130), theo một đường bay cố định: trạm 30 giây, ra bến đứng 20 giây, bay khu Gần,
// Giữa, Xa mỗi khu 40 giây, Cinder qua sáu phòng, bay về, đứng trạm 60 giây. Chừng 4 phút rưỡi một lượt.
//   node tools/do-bo-nho.mjs ngay|dem [thư mục game-moi] [hệ số thời gian, mặc định 1]
// Hình game giữ: tổng MB các canvas còn sống, cứ nửa giây đếm một lần, ghi số cao nhất của chặng. Card: bộ nhớ riêng của tiến trình đồ họa Edge.
// Đích: hình game giữ dưới 300 MB, card không quá 1.000 MB lúc bay.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { moEdge } from './am-thanh/edge.mjs';

const [buoi = 'ngay', cay = '.', he = '1'] = process.argv.slice(2);
if (!['ngay', 'dem'].includes(buoi) || !(Number(he) > 0)) throw new Error('dùng: do-bo-nho.mjs ngay|dem [thư mục] [hệ số]');
const goc = resolve(cay);
const phucVu = join(goc, 'greybox-web/phuc-vu.mjs');
if (!existsSync(phucVu)) throw new Error(`${goc} không phải thư mục game-moi`);
const { handle } = await import(pathToFileURL(phucVu).href);
const may = createServer((q, s) => handle(q, s));
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
// Edge ẩn tự hạ nhịp vẽ. Tháo giới hạn rồi tự giữ 60 khung mỗi giây như chơi thật, không thì card bị dồn việc và số phồng lên.
const e = await moEdge(1920, 1080, ['--disable-gpu-vsync', '--disable-frame-rate-limit']);
const DAU = `(() => {
  localStorage.clear();
  localStorage.setItem('novent.caidat', '{"chatLuong":"vua","chatTay":true}'); // khóa mức Cân bằng: để Tự động thì máy đang bận là game tự hạ, hình còn nửa cỡ, số đo thấp hẳn
  const that = requestAnimationFrame.bind(window);
  let [ds, truoc, hen] = [[], 0, false];
  const f = (t) => { if (t - truoc < 16.4) { that(f); return; } truoc = t; hen = false; const nay = ds; ds = []; for (const h of nay) h(t); };
  window.requestAnimationFrame = (h) => { ds.push(h); if (!hen) { hen = true; that(f); } return ds.length; };
  const cv = [];
  const tao = Document.prototype.createElement;
  Document.prototype.createElement = function (t, ...a) {
    const c = tao.call(this, t, ...a);
    if (t === 'canvas') cv.push([new WeakRef(c), new Error().stack.split('\\n').slice(2, 6).map((x) => /src\\/([\\w/-]+)\\.mjs:(\\d+)/.exec(x)).filter(Boolean).map((m) => m[1].split('/').pop() + ':' + m[2]).filter((x) => !x.startsWith('main:')).slice(0, 2).join(' < ') || '?']);
    return c;
  };
  window.__dem = () => {
    const nguon = {};
    let tong = 0;
    for (const [r, l] of cv) { const c = r.deref(); const mb = c ? (c.width * c.height * 4) / 1e6 : 0; if (mb > 0.001) { tong += mb; nguon[l] = (nguon[l] ?? 0) + mb; } }
    if (tong > window.__cao[0]) window.__cao = [tong, nguon];
    return tong;
  };
  window.__cao = [0, {}];
  setInterval(__dem, 500);
})()`;

let card = [];
let ps = null;
async function docCard() {
  const lenh = `$p = Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | ? { $_.CommandLine -like '*--type=gpu-process*' -and $_.ParentProcessId -eq ${e.pid} } | select -First 1; while ($true) { $c = Get-Counter "\\GPU Process Memory(pid_$($p.ProcessId)_*)\\Dedicated Usage" -ErrorAction SilentlyContinue; [Console]::Out.WriteLine([int](($c.CounterSamples | measure CookedValue -Sum).Sum / 1MB)) }`;
  ps = spawn('powershell', ['-NoProfile', '-c', lenh], { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
  ps.stdout.on('data', (d) => { for (const v of String(d).split(/\s+/)) if (Number(v) > 0) card.push(Number(v)); });
}

const bang = [];
async function chang(ten, giay, ma = '', noi = 'trip') {
  card = [];
  await e.chay(`(async () => { __cao = [0, {}]; const c = greybox.ctx; ${ma} })()`);
  await e.ngu(giay * 1000 * Number(he));
  const { cao, cuoi, nguon } = await e.chay(`(() => { if (greybox.ctx.game.where !== '${noi}') throw new Error('sai chỗ: ' + greybox.ctx.game.where); const cuoi = __dem(); return { cuoi, cao: __cao[0], nguon: Object.entries(__cao[1]).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => k + ' ' + Math.round(v)).join(', ') }; })()`);
  const o = { ten, cao: Math.round(cao), cuoi: Math.round(cuoi), card: Math.max(0, ...card), nguon };
  bang.push(o);
  console.log(`${buoi} | ${ten} | cao ${o.cao} | cuối ${o.cuoi} | card cao ${o.card || '?'} | ${nguon}`);
}
// Bay qua các điểm ds với tốc độ đều trong giay giây.
const bay = (ds, giay) => `clearInterval(window.__bay); { const ds = ${ds}; const t0 = performance.now(); window.__bay = setInterval(() => { const t = Math.min(ds.length - 1.001, ((performance.now() - t0) / ${giay * 1000 * Number(he)}) * (ds.length - 1)); const [i, k] = [Math.floor(t), t % 1]; const [x, z] = [0, 1].map((n) => ds[i][n] + (ds[i + 1][n] - ds[i][n]) * k); Object.assign(c.player, { x, z }); Object.assign(c.camera, { x, z }); }, 8); }`;
const KHU = (ten) => `c.map.chunks.filter((k) => k.depth === '${ten}' && !k.id.startsWith('AN-')).sort((a, b) => a.x - b.x || a.z - b.z).slice(0, 6).map((k) => [k.cx, k.cz])`;
// Đổi map làm game tự kết chuyến và về trạm, nên đặt lại là đang bay.
const GIU = `await new Promise((r) => { setTimeout(r, 300); }); c.game.where = 'trip'; c.debug.paused = true; ${buoi === 'dem' ? 'c.game.flags.night = true;' : ''}`;
const DEM = buoi === 'dem' ? 'c.game.flags.night = true;' : '';

try {
  await e.lenh('Page.enable');
  await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true });
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: DAU });
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?choi=1`);
  for (let i = 0; i < 80 && !(await e.chay('!!window.greybox?.ctx?.game')); i++) await e.ngu(200);
  await docCard();
  await chang('trạm', 30, '', 'station');
  const G = "await import('/greybox-web/src/game/index.mjs')";
  const ra = await e.chay(`(async () => { __cao = [0, {}]; const kq = (${G}).xuatPhat(greybox.ctx); const c = greybox.ctx; ${DEM} (c.debug ??= {}).paused = true; return kq; })()`);
  if (!ra.ok) throw new Error(`không xuất phát được: ${ra.lyDo}`);
  await chang('ra bến', 20);
  await chang('khu Gần', 40, bay(KHU('Near'), 40));
  await chang('khu Giữa', 40, bay(KHU('Mid'), 40));
  await chang('khu Xa', 40, bay(KHU('Far'), 40));
  await chang('Cinder', 36, `c.events.emit('map:request', { layout: 'cinder' }); ${GIU} for (const d of c.map.doors) d.open = true; ${bay("['C1', 'C2', 'C3', 'C5', 'C6', 'C7'].map((id) => c.map.zones.find((z) => z.id === id)).map((z) => [(z.minX + z.maxX) / 2, (z.minZ + z.maxZ) / 2])", 36)}`);
  await chang('bay về', 20, `c.events.emit('map:request', { layout: 'seed', seed: 47 }); ${GIU} ${bay(`[...${KHU('Near')}.reverse(), [c.map.spawn.x, c.map.spawn.z]]`, 20)}`);
  await chang('về trạm', 60, "clearInterval(window.__bay); c.debug.paused = false; c.game.flags.night = false; c.game.where = 'station'; c.events.emit('game:changed');", 'station');
  const luc = bang.slice(1, 7);
  console.log(`KẾT ${buoi} | lúc bay: hình game giữ cao nhất ${Math.max(...luc.map((o) => o.cao))} MB (đích dưới 300), card cao nhất ${Math.max(...luc.map((o) => o.card))} MB (mốc 1.000) | về trạm cuối chặng ${bang[7].cuoi} MB`);
} finally {
  ps?.kill();
  await e.dong();
  may.closeAllConnections();
  may.close();
}
process.exit(0);
