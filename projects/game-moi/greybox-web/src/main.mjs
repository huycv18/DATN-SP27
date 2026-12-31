// Điểm vào của trình duyệt: nạp map, dựng world, chạy bước 1/50 giây, vẽ mỗi khung có nội suy.
import { createWorld, MODULE_ORDER } from './core/world.mjs';
import { createStepper, advanceSim, DT } from './core/loop.mjs';
import { createCamera, SCREEN_W, SCREEN_H, PX_X, PX_Y, soCham } from './core/camera.mjs';
import { createInput, createBamGiu } from './core/input.mjs';
import { createHangGoi, taoGoiNho } from './render/goi-nho.mjs';
import { createRenderer } from './render/render.mjs';
import { createImageStore, IMAGE_MODES, MODE_NAMES } from './render/anh.mjs';
import { createViewControl, mountViewPanel } from './render/goc-nhin.mjs';
import { taoNhanVat, coTangToc, moKhung3D, taiAnh } from './nhan-vat/index.mjs';
import { createTuHa, NAC_CPU } from './core/tu-ha.mjs';
import { createNhip } from './core/nhip-khung.mjs';
import { createNoiSuy } from './core/noi-suy.mjs';
import { nong } from './render/nong.mjs';
import { taoHinh2D } from './nhan-vat/hinh-2d.mjs';
import { NHAN_VAT, nhanVat, giamChuyenDong, datCaiDat, datMayCham, mayCham, datTuNhe, datManCham, datLeTai, napCaiDat, dieuKhienCham, tuChonMuc, chatLuong, tocDo, giuHayBam, mucAm } from './data/cai-dat.mjs';
import { createAmThanh } from './am-thanh/index.mjs';
import { napHinhVat, napHinhMan, srcMan, tepNenMenu } from './ui/hinh-vat.mjs';
import { lopChung } from './ui/lop.mjs';
import { createLopPhim } from './ui/phim.mjs';
import { createChuyenCanh } from './render/chuyen-canh.mjs';
import { apKhung } from './ui/khung.mjs';
import { taoCham, laManCham, leTrai, chanVuotLui } from './ui/cham.mjs';
import { hutCua, HUT_TAY } from './gear/hut.mjs';
import { nameOf } from './render/nhan.mjs';
import { LOAI } from './game/so-tam.mjs';
import { tenNang } from './tools/tram.mjs';
import { doiDev, laDev, napDev } from './data/dev.mjs';
import { cheDo, chayTrinhChieu, choNghi } from './trinh-chieu.mjs';
import { createSplash } from './splash.mjs';
import { createManCho } from './render/man-cho.mjs';
import { maCanh } from './tram/index.mjs';
import { KHOA_LUU } from './game/index.mjs';
import { chayDoTocDo } from './do-toc-do.mjs';

const DATA_URL = '../ban-giao/greybox-web/greybox-map.json';
const SHAPE_URL = '../ban-giao/greybox-web/map-dang-a.json';
const NAMES_URL = '../ban-giao/art/map-dang-a-ten.json';
const IMAGE_WAIT_MS = 3000;

const banner = (text) => {
  const el = document.getElementById('loi');
  el.textContent = text;
  el.hidden = false;
};

