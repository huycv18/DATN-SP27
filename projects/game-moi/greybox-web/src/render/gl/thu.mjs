// Trang thử GD-130: đo phần trộn đèn ở bến Ember, canvas 2D so với WebGL2, ở độ nét 1 và 0,5.
// Mở bằng Edge có --disable-gpu-vsync --disable-frame-rate-limit, không thì số ms bị khóa theo nhịp màn.
// Số cuối nằm ở window.ketQua.
import { createTron, soLech } from './tron.mjs';
import { chayTrinhChieu } from '../../trinh-chieu.mjs';
import { SCREEN_W, SCREEN_H } from '../../core/camera.mjs';

const BEN = [{ ten: 'Bến Ember', loai: 'ngoai', giay: 100, di: [[2, 37], [2.1, 37]], co: [5, 5] }];
const SO_KHUNG = 300;

const tao = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const chup = (src) => { const c = tao(src.width, src.height); c.getContext('2d').drawImage(src, 0, 0); return c; };
const khungKe = () => new Promise((r) => { requestAnimationFrame(r); });

/** ms mỗi khung: tong là cả CPU lẫn card (nhịp rAF thả tự do), cpu là riêng lúc gọi lệnh vẽ. */
async function doGio(ve) {
  for (let i = 0; i < 30; i++) { ve(); await khungKe(); }
  let cpu = 0;
  const dau = performance.now();
  for (let i = 0; i < SO_KHUNG; i++) {
    const t = performance.now();
    ve();
    cpu += performance.now() - t;
    await khungKe();
  }
  return { tong: (performance.now() - dau) / SO_KHUNG, cpu: cpu / SO_KHUNG };
}

async function chay() {
  while (!window.greybox?.doTocDo) await new Promise((r) => { setTimeout(r, 200); });
  await window.greybox.doTocDo; // nạp hết hình và chạy nháp
  const canvas = document.getElementById('man');
  const g = canvas.getContext('2d');
  const chieu = chayTrinhChieu({ ...window.greybox, canvas, makeCanvas: tao, ds: BEN, tu: false });
  const { ctx } = window.greybox;

  let che = 'day-du';
  let bat = null;
  const { drawImage, fillRect } = g;
  g.drawImage = (...a) => {
    const op = g.globalCompositeOperation;
    bat?.(op, a[0]);
    if (che === 'bo-ve' || (che === 'bo-tron' && op !== 'source-over')) return;
    drawImage.apply(g, a);
  };
  g.fillRect = (...a) => { if (che !== 'bo-tron' || g.globalCompositeOperation === 'source-over') fillRect.apply(g, a); };
  const khung = () => chieu.khung(5, 0);

  const ra = document.createElement('pre');
  ra.style.cssText = 'position:fixed;inset:0;margin:0;padding:12px;overflow:auto';
  const hien = (c) => { c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.append(c); return c; };
  const trong = await doGio(() => {});
  const ketQua = { trong, muc: [] };

  for (const net of [1, 0.5]) {
    canvas.width = SCREEN_W * net;
    canvas.height = SCREEN_H * net;
    for (let i = 0; i < 40; i++) { khung(); await khungKe(); }

    // Cảnh trước lớp đèn và hai bản đồ, lấy đúng từ một khung thật.
    let cho = null;
    let vao = null;
    bat = (op, anh) => {
      if (anh.width !== SCREEN_W / 4) return;
      if (op === 'multiply') cho = { canh: chup(canvas), nhan: chup(anh), muc: g.globalAlpha };
      else if (op === 'color-dodge' && cho) vao = { ...cho, loa: chup(anh) };
    };
    khung();
    bat = null;
    if (!vao) throw new Error('không bắt được lớp đèn ở bến Ember');

    const { width: w, height: h } = canvas;
    const hai = tao(w, h);
    const g2 = hai.getContext('2d');
    const ve2d = () => {
      g2.globalCompositeOperation = 'source-over';
      g2.globalAlpha = 1;
      g2.drawImage(vao.canh, 0, 0);
      g2.globalAlpha = vao.muc;
      g2.imageSmoothingQuality = 'high';
      g2.globalCompositeOperation = 'multiply';
      g2.drawImage(vao.nhan, 0, 0, w, h);
      g2.globalCompositeOperation = 'color-dodge';
      g2.drawImage(vao.loa, 0, 0, w, h);
    };
    const nen = tao(w, h);
    const tron = createTron(nen);
    if (!tron) throw new Error('máy không có WebGL2');
    const veGlSan = () => { tron.nap(1, vao.nhan); tron.nap(2, vao.loa); tron.ve(vao.muc); };
    const veGlChep = () => { tron.nap(0, vao.canh); veGlSan(); };

    ve2d();
    veGlChep();
    const doc = (c) => { const v = tao(w, h).getContext('2d', { willReadFrequently: true }); v.drawImage(c, 0, 0); return v.getImageData(0, 0, w, h).data; };
    const lech = soLech(doc(hai), doc(nen));
    const anhLech = tao(w, h);
    anhLech.getContext('2d').putImageData(new ImageData(lech.anh, w, h), 0, 0);

    const tronSo = {};
    for (const [ten, c, ve] of [['2d', hai, ve2d], ['gl-chep-canh', nen, veGlChep], ['gl-canh-san', nen, veGlSan]]) {
      hien(c);
      tronSo[ten] = await doGio(ve);
      c.remove();
    }
    // Cả khung: trần của việc đưa phần trộn, phần đèn, hay mọi hình lên shader.
    const ca = {};
    for (const ten of ['day-du', 'bo-tron', 'tat-den', 'bo-ve']) {
      che = ten;
      ctx.render.anhSang = ten !== 'tat-den';
      ca[ten] = await doGio(khung);
    }
    che = 'day-du';
    ctx.render.anhSang = true;
    ketQua.muc.push({ net, lech: { phan: lech.phan, toiDa: lech.toiDa }, tron: tronSo, caKhung: ca, anhLech: anhLech.toDataURL() });
  }

  const so = (v) => `${v.tong.toFixed(2)} (cpu ${v.cpu.toFixed(2)})`;
  const dong = [`Khung trống: ${so(trong)} ms. Gần 16,7 hay 6 ms nghĩa là còn khóa nhịp màn, số dưới vô nghĩa.`];
  for (const m of ketQua.muc) {
    dong.push('', `Độ nét ${m.net}: lệch không quá 3/255 ở ${m.lech.phan.toFixed(2)}% điểm ảnh, lệch nhất ${m.lech.toiDa}.`);
    for (const [ten, v] of Object.entries(m.tron)) dong.push(`  trộn ${ten.padEnd(14)} ${so(v)} ms`);
    for (const [ten, v] of Object.entries(m.caKhung)) dong.push(`  cả khung ${ten.padEnd(10)} ${so(v)} ms, nhanh gấp ${(m.caKhung['day-du'].tong / v.tong).toFixed(2)}`);
  }
  window.ketQua = ketQua;
  ra.textContent = dong.join('\n');
  document.body.replaceChildren(ra);
  for (const m of ketQua.muc) ra.append(Object.assign(new Image(), { src: m.anhLech, width: 960, alt: `Ảnh lệch ở độ nét ${m.net}` }));
}

if (!new URLSearchParams(location.search).has('do-toc-do')) location.search = '?do-toc-do=1';
else chay().catch((err) => { window.ketQua = { loi: err.message }; document.body.append(err.message); });
