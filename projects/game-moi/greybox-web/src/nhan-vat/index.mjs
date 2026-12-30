// Vẽ bốn người chơi bằng three.js ra canvas riêng rồi đặt vào cảnh 2D như một hình sprite. Đặc tả: NHAN-VAT-3D.md.
// Không có WebGL thì taoNhanVat trả null, render/nguoi.mjs vẽ bằng hình 2D chụp sẵn (hinh-2d.mjs).
import { taoDoNghe } from './khoi.mjs';
import { VIEN } from './mau.mjs';
import { dangCua, tronDang, congXung, datDang, gocMat, DANG_THANG } from './dang.mjs';
import { NGUOI, NPC_3D, HINH, dungModel, coModelCua } from './dung.mjs';
import { createBuoc } from './buoc.mjs';
import { dungNguoiDa, coDa } from './dung-da.mjs';
import { createDongTac } from './dong-tac.mjs';
import { createDongTacBay } from './dong-tac-bay.mjs';
import { datPhu } from './xuong.mjs';
import { createDien, chonDien, canTrai, bienCua, muiKhoan } from './khung-chinh.mjs';
import { VU_KHI, createCam, dungVuKhi } from './vu-khi.mjs';
import { PX_U } from '../core/camera.mjs';

export { NGUOI, HINH, dungModel };
export const TEN = { viet: 'Việt', niamh: 'Niamh', jonas: 'Jonas', mei: 'Mei' };
const NUA_TRON = 0.95; // nửa cạnh khung vẽ, u: đủ cho lúc ngả hết cỡ
const NUA_SUNG = 1.1; // đang cầm vũ khí 3D thì nới ra cho đủ nòng
const NET = 2; // vẽ to gấp đôi rồi thu lại cho mịn
export const XUONG_MAC_DINH = ['viet', 'niamh', 'jonas', 'mei']; // ai dùng bản có xương khi không ghi gì trên địa chỉ trang. Để trống là cả nhóm về bộ khớp cũ
const RAD = Math.PI / 180;

/** Trình duyệt có vẽ bằng card đồ họa không. Tắt tăng tốc phần cứng hay chỉ có WebGL giả bằng CPU thì là không. */
export function coTangToc(makeCanvas) {
  const gl = makeCanvas(1, 1).getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  gl?.getExtension('WEBGL_lose_context')?.loseContext(); // trả ngữ cảnh thử lại cho trình duyệt
  return !!gl;
}

/** Mở sẵn WebGL lúc splash còn che: mở lúc đang chơi có khi khựng tới 0,4 giây. Các cờ khác để mặc định, giống cờ của WebGLRenderer bên dưới. */
export function moKhung3D(makeCanvas) {
  const canvas = makeCanvas(2, 2);
  canvas.getContext('webgl2', { powerPreference: 'low-power' });
  return canvas;
}

export const taiAnh = (ten) => new Promise((xong, hong) => {
  const im = new Image();
  im.onload = () => xong(im);
  im.onerror = () => hong(new Error(`không tải được ${ten}.webp`));
  im.src = `anh/nhan-vat/${ten}.webp`; // theo trang, như mọi hình khác
});

const nghi = () => new Promise((xong) => { setTimeout(xong, 16); });

