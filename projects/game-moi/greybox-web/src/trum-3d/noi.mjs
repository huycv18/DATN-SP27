// Nối Scrapmaw 3D vào cảnh, main.mjs nạp sau Home. Thiếu WebGL, thiếu hình hay vẽ hỏng (khiHong) thì cảnh vẽ bản 2D.
import { giamChuyenDong, mucDen } from '../data/cai-dat.mjs';
import { daiTrongPhong } from '../render/tay.mjs';
import { NO } from './so.mjs';
import { CHET, ROI } from './bang-dong-tac-2.mjs';
import { taoScrapmaw } from './scrapmaw.mjs';

const VACH = ['N', 'E', 'S']; // ba tấm neo
const HOA_VAN = ['da', 'vo', 'loi', 'rang', 'khoang', 'voTrong', 'gan'];
const KIEU_TAM = ['_tam', '_broken', '_tam_cracked'];
const TRANH_TRU = 'tam-concept/D/CORE_phong_p1.webp';
const tranhTam = (v, kieu) => `tam-concept/D/BS-1_NEO-${v}${kieu}.webp`;
/** Mọi hình mẫu này cần. Lúc đóng gói gom.mjs dồn chúng vào anh/trum-3d.json và bật GOI_HINH. */
export const HINH = [TRANH_TRU, ...HOA_VAN.map((t) => `trum-3d/hv-${t}.webp`), ...KIEU_TAM.flatMap((k) => VACH.map((v) => tranhTam(v, k)))];
const GOI_HINH = false;
const TRU = { px: 162, len: 111.7 }; // CORE_phong_p1: px mỗi u, chân đế cách mép dưới bao nhiêu px
const TAM = { len: { S: 9.7 }, lenVo: { S: 12.5 }, chung: 1.7, chungVo: 2.2 }; // ba tấm neo, 108 px mỗi u

