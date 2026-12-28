// Chụp hình 2D dự phòng, mỗi người hai tấm, từ model 3D (greybox-web/src/nhan-vat/hinh-2d.mjs). Chạy lại khi đổi model hay dáng đi:
// node tools/nhan-vat-3d/chup-2d.mjs [viet niamh jonas mei]     không ghi ai thì chụp cả bốn
import { createServer } from 'node:http';
import { writeFileSync } from 'node:fs';
import { moEdge } from '../am-thanh/edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const may = createServer((q, s) => handle(q, s));
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const e = await moEdge(800, 600);
const hetGio = setTimeout(async () => { console.error('quá 88 giây, tắt Edge'); await e.dong(); process.exit(1); }, 88000);
// Chạy trong trang: đi thật từng khung 1/60 giây cho dáng vào nếp rồi mới chụp.
async function chup(chon) {
  document.body.textContent = '';
  const [{ taoNhanVat, NGUOI }, H, { createCamera }, { saiXuong }] = await Promise.all(['nhan-vat/index', 'nhan-vat/hinh-2d', 'core/camera', 'nhan-vat/dong-tac'].map((f) => import(`/greybox-web/src/${f}.mjs`)));
  const makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const nv = await taoNhanVat({ makeCanvas });
  if (!nv) throw new Error('máy chụp phải có WebGL');
  const cam = createCamera();
  const bo = makeCanvas(10, 10).getContext('2d');
  const map = await (await fetch('/config/chuong-1/ThamSoDon.csv')).text();
  const s = (ten) => Number(map.split('\n').find((d) => d.startsWith(`StationMovement,c1,${ten},`)).split(',')[3]);
  const so = { nhipDi: s('WalkCadence'), nhip: s('StrideCadence'), cham: s('FootContactLength'), di: s('WalkSpeed'), toc: s('MoveSpeed') };
  const ra = {};
  for (const id of chon.length ? chon : Object.keys(NGUOI)) for (const bd of ['ngoai', 'tram']) {
    const to = makeCanvas(H.O * H.HUONG, H.O * H.HANG[bd].so);
    const g = to.getContext('2d');
    g.imageSmoothingQuality = 'high';
    for (let k = 0; k < H.HUONG; k++) {
      const a = (k * 2 * Math.PI) / H.HUONG;
      const [fx, fz] = [Math.sin(a), -Math.cos(a)];
      let t = 0;
      const chay = (v, giay, them = {}) => { // thêm: tay, dashing. Trả hàm chụp ô
        const pl = { x: 0, z: 0, faceX: fx, faceZ: fz, vx: fx * v, vz: fz * v, dashing: them.dashing };
        const buoc = (dt) => { t += dt; pl.x += pl.vx * dt; pl.z += pl.vz * dt; Object.assign(cam, { x: pl.x, z: pl.z }); nv.ve(bo, cam, pl, t, { id, bo: bd, dung: bd === 'tram', yen: false, tay: them.tay ?? 0, haiTay: false, so: bd === 'tram' ? so : null }); };
        for (let i = 0; i < giay * 60; i++) buoc(1 / 60);
        return { buoc, vao: (hang) => g.drawImage(nv.hinh.anh, k * H.O, hang * H.O, H.O, H.O) };
      };
      const h = H.HANG[bd];
      if (bd === 'ngoai') {
        for (const [ten, v, them] of [['tha', 0, {}], ['bay', 4.8, {}], ['lao', 9, { dashing: true }], ['thaCam', 0, { tay: 1 }], ['bayCam', 4.8, { tay: 1 }]]) { t = 0; chay(v, 3, them).vao(h[ten]); }
      } else {
        chay(0, 1).vao(h.dung);
        for (const [ten, v] of [['di', so.di], ['chay', so.toc]]) {
          const c = chay(v, 2);
          const giay = saiXuong(id, v, so) / v;
          for (let i = 0; i < H.PHA; i++) { c.vao(h[ten] + i); for (let j = 0; j < 8; j++) c.buoc(giay / H.PHA / 8); }
        }
      }
    }
    ra[H.TEN_2D(id, bd)] = to.toDataURL('image/webp', 0.9).split(',')[1];
  }
  return ra;
}
try {
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/phuc-vu-trong`); // trang trống cùng gốc
  const ra = await e.chay(`(${chup})(${JSON.stringify(process.argv.slice(2))})`);
  for (const [ten, b64] of Object.entries(ra)) { const b = Buffer.from(b64, 'base64'); writeFileSync(new URL(`../../greybox-web/anh/nhan-vat/${ten}.webp`, import.meta.url), b); console.log(ten, `${Math.round(b.length / 1024)} KB`); }
} finally { clearTimeout(hetGio); await e.dong(); may.closeAllConnections(); may.close(); }
