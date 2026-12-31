// Chỉ dẫn người mới (demo-d4.md mục 2 đến 4): mỗi lúc một câu, không khóa điều khiển, làm được rồi thì thôi.
// Chỉ đọc ctx. Bước đã học nằm ở ctx.game.flags.daHoc nên theo bản lưu.
import * as game from '../game/index.mjs';
import { CHU, CHU_MAY } from '../data/chi-dan.mjs';
import { daNeo, datCaiDat } from '../data/cai-dat.mjs';
import { penetration } from '../player/collision.mjs';
import { trongVien } from '../map/vien.mjs';

const GIAY_DOC = 8;    // câu chỉ để đọc
const GIAY_NHAY = 20;  // chưa làm thì đích nhấp nháy
const KHOAN = 'TOL-604';
const CHO_SAU_TRAN = 6; // giây sau khi hạ Scrapmaw, cho thân nó gục hết
const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** Hai vòng sáng của chuyến đầu: 12 u và 19 u từ cửa khí, theo hướng trống đầu tiên. */
export function vongSang(map) {
  const { x, z } = map.spawn;
  for (const do_ of [0, 15, -15, 30, -30, 45, -45, 60, -60]) {
    const a = (do_ * Math.PI) / 180;
    const [p, q] = [12, 19].map((r) => ({ x: x + Math.cos(a) * r, z: z + Math.sin(a) * r }));
    const trong = (v) => penetration(map, v.x, v.z, 1.8) <= 0 && (!map.rim?.vien || trongVien(map.rim.vien, v.x, v.z));
    if (trong(p) && trong(q)) return [p, q];
  }
  return [];
}

const ganNhat = (p, ds, r, dat = () => true) => ds.filter((v) => dat(v) && xa(p, v) <= r).sort((a, b) => xa(p, a) - xa(p, b))[0] ?? null;
const node = (kind, r) => (s) => ganNhat(s.p, s.map.nodes ?? [], r, (n) => !n.done && n.kind === kind);
const duSua = (s) => {
  const co = { ...s.g.storage.items };
  // Về trạm rồi thì đồ đã vào kho, Cargo của chuyến cũ không tính nữa.
  for (const m of (s.g.where === 'trip' && s.ctx.cargo?.stacks) || []) co[m.itemId] = (co[m.itemId] ?? 0) + m.qty;
  return !s.g.rooms.KH04 && game.kiemSua(s.ctx, 'KH04').inputs.every((i) => (co[i.itemId] ?? 0) >= i.qty);
};
const oxy = (s) => s.p.oxygen / s.p.oxygenMax;
const hanhLang = (s) => { const c = s.map.corridor; return { x: (c.minX + c.maxX) / 2, z: Math.max(c.minZ + 2, Math.min(c.maxZ - 2, s.p.z)), r: 2.5 }; };
const cacCho = (s) => s.map.chuyenDau.map((id) => s.map.nodes.find((n) => n.id === id));
// Đủ đồ sửa neo, và ở chuyến đầu thì đã mở hòm đầu để không bỏ qua bài khoan và bài mở hòm (map.md 2.4.1 mục 5).
const duVe = (s) => duSua(s) && (!s.map.chuyenDau || !!cacCho(s).find((n) => n.kind === 'Container')?.done);

/** T23: tay không thì vòng ở quầy có hàng, cầm hàng thì vòng chuyển sang dock của tàu đặt món đó. */
function vongCang(s) {
  const t = s.ctx.trade;
  const i = t.hand ? t.docks?.findIndex((d) => t.orders?.find((o) => o.id === d.ship?.orderId)?.key === t.hand) : t.counter?.findIndex(Boolean);
  const cho = t.layout?.[t.hand ? 'docks' : 'counter'][i];
  return cho ? { x: cho.x, z: cho.z, r: t.hand ? 1.6 : 1 } : null;
}

