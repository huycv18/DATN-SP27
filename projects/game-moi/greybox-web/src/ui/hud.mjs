// UI-30 HUD ngoài không gian (ux-ui.md 2.6). DOM đè lên cảnh, không nhận chuột.
// Vòng bắt, vòng giữ và lời nhắc cạnh người vẽ trên canvas, không ở đây.
//   moHinhHudUi(ctx, trang, giay, nho) -> mô hình | null   (null: không phải lúc bay)
//   capNhatHud(ctx, trang, giay)        gọi mỗi khung hình từ src/tools/ve.mjs
import { choCua } from '../player/cua-tron.mjs';
import { el, hinhDungCu, phim } from './bo.mjs';
import { hinhVat } from './hinh-vat.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { lopChung } from './lop.mjs';
import { moHinhHud, doNhay, khungBanDo } from '../tools/logic.mjs';
import { tenVat } from '../game/index.mjs';
import { khuTai } from '../map/vien.mjs';
import { heSoHao } from '../player/oxy.mjs';

export const id = 'hud';
export const hud = true;

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const CANH_BAO = { 25: 'Oxy thấp', 10: 'Sắp hết Oxy' }; // 50%: chỉ có dấu tam giác và cột sọc
const KHU = { Near: 'Vành đai ngoài, khu Gần', Mid: 'Vành đai ngoài, khu Giữa', Far: 'Vành đai ngoài, khu Xa' };
const GIAY_KHU = 2;    // HUD-11
const GIAY_NHAT = 3;
const GIAY_CARGO = 3;  // kg vừa đổi thì mở thanh Cargo
const GIAY_MUC_TIEU = 6;
const GIAY_TEN = 2;    // đổi ô thì hiện tên trang bị
const GIAY_NGHI = 4;   // lâu không đổi ô, không bắn thì dải ô mờ đi
const DONG_NHAT = 3;   // HUD-09: tối đa 3 dòng, gộp loại
const GAN_DAY = 0.9;   // Cargo từ mức này thì gắn nhãn "Gần đầy"
const SO_DOT = 20;     // cột Oxy, mỗi vạch 5%, cao 16 px
const loaiDungCu = (ten) => (!ten ? 'trong' : /Tether/.test(ten) ? 'tether' : /Drill/.test(ten) ? 'drill' : /Stasis/.test(ten) ? 'stasis' : null);