export async function noiTrum3D({ ctx, makeCanvas, khiHong }) {
  const goi = GOI_HINH ? await fetch('anh/trum-3d.json').then((r) => { if (!r.ok) throw new Error(`thiếu hình (${r.status})`); return r.json(); }) : {};
  const tai = async (ten) => { const im = new Image(); im.src = goi[ten] ?? `anh/${ten}`; await im.decode(); return im; };
  const [tru, hv, tam, vo, nut] = await Promise.all([
    tai(TRANH_TRU),
    Promise.all(HOA_VAN.map(async (t) => [t, await tai(`trum-3d/hv-${t}.webp`)])).then(Object.fromEntries),
    ...KIEU_TAM.map((duoi) => Promise.all(VACH.map(async (t) => [`NEO-${t}`, await tai(tranhTam(t, duoi))])).then(Object.fromEntries)),
  ]);
  const dat = (k, cam, im, x, z, px, len) => { const p = cam.toScreen(x, z, 0); const t = (108 * cam.scale()) / px; k.drawImage(im, p.x - (im.width * t) / 2, p.y + (len - im.height) * t, im.width * t, im.height * t); };
  const truoc = (z) => z < ctx.boss.z - 3; // vách gần camera nhất
  const tamNeo = (k, cam, kieu, x, z, tile) => { // tile: phần máu còn lại, 0 là vỡ
    const v = tile <= 0;
    dat(k, cam, (v ? vo : tile <= 0.5 ? nut : tam)[`NEO-${kieu}`], x, z, 108, v ? TAM.lenVo[kieu] ?? TAM.chungVo : TAM.len[kieu] ?? TAM.chung);
  };
  let [trum, cua, cu, serial, donCu] = [null, null, null, 0, null];
  let dangDanh = false; // đã vẽ con vật còn sống trong trận này: chết thì vẽ tiếp thành xác. Vào phòng lúc nó đã chết sẵn thì dùng tranh xác
  let roiLuc = null; // giây neo cuối vỡ
  let chetLuc = null; // giây trùm chết, theo đồng hồ của hiệu ứng (trễ thêm lúc chậm thời gian)
  const giay = () => ctx.tick * 0.02;
  const giayVe = () => giay() - (ctx.phim?.tre?.() ?? 0);
  const quanTru = () => ['idle', 'p1'].includes(ctx.boss?.state) || (ctx.boss?.state === 'transition' && (roiLuc === null || giay() - roiLuc < ROI.roiTru));
  // Shader hỏng thì three.js im lặng vẽ ra khoảng trống. Có chương trình mới thì nửa giây sau hỏi lại card, hỏi ngay sẽ khựng khung.
  let [soCT, hoiSau] = [0, 0];
  const soatShader = (gl) => {
    const ds = gl.info.programs;
    if (ds.length !== soCT) { soCT = ds.length; hoiSau = 30; return; }
    if (!hoiSau || --hoiSau) return;
    const g = gl.getContext();
    if (!g.isContextLost() && ds.some((p) => !g.getProgramParameter(p.program, g.LINK_STATUS))) throw new Error('card đồ họa không dựng được shader');
  };
  const dungTrum = (nv) => { trum = taoScrapmaw(nv.doNghe, makeCanvas, hv); cua = nv; soCT = 0; };
  const san = ctx.render.nhanVat;
  if (san && !san.mat) { dungTrum(san); await Promise.race([trum.dungSan(), new Promise((r) => { setTimeout(r, 4000); })]); } // card trả lời chậm thì khỏi chờ, gặp trùm mới dựng nốt
  let vach = null; // chỗ Scrapmaw vừa húc
  ctx.events.on('boss:vach', (e) => { vach = e; });
  return {
    get trum() { return trum; },
    hoatDong() {
      const nv = ctx.render.nhanVat;
      if (!nv || nv.mat || !ctx.boss || (ctx.boss.state === 'dead' && !dangDanh)) { cu = null; dangDanh = false; return false; }
      dangDanh = true;
      chetLuc = ctx.boss.state === 'dead' ? chetLuc ?? giayVe() : null;
      if (cua !== nv) { // WebGL vừa dựng lại thì dựng lại con vật
        try { dungTrum(nv); } catch (err) { dangDanh = false; khiHong(err); return false; }
      }
      return true;
    },
    /** Khung vừa rồi trùm có được vẽ bằng mẫu 3D không. */
    get dangVe() { return dangDanh; },
    truoc: (c) => truoc(c.z),
    /** Thân còn quấn trụ: con vật tự vẽ trụ để hai bên che nhau đúng, cảnh đừng vẽ. */
    get giuTru() { return quanTru(); },
    /** Vừa chết, lõi còn trong ngực hoặc mảnh vỡ còn đang bung: đồ rơi đã có dưới sàn nhưng chưa được vẽ, kẻo thấy hai viên. */
    get conLoi() { return chetLuc !== null && giayVe() - chetLuc < CHET.loiSan; },
    cheNguoi: (cam, pl, probes) => !!trum?.cheNguoi(cam, ctx.boss, pl, probes),
    /** Tâm pha lê đang lộ { x, z, h }, null là vỏ khép. */
    get loi() { const c = trum?.khoi.choLoi; return c && ctx.boss ? { x: ctx.boss.x + c[0], z: ctx.boss.z + c[2], h: c[1] } : null; },
    veTam(g, cam, c) { const rung = trum?.dang?.rungTam ?? 0; tamNeo(g, cam, c.id.slice(-1), c.x + rung, c.z + rung, c.hp / c.maxHp); },
    ve(g, cam, pl, time) {
      const b = ctx.boss;
      const con = ctx.creatures.filter((c) => c.groupId === b.id);
      const than = con.find((c) => c.part === 'body');
      const don = than?.attack ?? null;
      if (don && (!donCu || donCu.name !== don.name || (don.phase === 'telegraph' && (donCu.phase !== 'telegraph' || don.t < donCu.t)))) serial += 1;
      donCu = don && { name: don.name, phase: don.phase, t: don.t };
      const phong = ctx.map.zones?.find((v) => b.x >= v.minX && b.x <= v.maxX && b.z >= v.minZ && b.z <= v.maxZ);
      const neo = Object.fromEntries(con.filter((c) => c.part === 'anchor').map((c) => [c.id.slice(b.id.length + 1), c]));
      if (b.state !== 'transition') roiLuc = null; else roiLuc ??= time;
      const dt = cu === null ? 0 : Math.max(0, Math.min(0.1, time - cu));
      cu = cu === null || time < cu - 1 ? time : Math.max(cu, time); // nội suy khung có thể lùi giờ một chút, đừng cộng dồn hai lần
      const hinh = cua.hinh;
      trum.khoi.den = ctx.render.anhSang !== false && mucDen(); // máy tắt đèn thì da không phải bù ánh trụ
      try { soatShader(cua.doNghe.gl); trum.ve(g, cam, b, {
        dangQuay: ctx.phim?.dang() === 'P3',
        giuDo: ctx.phim?.dang() === 'P3' && ctx.phim.toiNoi?.() === false, // camera còn đang lia tới
        vach, roi: roiLuc === null ? null : time - roiLuc,
        don, serial, faceDeg: than?.faceDeg ?? 0, mauThan: than?.hp ?? null, mau: Object.fromEntries(Object.entries(neo).map(([id, c]) => [id, c.hp])), player: pl, time, dt, giam: giamChuyenDong(),
        D: (goc, dx = 0) => daiTrongPhong(b.state === 'p2' ? 14 : 12, phong, b.x + dx, b.z, goc),
        nguoi: hinh && { x: pl.x, z: pl.z, hinh },
        tru: (k) => quanTru() && dat(k, cam, tru, b.x, b.z, TRU.px / NO, TRU.len),
        tam: (k, n) => { if (!truoc(n.z) && !n.broken) { const c = neo[n.id]; tamNeo(k, cam, n.id.slice(4), n.x, n.z, c ? c.hp / c.maxHp : 1); } }, // tấm vỡ thì cảnh đã vẽ
      }); } catch (err) { khiHong(err); } // khung này thiếu trùm, khung sau vẽ bản 2D
    },
  };
}
