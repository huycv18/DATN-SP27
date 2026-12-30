// Đọc file cảnh .pcraft ra hình và bảng vị trí cho game (GD-113). Không ghi gì vào file cảnh: gộp nhóm chỉ làm trong bộ nhớ của photocraft-cli.
//   cd projects/game-moi && node tools/canh/xuat.mjs [C1 ...]     không ghi mã thì xuất mọi cảnh
//   --den-nua-co: hình nhóm Ánh sáng còn nửa cỡ (thu_den.py). --cat-mep: cắt mép gần trong suốt của sàn, vách, vật. --ra <thư mục>: ghi ra chỗ khác để thử, không đụng anh/ và bảng hình
// Mỗi mục trong một nhóm là một món. Tên món có thể kèm cỡ chân "[rộng x sâu cao h]" theo u, đuôi "(chớp 3)", "(chạy 2)", "(quay 6)" thì tự chuyển động, xem dongTuTen.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { basePoint, PX_PER_U } from '../../greybox-web/src/render/anh.mjs';
import { CANH, GOC, hinhGoc, NGOAI, PY, veSan } from './sinh.mjs';

const GAME = realpathSync.native(resolve(fileURLToPath(new URL('../../', import.meta.url))));
const RA = join(GAME, 'greybox-web/anh/canh');
const CLI = join(process.env.LOCALAPPDATA ?? '', 'Programs/ArtCraft/PhotoCraft/photocraft-cli.exe');
const NHOM = [['L0', /^L0\b/], ['sang', /^Ánh sáng/], ['L1', /^L1\b/], ['san', /^Sàn/], ['ngoai', /^Ngoài vách/], ['L2', /^L2\b/], ['L3', /^L3\b/], ['L4', /^L4\b/]];
const MOC = /^Mốc (-?[\d.,]+);(-?[\d.,]+)(?: \((\d+) px mỗi u\))?/;
// Phòng Ember: file còn là một tấm tranh phẳng phóng lên thì chưa đưa vào bảng, game dùng tranh trạm.
const khoaDung = (ma, soMon = 2) => (/^C\d$/.test(ma) ? `room:${ma}` : /^(HUB|KH\d\d)-/.test(ma) ? (soMon > 1 ? `tram:${ma}` : null) : 'canh:wake');
const tron = (v) => Math.round(v * 100) / 100;

