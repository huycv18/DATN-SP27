// Màn trình chiếu đồ án (GD-117, briefs/dot33-trinh-chieu.md). Mở Demo với ?trinh-chieu=1 thì chạy lặp các cảnh,
// dùng thẳng phần vẽ và hình của game. Không nạp src/tools nên không có HUD, menu hay bản lưu nào bị ghi.
// Bấm phím hay chuột: nạp lại trang vào Home để chơi. Bỏ không 60 giây: nạp lại trang về đây.
import { createCamera, SCREEN_W, SCREEN_H, RONG_CHUAN, le } from './core/camera.mjs';
import { DT } from './core/loop.mjs';
import { trangThaiMoi } from './game/index.mjs';
import { step as sinhVat } from './creature/index.mjs';
import { PHONG, tuTranh } from './tram/index.mjs';
import { anhMan } from './ui/hinh-vat.mjs';
import { datKieu } from './ui/lop.mjs';
import { MAU_HUD, phongCanvas } from './ui/mau.mjs';
import { MAU, rgbToHex } from './render/mau.mjs';

export const MO_DAN = 0.8; // giây, mọi chỗ nối cảnh
export const NGHI = 60; // giây không ai đụng vào thì quay về trình chiếu
const SEED = 267;
// Sương, bụi và độ tối của vùng xa nhẹ hơn trong game, để cảnh 4 cùng tông với các cảnh khác. Chỉ đổi trong bộ nhớ của trang này.
const NHE = { SceneryDarkPercent: 0.35, DepthDarkPercent: 0.35, FogL2Percent: 0.4, FogL3Percent: 0.4, FogL4Percent: 0.5, VignettePercent: 0.6, DustBackPercent: 0.5, DustMidPercent: 0.5, DustFrontPercent: 0 };
const ANH_TIM = '#5B3CE0'; // vật cảnh: tím chàm của tranh Home, phủ kiểu soft-light
const CHU_LOGO = 'Bấm phím bất kỳ để chơi';

// Mỗi đoạn một chỗ quay. di: người và khung đi từ đâu tới đâu (u), co: cỡ khung, sang: nhân sáng cho máy chiếu (mặc định 1). den: [x, y, giây bật, bán kính] trên màn 1920 x 1080.
// Trong trạm: nguoi và khung là độ lệch (u) so với chỗ bấm E của phòng, Trung tâm thì so với gốc.
export const DOAN = [
  { canh: 1, loai: 'home', giay: 15 },
  { canh: 2, loai: 'ngoai', giay: 10, nguoi: [4, 36], di: [[-1, 40], [3.5, 35.5]], co: [6.4, 5.8] },
  { canh: 3, loai: 'tram', giay: 8, phong: null, nguoi: [0, 0], khung: [-2.8, 2.8], co: 5.6, sang: 1.5, den: [[555, 392, 1, 460], [1174, 207, 1.7, 460], [674, 940, 2.4, 460], [1270, 773, 3.1, 460], [1626, 559, 3.7, 460], [960, 510, 4.6, 1300]] },
  { canh: 3, loai: 'tram', giay: 3.5, phong: 'KH05', nguoi: [0.1, -1.7], khung: [0.3, -0.9], co: 3.3, sang: 1.6, den: [[760, 420, 0.9, 520], [1180, 560, 1.4, 1300]] },
  { canh: 3, loai: 'tram', giay: 3.5, phong: 'KH04', nguoi: [0.4, -0.9], khung: [0.8, 0.8], co: 3.3, sang: 1.6, den: [[760, 420, 0.9, 520], [1180, 560, 1.4, 1300]] },
  // Xa dần: thân tàu xẻ đôi, khu ở, đường ray, vách đá. Chọn đoạn không có khối thân tàu nào vào khung, đổi map thì soát lại.
  { canh: 4, loai: 'ngoai', giay: 3.75, di: [[128, 42.5], [133, 37.5]], co: [5.4, 5.4], sang: 1.35 },
  { canh: 4, loai: 'ngoai', giay: 3.75, di: [[223, 181], [228, 176]], co: [5.4, 5.4], sang: 1.45 },
  { canh: 4, loai: 'ngoai', giay: 3.75, di: [[166, -14.5], [170.5, -19]], co: [5.4, 5.4], sang: 1.5 },
  { canh: 4, loai: 'ngoai', giay: 3.75, di: [[342, 58.3], [347, 53.3]], co: [5.4, 5.4], sang: 1.6 },
  { canh: 5, loai: 'boc', giay: 15, nguoi: [4, 36], di: [[2, 37], [3.5, 35.5]], co: [6, 5.8] },
  { canh: 6, loai: 'logo', giay: 10 },
];

