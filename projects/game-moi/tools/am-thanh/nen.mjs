#!/usr/bin/env node
// Nén am-thanh/goc thành greybox-web/am-thanh/bo-am.json: Opus trong vỏ Ogg, cả bộ một file.
// Riêng âm dùng ngay ở Home ra bo-home.json cùng dạng, để cú bấm đầu không phải đợi cả bộ tải xong.
// Âm chỉ nghe ngoài không gian và ở Cinder ra bo-ngoai.json, game tải khi đứng ở Cửa khí. Mỗi gói một trần.
// Thêm tham số "giong" thì nén am-thanh/goc/giong thành bo-giong.json (GD-128), trần 3 MB.
// Câu đã có trong gói giữ nguyên byte (giọng Lead đã nghe và chọn). Muốn nén lại câu nào thì ghi mã: nen.mjs giong VO_A,VO_B
// Tham số "moi": chỉ nén file chưa có trong bo-am.json hay bo-home.json.
// Tham số "nhac": nén nhạc nghe thử (GD-138) thành am-thanh/goc/nhac.json, không vào game.
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/am-thanh/nen.mjs   (đứng ở projects/game-moi)
// Bộ nén là WebCodecs của Edge, nên đổi bản Edge thì số byte có thể khác, tiếng không khác.
// Âm lặp được đệm thêm LE giây lấy từ chính vòng của nó ở hai đầu, bộ phát lặp phần giữa. Nhờ vậy độ trễ của Opus không làm lộ mối nối.
// Nén xong thì giải nén lại và so với bản gốc, lệch thì thoát 1.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { moEdge } from './edge.mjs';

const GOC = new URL('../../am-thanh/', import.meta.url);
const RA = new URL('../../greybox-web/am-thanh/', import.meta.url);
const LE = 0.25;
const BIT = { 1: 72000, 2: 80000 }; // theo số kênh
const BIT_GIONG = 48000; // câu nén từ GD-198, giọng cũ còn 72000 từ trước
const HOME = ['SFX_UI_Click'];
const NGOAI = /^(SFX_(Thrust|Brake|Dash|Oxy|Player|Mine|Tether|Capture|Stasis|Rifle|Door_Unlock|Door_Thumping|Ammo|Tool|Container|Item|Beacon|Recall|Corridor|Hazard|Cryo|Pod_Pulse|Story|Enemy|Anchor|Boss|Core|Stun|Zone|Bag|Expedition)|AMB_(Helmet|Void|Cinder|Core|Corridor))/;
const GIONG = process.argv[2] === 'giong';
const CHI_MOI = process.argv[2] === 'moi'; // giữ nguyên byte các file đã có trong gói, chỉ nén file mới
const NHAC = process.argv[2] === 'nhac';
const PHIM = process.argv[2] === 'phim'; // câu kể phim mở đầu (GD-207): gói riêng, tắt phim thì không đăng
const PHIM_AM = process.argv[2] === 'phimam'; // nhạc và tiếng riêng của phim, phim-cc0.mjs trộn: nen.mjs phimam A|B
const BAN_PHIM = PHIM_AM ? process.argv[3] : '';
if (PHIM_AM && !BAN_PHIM) throw new Error('Thiếu tên bản: phimam A hay phimam B');
const NGUON = new URL(PHIM_AM ? `goc/phim-${BAN_PHIM}/` : PHIM ? 'goc/phim-giong/' : GIONG ? 'goc/giong/' : NHAC ? 'goc/nhac/' : 'goc/', GOC);
const TEN_RA = PHIM_AM ? `phim-am-${BAN_PHIM}.json` : PHIM ? 'phim-giong.json' : GIONG ? 'bo-giong.json' : NHAC ? 'nhac.json' : 'bo-am.json';
const NOI_RA = NHAC ? new URL('goc/', GOC) : RA;
// Gói giọng: 3 MB từ GD-198 (thêm 43 câu khách VIP mà không nén lại giọng cũ), gói tải sau khi vào game.
const TRAN = PHIM_AM ? 2e6 : PHIM ? 1e6 : GIONG ? 3e6 : NHAC ? 16e6 : 4e6; // byte, mỗi gói
const BIT_RIENG = { AMB_Room_Storage: 40000 }; // ở 32000 mối nối vòng bị bậc
const LANG_DAU = PHIM_AM ? 1e9 : GIONG || PHIM ? 300 : 10; // ms, giọng đọc được lấy hơi trước khi nói