// Vách vẽ nằm ngang trên màn, tức chéo góc 45 độ so với trục map, nên đoán theo khung hình là sai. Số của Art (ART-72).
const CHAN_CHEO = {
  'Vách nam': [[-9.27, 0.18], [-5.75, -3.35], [-5.56, -3.16], [-9.09, 0.37]],
  'Vách nam lối sang Cảng': [[-0.41, -2.31], [2.19, -4.91], [2.37, -4.72], [-0.23, -2.12]],
};
// Cảng giờ giao thương: hình có ống và đế chìa ra nên đoán lệch tới 0,6 u. Số của Art, tính từ BO_CUC (ART-76).
const CHAN_CANG = {
  'Máy chế': [[-5.2, -0.6], [-4.0, -0.6], [-4.0, 0.6], [-5.2, 0.6]],
  'Quầy ba ô': [[-3.5, -1.5], [-2.7, -1.5], [-2.7, 1.5], [-3.5, 1.5]],
  'Kệ cất': [[-3.6, -2.8], [-2.6, -2.8], [-2.6, -2.0], [-3.6, -2.0]],
  'Bình làm mát': [[-5.62, 2.68], [-4.78, 2.68], [-4.78, 3.52], [-5.62, 3.52]],
  'Khay chất thải': [[-5.75, -2.15], [-4.85, -2.15], [-4.85, -1.25], [-5.75, -1.25]],
  'Trụ neo 1 trái': [[0.63, 3.87], [1.07, 3.87], [1.07, 4.43], [0.63, 4.43]],
  'Trụ neo 1 phải': [[4.13, 3.87], [4.57, 3.87], [4.57, 4.43], [4.13, 4.43]],
  'Trụ neo 2 trái': [[6.37, 1.53], [6.93, 1.53], [6.93, 1.97], [6.37, 1.97]],
  'Trụ neo 2 phải': [[6.37, -1.97], [6.93, -1.97], [6.93, -1.53], [6.37, -1.53]],
  'Trụ neo 3 trái': [[0.63, -4.43], [1.07, -4.43], [1.07, -3.87], [0.63, -3.87]],
  'Trụ neo 3 phải': [[4.13, -4.43], [4.57, -4.43], [4.57, -3.87], [4.13, -3.87]],
  'Vách gần tây': [[-6.8, -4], [-6.5, -4], [-6.5, 4], [-6.8, 4]],
  'Vách gần nam trái': [[-6.8, -4.3], [0.85, -4.3], [0.85, -4], [-6.8, -4]],
  'Vách gần nam phải': [[4.35, -4.3], [6.8, -4.3], [6.8, -4], [4.35, -4]],
  'Trụ góc nam': [[-6.9, -4.4], [-6.3, -4.4], [-6.3, -3.8], [-6.9, -3.8]],
};
/** Chân đế đã đo sẵn: vách chéo ở Trung tâm, mọi món ở Cảng giờ giao thương. null là không có. */
// Khoang hãm xoay: hình mới thấp và lệch hơn tời cũ, giữ chân cũ để vật cản và lối đi không đổi (GD-212).
const CHAN_KH04 = {
  'Bộ vòi hãm': [[-7.08, -6.98], [-5.38, -6.98], [-5.38, -5.48], [-7.08, -5.48]],
  'Vòi xả': [[-6.43, -8.22], [-5.63, -8.22], [-5.63, -7.42], [-6.43, -7.42]],
};
export const chanCheo = (ma, ten) => (ma.startsWith('HUB-') ? CHAN_CHEO : ma.startsWith('KH04-') ? CHAN_KH04 : ma === 'KH07-giao-thuong' ? CHAN_CANG : {})[ten.split(' [')[0]] ?? null;

/** Chân đế của món mới, đoán từ khung hình [trái, trên, rộng, cao] tính từ gốc map: góc gần camera chạm mép dưới. */
export function chanTuKhung(ten, [x, y, w, h]) {
  const ngang = basePoint(1, 0)[0];
  const doc1 = -basePoint(1, 0)[1];
  const so = (s) => Number(s.replace(',', '.'));
  const m = /\[\s*([\d.,]+)\s*x\s*([\d.,]+)(?:\s+cao\s+([\d.,]+))?\s*\]/i.exec(ten);
  let [rong, sau] = m ? [so(m[1]), so(m[2])] : [w / ngang / 2, w / ngang / 2]; // không ghi cỡ thì coi như chân vuông
  if (!(rong > 0 && sau > 0)) throw new Error(`Cỡ chân sai ở tên "${ten}"`);
  // Một món gồm nhiều mảnh rời dọc theo vách mà tên chỉ ghi cỡ một mảnh: kéo cạnh dài cho đủ cả hình.
  const caoTen = (rong + sau) * doc1 - (m?.[3] ? so(m[3]) : 0) * basePoint(0, 0, 1)[1];
  if (m?.[3] && Math.max(rong, sau) > 1.5 * Math.min(rong, sau) && w > 2 * (rong + sau) * ngang && h > 2 * caoTen) {
    if (rong > sau) rong = w / ngang - sau; else sau = w / ngang - rong;
  }
  const [x0, z0] = veSan(x + sau * ngang, y + h);
  const cao = m?.[3] ? so(m[3]) : Math.max(0.1, (h - (rong + sau) * doc1) / -basePoint(0, 0, 1)[1]);
  return { foot: [[x0, z0], [x0 + rong, z0], [x0 + rong, z0 + sau], [x0, z0 + sau]].map((p) => p.map(tron)), h: tron(cao) };
}

const khungMon = (ds) => { const [x0, y0] = [0, 1].map((i) => Math.min(...ds.map((d) => d.khung[i]))); return [x0, y0, Math.max(...ds.map((d) => d.khung[0] + d.khung[2])) - x0, Math.max(...ds.map((d) => d.khung[1] + d.khung[3])) - y0]; };

