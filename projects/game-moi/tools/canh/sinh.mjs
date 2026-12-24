// Sinh file cảnh .pcraft khởi đầu từ map và hình đang có (GD-113). Có file rồi thì dừng, không đè lên bản sửa tay.
//   cd projects/game-moi && node tools/canh/sinh.mjs C1 [C2 ...]
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorld } from '../../greybox-web/src/core/world.mjs';
import { buildCinder } from '../../greybox-web/src/map/build.mjs';
import { loadMapData } from '../../greybox-web/src/map/load.mjs';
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
    nguoi: basePoint((v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2),
  };
}

async function sinh(ma) {
  const ra = join(CANH, `${ma}.pcraft`);
  if (existsSync(ra)) { console.log(`${ma}: đã có file cảnh, giữ nguyên. Muốn dựng lại thì đổi tên file đó trước.`); return; }
  const data = doc('ban-giao/greybox-web/greybox-map.json');
  const { ctx } = await createWorld(data, { seed: 0 });
  const canh = phongCinder(ma, buildCinder(loadMapData(data), ctx.map));
  const py = spawnSync(PY, ['-B', '-X', 'utf8', join(GAME, 'tools/canh/ghi_canh.py')], { input: JSON.stringify({ ...canh, le: LE, ra, goc: join(GOC, `${ma}.json`) }), encoding: 'utf8', timeout: 120000 });
  if (py.status) throw new Error(`${ma}: ${py.stderr || py.error}`);
  console.log(py.stdout.trim());
}

if (process.argv[1] && realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url))) for (const ma of process.argv.slice(2)) await sinh(ma);
