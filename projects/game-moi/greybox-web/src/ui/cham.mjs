// GD-151: điều khiển và HUD cho màn chạm (ux/dien-thoai.md mục 1, 2). Tính bằng px thật của máy, không phóng theo khung 1920.
// Chỉ main.mjs nạp file này khi là màn chạm. Cần và nút ghi vào nguồn ảo của core/input.mjs, luật chơi không đổi.
import { el } from './bo.mjs';
import { SCREEN_W } from '../core/camera.mjs';
import { toanManHinhBiChan, xinToanManHinh } from './khung.mjs';
import { hinhVat } from './hinh-vat.mjs';
import { bienCss, PHONG } from './mau.mjs';
import { KHUNG_NUT_PHU } from './kieu.mjs';
import { moHinhHudUi } from './hud.mjs';
import { khungBanDo } from '../tools/logic.mjs';
import { toolReason } from '../gear/nguon.mjs';
import { TOOL_NAMES } from '../gear/so-tam.mjs';
import { hutCua, dangCam, nodeGan, tamMo } from '../gear/hut.mjs';

/** Cài đặt Bật hay Tắt thì theo đó. Tự động: cảm ứng là con trỏ chính và không có chuột, nên máy bàn có màn cảm ứng
 * vẫn ra giao diện PC. ?cham=1 và ?cham=0 ép để thử. */
export function laManCham(query, cua, chon = 'tu') {
  const ep = query.get('cham');
  if (ep === '1' || ep === '0') return ep === '1';
  if (chon !== 'tu') return chon === 'bat';
  return !!cua?.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
}

export const CAN = { chet: 8, hanhTrinh: 48, duLucTram: 36, ngam: 16, ban: 24, nha: 20 };
const VUNG = { rong: 270, tren: 90, trenPhai: 140 }; // vùng ngón cái, px (mục 1)
const TRUOT_NHA = 32; // đang giữ mà ngón trượt ra khỏi nút quá chừng này mới là nhả
// Bốn nút ở trạm theo thứ tự trên màn, mỗi nút một hình nét (khung 24 x 24).
const HINH_TRAM = {
  'Sổ tay': 'M6 3h12v18H6zM10 3v18',
  Kho: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
  'Bản đồ': 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  Menu: 'M4 6h16M4 12h16M4 18h16',
};

/** Kéo núm từ gốc. Quá hành trình thì đế trôi theo ngón (sửa thẳng vào goc). */
export function keoCan(goc, tay) {
  let dx = tay.x - goc.x;
  let dy = tay.y - goc.y;
  const d = Math.hypot(dx, dy);
  if (d > CAN.hanhTrinh) {
    const k = CAN.hanhTrinh / d;
    goc.x += dx * (1 - k);
    goc.y += dy * (1 - k);
    dx *= k;
    dy *= k;
  }
  return { dx, dy, d: Math.min(d, CAN.hanhTrinh) };
}
/** Cần trái sang hướng trên màn (y lên trên). Lúc bay ra khỏi vùng chết là đủ lực, ở trạm và cảng theo độ kéo. */
export function diTu(k, bay) {
  if (k.d <= CAN.chet) return null;
  const m = (bay ? 1 : Math.min(1, k.d / CAN.duLucTram)) / Math.hypot(k.dx, k.dy);
  return { x: k.dx * m, y: -k.dy * m };
}
/** Cần phải: quá 16 px là ngắm, quá 24 px là bắn, đang bắn thì dưới 20 px mới nhả. */
export function phaiTu(k, dangBan) {
  const ngam = k.d > CAN.ngam ? { x: k.dx / k.d, y: -k.dy / k.d } : null;
  return { ngam, ban: dangBan ? k.d >= CAN.nha : k.d > CAN.ban };
}
/** Ngón đặt ở (x, y) thuộc vùng cần nào. an: lề an toàn { l, r }. */
export function vungCham(x, y, rong, an = { l: 0, r: 0 }) {
  if (x <= an.l + VUNG.rong && y >= VUNG.tren) return 'trai';
  if (x >= rong - an.r - VUNG.rong && y >= VUNG.trenPhai) return 'phai';
  return null;
}