// Mép nào dịch ít hơn là mép thật: vẽ thêm ở một bên thì món không bị coi là đã dời.
const nho = (a, b) => (Math.abs(a) < Math.abs(b) ? a : b);
/** Món có sẵn từ map giữ chân Art đã khai, dời theo đúng đoạn kéo trong PhotoCraft. */
export function chanDaDoi(e, cu, moi) {
  const [dx, dz] = veSan(nho(moi[0] - cu[0], moi[0] + moi[2] - cu[0] - cu[2]), nho(moi[1] - cu[1], moi[1] + moi[3] - cu[1] - cu[3]));
  const xe = Math.hypot(dx, dz) < 0.03 ? [0, 0] : [dx, dz]; // lệch dưới 3 px là do làm tròn
  return { foot: e.foot.map(([x, z]) => [tron(x + xe[0]), tron(z + xe[1])]), h: e.h };
}

async function moCli(ghiVao) {
  const p = spawn(CLI, ['serve', '--automation-read-root', realpathSync.native(CANH), '--automation-write-root', ghiVao], { windowsHide: true });
  const cho = new Map();
  let so = 0;
  let loi = '';
  const chet = (vi) => { for (const { fail } of cho.values()) fail(new Error(`photocraft-cli dừng: ${loi || vi}`)); cho.clear(); };
  p.stderr.on('data', (d) => { loi = String(d).trim(); });
  p.on('error', (e) => chet(e.message));
  p.on('exit', (m) => chet(`mã ${m}`));
  createInterface({ input: p.stdout }).on('line', (dong) => {
    const m = JSON.parse(dong);
    const c = cho.get(m.id);
    cho.delete(m.id);
    if (m.ok) c?.ok(m.result); else c?.fail(new Error(m.error));
  });
  const goi = (method, params = {}) => new Promise((ok, fail) => { cho.set(++so, { ok, fail }); p.stdin.write(`${JSON.stringify({ id: so, method, params })}\n`); });
  return { goi, lenh: (command, params) => goi('engine.execute', { command, params }), dong: () => new Promise((ok) => { p.once('exit', ok); if (p.exitCode !== null || !p.kill()) ok(); }) };
}

/** Cạnh nào của món [trái, trên, rộng, cao] bị mép khổ giấy cắt: [trái, trên, phải, dưới]. */
export const canhCat = ([x, y, w, h], rong, cao) => [x <= 1, y <= 1, x + w >= rong - 1, y + h >= cao - 1];
const TAN = 1.5; // u, đoạn tan ở mép bị cắt

const O_LON = 1024; // px
/** Hình phẳng quá lớn thì cắt ô: game chỉ vẽ ô đang thấy, ô trong suốt thì bỏ. Trả [[x, y, rộng, cao], ...], null là để nguyên.
 *  Ô chồng nhau 2 px để không hở đường ghép, riêng Ánh sáng cộng sáng nên không chồng. */
export function chiaO(w, h, lop) {
  if (!['ngoai', 'san', 'sang'].includes(lop) || w * h < 4e6) return null;
  const them = lop === 'sang' ? 0 : 2;
  const ra = [];
  for (let y = 0; y < h; y += O_LON) for (let x = 0; x < w; x += O_LON) ra.push([x, y, Math.min(O_LON + them, w - x), Math.min(O_LON + them, h - y)]);
  return ra;
}

const so = (chu) => Number(chu.replace(',', '.'));
const duoi = (ten, tu) => { const m = new RegExp(`\\(${tu}(?:\\s+([\\d.,]+))?\\)`, 'i').exec(ten); return m && (m[1] ? so(m[1]) : 0); };

