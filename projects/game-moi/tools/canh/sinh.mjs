// Sinh file cảnh .pcraft khởi đầu từ map và hình đang có (GD-113). Có file rồi thì dừng, không đè lên bản sửa tay.
//   cd projects/game-moi && node tools/canh/sinh.mjs C1 C2 HUB-hong KH05-da-sua
//   node tools/canh/sinh.mjs BEN-EMBER=<ảnh chụp game 1920x1080, camera đứng ở (0; 36), cỡ khung 10>
// Mã: C1 đến C7 là phòng Cinder. KHxx-hong, KHxx-da-sua, HUB-hong, HUB-da-sua là phòng Ember theo tranh trạm. Còn lại là chỗ ngoài không gian.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorld } from '../../greybox-web/src/core/world.mjs';
import { buildCinder } from '../../greybox-web/src/map/build.mjs';
import { loadMapData } from '../../greybox-web/src/map/load.mjs';
import { BASE_SIZE, SCREEN_H, SCREEN_W } from '../../greybox-web/src/core/camera.mjs';
import { basePoint, PX_PER_U } from '../../greybox-web/src/render/anh.mjs';
import { footprint } from '../../greybox-web/src/render/hinh.mjs';

const GAME = realpathSync.native(resolve(fileURLToPath(new URL('../../', import.meta.url))));
export const CANH = join(GAME, '../../file-craft/PhotoCraft/canh');
export const GOC = join(GAME, 'tools/canh/goc'); // khung lúc mới sinh của từng món, để biết món đã bị kéo đi bao xa
export const PY = process.env.PYTHON ?? 'python';
const LE = 1.5 * PX_PER_U; // khoảng trống quanh cảnh để dựng thêm
const doc = (p) => JSON.parse(readFileSync(join(GAME, p), 'utf8').replace(/^\uFEFF/, ''));

/** Hình khai kiểu room của một phòng, theo khai báo gốc của Art chứ không theo bản đã xuất từ file cảnh. */
export const hinhGoc = () => doc('greybox-web/anh/tam-concept/D/khai-bao-D.json');

/** Điểm trên màn cơ sở về mặt sàn h = 0. */
export const veSan = (px, py) => { const [a, b] = basePoint(1, 0); return [(py / b + px / a) / 2, (py / b - px / a) / 2]; };
// Ranh Trung tâm trên tranh trạm 1920 x 1080, đo từ tranh: khoang.json không có dòng cho Trung tâm.
const VONG_HUB = [[448, 480], [690, 315], [845, 315], [1055, 450], [1055, 600], [1000, 640], [800, 765], [640, 765], [448, 640]];

const vuong = (o) => [[o.minX, o.minZ], [o.maxX, o.minZ], [o.maxX, o.maxZ], [o.minX, o.maxZ]];

