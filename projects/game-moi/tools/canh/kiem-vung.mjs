// Một lệnh để Art tự kiểm một cảnh trước khi báo (GD-113): xuất, quét chỗ trống, chụp ba khung, đo thời gian vẽ và dung lượng.
//   cd projects/game-moi && node tools/canh/kiem-vung.mjs VG1            thêm --khong-xuat nếu vừa xuất rồi
//   node tools/canh/kiem-vung.mjs MAP            cả map ngoài, chỗ đứng cách nhau khoảng 20 u, không xuất, không cân dung lượng
// Chạy Demo thật trong Edge ẩn, ở cổng riêng nên không đụng bản lưu của ai. Đang giữ khóa xuất thì mới chạy lệnh có xuất.
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { handle } from '../../greybox-web/phuc-vu.mjs';
import { HEM, NGOAI } from './sinh.mjs';

const GAME = realpathSync.native(resolve(fileURLToPath(new URL('../../', import.meta.url))));
const TRAN = { ms: 16.6, mb: 1.2, giay: 150 };
const EDGE = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles].map((p) => join(p ?? '', 'Microsoft/Edge/Application/msedge.exe')).find(existsSync);

const [ma, ...co] = process.argv.slice(2);
const bang = join(GAME, `greybox-web/anh/canh/${ma}.json`);
const thoat = (chu) => { console.log(`HỎNG: ${chu}`); process.exit(1); };
if (ma !== 'MAP' && !(NGOAI[ma] || /^C\d$|^(HM|LM-)/.test(ma))) thoat('ghi mã cảnh, ví dụ VG1, HM2, LM-KEEL, BEN-EMBER, C1, MAP');
if (!EDGE) thoat('máy không có Edge');
if (ma !== 'MAP' && !co.includes('--khong-xuat')) {
  const r = spawnSync(process.execPath, ['tools/canh/xuat.mjs', ma], { cwd: GAME, stdio: 'inherit' });
  if (r.status) thoat('xuất không xong');
}
if (ma !== 'MAP' && !existsSync(bang)) thoat(`${ma} chưa xuất được món nào`);

const file = new Set(ma === 'MAP' ? [] : Object.values(JSON.parse(readFileSync(bang, 'utf8')).images).map((e) => e.file));
const mb = [...file].reduce((t, f) => t + statSync(join(GAME, 'greybox-web/anh', f)).size, 0) / 1e6;

const ra = join(realpathSync.native(tmpdir()), 'novent-kiem');
mkdirSync(ra, { recursive: true });
const viec = { ma, cho: Object.keys(HEM).find((k) => HEM[k] === ma) ?? ma, vong: NGOAI[ma]?.vong ?? null, ben: ma === 'BEN-EMBER' ? { minX: -6, maxX: 22, minZ: 24, maxZ: 50 } : null };
const chayTrong = `import { kiemTrong } from '/tools/canh/quet-trong.mjs';
const bao = (ten, body) => fetch('/__ket/' + ten, { method: 'POST', body });
kiemTrong(${JSON.stringify(viec)}, bao).then((k) => bao('xong', JSON.stringify(k)), (e) => bao('xong', JSON.stringify({ loi: String(e?.stack ?? e) })));`;
let xong;
const doi = new Promise((ok) => { xong = ok; });
const may = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/__ket/')) {
    const manh = [];
    for await (const m of req) manh.push(m);
    const ten = req.url.slice(7);
    if (ten === 'xong') xong(JSON.parse(Buffer.concat(manh).toString('utf8')));
    else if (/^\d$/.test(ten)) writeFileSync(join(ra, `${ma}-${ten}.jpg`), Buffer.concat(manh));
    res.end();
  } else if (req.url.startsWith('/greybox-web/?')) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(readFileSync(join(GAME, 'greybox-web/index.html'), 'utf8').replace('</body>', `<script type="module">${chayTrong}</script></body>`));
  } else await handle(req, res);
});
await new Promise((ok) => { may.listen(0, '127.0.0.1', ok); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-'));
// Windows hay coi cửa sổ ẩn là bị che rồi hãm đồng hồ của trang, quét sẽ quá giờ: bốn cờ giữa để tắt việc đó.
const edge = spawn(EDGE, ['--headless=new', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--no-first-run', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, `http://127.0.0.1:${may.address().port}/greybox-web/?map=${/^C\d$/.test(ma) ? 'cinder' : 'seed:267'}`], { stdio: 'ignore', windowsHide: true });
const k = await Promise.race([doi, new Promise((ok) => { setTimeout(ok, TRAN.giay * 1000, { loi: `quá ${TRAN.giay} giây` }).unref(); })]);
spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' });
may.closeAllConnections();
may.close();
try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file, thư mục tạm để hệ thống dọn */ }
if (k.loi) thoat(k.loi);

const dong = [
  ma === 'MAP' ? [k.nuaTrong === 0, `Khung trống quá nửa, không tính bụi và sao: ${k.nuaTrong} trong ${k.khung}. Có ô trống 3 u: ${k.phanTram}%. Tệ nhất: ${k.teNhat.join(', ')}`] : [k.ho === 0, `Chỗ trống rộng quá 3 u: ${k.ho} trong ${k.khung} khung (${k.phanTram}%)${k.teNhat.length ? `. Tệ nhất: ${k.teNhat.slice(0, 5).join(', ')}` : ''}`],
  [k.ms <= TRAN.ms, `Vẽ một khung: ${k.ms} ms, chậm nhất ${k.msMax} ms (trần ${TRAN.ms})`],
  [mb <= TRAN.mb || ma === 'BEN-EMBER', `Dung lượng: ${mb.toFixed(2)} MB, ${file.size} hình (trần ${TRAN.mb})`],
];
for (const [dat, chu] of dong) console.log(`${dat ? 'ĐẠT ' : 'RỚT '} ${chu}`);
console.log(`Ba khung thật: ${k.cho.map((c, i) => `\n  ${join(ra, `${ma}-${i + 1}.jpg`)}  đứng ở (${c})`).join('')}`);
process.exit(dong.every(([dat]) => dat) ? 0 : 1);