/** Chuyển động đọc từ tên món. Chu kỳ không dưới 1 giây (GD-113, lớp công nghệ). */
export function dongTuTen(ten, i, n) {
  const ra = {};
  const chop = duoi(ten, 'chớp');
  if (chop !== null) ra.chop = Math.max(1, chop || 2);
  if (n > 1) ra.nhip = [i, n, Math.max(1, duoi(ten, 'chạy') || n * 0.6)];
  const [dung, nam] = [duoi(ten, 'quay'), duoi(ten, 'quay nằm')];
  if (dung !== null || nam !== null) ra.quay = [Math.max(1, (nam ?? dung) || 6), nam !== null];
  return ra;
}

/** Nhóm có "(chạy)" hay có lớp "Bóng sàn" thì tách ra: bóng, từng khung hình, phần đứng yên. Trả null khi cả món là một hình.
 *  Trong nhóm "(chạy)", lớp tên bắt đầu bằng "Nền" luôn hiện, mỗi lớp còn lại là một khung hình, từ dưới lên. */
export function tachMon(ten, con) {
  const bong = con.flatMap((t, k) => (/^Bóng sàn/i.test(t) ? [k] : []));
  const chay = duoi(ten, 'chạy') !== null;
  if (!bong.length && !chay) return null;
  const than = con.map((_, k) => k).filter((k) => !bong.includes(k));
  const khung = chay ? than.filter((k) => !/^Nền/i.test(con[k])).reverse() : [];
  const yen = than.filter((k) => !khung.includes(k));
  // Thứ tự như trong file: trên trước.
  return [
    ...khung.map((k, i) => ({ vai: 'khung', i, n: khung.length, chi: [k] })).reverse(),
    ...(yen.length ? [{ vai: 'than', chi: yen }] : []),
    ...(bong.length ? [{ vai: 'bong', chi: bong }] : []),
  ];
}

/** Hình gốc 108 px mỗi u của một món, theo chữ đầu tên lớp: "DEC-002-a copy 3" lấy canh/mon/DEC-002-a.pcraft. */
function monCua(ra) {
  const thu = join(ra, 'mon');
  const so = join(thu, 'kich-co.json');
  const co = existsSync(so) ? JSON.parse(readFileSync(so, 'utf8')) : {};
  return async (tenLop) => {
    const ma = /^[\w-]+/.exec(tenLop)?.[0];
    const f = join(CANH, 'mon', `${ma}.pcraft`);
    if (!ma || !existsSync(f)) return null;
    const bam = createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 12);
    const file = `${ma}-${bam}.webp`;
    if (co[ma]?.file === file && existsSync(join(thu, file))) return co[ma];
    mkdirSync(thu, { recursive: true });
    const png = join(tmpdir(), `${file}.png`);
    const r = spawnSync(CLI, ['convert', f, png], { encoding: 'utf8', windowsHide: true });
    if (r.status) throw new Error(`mon/${ma}: ${r.stderr}`);
    const py = spawnSync(PY, ['-X', 'utf8', '-c', "import sys\nfrom PIL import Image\na = Image.open(sys.argv[1]).convert('RGBA'); a = a.crop(a.getchannel('A').getbbox()); a.save(sys.argv[2], 'WEBP', quality=82, method=4); print(a.width, a.height)", png, join(thu, file)], { encoding: 'utf8', windowsHide: true });
    rmSync(png, { force: true });
    if (py.status) throw new Error(`mon/${ma}: ${py.stderr || py.error}`);
    const [w, h] = py.stdout.trim().split(' ').map(Number);
    if (co[ma]) rmSync(join(thu, co[ma].file), { force: true });
    co[ma] = { file, w, h };
    writeFileSync(so, `${JSON.stringify(co, null, 1)}\n`);
    return co[ma];
  };
}