// ---- Vỏ Ogg ----
const BANG = Uint32Array.from({ length: 256 }, (_, i) => { let c = i << 24; for (let k = 0; k < 8; k++) c = c & 0x80000000 ? (c << 1) ^ 0x04c11db7 : c << 1; return c >>> 0; });
function trangOgg(goi, hat, co, thu, serial) {
  const doan = goi.flatMap((g) => [...Array(Math.floor(g.length / 255)).fill(255), g.length % 255]);
  const dau = Buffer.alloc(27 + doan.length);
  dau.write('OggS', 0, 'latin1');
  dau[5] = co;
  dau.writeBigInt64LE(BigInt(hat), 6);
  dau.writeUInt32LE(serial, 14);
  dau.writeUInt32LE(thu, 18);
  dau[26] = doan.length;
  Buffer.from(doan).copy(dau, 27);
  const b = Buffer.concat([dau, ...goi]);
  let crc = 0;
  for (const v of b) crc = ((crc << 8) ^ BANG[((crc >>> 24) ^ v) & 255]) >>> 0;
  b.writeUInt32LE(crc, 22);
  return b;
}
export function dongOgg(opusHead, goi, mauMoiGoi, soMau, serial = 1) {
  const boDau = opusHead.readUInt16LE(10);
  const the = Buffer.concat([Buffer.from('OpusTags'), Buffer.from([6, 0, 0, 0]), Buffer.from('novent'), Buffer.alloc(4)]);
  const ra = [trangOgg([opusHead], 0, 2, 0, serial), trangOgg([the], 0, 0, 1, serial)];
  goi = goi.slice(0, Math.ceil((soMau + boDau) / mauMoiGoi)); // bỏ các gói chỉ chứa đoạn đệm
  let xong = 0;
  for (let i = 0; i < goi.length; i += 40) {
    const nhom = goi.slice(i, i + 40);
    xong += nhom.length * mauMoiGoi;
    const cuoi = i + 40 >= goi.length;
    ra.push(trangOgg(nhom, cuoi ? Math.min(xong, soMau + boDau) : xong, cuoi ? 4 : 0, ra.length, serial));
  }
  return Buffer.concat(ra);
}

