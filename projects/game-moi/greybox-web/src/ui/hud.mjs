// UI-30 HUD ngoài không gian (ux-ui.md 2.6). DOM đè lên cảnh, không nhận chuột.
// Vòng bắt, vòng giữ và lời nhắc cạnh người vẽ trên canvas, không ở đây.
//   moHinhHudUi(ctx, trang, giay, nho) -> mô hình | null   (null: không phải lúc bay)
//   capNhatHud(ctx, trang, giay)        gọi mỗi khung hình từ src/tools/ve.mjs
import { el, thanh, oTrangBi } from './bo.mjs';
import { lopChung } from './lop.mjs';
import { moHinhHud, doNhay, khungBanDo } from '../tools/logic.mjs';
import { tenVat } from '../game/index.mjs';

export const id = 'hud';
export const hud = true;

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const CANH_BAO = { 50: 'Oxy còn một nửa', 25: 'Oxy thấp', 10: 'Oxy nguy cấp' };
const KHU = { Near: 'Vành đai ngoài, khu Gần', Mid: 'Vành đai ngoài, khu Giữa', Far: 'Vành đai ngoài, khu Xa' };
const GIAY_KHU = 2;    // HUD-11
const GIAY_NHAT = 3;
const DONG_NHAT = 3;   // HUD-09: tối đa 3 dòng, gộp loại

function tenKhu(ctx) {
  const p = ctx.player;
  const z = (ctx.map?.zones ?? []).find((o) => p.x >= o.minX && p.x < o.maxX && p.z >= (o.minZ ?? -Infinity) && p.z < (o.maxZ ?? Infinity));
  return z ? KHU[z.id] ?? z.name ?? null : null;
}

// Đồ trong túi gộp theo loại, để biết vừa nhặt thêm gì.
function trongTui(ctx) {
  const ra = {};
  const them = (khoa, ten, n, kg) => {
    const o = ra[khoa] ?? (ra[khoa] = { ten, n: 0, kg: 0 });
    o.n += n;
    o.kg += kg;
  };
  for (const s of ctx.cargo?.stacks ?? []) if (s.qty > 0) them(s.itemId, ctx.c1 ? tenVat(ctx, s.itemId) : s.itemId, s.qty, s.qty * s.unitKg);
  // Mẫu bắt được đã có thẻ HUD-20, không báo lại ở đây.
  return ra;
}

export function moHinhHudUi(ctx, trang = {}, giay = 0, nho = {}) {
  if (ctx.game && ctx.game.where !== 'trip') return null;
  const h = moHinhHud(ctx);
  if (!h) return null;

  const khu = tenKhu(ctx);
  if (khu !== nho.khu) { nho.khu = khu; nho.lucKhu = giay; }
  const tui = trongTui(ctx);
  if (nho.tui) {
    for (const [khoa, o] of Object.entries(tui)) {
      const them = o.n - (nho.tui[khoa]?.n ?? 0);
      if (them <= 0) continue;
      const cu = (nho.nhat ?? []).find((d) => d.khoa === khoa);
      const n = (cu?.n ?? 0) + them;
      const kg = (cu?.kg ?? 0) + o.kg - (nho.tui[khoa]?.kg ?? 0);
      nho.nhat = [...(nho.nhat ?? []).filter((d) => d.khoa !== khoa), { khoa, ten: o.ten, n, kg, luc: giay }].slice(-DONG_NHAT);
    }
  }
  nho.tui = tui;
  nho.nhat = (nho.nhat ?? []).filter((d) => giay - d.luc < GIAY_NHAT);

  const binhConHoi = ctx.player.bottleLeft ?? null;
  const k = ctx.data?.MapDisplay ? khungBanDo(ctx, 'minimap') : null;
  return {
    oxy: h.oxy, oxyMax: h.oxyMax,
    muc: h.muc, canhBao: CANH_BAO[h.muc] ?? null,
    nhay: Math.round(doNhay(h.muc, giay - (trang.lucCham ?? -99), ctx.params) * 10) / 10,
    haoNhanh: !!ctx.tow?.attachedId || (ctx.params['EnvironmentProfile.BaseOxyMultiplier'] ?? 1) > 1,
    binh: h.binh > 0 ? `Bình x${h.binh} (giữ G)` : null,
    hoi: h.binh > 0 && binhConHoi !== null ? (binhConHoi > 0.5 ? `Còn hồi được ${Math.floor(binhConHoi)} Oxy` : 'Đã hồi tối đa chuyến này') : null,
    kg: h.kg, kgMax: h.kgMax ?? null,
    day: h.kgMax > 0 && h.kg >= h.kgMax - 1e-6,
    thieuDash: h.thieuDash,
    dong: h.buong,
    ngay: h.choi?.ngay ?? null,
    mucTieu: h.choi?.nhiemVu ?? null,
    o: h.choi?.o ?? null,
    baoLoi: h.choi?.baoLoi ?? null,
    nhan: trang.nhan && giay - trang.lucNhan < 2.5 ? trang.nhan : null,
    ria: h.ria ?? null,
    khu: khu && giay - nho.lucKhu < GIAY_KHU ? khu : null,
    nhat: nho.nhat.map((d) => `+${d.n} ${d.ten} (${so(d.kg)} kg)`),
    ketThuc: h.ketThuc && !h.choi ? h.ketThuc : null,
    banDo: !!trang.banDoMo,
    canh: k ? { y: Math.round(k.y + k.h) } : null,
  };
}