export async function taoNhanVat({ makeCanvas, thuVien = () => import('../../thu-vien/three.module.js'), napAnh = taiAnh, khiMat = () => {}, canvas = makeCanvas(2, 2) }) {
  let T;
  let gl;
  let mat = false;
  const anh = {};
  try {
    T = await thuVien();
    gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    const tens = Object.keys(NGUOI).flatMap((id) => ['ngoai', 'tram'].map((bo) => HINH(id, bo)));
    await Promise.all(tens.map(async (ten) => { anh[ten] = await napAnh(ten); }));
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); mat = true; khiMat(); });
    canvas.addEventListener('webglcontextrestored', () => { mat = false; });
  } catch (err) {
    console.warn(`Không dựng được nhân vật 3D, dùng hình 2D: ${err.message}`);
    return null;
  }
  // Tranh của NPC hỏng thì chỉ NPC về hình 2D, không kéo bốn người chơi theo.
  await Promise.all(Object.keys(NPC_3D).map(async (id) => { try { anh[HINH(id, 'tram')] = await napAnh(HINH(id, 'tram')); } catch (err) { console.warn(`Không dựng được NPC 3D: ${err.message}`); } }));
  const doNPCs = {}; // món NPC để lại: cờ lê của Ingrid
  try { doNPCs.ingrid = await napAnh('ingrid-colle'); } catch { /* thiếu thì thôi món đó */ }
  const npc = new Map(); // id -> { dang, luc, dien, dongTac, tam }
  let meshy = null; // GD-197: mẫu Niamh thử, tắt mặc định
  if (new URLSearchParams(globalThis.location?.search ?? '').get('niamh3d') === '1') {
    try { meshy = await (await import('./meshy.mjs')).taoNiamhMeshy(T, coModelCua('niamh')); } catch (err) { console.warn(`Không dựng được Niamh Meshy: ${err.message}`); }
  }
  gl.outputColorSpace = T.LinearSRGBColorSpace; // màu trong shader đã là màu hiện ra, không đổi thêm
  gl.setClearColor(0, 0);
  gl.setSize(512, 512, false); // cỡ hay dùng nhất
  gl.setScissorTest(true);
  if (gl.debug) gl.debug.checkShaderErrors = false; // hỏi lỗi shader bắt trình duyệt dừng chờ card, khựng 0,2 giây lần đầu ra ngoài
  const k = taoDoNghe(T);
  const canh = new T.Scene();
  if (meshy) for (const m of Object.values(meshy.mau)) { m.goc.visible = false; canh.add(m.goc); }
  const ong = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  let NUA = NUA_TRON;
  const kho = new Map();
  const chats = {};
  const chat = (ten) => (chats[ten] ??= k.chatVe(anh[ten]));
  const goc2d = makeCanvas(2, 2);
  const bong = makeCanvas(2, 2);
  const ra = makeCanvas(2, 2);
  let dangCu = null;
  let buoc = null; // bước chân của người đang đứng trên sàn
  let dongTac = null; // chuyển động trên bộ xương khi đứng trên sàn, thay cho buoc
  let dongTacBay = null; // và khi lơ lửng ngoài không gian
  let dien = null; // động tác phủ thêm: bấm máy, nhặt, khoan, uống Oxy...
  // GD-150: ?xuong=1 bật bản có xương cho mọi người đã dựng, ?xuong=0 về bộ khớp cũ, không ghi thì theo XUONG_MAC_DINH.
  let xuong = { 1: true, 0: false }[new URLSearchParams(globalThis.location?.search ?? '').get('xuong')] ?? null;
  const dungDa = (id, bo) => coDa(id, bo) && (xuong ?? XUONG_MAC_DINH.includes(id));
  let lucCu = null;
  let camSung = null; // dáng cầm vũ khí của người đang vẽ

  const lay = (id, bo, da = false) => {
    const khoa = `${id}|${bo}${da ? '|da' : ''}`;
    if (da && !kho.has(khoa)) {
      const m = dungNguoiDa(k, id, bo, chat);
      if (bo === 'ngoai') dungVuKhi(k, m);
      kho.set(khoa, m);
      canh.add(m.goc);
    }
    if (!kho.has(khoa)) {
      const m = dungModel(k, id, bo, chat);
      // Bàn tay: đáy của cẳng tay phải, trong hệ của khớp khuỷu.
      const hop = new T.Box3();
      m.khop.khuyuP.children.forEach((c) => { if (c.geometry) { c.geometry.computeBoundingBox(); hop.union(c.geometry.boundingBox); } });
      m.tay = hop.isEmpty() ? null : hop.getCenter(new T.Vector3()).setY(hop.min.y + 0.03);
      if (bo === 'ngoai') dungVuKhi(k, m);
      kho.set(khoa, m);
      canh.add(m.khop.goc);
    }
    for (const [ten, m] of kho) m.khop.goc.visible = ten === khoa;
    return kho.get(khoa);
  };

  // Có NPC 3D thì `ra` bị vẽ đè trong cùng khung, người chơi phải giữ bản chép.
  const toi = makeCanvas(2, 2);
  const giuTam = (hinh) => {
    if (!npc.size) return hinh;
    if (toi.width !== hinh.width) toi.width = toi.height = hinh.width;
    const c = toi.getContext('2d');
    c.clearRect(0, 0, toi.width, toi.height);
    c.drawImage(hinh, 0, 0);
    return toi;
  };

  // Hết cầm thì chân và đầu về chỗ thường.
  const khongCam = (m) => { ['P', 'T'].forEach((s, i) => m.khop[`hong${s}`].position.copy(m.hongCho[i])); };

  // Chụp model ở góc camera của game, thêm viền ngoài. Trả canvas vuông cạnh px, tâm là điểm cao 0,5 u trên đầu trục.
  function chup(id, bo, dang, { yawDeg, pitchDeg, px, vien, ngat = 0, sung = null, da = false, thay = null }) {
    const m = lay(id, bo, da);
    for (const l of m.luoi ?? []) l.visible = !thay; // mẫu thử thế thân, súng và chỗ đặt súng vẫn của bộ xương đang có
    if (meshy) for (const x of Object.values(meshy.mau)) x.goc.visible = x === thay;
    if (!da) datDang(m, dang); // bản có xương đã đặt dáng ở dong-tac.mjs
    if (m.sung) { if (sung && camSung) m.dangCam = camSung.sau(m, dang, sung); else { for (const g of Object.values(m.sung)) g.visible = false; m.dangCam = null; if (!da) khongCam(m); } if (da) datPhu(m); }
    if (ong.right !== NUA) { Object.assign(ong, { left: -NUA, right: NUA, top: NUA, bottom: -NUA }); ong.updateProjectionMatrix(); }
    k.datNgat(ngat);
    k.datNet(Math.max(0.0028, (NUA * 2 * 1.5) / px) / m.cao);
    thay?.datNet(Math.max(0.0028, (NUA * 2 * 1.5) / px));
    thay?.datNgat(ngat);
    const [a, b] = [yawDeg * RAD, pitchDeg * RAD];
    // Trục Z của game ngược với three.js.
    ong.position.set(-Math.sin(a) * Math.cos(b) * 8, 0.5 + Math.sin(b) * 8, Math.cos(a) * Math.cos(b) * 8);
    ong.up.set(Math.sin(b) * Math.sin(a), Math.cos(b), -Math.sin(b) * Math.cos(a));
    ong.lookAt(0, 0.5, 0);
    for (const c of [goc2d, bong, ra]) if (c.width !== px) c.width = c.height = px;
    // Khung WebGL chỉ nới to: đổi cỡ tốn khoảng 30 ms, mà ra vào trạm hay camera phóng là px đổi (GD-130). Vẽ vào góc dưới trái đúng px.
    if (gl.domElement.width < px || gl.domElement.height < px) gl.setSize(Math.max(px, gl.domElement.width), Math.max(px, gl.domElement.height), false);
    gl.setViewport(0, 0, px, px);
    gl.setScissor(0, 0, px, px);
    gl.render(canh, ong);
    const g = goc2d.getContext('2d');
    g.clearRect(0, 0, px, px);
    g.drawImage(gl.domElement, 0, gl.domElement.height - px, px, px, 0, 0, px, px);
    const s = bong.getContext('2d');
    s.globalCompositeOperation = 'source-over';
    s.clearRect(0, 0, px, px);
    for (let i = 0; i < 12; i++) s.drawImage(goc2d, Math.cos((i * Math.PI) / 6) * vien, Math.sin((i * Math.PI) / 6) * vien);
    s.globalCompositeOperation = 'source-in';
    s.fillStyle = VIEN;
    s.fillRect(0, 0, px, px);
    const r = ra.getContext('2d');
    r.clearRect(0, 0, px, px);
    r.drawImage(bong, 0, 0);
    r.drawImage(goc2d, 0, 0);
    return ra;
  }

  return {
    doNghe: { T, gl, k }, // cho Scrapmaw 3D vẽ chung ngữ cảnh WebGL (trum-3d/)
    /** Dựng và vẽ thử sẵn cả hai bộ đồ của một người, để lần đầu bước ra ngoài không khựng. Chạy lúc Home đã hiện nên chia nhỏ, giữa các đoạn trả lượt cho khung hình. */
    async dungSan(id) {
      for (const bo of ['tram', 'ngoai']) {
        await nghi();
        const da = dungDa(id, bo);
        const sung = Object.values(lay(id, bo, da).sung ?? {});
        await nghi();
        for (const g of sung) g.visible = true;
        await gl.compileAsync(canh, ong);
        await nghi();
        gl.render(canh, ong);
        for (const g of sung) g.visible = false;
        await nghi();
        chup(id, bo, DANG_THANG, { yawDeg: 45, pitchDeg: 45, px: 64, vien: 1, da });
      }
      for (const npcId of Object.keys(NPC_3D)) { // NPC trên trạm (GD-182): không để vào trạm mới dựng hai người trong một khung
        if (!anh[HINH(npcId, 'tram')]) continue;
        await nghi();
        lay(npcId, 'tram', true);
        await gl.compileAsync(canh, ong);
        await nghi();
        chup(npcId, 'tram', DANG_THANG, { yawDeg: 45, pitchDeg: 45, px: 64, vien: 1, da: true });
      }
    },
    get xuong() { return xuong; },
    set xuong(v) { xuong = v; },
    get mat() { return mat; }, // vừa mất WebGL, chờ dựng lại
    chup, DANG_THANG, banTay: null, voi: null, dauNong: null, hinh: null,
    chamSan: 0, // số lần chân đã chạm sàn, cho tiếng bước
    hang: null, // chỗ thùng hàng đang bưng { truoc, cao }, u. null: bản khối rời, màn cảng dùng số cũ
    nhap: 0, // u, người đang nhô lên (dương) hay hụp xuống lúc lơ lửng, cho bóng dưới chân. Chỉ bản có xương
    coNPC: (id) => !mat && !!anh[HINH(id, 'tram')], // mất WebGL thì về hình 2D
    doNPC: (id) => doNPCs[id] ?? null,
    /** NPC đi lại trên trạm (GD-182), luôn là bản có xương. viec: [tên khung, giây] của việc đang làm. Trả tấm đã chép ra canvas riêng { anh, canh, x, y }, không đụng this.hinh của người chơi. */
    veNPC(g, cam, pl, time, { id, so, viec = null, yen = false, quayDau = 0 }) {
      if (mat || !anh[HINH(id, 'tram')]) return null;
      const n = npc.get(id) ?? npc.set(id, { luc: null, tam: makeCanvas(2, 2), dien: createDien(T) }).get(id);
      n.dongTac ??= createDongTac(T, n.dien);
      NUA = NUA_TRON;
      const canhMan = NUA * 2 * PX_U * cam.scale();
      const p = cam.toScreen(pl.x, pl.z, 0.5);
      const ra2 = { anh: n.tam, canh: canhMan, x: p.x - canhMan / 2, y: p.y - canhMan / 2 };
      const ti = g.getTransform?.().a ?? 1;
      if (g.canvas && (ra2.x > g.canvas.width / ti || ra2.y > g.canvas.height / ti || ra2.x + canhMan < 0 || ra2.y + canhMan < 0)) return null; // ngoài khung hình
      const px = Math.min(1024, Math.max(64, Math.ceil((canhMan * NET) / 32) * 32));
      // Dựng model đắt (GD-182): đi 20 lần mỗi giây, làm 12, nghỉ 8, đứng yên hẳn thì dùng lại hình cũ. Chỗ đứng vẫn theo từng khung.
      const di = Math.hypot(pl.vx, pl.vz) > 0.05;
      const khoa = [viec?.[0], quayDau.toFixed(1), pl.nhinX.toFixed(1), pl.nhinZ.toFixed(1), pl.faceX.toFixed(1), cam.yawDeg].join();
      if (di || khoa !== n.khoa) Object.assign(n, { khoa, doiLuc: time }); // vừa đổi dáng thì còn chuyển thêm một lúc
      const cach = di ? 1 / 20 : viec ? (viec[0].startsWith('lam') ? 1 / 12 : 1 / 8) : time - n.doiLuc < 0.8 ? 1 / 20 : Infinity;
      if (n.luc !== null && time - n.luc < cach && n.tam.width === px) { g.drawImage(n.tam, ra2.x, ra2.y, canhMan, canhMan); return ra2; }
      const dt = n.luc === null ? 0 : Math.min(0.15, Math.max(0, time - n.luc));
      n.luc = time;
      n.dang = tronDang(n.dang, dangCua(pl, time, { dung: true, yen, id }), dt);
      const kenh = n.dien.buoc(viec, dt);
      n.dongTac.dat(lay(id, 'tram', true), n.dang, pl, dt, { id, so, yen, viec: {}, kenh: { ...kenh, nhin: (kenh.nhin ?? 0) + quayDau } });
      const hinh = chup(id, 'tram', n.dang, { yawDeg: cam.yawDeg, pitchDeg: cam.pitchDeg, px, vien: (2.2 * px) / canhMan, da: true });
      if (n.tam.width !== px) n.tam.width = n.tam.height = px;
      const c = n.tam.getContext('2d');
      c.clearRect(0, 0, px, px);
      c.drawImage(hinh, 0, 0);
      g.drawImage(n.tam, ra2.x, ra2.y, canhMan, canhMan);
      return ra2;
    },
    // Trả false nếu lúc này không vẽ được.
    ve(g, cam, pl, time, { id = 'viet', bo = 'ngoai', dung = false, yen = false, alpha = 1, tay = 0, haiTay = true, viec = {}, so = null, sung = null } = {}) {
      if (mat) return false;
      const dt = lucCu === null ? 0 : Math.min(0.1, Math.max(0, time - lucCu));
      lucCu = time;
      dangCu = tronDang(dangCu, dangCua(pl, time, { dung, yen, tay, haiTay, viec, id }), dt);
      let dang = yen ? dangCu : congXung(dangCu, pl, viec, time);
      const da = !!(dungDa(id, bo) && (dung ? so : bo === 'ngoai'));
      if (da && !dung) dang = dangCu; // giật súng và trúng đòn do dong-tac-bay.mjs đẩy vào lò xo
      if (!da || dung) dongTacBay = null;
      if (da && (dung ? !dongTac : !dongTacBay)) dien = createDien(T);
      const dangDien = da ? chonDien(viec, pl, dung, time, yen || (sung && !dung) ? null : id) : null;
      const kenh = da ? dien.buoc(dangDien, dt, bienCua(id, dangDien)) : null;
      if (da && !dung) { dongTac = buoc = null; } else if (da) {
        dongTac ??= createDongTac(T, dien);
        dongTac.dat(lay(id, bo, true), dangCu, pl, dt, { id, so, tay, yen, viec, kenh });
        this.chamSan += dongTac.vuaCham;
        buoc = null;
      } else dongTac = null;
      if (da) { /* đặt trên xương */ } else if (dung && so) { // chân đặt sau cùng, không qua làm mượt, để không trượt
        buoc ??= createBuoc();
        dang = buoc.dat({ ...dang }, pl, lay(id, bo), dt, { id, so, tay, yen });
        this.chamSan += buoc.vuaCham;
        for (const ten of ['hongP', 'hongT', 'goiP', 'goiT']) dangCu[ten] = dang[ten]; // cất cánh thì đi tiếp từ dáng này
      } else buoc = null;
      // sung: { ma, dung, ban, giat, x, z } món đang cầm có bản 3D, đang dùng, vừa bắn, súng thụt về (u), hướng ngắm.
      const cam3d = sung && VU_KHI[sung.ma] && !dung ? { ...sung, goc: gocMat(sung.x, sung.z), ep: pl.dashing ? 1 : Math.min(1, Math.max(0, (Math.hypot(pl.vx, pl.vz) - 3.6) / 1.2)), trai: (!viec.giu || viec.giu === 'socket' || viec.giu === 'node') && !(viec.nhat > 0) && !viec.keo && pl.mode !== 'suffocating' && !canTrai(dangDien), ...(da && viec.khoan && { dung: true, khoan: muiKhoan(viec, yen) }) } : null;
      if (cam3d) { camSung ??= createCam(); dang = camSung.truoc(dang, cam3d, dt); } else camSung = null;
      if (da && !dung) { dongTacBay ??= createDongTacBay(T, dien); dongTacBay.dat(lay(id, bo, true), dang, pl, dt, { id, yen, viec, cam: camSung, kenh }); }
      this.nhap = dongTacBay?.nhap ?? 0;
      this.hang = dongTac?.hang ?? null;
      NUA = cam3d ? NUA_SUNG : NUA_TRON;
      const canhMan = NUA * 2 * PX_U * cam.scale();
      const px = Math.min(1024, Math.max(64, Math.ceil((canhMan * NET) / 32) * 32));
      const hinh = chup(id, bo, dang, { yawDeg: cam.yawDeg, pitchDeg: cam.pitchDeg, px, vien: (2.2 * px) / canhMan, ngat: pl.mode === 'suffocating' ? 0.45 : 0, sung: cam3d, da, thay: id === 'niamh' ? meshy?.dat(bo, pl, dt) : null });
      const p = cam.toScreen(pl.x, pl.z, 0.5);
      const cu = g.globalAlpha;
      g.globalAlpha = cu * alpha;
      g.drawImage(hinh, p.x - canhMan / 2, p.y - canhMan / 2, canhMan, canhMan);
      this.hinh = { anh: giuTam(hinh), canh: canhMan, x: p.x - canhMan / 2, y: p.y - canhMan / 2 }; // tấm vừa vẽ, vẽ đè ở khung sau nên ai cần giữ thì chép ra
      g.globalAlpha = cu;
      const m = lay(id, bo, da);
      const v = m.tay && m.khop.khuyuP.localToWorld(m.tay.clone()).project(ong);
      this.banTay = v && { x: v.x * NUA, y: -v.y * NUA };
      const nong = m.dangCam?.localToWorld(new T.Vector3(...VU_KHI[camSung.ma].nong)).project(ong);
      this.dauNong = nong ? { ma: camSung.ma, x: nong.x * NUA, y: -nong.y * NUA } : null;
      // Đáy vòi xả và điểm cách nó 1 đơn vị theo hướng phụt (-y của lưng), để khí đẩy ra đúng chỗ dù thân nghiêng.
      this.voi = m.voi.map((day) => [0, 1].map((xa) => { const q = m.khop.lung.localToWorld(new T.Vector3(day[0], day[1] - xa, day[2])).project(ong); return { x: q.x * NUA, y: -q.y * NUA }; }));
      return true;
    },
  };
}