// ---- Chạy trong trang ----
const TRANG = `
const docWav = async (ten) => {
  const v = new DataView(await (await fetch('/goc/' + ten + '.wav')).arrayBuffer());
  const kenh = v.getUint16(22, true), n = v.getUint32(40, true) / 2 / kenh;
  return Array.from({ length: kenh }, (_, c) => Float32Array.from({ length: n }, (_, i) => v.getInt16(44 + (i * kenh + c) * 2, true) / 32768));
};
const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const dem = (k, lap, le) => { const n = k.length; return lap ? Float32Array.from({ length: n + 2 * le }, (_, i) => k[(i - le + n) % n]) : k; };
async function nen(ten, lap, le, bit) {
  const goc = (await docWav(ten)).map((k) => dem(k, lap, le));
  const n = goc[0].length, goi = [];
  let dau, loi;
  const e = new AudioEncoder({ error: (x) => { loi = x; }, output: (c, m) => {
    if (m?.decoderConfig?.description) dau = new Uint8Array(m.decoderConfig.description.slice(0));
    const b = new Uint8Array(c.byteLength); c.copyTo(b); goi.push(b64(b));
  } });
  e.configure({ codec: 'opus', sampleRate: 48000, numberOfChannels: goc.length, bitrate: bit, opus: { frameDuration: 20000, complexity: 10 } });
  const m = Math.ceil((n + 4800) / 960) * 960, d = new Float32Array(m * goc.length); // chừa chỗ cho độ trễ bộ nén
  goc.forEach((k, i) => d.set(k, i * m));
  e.encode(new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: m, numberOfChannels: goc.length, timestamp: 0, data: d }));
  await e.flush();
  if (loi) throw loi;
  return { dau: b64(dau), goi, n };
}
async function so(ten, lap, le, chu) {
  const goc = (await docWav(ten)).map((k) => dem(k, lap, le));
  const ac = new OfflineAudioContext(1, 1, 48000);
  const r = await ac.decodeAudioData(Uint8Array.from(atob(chu), (c) => c.charCodeAt(0)).buffer);
  const a = goc[0], b = r.getChannelData(0);
  let tot = -1, tre = 0;
  const N = Math.min(24000, a.length);
  let i0 = lap ? 24000 : 0;
  if (!lap && a.subarray(0, N).every((v) => Math.abs(v) < 0.003)) { let m = 0; for (let i = 1; i < a.length; i++) if (Math.abs(a[i]) > Math.abs(a[m])) m = i; i0 = Math.max(0, Math.min(a.length - N, m - N / 2)); } // đầu file lặng (clip phim mờ vào): so quanh chỗ to nhất
  for (let t = -400; t <= 400; t += 1) {
    let ab = 0, aa = 0, bb = 0;
    for (let i = i0; i < i0 + N; i += 3) { const x = a[i] ?? 0, y = b[i + t] ?? 0; ab += x * y; aa += x * x; bb += y * y; }
    const c = ab / Math.sqrt(aa * bb + 1e-20);
    if (c > tot) { tot = c; tre = t; }
  }
  let dinh = 0, daut = -1, buoc = 0;
  for (let c = 0; c < r.numberOfChannels; c++) {
    const k = r.getChannelData(c);
    for (let i = 0; i < k.length; i++) { const v = Math.abs(k[i]); if (v > dinh) dinh = v; if (v > 1e-3 && (daut < 0 || i < daut)) daut = i; if (i) buoc = Math.max(buoc, Math.abs(k[i] - k[i - 1])); }
  }
  // Bước nhảy khi bộ phát quay từ loopEnd về loopStart
  const noi = lap ? Math.abs(b[le] - b[b.length - le - 1]) / buoc : null;
  return { kenh: r.numberOfChannels, mau: r.length, mong: a.length, giong: tot, tre, dinh: 20 * Math.log10(dinh), dau: daut / 48, noi };
}`;

const bang = PHIM_AM
  ? readdirSync(NGUON).filter((f) => f.endsWith('.wav')).sort().map((f) => ({ ten: f.slice(0, -4), lap: /^(MUS|NEN)_/.test(f), file: [{ ten: f.slice(0, -4) }] })) // nhạc và tiếng nền lặp
  : GIONG || PHIM
  ? readdirSync(NGUON).filter((f) => /^(VO_\w+|intro\.k\d)\.wav$/.test(f)).sort().map((f) => ({ ten: f.slice(0, -4), lap: false, file: [{ ten: f.slice(0, -4) }] }))
  : JSON.parse(readFileSync(new URL('danh-sach.json', NHAC ? NGUON : GOC), 'utf8'));