const VIEC_GIU = { portal: 'Qua cổng', tow: 'Kéo', socket: 'Cắm nguồn', hand: 'Bắt', cache: 'Mở' };
const VIEC_CANG = { take: 'Lấy', put: 'Đặt', stash: 'Cất', dispose: 'Giữ: Nén rác', cool: 'Giữ: Làm mát', reset: 'Giữ: Mở khóa', accept: 'Nhận việc' };
const DICH_VU = { hull: 'Giữ: Vá', recharge: 'Giữ: Nạp', diag: 'Chẩn đoán' };

/** Nút ngữ cảnh: { chu, viec: 'e' | 'recall' | 'khoan' | 'doiO' | 'khoa', giu } hoặc null khi không có việc. */
export function nutNguCanh(ctx) {
  const noi = ctx.game?.where ?? 'trip';
  if (noi === 'station') return ctx.tram?.prompt ? { chu: ctx.tram.prompt.chu, viec: 'e', giu: false } : null;
  if (noi === 'port') {
    const p = ctx.trade?.prompt;
    if (!p) return null;
    const chu = p.type === 'deliver' ? `Giao tàu ${p.i + 1}` : p.type === 'service' ? DICH_VU[p.kind] ?? 'Giữ' : VIEC_CANG[p.type] ?? 'Dùng';
    return { chu, viec: 'e', giu: ['dispose', 'cool', 'reset', 'service'].includes(p.type) && p.kind !== 'diag' };
  }
  const p = ctx.player?.prompt;
  if (p) {
    if (p.type === 'release') return { chu: 'Thả', viec: 'e', giu: false };
    if (p.type === 'return') return { chu: 'Về trạm', viec: 'e', giu: false };
    if (p.type === 'recall') return { chu: 'Về trạm', viec: 'recall', giu: true };
    if (p.type === 'locked') return { chu: p.text, viec: 'khoa' };
    if (p.type === 'full') return { chu: 'Đầy kg', viec: 'khoa' };
    if (VIEC_GIU[p.type]) return { chu: VIEC_GIU[p.type], viec: 'e', giu: true };
    if (p.type === 'drop') return { chu: 'Nhặt', viec: 'e', giu: false };
    const n = ctx.map.nodes.find((o) => o.id === p.targetId);
    const giu = n?.holdSeconds > 0;
    return { chu: n?.kind === 'Container' ? 'Mở' : giu ? 'Khoan' : 'Nhặt', viec: 'e', giu };
  }
  // Mỏ phải khoan bằng chuột nên không nằm trong lời nhắc của phím E.
  if (!ctx.gear || !ctx.player || ctx.trip?.state !== 'flying') return null;
  const n = nodeGan(ctx, tamMo(ctx));
  if (!n) return null;
  const hop = (id) => id && TOOL_NAMES[id] && !toolReason(ctx, n, id);
  const ten = (id) => (id === 'TOL-604' ? 'khoan' : 'dao cắt');
  const id = dangCam(ctx);
  if (hop(id)) return { chu: id === 'TOL-604' ? 'Khoan' : 'Cắt', viec: 'khoan', giu: true, node: n };
  const o = ctx.gear.slots.findIndex(hop);
  if (o >= 0) return { chu: `Cầm ${ten(ctx.gear.slots[o])}`, viec: 'doiO', o: o + 1, giu: false };
  return { chu: toolReason(ctx, n, id) ?? 'Cần dụng cụ', viec: 'khoa' };
}