const chu = (e, v) => {
  const s = v ?? '';
  if (e.textContent !== s) e.textContent = s;
  e.hidden = !s;
};

/** Dựng một lần, e.capNhat(mo) chỉ đổi chữ và bề rộng thanh. */
export function taoHud() {
  const canhBao = el('div', 'ui-hud-the canh-bao ui-hud-canh');
  const oxy = thanh({ nhan: 'Oxy', giaTri: 0, toiDa: 1, mau: 'oxy' });
  const hao = el('div', 'thieu', 'Hao nhanh');
  const binh = el('div');
  const hoi = el('div', 'phu');
  const cargo = thanh({ nhan: 'Cargo', giaTri: 0, toiDa: 1 });
  const dash = el('div', 'thieu', '✕ Không đủ Oxy để Dash');
  const dong = el('div', 'ui-hud-dong');
  const theBinh = el('div', 'ui-hud-the ui-hud-binh', [binh, hoi]);
  const theCargo = el('div', 'ui-hud-the kg', cargo);
  const trai = el('div', 'ui-hud-trai', [el('div', 'ui-hud-the', [oxy, hao]), theCargo, dash, dong]);

  const ngay = el('div', 'phu');
  const mucTieu = el('div');
  const theMucTieu = el('div', 'ui-hud-the', [ngay, mucTieu]);
  const ria = el('div', 'phu');
  const riaCanh = el('div', 'thieu');
  const phai = el('div', 'ui-hud-phai', [theMucTieu, ria, riaCanh]);

  const khu = el('div', 'ui-hud-the');
  const cuon = el('div', 'ui-hud-the amber');
  const giua = el('div', 'ui-hud-giua', [khu, cuon]);

  const bao = el('div', 'ui-hud-the amber');
  const nhan = el('div', 'ui-hud-the');
  const o = el('div', 'ui-hud-o');
  const duoi = el('div', 'ui-hud-duoi', [nhan, bao, o]);

  const nhat = el('div', 'ui-hud-nhat');
  const vien = el('div', 'ui-hud-vien');
  const ket = el('div', 'ui-hud-ket');
  const goc = el('div', 'ui-hud-man', [vien, canhBao, theBinh, trai, phai, giua, duoi, nhat, ket]);
  let oCu = '';
  let dongCu = '';
  let nhatCu = '';

  goc.capNhat = (mo) => {
    goc.hidden = !mo;
    if (!mo) return;
    chu(canhBao, mo.canhBao && `▲ ${mo.canhBao}`);
    canhBao.classList.toggle('gap', mo.muc === 10);
    vien.hidden = !(mo.muc && mo.nhay > 0) && mo.muc !== 10;
    vien.style.opacity = String(mo.muc === 10 ? Math.max(0.5, mo.nhay) : mo.nhay);
    vien.classList.toggle('gap', mo.muc === 10);
    oxy.capNhat(mo.oxy, mo.oxyMax, `${mo.oxy}/${mo.oxyMax}`);
    oxy.classList.toggle('thieu-dash', !!mo.thieuDash);
    hao.hidden = !mo.haoNhanh;
    chu(binh, mo.binh);
    chu(hoi, mo.hoi);
    theBinh.hidden = !mo.binh;
    theCargo.hidden = mo.kgMax === null;
    if (mo.kgMax !== null) cargo.capNhat(mo.kg, mo.kgMax, `${so(mo.kg)}/${so(mo.kgMax)} kg${mo.day ? ' - Đầy' : ''}`);
    dash.hidden = !mo.thieuDash;
    const d = mo.dong.join('\n');
    if (d !== dongCu) { dongCu = d; dong.replaceChildren(...mo.dong.map((s) => el('div', 'ui-hud-the amber', s))); }

    // Minimap bị World Map che thì cột phải ẩn theo.
    phai.hidden = mo.banDo;
    if (mo.canh) phai.style.top = `${mo.canh.y + 16}px`;
    theMucTieu.hidden = !mo.mucTieu;
    chu(ngay, mo.ngay);
    chu(mucTieu, mo.mucTieu && `Mục tiêu: ${mo.mucTieu}`);
    chu(ria, mo.ria?.chu);
    chu(riaCanh, mo.ria?.canhBao);
    chu(cuon, mo.ria?.cuon);
    chu(khu, mo.khu);

    chu(bao, mo.baoLoi);
    chu(nhan, mo.nhan);
    const chuoiO = JSON.stringify(mo.o);
    if (chuoiO !== oCu) {
      oCu = chuoiO;
      o.replaceChildren(...(mo.o ?? []).map((s) => oTrangBi({ phim: s.so, ten: s.ten, dan: s.dan, dangCam: s.dung })));
    }
    const n = mo.nhat.join('\n');
    if (n !== nhatCu) { nhatCu = n; nhat.replaceChildren(...mo.nhat.map((s) => el('div', 'ui-hud-the', s))); }
    nhat.hidden = mo.banDo;
    ket.hidden = !mo.ketThuc;
    if (mo.ketThuc && ket.dataset.chu !== mo.ketThuc) {
      ket.dataset.chu = mo.ketThuc;
      ket.replaceChildren(el('h2', null, mo.ketThuc), el('div', null, 'R làm chuyến mới. F8 để tải file số đo'));
    }
  };
  return goc;
}

