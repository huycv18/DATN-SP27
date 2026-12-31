// HUD, bản đồ, công cụ trên màn. Trang gọi init() sau createWorld. Test và phát lại không nạp file này.
//   init(ctx, { document, canvas, toCanvas })   toCanvas(event) trả tọa độ màn 1920 x 1080
// Mọi lần vẽ đi qua ctx.render.addOverlay. Phím công cụ tự nghe ở đây, không vào mô phỏng.
import { veDauVe } from '../render/dau-ve.mjs';
import { napCaiDat, coGiaoDien, giamChuyenDong, goiY, mayManCham, bangCheat, KHOA_THAT } from '../data/cai-dat.mjs';
import { apCoGiaoDien, datPhim } from '../ui/man/cai-dat.mjs';
import { trongVien } from '../map/vien.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { cacVung } from '../ui/hinh-vat.mjs';
import { laDev } from '../data/dev.mjs';
import { trongCinder, taoSuong, moSuong, bienCanh, bienSuong, vatBanDo, oCuaVat, khungBanDo, mauBanDo, docMapChon, cuaTheoPhim, diaDanhMoi, diaDanhDaBiet, xoayBanDo, tamWorldMap, TRON_MAP, giuTrongMap, phongQuanh, phongNay, khoaPhong, nenSuong, giaiSuong, phongNgon, diemTuBanDo } from './logic.mjs';
import { veCongCu, veHud, veMinimap, veWorldMap } from './ve.mjs';
import { taoBang } from './bang.mjs';
import { moHinhTram, hanhDong, lamCho, moBanDo, cauBoChuyen } from './tram.mjs';
import { capNhatCang } from '../ui/man/cang.mjs';
import { capNhatTram } from '../tram/hud.mjs';
import { nhapDang } from '../data/nhan-phim.mjs';
import * as manBanDo from '../ui/man/ban-do.mjs';
import { lopChung } from '../ui/lop.mjs';
import { baoDong } from '../ui/bo.mjs';
import { createChiDan, dangDanhBoss } from './chi-dan.mjs';
import { taoThanh, veDich, laMayTinh } from '../ui/chi-dan.mjs';
import { portCamera } from '../render/cang.mjs';
import { oHud } from '../render/nhan.mjs';
import * as game from '../game/index.mjs';
import { BAT as BAT_PHIM } from '../data/phim-mo-dau.mjs';
import { xuatChuyen, tenFile, ghiHoiHuong } from '../metrics/index.mjs';
import { soDaDoi, datSo } from '../params/index.mjs';

const KHOA_LUU = 'novent.greybox';
const DT = 1 / 50;
const DO_PHAN_GIAI = 4; // px mỗi u của ảnh vật cản trên bản đồ. Bốn ảnh phủ cả map: 8 thì tốn 220 MB, 4 thì 55 MB, nhìn trên Minimap không khác

// localStorage bị trình duyệt chặn thì cài đặt chỉ giữ trong phiên.
const luuMay = (cua) => { try { return cua.localStorage ?? null; } catch { return null; } };

export function step() {}

