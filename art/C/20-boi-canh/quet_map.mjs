// Đo chỗ trống của map ngoài, chỉ tính chỗ đứng TRONG ranh map (kiem-vung.mjs MAP quét cả khung chữ nhật), rồi chụp các điểm nêu.
//   cd projects/game-moi && node ../../art/C/20-boi-canh/quet_map.mjs <thư mục ra> [bước | het] X:240,20 Y:320,-80
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const GAME = process.cwd();
const { handle } = await import(pathToFileURL(join(GAME, 'greybox-web/phuc-vu.mjs')).href);
const [ra, ...cho] = process.argv.slice(2);
const buoc = Number(cho.find((c) => /^\d+$/.test(c)) ?? 16);
const diem = cho.filter((c) => c.includes(':') && !c.startsWith('cam=') && !c.startsWith('sang=') && !c.startsWith('co=') && !c.startsWith('va=') && !c.startsWith('tu=') && !c.startsWith('quay=') && !c.startsWith('them=')).map((c) => { const [ten, p] = c.split(':'); const [x, z] = p.split(',').map(Number); return { ten, x, z }; });
const camRieng = (cho.find((c) => c.startsWith('cam=')) ?? '').slice(4).split(',').filter(Boolean).map(Number); // cam=x,z: tâm khung khác chỗ người đứng
const co = (cho.find((c) => c.startsWith('co=')) ?? '').slice(3); // co=5: cỡ khung hình khác cỡ trong game, để cắt tranh cho nét
const tepVa = cho.find((c) => c.startsWith('va='))?.slice(3); const va = tepVa && await import(new URL(tepVa, import.meta.url).href); // va=noi_keel.mjs: nối thử một đoạn mã của game, chỉ trong lần chụp này
const het = cho.includes('het'); // het: quét cả khung chữ nhật với bước của kiem-vung.mjs, liệt kê mọi khung trống quá 15%
const cinder = cho.includes('cinder'); // cinder: chụp trong Station Cinder, không quét
const ranh = JSON.parse(readFileSync(join(GAME, 'ban-giao/greybox-web/map-dang-a.json'), 'utf8')).Outline;
const tepSang = (cho.find((c) => c.startsWith('sang=')) ?? '').slice(5); // sang=<file.json>: { SceneLight, LightSource } dùng thử thay hai bảng config, chỉ trong lần chụp này. tatsang: tắt lớp ánh sáng
const tepThem = (cho.find((c) => c.startsWith('them=')) ?? '').slice(5); const dongThem = tepThem ? readFileSync(tepThem, 'utf8') : '[]'; // them=<file.json>: dòng LightSource thử, thêm vào chỉ trong lần chụp này
const giayQuay = Number((cho.find((c) => c.startsWith('quay=')) ?? '').slice(5)); // quay=10: quay mười giây mp4 ở mỗi điểm
const bangSang = tepSang ? readFileSync(tepSang, 'utf8') : 'null';
mkdirSync(ra, { recursive: true });
const trong = `import { quet, trongVong } from '/tools/canh/quet-trong.mjs';
const bao = (t, b) => fetch('/__ket/' + t, { method: 'POST', body: b }); const ranh = ${JSON.stringify(ranh)};
const quay = async (cv, ten, giay, ve) => { const r = new MediaRecorder(cv.captureStream(30), { mimeType: 'video/mp4;codecs=avc1', videoBitsPerSecond: 9e6 }); const m = []; r.ondataavailable = (e) => m.push(e.data); const xong = new Promise((x) => { r.onstop = x; }); r.start(); const t0 = performance.now(); while (performance.now() - t0 < giay * 1000) { ve?.((performance.now() - t0) / 1000); await new Promise((x) => setTimeout(x, 25)); } r.stop(); await xong; await bao(ten + '_mp4', new Blob(m)); };
(async () => {
  while (!globalThis.greybox?.ctx?.map || !greybox.images?.size) await new Promise((r) => setTimeout(r, 200));
  await greybox.images.sau;
  const { ctx, renderer } = greybox; const cam = ctx.camera; const cv = document.querySelector('canvas');
  const lop = ctx.render.overlays.splice(0); const dongThem = ${dongThem}; if (dongThem.length) ctx.c1.LightSource = [...ctx.c1.LightSource.filter((d) => !dongThem.some((e) => e.LightSourceID === d.LightSourceID)), ...dongThem];
  const thu = ${bangSang}; if (${cho.includes('tatsang')}) ctx.render.anhSang = false;
  // Vùng ngoài trời chưa có dòng riêng trong game: mượn mã của bến, xem chỗ sửa render.mjs lúc phục vụ ở dưới.
  const nap = (ten) => { if (!thu) return; if (${cinder}) { Object.assign(ctx.c1, thu); return; } const id = ten.split('_')[0]; const lay = (b) => thu[b].filter((r) => r.SceneLightID === id).map((r) => ({ ...r, SceneLightID: 'BEN-EMBER' })); ctx.c1.SceneLight = lay('SceneLight'); ctx.c1.LightSource = lay('LightSource'); };
  const tran = () => { if (!${cho.includes('tran')}) return; // khong: giấu người, để lấy mặt nạ. tran: dữ liệu trận Scrapmaw giả ở C6, neo bắc rạn, neo đông vỡ, neo nam nguyên. xong: sau trận, trụ lõi còn
    const con = (id, part, x, z, radius, hp) => ({ id, groupId: 'BS-1', speciesId: 'BS-1', part, x, z, vx: 0, vz: 0, faceDeg: 180, radius, hp, maxHp: part === 'anchor' ? 24 : 75, kg: 0, state: 'drift', stasisTime: 0, attack: null, hitRadius: radius });
    const neo = [['NEO-N', 48, 11.5, 12], ['NEO-S', 48, 0.5, 24], ['NEO-E', 55.5, 6, 0]]; const het = ${cho.includes('xong')};
    ctx.boss = { id: 'BS-1', state: het ? 'p2' : 'p1', x: het ? 51.5 : 48, z: het ? 3 : 6, radius: 1.8, exposed: false, exposedTime: 0, staggered: false, anchors: neo.map(([id, x, z, hp]) => ({ id, x, z, broken: het || hp <= 0 })), core: { x: 48, z: 6, range: 4, ready: false, attack: null } };
    ctx.creatures = [con('BS-1', 'body', ctx.boss.x, ctx.boss.z, 1.8, 75), ...(het ? [] : neo.filter((v) => v[3] > 0).map(([id, x, z, hp]) => con('BS-1:' + id, 'anchor', x, z, 0.6, hp)))];
    ctx.game ??= { flags: {}, milestones: {}, rooms: {} };
  };
  for (const { ten, x, z } of ${JSON.stringify(diem)}) {
    if (${cinder}) { Object.assign(ctx.player, { x, z }); await new Promise((r) => setTimeout(r, 2000)); } // sang phòng khác thì hình nạp và giải nén lại: để vòng lặp của game đứng ở đó 2 giây rồi mới chụp
    [cam.x, cam.z] = ${camRieng.length > 0} ? ${JSON.stringify(camRieng)} : ${cinder} ? [Math.min(61, Math.max(3, x)), Math.min(21, Math.max(3, z))] : [x, z];
    if (${cinder}) for (const d of ctx.map.doors ?? []) d.open = ${cho.includes('mo')};
    const choi = ctx.game; if (${Number(co) > 0}) cam.size = ${Number(co)}; nap(ten); tran(); if (${cho.includes('dem')}) ctx.game = { ...(ctx.game ?? { milestones: {}, rooms: {} }), flags: { ...ctx.game?.flags, night: true } }; if (${cho.includes('sach')}) { ctx.map.nodes = []; ctx.creatures = []; } // dem: ban đêm. sach: bỏ vật nhặt, nhãn và sinh vật, để cắt tranh
    let goc = performance.now() / 1000; const den = ctx.c1?.LightSource.find((d) => d.LightSourceID === ten); if (den) { const { mucSong } = await import('/greybox-web/src/render/anh-sang.mjs'); const sac = ctx.c1.LightFlicker.find((f) => f.FlickerKind === den.FlickerKind); let q = ${Number((cho.find((c) => c.startsWith('tu=')) ?? 'tu=40').slice(3))}; while (q < 999 && mucSong({ id: ten, kieu: den.FlickerKind, dem: ${cho.includes('dem') ? 1 : 0} }, sac, q).k < 0.95) q += 0.01; goc = q - (${giayQuay > 0} ? 5 : 1.9); [cam.x, cam.z] = [x, z]; if (${Number(co) > 0}) cam.size = ${Number(co)}; } // tên điểm là mã một đèn chớp: chụp đúng lúc nó lóe
    for (let i = 0; i < 20; i++) renderer.draw({ camera: cam, player: { ...ctx.player, x: x + (${cho.includes('khong')} ? 900 : 0), z }, hazards: [], time: goc + i * 0.1, dt: 0.016 }); 
    if (${giayQuay > 0}) { globalThis.requestAnimationFrame = () => 0; await new Promise((r) => setTimeout(r, 200)); for (let i = 0; i < 60; i++) { renderer.draw({ camera: cam, player: { ...ctx.player, x, z }, hazards: [], time: goc + i / 30, dt: 0.033 }); await new Promise((r) => setTimeout(r, 25)); } await quay(cv, ten, ${giayQuay || 0}, (t) => { [cam.x, cam.z] = [x, z]; renderer.draw({ camera: cam, player: { ...ctx.player, x: x + (${cho.includes('khong')} ? 900 : 0), z }, hazards: [], time: goc + 2 + t, dt: 0.025 }); }); }
    ctx.game = choi;
    await bao(ten, await new Promise((r) => cv.toBlob(r, 'image/png')));
  }
  ctx.render.overlays.push(...lop);
  if (${cinder}) { await bao('xong', JSON.stringify({ phong: ctx.map.zones.length, anh: greybox.images.size })); return; }
  for (const m of ctx.c1.SpaceMood) for (const k of Object.keys(m)) if (/^(Dust(Back|Mid|Front)|Star)Percent$/.test(k)) m[k] = 0;
  const b = ctx.map.bounds; const k = await quet(greybox, ${het} ? { buoc: Math.sqrt(((b.maxX - b.minX) * (b.maxZ - b.minZ)) / 250) } : { buoc: ${buoc}, trong: (x, z) => trongVong(ranh, x, z) });
  await bao('xong', JSON.stringify({ khung: k.khung, coHo: k.ho, phanTram: k.phanTram, hon15: k.moi.filter((r) => r.trong > 0.15).length, qua15: ${het} ? k.moi.filter((r) => r.trong > 0.15).map((r) => [r.x, r.z, Math.round(r.trong * 100), trongVong(ranh, r.x, r.z) ? 'trong' : 'ngoài']) : undefined, nuaTrong: k.moi.filter((r) => r.trong > 0.5).length, teNhat: k.moi.sort((a, b) => b.trong - a.trong).slice(0, 16).map((r) => [r.x, r.z, Math.round(r.trong * 100)]) }));
})().catch((e) => bao('xong', JSON.stringify({ loi: String(e?.stack ?? e) })));`;
let xong; const doi = new Promise((r) => { xong = r; });
const may = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/__ket/')) {
    const m = []; for await (const c of req) m.push(c); const ten = decodeURIComponent(req.url.slice(7)); const b = Buffer.concat(m);
    if (ten === 'xong') xong(JSON.parse(b.toString('utf8'))); else if (/^[\w-]+$/.test(ten)) writeFileSync(join(ra, ten.endsWith('_mp4') ? `${ten.slice(0, -4)}.mp4` : `${ten}.png`), b);
    res.end();
  } else if (va?.TINH?.[req.url]) { res.end(va.TINH[req.url]());
  } else if (va?.VA?.[req.url.split('?')[0]]) {
    const tep = req.url.split('?')[0]; const goc = readFileSync(join(GAME, tep.slice(1)), 'utf8').replace(/\r\n/g, '\n'); res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    res.end(va.VA[tep].reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw new Error(`mã đã đổi, không thấy: ${a.slice(0, 50)}`); return t.replace(a, () => b); }, goc));
  } else if (tepSang && !cinder && req.url.split('?')[0] === '/greybox-web/src/render/render.mjs') { // chỉ trong lần chụp thử: mọi chỗ ngoài trời đều đọc dòng ánh sáng, tâm là tâm khung
    let m = readFileSync(join(GAME, 'greybox-web/src/render/render.mjs'), 'utf8');
    for (const [a, b] of [[/canhNay && c\.map\?\.spawn && Math\.hypot\([^?]*\) < 14 \? 'BEN-EMBER' : null/, "canhNay ? 'BEN-EMBER' : null"], [/bien: noiSang\.nang \? c\.map\.spawn : null/, 'bien: noiSang.nang ? cam : null']]) { if (!a.test(m)) throw new Error(`render.mjs đã đổi, không thấy ${a}`); m = m.replace(a, b); }
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.end(m);
  } else if (req.url === `/greybox-web/?map=${cinder ? 'cinder' : 'seed:267'}`) { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(readFileSync(join(GAME, 'greybox-web/index.html'), 'utf8').replace('</body>', `<script type="module">${trong}</script></body>`)); } else await handle(req, res);
});
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-')); const EDGE = `${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`;
const edge = spawn(EDGE, ['--headless=new', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--no-first-run', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, `http://127.0.0.1:${may.address().port}/greybox-web/?map=${cinder ? 'cinder' : 'seed:267'}`], { stdio: 'ignore', windowsHide: true });
const k = await Promise.race([doi, new Promise((r) => { setTimeout(r, 85000, { loi: 'quá 85 giây' }).unref(); })]);
spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' }); may.closeAllConnections(); may.close();
try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file */ }
console.log(JSON.stringify(k, null, 0).slice(0, 2600));