export function dung(mo) {
  const e = taoHud();
  e.capNhat(mo);
  return e;
}

const noi = new WeakMap(); // ctx -> { e, nho, goiKhungNay }

/** Trả false khi không có DOM (test) thì không làm gì. */
export function capNhatHud(ctx, trang, giay) {
  if (typeof document === 'undefined' || !ctx.render?.canvas) return false;
  let s = noi.get(ctx);
  if (!s) {
    s = { e: taoHud(), nho: {}, goi: false };
    noi.set(ctx, s);
    lopChung(ctx.render.canvas).hud.append(s.e);
    // veHud không được gọi (ở cảng, đang che màn để hỏi hướng) thì HUD ẩn theo.
    ctx.render.addOverlay(() => {
      if (!s.goi) s.e.hidden = true;
      s.goi = false;
    });
    ctx.events.on('trip:start', () => { s.nho = {}; });
  }
  s.goi = true;
  s.e.capNhat(moHinhHudUi(ctx, trang, giay, s.nho));
  return true;
}

// Dữ liệu giả cho xem-ui.html.
const GOC = {
  oxy: 287, oxyMax: 330, muc: 0, canhBao: null, nhay: 0, haoNhanh: false, binh: null, hoi: null, kg: 0, kgMax: 30, day: false,
  thieuDash: false, dong: [], ngay: 'Ngày 2, sáng', mucTieu: 'Sửa Khoang neo', baoLoi: null, nhan: null, ria: { chu: 'Rìa: mở (F4)', canhBao: null },
  khu: null, nhat: [], ketThuc: null, banDo: false, canh: { y: 356 },
  o: [
    { so: 1, ten: 'Plasma Tether', dung: true, dan: null }, { so: 2, ten: 'Drill', dung: false, dan: null },
    { so: 3, ten: null, dung: false, dan: null }, { so: 4, ten: null, dung: false, dan: null },
  ],
};
export const mau = {
  'Đầu chuyến': { ...GOC, khu: KHU.Near },
  'Đầy đủ': {
    ...GOC, oxy: 82, muc: 25, canhBao: CANH_BAO[25], nhay: 0.8, haoNhanh: true, binh: 'Bình x2 (giữ G)', hoi: 'Còn hồi được 110 Oxy',
    kg: 18.4, thieuDash: true, dong: ['Đang kéo buồng: tốc độ x0,6, Oxy x1,5, không Dash', 'Buồng đã đưa về B1: 1/3'],
    mucTieu: 'Lắp động cơ, còn thiếu: Lõi đẩy 0/1, Van tiết lưu 1/2, Tấm thép nén 4/8', baoLoi: 'chưa đủ yếu', nhan: 'Đã đánh dấu: bắt đầu về',
    ria: { chu: 'Rìa: mở (F4)', canhBao: 'Bay nhanh: có thể vượt rìa', cuon: 'Tới rìa: đang bị cuốn vào' },
    nhat: ['+3 Mảnh vỏ Cradle (1,5 kg)', '+1 Quặng sắt thiên thạch (1,2 kg)', '+2 Dây cáp đứt (0,8 kg)'],
    o: [
      { so: 1, ten: 'Plasma Tether', dung: false, dan: null }, { so: 2, ten: 'Stasis Gun', dung: false, dan: 0 },
      { so: 3, ten: 'Plasma Rifle', dung: true, dan: 24 }, { so: 4, ten: 'Salvage Cutter', dung: false, dan: null },
    ],
  },
  'Nguy cấp, túi đầy': { ...GOC, oxy: 21, muc: 10, canhBao: CANH_BAO[10], nhay: 1, kg: 30, day: true },
  'Bay thử, hết chuyến': { ...GOC, o: null, ngay: null, mucTieu: null, kgMax: null, oxy: 0, muc: 10, canhBao: CANH_BAO[10], ketThuc: 'Hết Oxy. Chuyến thất bại' },
};