export function init(ctx, { document: doc = globalThis.document, canvas, toCanvas } = {}) {
  if (!doc) return null;
  const cua = doc.defaultView;
  const man = canvas ?? ctx.render.canvas ?? doc.querySelector('canvas');
  const sangMan = toCanvas ?? ctx.render.toCanvas ?? ((e) => {
    const r = man.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SCREEN_W, y: ((e.clientY - r.top) / r.height) * SCREEN_H };
  });

  const trang = {
    chunk: false, marker: false, chonLop: false, corridor: false, banKinh: false, thuoc: false, diem: [], chuot: null,
    banDoMo: false, phongMap: {}, che: false, bang: false,
    suong: null, suongCanh: {}, anh: null, anhVat: null, doPhanGiai: DO_PHAN_GIAI, mapCu: null,
    mapChon: { layout: 'fallback', seed: null }, mapNhap: { layout: 'fallback', seed: 1 },
    // Chế độ Chơi: màn mở đầu, màn trạm.
    man: null, moDau: false, hoiGhiDe: false, xemKetQua: false, cargo: false, tamDung: false, hoiBo: false, loi: null, menu: null, hoiMo: false, xemBaoCao: false, cargoUi: {}, canhMo: false, phimMo: false, cau: 0, caiDat: false,
    // Màn con ở trạm và các lựa chọn trên đó.
    phong: null, oChon: null, giuChon: null, khoUi: {}, xuong: {}, shopChon: null, soTay: {},
    nhan: null, lucNhan: -99, lucCham: -99, daTai: new Set(), soChuyen: 0,
  };
  const giay = () => ctx.tick * DT;
  const nhac = (s) => { trang.nhan = s; trang.lucNhan = giay(); };

  // Cài đặt người thử giữ qua lần tải lại trang.
  try {
    const cu = JSON.parse(cua.localStorage.getItem(KHOA_LUU) ?? 'null');
    if (cu && ctx.metrics) Object.assign(ctx.metrics, { testerId: cu.testerId, playStyle: cu.playStyle, nextIndex: cu.nextIndex });
  } catch { /* trình duyệt chặn localStorage thì thôi */ }
  const luu = () => {
    const m = ctx.metrics;
    if (!m) return;
    try { cua.localStorage.setItem(KHOA_LUU, JSON.stringify({ testerId: m.testerId, playStyle: m.playStyle, nextIndex: m.nextIndex })); } catch { /* như trên */ }
  };

  function taiFile(ten, noiDung) {
    const url = cua.URL.createObjectURL(new cua.Blob([JSON.stringify(noiDung)], { type: 'application/json' }));
    const a = doc.createElement('a');
    a.href = url;
    a.download = ten;
    doc.body.append(a);
    a.click();
    a.remove();
    cua.setTimeout(() => cua.URL.revokeObjectURL(url), 1000);
  }

  const canvasMoi = (w, h) => Object.assign(doc.createElement('canvas'), { width: w, height: h });
  trang.canvasMoi = canvasMoi;

  // Chép một ô 1 u đã mở sương sang ảnh đang hiện. Ô đã mở ở chuyến nào cũng sáng như nhau, địa hình theo map đang bay (GD-170).
  function moO(k) {
    const su = trang.suong;
    const i = k % su.nx;
    const j = Math.floor(k / su.nx);
    const g = trang.anh.getContext('2d');
    // Ngoài vùng gốc để trống, không tô chỗ đã mở (mục 7.1).
    const o = su.vung;
    const x = su.minX + i + 0.5;
    const z = su.minZ + j + 0.5;
    if (su.vien ? trongVien(su.vien, x, z) : !o || (x >= o.Min[0] && x <= o.Max[0] && z >= o.Min[1] && z <= o.Max[1])) {
      g.clearRect(i, j, 1, 1);
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.fillRect(i, j, 1, 1);
    }
    trang.daMo.getContext('2d').fillRect(i, j, 1, 1);
    for (const v of Object.values(trang.anhVat)) veO(v, k);
  }

  // Vật cản trong một ô vừa mở, vẽ thẳng và cắt theo ô.
  function veO({ canvas, theoO }, k) {
    const ds = theoO.get(k);
    if (!ds) return;
    const su = trang.suong;
    const R = DO_PHAN_GIAI;
    const g = canvas.getContext('2d');
    g.save();
    g.beginPath();
    g.rect((k % su.nx) * R, Math.floor(k / su.nx) * R, R, R);
    g.clip();
    g.fillStyle = mauBanDo(ctx, 'Obstacle');
    for (const v of ds) {
      g.save();
      g.translate((v.x - su.minX) * R, (v.z - su.minZ) * R);
      g.beginPath();
      if (v.shape === 'circle') g.arc(0, 0, v.r * R, 0, Math.PI * 2);
      else {
        g.rotate(((v.rotDeg ?? 0) * Math.PI) / 180);
        g.rect((-v.w / 2) * R, (-v.d / 2) * R, v.w * R, v.d * R);
      }
      g.fill();
      g.restore();
    }
    g.restore();
  }

  // Ảnh vật cản đã mở của một bản đồ, 14 MB mỗi tấm: Minimap giữ suốt, World Map chỉ có lúc đang mở (GD-130).
  function lamAnhVat(id) {
    const su = trang.suong;
    const v = trang.anhVat[id] = { canvas: canvasMoi(su.nx * DO_PHAN_GIAI, su.nz * DO_PHAN_GIAI), theoO: oCuaVat(vatBanDo(ctx.map, khungBanDo(ctx, id).coNhoNhat), su) };
    su.da.forEach((mo, k) => { if (mo || su.cu[k]) veO(v, k); });
  }

  // Dựng lại ảnh các ô đã mở. Gọi khi đổi map hay đổi số bản đồ.
  function lamAnh() {
    const su = trang.suong;
    trang.anh = canvasMoi(su.nx, su.nz);
    trang.daMo = canvasMoi(su.nx, su.nz); // mặt nạ sương của World Map
    trang.tamSuong = null;
    for (const { canvas } of Object.values(trang.anhVat ?? {})) canvas.width = canvas.height = 0; // 14 MB mỗi tấm, đợi trình duyệt tự dọn thì còn nằm lại cả phút
    trang.anhVat = {};
    su.da.forEach((mo, k) => { if (mo || su.cu[k]) moO(k); });
    lamAnhVat('minimap');
    if (trang.banDoMo) lamAnhVat('world_map');
  }

  function suongMoi() {
    const b = bienCanh(ctx);
    // World Map vẫn đặt tâm theo vùng của cảnh, sương thì phủ rộng hơn khi có rìa mở.
    const su = taoSuong(bienSuong(ctx));
    const nho = ctx.game?.flags?.banDo;
    return Object.assign(su, {
      van: ctx.game, cu: giaiSuong(nho?.[ctx.map.scene ?? 'wake'], su), tenVung: new Set(Array.isArray(nho?.vung) ? nho.vung : []), // tên khu đã vào
      rongU: b.maxX - b.minX, sauU: b.maxZ - b.minZ, tam: { x: (b.minX + b.maxX) / 2, z: (b.minZ + b.maxZ) / 2 },
      vung: ctx.map.scene === 'cinder' || ctx.map.rim?.vien ? null : ctx.data.MapBounds.OpenRim?.BaseArea ?? null,
      vien: ctx.map.rim?.vien ?? null,
    });
  }

  // Ghi phần đã mở vào ván: 3 giây một lần khi đang mở thêm, lúc hết chuyến và lúc trang bị ẩn hay đóng.
  let chuaGhi = false;
  let lucGhi = 0;
  function ghiBanDo() {
    const g = ctx.game;
    if (!g || !chuaGhi) return;
    chuaGhi = false;
    lucGhi = performance.now();
    const cu = g.flags.banDo;
    const moi = cu && typeof cu === 'object' ? { ...cu } : {};
    const vung = new Set(Array.isArray(moi.vung) ? moi.vung : []);
    for (const [canh, su] of Object.entries(trang.suongCanh)) {
      if (su.van !== g || !su.lan) continue; // chưa mở thêm gì thì không ghi đè: lưới ở trạm có thể là của map dự phòng
      moi[canh] = nenSuong(su);
      for (const v of su.tenVung) vung.add(v);
    }
    g.flags.banDo = { ...moi, vung: [...vung] };
    game.ghiLuu(ctx);
  }

  // Mở sương theo chỗ người chơi đang đứng. Chỉ vẽ thêm các ô mới. Mỗi cảnh một lớp sương riêng.
  function capNhatSuong() {
    const canh = ctx.map.scene ?? 'wake';
    let su = trang.suongCanh[canh];
    if (!su || su.van !== ctx.game) su = trang.suongCanh[canh] = suongMoi(); // thế giới mới hay ván vừa đọc lại
    if (trang.suong !== su) { trang.suong = su; trang.mapCu = null; }
    if (trang.mapCu !== ctx.map) { trang.mapCu = ctx.map; lamAnh(); }
    const p = ctx.player;
    // Ở trạm thì không mở: map đang nạp có thể chưa phải map của ván này.
    const moi = ctx.game && ctx.game.where !== 'trip' ? [] : moSuong(trang.suong, p.x, p.z, ctx.params['NavigationProfile.RevealRadius']);
    if (moi.length) {
      trang.suong.lan = (trang.suong.lan ?? 0) + 1;
      const v = cacVung().find((o) => o.vong.some((vong) => trongVien(vong, p.x, p.z)));
      if (v && !trongCinder(ctx.map)) trang.suong.tenVung.add(v.ten);
      if (moi.some((k) => !trang.suong.cu[k])) chuaGhi = true;
    }
    for (const k of moi) moO(k);
    if (performance.now() - lucGhi > 3000) ghiBanDo();
    // Địa danh vừa tới gần. Loại nhớ qua chuyến thì theo bản lưu.
    const nho = ctx.game?.flags;
    const thay = (trang.suong.thay ??= new Set(Object.keys(nho?.diaDanh ?? {})));
    for (const d of diaDanhMoi(ctx, thay)) {
      thay.add(d.id);
      if (d.giu && nho) (nho.diaDanh ??= {})[d.id] = 1;
    }
  }

  const viec = {
    luu,
    baoLoi: (s) => cua.alert(s),
    tai(f) { taiFile(tenFile(f), f); trang.daTai.add(f); },
    taiGanNhat() {
      const f = ctx.metrics && xuatChuyen(ctx);
      if (!f) { cua.alert('Chưa có chuyến nào rời Corridor'); return; }
      viec.tai(f);
    },
    xuatSo: () => taiFile(`so-da-doi-v${ctx.data.LayoutVersion}.json`, { layoutVersion: ctx.data.LayoutVersion, doi: soDaDoi(ctx) }),
    // Nạp map theo { layout, seed }. Phần map chưa làm lựa chọn đó thì báo và giữ lựa chọn cũ.
    napMap(chon) {
      const { layout, seed = null } = chon;
      if (layout === 'seed' && !(Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff)) { nhac('Seed phải là số nguyên từ 0'); return false; }
      banDo(false);
      ctx.events.emit('map:request', { layout, seed: layout === 'seed' ? seed : null });
      const duoc = layout === 'cinder' ? ctx.map?.scene === 'cinder' : layout === 'seed' ? ctx.map?.seed === seed : true;
      if (!duoc) { nhac('Phần map chưa nạp được lựa chọn này'); return false; }
      trang.mapChon = { layout, seed: layout === 'seed' ? seed : null };
      trang.mapNhap = { layout, seed: seed ?? trang.mapNhap.seed };
      nhac(layout === 'seed' ? (ctx.map.usedFallback ? `Seed ${seed}: không ghép được, dùng map dự phòng` : `Map ghép theo seed ${seed}`)
        : layout === 'cinder' ? 'Station Cinder' : 'Map dự phòng');
      return true;
    },
    doiHazard(mode) {
      const from = ctx.debug.hazardMode;
      if (mode === from) return;
      ctx.debug.hazardMode = mode;
      ctx.events.emit('params:changed', { key: 'debug.hazardMode', from, to: mode });
      nhac(`Hazard: ${{ map: 'theo map', all: 'bật tất cả', off: 'tắt' }[mode]}`);
    },
  };
  const bang = taoBang(doc, ctx, trang, viec);
  const ngonMap = new Map(); // ngón đang đặt trên World Map: pointerId -> điểm màn

  function banDo(mo) {
    if (mo === trang.banDoMo) return;
    trang.banDoMo = mo;
    trang.ghim = null;
    const cu = trang.anhVat?.world_map;
    if (!mo && cu) { cu.canvas.width = cu.canvas.height = 0; delete trang.anhVat.world_map; }
    else if (mo && trang.suong && trang.anhVat && !trang.anhVat.world_map) lamAnhVat('world_map');
    trang.chonMap = null;
    ngonMap.clear();
    ctx.events.emit(mo ? 'map:open' : 'map:close', {});
    viec.ve?.(); // chú giải và màn trạm đổi theo World Map
  }
  // ---- Chế độ Chơi ----
  // Có module game (ctx.game là null hoặc dữ liệu) thì mới có màn mở đầu và màn trạm.
  const coGame = ctx.game !== undefined;
  // Cargo và lúc đi trong trạm không dừng thời gian (ux-ui.md 2.14), mọi màn khác thì dừng.
  const capNhatDung = () => { ctx.debug.paused = trang.che || !!trang.cheat || !!trang.dangMo || (trang.man !== null && !['cargo', 'tram'].includes(trang.man.loai)); };
  const lop = doc === globalThis.document ? lopChung(man) : null; // cùng lớp với HUD. Test dùng document giả thì không dựng
  if (lop) Object.assign(viec, { cheMo: lop.che, quaNgay: (o) => lop.quaNgay({ ...o, tinh: giamChuyenDong(), phat: (mo) => ctx.events.emit('game:sleep', { mo }) }) });
  const lamChung = hanhDong(ctx, trang, viec);
  let manCu = null; // màn hay bảng đang che, đổi thì báo (tiếng mở, đóng bảng)
  const veLop = () => {
    const m = trang.man;
    const khoa = m?.man ? m.loai : trang.banDoMo ? 'bando' : null;
    if (khoa !== manCu) { ctx.events.emit('ui:man', { tu: manCu, den: khoa }); manCu = khoa; }
    if (!lop) return;
    if (trang.cheat) lop.mo('cheat', trang.cheat.mo(), trang.cheat.dung);
    else if (m?.man) lop.mo(m.loai, m.mo, (mo) => m.man.dung(mo, lamCho(m.man, lamChung)));
    else if (trang.banDoMo) lop.mo('bando', { ...moBanDo(ctx, trang.suong?.thay), ghim: !!trang.ghim }, (mo) => manBanDo.dung(mo));
    else lop.dong();
  };
  let napCheat = null; // chỉ nạp bảng cheat khi Cài đặt bật
  let thanh = null; // thanh chỉ dẫn người mới, dựng ở dưới
  viec.ve = () => {
    trang.man = coGame ? moHinhTram(ctx, trang, viec) : null;
    ctx.render.tramMo = trang.man?.loai === 'tram' ? trang.man.mo : null; // dấu và tên phòng vẽ trên cảnh
    ctx.render.thoaiTen = trang.man?.loai === 'thoai' ? trang.man.mo.ten : null; // cảnh trạm nhích theo người đang nói
    if (ctx.render.thoaiTen) thanh?.capNhat(null); // cảnh khách VIP không vẽ lớp đè nên thanh không tự tắt
    if (lop && bangCheat() && !napCheat) napCheat = import('../ui/man/cheat.mjs').then((c) => c.moCheat({ ctx, trang, viec, luu: cua.localStorage, khung: man, dung: capNhatDung,
      duoc: () => !trang.moDau && !trang.che && !trang.dangMo && (!trang.man || ['tram', 'cargo'].includes(trang.man.loai)) })).catch((e) => console.warn(`Bảng cheat không nạp được: ${e.message}`));
    veLop();
    capNhatDung();
  };
  viec.bao = (chu, muc) => lop?.bao(baoDong(chu, muc));
  viec.banDo = (mo) => banDo(mo);
  let kho = game.khoBoNho();
  try {
    if (cua.localStorage) {
      cua.localStorage.getItem(game.KHOA_LUU);
      kho = game.khoTrinhDuyet(cua.localStorage);
    }
  } catch { console.warn('Trình duyệt chặn localStorage: chơi được nhưng không lưu qua lần tải lại'); }
  const veTrang = () => Object.assign(trang, {
    moDau: false, hoiGhiDe: false, xemKetQua: false, cargo: false, tamDung: false, hoiBo: false, loi: null, menu: null, hoiMo: false, xemBaoCao: false, cargoUi: {}, canhMo: false, phimMo: false, cau: 0, caiDat: false,
    phong: null, oChon: null, giuChon: null, khoUi: {}, xuong: {}, shopChon: null, soTay: {},
  });
  const vaoChoi = (r) => {
    if (r.ok) { veTrang(); banDo(false); }
    return r;
  };
  Object.assign(viec, {
    tinhTrangLuu: () => game.tinhTrangLuu(kho),
    choiMoi: () => vaoChoi(game.choiMoi(ctx, { seed: Date.now() >>> 0, kho })),
    choiTiep: () => {
      const r = vaoChoi(game.choiTiep(ctx, { kho }));
      if (r.ok) trang.xemKetQua = false;
      if (r.boChuyen) lop?.bao(baoDong(cauBoChuyen(r.boChuyen), 'thieu', 8000)); // một lần, ngay khi vào trạm
      return r;
    },
    bayThu() { veTrang(); viec.ve(); },
    veMoDau() {
      banDo(false);
      game.veMoDau(ctx);
      ctx.events.emit('map:request', { layout: 'fallback', seed: null }); // bỏ nội dung chế độ Chơi khỏi map
      veTrang();
      trang.moDau = true;
      viec.ve();
    },
    dongCargo() { trang.cargo = false; viec.ve(); },
    // Ván thật bảng cheat đang giữ (GD-159).
    dangGiu: () => { try { return cua.localStorage.getItem(KHOA_THAT) !== null; } catch { return false; } },
    boGiu: () => { try { cua.localStorage.removeItem(KHOA_THAT); } catch { /* bị chặn thì cũng không có bản giữ */ } },
  });

  // Che màn để hỏi người thử trạm ở hướng nào (TH-LOST-1). Vòng lặp đọc ctx.debug.paused.
  const che = (v) => { trang.che = v; capNhatDung(); ghiHoiHuong(ctx, v); };

  // Phím 1, 2, 3 mở cửa trong Cinder. F3 đang chờ chọn lớp thì phím số là của F3.
  const moCua = (so) => () => {
    if (trang.man?.loai === 'cuakhi') { if (so > 1) lamChung.chonO(so - 1); return; } // ô 1 cố định
    const cua = trang.chonLop || ctx.game ? null : cuaTheoPhim(ctx.map, so); // chế độ Chơi mở cửa bằng đồ nghề
    if (!cua) return;
    ctx.events.emit('door:open', { id: cua.id });
    nhac(`Mở cửa ${cua.id}`);
  };
  const PHIM = {
    ...Object.fromEntries([1, 2, 3, 4].flatMap((so) => [[`Digit${so}`, moCua(so)], [`Numpad${so}`, moCua(so)]])),
    KeyJ: () => { if (['tram', 'sotay', 'tamdung'].includes(trang.man?.loai)) lamChung.soTay(); },
    F1: () => { trang.chunk = !trang.chunk; },
    F2: () => { trang.marker = !trang.marker; },
    F3: () => { trang.chonLop = !trang.chonLop; nhac(trang.chonLop ? 'Bấm 0, 2, 3, 4 để bật tắt lớp. F3 để thôi' : 'Thôi chọn lớp'); },
    F4: () => {
      if (trang.man) return;
      if (ctx.map?.scene === 'cinder') { nhac('Rìa chỉ đổi ở map ngoài'); return; }
      if (!ctx.map?.rim || !ctx.data.MapBounds.OpenRim || ctx.map.rim.vien) { nhac('Map này không có rìa mở'); return; }
      const mode = ctx.map.rim.mode === 'open' ? 'wall' : 'open';
      ctx.events.emit('rim:set', { mode });
      nhac(mode === 'open' ? 'Đổi sang rìa mở' : 'Đổi sang rìa cũ');
    },
    F5: () => { trang.banKinh = !trang.banKinh; },
    F6: () => { trang.thuoc = !trang.thuoc; trang.diem = []; nhac(trang.thuoc ? 'Thước: bấm hai điểm' : 'Tắt thước'); },
    F7: () => viec.doiHazard({ map: 'all', all: 'off', off: 'map' }[ctx.debug.hazardMode]),
    F8: () => bang.bat(),
    KeyB: () => {
      if (ctx.trip?.state !== 'flying' || trang.man) return;
      ctx.events.emit('tester:mark', { kind: 'return' });
      nhac('Đã đánh dấu: bắt đầu về');
    },
    KeyR: () => {
      if (trang.man || ctx.game?.where === 'port') return; // Cargo: R là Thả, màn tự nghe. Cảng: R là từ chối dịch vụ, game nghe
      if (ctx.game) { nhac('R chỉ dùng khi bay thử'); return; }
      banDo(false);
      ctx.events.emit('trip:reset', {});
      nhac('Chuyến mới');
    },
    KeyM: () => { if ((!trang.man || ['tram', 'cuakhi', 'bando'].includes(trang.man.loai)) && ctx.game?.where !== 'port') banDo(!trang.banDoMo); },
    KeyH: () => { if (!trang.man) che(!trang.che); },
    Tab: () => {
      if (trang.man?.loai === 'tram') { lamChung.kho(); return; }
      if (ctx.game?.where !== 'trip' || trang.tamDung || trang.che) return;
      banDo(false);
      trang.cargo = !trang.cargo;
      viec.ve();
    },
    Escape: () => {
      if (trang.che) che(false);
      else if (trang.banDoMo) banDo(false);
      else if (trang.bang) bang.bat(false);
      else if (trang.cargo) viec.dongCargo();
      else if (trang.menu) lamChung.dongMenu(); // có DOM thì màn tự bấm Quay lại trước
      else if (trang.phong && (!trang.tamDung || trang.phong === 'sotay')) lamChung.dong();
      else if (ctx.game) { trang.tamDung = !trang.tamDung; trang.hoiBo = false; viec.ve(); }
    },
  };

  // ---- Phóng World Map: lăn chuột quanh con trỏ, + và -, 0 về trọn bản đồ, giữ chuột trái kéo. Nhớ tới khi tải lại trang.
  const khungMap = () => khungBanDo(ctx, 'world_map');
  const dichMap = () => trang.phongMap[khoaPhong(ctx.map)]?.dich ?? TRON_MAP;
  const datMap = (dich, em = true) => {
    const khoa = khoaPhong(ctx.map);
    const luc = performance.now() / 1000;
    trang.phongMap[khoa] = { tu: em && !giamChuyenDong() ? phongNay(trang.phongMap[khoa], luc) : dich, dich, luc };
  };
  // Con trỏ trên khung bản đồ thì trả tọa độ màn. Bấm và lăn ở đó là của bản đồ, không bắn, không đổi dụng cụ.
  const troMap = (e) => {
    if (!trang.banDoMo || !ctx.map) return null;
    const [d, k] = [sangMan(e), khungMap()];
    return d.x >= k.x && d.x <= k.x + k.w && d.y >= k.y && d.y <= k.y + k.h ? d : null;
  };
  let keoMap = null;
  let bamMap = null; // chỗ chuột vừa nhấn, nhả gần đó là một cú bấm

  // Cheat dịch chuyển (GD-171): bấm hay chạm một điểm thì ghim, nút "Dịch tới đây" mới dịch.
  trang.dangDich = () => !!trang.batCheat?.().dich && ctx.game?.where === 'trip' && ctx.trip?.state === 'flying';
  const chamGhim = (d) => {
    if (!trang.dangDich() || !trang.suong) return;
    trang.ghim = diemTuBanDo(ctx, trang.suong, phongNay(trang.phongMap[khoaPhong(ctx.map)], performance.now() / 1000), d.x, d.y);
    viec.ve();
  };
  cua.addEventListener('wheel', (e) => {
    const d = e.deltaY && !ctx.camera.panelOpen && troMap(e);
    if (!d) return;
    e.stopImmediatePropagation();
    const nac = e.deltaMode ? Math.sign(e.deltaY) : Math.max(-1, Math.min(1, e.deltaY / 100)); // bàn di chuột gửi từng mẩu nhỏ
    datMap(phongQuanh(dichMap(), khungMap(), 1.25 ** -nac, d.x, d.y));
  }, { capture: true, passive: true });
  cua.addEventListener('mousedown', (e) => {
    const d = e.button === 0 && troMap(e);
    if (!d) return;
    e.stopImmediatePropagation();
    if (!e.target?.closest?.('button')) keoMap = bamMap = d;
  }, true);
  cua.addEventListener('mouseup', (e) => {
    const [d, dau] = [sangMan(e), bamMap];
    bamMap = null;
    if (dau && trang.banDoMo && Math.hypot(d.x - dau.x, d.y - dau.y) < 8) chamGhim(d);
  }, true);

  // Màn chạm (GD-158): một ngón kéo, hai ngón chụm, chạm hai lần về trọn, nút + và -. Ngón trên bản đồ không tới lớp dưới.
  let chamMoi = null; // ngón đặt một mình, còn có thể là một cú chạm
  let chamTruoc = null;
  const haiNgon = () => [...ngonMap.values()].slice(0, 2);
  cua.addEventListener('pointerdown', (e) => {
    const d = e.pointerType && e.pointerType !== 'mouse' && !e.target?.closest?.('button') && troMap(e);
    if (!d) return;
    e.preventDefault(); // không sinh mousedown giả: không bắn, không kéo lần hai
    e.stopImmediatePropagation();
    ngonMap.set(e.pointerId, d);
    chamMoi = ngonMap.size === 1 ? { d, luc: performance.now() } : null;
  }, true);
  cua.addEventListener('pointermove', (e) => {
    if (!ngonMap.has(e.pointerId)) return;
    const truoc = haiNgon();
    const d = sangMan(e);
    ngonMap.set(e.pointerId, d);
    if (chamMoi && Math.hypot(d.x - chamMoi.d.x, d.y - chamMoi.d.y) > 40) chamMoi = null;
    datMap(phongNgon(dichMap(), khungMap(), truoc, haiNgon()), false);
  }, true);
  const nhaNgon = (e) => {
    if (!ngonMap.delete(e.pointerId) || !chamMoi) return;
    const { d } = chamMoi;
    const luc = performance.now();
    if (e.type === 'pointerup' && luc - chamMoi.luc < 300) {
      if (chamTruoc && luc - chamTruoc.luc < 400 && Math.hypot(d.x - chamTruoc.d.x, d.y - chamTruoc.d.y) < 160) { datMap(TRON_MAP); chamTruoc = null; }
      else { chamTruoc = { d, luc }; chamGhim(d); }
    }
    chamMoi = null;
  };
  cua.addEventListener('pointerup', nhaNgon, true);
  cua.addEventListener('pointercancel', nhaNgon, true);
  cua.addEventListener('click', (e) => {
    if (e.target?.closest?.('[data-dich]') && trang.ghim && trang.dangDich()) {
      const r = trang.dichToi(trang.ghim);
      if (r.ok) banDo(false);
      else nhac(r.lyDo);
      return;
    }
    const lan = Number(e.target?.closest?.('[data-phong]')?.dataset.phong);
    if (lan && trang.banDoMo && ctx.map) datMap(phongQuanh(dichMap(), khungMap(), lan));
  });

  // World Map mở thì mũi tên đi qua các địa danh, không lái người. Bắt trước phần đọc phím của game.
  cua.addEventListener('keydown', (e) => {
    const buoc = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code];
    const lan = { Equal: 1.25, NumpadAdd: 1.25, Minus: 0.8, NumpadSubtract: 0.8, Digit0: 0, Numpad0: 0 }[e.code];
    if ((!buoc && lan === undefined) || !trang.banDoMo || !ctx.map || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!buoc) { datMap(phongQuanh(dichMap(), khungMap(), lan)); return; }
    const ds = diaDanhDaBiet(ctx, trang.suong);
    if (!ds.length) return;
    const i = ds.findIndex((v) => v.ten === trang.chonMap);
    const v = ds[i < 0 ? (buoc > 0 ? 0 : ds.length - 1) : (i + buoc + ds.length) % ds.length];
    trang.chonMap = v.ten;
    // Đang phóng thì đưa chỗ vừa chọn vào giữa khung, không thì có khi nó ở ngoài.
    const [{ ti }, k, tam] = [dichMap(), khungMap(), tamWorldMap(ctx, trang.suong)];
    const d = xoayBanDo(v.x - tam.x, v.z - tam.z, k.tiLe, ctx.camera.yawDeg ?? 45);
    if (ti > 1) datMap(giuTrongMap({ ti, x: k.w / 2 - (k.w / 2 + d.x) * ti, y: k.h / 2 - (k.h / 2 + d.y) * ti }, k));
  }, true);

  const CHI_DEV = /^(F[1-8]|KeyB|KeyH)$/;
  cua.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || trang.dangMo || trang.cheat) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') && e.code !== 'F8' && e.code !== 'Escape') return;
    const lop = trang.chonLop && /^(Digit|Numpad)([0234])$/.exec(e.code);
    if (lop) { const l = `L${lop[2]}`; ctx.debug.layers[l] = !ctx.debug.layers[l]; nhac(`Lớp ${l}: ${ctx.debug.layers[l] ? 'bật' : 'tắt'}`); bang.ve(); return; }
    if (CHI_DEV.test(e.code) && !laDev()) return;
    const lam = PHIM[e.code];
    if (!lam) return;
    // Trên các màn con thì Tab đi giữa các nút (GIAO-DIEN.md).
    if (e.code === 'Tab' && trang.man && !['tram', 'cargo'].includes(trang.man.loai)) return;
    // Bảng camera (Dev 1) đã nhận Esc thì thôi.
    if (e.code === 'Escape' && e.defaultPrevented) return;
    e.preventDefault();
    if (!e.repeat) { lam(); bang.ve(); }
  });
  cua.addEventListener('mousemove', (e) => {
    trang.chuotMap = trang.banDoMo ? sangMan(e) : null;
    if (!trang.banDoMo || !(e.buttons & 1)) keoMap = null;
    if (keoMap) {
      const [p, d] = [dichMap(), trang.chuotMap];
      datMap(giuTrongMap({ ti: p.ti, x: p.x + d.x - keoMap.x, y: p.y + d.y - keoMap.y }, khungMap()), false);
      keoMap = d;
    }
    if (!trang.thuoc || e.target !== man) return;
    const d = sangMan(e);
    trang.chuot = ctx.camera.toWorld(d.x, d.y);
  });
  cua.addEventListener('mousedown', (e) => {
    if (!trang.thuoc || e.target !== man) return;
    const d = sangMan(e);
    const w = ctx.camera.toWorld(d.x, d.y);
    trang.diem = trang.diem.length === 1 ? [trang.diem[0], w] : [w];
  });
  cua.addEventListener('beforeunload', (e) => {
    if (!ctx.game && (ctx.metrics?.done ?? []).some((f) => !trang.daTai.has(f))) { e.preventDefault(); e.returnValue = ''; }
  });

  ctx.events.on('oxygen:warning', () => { trang.lucCham = giay(); });
  ctx.events.on('game:changed', () => viec.ve());
  ctx.events.on('tram:mo', ({ id }) => lamChung.moPhong(id));
  ctx.events.on('dev:changed', () => { if (!laDev()) bang.bat(false); viec.ve(); });
  ctx.events.on('trade:end', () => {
    if (!ctx.game?.lastTrade) return;
    Object.assign(trang, { xemBaoCao: true, menu: null, tamDung: false, hoiBo: false });
    viec.ve();
  });
  ctx.events.on('trip:start', () => Object.assign(trang, { xemKetQua: false, phong: null, giuChon: null }));
  ctx.events.on('game:launch', () => banDo(false)); // bản đồ mở trong trạm thì đóng lúc rời trạm. Chờ tới trip:start thì xóa nhầm cú M bấm ngay khi màn vừa sáng ở bến
  ctx.events.on('trip:end', () => {
    const g = ctx.game;
    if (!g) return;
    ghiBanDo();
    // Chuyến chơi không phải dữ liệu thử đường bay, đóng trang không cần nhắc tải file.
    const f = ctx.metrics?.done?.at(-1);
    if (f) trang.daTai.add(f);
    if (g.where !== 'station' || g.lastResult?.tripIndex !== g.tripIndex) return;
    Object.assign(trang, { xemKetQua: true, cargo: false, tamDung: false, hoiBo: false });
    banDo(false);
    viec.ve();
  });
  ctx.events.on('params:changed', ({ key = '' } = {}) => { if (key.startsWith('MapDisplay.')) trang.mapCu = null; });
  // Cửa mở hay sang cảnh khác thì vẽ lại vật cản trên bản đồ. Sương giữ nguyên.
  for (const name of ['door:open', 'scene:changed', 'rim:set']) ctx.events.on(name, () => { trang.mapCu = null; });
  ctx.events.on('scene:changed', () => { trang.ghim = null; }); // ghim là tọa độ của cảnh cũ
  for (const name of ['trip:reset', 'map:loaded']) {
    ctx.events.on(name, () => {
      ghiBanDo();
      trang.suong = null;
      trang.suongCanh = {};
      trang.mapCu = null;
      trang.lucCham = -99;
    });
  }

  // Chỉ dẫn người mới: một thanh chữ ở đáy màn, đích có vòng sáng. Không dừng game. Đăng ký trước HUD để vòng sáng nằm dưới minimap.
  const chiDan = createChiDan(ctx);
  thanh = typeof document === 'undefined' ? null : taoThanh(); // test chạy DOM giả thì không dựng thanh
  if (thanh) lopChung(man).goc.append(thanh);
  ctx.render.addOverlay(veDauVe); // GD-208, dấu chỉ về
  ctx.render.addOverlay((g, _, view) => {
    const mo = goiY() && !trang.che && !trang.cheat ? chiDan.goi(trang.man?.loai ?? (trang.banDoMo ? 'bando' : null), performance.now() / 1000, laMayTinh(nhapDang()), trang.banDoMo) : null;
    thanh?.capNhat(mo, trang.man ? (trang.man.loai === 'tram' ? 'tram' : 'man') : ctx.game?.where === 'port' ? 'cang' : dangDanhBoss(ctx) ? 'tran' : 'bay', nhapDang());
    const oCang = ctx.game?.where === 'port'; // cảnh cảng vẽ bằng máy quay riêng, người là người trong cảng
    if (mo?.dich && !trang.man && !ctx.phim?.dang() && !ctx.chuyenCanh?.dang()) veDich(g, oCang ? portCamera(view.camera) : view.camera, oCang ? ctx.trade.player : view.player, mo.dich, mo.nhay, view.time, giamChuyenDong(), oHud(ctx.render.canvas), mayManCham() ? 3 : 0, ctx.render.tim?.([mo.dich.nho ? 'ngam-nho-cam' : 'ngam-cam'])); // điện thoại: vòng dày ít nhất 3 px trên màn
  });

  ctx.render.addOverlay((g, _, view) => {
    if (!ctx.map || !ctx.player) return;
    capNhatSuong();
    ctx.debug.measuring = !!(trang.bang || trang.banKinh || trang.thuoc); // phần vẽ: đang đo thì hiện mã đồ
    if (ctx.metrics && ctx.metrics.done.length !== trang.soChuyen) { trang.soChuyen = ctx.metrics.done.length; luu(); bang.ve(); }
    if (trang.che) {
      g.save();
      g.fillStyle = '#05070d';
      g.fillRect(0, 0, SCREEN_W, SCREEN_H);
      g.fillStyle = '#fff';
      g.font = '700 40px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText('Trạm ở hướng nào?  (H để bay tiếp)', SCREEN_W / 2, SCREEN_H / 2);
      g.restore();
      return;
    }
    if (ctx.game?.where === 'port') { if (!trang.man) capNhatCang(ctx, giay(), view.camera); return; }
    if (ctx.chuyenCanh?.dang()) return; // cảnh ra vào: không vẽ bản đồ, mốc (GD-208)
    if (ctx.game?.where === 'station' && !trang.banDoMo) { if (trang.man?.loai === 'tram') capNhatTram(ctx, trang.man.mo, lamChung); return; }
    if (ctx.phim?.dang()) return; // GD-184: đang chạy cảnh quay thì không bản đồ, không dụng cụ
    veCongCu(g, ctx, trang);
    if (trang.banDoMo) veWorldMap(g, ctx, trang);
    else if (!trang.man || (trang.man.loai === 'cargo' && !mayManCham())) veMinimap(g, ctx, trang); // Tạm dừng thì ẩn hết HUD, túi trên điện thoại che chỗ bản đồ
    // Đồ trong túi đổi lúc Cargo đang mở (bắt được, nhặt). Lớp phủ chỉ vẽ lại khi mô hình đổi.
    if (trang.cargo) viec.ve();
    // Màn đầy đang mở thì HUD ẩn. World Map và Cargo vẫn bay nên giữ HUD.
    if (!trang.man || ['bando', 'cargo'].includes(trang.man.loai)) veHud(g, ctx, trang, giay());
  });

  // Chơi một mình: rời cửa sổ là tạm dừng (Lead 2026-12-25). Bay thử không có màn Tạm dừng nên để yên.
  const roiCuaSo = () => {
    if (!ctx.game || ctx.debug.paused) return;
    Object.assign(trang, { tamDung: true, hoiBo: false });
    viec.ve();
  };
  cua.addEventListener('blur', roiCuaSo);
  doc.addEventListener?.('visibilitychange', () => { if (doc.hidden) { ghiBanDo(); roiCuaSo(); } });
  cua.addEventListener('pagehide', ghiBanDo); // tải lại hay đóng tab giữa chuyến

  napCaiDat(luuMay(cua));
  apCoGiaoDien(coGiaoDien(), cua.document);

  // ?map=cinder hay ?map=seed:7: nạp ngay, trước bước đầu tiên.
  const tuDiaChi = docMapChon(cua.location?.search ?? '');
  if (tuDiaChi) viec.napMap(tuDiaChi);

  // Địa chỉ ?map= và ?xem=map vào thẳng Bay thử. ?choi=1 vào thẳng chế độ Chơi.
  const hoi = new URLSearchParams(cua.location?.search ?? '');
  // Phim mở đầu (GD-207): chỉ chiếu cho người bấm Thế giới mới, sau cờ BAT hay ?phim=1.
  viec.coPhim = BAT_PHIM || hoi.has('phim');
  datPhim(viec.coPhim);
  if (coGame && cua.location && !tuDiaChi && hoi.get('xem') !== 'map') {
    const thang = hoi.get('choi') === '1';
    trang.moDau = !thang;
    if (thang) (game.tinhTrangLuu(kho).loai === 'co' ? viec.choiTiep() : viec.choiMoi());
    viec.ve();
  }

  return { trang, datSo: (k, v) => datSo(ctx, k, v) };
}