function tenKhu(ctx) {
  const p = ctx.player;
  const z = khuTai(ctx.map, p.x, p.z);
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

// World Map chiếm gần hết màn: chỉ còn Oxy và cảnh báo Oxy, thu gọn vào lề trái.
const chiOxy = (mo) => (!mo.banDo ? mo : {
  ...mo,
  o: null, moCargo: false, moTen: false, moMucTieu: false, nghi: false, kg: null, kgMax: null, day: false, khu: null, binh: null, hoi: null, thieuDash: false, dong: [], nhat: [], ketThuc: null,
  met: null, nhan: null, baoLoi: null, ria: null, ngay: null, mucTieu: null, canh: null, khungMap: null,
});

// Tối đa ba thông báo một lúc (GDM 2026-12-24), việc gấp đứng trước. Oxy, Cargo, bình, ô dụng cụ là phần cố định, không tính.
const BAO = [['canhBao', null], ['thieuDash', false], ['baoLoi', null], ['ria', null], ['dong', []], ['nhat', []], ['nhan', null], ['khu', null], ['moMucTieu', false]];
const TOI_DA_BAO = 3;
function chonBao(mo) {
  let con = TOI_DA_BAO;
  const co = (k, v) => (k === 'ria' ? !!(v?.canhBao || v?.cuon) : Array.isArray(v) ? v.length > 0 : !!v);
  const bo = {};
  for (const [k, trong] of BAO) if (co(k, mo[k]) && con-- <= 0) bo[k] = trong;
  return { ...mo, ...bo };
}

export function moHinhHudUi(ctx, trang = {}, giay = 0, nho = {}) {
  if (ctx.game && ctx.game.where !== 'trip') return null;
  const h = moHinhHud(ctx);
  if (!h) return null;

  const khu = tenKhu(ctx);
  if (khu !== nho.khu) { nho.khu = khu; nho.lucKhu = giay; }
  // GD-208: quanh cửa tròn hay đang chìm thì thẻ khu chờ, khỏi đè miệng giếng.
  const tamCua = ctx.player && choCua(ctx);
  const veCua = !!tamCua && (ctx.cua?.chim > 0 || Math.hypot(ctx.player.x - tamCua.x, ctx.player.z - tamCua.z) <= ctx.params['ExtractionProfile.DoorLeanRange']);
  if (veCua && giay - nho.lucKhu < GIAY_KHU) nho.lucKhu = giay;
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

  // Mỗi thứ chỉ bật lên một lúc sau khi đổi. Khung đầu tiên coi như vừa đổi, để người chơi thấy đủ một lượt.
  const doi = (khoa, v) => { if (nho[khoa]?.v !== v) nho[khoa] = { v, luc: giay }; return giay - nho[khoa].luc; };
  const tuKg = doi('kg', h.kg);
  const tuMucTieu = Math.min(doi('mucTieu', h.choi?.nhiemVu ?? null), tuKg);
  const tuO = doi('oDung', h.choi?.o?.findIndex((s) => s.dung) ?? null);
  if (ctx.input?.fireHeld) nho.ban = giay;
  const day = h.kgMax > 0 && h.kg >= h.kgMax - 1e-6;

  const binhConHoi = ctx.player.bottleLeft ?? null;
  const k = ctx.data?.MapDisplay ? khungBanDo(ctx, 'minimap') : null;
  const nguong = ctx.c1?.so.OxygenHudRule?.c1; // dấu theo tổng hệ số hao (HUD-22)
  const hao = heSoHao(ctx) + 1e-9;
  const dau = !nguong || hao < nguong.OneMarkMultiplier ? '' : hao < nguong.TwoMarkMultiplier ? '›' : '››';
  const cua = ctx.map.scene === 'cinder' ? null : ctx.map.spawn;
  const xa = cua ? `${Math.round(Math.hypot(ctx.player.x - cua.x, ctx.player.z - cua.z))} m` : '';
  const met = [xa, dau].filter(Boolean).join(' ');
  return chonBao(chiOxy({
    oxy: h.oxy, oxyMax: h.oxyMax,
    muc: h.muc, canhBao: CANH_BAO[h.muc] ?? null,
    nhay: Math.round(doNhay(h.muc, giay - (trang.lucCham ?? -99), ctx.params) * 10) / 10,
    haoNhanh: !!dau, met,
    binh: h.binh > 0 ? `Bình x${h.binh} (giữ G)` : null,
    hoi: h.binh > 0 && binhConHoi !== null ? (binhConHoi > 0.5 ? `Còn hồi được ${Math.floor(binhConHoi)} Oxy` : 'Đã hồi tối đa chuyến này') : null,
    kg: h.kg, kgMax: h.kgMax ?? null,
    day,
    moCargo: day || tuKg < GIAY_CARGO,
    moTen: tuO < GIAY_TEN,
    moMucTieu: tuMucTieu < GIAY_MUC_TIEU,
    nghi: Math.min(tuO, giay - (nho.ban ?? -99)) >= GIAY_NGHI,
    thieuDash: h.thieuDash,
    dong: h.buong,
    ngay: h.choi?.ngay ?? null,
    mucTieu: h.choi?.nhiemVu ?? null,
    o: h.choi?.o ?? null,
    baoLoi: h.choi?.baoLoi ?? null,
    nhan: trang.nhan && giay - trang.lucNhan < 2.5 ? trang.nhan : null,
    ria: h.ria ?? null,
    khu: khu && !veCua && giay - nho.lucKhu < GIAY_KHU ? khu : null,
    nhat: nho.nhat.map((d) => `+${d.n} ${d.ten} (${so(d.kg)} kg)`),
    ketThuc: h.ketThuc && !h.choi ? h.ketThuc : null,
    banDo: !!trang.banDoMo,
    canh: k ? { y: Math.round(k.y + k.h) } : null,
    khungMap: k ? { x: Math.round(k.x), y: Math.round(k.y), w: Math.round(k.w), h: Math.round(k.h) } : null,
  }));
}

const chu = (e, v) => {
  const s = v ?? '';
  if (e.textContent !== s) e.textContent = s;
  e.hidden = !s;
};

/** Dựng một lần, e.capNhat(mo) chỉ đổi chữ và độ đầy. */
export function taoHud() {
  const vien = el('div', 'ui-hud-vien');
  const goc4 = el('div', 'ui-hud-goc nhip', [el('i'), el('i'), el('i'), el('i')]);

  const khi = el('i');
  const cot = el('div', 'ui-hud-cot', [khi, el('i')]);

  const dauBao = el('i');
  const chuBao = el('span');
  const canhBao = el('div', 'ui-hud-the ui-hud-canh ui-tam', [dauBao, chuBao]);
  const dash = el('div', 'ui-hud-the ui-tam thieu', '✕ Không đủ Oxy để Dash');
  const binh = el('div');
  const hoi = el('div', 'phu');
  const theBinh = el('div', 'ui-hud-the ui-hud-binh ui-tam', [hinhDungCu('binh'), el('div', null, [binh, hoi])]);
  const met = el('div', 'ui-hud-met');
  const soOxy = el('b');
  const toiDa = el('span');
  const khoiSo = el('div', 'ui-hud-so', [soOxy, toiDa]);
  const dong = el('div', 'ui-hud-dong');

  const soKg = el('b');
  const kgToiDa = el('span');
  const thuoc = el('i');
  const nhanDay = el('b');
  const thanhKg = el('div', 'ui-hud-thuoc', thuoc);
  const theCargo = el('div', 'ui-hud-cargo', [
    el('div', 'dau-cargo', [hinhDungCu('tui'), el('span', 'kg', [soKg, kgToiDa]), nhanDay]), thanhKg,
  ]);
  const nhat = el('div', 'ui-hud-nhat');
  const tren = el('div', 'ui-hud-bao-oxy', [canhBao, dash, theBinh]);
  const duoiTrai = el('div', 'ui-hud-duoi-trai', [khoiSo, met, theCargo]);

  const khungMap = el('div', 'ui-hud-map');
  const ngay = el('div', 'phu');
  const mucTieu = el('div');
  const theMucTieu = el('div', 'ui-hud-the ui-tam bl ray-r', [ngay, mucTieu]);
  const ria = el('div', 'phu');
  const riaCanh = el('div', 'thieu');
  const co = el('div', 'ui-hud-the ui-tam bl co', '⚑');
  const phai = el('div', 'ui-hud-phai', [theMucTieu, co, ria, riaCanh]);

  const khu = el('div', 'ui-hud-the ui-tam');
  const cuon = el('div', 'ui-hud-the ui-tam chu-y');
  const giua = el('div', 'ui-hud-giua', [khu, cuon]);

  const bao = el('div', 'ui-hud-the ui-tam chu-y amber');
  const nhan = el('div', 'ui-hud-the ui-tam ray-l');
  const o = el('div', 'ui-hud-o');
  const tenO = el('div', 'ui-hud-ten');
  const duoi = el('div', 'ui-hud-duoi', [nhan, bao, tenO, o]);

  const ket = el('div', 'ui-hud-ket');
  const goc = el('div', 'ui-hud-man', [vien, goc4, cot, tren, duoiTrai, dong, khungMap, phai, giua, duoi, nhat, ket]);
  let oCu = '';
  let dongCu = '';
  let nhatCu = '';

  goc.capNhat = (mo) => {
    goc.hidden = !mo;
    if (!mo) return;
    goc.classList.toggle('tinh', giamChuyenDong());
    goc.classList.toggle('ban-do', mo.banDo);
    const muc10 = mo.muc === 10;
    canhBao.hidden = !mo.muc;
    chu(chuBao, mo.canhBao);
    // Chỉ viền và tam giác nháy, chữ đứng yên.
    dauBao.className = muc10 ? 'nhip nhanh' : mo.muc === 25 ? 'nhip' : '';
    canhBao.className = `ui-hud-the ui-hud-canh ui-tam${muc10 ? ' muc10' : mo.muc === 25 ? ' muc25' : ' tron'}`;
    vien.hidden = !(mo.muc && mo.nhay > 0) && !muc10;
    vien.style.opacity = String(muc10 ? Math.max(0.5, mo.nhay) : mo.nhay);
    vien.classList.toggle('gap', muc10);
    vien.classList.toggle('nhip', muc10);
    vien.classList.toggle('nhanh', muc10);
    goc4.hidden = mo.muc !== 25;

    const day = mo.oxyMax > 0 ? Math.max(0, Math.min(1, mo.oxy / mo.oxyMax)) * SO_DOT : 0;
    const catKhi = `inset(${320 - Math.ceil(day - 1e-6) * 16}px 0 0)`;
    if (khi.style.clipPath !== catKhi) khi.style.clipPath = catKhi;
    cot.classList.toggle('muc50', mo.muc === 50);
    cot.classList.toggle('muc25', mo.muc === 25);
    cot.classList.toggle('muc10', muc10);
    cot.classList.toggle('thieu-dash', !!mo.thieuDash);
    chu(soOxy, String(mo.oxy));
    chu(toiDa, `/${mo.oxyMax}`);
    met.hidden = !mo.met;
    chu(met, mo.met);
    if (met.dataset.so !== met.textContent) met.dataset.so = met.textContent;
    chu(binh, mo.binh);
    chu(hoi, mo.hoi);
    theBinh.hidden = !mo.binh;
    dash.hidden = !mo.thieuDash;

    theCargo.hidden = mo.kgMax === null;
    const gan = mo.kgMax > 0 && !mo.day && mo.kg / mo.kgMax >= GAN_DAY;
    if (mo.kgMax !== null) {
      chu(nhanDay, mo.day ? '▲ Đầy' : gan ? '▲ Gần đầy' : '');
      thanhKg.hidden = !mo.moCargo;
      chu(soKg, so(mo.kg));
      chu(kgToiDa, `/${so(mo.kgMax)} kg`);
      thuoc.style.width = `${mo.kgMax > 0 ? Math.max(0, Math.min(1, mo.kg / mo.kgMax)) * 100 : 0}%`;
      theCargo.classList.toggle('gan', gan);
      theCargo.classList.toggle('day', !!mo.day);
    }
    const d = mo.dong.join('\n');
    if (d !== dongCu) { dongCu = d; dong.replaceChildren(...mo.dong.map((s) => el('div', 'ui-hud-the ui-tam ray-l', s))); }

    // Minimap bị World Map che thì khung và cột phải ẩn theo.
    phai.hidden = mo.banDo;
    khungMap.hidden = mo.banDo || !mo.khungMap;
    if (mo.khungMap) {
      const k = mo.khungMap;
      Object.assign(khungMap.style, { left: `${k.x - 2}px`, top: `${k.y - 8}px`, width: `${k.w + 4}px`, height: `${k.h + 10}px` });
    }
    if (mo.canh) phai.style.top = `calc(${mo.canh.y}px + var(--ui-co-khe))`;
    theMucTieu.hidden = !mo.mucTieu || !mo.moMucTieu;
    co.hidden = !mo.mucTieu || mo.moMucTieu;
    chu(ngay, mo.ngay);
    chu(mucTieu, mo.mucTieu && `Mục tiêu: ${mo.mucTieu}`);
    chu(ria, mo.ria?.chu);
    chu(riaCanh, mo.ria?.canhBao);
    chu(cuon, mo.ria?.cuon);
    chu(khu, mo.khu);

    chu(bao, mo.baoLoi);
    chu(nhan, mo.nhan);
    o.classList.toggle('nghi', !!mo.nghi);
    chu(tenO, mo.moTen && mo.o?.find((s) => s.dung)?.ten);
    const chuoiO = JSON.stringify(mo.o);
    if (chuoiO !== oCu) {
      oCu = chuoiO;
      o.replaceChildren(...(mo.o ?? []).map((s) => {
        const het = s.dan === 0;
        return el('div', `ui-hud-slot${s.dung ? ' cam' : ''}${het ? ' het' : ''}${s.ten ? '' : ' trong'}`, [
          phim(String(s.so)), hinhVat(s.ten, 'ui-hud-icon') ?? hinhDungCu(loaiDungCu(s.ten)), s.dan === null || s.dan === undefined ? null : el('span', 'dan', s.dan),
        ]);
      }));
    }
    const n = mo.nhat.join('\n');
    if (n !== nhatCu) { nhatCu = n; nhat.replaceChildren(...mo.nhat.map((s) => el('div', 'ui-hud-the ui-tam tl ray-r ui-kem-icon', [hinhVat(s), s]))); }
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
  met: '120 m', oxy: 287, oxyMax: 360, muc: 0, canhBao: null, nhay: 0, haoNhanh: false, binh: null, hoi: null, kg: 0, kgMax: 30, day: false,
  thieuDash: false, dong: [], ngay: 'Ngày 2, sáng', mucTieu: 'Sửa Khoang hãm xoay', baoLoi: null, nhan: null, ria: { chu: 'Rìa: mở (F4)', canhBao: null },
  khu: null, nhat: [], ketThuc: null, banDo: false, canh: { y: 266 }, moCargo: true, moTen: true, moMucTieu: true, nghi: false,
  o: [
    { so: 1, ten: 'Plasma Tether', dung: true, dan: null }, { so: 2, ten: 'Drill', dung: false, dan: null },
    { so: 3, ten: null, dung: false, dan: null }, { so: 4, ten: null, dung: false, dan: null },
  ],
};
export const mau = {
  'Đầu chuyến': { ...GOC, khu: KHU.Near },
  'Đầy đủ': chonBao({
    ...GOC, met: '120 m ›', oxy: 82, muc: 25, canhBao: CANH_BAO[25], nhay: 0.8, haoNhanh: true, binh: 'Bình x2 (giữ G)', hoi: 'Còn hồi được 110 Oxy',
    kg: 18.4, thieuDash: true, dong: ['Đang kéo buồng: bay chậm, tốn Oxy, không Dash', 'Buồng đã về Bến kéo: 1/3'],
    mucTieu: 'Lắp động cơ, còn thiếu: Lõi đẩy 0/1, Van tiết lưu 1/2, Tấm thép nén 4/8', baoLoi: 'chưa đủ yếu', nhan: 'Đã đánh dấu: bắt đầu về',
    ria: { chu: 'Rìa: mở (F4)', canhBao: 'Bay nhanh: có thể vượt rìa', cuon: 'Tới rìa: đang bị cuốn vào' },
    nhat: ['+3 Mảnh vỏ Cradle (1,5 kg)', '+1 Quặng sắt thiên thạch (1,2 kg)', '+2 Dây cáp đứt (0,8 kg)'],
    o: [
      { so: 1, ten: 'Plasma Tether', dung: false, dan: null }, { so: 2, ten: 'Stasis Gun', dung: false, dan: 0 },
      { so: 3, ten: 'Plasma Rifle', dung: true, dan: 12 }, { so: 4, ten: 'Salvage Cutter', dung: false, dan: null },
    ],
  }),
  'Đang bay, không có gì mới': { ...GOC, kg: 6.4, moCargo: false, moTen: false, moMucTieu: false, nghi: true },
  'Oxy còn một nửa': { ...GOC, oxy: 160, muc: 50 },
  'Mở bản đồ, Sắp hết Oxy': chiOxy({ ...GOC, banDo: true, muc: 10, canhBao: CANH_BAO[10], nhay: 1, oxy: 40, oxyMax: 480, haoNhanh: true }),
  'Nguy cấp, túi đầy': { ...GOC, oxy: 21, muc: 10, canhBao: CANH_BAO[10], nhay: 1, kg: 30, day: true },
  'Bay thử, hết chuyến': { ...GOC, o: null, ngay: null, mucTieu: null, kgMax: null, oxy: 0, muc: 10, canhBao: CANH_BAO[10], ketThuc: 'Hết Oxy. Chuyến thất bại' },
};