/** Đoạn đang chạy ở giây thứ s của vòng lặp: { i, t }, t là giây tính từ đầu đoạn. */
export function doanLuc(s, ds = DOAN) {
  let t = s % ds.reduce((a, d) => a + d.giay, 0);
  let i = 0;
  while (i < ds.length - 1 && t >= ds[i].giay) t -= ds[i++].giay;
  return { i, t };
}

// ---- Vào chơi và quay lại ----
const KHOA = 'novent.trinh-chieu';
/** 'chieu': chạy trình chiếu, 'choi': khách đang chơi, bỏ không thì quay lại, null: Demo thường. Cờ chỉ dùng một lần. */
export function cheDo(query, kho) {
  let co = null;
  try { co = kho?.getItem(KHOA) ?? null; kho?.removeItem(KHOA); } catch { /* trình duyệt chặn thì chỉ theo địa chỉ */ }
  return co ?? (query.has('trinh-chieu') ? 'chieu' : null);
}
const sang = (cua, co) => {
  try { cua.sessionStorage.setItem(KHOA, co); } catch { return; } // không nhớ được thì đứng yên còn hơn lặp nạp trang
  cua.location.reload();
};
const tayCamDong = (cua) => [...(cua.navigator.getGamepads?.() ?? [])].some((p) => p && (p.buttons.some((b) => b.pressed) || p.axes.some((a) => Math.abs(a) > 0.4)));

/** Khách đang chơi: không đụng phím, chuột, tay cầm đủ NGHI giây thì về trình chiếu. */
export function choNghi(cua) {
  let luc = cua.performance.now();
  for (const e of ['keydown', 'pointermove', 'pointerdown', 'wheel']) cua.addEventListener(e, () => { luc = cua.performance.now(); }, { capture: true, passive: true });
  cua.setInterval(() => {
    if (tayCamDong(cua)) luc = cua.performance.now();
    if (cua.performance.now() - luc > NGHI * 1000) sang(cua, 'chieu');
  }, 1000);
}

// ---- Vẽ ----
const kep = (v) => Math.max(0, Math.min(1, v));
const em = (v) => { const k = kep(v); return k * k * (3 - 2 * k); };
const giua = (a, b, k) => a + (b - a) * k;