const LAI = new Set(GIONG ? process.argv[3]?.split(',') : []);
const cu = new Map(CHI_MOI || GIONG ? [TEN_RA, 'bo-home.json', 'bo-ngoai.json'].filter((t) => existsSync(new URL(t, RA))).flatMap((t) => JSON.parse(readFileSync(new URL(t, RA), 'utf8')).am.flatMap((a) => a.file.map((f) => [f.ten, f]))).filter(([ten]) => !LAI.has(ten)) : []);
const chu = createServer((req, res) => {
  const m = /^\/goc\/([\w.-]+)\.wav$/.exec(req.url);
  res.writeHead(200, { 'Content-Type': m ? 'audio/wav' : 'text/html; charset=utf-8' });
  res.end(m ? readFileSync(new URL(`${m[1]}.wav`, NGUON)) : `<!doctype html><script>${TRANG}</script>`);
});
await new Promise((xong) => { chu.listen(0, '127.0.0.1', xong); });
const edge = await moEdge();
let hong = 0;
let tong = 0;
try {
  await edge.toi(`http://127.0.0.1:${chu.address().port}/`);
  console.log('| File | KB | Giống bản gốc | Lệch mẫu | Đỉnh dBFS | Lặng đầu ms | Bước nối vòng | |\n|---|---|---|---|---|---|---|---|');
  for (const a of bang) {
    const le = a.lap ? LE * 48000 : 0;
    for (const f of a.file) {
      const co = cu.get(f.ten);
      if (co) { tong += Math.floor(co.am.length * 0.75); Object.assign(f, { dai: co.dai, am: co.am }); continue; }
      const kenh = readFileSync(new URL(`${f.ten}.wav`, NGUON)).readUInt16LE(22);
      const g = await edge.chay(`nen(${JSON.stringify(f.ten)}, ${a.lap}, ${le}, ${BIT_RIENG[a.ten] ?? (GIONG || PHIM ? BIT_GIONG : a.ten.startsWith('AMB_Room_') ? 32000 : BIT[kenh])})`);
      const ogg = dongOgg(Buffer.from(g.dau, 'base64'), g.goi.map((b) => Buffer.from(b, 'base64')), 960, g.n);
      const noi = ogg.toString('base64');
      const k = await edge.chay(`so(${JSON.stringify(f.ten)}, ${a.lap}, ${le}, ${JSON.stringify(noi)})`);
      const loi = [k.giong < 0.9 && 'khác bản gốc', Math.abs(k.tre) > 96 && 'lệch giờ', k.dinh >= -1 && 'đỉnh', k.dau - le / 48 > LANG_DAU && 'lặng đầu', k.noi > 1 && 'mối nối', k.kenh !== kenh && 'số kênh', Math.abs(k.mau - k.mong) > 480 && 'độ dài'].filter(Boolean);
      hong += loi.length ? 1 : 0;
      tong += ogg.length;
      console.log(`| ${f.ten} | ${(ogg.length / 1000).toFixed(1)} | ${k.giong.toFixed(3)} | ${k.tre} | ${k.dinh.toFixed(1)} | ${k.dau.toFixed(1)} | ${k.noi === null ? '-' : k.noi.toFixed(2)} | ${loi.length ? `RỚT ${loi.join(', ')}` : 'ĐẠT'} |`);
      Object.assign(f, { dai: (g.n - 2 * le) / 48000, am: noi });
    }
  }
} finally {
  await edge.dong();
  chu.close();
}
mkdirSync(NOI_RA, { recursive: true });
const goiRa = (am) => JSON.stringify({ kieu: 'audio/ogg; codecs=opus', le: LE, am });
const tach = TEN_RA === 'bo-am.json';
const goi = goiRa(tach ? bang.filter((a) => !HOME.includes(a.ten) && !NGOAI.test(a.ten)) : bang);
writeFileSync(new URL(TEN_RA, NOI_RA), goi);
const home = tach ? goiRa(bang.filter((a) => HOME.includes(a.ten))) : '';
if (tach) writeFileSync(new URL('bo-home.json', NOI_RA), home);
const ngoai = tach ? goiRa(bang.filter((a) => NGOAI.test(a.ten))) : '';
if (tach) writeFileSync(new URL('bo-ngoai.json', NOI_RA), ngoai);
if (Math.max(goi.length + home.length, ngoai.length) > TRAN) hong += 1;
console.log(`\n${bang.length} âm, ${(tong / 1e6).toFixed(2)} MB Opus, ${TEN_RA} ${(goi.length / 1e6).toFixed(2)} MB, bo-home.json ${(home.length / 1e3).toFixed(0)} KB, bo-ngoai.json ${(ngoai.length / 1e6).toFixed(2)} MB, trần ${TRAN / 1e6} MB mỗi gói. ${hong} RỚT.`);
process.exit(hong ? 1 : 0);