function phongCinder(ma, map) {
  const v = map.zones.find((z) => z.id === ma);
  if (!v) throw new Error(`Không có phòng ${ma} trong Station Cinder`);
  const trong = (x, z) => x > v.minX - 4.5 && x < v.maxX + 1 && z > v.minZ - 1 && z < v.maxZ + 1;
  const { images, use } = hinhGoc();
  const xa = (t) => images[t].at[0] + images[t].at[1];
  const ds = use[`room:${ma}`];
  const nen = ds.filter((t) => !images[t].foot).sort((a, b) => xa(a) - xa(b)); // trên xuống: gần camera trước
  const che = ds.filter((t) => images[t].foot).sort((a, b) => xa(a) - xa(b));
  const lop = (t) => {
    const e = images[t];
    const k = PX_PER_U / e.pxPerU;
    const [x, y] = basePoint(...e.at);
    return { ten: t, file: join(GAME, 'greybox-web/anh', e.file), k, x: x - e.anchor[0] * k, y: y - e.anchor[1] * k };
  };
  const diem = (ten, x, z) => ({ ten, p: basePoint(x, z) });
  return {
    khung: vuong(v).map((p) => basePoint(...p)),
    nhom: { 'L1 Đồ': che.map(lop), 'Sàn': nen.map(lop) },
    huong: [
      { ten: 'Điểm đặt', mau: '#7CF5C8', diem: [...map.beacons, ...map.props].filter((p) => trong(p.x, p.z)).map((p) => diem(p.id, p.x, p.z)) },
      { ten: 'Cửa và lối ra', mau: '#C08CFF', hinh: [...map.portals.map(vuong), ...map.doors.map((d) => footprint(d))].filter((h) => h.some((p) => trong(...p))).map((h) => h.map((p) => basePoint(...p))) },
      { ten: 'Va chạm', mau: '#FF4060', hinh: map.solids.filter((s) => s.kind !== 'Invisible').map((s) => footprint(s)).filter((h) => h.some((p) => trong(...p))).map((h) => h.map((p) => basePoint(...p))) },
    ],
    moc: [(v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2], // phải nằm trong khổ giấy
    nguoi: basePoint((v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2),
  };
}

// Phòng Ember cắt từ tranh trạm. Tâm tranh là (0; 0), tranh vẽ ở cỡ khung 6,5.
function phongEmber(ma) {
  const [, kh, ban] = /^(HUB|KH\d\d)-(hong|da-sua)$/.exec(ma);
  const k = 6.5 / BASE_SIZE;
  const { khoang } = doc('greybox-web/anh/ui/tranh/khoang.json');
  const vong = kh === 'HUB' ? VONG_HUB : khoang[kh]?.vong;
  if (!vong) throw new Error(`Không có phòng ${kh} trong tranh trạm`);
  const veGoc = ([x, y]) => [(x - SCREEN_W / 2) * k, (y - SCREEN_H / 2) * k];
  const p = vong.map(veGoc);
  const [x0, x1] = [Math.min(...p.map((q) => q[0])) - LE / 2, Math.max(...p.map((q) => q[0])) + LE / 2];
  const [y0, y1] = [Math.min(...p.map((q) => q[1])) - LE / 2, Math.max(...p.map((q) => q[1])) + LE / 2];
  const nua = [(x0 + x1) / 2, (y0 + y1) / 2];
  return {
    khung: p, moc: veSan(...nua).map(Math.round), nguoi: nua, huong: [{ ten: 'Ranh phòng', mau: '#FF4060', vien: true, hinh: [p] }],
    nhom: { 'Sàn': [{ ten: `${kh} nền`, file: join(GAME, `greybox-web/anh/ui/tranh/tram-${ban}.webp`), k, x: (-SCREEN_W / 2) * k, y: (-SCREEN_H / 2) * k, cat: [x0, y0, x1, y1] }] },
  };
}

// Chỗ ngoài không gian: ảnh chụp game làm nền so vị trí, vật cản và điểm khai thác nằm trong nhóm Hướng dẫn.
const NGOAI = { 'BEN-EMBER': { tam: [0, 36], co: 10 } };
function noiNgoai(ma, map, chup) {
  const { tam, co } = NGOAI[ma] ?? {};
  if (!tam || !chup) throw new Error(`${ma}: chưa có trong bảng NGOAI hoặc thiếu ảnh chụp`);
  const k = co / BASE_SIZE;
  const [cx, cy] = basePoint(...tam);
  const [x0, y0] = [cx - (SCREEN_W / 2) * k, cy - (SCREEN_H / 2) * k];
  const trong = ([x, y]) => x > x0 && x < x0 + SCREEN_W * k && y > y0 && y < y0 + SCREEN_H * k;
  const hinh = (ds) => ds.map((h) => h.map((q) => basePoint(...q))).filter((h) => h.some(trong));
  return {
    khung: [[x0 + LE, y0 + LE], [x0 + SCREEN_W * k - LE, y0 + SCREEN_H * k - LE]], moc: tam, nguoi: [cx, cy], nhom: {},
    nen: { ten: 'Ảnh game lúc sinh file', file: resolve(chup), k, x: x0, y: y0 },
    huong: [
      { ten: 'Điểm khai thác và Beacon, chừa tròn 1,2 u', mau: '#7CF5C8', diem: [...map.nodes, ...map.beacons].map((n) => ({ ten: n.contentId ?? n.id, p: basePoint(n.x, n.z) })).filter((d) => trong(d.p)) },
      { ten: 'Recovery Corridor', mau: '#C08CFF', vien: true, hinh: hinh([vuong(map.corridor)]) },
      { ten: 'Va chạm', mau: '#FF4060', hinh: hinh(map.solids.filter((s) => s.kind !== 'Invisible').map((s) => footprint(s))) },
    ],
  };
}

async function sinh(doi) {
  const [ma, chup] = doi.split('=');
  const ra = join(CANH, `${ma}.pcraft`);
  if (existsSync(ra)) { console.log(`${ma}: đã có file cảnh, giữ nguyên. Muốn dựng lại thì đổi tên file đó trước.`); return; }
  const data = doc('ban-giao/greybox-web/greybox-map.json');
  let canh;
  if (/^(HUB|KH\d\d)-/.test(ma)) canh = phongEmber(ma);
  else {
    const cinder = /^C\d$/.test(ma);
    if (!cinder) data.MapShape = doc('ban-giao/greybox-web/map-dang-a.json');
    const { ctx } = await createWorld(data, { seed: 0 });
    canh = cinder ? phongCinder(ma, buildCinder(loadMapData(data), ctx.map)) : noiNgoai(ma, ctx.map, chup);
  }
  const py = spawnSync(PY, ['-B', '-X', 'utf8', join(GAME, 'tools/canh/ghi_canh.py'), '--xem'], { input: JSON.stringify({ ...canh, le: LE, ra, goc: join(GOC, `${ma}.json`) }), encoding: 'utf8', timeout: 120000 });
  if (py.status) throw new Error(`${ma}: ${py.stderr || py.error}`);
  console.log(py.stdout.trim());
}

if (process.argv[1] && realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url))) for (const ma of process.argv.slice(2)) await sinh(ma);