/** ds: danh sách đoạn. tu: tự chạy theo giờ và bấm phím thì vào chơi, false là chỗ gọi tự bấm từng khung (do-toc-do.mjs). */
export function chayTrinhChieu({ ctx, renderer, images, canvas, makeCanvas, cua = window, ds = DOAN, tu = true }) {
  const g = canvas.getContext('2d');
  datKieu(cua.document); // chữ Montserrat
  cua.document.fonts?.load(phongCanvas('to'));
  canvas.style.cursor = 'none';
  const logo = Object.assign(new cua.Image(), { src: 'anh/the-novent-logo.png' });
  const nho = () => { const c = makeCanvas(SCREEN_W, SCREEN_H); return { c, g: c.getContext('2d') }; };
  const [truoc, hong, lam] = [nho(), nho(), nho()]; // khung cuối của đoạn trước, tranh trạm hỏng, tờ khoét

  // Ván giả chỉ nằm trong bộ nhớ: có trạm, sinh vật và quặng như thật.
  ctx.render.imageMode = 'anh';
  (ctx.debug ??= {}).paused = true; // ẩn tên và dấu như lúc tạm dừng
  ctx.game = trangThaiMoi();
  ctx.game.milestones = { ...ctx.game.milestones, 'C1.4': true, 'C1.6': true };
  ctx.events.emit('game:changed', {});
  ctx.game.where = 'trip';
  ctx.events.emit('map:request', { layout: 'seed', seed: SEED });
  Object.assign(ctx.player, { prompt: null, aiming: false, vx: 0, vz: 0 });

  for (const m of ctx.c1.SpaceMood) for (const [k, h] of Object.entries(NHE)) m[k] = Number(m[k]) * h;

  const cam = createCamera();
  let gio = 0;
  let tatDen = false;
  const ve = (camera, player, dt) => renderer.draw({ camera, player, hazards: [], time: gio, dt, trinhChieu: true, tatDen });

  function ngoai(d, t, dt) {
    ctx.game.where = 'trip';
    const k = d.nguoi ? em(t / d.giay) : t / d.giay;
    const [a, b] = d.di;
    Object.assign(cam, { x: giua(a[0], b[0], k), z: giua(a[1], b[1], k), size: giua(...d.co, k) });
    const [vx, vz] = d.nguoi ? [0, 0] : [(b[0] - a[0]) / d.giay, (b[1] - a[1]) / d.giay];
    const v = Math.hypot(vx, vz);
    Object.assign(ctx.player, d.nguoi ? { x: d.nguoi[0], z: d.nguoi[1], faceX: 0.7, faceZ: -0.7 } : { x: cam.x, z: cam.z, faceX: vx / v, faceZ: vz / v }, { vx, vz });
    ve(cam, ctx.player, dt);
    if (!d.sang) return;
    g.globalCompositeOperation = 'soft-light';
    g.globalAlpha = 0.28;
    g.fillStyle = ANH_TIM;
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    g.globalAlpha = 1;
    nangSang(d.sang);
  }
  // Nhân sáng cả khung cho máy chiếu, như nhanSang của render.mjs.
  function nangSang(he) {
    const xam = Math.round(255 * (1 - 1 / he));
    g.globalCompositeOperation = 'color-dodge';
    g.fillStyle = rgbToHex([xam, xam, xam]);
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    g.globalCompositeOperation = 'source-over';
  }

  // Bóc lớp bến Ember: khối dựng của Demo, tranh chưa có lớp Ánh sáng, rồi đủ lớp. Mỗi bước quét từ trái sang phải.
  const BUOC = [['Khối dựng', 'khoi', true], ['Nét và màu', 'anh', true], ['Ánh sáng', 'anh', false]];
  function boc(d, t, dt) {
    const quet = [3.5, 8.5].map((luc) => em((t - luc) / 2.4)); // bước 1 sang 2, bước 2 sang 3
    const tu = quet[1] >= 1 ? 2 : quet[0] >= 1 ? 1 : 0;
    const q = quet[tu] ?? 0;
    const buoc = (i) => { ctx.render.imageMode = BUOC[i][1]; tatDen = BUOC[i][2]; ngoai(d, t, dt); ctx.render.imageMode = 'anh'; tatDen = false; };
    if (q > 0) { buoc(tu + 1); hong.g.drawImage(canvas, 0, 0); }
    buoc(tu);
    const x = Math.round(SCREEN_W * q);
    if (x) {
      g.drawImage(hong.c, 0, 0, x, SCREEN_H, 0, 0, x, SCREEN_H);
      g.fillStyle = MAU_HUD.chu;
      g.fillRect(x - 2, 0, 4, SCREEN_H);
    }
    const chu = BUOC[q > 0.5 ? tu + 1 : tu][0];
    g.font = phongCanvas('tieuDe');
    g.textAlign = 'left';
    g.fillStyle = MAU_HUD.lot;
    const rong = g.measureText(chu).width;
    g.fillRect(80, 940, rong + 64, 76);
    g.fillStyle = MAU_HUD.chu;
    g.fillText(chu, 112, 992);
  }

  // Trạm sống vẽ thật, đè lên là tranh trạm hỏng bị khoét dần quanh từng cụm đèn.
  function tram(d, t, dt, moi) {
    const { game } = ctx;
    game.where = 'station';
    const goc = d.phong ? tuTranh(...PHONG[d.phong].e) : { x: 0, z: 0 };
    const lech = ([x, z]) => ({ x: goc.x + x, z: goc.z + z });
    const [p, tam] = [lech(d.nguoi), lech(d.khung)];
    const sua = (co) => { for (const m of Object.keys(game.rooms)) game.rooms[m] = co; };
    Object.assign(ctx.tram, { ...p, cu: p, phong: d.phong, duong: [], dich: null, tro: null, prompt: null, camCu: { ...tam, size: d.co } });
    Object.assign(ctx.tram.cam, tam, { size: d.co });
    // Vẽ hai lần cách nhau 10 giây để qua hẳn đoạn mờ khi đổi phòng của drawTram.
    const nhay = () => { ve(cam, ctx.player, dt); gio += 10; ctx.tick = Math.floor(gio / DT); ve(cam, ctx.player, dt); };
    if (moi) { sua(false); nhay(); hong.g.drawImage(canvas, 0, 0); sua(true); nhay(); } else ve(cam, ctx.player, dt);
    const het = d.den.at(-1)[2] + 1.6;
    if (t >= het + 0.6) return;
    lam.g.globalCompositeOperation = 'copy';
    lam.g.drawImage(hong.c, 0, 0);
    lam.g.globalCompositeOperation = 'destination-out';
    for (const [cx, cy, luc, rong] of d.den) {
      const r = rong * em((t - luc) / 1.6);
      if (r < 1) continue;
      const vet = lam.g.createRadialGradient(cx, cy, r * 0.35, cx, cy, r);
      vet.addColorStop(0, 'rgba(0, 0, 0, 1)'); // vật cảnh: chỉ dùng độ đục để khoét
      vet.addColorStop(1, 'rgba(0, 0, 0, 0)'); // vật cảnh
      lam.g.fillStyle = vet;
      lam.g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    }
    g.globalAlpha = 1 - em((t - het) / 0.6);
    g.drawImage(lam.c, 0, 0);
    g.globalAlpha = 1;
  }

  // Tranh Home: nền và hai người là ba lớp, phóng lệch nhau nên thấy chiều sâu. Đổi người thì thay hai hình nen-home-*.
  // shortcut: nền là một tranh liền nên bụi trôi và đèn chưa có lớp riêng, tách lớp khi cần đèn nhấp nháy.
  const NGUOI = [['nen-home-viet', 340, 480, 252, 5, 0], ['nen-home-niamh', 1376, 520, 145, 6, 2]];
  function home(t, giay) {
    g.fillStyle = MAU.sky;
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const phong = giua(1.07, 1.01, em(t / giay));
    const dat = (img, x, y, w, k, dy = 0) => { if (img) g.drawImage(img, SCREEN_W / 2 + (x - SCREEN_W / 2) * k, SCREEN_H / 2 + (y - SCREEN_H / 2) * k + dy, w * k, (w * k * img.height) / img.width); };
    dat(anhMan('nen-mo-dau'), le(), 0, RONG_CHUAN, phong); // tranh 16:9 giữ giữa, hai bên là nền trời
    if (SCREEN_W / SCREEN_H > 1.78) { // GD-155: hai mảnh nối, cùng tâm và tỉ lệ phóng với tranh giữa
      dat(anhMan('nen-home-trai'), le() - 677.5, 0, 677.5, phong);
      dat(anhMan('nen-home-phai'), le() + RONG_CHUAN - 160.8, 0, 838.3, phong); // chờm lên tranh giữa, che vết cắt
    }
    for (const [ma, x, y, w, nhip, pha] of NGUOI) dat(anhMan(ma), le() + x, y, w, 1 + (phong - 1) * 2, 9 * Math.sin((gio * Math.PI * 2) / nhip + pha));
    g.fillStyle = MAU.dust;
    for (let i = 0; i < 46; i++) { // bụi trôi, chỗ và cỡ cố định theo số thứ tự
      const [a, b, c] = [(i * 0.618) % 1, (i * 0.755) % 1, (i * 0.57) % 1];
      g.globalAlpha = 0.12 + 0.3 * c;
      g.fillRect(((a + (gio * (0.004 + 0.01 * c))) % 1) * SCREEN_W, ((b + gio * 0.003 * (1 + c)) % 1) * SCREEN_H, 2 + 2 * c, 2 + 2 * c);
    }
    g.globalAlpha = 1;
  }

  function manLogo(t, giay) {
    home(t, giay);
    g.globalAlpha = 0.66;
    g.fillStyle = MAU.sky;
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const chu = (s, y, co, mo) => { g.globalAlpha = mo; g.font = phongCanvas(co); g.fillStyle = MAU_HUD.chu; g.textAlign = 'center'; g.fillText(s, SCREEN_W / 2, y); };
    g.globalAlpha = em((t - 0.6) / 1.2);
    if (logo.complete && logo.naturalWidth) g.drawImage(logo, SCREEN_W / 2 - 600, 310, 1200, (1200 * logo.height) / logo.width);
    chu(CHU_LOGO, 850, 'tieuDe', em((t - 2.4) / 1) * (0.7 + 0.3 * Math.sin(gio * 2.4)));
    g.globalAlpha = 1;
  }

  // Hai giây trước khi vào phòng trạm: mỗi khung vẽ nháp một hình của phòng đó lên tờ khoét đang rảnh, để hình lên card dần.
  // Dồn cả phòng vào một khung thì màn khựng 0,3 giây.
  let cho = [];
  const chuanBi = (d) => { if (d.loai === 'tram') cho = ['hong', 'da-sua'].flatMap((ban) => images.all(`tram:${d.phong ? PHONG[d.phong].kh : 'HUB'}-${ban}`).map((e) => e.img)); };

  let [dang, sap] = [-1, -1];
  /** Vẽ giây thứ s của vòng lặp. dt: giây từ khung trước. */
  function khung(s, dt) {
    const { i, t } = doanLuc(s, ds);
    const d = ds[i];
    const moi = i !== dang;
    if (moi) truoc.g.drawImage(canvas, 0, 0);
    dang = i;
    if (sap !== i && d.giay - t < 2) { sap = i; chuanBi(ds[(i + 1) % ds.length]); }
    if (cho.length) lam.g.drawImage(cho.pop(), 0, 0);
    gio += dt;
    ctx.tick = Math.floor(gio / DT);
    if (d.loai === 'home') home(t, d.giay);
    else if (d.loai === 'logo') manLogo(t, d.giay);
    else if (d.loai === 'tram') { tram(d, t, dt, moi); if (d.sang) nangSang(d.sang); }
    else { sinhVat(ctx, dt); (d.loai === 'boc' ? boc : ngoai)(d, t, dt); }
    if (t < MO_DAN) { g.globalAlpha = 1 - t / MO_DAN; g.drawImage(truoc.c, 0, 0); g.globalAlpha = 1; }
  }

  if (!tu) return { khung };
  const vaoChoi = (e) => { if (!(e?.ctrlKey || e?.altKey || e?.metaKey || /^F\d+$/.test(e?.key ?? ''))) sang(cua, 'choi'); };
  cua.addEventListener('keydown', vaoChoi);
  cua.addEventListener('pointerdown', vaoChoi);
  let [s, cu] = [0, cua.performance.now()];
  const chay = (luc) => {
    const dt = Math.min(0.1, Math.max(0, (luc - cu) / 1000));
    cu = luc;
    s += dt;
    if (tayCamDong(cua)) { vaoChoi(); return; }
    try { khung(s, dt); } catch (err) { // một đoạn hỏng thì nhảy sang đoạn sau, màn không được đứng
      console.error(err);
      const { i, t } = doanLuc(s);
      s += DOAN[i].giay - t;
    }
    if (!tay) cua.requestAnimationFrame(chay);
  };
  let tay = false;
  cua.requestAnimationFrame(chay);
  return { khung, dung() { tay = true; } }; // dung(): để script chụp và quay tự bấm từng khung
}