/** Dấu hướng chuyến đầu: chỗ chưa nhặt kế tiếp, hết đường thì chỗ sót gần nhất, đủ đồ hay nửa Oxy thì hành lang. */
function dauChuyenDau(s) {
  const ds = cacCho(s);
  const con = ds.filter((n) => !n.done);
  if (oxy(s) <= 0.5 && s.map.corridor) return null; // từ nửa Oxy chỉ còn dấu chỉ về (GD-208)
  if (s.map.corridor && (duVe(s) || !con.length)) return hanhLang(s);
  const xaNhat = ds.findLastIndex((n) => n.done);
  const n = con.find((v) => ds.indexOf(v) > xaNhat) ?? ganNhat(s.p, con, Infinity);
  return n ? { x: n.x, z: n.z, r: 1.2 } : null;
}
const bay = (s) => s.g.where === 'trip' && s.ctx.trip?.state === 'flying' && !s.man;
const ngoai = (s) => bay(s) && s.map.scene !== 'cinder';
const man = (...ds) => (s) => ds.includes(s.man);
const duDock = (s) => !!s.g.rooms.KH06 && !!s.g.rooms.KH07; // trước đó cảng chạy tạm một dock
const cang = (s) => s.g.where === 'port' && !s.man;
const NGHI = 2; // giây trống giữa hai câu (ux-ui.md 2.10 luật 7)

