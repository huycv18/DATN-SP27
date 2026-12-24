// Sinh file cảnh .pcraft khởi đầu từ map và hình đang có (GD-113). Có file rồi thì dừng, không đè lên bản sửa tay.
//   cd projects/game-moi && node tools/canh/sinh.mjs C1 C2 HUB-hong KH05-da-sua
//   node tools/canh/sinh.mjs BEN-EMBER=<ảnh chụp game 1920x1080 không HUD, tâm và cỡ khung như lệnh --cho-chup in ra>
//   node tools/canh/sinh.mjs --cho-chup      in tâm và cỡ khung cần chụp của mọi chỗ ngoài không gian, map seed 267
// Mã: C1 đến C7 là phòng Cinder. KHxx-hong, KHxx-da-sua, HUB-hong, HUB-da-sua là phòng Ember theo tranh trạm. VG1 đến VG8 là vùng, file thu nhỏ chỉ để đặt vị trí. Còn lại là chỗ ngoài không gian.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorld } from '../../greybox-web/src/core/world.mjs';
import { buildCinder } from '../../greybox-web/src/map/build.mjs';
import { loadMapData } from '../../greybox-web/src/map/load.mjs';
import { BASE_SIZE, bienCamera, SCREEN_H, SCREEN_W } from '../../greybox-web/src/core/camera.mjs';
import { basePoint, PX_PER_U } from '../../greybox-web/src/render/anh.mjs';
import { footprint, hull } from '../../greybox-web/src/render/hinh.mjs';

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