// Màu và phông lấy từ mau.mjs. z-index trên lớp giao diện phóng (30).
const KIEU = `
.dt{${bienCss()};position:fixed;inset:0;z-index:31;pointer-events:none;box-sizing:border-box;
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  --l:env(safe-area-inset-left);--r:env(safe-area-inset-right);--b:env(safe-area-inset-bottom);--t:env(safe-area-inset-top);
  color:var(--ui-chu);font:600 14px/1.3 ${PHONG};font-variant-numeric:tabular-nums;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.dt[hidden],.dt [hidden]{display:none!important}
.dt *{box-sizing:border-box;margin:0;padding:0}
.dt button{position:absolute;pointer-events:auto;touch-action:none;font:inherit;color:inherit;background:var(--ui-nen-hud);border:2px solid var(--ui-vien-nut);border-radius:12px;min-width:48px;min-height:48px}
.dt button.bam{background:var(--ui-amber);color:var(--ui-muc)}
.dt button.khoa{opacity:.55}
.dt-can{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;border:2px solid var(--ui-vien-nut);background:var(--ui-nen-hud);opacity:.45}
.dt-can.keo{opacity:.9} /* không dùng .dung: trùng nút Tạm dừng, cần bị bóp còn 48 px */
.dt-can i{position:absolute;left:30px;top:30px;width:48px;height:48px;border-radius:50%;background:var(--ui-chu-phu)}
.dt .dash,.dt .phanh{width:56px;height:56px;border-radius:50%;margin:0 -28px -28px 0}
.dt .dash{right:calc(var(--r) + 149px);bottom:calc(var(--b) + 35px)}
.dt .phanh{right:calc(var(--r) + 141px);bottom:calc(var(--b) + 107px)}
.dt .viec{right:calc(var(--r) + 4px);bottom:calc(var(--b) + 143px);width:128px;height:52px;font-size:15px;line-height:1.15}
.dt .viec.giu{border-color:var(--ui-amber);border-width:3px}
.dt .tu-choi{right:calc(var(--r) + 4px);bottom:calc(var(--b) + 203px);width:128px}
.dt-o{position:absolute;left:50%;bottom:calc(var(--b) + 4px);transform:translateX(-50%);display:flex;gap:4px}
.dt-o button{position:relative;width:48px;height:48px;padding:4px}
.dt-o button.cam{border-color:var(--ui-amber);border-width:3px}
.dt-o .ui-hud-icon,.dt-o img,.dt-o svg{width:100%;height:100%;object-fit:contain;fill:none;stroke:currentColor;stroke-width:5}
.dt-o b{position:absolute;right:3px;bottom:0;font-size:13px}
.dt .oxy{position:absolute;left:calc(var(--l) + 12px);top:calc(var(--t) + 8px);width:190px;height:36px;border:2px solid var(--ui-vien-nut);border-radius:8px;background:var(--ui-nen-hud);overflow:hidden}
.dt .oxy i{position:absolute;left:0;top:0;bottom:0;background:var(--ui-hud-oxy);opacity:.45}
.dt .oxy.muc50 i,.dt .oxy.muc25 i{background:var(--ui-hud-chu-y)}
.dt .oxy.muc10 i{background:var(--ui-hud-mat)}
/* Màn menu vẫn phóng theo khung 1920: nút đủ 48 px màn thật, bỏ gợi ý phím (ux/dien-thoai.md mục 3). */
.ui-man-lop button{min-height:var(--nut-cham)!important;min-width:var(--nut-cham)}
.ui-man-lop .ui-nut-so{height:var(--nut-cham);background-size:contain}
.ui-man-lop button kbd,.ui-thanh-day kbd,.ui-thanh-day span.ui-phim-day{display:none}
.ui-thanh-day{height:var(--nut-cham);background:none;border:0;pointer-events:none}
.ui-thanh-day button{pointer-events:auto}
.ui-thanh-day:not(:has(button)){display:none}
.ui-mo-dau .cot-giua{top:560px}
.dt .oxy span{position:relative;display:block;text-align:center;line-height:32px;font-size:18px}
.dt .kg{left:calc(var(--l) + 12px);top:calc(var(--t) + 48px);width:140px;min-height:48px}
.dt .kg.day{border-color:var(--ui-hud-chu-y);color:var(--ui-hud-chu-y)}
.dt .binh{left:calc(var(--l) + 210px);top:calc(var(--t) + 6px);width:48px;height:48px}
.dt .dung{width:48px;height:48px}
.dt .map{background:none;border:0}
/* Ở góc phải dưới: góc trên đã có thẻ mục tiêu của trạm, và ở trạm không có cần phải. */
.dt-tram{position:absolute;right:calc(var(--r) + 12px);bottom:calc(var(--b) + 12px);display:flex;gap:12px}
.dt .dt-tram button{position:relative;width:60px;height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;white-space:nowrap;
  color:var(--ui-muc);background:var(--ui-trang);background-clip:padding-box;border-radius:10px;${KHUNG_NUT_PHU}}
.dt .dt-tram button.bam{background-color:var(--ui-amber)}
.dt-tram button::before{content:'';width:26px;height:26px;background:currentColor;-webkit-mask:var(--hinh) center/contain no-repeat;mask:var(--hinh) center/contain no-repeat}
${Object.entries(HINH_TRAM).map(([ten, d], i) => `.dt-tram button:nth-child(${i + 1}){--hinh:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")}`).join('\n')}
.dt .dong-ban-do{right:calc(var(--r) + 8px);bottom:calc(var(--b) + 8px);padding:0 12px}
.dt-muc{position:absolute;max-width:180px;text-align:right;text-shadow:0 0 6px var(--ui-hud-lot),0 0 3px var(--ui-hud-lot)}
.dt-bao{position:absolute;left:50%;top:calc(var(--t) + 8px);transform:translateX(-50%);max-width:min(46vw,360px);text-align:center;text-shadow:0 0 6px var(--ui-hud-lot),0 0 3px var(--ui-hud-lot)}
.dt-bao .canh{color:var(--ui-hud-chu-y);font-size:16px}
/* Túi đồ mở (GD-154): còn cần trái, Oxy, mục tiêu, cảnh báo. Phần còn lại nhường cho bảng. */
.dt.tui :is(.dt-can.phai,.dash,.phanh,.viec,.tu-choi,.dt-o,.map,.dung,.kg){display:none!important}
.dt.tui .dt-muc{left:calc(var(--l) + 12px)!important;right:auto!important;top:calc(var(--t) + 48px)!important;text-align:left}
.dt.tui .dt-bao{left:calc(50% - 200px);max-width:min(360px,calc(100% - 430px))}
.dt-xoay{display:none;position:fixed;inset:0;place-items:center;pointer-events:auto;background:var(--ui-nen);font-size:18px}
@media (orientation:portrait){.dt-xoay{display:grid}}
@media (max-height:359px){.dt-muc{display:none}}
/* HUD bay và hàng nút đầu trạm của PC nhường chỗ cho bản px thật. */
.ui-goc.dt-may .ui-hud-man:not(.ui-tram):not(.ban-do):not(.ui-cang)>:not(.ui-hud-vien):not(.ui-hud-goc),.ui-goc.dt-may .ui-tram .ui-phai .ui-nut{display:none}
/* Cảng không có bản px thật: giữ HUD trong khung 1920, chữ và nút phóng theo --nut-cham, dời khỏi cần, Tạm dừng và nút việc. */
.ui-goc.dt-may .ui-cang>*,.ui-goc.dt-may .ui-cang .dau-bang,.ui-goc.dt-may .ui-cang .mon b{font-size:calc(var(--nut-cham)*.27)}
.ui-goc.dt-may .ui-cang .ui-to{font-size:calc(var(--nut-cham)*.36)}
.ui-goc.dt-may .ui-cang-tally{right:calc(var(--nut-cham)*1.6)}
.ui-goc.dt-may .ui-cang-gio{left:calc(var(--nut-cham)*.2);top:calc(var(--nut-cham)*.2)}
.ui-goc.dt-may.rong .ui-cang-gio{left:calc(var(--nut-cham)*.2 - var(--ria))}
.ui-goc.dt-may.rong .ui-cang-tally{right:calc(var(--nut-cham)*1.6 - var(--ria))}
.ui-goc.dt-may .ui-cang-menu{left:calc(var(--nut-cham)*.9);bottom:calc(var(--nut-cham)*.2);padding:calc(var(--nut-cham)*.08)}
.ui-goc.dt-may .ui-cang-bang{left:50%;transform:translateX(-50%);bottom:calc(var(--nut-cham)*.9)}
.ui-goc.dt-may .ui-cang-bang .ui-nut{min-height:var(--nut-cham);min-width:var(--nut-cham)}
/* Cài đặt: nút 48 px thật làm sáu dòng cao hơn màn điện thoại, dồn đầu trang và cho vuốt danh sách. */
.ui-goc.dt-may .ui-cai-dat .cot{padding-top:40px;bottom:var(--nut-cham)}
.ui-goc.dt-may .ui-cai-dat h1{display:none}
.ui-goc.dt-may .ui-cai-dat nav .dang-chon::before{bottom:calc(50% - 30px)} /* nút cao 48 px thật tràn khỏi hàng, vạch chọn giữ sát chữ */
.ui-goc.dt-may .ui-cai-dat .khung{min-height:0;overflow-y:auto;touch-action:pan-y}
.ui-goc.dt-may .ui-cai-dat .khung>*{flex:none}
/* Mục tiêu còn một dòng, chạm mới bung. Thẻ ở trạm nằm trong khung 1920 nên cỡ chữ tính theo --nut-cham (48 px màn thật). */
.ui-goc.dt-may .ui-the-muc-tieu{pointer-events:auto;width:900px;min-height:var(--nut-cham);justify-content:center}
.ui-goc.dt-may .ui-the-muc-tieu h2,.ui-goc.dt-may .ui-the-muc-tieu .ui-hang,.ui-goc.dt-may .ui-the-muc-tieu .ui-phu{font-size:calc(var(--nut-cham)*.28)}
.ui-goc.dt-may .ui-the-muc-tieu:not(.mo) h2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ui-goc.dt-may .ui-the-muc-tieu:not(.mo)>:not(h2){display:none}
.dt .dt-muc{pointer-events:auto;min-height:32px}
.dt .dt-muc:not(.mo){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;

/** Dựng lớp chạm. Trả { capNhat(giay) } gọi mỗi khung hình. menu(): mã màn đang mở hoặc null. */
export function taoCham({ ctx, input, canvas, goc, menu, cua = window, doc = cua.document }) {
  doc.head.append(el('style', null, KIEU));
  // Toàn màn hình thử một lần ở cú chạm đầu. iPhone và trang nhúng không cho thì thôi.
  let daXin = false;
  cua.addEventListener('pointerup', (e) => {
    if (daXin || e.pointerType !== 'touch') return;
    daXin = true;
    if (!toanManHinhBiChan(doc)) xinToanManHinh(true, doc);
  }, true);
  cua.addEventListener('click', (e) => e.target.closest?.('.ui-the-muc-tieu,.dt-muc')?.classList.toggle('mo'));
  const [trai, phai, nutE] = [input.nguon(), input.nguon(), input.nguon()];
  phai.hut = hutCua(ctx);

  // Phím của màn và công cụ (Tab, M, Esc) đi đúng đường của bàn phím.
  const phim = (code) => { for (const loai of ['keydown', 'keyup']) doc.body.dispatchEvent(new cua.KeyboardEvent(loai, { code, key: code, bubbles: true, cancelable: true })); };

  // Nút: mỗi ngón gắn với nút nó đặt xuống. giu: gọi khi đặt và khi nhả.
  const nhaDs = [];
  function nut(lop, chu, { bam, giu } = {}) {
    const b = el('button', lop, chu);
    b.type = 'button';
    let ngon = null;
    const nha = () => {
      if (ngon === null) return;
      ngon = null;
      b.classList.remove('bam');
      giu?.(false);
    };
    nhaDs.push(nha);
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (ngon !== null) return;
      ngon = e.pointerId;
      b.classList.add('bam');
      bam?.();
      giu?.(true);
    });
    b.addEventListener('pointermove', (e) => {
      if (e.pointerId !== ngon) return;
      const r = b.getBoundingClientRect();
      if (Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)) > TRUOT_NHA) nha();
    });
    for (const loai of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(loai, (e) => { if (e.pointerId === ngon) nha(); });
    return b;
  }

  const dash = nut('dash', 'Dash', { bam: () => input.bam('dash') });
  const phanh = nut('phanh', 'Phanh', { giu: (v) => { trai.giu.brake = v; } });
  let viec = null; // việc đang hiện trên nút ngữ cảnh
  let dangViec = null; // việc đang giữ
  const nutViec = nut('viec', '', {
    bam: () => {
      if (!viec) return;
      if (viec.viec === 'e') input.bam('interact');
      else if (viec.viec === 'doiO') input.chonO(viec.o);
      else if (viec.viec === 'khoan') input.bam('fire');
    },
    giu: (v) => {
      if (!v) { dangViec = null; nutE.giu = {}; nutE.ngam = null; return; }
      if (!viec?.giu) return;
      dangViec = viec;
      nutE.giu = viec.viec === 'recall' ? { recallHeld: true } : viec.viec === 'khoan' ? { fireHeld: true } : { interactHeld: true };
    },
  });
  const tuChoi = nut('tu-choi', 'Từ chối', { bam: () => input.bam('decline') });

  const oDs = [1, 2, 3, 4].map((so) => nut(null, '', { bam: () => input.chonO(so) }));
  const hop = el('div', 'dt-o', oDs);
  const oxyDay = el('i');
  const oxySo = el('span');
  const oxy = el('div', 'oxy', [oxyDay, oxySo]);
  const kg = nut('kg', '', { bam: () => phim('Tab') });
  const binh = nut('binh', '', { giu: (v) => { trai.giu.useOxygenHeld = v; } });
  const dungLai = nut('dung', '❚❚', { bam: () => phim('Escape') });
  dungLai.setAttribute('aria-label', 'Tạm dừng');
  const banDo = nut('map', '', { bam: () => phim('KeyM') });
  banDo.setAttribute('aria-label', 'Bản đồ');
  // Đang đi trong trạm: thay Minimap bằng Sổ tay, Kho, Bản đồ, Menu (mục 1).
  const tram = el('div', 'dt-tram', Object.keys(HINH_TRAM).map((ten, i) => nut(null, ten, { bam: () => phim(['KeyJ', 'Tab', 'KeyM', 'Escape'][i]) })));
  const mucTieu = el('div', 'dt-muc');
  const bao = el('div', 'dt-bao');

  const veCan = () => { const e = el('div', 'dt-can', el('i')); e.num = e.firstChild; return e; };
  const can = { trai: veCan(), phai: veCan() };
  can.phai.classList.add('phai');
  const lop = el('div', 'dt', [can.trai, can.phai, oxy, kg, binh, dungLai, banDo, tram, mucTieu, bao, hop, dash, phanh, nutViec, tuChoi]);
  const xoay = el('div', 'dt-xoay', 'Xoay ngang máy để chơi');
  // World Map bản PC chỉ đóng bằng phím. Gửi Esc: phím M bị ô phím "M" trên chính màn đó nuốt mất (lop.mjs).
  const dongBanDo = nut('dong-ban-do', 'Đóng bản đồ', { bam: () => phim('Escape') });
  const ngoai = el('div', 'dt', [dongBanDo, xoay]);
  doc.body.append(lop, ngoai);

  // Cần: ngón đặt lên tranh (canvas hay dải đen) trong vùng ngón cái. Nút của các lớp giao diện khác giữ nguyên.
  const ngon = {}; // { trai: { id, goc, ban } , phai }
  const le = () => { const s = cua.getComputedStyle(lop); return { l: parseFloat(s.paddingLeft) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0 }; };
  const trenTranh = (t) => t === canvas || t === doc.body || t === doc.documentElement || t?.id === 'khung';
  const veKeo = (ben, x, y, k) => {
    const e = can[ben];
    Object.assign(e.style, { left: `${x}px`, top: `${y}px` });
    e.num.style.transform = `translate(${k.dx}px, ${k.dy}px)`;
  };
  const veNghi = () => {
    const a = le();
    for (const ben of ['trai', 'phai']) if (!ngon[ben]) { veKeo(ben, ben === 'trai' ? a.l + 60 : cua.innerWidth - a.r - 60, cua.innerHeight - a.b - 72, { dx: 0, dy: 0 }); can[ben].classList.remove('keo'); }
  };
  const nhaCan = (ben) => {
    delete ngon[ben];
    if (ben === 'trai') trai.di = null;
    else { phai.ngam = null; phai.giu = {}; }
    veNghi();
  };
  const nhaHet = () => { nhaCan('trai'); nhaCan('phai'); for (const n of nhaDs) n(); };
  const tamDung = () => { nhaHet(); cua.dispatchEvent(new cua.Event('blur')); }; // blur: input nhả hết, chế độ Chơi tạm dừng
  const noi = () => ctx.game?.where ?? 'trip';
  const keo = (ben, e) => {
    const n = ngon[ben];
    const k = keoCan(n.goc, { x: e.clientX, y: e.clientY });
    veKeo(ben, n.goc.x, n.goc.y, k);
    can[ben].classList.add('keo');
    if (ben === 'trai') { trai.di = diTu(k, noi() === 'trip'); return; }
    const p = phaiTu(k, n.ban);
    if (p.ban && !n.ban) input.bam('fire');
    n.ban = p.ban;
    phai.ngam = p.ngam;
    phai.giu = { fireHeld: p.ban };
  };
  cua.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || lop.hidden || !trenTranh(e.target)) return;
    e.preventDefault();
    const ben = vungCham(e.clientX, e.clientY, cua.innerWidth, le());
    if (menu() === 'cargo' && ben !== 'trai') { phim('Escape'); return; } // chạm ra ngoài là đóng túi, vùng cần trái thì vẫn bay
    if (ben && !ngon[ben] && (ben === 'trai' || noi() === 'trip')) {
      ngon[ben] = { id: e.pointerId, goc: { x: e.clientX, y: e.clientY }, ban: false };
      keo(ben, e);
    } else if (noi() === 'station' && e.target === canvas) input.bamCanvas(ctx.render.toCanvas(e)); // chạm vào phòng để đi tới
  });
  cua.addEventListener('pointermove', (e) => { for (const ben of Object.keys(ngon)) if (ngon[ben].id === e.pointerId) keo(ben, e); });
  cua.addEventListener('pointerup', (e) => { for (const ben of Object.keys(ngon)) if (ngon[ben].id === e.pointerId) nhaCan(ben); });
  cua.addEventListener('pointercancel', (e) => { if (Object.values(ngon).some((n) => n.id === e.pointerId)) tamDung(); });
  cua.addEventListener('resize', veNghi);
  cua.addEventListener('contextmenu', (e) => e.preventDefault()); // giữ lâu không bật menu của trình duyệt
  cua.matchMedia?.('(orientation: portrait)').addEventListener?.('change', (e) => { if (e.matches) tamDung(); });
  veNghi();

  const chu = (e, s) => { const v = s ?? ''; if (e.textContent !== v) e.textContent = v; e.hidden = !v; };
  const so = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  let nho = {};
  let oCu = '';
  let baoCu = '';
  let an = true;
  let coTui = false;
  ctx.events.on('trip:start', () => { nho = {}; });

  return {
    capNhat(giay) {
      const kieu = input.kieu();
      const hien = kieu !== 'phim' && kieu !== 'tay'; // có phím hay tay cầm thì ẩn, chạm lại thì hiện
      goc.classList.toggle('dt-may', hien);
      ngoai.hidden = !hien;
      dongBanDo.hidden = menu() !== 'bando';
      const tui = menu() === 'cargo'; // túi mở: vẫn bay được bằng cần trái
      const tat = !hien || (menu() !== null && !tui);
      if (tat && !an) nhaHet();
      else if (tui && !coTui) { nhaCan('phai'); for (const n of nhaDs) n(); } // đang bắn hay giữ nút thì nhả
      coTui = tui;
      lop.classList.toggle('tui', tui);
      an = tat;
      lop.hidden = tat;
      if (tat) return;

      const o = noi();
      const bay = o === 'trip' && !!ctx.player;
      viec = nutNguCanh(ctx);
      if (dangViec && viec?.viec !== dangViec.viec) { dangViec = null; nutE.giu = {}; nutE.ngam = null; }
      if (dangViec?.viec === 'khoan' && viec?.node) { // tự ngắm mỏ đang khoan
        const yaw = ((ctx.camera.yawDeg ?? 45) * Math.PI) / 180;
        const [dx, dz] = [viec.node.x - ctx.player.x, viec.node.z - ctx.player.z];
        nutE.ngam = { x: dx * Math.cos(yaw) - dz * Math.sin(yaw), y: dx * Math.sin(yaw) + dz * Math.cos(yaw) };
      }
      nutViec.hidden = !viec;
      if (viec) {
        chu(nutViec, viec.chu);
        nutViec.classList.toggle('giu', !!viec.giu);
        nutViec.classList.toggle('khoa', viec.viec === 'khoa');
      }
      const dock = o === 'port' && ctx.trade?.prompt && ['accept', 'service'].includes(ctx.trade.prompt.type);
      tuChoi.hidden = !dock;
      can.phai.hidden = dash.hidden = phanh.hidden = !bay;

      const mo = bay ? moHinhHudUi(ctx, {}, giay, nho) : null;
      for (const e of [oxy, kg, binh, mucTieu, bao, hop, banDo]) e.hidden = !mo;
      tram.hidden = o !== 'station' || !ctx.game;
      dungLai.hidden = !ctx.game || o === 'station';
      const r = canvas.getBoundingClientRect();
      const k = mo && ctx.data?.MapDisplay ? khungBanDo(ctx, 'minimap') : null;
      const ti = r.width / SCREEN_W;
      if (k) Object.assign(banDo.style, { left: `${r.left + k.x * ti}px`, top: `${r.top + k.y * ti}px`, width: `${k.w * ti}px`, height: `${k.h * ti}px` });
      banDo.hidden = !k;
      const mepMap = k ? r.left + k.x * ti : r.right;
      const dayMap = k ? r.top + (k.y + k.h) * ti : r.top;
      Object.assign(dungLai.style, { left: `${mepMap - 56}px`, top: `${r.top + 8}px` });
      if (!mo) return;

      dash.classList.toggle('khoa', ctx.player.oxygen <= (ctx.params['DashProfile.DashOxyCost'] ?? 0));
      chu(dash, dash.classList.contains('khoa') ? 'Dash ✕' : 'Dash');
      oxyDay.style.width = `${mo.oxyMax > 0 ? Math.max(0, Math.min(1, mo.oxy / mo.oxyMax)) * 100 : 0}%`;
      oxy.className = `oxy${mo.muc ? ` muc${mo.muc}` : ''}`;
      chu(oxySo, `${mo.oxy}/${mo.oxyMax}`);
      kg.hidden = mo.kgMax === null;
      if (mo.kgMax !== null) { chu(kg, `${so(mo.kg)}/${so(mo.kgMax)} kg`); kg.classList.toggle('day', !!mo.day); }
      binh.hidden = !mo.binh;
      chu(binh, mo.binh ? `Bình ${ctx.player.bottles}` : '');
      mucTieu.hidden = !mo.mucTieu;
      chu(mucTieu, mo.mucTieu);
      Object.assign(mucTieu.style, { right: `${Math.max(8, cua.innerWidth - r.right + 8)}px`, top: `${dayMap + 4}px` });
      const dong = [['canh', mo.canhBao], ['', mo.haoNhanh ? '›› Hao nhanh' : null], ['', mo.thieuDash ? '✕ Không đủ Oxy để Dash' : null],
        ['', mo.baoLoi], ['', mo.ria?.canhBao], ['', mo.ria?.cuon], ...mo.dong.map((s) => ['', s]), ...mo.nhat.map((s) => ['', s]), ['', mo.khu], ['', mo.ketThuc]].filter(([, s]) => s);
      const chuoi = JSON.stringify(dong);
      if (chuoi !== baoCu) { baoCu = chuoi; bao.replaceChildren(...dong.map(([c, s]) => el('div', c, s))); }
      hop.hidden = !mo.o;
      const chuoiO = JSON.stringify(mo.o);
      if (chuoiO !== oCu) {
        oCu = chuoiO;
        (mo.o ?? []).forEach((s, i) => {
          oDs[i].className = s.dung ? 'cam' : s.ten ? '' : 'khoa';
          oDs[i].replaceChildren(...(s.ten ? [hinhVat(s.ten, 'ui-hud-icon') ?? el('small', null, s.ten.split(' ').pop())] : []), ...(s.dan === null || s.dan === undefined ? [] : [el('b', null, String(s.dan))]));
          oDs[i].setAttribute('aria-label', s.ten ?? 'Ô trống');
        });
      }
    },
  };
}