// Thứ tự là độ ưu tiên. khi: hiện được chưa. xong: học được rồi. giay: đọc đủ chừng này giây thì thôi. dich: chỗ cần nhìn tới.
// moiChuyen: nhắc lại ở mỗi chuyến, không vào bản lưu.
export const BUOC = [
  { id: 'tut.t63', canh: true, moiChuyen: true, giay: GIAY_DOC, khi: (s) => bay(s) && oxy(s) <= 0.25 },
  { id: 'tut.t62', canh: true, giay: GIAY_DOC, khi: (s) => bay(s) && oxy(s) <= 0.5 },
  { id: 'tut.t14', canh: true, khi: (s) => bay(s) && (s.g.day >= 2 || dangDanhBoss(s.ctx)) && (s.ctx.creatures ?? []).some((c) => c.attack?.phase === 'telegraph' && xa(c, s.p) < 7), xong: (s) => s.dem.ne > 0 },
  { id: 'tut.t39', khi: (s) => bay(s) && dangDanhBoss(s.ctx) && s.ctx.gear?.beam.state === 'slipping', xong: (s) => s.dem.giuLai > 0 || s.dem.thoat > 0 },
  { id: 'tut.t19', khi: (s) => bay(s) && dangDanhBoss(s.ctx) && s.ctx.gear?.beam.state === 'holding', xong: (s) => s.dem.bat > 0 || s.dem.chet > 0 },
  // Đứng cạnh đồ nhặt được thì nhường câu nhặt (tut.t07), nhặt được món đầu là thôi (GD-181).
  { id: 'tut.t04', bo: 60, khi: (s) => ngoai(s) && s.g.tripIndex === 1 && s.vong.length > 0 && !node('Loose', 4)(s), dich: (s) => ({ ...s.vong[0], r: 1.6, nho: true }), xong: (s) => s.dem.nhat > 0 || (ngoai(s) && s.vong.length > 0 && xa(s.p, s.vong[0]) < 1.6) },
  { id: 'tut.t08', khi: (s) => bay(s) && s.ctx.gear?.slots.includes(KHOAN) && !!s.quang, dich: (s) => s.quang, xong: (s) => s.dem.vo > 0,
    chu: (s) => (s.ctx.gear.slots[s.ctx.gear.active] === KHOAN ? 'tut.t08' : 'demo.drill'), phim: (s) => ({ slot: String(s.ctx.gear.slots.indexOf(KHOAN) + 1) }) },
  { id: 'tut.t38', khi: (s) => bay(s) && !!node('Container', 3.2)(s), dich: node('Container', 3.2), xong: (s) => s.dem.thung > 0 },
  { id: 'tut.t16', khi: (s) => bay(s) && !!s.buong, dich: (s) => s.buong, xong: (s) => !!s.ctx.tow?.attachedId },
  // GD-209: cờ do gear đặt lúc bắn trúng lần đầu (phao hay con vật).
  { id: 'tut.ban', khi: (s) => bay(s) && !!s.ctx.gear?.phao && xa(s.p, s.ctx.gear.phao) < 6, dich: (s) => ({ ...s.ctx.gear.phao, r: 1, nho: true }) },
  { id: 'tut.t07', khi: (s) => bay(s) && !!node('Loose', 4)(s), dich: node('Loose', 4), xong: (s) => s.dem.nhat > 0 },
  { id: 'tut.t11', giay: GIAY_DOC, khi: (s) => bay(s) && s.dem.nhat >= 3, xong: (s) => s.man === 'cargo' },
  { id: 'tut.t13', khi: (s) => bay(s) && !!s.moi, dich: (s) => s.moi, xong: (s) => !!s.g.flags.moiBat }, // con Driftmoth dạy bắt (combat-driftlife.md 45a)
  { id: 'tut.t09', khi: (s) => ngoai(s) && !!s.map.corridor && (duVe(s) || oxy(s) <= 0.5), dich: (s) => (oxy(s) <= 0.5 ? null : hanhLang(s)), xong: (s) => s.dem.ve > 0 },
  // Lần đầu quá 80 m ngoài Cinder (HUD-22). Đã hiện thì đọc đủ 8 giây dù quay lại gần.
  { id: 'tut.t68', giay: GIAY_DOC, khi: (s) => ngoai(s) && (xa(s.p, s.map.spawn) > 80 || s.lucBuoc['tut.t68'] > 0) },
  // phim ở đây là hai số cho thanh Oxy: mức hiện tại (làm tròn 20 vạch như HUD) và phần một lần Dash lấy đi.
  { id: 'tut.t31', giay: GIAY_DOC, khi: (s) => bay(s) && s.dem.dash > 0,
    phim: (s) => ({ oxy: Math.ceil(oxy(s) * 20 - 1e-6) / 20, mat: Math.max(0.05, (s.ctx.params?.['DashProfile.DashOxyCost'] ?? 0) / s.p.oxygenMax) }) },
  { id: 'tut.t60', giay: GIAY_DOC, khi: (s) => bay(s) && !!s.ctx.rimFlow?.active },
  { id: 'tut.t61', giay: GIAY_DOC, khi: (s) => ngoai(s) && !!s.ngach, dich: (s) => s.ngach },
  { id: 'tut.t15', khi: (s) => bay(s) && !!s.beacon, dich: (s) => s.beacon, xong: (s) => s.p.hold?.type === 'recall' },
  { id: 'tut.t06', giay: GIAY_DOC, khi: bay },
  // Ở màn trạm mục tiêu nằm bên trái, chỉ lúc bay mới ở góc phải, nên nhắc lúc bay.
  { id: 'tut.t02', giay: GIAY_DOC, sau: 'tut.t04', khi: bay },
  { id: 'tut.t67', giay: GIAY_DOC, khi: (s) => s.g.where === 'station' && s.man === 'tram' && s.g.day === 2 && s.g.phase === 'morning', xong: (s) => s.lucBuoc['tut.t67'] !== undefined && s.g.where !== 'station' }, // đồng hồ buổi (GD-178)
  { id: 'tut.t12', khi: (s) => man('tram', 'khoang')(s) && !s.g.rooms.KH04 && duSua(s), xong: (s) => s.g.rooms.KH04 },
  { id: 'tut.t01', khi: (s) => s.man === 'tram' && s.g.tripIndex === 0 && !s.g.rooms.KH04, xong: (s) => s.man === 'cuakhi' || s.g.tripIndex > 0 },
  { id: 'tut.t69', khi: (s) => s.man === 'tram' && s.g.oxy != null, xong: (s) => s.g.oxy == null }, // GD-211
  { id: 'tut.t32', giay: GIAY_DOC, khi: (s) => s.man === 'tram' && s.g.rooms.KH04 && (s.g.phase === 'morning' || s.g.phase === 'afternoon'), xong: (s) => s.man === 'bando' },
  { id: 'demo.run', giay: GIAY_DOC, khi: (s) => s.g.where === 'station' && s.man === 'tram' && !s.ctx.tram?.oBom, xong: (s) => !!s.ctx.input?.runHeld }, // GD-161. 'tram' là màn lúc đang đi trong trạm
  { id: 'tut.t03', khi: (s) => man('tram', 'cuakhi')(s) && s.g.tripIndex === 0 && !duSua(s), xong: (s) => s.g.tripIndex > 0 },
  { id: 'tut.t21', khi: (s) => man('menu')(s) && !duDock(s), xong: (s) => s.g.where === 'port' },
  { id: 'tut.t66', khi: (s) => man('menu')(s) && duDock(s), xong: (s) => s.g.where === 'port' },
  { id: 'tut.t22', giay: GIAY_DOC, khi: (s) => s.g.where === 'port' && !s.man && s.g.day > s.g.milestones?.['C1.8'] && // đơn đầu không hết giờ
     (s.ctx.trade?.docks ?? []).some((d) => d.ship?.state === 'waiting') },
  { id: 'tut.t23', khi: (s) => cang(s) && (!!s.ctx.trade?.counter?.some(Boolean) || !!s.ctx.trade?.hand), dich: vongCang, xong: (s) => s.ctx.trade?.stats?.done > 0 },
  { id: 'tut.t26', khi: (s) => man('baocao')(s) && duDock(s), xong: (s) => s.man !== 'baocao' && s.lucBuoc['tut.t26'] > 0 },
  // Tối đầu: Tikko chìa bình Oxy rồi đưa hình vẽ. Linh đã về thì không có hai câu này (cot-truyen.md, Bản lưu cũ).
  { id: 'tut.t64', giay: GIAY_DOC, khi: (s) => man('baocao')(s) && !duDock(s) && !s.g.milestones?.['C1.6'], xong: (s) => s.lucBuoc['tut.t64'] > 0 && (s.man !== 'baocao' || s.g.lastTrade?.oxy > 0) }, // mua rồi thì thôi mời
  // Tờ hình bay vào nút Sổ tay, nên đợi về trạm (màn báo cáo không có nút đó). Chưa giao được đơn thì chưa có hình.
  { id: 'tut.t65', giay: GIAY_DOC, khi: (s) => s.g.where === 'station' && s.man === 'tram' && s.g.milestones?.['C1.8'] && !s.g.milestones['C1.6'] },
];