async function getJson(url) {
  const lay = async () => {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Không đọc được ${url} (${res.status})`);
    return res.json();
  };
  return lay().catch(() => new Promise((xong) => { setTimeout(xong, 1000); }).then(lay));
}

const taiHinh = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };

/** Phòng người chơi dậy và Trung tâm, nơi có phần ngoài vách lót dưới mọi phòng, theo bản lưu. */
function canhDau() {
  try { const g = JSON.parse(window.localStorage.getItem(KHOA_LUU)); return [maCanh(g, 'ngu'), maCanh(g, null)]; } catch { return ['KH01-hong', 'HUB-hong']; }
}

async function main() {
  const goc = document.getElementById('tai');
  const mauCho = goc?.cloneNode(true); // splash xong là bị gỡ, giữ bản sao làm màn chờ lúc ra vào (GD-216)
  const splash = createSplash({ goc, ve: window.NOVENT_TAI });
  splash.theo('ma', 0); // tới đây là mọi file mã đã về
  const query = new URLSearchParams(location.search);
  const canvas = document.getElementById('man');
  const [data, shape, names] = await Promise.all([getJson(DATA_URL), getJson(SHAPE_URL), getJson(NAMES_URL).catch(() => [])]);
  data.MapNames = names; // chỉ là chữ trên bản đồ, thiếu thì hiện tên trong tài liệu
  data.MapShape = shape; // hình dáng Vành đai ngoài, map.md 2.14
  // Máy chủ cho biết phần nào đã có, để không gọi file chưa viết.
  const have = await getJson('modules.json').catch(() => [...MODULE_ORDER]);
  const modules = {};
  for (const name of MODULE_ORDER) {
    if (have.includes(name)) modules[name] = await import(`./${name}/index.mjs`);
  }
  // trade tới đợt B mới có, chưa có thì không báo.
  const missing = MODULE_ORDER.filter((n) => !modules[n] && n !== 'trade');
  if (missing.length) banner(`Chưa có phần: ${missing.join(', ')}`);

  const world = await createWorld(data, { seed: Number(query.get('seed') ?? 0), modules });
  const { ctx } = world;

  const toCanvas = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SCREEN_W, y: ((e.clientY - r.top) / r.height) * SCREEN_H };
  };
  ctx.render.canvas = canvas;
  ctx.render.toCanvas = toCanvas;
  // Mọi nhánh cho điện thoại đi qua cờ này. Tay cầm không thuộc cờ.
  try { napCaiDat(window.localStorage); } catch { /* bị chặn: dùng mặc định */ }
  apKhung(window);
  const laCham = laManCham(query, window, dieuKhienCham());
  const input = createInput(window, { toCanvas, canvas, cham: laCham });
  input.datHutTay(hutCua(ctx, HUT_TAY));
  datManCham(laCham);
  document.documentElement.classList.toggle('cham', laCham);
  if (laCham) document.querySelector('meta[name=viewport]').content += ', viewport-fit=cover';
  // Ảnh thử trong anh/. Ảnh nạp xong lúc nào thì thay khối lúc đó.
  // Artifact chỉ chứa 512 file, nên bản đóng gói (artifact/gom.mjs) dồn hình của mỗi cảnh vào một file json. Máy chủ Demo đọc thẳng từng hình.
  const GOI_CANH = false;
  let moCong;
  let coiCong = true; // còn che kín bởi splash. Home cũng che kín: vẽ cảnh bên dưới thì hình của nó đẩy hình trạm vừa tải ra khỏi kho
  const cong = new Promise((xong) => { moCong = xong; }); // Home và trạm tải trước, hình của bến và Cinder đợi sau (GD-134)
  let dangCho = false; // màn chờ lúc ra vào đang che (GD-216)
  let benXong = Promise.resolve(); // gói bến và đá quanh bến, gán lúc Home đủ hình
  let moHinhRoi;
  const chuyenDau = new Promise((xong) => { moHinhRoi = xong; }); // ra chuyến trước khi cổng mở
  // Gói bến trước: chỗ ra ngoài đầu tiên. ngoai-khu là đá và vật quanh bến, thiếu nó thì ra rồi vẫn chờ.
  const hangGoi = createHangGoi({ uuTien: ['nho/ben', 'nho/ngoai-khu', 'canh/BEN-EMBER', 'canh/mon'], sau: ['nho/tranh-man', 'nho/nguoi-tram'], dung: () => dangCho });
  const layGoi = (ten, nen) => hangGoi.lay(ten, nen);
  // Điện thoại đọc bộ hình nhẹ, ?hinh=nho ép thử trên máy tính. Bản không gói kèm bộ này (máy chủ Demo) thì dùng hình thường.
  const nho = taoGoiNho(laCham || query.get('hinh') === 'nho' ? await fetch('anh/nho/goi.json').then((r) => (r.ok ? r.json() : null)).catch(() => null) : null, layGoi);
  const noiHinh = async (file, nen = false) => {
    // Hình đang được vẽ lúc đã vào chơi thì không chờ cổng.
    if ((nen || !ctx.game) && !/^canh\/(KH01|HUB)-/.test(file)) await Promise.race([cong, chuyenDau]);
    const gon = nho.lay(file, nen);
    if (gon) return gon;
    const [, canh, ten] = (GOI_CANH && /^canh\/([\w-]+)\/(.+)$/.exec(file)) || [];
    if (!canh) return `anh/${file.split('/').map(encodeURIComponent).join('/')}`;
    return (await layGoi(`canh/${canh}`, nen))[ten];
  };
  const images = createImageStore({
    noi: noiHinh,
    // Chờ sự kiện load, không dùng img.decode(): ở tab nền decode không bao giờ xong.
    load: async (file) => {
      const src = await noiHinh(file, true); // hình nạp theo bảng là nạp nền, hình cảnh đi đường noi
      const tai = () => new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(file));
        img.src = src ?? '';
      });
      // Máy cạn bộ nhớ thì có hình mở trượt: chờ một chút rồi thử lại một lần.
      return tai().catch(() => new Promise((xong) => { setTimeout(xong, 1500); }).then(tai));
    },
  });
  // Chờ ảnh trước khi vẽ khung đầu, nhưng không quá 3 giây. Ảnh về muộn thì thay khối lúc đó.
  let moQuaHome;
  const quaHome = new Promise((xong) => { moQuaHome = xong; }); // Home đã đủ hình, tải phần còn lại
  let coBang;
  let hongBang = false;
  const bangDoc = new Promise((xong) => { coBang = xong; }); // đủ cho Home: tranh nền, hình màn
  const napHinh = () => getJson(nho.co ? 'anh/nho/bang-anh.json' : 'anh/bang-anh.json')
    .then((table) => {
      const nang = (ma) => { const u = ctx.c1?.UpgradeLevel?.find((v) => v.UpgradeLevelID === ma); return u && tenNang(u); };
      const datIcon = (icons) => napHinhVat(icons, (ma) => nang(ma) ?? nameOf(ctx, ma), LOAI, (ma) => ctx.game?.equipment?.[ma] ?? 1);
      if (table.icons) datIcon(table.icons);
      else quaHome.then(() => getJson('anh/icon.json')).then(datIcon).catch((err) => console.warn(err.message)); // bản đóng gói để riêng, Home không dùng icon
      napHinhMan({ ...table.giaoDien, ...table.pictures }, table.khoang, table.vung, nho.lay);
      coBang();
      const khop = Object.values(table.images ?? {}).filter((e) => typeof e.khop === 'string'); // bảng khớp của sinh vật cắt bộ phận
      return Promise.all(khop.map((e) => getJson(`anh/${e.khop}`).then((b) => { e.khop = b; }, (err) => console.warn(err.message)))).then(() => images.load(table, { canNgay: (ten) => ten.startsWith('BEN-') })); // bến Ember là chỗ ra ngoài đầu tiên
    })
    .catch((err) => { hongBang = true; coBang(); console.warn(`anh/bang-anh.json không đọc được, vẽ khối: ${err.message}`); });
  const loading = napHinh();
  // Máy chủ Demo báo file cảnh vừa lưu thì nạp lại hình, người chơi đứng nguyên chỗ. Bản Artifact không có.
  if (/^(127\.0\.0\.1|localhost)$/.test(window.location.hostname)) new EventSource('canh-moi').onmessage = napHinh;
  const makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  // Việt và Niamh 3D. Hình 2D chụp sẵn luôn nạp kèm, thay vào khi không có card đồ họa, khi model về muộn hay WebGL vừa mất.
  datMayCham(!coTangToc(makeCanvas));
  // shortcut: mất WebGL mà 5 giây trình duyệt chưa tự trả lại thì dựng mới đúng một lần mỗi lần mất, thêm lượt thử nếu có người gặp máy mất lâu hơn
  let khung3D = mayCham() ? undefined : moKhung3D(makeCanvas); // chỉ dùng cho lần dựng đầu
  const dung3D = () => taoNhanVat({ makeCanvas, canvas: khung3D, napAnh: taiNguoi, khiMat: () => setTimeout(() => { if (ctx.render.nhanVat?.mat) dung3D(); }, 5000) })
    .then(async (nv) => { khung3D = undefined; if (!nv) return; await nv.dungSan(nhanVat()); ctx.render.nhanVat = nv; });
  ctx.render.bongHinh = query.get('bong') === '1'; // bóng theo hình (GD-173), chờ Lead xem rồi mới bật mặc định
  // Scrapmaw 3D (GD-169). Không có card đồ họa, nạp hỏng hay vẽ hỏng thì trùm vẽ bằng ảnh dự phòng chụp từ mẫu này.
  const hong3D = (err) => { ctx.render.trum3D = null; console.warn(`Scrapmaw 3D hỏng, dùng ảnh dự phòng: ${err.message}`); };
  const napTrum3D = () => (mayCham() ? null : import('./trum-3d/noi.mjs').then((m) => m.noiTrum3D({ ctx, makeCanvas, khiHong: hong3D })).then((t) => { ctx.render.trum3D = t; }).catch(hong3D));
  const taiNguoi = (ten) => nho.lay(`nhan-vat/${ten}.webp`, !ten.startsWith(nhanVat()))?.then((src) => new Promise((xong, hong) => { const i = new Image(); i.onload = () => xong(i); i.onerror = () => hong(new Error(ten)); i.src = src; })) ?? taiAnh(ten);
  const thuLai = (ten) => taiNguoi(ten).catch(() => new Promise((xong) => { setTimeout(xong, 1500); }).then(() => taiNguoi(ten)));
  // Vào chơi thì chỉ chờ bảng hình và một tấm hình của người đang chọn, thư viện 3D và phần còn lại nạp phía sau Home. Trình chiếu vào thẳng cảnh nên chờ đủ hơn.
  let phien = null;
  try { phien = window.sessionStorage; } catch { /* trình duyệt chặn thì chỉ theo địa chỉ */ }
  const che = cheDo(query, phien);
  const khongHome = che === 'chieu' || ['do-toc-do', 'map', 'xem'].some((k) => query.has(k)); // vào thẳng cảnh, không qua Home hay trạm
  const nguoi2d = taoHinh2D({ makeCanvas, napAnh: thuLai, dau: khongHome ? null : nhanVat() }).then((n) => { ctx.render.nguoi2d = n; }).catch((err) => console.warn(err.message));
  let nguoi3d = khongHome && !mayCham() ? dung3D() : null;
  if (khongHome) napTrum3D(); // vào từ Home thì nạp sau, cùng phần còn lại
  if (khongHome) { moQuaHome(); moCong(); coiCong = false; }
  else {
    // shortcut: chỉ chờ phòng ngủ, nơi luôn dậy. Phòng khác nạp khi bước vào, có phủ tối che.
    const xong = new Set();
    splash.theo('home', bangDoc.then(() => Promise.all([taiHinh(`anh/${tepNenMenu()}`), ...NHAN_VAT.map(([id]) => taiHinh(`anh/menu/menu-poster-${id}.webp`))])));
    splash.hoi('tram', () => {
      if (hongBang) return 1;
      const ds = images.all(`tram:${canhDau()[0]}`);
      for (const e of ds) if (!xong.has(e.tho) && !nong.cho(e.tho)) xong.add(e.tho);
      return ds.length ? xong.size / new Set(ds.map((e) => e.tho)).size : 0;
    });
  }
  if (che === 'chieu' || query.has('do-toc-do')) await Promise.race([Promise.all([loading, nguoi3d]), new Promise((done) => { setTimeout(done, IMAGE_WAIT_MS); })]);
  const coNguoi = Promise.race([nguoi2d, nguoi3d].filter(Boolean));
  splash.theo('bang', bangDoc);
  splash.theo('nguoi', coNguoi);
  await Promise.all([bangDoc, coNguoi]);
  if (!ctx.render.nhanVat && !ctx.render.nguoi2d) await Promise.all([nguoi2d, nguoi3d ??= mayCham() ? null : dung3D()]);
  if (!ctx.render.nhanVat && !ctx.render.nguoi2d) throw new Error('không tải được hình nhân vật, hãy tải lại trang');
  if (che === 'chieu' || query.has('do-toc-do')) splash.bo();
  const renderer = createRenderer(canvas, ctx, {
    makeCanvas,
    images,
  });

  // Màn trình chiếu đồ án: thay cả vòng lặp game, không nạp công cụ, HUD và bản lưu.
  if (query.has('do-toc-do')) {
    window.greybox = { ctx, world, renderer, images, doTocDo: chayDoTocDo({ ctx, renderer, images, canvas, makeCanvas }) };
    return;
  }
  if (che === 'chieu') {
    window.greybox = { ctx, world, renderer, images, trinhChieu: chayTrinhChieu({ ctx, renderer, images, canvas, makeCanvas }) };
    return;
  }
  if (che === 'choi') choNghi(window);
  const amThanh = createAmThanh(ctx, { mucAm, truoc: cong.then(() => benXong), truocHome: quaHome,
    layGiong: () => quaHome.then(() => benXong).then(() => fetch('am-thanh/bo-giong.json')).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }) });

  // Phím C: chỉnh góc nhìn. 3 ô lưu nằm ở localStorage của trình duyệt.
  let storage = null;
  try { storage = window.localStorage; } catch { /* trình duyệt chặn thì không lưu */ }
  const viewControl = createViewControl(ctx.camera, { storage, baseSize: () => soCham(ctx, 'Size') ?? ctx.params?.['Camera.Size'] ?? 5 });
  mountViewPanel(viewControl, ctx.camera, { win: window, canvas, hasImages: () => images.size > 0 && ctx.render.imageMode !== 'khoi' });

  // N (chế độ thử): đổi người điều khiển giữa Việt và Niamh, chỉ đổi hình. Người chơi chọn ở Thế giới mới.
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyN' || !laDev() || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '')) return;
    const i = NHAN_VAT.findIndex(([id]) => id === nhanVat());
    datCaiDat({ nhanVat: NHAN_VAT[(i + 1) % NHAN_VAT.length][0] });
  });

  // Chế độ thử: Ctrl + Alt + D bật tắt. Người chơi thường không thấy công cụ nào.
  const hienDev = () => document.body.classList.toggle('dev', laDev());
  napDev(location.search, storage);
  hienDev();
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyD' || !e.ctrlKey || !e.altKey || e.repeat) return;
    e.preventDefault();
    doiDev();
    hienDev();
    ctx.events.emit('dev:changed', {});
  });

  // F9: khối, ảnh có viền, ảnh không viền, ảnh kèm viền va chạm.
  ctx.render.imageMode = 'anh';
  let modeShownUntil = 0;
  // Phím - và = (chế độ thử): đổi cỡ khung từng 0,1 để Lead chọn. Số lớn là nhìn xa, người nhỏ.
  window.addEventListener('keydown', (e) => {
    const them = { Minus: -0.1, Equal: 0.1 }[e.code];
    if (!them || !laDev() || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '')) return;
    e.preventDefault();
    viewControl.set({ size: Math.round((ctx.camera.size + them) * 10) / 10 });
  });
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'F9' || !laDev()) return;
    e.preventDefault();
    if (e.repeat) return;
    ctx.render.imageMode = IMAGE_MODES[(IMAGE_MODES.indexOf(ctx.render.imageMode) + 1) % IMAGE_MODES.length];
    modeShownUntil = performance.now() + 2000;
  });
  const chuDo = (g, text, y) => {
    g.font = '600 28px Segoe UI, sans-serif'; // công cụ đo
    g.textAlign = 'center';
    g.lineWidth = 6;
    g.strokeStyle = '#18181C'; // công cụ đo
    g.fillStyle = '#FFFFFF'; // công cụ đo
    g.strokeText(text, SCREEN_W / 2, y);
    g.fillText(text, SCREEN_W / 2, y);
  };
  ctx.render.addOverlay((g) => {
    if (performance.now() <= modeShownUntil) chuDo(g, `F9: ${MODE_NAMES[ctx.render.imageMode]} (${images.size} ảnh đã nạp)`, SCREEN_H - 40);
    // Số khung hình là phần tử DOM của lớp giao diện, nên Home và Cài đặt không che mất.
    const { fps, fpsMin } = ctx.render.stats;
    let so = '';
    if (fps && laDev()) so = `${Math.round(fps)} khung/giây, thấp nhất ${Math.round(fpsMin)} (120 khung gần nhất). Cỡ khung ${ctx.camera.size.toFixed(1).replace('.', ',')}, đổi bằng - và =`;
    lopChung(canvas).fps(so);
  });

  // Công cụ và HUD của Dev 4 khởi động sau phần vẽ.
  let tools = null;
  if (have.includes('tools')) {
    try {
      tools = await import('./tools/index.mjs');
      await tools.init?.(ctx);
    } catch (err) {
      console.error(err);
      banner(`src/tools lỗi: ${err.message}`);
    }
  }

  const bamGiu = createBamGiu();
  const GIU_CHUOT = ['TOL-601', 'TOL-604']; // Plasma Tether và Mining Drill phải giữ chuột
  // Nhớ trạng thái trước bước cuối để vẽ nội suy.
  let prev = null;
  const manCho = khongHome || !mauCho ? () => false : createManCho({ mau: mauCho, con: (tu) => nong.dangCho(tu) + (ctx.render.stats.cho ? 1 : 0), phan: (tu) => hangGoi.tienDo(tu) });
  let dangCho = false;
  // GD-207: hình cảnh đầu của phim chưa về thì phủ đúng màn chờ đó, qua một bản thứ hai cho khỏi lẫn với lúc ra vào.
  const choPhim = khongHome || !mauCho ? () => false : createManCho({ mau: mauCho.cloneNode(true), con: () => ctx.phimMoDau?.cho ?? 0 });
  let khungCho = 0; // số khung đã che
  const snapshot = () => ({
    cam: { x: ctx.camera.x, z: ctx.camera.z, size: ctx.camera.size },
    player: ctx.player ? { x: ctx.player.x, z: ctx.player.z } : null,
    hazards: new Map((ctx.hazards ?? []).map((h) => [h.id, { x: h.x, z: h.z }])),
  });
  // Vật tự bay: sinh vật, buồng đang kéo, người ở Cảng.
  const noiSuy = createNoiSuy(() => [...(ctx.creatures ?? []), ...(ctx.tow?.pods ?? []), ...(ctx.trade?.player ? [ctx.trade.player] : [])]);
  const docInput = () => input.read(ctx.camera, ctx.player, { khoaTayCam: lopChung(canvas).dangMo() !== null });
  const cham = laCham ? taoCham({ ctx, input, canvas, goc: lopChung(canvas).goc, menu: () => lopChung(canvas).dangMo() }) : null;
  const cc = (ctx.chuyenCanh = createChuyenCanh(ctx, { giam: giamChuyenDong }));
  const lopPhim = createLopPhim(lopChung(canvas).goc, { boQua: () => (cc.dang() ? cc.boQua() : ctx.phim.boQua()), cham: () => laCham || !!cc.dang() }); // cảnh ra vào không thêm dải đen
  ctx.events.on('phim:xong', ({ boQua }) => { input.nha(); if (boQua) cham?.docLai(); }); // nút đang giữ được đọc lại, bỏ qua thì cần lái chạy ngay
  ctx.events.on('canh:xong', () => { input.nha(); cham?.docLai(); });
  const phuSang = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'phu-sang' }));
  phuSang.style.cssText = 'position:fixed;inset:0;z-index:60;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,#FFF3C4,#FFC24A 70%,#F59A23)'; // vật cảnh
  const stepper = createStepper(() => {
    prev = snapshot();
    noiSuy.nho();
    const nhan = docInput();
    const dangLam = !!(ctx.tram?.bom || ctx.player?.hold?.type || ctx.trade?.hold || ctx.gear?.mining?.nodeId || (ctx.gear?.beam && ctx.gear.beam.state !== 'idle'));
    world.step(giuHayBam() === 'bam' ? bamGiu(nhan, { dangLam, suaNay: (k) => k !== 'fireHeld' || GIU_CHUOT.includes(ctx.gear?.slots?.[ctx.gear.active]) }) : nhan);
  });

  const lerp = (a, b, t) => {
    // Nhảy xa thì không nội suy (dịch chuyển, H01 hiện lại ở đầu đường).
    if (!a || Math.hypot(b.x - a.x, b.z - a.z) > 4) return { x: b.x, z: b.z };
    return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
  };

  const eye = createCamera();
  const overview = query.get('xem') === 'map';
  if (overview) ctx.render.addOverlay(drawChunks);

  // Hạ độ nét chỉ đụng khung vẽ cảnh, chữ và nút là DOM nên vẫn nét. Người chơi tự chọn mức thì không tự đổi.
  let netNay = 1;
  const datNet = (net) => { netNay = net; const w = Math.round(SCREEN_W * net); if (canvas.width !== w) { canvas.width = w; canvas.height = Math.round(SCREEN_H * net); } };
  // GD-152: xoay máy, đổi cỡ cửa sổ, vào ra toàn màn hình hay đổi tỉ lệ ở Cài đặt đều đi qua đây.
  const doLe = () => { if (laCham) datLeTai((leTrai(document) * SCREEN_W) / (canvas.getBoundingClientRect().width || window.innerWidth)); };
  doLe();
  if (laCham) chanVuotLui(document);
  window.addEventListener('resize', () => { apKhung(window); datNet(netNay); doLe(); });
  datNet(1);
  // Điện thoại đứng ở 1440 (nấc 1), máy đang đo khỏe hơn điện thoại thật nhiều (GD-151).
  const tuHa = createTuHa(({ net, nhe }) => { datTuNhe(nhe); datNet(net); }, mayCham() ? { cac: NAC_CPU, dau: 1 } : laCham ? { dau: 1, san: 1 } : undefined);

  let noiCu = {};
  const nhip = createNhip(tocDo);
  let last = performance.now();
  const times = [];
  let broken = false;
  const frame = (now) => {
    const doiNoi = ctx.map !== noiCu.map || ctx.game?.where !== noiCu.where;
    noiCu = { map: ctx.map, where: ctx.game?.where };
    const nap = doiNoi || nong.dangCho() > 0;
    if (!nhip.toi(now, nap)) { requestAnimationFrame(frame); return; }
    if (tuChonMuc()) datNet(chatLuong() !== 'nhe' ? 1 : mayCham() ? 0.5 : laCham ? 0.75 : 1); else tuHa(now - last, nap);
    const seconds = Math.min(0.25, (now - last) / 1000);
    last = now;
    try {
      // Đứng thì vẫn đọc input để bỏ cú Dash hay E bấm trong lúc che màn.
      // Ba khung đầu của màn chờ vẫn chạy để nơi mới được dựng (trạm chỉ có sau một bước mô phỏng), không thì chưa ai xin hình của nó.
      // Cảnh ra và về không dừng theo màn đang mở (Cửa khí, kết quả), không thì đứng hình mãi (GD-216).
      const dung = dangCho ? khungCho >= 3 : ctx.debug?.paused && !cc.dang(); // đếm khung, máy chậm một khung đã hơn 100 ms
      advanceSim(stepper, seconds, dung || ctx.render.stats.cho, docInput);
      // Đặt trước khi vẽ: lỗi vẽ không được giữ màn chờ mãi. Về bằng cửa tròn, còn chiếu bến thì chưa đổi nơi.
      dangCho = !cc.tat && manCho(cc.conNgoai() ? 'trip' : ctx.game?.where, now);
      khungCho = dangCho ? khungCho + 1 : 0;
      if (khungCho === 1) moHinhRoi(); // đi ngay: hình rời của bến không đợi phần sau Home (GD-216)
      const che = choPhim(ctx.phimMoDau?.cho ? 'trip' : 'station', now);
      if (ctx.phimMoDau) ctx.phimMoDau.che = che;
      const t = stepper.alpha();
      const { size, yawDeg, pitchDeg, dragging } = ctx.camera;
      const cho = lerp(prev?.cam, ctx.camera, t);
      const lienMach = prev && Math.hypot(ctx.camera.x - prev.cam.x, ctx.camera.z - prev.cam.z) <= 4; // nhảy chỗ thì cỡ khung cũng lấy thẳng
      Object.assign(eye, cho, { size: lienMach ? prev.cam.size + (size - prev.cam.size) * t : size, yawDeg, pitchDeg, dragging });
      if (overview) Object.assign(eye, fitAll(ctx.map));
      const player = ctx.player ? { ...ctx.player, ...lerp(prev?.player, ctx.player, t) } : null;
      const hazards = (ctx.hazards ?? []).map((h) => ({ ...h, ...(h.x === undefined ? {} : lerp(prev?.hazards.get(h.id), h, t)) }));
      noiSuy.ve(t, () => renderer.draw({ cheKin: !ctx.game && (coiCong || lopChung(canvas).dangMo() === 'modau'), camera: eye, player, hazards, time: (ctx.tick + t) * DT - ctx.phim.tre(), dt: seconds }));
      lopPhim(!!ctx.phim.dang() || !!cc.dang(), ctx.phim.ten());
      phuSang.style.opacity = cc.sang().toFixed(3);
      // Ngước theo người bay lên: đẩy cả khung vẽ xuống, phóng nhẹ cho khỏi hở mép.
      const nguoc = (cc.khi()?.cao ?? 0) / 3.6;
      canvas.style.transform = nguoc ? `translateY(${(4 * nguoc).toFixed(2)}%) scale(${(1 + 0.09 * nguoc).toFixed(3)})` : '';
      lopChung(canvas).goc.classList.toggle('cho-hinh', !!ctx.render.stats.cho); // đang chờ hình thì chỉ còn logo và thanh
      cham?.capNhat(ctx.tick * DT);
      nhip.xong(performance.now() - now);
      amThanh.cap();
      times.push(seconds * 1000);
      if (times.length > 120) times.shift();
      const sorted = [...times].sort((a, b) => a - b);
      ctx.render.stats.frameMs = sorted[sorted.length >> 1];
      ctx.render.stats.frameP95 = sorted[Math.floor(sorted.length * 0.95)];
      const tong = times.reduce((a, b) => a + b, 0);
      ctx.render.stats.fps = tong ? (1000 * times.length) / tong : 0;
      ctx.render.stats.fpsMin = 1000 / (sorted.at(-1) || 16.7);
    } catch (err) {
      if (!broken) {
        broken = true;
        console.error(err);
        banner(`Lỗi: ${err.message}`);
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  goc?.classList.toggle('tinh', giamChuyenDong());
  splash.theo('phong', document.fonts?.load('600 20px Montserrat'));
  splash.du().then(async () => {
    const toiDa = (p) => Promise.race([p, new Promise((r) => { setTimeout(r, 4000); })]);
    if (!khongHome && !laCham) await toiDa(ctx.render.nguoi2d?.napDu(['tram']).catch((err) => console.warn(err.message))); // người kia, kẻo chọn sang rồi vào chơi mà chưa có hình
    moQuaHome();
    // Đứng ở trạm là nạp sẵn chỗ sẽ ra: gói bến trước, rồi đá và vật quanh bến (GD-216).
    // Giọng, tiếng và người 3D cũng đợi hai gói này: trên 3G chúng giành gần nửa đường truyền.
    if (GOI_CANH && !khongHome) benXong = Promise.allSettled((nho.co ? ['nho/ben', 'nho/ngoai-khu'] : ['canh/BEN-EMBER', 'canh/mon']).map((g) => layGoi(g, true)));
    // Phần ngoài vách của trạm về đủ rồi mới tới bến và Cinder, để bấm vào chơi ngay không phải chờ. Quá 4 giây thì thôi.
    const hub = khongHome ? [] : images.all(`tram:${canhDau()[1]}`).filter((e) => e.room.lop === 'ngoai');
    for (let i = 0; i < 80 && hub.map((e) => nong.cho(e.tho)).some(Boolean); i++) await new Promise((r) => { setTimeout(r, 50); });
    coiCong = false;
    if (khongHome) return;
    // Từng thứ một theo lúc người chơi cần, mỗi thứ chờ tối đa 4 giây: người 3D, bến là chỗ ra ngoài đầu tiên, rồi mới mở cổng cho phần còn lại. Gói cảnh chỉ tải sẵn, chưa giải nén.
    await benXong; // người 2D đứng thay trong lúc này
    if (!mayCham()) await toiDa(nguoi3d ??= dung3D());
    const duNguoi = ctx.render.nguoi2d?.napDu(undefined, laCham ? [nhanVat()] : undefined).catch((err) => console.warn(err.message)); // máy có card thì đây là hình dự phòng
    if (GOI_CANH) await toiDa(layGoi(nho.co ? 'nho/ben' : 'canh/BEN-EMBER').catch(() => {}));
    moCong();
    if (GOI_CANH) layGoi(nho.co ? 'nho/ngoai-khu' : 'canh/mon', true).catch(() => {}); // đá và vật quanh bến, ngay sau gói bến
    if (nho.co) for (const g of ['nho/nguoi-tram', 'nho/tranh-man']) layGoi(g, true).catch(() => {}); // chân dung và tranh màn, mở màn nào cũng có ngay
    await Promise.all([loading, duNguoi]);
    await toiDa(napTrum3D()); // trùm nằm cuối Chương 1, nạp sau hình của các khu
  });
  splash.xong(() => document.querySelectorAll('.ui-mo-dau img')).catch(console.error);
  // Để xem số đo từ console.
  window.greybox = { ctx, world, renderer, images, viewControl };
}

// Tâm và cỡ camera vừa hết các chunk, có chừa lề. Camera size 5 thấy 1920 x 1080 px.
function fitAll(map) {
  const chunks = map?.chunks ?? [];
  if (!chunks.length) return {};
  const x0 = Math.min(...chunks.map((c) => c.x));
  const z0 = Math.min(...chunks.map((c) => c.z));
  const x1 = Math.max(...chunks.map((c) => c.x + c.w));
  const z1 = Math.max(...chunks.map((c) => c.z + c.d));
  const span = x1 - x0 + (z1 - z0);
  const size = 5.4 * Math.max((span * PX_X) / SCREEN_W, (span * PX_Y) / SCREEN_H);
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, size };
}

// Chỉ dùng với ?xem=map: ranh chunk và tên, để soát đủ 12 chunk.
function drawChunks(g, ctx, view) {
  g.font = '600 20px Segoe UI, sans-serif'; // công cụ đo
  g.textAlign = 'center';
  for (const c of ctx.map?.chunks ?? []) {
    const pts = [[c.x, c.z], [c.x + c.w, c.z], [c.x + c.w, c.z + c.d], [c.x, c.z + c.d]].map(([x, z]) => view.toScreen(x, z));
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
    g.closePath();
    g.strokeStyle = 'rgba(255,255,255,0.6)'; // công cụ đo
    g.lineWidth = 2;
    g.stroke();
    const mid = view.toScreen(c.x + c.w / 2, c.z + c.d / 2);
    g.fillStyle = '#FFFFFF'; // công cụ đo
    g.fillText(c.id, mid.x, mid.y);
  }
}

main().catch((err) => {
  console.error(err);
  banner('Không mở được game. Kiểm tra mạng rồi tải lại trang.');
  const nut = document.querySelector('#tai button'); // splash còn che thì cho tải lại ngay tại đó
  if (nut) { Object.assign(nut, { textContent: 'Tải lại', onclick: () => window.location.reload() }); nut.parentElement.hidden = false; }
});