/** denNua: thu hình ánh đèn còn nửa cỡ (thu_den.py). catMep: bỏ các hàng, cột ở mép mà độ đục không quá 2 trên 255. ra: thư mục nhận hình và bảng vị trí. */
export async function xuat(ma, { denNua = false, catMep = false, ra = RA } = {}) {
  const tam = mkdtempSync(join(realpathSync.native(tmpdir()), 'canh-'));
  const cli = await moCli(tam);
  try {
    await cli.goi('doc.open', { path: `${ma}.pcraft` });
    const xem = async () => (await cli.goi('doc.inspect')).layers;
    const mocCua = (ds) => { for (const l of ds) { if (MOC.test(l.name)) return l; const r = mocCua(l.children ?? []); if (r) return r; } return null; };
    const cay = await xem();
    const moc = mocCua(cay);
    if (!moc?.bounds) throw new Error(`${ma}: thiếu lớp "Mốc x;z" trong nhóm Hướng dẫn`);
    const [, gx, gz, tiLe] = MOC.exec(moc.name);
    const pxu = Number(tiLe ?? PX_PER_U); // file vùng thu nhỏ, chỉ để đặt vị trí
    const s = pxu / PX_PER_U;
    const [bx, by] = basePoint(...[gx, gz].map((v) => Number(v.replace(',', '.')))).map((v) => v * s);
    const m = moc.bounds;
    if (Math.abs(m[2] - 25) > 2 || Math.abs(m[3] - 25) > 2) throw new Error(`${ma}: lớp "${moc.name}" bị cắt hoặc bị vẽ thêm, không tính được vị trí`); // dấu cộng 25 px
    const [mx, my] = [m[0] + (m[2] - 1) / 2 - bx, m[1] + (m[3] - 1) / 2 - by]; // chỗ của điểm (0; 0) trên khổ giấy
    const { width, height } = await cli.goi('doc.inspect');
    const tam0 = veSan((width / 2 - mx) / s, (height / 2 - my) / s).map(tron); // lớp sâu đúng chỗ khi camera ở giữa cảnh
    const mon = [];
    let soMon = 0;
    /** Gộp các lớp làm một trong bộ nhớ, trả mã dùng để tìm lại nó. */
    const gopLop = async (ds) => {
      const hieu = `m${String(++soLop).padStart(4, '0')}`;
      const rieng = [];
      for (const l of ds) {
        await cli.lenh('layer.setProps', { layer: l.id, name: `${hieu}-${rieng.length}` });
        await cli.lenh('layer.select', { layer: l.id });
        if (l.children) await cli.lenh('layer.mergeGroup', { layer: l.id });
        rieng.push(`${hieu}-${rieng.length}`);
      }
      // Chọn theo tên, khỏi hỏi lại cây lớp sau mỗi lần gộp: cảnh trăm lớp thì hỏi lại rất chậm.
      if (rieng.length > 1) {
        for (const [i, name] of rieng.entries()) await cli.lenh('layer.select', { name, mode: i ? 'add' : 'replace' });
        await cli.lenh('layer.mergeLayers', {});
      }
      return rieng[0]; // gộp xong lớp mang tên lớp trên cùng
    };
    let soLop = 0;
    for (const g of cay) {
      const lop = NHOM.find(([, r]) => r.test(g.name))?.[0];
      if (!lop || !g.children || !g.visible) {
        if (!lop && g.visible && !/^Hướng dẫn/.test(g.name)) console.warn(`${ma}: "${g.name}" nằm ngoài các nhóm quy định nên không xuất`);
        if (g.visible) await cli.lenh('layer.setProps', { layer: g.id, visible: false });
        continue;
      }
      for (const l of g.children) {
        if (!l.visible) continue;
        const so = ++soMon;
        const con = (l.children ?? []).filter((c) => c.visible);
        const phan = tachMon(l.name, con.map((c) => c.name));
        if (!phan) { mon.push({ so, ten: l.name, lop, hieu: await gopLop([l]) }); continue; }
        for (const { vai, i, n, chi } of phan) mon.push({ so, ten: l.name, lop: vai === 'bong' ? 'san' : lop, vai, i, n, hieu: await gopLop(chi.map((k) => con[k])) });
      }
    }
    // Tìm lại theo mã đã đặt, vì gộp xong thì lớp đổi số.
    const khungTheoMa = new Map();
    const duyet = (ds) => { for (const l of ds) { khungTheoMa.set(l.name, l.bounds); duyet(l.children ?? []); } };
    duyet(await xem());
    for (const o of mon) o.khung = khungTheoMa.get(o.hieu);
    const { files } = await cli.goi('doc.exportLayers', { dir: 'ra', format: 'webp', trim: true });

    const goc = hinhGoc().images;
    const khungCu = existsSync(join(GOC, `${ma}.json`)) ? JSON.parse(readFileSync(join(GOC, `${ma}.json`), 'utf8')) : {};
    const thu = join(ra, ma);
    mkdirSync(thu, { recursive: true });
    const kho = s < 1 ? monCua(ra) : null;
    const images = {};
    const ds = [];
    const dung = new Set();
    const nen = [];
    const nhomDen = new Map(); // món -> các khung hình chờ thu nhỏ
    for (const o of mon) {
      const f = files.find((t) => t.includes(o.hieu));
      if (!f || !o.khung?.[2]) { console.warn(`${ma}: món "${o.ten}" trống, bỏ qua`); continue; }
      const [x, y, w, h] = o.khung;
      const goc108 = kho && await kho(o.ten);
      const b = goc108 ? null : readFileSync(join(tam, f));
      if (s < 1 && !goc108) console.warn(`${ma}: chưa có canh/mon/ cho "${o.ten}", tạm dùng hình thu nhỏ`);
      // Ngoài trời: hình chạm mép khổ giấy thì tan dần, không để lại vết cắt thẳng.
      const cat = !goc108 && o.lop !== 'L1' && khoaDung(ma) === 'canh:wake' ? canhCat(o.khung, width, height) : [];
      const dong = o.vai === 'khung' || dongTuTen(o.ten, 0, 1).chop;
      const sang = !dong && (o.lop === 'san' || o.lop === 'L1') ? NGOAI[ma]?.sang ?? 1 : 1;
      const sua = cat.some(Boolean) || sang !== 1 ? { cat, tan: Math.round(TAN * pxu), sang } : null;
      const quay = 'quay' in dongTuTen(o.ten, 0, 1);
      const laDen = denNua && o.lop === 'sang' && !goc108 && !quay; // món quay thì quay quanh tâm hình, cắt mép là lệch
      const o_ = goc108 || quay || laDen ? null : chiaO(w, h, o.lop);
      const mep = catMep && !quay && ['san', 'L1', 'ngoai'].includes(o.lop);
      const ten = goc108?.file ?? `${createHash('sha256').update(b).update(sua ? JSON.stringify(sua) : '').update(mep ? 'mep' : '').digest('hex').slice(0, 12)}.webp`; // hai món cùng hình thì chung một file
      if (!goc108 && !o_ && !laDen) {
        if (!dung.has(ten) && (mep || !existsSync(join(thu, ten)))) nen.push([join(tam, f), join(thu, ten), sua, null, null, mep]); // cắt mép thì luôn làm lại, để biết đã cắt bao nhiêu
        dung.add(ten);
      }
      const e = { type: 'room', file: `canh/${ma}/${ten}`, pxPerU: pxu, at: [0, 0], anchor: [tron(mx - x), tron(my - y)], room: ma, lop: o.lop };
      if (goc108) {
        // Đặt hình gốc đúng tâm và đúng bề ngang của hình thu nhỏ, nên phóng to thu nhỏ trong file vùng vẫn ăn.
        const phong = w / (goc108.w * s);
        if (Math.abs((h / w) / (goc108.h / goc108.w) - 1) > 0.1) console.warn(`${ma}: "${o.ten}" bị xoay hoặc bóp méo, game vẽ thẳng như hình gốc`);
        Object.assign(e, { file: `canh/mon/${ten}`, pxPerU: tron(PX_PER_U / phong), anchor: [tron(goc108.w / 2 + (mx - x - w / 2) / (s * phong)), tron(goc108.h / 2 + (my - y - h / 2) / (s * phong))] });
      }
      if (/^L[0234]$/.test(o.lop)) e.tam = tam0;
      if (o.vai !== 'bong') Object.assign(e, dongTuTen(o.ten, o.i, o.n));
      if (o.vai === 'than') delete e.chop; // phần đứng yên của món có khung chạy
      e.mon = o.so;
      const tenCu = /PH-\w+?_[\w-]+/.exec(o.ten)?.[0];
      const cu = goc[tenCu];
      const khung = khungMon(mon.filter((v) => v.so === o.so && v.vai !== 'bong' && v.khung?.[2])).map((v, i) => (v - [mx, my, 0, 0][i]) / s); // mọi khung hình của một món chung một chân
      if (o.lop === 'L1') {
        if (cu?.foot && khungCu[tenCu]) {
          // Vách và cửa chung hai phòng đứng yên cùng khung va chạm, vẽ thêm gờ hay mảnh vỡ cũng không dời chân.
          Object.assign(e, cu.shared || cu.door ? { foot: cu.foot, h: cu.h } : chanDaDoi(cu, khungCu[tenCu], khung));
          for (const k of ['show', 'shared', 'door']) if (cu[k]) e[k] = cu[k];
        } else { const cheo = chanCheo(ma, o.ten); Object.assign(e, chanTuKhung(o.ten, khung), cheo && { foot: cheo }); }
      }
      const dat = (e2) => { const khoa = `${ma}|${o.lop}|${String(ds.length).padStart(3, '0')}|${o.ten}`; images[khoa] = e2; ds.push(khoa); return khoa; };
      if (laDen) {
        const khoa = dat(e);
        const duong = join(tam, `den-${ds.length}.png`);
        nen.push([join(tam, f), duong, sua, null, null, false]);
        nhomDen.set(o.so, [...(nhomDen.get(o.so) ?? []), { khoa, duong, neo: e.anchor }]);
        continue;
      }
      if (!o_) { dat(e); continue; }
      for (const manh of o_) {
        const t2 = `${createHash('sha256').update(ten).update(JSON.stringify(manh)).digest('hex').slice(0, 12)}.webp`;
        const khoa = dat({ ...e, file: `canh/${ma}/${t2}`, anchor: [tron(e.anchor[0] - manh[0]), tron(e.anchor[1] - manh[1])] });
        dung.add(t2);
        if (mep || !existsSync(join(thu, t2))) nen.push([join(tam, f), join(thu, t2), sua, manh, khoa, mep]);
      }
    }
    // exportLayers chỉ ra bản không mất nét, bộ nén của PhotoCraft lại nặng gấp 20 lần Pillow. Chỉ nén hình mới đổi.
    if (nen.length) {
      const py = spawnSync(PY, ['-X', 'utf8', '-c', "import json, sys\nfrom PIL import Image\nfrom PIL import ImageChops, ImageEnhance\ncu = None\nfor a, b, s, o, k, mep in json.load(sys.stdin):\n  if cu and cu[0] == a:\n    i = cu[1]\n  else:\n   i = Image.open(a).convert('RGBA')\n   if s:\n    al = i.getchannel('A')\n    for n, cat in enumerate(s['cat']):\n      if cat:\n        d = max(1, min(s['tan'], (i.width if n % 2 == 0 else i.height)))\n        m = Image.linear_gradient('L')\n        m = m.rotate([90, 0, 270, 180][n], expand=True).resize((d, i.height) if n % 2 == 0 else (i.width, d))\n        t = Image.new('L', i.size, 255)\n        t.paste(m, [(0, 0), (0, 0), (i.width - d, 0), (0, i.height - d)][n])\n        al = ImageChops.multiply(al, t)\n    i = ImageEnhance.Brightness(i.convert('RGB')).enhance(s['sang']).convert('RGBA')\n    i.putalpha(al)\n   cu = (a, i)\n  if o:\n    i = i.crop((o[0], o[1], o[0] + o[2], o[1] + o[3]))\n    if not i.getchannel('A').getbbox():\n      print(k)\n      continue\n  if mep:\n    q = i.getchannel('A').point(lambda v: 255 if v > 2 else 0).getbbox()\n    if not q and o:\n      print(k)\n      continue\n    if q and q != (0, 0, *i.size):\n      i = i.crop(q)\n      print(b, q[0], q[1], sep='\\t')\n  i.save(b, compress_level=1) if b.endswith('.png') else i.save(b, 'WEBP', quality=82, method=4)"], { input: JSON.stringify(nen), encoding: 'utf8', timeout: 180000 });
      if (py.status) throw new Error(`${ma}: nén hình hỏng: ${py.stderr || py.error}`);
      const ra1 = py.stdout.split(/\r?\n/).filter(Boolean);
      for (const khoa of ra1.filter((v) => !v.includes('\t'))) { delete images[khoa]; ds.splice(ds.indexOf(khoa), 1); } // ô không có gì
      const daCat = new Map(ra1.filter((v) => v.includes('\t')).map((v) => v.split('\t')).map(([f, x, y]) => [`canh/${ma}/${basename(f)}`, [Number(x), Number(y)]]));
      for (const e of Object.values(images)) { const c = daCat.get(e.file); if (c) e.anchor = e.anchor.map((v, i) => tron(v - c[i])); } // mọi chỗ khai chung một file
    }
    if (nhomDen.size) {
      const py = spawnSync(PY, ['-X', 'utf8', '-B', fileURLToPath(new URL('thu_den.py', import.meta.url)), 'viec'], { input: JSON.stringify({ ra: thu, px: pxu, nhom: [...nhomDen.values()] }), encoding: 'utf8', timeout: 120000 });
      if (py.status) throw new Error(`${ma}: thu hình đèn hỏng: ${py.stderr || py.error}`);
      for (const [khoa, { px, manh }] of Object.entries(JSON.parse(py.stdout))) {
        const goc1 = images[khoa];
        const [c, l, stt, ten] = khoa.split('|');
        delete images[khoa];
        const moi = manh.map((v, i) => { const k = [c, l, i ? `${stt}.${i}` : stt, ten].join('|'); images[k] = { ...goc1, file: `canh/${ma}/${v.file}`, pxPerU: px, anchor: v.anchor }; dung.add(v.file); return k; });
        ds.splice(ds.indexOf(khoa), 1, ...moi);
      }
    }
    if (!ds.length) { // chưa có món nào: không để lại bảng rỗng
      rmSync(join(ra, `${ma}.json`), { force: true });
      rmSync(thu, { recursive: true, force: true });
      return { mon: 0, file: 0 };
    }
    if (NGOAI[ma]?.thay) images[ds[0]].thay = NGOAI[ma].thay;
    ds.reverse(); // trong file trên cùng là món che, game vẽ từ dưới lên
    writeFileSync(join(ra, `${ma}.json`), `${JSON.stringify({ images, use: khoaDung(ma, ds.length) ? { [khoaDung(ma, ds.length)]: ds } : {} }, null, 1)}\n`);
    for (const t of readdirSync(thu)) if (/^[0-9a-f]{12}\.webp$/.test(t) && !dung.has(t)) rmSync(join(thu, t));
    return { mon: new Set(Object.values(images).map((e) => e.mon)).size, file: dung.size };
  } finally {
    await cli.dong(); // còn chạy thì Windows chưa cho xóa thư mục tạm
    rmSync(tam, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

if (process.argv[1] && realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url))) {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { 'den-nua-co': { type: 'boolean' }, 'cat-mep': { type: 'boolean' }, ra: { type: 'string' } } });
  const chon = { denNua: values['den-nua-co'], catMep: values['cat-mep'], ...(values.ra && { ra: resolve(values.ra) }) };
  const ma = positionals.length ? positionals : readdirSync(CANH).filter((t) => t.endsWith('.pcraft')).map((t) => t.slice(0, -7));
  for (const t of ma) { const luc = Date.now(); const r = await xuat(t, chon); console.log(`${t}: ${r.mon} món, ${r.file} file, ${((Date.now() - luc) / 1000).toFixed(1)} giây`); }
  if (values.ra) process.exit(0); // bản thử: không gộp vào bảng hình của game
  const gop = spawnSync(process.execPath, ['tools/gop-anh.mjs'], { cwd: GAME, encoding: 'utf8' });
  console.log(gop.stdout.trim().split('\n').slice(-3).join('\n'));
  process.exit(gop.status ?? 1);
}