/** Đang đánh Scrapmaw thì chỉ hiện chỉ dẫn của trận, câu khác chờ xong trận. */
export const dangDanhBoss = (ctx) => ctx.map?.scene === 'cinder' && ['p1', 'transition', 'p2'].includes(ctx.boss?.state);
const CUA_TRAN = new Set(['tut.t63', 'tut.t14', 'tut.t39', 'tut.t19']); // hết Oxy, né đòn, giữ Tether
// Bài của ngày đầu: ai đã giao đơn đầu (C1.8) thì đã làm qua, không nhắc lại.
const NHAP_MON = new Set(['01', '02', '03', '04', '06', '07', '08', '09', '11', '12', '21', '23', '31', '38'].map((n) => `tut.t${n}`).concat('demo.run', 'tut.ban'));

export function xongHinhTikko(ctx) {
  const g = ctx.game;
  if (!g.milestones?.['C1.8'] || g.flags.daHoc?.['tut.t65']) return;
  (g.flags.daHoc ??= {})['tut.t65'] = 1;
  game.ghiLuu(ctx);
}

/** Bộ nhớ của một lần mở trang. goi(manDangMo, giay, mayTinh) trả { ma, phim, canh, dich, nhay } hoặc null. giay là giờ thật, chạy cả khi đứng. */
export function createChiDan(ctx) {
  let dem = {};
  let chuyen = new Set(); // bước moiChuyen đã đọc trong chuyến này
  let luc = {}; // id -> tổng số giây đã hiện
  let cu = -1;
  let van = null; // ván (ctx.game) mà các biến trên đang nhớ
  let vong = null; // { map, ds }
  let beam = 'idle';
  let dang = null; // câu đang hiện
  let nghiDen = 0;
  let hetTran = 0;
  const them = (k) => { dem[k] = (dem[k] ?? 0) + 1; };
  const moi = () => { dem = { nhat: 0, vo: 0, thung: 0, bat: 0, chet: 0, giu: 0, giuLai: 0, thoat: 0, dash: 0, ne: 0, ve: 0 }; };
  const chuyenMoi = () => { moi(); chuyen = new Set(); dang = null; nghiDen = 0; hetTran = 0; };
  chuyenMoi();
  ctx.events.on('trip:start', chuyenMoi);
  ctx.events.on('node:done', ({ nodeId } = {}) => {
    const k = ctx.map?.nodes?.find((n) => n.id === nodeId)?.kind;
    them({ Loose: 'nhat', Node: 'vo', Container: 'thung' }[k] ?? 'khac');
  });
  ctx.events.on('creature:captured', () => them('bat'));
  ctx.events.on('creature:died', () => them('chet'));
  ctx.events.on('creature:held', ({ held } = {}) => { if (held) them('giu'); });
  ctx.events.on('player:dash', () => {
    them('dash');
    if ((ctx.creatures ?? []).some((c) => c.attack?.phase === 'telegraph' && xa(c, ctx.player) < 7)) them('ne');
  });
  ctx.events.on('trip:end', ({ state } = {}) => { if (state === 'extracted') them('ve'); });

  const daKeu = new Set();
  return {
    goi(manMo, giay, mayTinh = false, banDo = manMo === 'bando') {
      const g = ctx.game;
      // Không đếm giây đọc khi Kho, Bản đồ hay màn làm dừng trận che mất. Trừ báo cáo bán hàng: T64 đọc ngay trên màn đó.
      const che = banDo || manMo === 'cargo' || (!!ctx.debug?.paused && manMo !== 'baocao');
      const dt = cu < 0 || che ? 0 : Math.max(0, Math.min(0.5, giay - cu));
      cu = giay;
      if (!g || !ctx.map || !ctx.player) return null;
      // Ván mới, tải bản lưu, nhảy mốc bằng cheat đều thay ctx.game mà không tải lại trang: quên hết điều nhớ từ ván trước.
      if (van && g !== van) { chuyenMoi(); luc = {}; beam = 'idle'; vong = null; daKeu.clear(); }
      van = g;
      const hoc = (g.flags.daHoc ??= {});
      if (manMo === 'sotay') xongHinhTikko(ctx);
      if (g.rooms.KH04 && !daNeo()) datCaiDat({ daNeo: true });
      if (vong?.map !== ctx.map) vong = { map: ctx.map, ds: ctx.map.scene === 'cinder' ? [] : vongSang(ctx.map) };
      const nay = ctx.gear?.beam?.state ?? 'idle';
      if (beam === 'slipping' && nay === 'holding') them('giuLai');
      if (beam === 'slipping' && nay === 'idle') them('thoat');
      beam = nay;
      const p = ctx.player;
      const s = {
        ctx, g, p, map: ctx.map, man: manMo, dem, vong: vong.ds, lucBuoc: luc,
        quang: ganNhat(p, ctx.map.nodes ?? [], 5, (n) => !n.done && n.kind === 'Node' && n.contentId === 'SLV-102'),
        moi: (ctx.creatures ?? []).find((c) => c.moiBat),
        beacon: ganNhat(p, ctx.map.beacons ?? [], 7, (b) => b.active !== false),
        ngach: ganNhat(p, (ctx.map.pockets ?? []).filter((v) => v.open).flatMap((v) => v.mouths), 13),
        buong: ctx.tow?.attachedId ? null : ganNhat(p, ctx.tow?.pods ?? [], 4, (v) => !v.delivered),
      };
      let chon = null;
      const hieu = []; // bước không có câu: chỉ là dấu hiệu trong cảnh, hiện cùng lúc với câu đang nói
      if (dangDanhBoss(ctx)) hetTran = giay + CHO_SAU_TRAN;
      const tran = ctx.map.scene === 'cinder' && giay < hetTran;
      const quaNhapMon = !!g.milestones?.['C1.8'];
      for (const b of BUOC) {
        if (hoc[b.id] || chuyen.has(b.id) || (quaNhapMon && NHAP_MON.has(b.id))) continue;
        if (b.xong?.(s) && (!b.sau || hoc[b.sau])) { hoc[b.id] = 1; continue; }
        if (!((!tran || CUA_TRAN.has(b.id)) && (!b.sau || hoc[b.sau]) && b.khi(s))) continue;
        const ma = b.chu?.(s) ?? b.id;
        if (CHU[ma] || (mayTinh && CHU_MAY[ma])) { chon ??= b; continue; }
        if (b.id !== 'tut.t65' || !chon) luc[b.id] = (luc[b.id] ?? 0) + dt; // viền Sổ tay ẩn khi có câu thì chưa tính giờ
        if (luc[b.id] >= (b.giay ?? b.bo ?? Infinity)) {
          if (b.id === 'tut.t65') xongHinhTikko(ctx);
          else hoc[b.id] = 1;
        } else hieu.push({ b, ma });
      }
      // Chuyến đầu lúc nào cũng có dấu hướng, kể cả khi không còn câu nào để nói (ma null: không vẽ thanh).
      const dau = s.map.chuyenDau && ngoai(s) ? dauChuyenDau(s) : null;
      const dichHieu = hieu.find((h) => h.b.dich);
      const bayHinh = !g.flags.daBayHinh && hieu.some((h) => h.ma === 'tut.t65');
      if (bayHinh) {
        g.flags.daBayHinh = 1;
        game.ghiLuu(ctx);
      }
      const vongDich = (d) => (d ? { x: d.x, z: d.z, r: d.r ?? 1, ...(d.nho && { nho: true }) } : null);
      const khongCau = (dau || hieu.length) && {
        ma: null, canh: false, bayHinh, phim: Object.assign({}, ...hieu.map((h) => h.b.phim?.(s))), hieu: hieu.map((h) => h.ma),
        dich: vongDich(dichHieu?.b.dich(s) ?? dau), nhay: !!dichHieu && !dichHieu.b.giay && luc[dichHieu.b.id] > GIAY_NHAY,
      } || null;
      // Câu cũ vừa tắt thì nghỉ một nhịp, cảnh báo thì chen ngay.
      if (dang && chon?.id !== dang) { dang = null; nghiDen = giay + NGHI; }
      if (!chon || (!chon.canh && giay < nghiDen)) return khongCau;
      dang = chon.id;
      if (!daKeu.has(chon.id)) { daKeu.add(chon.id); ctx.events?.emit('ui:goiy', { id: chon.id }); } // gợi ý hiện lần đầu: có tiếng
      luc[chon.id] = (luc[chon.id] ?? 0) + dt;
      if (luc[chon.id] >= (chon.giay ?? chon.bo ?? Infinity)) {
        if (chon.moiChuyen) { chuyen.add(chon.id); luc[chon.id] = 0; } else hoc[chon.id] = 1;
        return khongCau;
      }
      return {
        ma: chon.chu?.(s) ?? chon.id, bayHinh, phim: { ...khongCau?.phim, ...chon.phim?.(s) }, canh: !!chon.canh, hieu: hieu.map((h) => h.ma),
        dich: chon.dich ? vongDich(chon.dich(s) ?? dau) : khongCau?.dich ?? null, nhay: chon.dich ? !chon.giay && luc[chon.id] > GIAY_NHAY : !!khongCau?.nhay,
      };
    },
  };
}