// Màn hình nhìn tới đâu khi người đi khắp vùng v, camera dừng ở biên. Ngoài đường này thì không ai thấy.
const CO_CAMERA = 5.7;
function tamNhin(v, bien) {
  const kep = (a, lo = -Infinity, hi = Infinity) => Math.max(lo, Math.min(hi, a));
  const tam = vuong({ minX: kep(v.minX, bien?.minX, bien?.maxX), maxX: kep(v.maxX, bien?.minX, bien?.maxX), minZ: kep(v.minZ, bien?.minZ, bien?.maxZ), maxZ: kep(v.maxZ, bien?.minZ, bien?.maxZ) }).map((p) => basePoint(...p));
  const [rx, ry] = [SCREEN_W, SCREEN_H].map((d) => (d / 2) * (CO_CAMERA / BASE_SIZE));
  return { tam, kin: hull(tam.flatMap(([x, y]) => [[x - rx, y - ry], [x + rx, y - ry], [x + rx, y + ry], [x - rx, y + ry]])) };
}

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
  const nhin = tamNhin(v, bienCamera(map));
  return {
    khung: nhin.kin, khit: true,
    nhom: { 'L1 Đồ': che.map(lop), 'Sàn': nen.map(lop) },
    huong: [
      { ten: 'Phải vẽ kín tới đây', mau: '#FFFFFF', vien: true, hinh: [nhin.kin] },
      { ten: 'Biên camera', mau: '#FFD27F', vien: true, hinh: [nhin.tam] },
      { ten: 'Điểm đặt', mau: '#7CF5C8', diem: [...map.beacons, ...map.props].filter((p) => trong(p.x, p.z)).map((p) => diem(p.id, p.x, p.z)) },
      { ten: 'Cửa và lối ra', mau: '#C08CFF', hinh: [...map.portals.map(vuong), ...map.doors.map((d) => footprint(d))].filter((h) => h.some((p) => trong(...p))).map((h) => h.map((p) => basePoint(...p))) },
      { ten: 'Va chạm', mau: '#FF4060', hinh: map.solids.filter((s) => s.kind !== 'Invisible').map((s) => footprint(s)).filter((h) => h.some((p) => trong(...p))).map((h) => h.map((p) => basePoint(...p))) },
    ],
    moc: [(v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2], // phải nằm trong khổ giấy
    nguoi: basePoint((v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2),
  };
}

// Phòng Ember cắt từ tranh trạm. Tâm tranh là (0; 0). 1 u bằng 55 px trên tranh (GDM 2026-12-25, DECISIONS "Trạm Ember to gấp 1,5 lần so với người"),
// src/tram còn dùng 83 px, đổi khi nhập phần đi bộ.
const PX_U_TRANH = 55;
function phongEmber(ma) {
  const [, kh, ban] = /^(HUB|KH\d\d)-(hong|da-sua)$/.exec(ma);
  const k = PX_PER_U / PX_U_TRANH;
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
// co: cỡ khung camera của ảnh chụp. pxu: px mỗi u trong file, vùng rộng nên thu còn một phần sáu.
const SEED = 267;
const VUNG = doc('greybox-web/anh/ui/tranh/map-vung.json').vung;
const PXU_VUNG = PX_PER_U / 6;
export const NGOAI = {
  // thay: vật của map mà cảnh đã vẽ sẵn, game không vẽ nữa, va chạm vẫn còn.
  // sang: nhân độ sáng sàn và máy lúc xuất, trừ món động và nhóm Ánh sáng, cho người chơi nổi hơn nền (GDM 2026-12-25).
  'BEN-EMBER': { tam: [0, 36], co: 10, pxu: PX_PER_U, sang: 0.9, thay: ['LM-AIRLOCK', 'station-hull', 'EMBER-001', 'EMBER-002', 'EMBER-005', 'EMBER-006', 'EMBER-007', 'EMBER-008'] },
  ...Object.fromEntries(VUNG.map((v, i) => {
    const p = v.vong_u.flat().map((q) => basePoint(...q));
    const [x0, x1, y0, y1] = [0, 1].flatMap((j) => [Math.min(...p.map((q) => q[j])), Math.max(...p.map((q) => q[j]))]);
    const rong = Math.max(x1 - x0, ((y1 - y0) * SCREEN_W) / SCREEN_H) + 4 * PX_PER_U;
    return [`VG${i + 1}`, { tam: veSan((x0 + x1) / 2, (y0 + y1) / 2).map(Math.round), co: Math.ceil((rong / SCREEN_W) * BASE_SIZE), pxu: PXU_VUNG, vong: v.vong_u }];
  })),
};
// Bốn hẻm, cụm mốc và The Keel lấy chỗ từ map, vẽ thu nhỏ vừa đủ. Chỗ của chúng cố định ở mọi seed.
export const HEM = { 'PS-KEELPASS': 'HM1', 'PS-BROKENNECK': 'HM2', 'PS-STERNGAP': 'HM3', 'PS-TWINHULL': 'HM4' };
function themCho(map) {
  for (const { id, path, r } of map.places) {
    const p = path.flatMap(([x, z]) => vuong({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r })).map((q) => basePoint(...q));
    const [x0, x1, y0, y1] = [0, 1].flatMap((j) => [Math.min(...p.map((q) => q[j])), Math.max(...p.map((q) => q[j]))]);
    const rong = Math.max(x1 - x0, ((y1 - y0) * SCREEN_W) / SCREEN_H) + 6 * PX_PER_U;
    NGOAI[HEM[id] ?? id] = { tam: veSan((x0 + x1) / 2, (y0 + y1) / 2).map(Math.round), co: Math.ceil((rong / SCREEN_W) * BASE_SIZE), pxu: PX_PER_U / ([2, 4, 6].find((n) => rong / n < 4300) ?? 9) }; // PhotoCraft mở nhẹ khi khổ dưới 4300 px
  }
}
async function mapNgoai(data) {
  data.MapShape = doc('ban-giao/greybox-web/map-dang-a.json');
  const { ctx } = await createWorld(data, { seed: 0 });
  themCho(ctx.map);
  return ctx;
}
// Lớp sâu trôi chậm hơn mặt chơi, nên một món ở lớp có parallax f nằm dưới người chơi khi người đi xa tâm gấp 1/f lần. Ranh vùng của từng lớp vẽ co lại theo f.
const PARALLAX = [['L2 Gần', 0.85, '#FFD27F'], ['L3 Giữa', 0.65, '#FF9F6B'], ['L4 Xa', 0.4, '#FF6B9F']];
function noiNgoai(ma, map, chup) {
  const { tam, co, pxu, vong } = NGOAI[ma] ?? {};
  if (!tam || !chup) throw new Error(`${ma}: chưa có trong bảng NGOAI hoặc thiếu ảnh chụp`);
  const k = co / BASE_SIZE;
  const [cx, cy] = basePoint(...tam);
  const [x0, y0] = [cx - (SCREEN_W / 2) * k, cy - (SCREEN_H / 2) * k];
  const trong = ([x, y]) => x > x0 && x < x0 + SCREEN_W * k && y > y0 && y < y0 + SCREEN_H * k;
  const hinh = (ds) => ds.map((h) => h.map((q) => basePoint(...q))).filter((h) => h.some(trong));
  const quanh = (f) => vong.map((w) => w.map(([x, z]) => basePoint(tam[0] + (x - tam[0]) * f, tam[1] + (z - tam[1]) * f)));
  return {
    khung: [[x0 + LE, y0 + LE], [x0 + SCREEN_W * k - LE, y0 + SCREEN_H * k - LE]], moc: tam, pxu, nguoi: [cx, cy], nhom: {},
    nen: { ten: 'Ảnh game lúc sinh file', file: resolve(chup), k, x: x0, y: y0 },
    huong: [
      ...(vong ? [{ ten: 'Ranh vùng ở mặt chơi', mau: '#FFFFFF', vien: true, hinh: quanh(1) }, ...PARALLAX.map(([ten, f, mau]) => ({ ten: `Ranh vùng cho nhóm ${ten}`, mau, vien: true, hinh: quanh(f) }))] : []),
      { ten: 'Điểm khai thác và Beacon, chừa tròn 1,2 u', mau: '#7CF5C8', diem: [...map.nodes, ...map.beacons].map((n) => ({ ten: n.contentId ?? n.id, p: basePoint(n.x, n.z) })).filter((d) => trong(d.p)) },
      { ten: 'Recovery Corridor', mau: '#C08CFF', vien: true, hinh: hinh([vuong(map.corridor)]) },
      { ten: ma === 'BEN-EMBER' ? 'Va chạm' : `Va chạm của map seed ${SEED}, ngoài cụm mốc thì đổi theo seed`, mau: '#FF4060', hinh: hinh(map.solids.filter((s) => s.kind !== 'Invisible').map((s) => footprint(s))) },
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
    const ctx = cinder ? (await createWorld(data, { seed: 0 })).ctx : await mapNgoai(data);
    if (!cinder && ma !== 'BEN-EMBER') ctx.events.emit('map:request', { layout: 'seed', seed: SEED });
    canh = cinder ? phongCinder(ma, buildCinder(loadMapData(data), ctx.map)) : noiNgoai(ma, ctx.map, chup);
  }
  const py = spawnSync(PY, ['-B', '-X', 'utf8', join(GAME, 'tools/canh/ghi_canh.py'), '--xem'], { input: JSON.stringify({ ...canh, le: LE, ra, goc: join(GOC, `${ma}.json`) }), encoding: 'utf8', timeout: 120000 });
  if (py.status) throw new Error(`${ma}: ${py.stderr || py.error}`);
  console.log(py.stdout.trim());
}

if (process.argv[1] && realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url))) {
  if (process.argv[2] === '--cho-chup') await mapNgoai(doc('ban-giao/greybox-web/greybox-map.json'));
  if (process.argv[2] === '--cho-chup') console.log(JSON.stringify(Object.fromEntries(Object.entries(NGOAI).map(([k, { tam, co }]) => [k, [...tam, co]]))));
  else for (const ma of process.argv.slice(2)) await sinh(ma);
}
