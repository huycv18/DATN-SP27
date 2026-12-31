// GD-151: điều khiển và HUD cho màn chạm (ux/dien-thoai.md mục 1, 2). Tính bằng px thật của máy, không phóng theo khung 1920.
// Chỉ main.mjs nạp file này khi là màn chạm. Cần và nút ghi vào nguồn ảo của core/input.mjs, luật chơi không đổi.
import { dauVe } from '../render/dau-ve.mjs';
import { el } from './bo.mjs';
import { kieuCan } from '../data/cai-dat.mjs';
import { napManhDt, DONG_HO_DT } from './manh-dt.mjs';
import { taoTayMa } from './tay-ma.mjs';
import { SCREEN_W } from '../core/camera.mjs';
import { toanManHinhBiChan, xinToanManHinh } from './khung.mjs';
import { hinhVat, hinhMa } from './hinh-vat.mjs';
import { vien } from './tui.mjs';
import { bienCss, PHONG } from './mau.mjs';
import { KHUNG_NUT_PHU } from './kieu.mjs';
import { moHinhHudUi } from './hud.mjs';
import { khungBanDo } from '../tools/logic.mjs';
import { mucTieu as mucTieuGame } from '../game/muc-tieu.mjs';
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
export function keoCan(goc, tay, coDinh = false) {
  let dx = tay.x - goc.x;
  let dy = tay.y - goc.y;
  const d = Math.hypot(dx, dy);
  if (d > CAN.hanhTrinh) {
    const k = CAN.hanhTrinh / d;
    if (!coDinh) {
      goc.x += dx * (1 - k);
      goc.y += dy * (1 - k);
    }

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
  if (noi === 'station' && ctx.tram?.prompt?.giu) return { chu: 'Giữ: Bơm Oxy', viec: 'e', giu: true };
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

// Hình nhỏ trên nút ngữ cảnh: dụng cụ thì lấy hình dụng cụ, việc có ký hiệu thì dt-h-*, còn lại chỉ chữ.
const HINH_VIEC = [[/^(Nhặt|Lấy|Nhận việc)/, 'nhat'], [/^(Thả|Đặt|Cất)/, 'tha'], [/^Bắt/, 'bat'], [/^Mở/, 'mo'], [/^Kéo/, 'keo'],
  [/^(Cắm nguồn|Giữ: Nạp)/, 'nguon'], [/^Về trạm/, 've'], [/^(Qua cổng|Vào cảng)/, 'cong']];
/** { ma: mã dụng cụ } | { manh: tên mảnh } | null. v: kết quả của nutNguCanh. */
export function hinhViec(ctx, v) {
  if (v.viec === 'khoa') return null;
  if (v.viec === 'khoan') return { ma: dangCam(ctx) };
  if (v.viec === 'doiO') return { ma: ctx.gear.slots[v.o - 1] };
  if (/^Khoan/.test(v.chu)) return { ma: 'TOL-604' };
  const h = HINH_VIEC.find(([m]) => m.test(v.chu));
  return h ? { manh: `dt-h-${h[1]}` } : null;
}

// Mảnh của Art (ban-giao/art/ui-dien-thoai.md). Số vị trí theo hình mẫu 962 x 325: --ml --mr --mb là lề an toàn 32 và 16 px.
// Mảnh hộp cỡ cố định vẽ ở ::before, nở ra ngoài đúng phần tràn (tran) để vùng chạm và chữ vẫn theo hộp nội dung.
const hop = (chon, ten, tran) => `${chon}{z-index:0}
${chon}::before{content:'';position:absolute;z-index:-1;inset:${tran};background:var(--${ten}) 0 0/100% 100%;pointer-events:none}`;
const khung = (chon, ten, cat, rong) => `${chon}{z-index:0}
${chon}::before{content:'';position:absolute;z-index:-1;inset:0;border:0 solid transparent;border-image:var(--${ten}) ${cat} fill / ${rong} / 5px round;pointer-events:none}`;

// Màu và phông lấy từ mau.mjs. z-index trên lớp giao diện phóng (30).
const KIEU = `
.dt{${bienCss()};position:fixed;inset:0;z-index:31;pointer-events:none;box-sizing:border-box;
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  --l:env(safe-area-inset-left);--r:env(safe-area-inset-right);--b:env(safe-area-inset-bottom);--t:env(safe-area-inset-top);
  --ml:max(32px,env(safe-area-inset-left));--mr:max(32px,env(safe-area-inset-right));--mb:max(16px,env(safe-area-inset-bottom));
  color:var(--ui-chu);font:600 14px/1.3 ${PHONG};font-variant-numeric:tabular-nums;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.dt[hidden],.dt [hidden]{display:none!important}
.dt *{box-sizing:border-box;margin:0;padding:0}
.dt button{position:absolute;pointer-events:auto;touch-action:none;font:inherit;color:inherit;background:var(--ui-nen-hud);border:2px solid var(--ui-vien-nut);border-radius:12px;min-width:48px;min-height:48px}
.dt button.bam{background:var(--ui-amber);color:var(--ui-muc)}
.dt button.khoa{opacity:.55}
.dt :is(.dash,.chay,.kg,.dung,.binh,.viec,.tu-choi,.dt-o button){background:none;border:0;border-radius:0;color:var(--ui-chu);opacity:1;-webkit-tap-highlight-color:transparent}
.dt :is(.dash,.chay,.kg,.dung,.binh,.dt-o button).bam{filter:brightness(1.3)}
.dt-can{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;z-index:0}
.dt-can i{position:absolute;left:32px;top:32px;width:48px;height:48px}
${hop('.dt-can', 'dt-de-nghi', '-10px')}
${hop('.dt-can i', 'dt-num-bay-nghi', '-4px -4px -6px')}
.dt-can.phai i::before{background-image:var(--dt-num-ngam-nghi)}
.dt-can.keo::before{background-image:var(--dt-de-giu)} /* không dùng .dung: trùng nút Tạm dừng, cần bị bóp còn 48 px */
.dt-can.keo i::before{background-image:var(--dt-num-bay-giu)}
.dt-can.phai.keo i::before{background-image:var(--dt-num-ngam-giu)}
.dt .dash,.dt .chay{width:64px;height:56px;margin:0 -32px -28px 0;padding-top:28px;line-height:17px}
.dt .dash,.dt .chay{right:calc(var(--mr) + 156px);bottom:calc(var(--mb) + 92px)}
.dt .chay{bottom:calc(var(--b) + 110px)} /* đứng trên thanh nút của trạm (.dt-tram), chỗ Dash lúc bay đang là thanh đó */
${hop('.dt .dash', 'dt-dash', '-5px')}
${hop('.dt .chay', 'dt-chay-tat', '-5px')}
.dt .chay.bat{color:var(--ui-muc)}
.dt .chay.bat::before{background-image:var(--dt-chay-bat)}
.dt .dash.khoa::before{background-image:var(--dt-dash-khoa)}
.dt .viec,.dt .tu-choi{right:calc(var(--mr) + 4px);width:128px;height:52px;color:var(--ui-muc);font-weight:800;font-size:16px;line-height:16px;text-align:center}
.dt button.viec{bottom:calc(var(--mb) + 143px);color:var(--ui-muc)} /* button.: :is(.dt-o button) ở trên mạnh hơn .dt .viec */
.dt .tu-choi{bottom:calc(var(--mb) + 203px);color:var(--ui-chu)}
${khung('.dt .viec', 'dt-nut-thuong', 44, '22px')}
${khung('.dt .tu-choi', 'dt-nut-vai-thuong', 44, '22px')}
.dt .viec.bam::before{border-image-source:var(--dt-nut-bam)}
.dt .tu-choi.bam::before{border-image-source:var(--dt-nut-vai-bam)}
.dt .viec.khoa::before{border-image-source:var(--dt-nut-khoa)}
.dt .viec.bam>*{transform:translateY(2px)}
.dt button.viec.phu{width:96px;height:48px;font-size:14px;color:var(--ui-chu);background:var(--ui-nen-hud);border:2px solid var(--ui-vien-nut);border-radius:12px}
.dt button.viec.phu::before{display:none}
.dt .viec span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0 11px}
.dt .viec.co-hinh span{left:42px;padding:0 6px 0 0} /* hình hết ở 42: chữ dài tới đâu cũng không đè */
.dt .viec.dai span{font-size:14px}
.dt .viec .dt-ic{position:absolute;left:7px;top:11px;width:30px;height:30px;background:center/contain no-repeat}
.dt .viec img{position:absolute;left:6px;top:8px;width:36px;height:36px;object-fit:contain}
.dt .oxy{position:absolute;left:var(--ml);top:calc(var(--t) + 7px);width:206px;height:41px;font-size:14px;line-height:22px;white-space:nowrap}
${hop('.dt .oxy', 'dt-oxy-vo-du', '-3px')}
.dt .oxy.nguy::before{background-image:var(--dt-oxy-vo-nguy)}
.dt .met{position:absolute;left:calc(var(--ml) + 210px);top:calc(var(--t) + 5px);width:104px;height:40px;line-height:40px;text-align:center;font-size:16px;font-weight:700}
${hop('.dt .met', 'dt-tam-tron', '0')}
.dt .oxy i{position:absolute;left:44px;top:24.6px;height:8px;background:var(--dt-oxy-khi-du) left top/140px 8px no-repeat}
.dt .oxy.vua i{background-image:var(--dt-oxy-khi-thap)}
.dt .oxy.nguy i{background-image:var(--dt-oxy-khi-nguy)}
.dt .oxy span{position:absolute;left:44px;top:1px}
.dt .oxy b{color:var(--ui-hud-oxy);font-weight:800;font-size:19px}
.dt .oxy small{font-size:14px}
.dt .oxy em{position:absolute;right:22px;top:3px;font-style:normal}
/* Màn menu vẫn phóng theo khung 1920: nút đủ 48 px màn thật, bỏ gợi ý phím (ux/dien-thoai.md mục 3). */
.ui-man-lop button{min-height:var(--nut-cham)!important;min-width:var(--nut-cham)}
.ui-man-lop .ui-nut-so{height:var(--nut-cham);background-size:contain}
.ui-man-lop button kbd,.ui-thanh-day kbd,.ui-thanh-day span.ui-phim-day{display:none}
.ui-thanh-day{height:var(--nut-cham);background:none;border:0;pointer-events:none}
.ui-thanh-day button{pointer-events:auto}
.ui-thanh-day:not(:has(button)){display:none}
/* Thanh dụng cụ đứng giữa, màn hẹp thì lùi sang trái cho khỏi đè ô túi (GD-187). */
.dt-o{position:absolute;left:min(50%,calc(100% - var(--mr) - 376px));bottom:calc(var(--mb) + 4px);transform:translateX(-50%);display:flex;gap:4px;z-index:0}
.dt-o::before{content:'';position:absolute;z-index:-1;left:-16px;top:8px;width:236px;height:32px;background:var(--dt-dai-lung) 0 0/100% 100%}
.dt .dt-o button{position:relative;width:48px;height:48px}
${hop('.dt .dt-o button', 'dt-dc-thuong', '-17px -4px -6px')}
.dt .dt-o button.cam::before{background-image:var(--dt-dc-cam)}
.dt .dt-o button.khoa::before{background-image:var(--dt-dc-trong)}
.dt-o img,.dt-o svg{position:absolute;left:5px;top:5px;width:38px;height:38px;object-fit:contain;fill:none;stroke:currentColor;stroke-width:5}
.dt .kg{right:calc(var(--mr) + 192px);bottom:calc(var(--mb) + 8px);width:60px;height:60px}
${hop('.dt .kg', 'dt-nut-tui-thuong', '-5px')}
.dt .kg.day::before{background-image:var(--dt-nut-tui-day)}
.dt .kg :is(i,span){position:absolute;display:block;pointer-events:none}
.dt .kg .ruot{left:4px;bottom:19px;width:52px;background:var(--ui-kg-tui);box-shadow:inset 0 1.5px 0 var(--ui-kg-tui-sang)}
.dt .kg.cam .ruot{background:var(--ui-amber);box-shadow:inset 0 1.5px 0 var(--ui-kg-cam-sang)}
.dt .kg .balo{left:12px;top:2px;width:36px;height:40px;background:var(--dt-ba-lo) 0 0/100% 100%}
.dt .kg .tam-giac{left:47px;top:-6px;width:18px;height:17px;background:var(--dt-day) 0 0/100% 100%;display:none}
.dt .kg.day .tam-giac{display:block}
.dt .kg span{left:0;right:0;top:42px;line-height:17px;font-weight:700;text-align:center;white-space:nowrap}
.dt .binh{left:calc(var(--ml) + 322px);top:calc(var(--t) + 4px);width:48px;height:48px;padding:0}
.dt .binh img{position:absolute;left:8px;top:6px;width:32px;height:32px;object-fit:contain}
/* Số đạn và số bình nằm trong nhãn ở góc phải dưới, như số lượng trong túi. */
.dt :is(.dt-o,.binh) b{position:absolute;box-sizing:border-box;right:-1px;bottom:-1px;height:17px;min-width:17px;padding:0 4px;font-size:14px;line-height:17px;font-weight:800;text-align:center;color:var(--ui-muc);${vien('dt-nhan', 16, '8px', '2px')}}
.dt .binh b{bottom:2px} /* khung mục tiêu bên dưới không đè viền nhãn */
.dt .dung{width:48px;height:48px}
.dt .dung::after{content:'';position:absolute;left:16px;top:14px;width:5px;height:20px;background:var(--ui-chu);box-shadow:11px 0 var(--ui-chu)}
${khung('.dt .binh', 'dt-tam', 38, '19px')}
${khung('.dt .dung', 'dt-tam', 38, '19px')}
/* Khung quanh bản đồ nhỏ (vẽ trên canvas): chỉ lấy viền, không tô ruột. */
.dt .map{background:none;border:15px solid transparent;border-radius:0;border-image:var(--dt-tam) 30 / 15px / 5px round}
.dt .map.bam{background:none}
/* Ở góc phải dưới: góc trên đã có thẻ mục tiêu của trạm, và ở trạm không có cần phải. */
.dt-tram{position:absolute;right:calc(var(--r) + 12px);bottom:calc(var(--b) + 12px);display:flex;gap:12px}
.dt .dt-tram button{position:relative;width:60px;height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;white-space:nowrap;
  color:var(--ui-muc);background:var(--ui-trang);background-clip:padding-box;border-radius:10px;${KHUNG_NUT_PHU}}
.dt .dt-tram button.bam{background-color:var(--ui-amber)}
.dt-tram button::before{content:'';width:26px;height:26px;background:currentColor;-webkit-mask:var(--hinh) center/contain no-repeat;mask:var(--hinh) center/contain no-repeat}
${Object.entries(HINH_TRAM).map(([ten, d], i) => `.dt-tram button:nth-child(${i + 1}){--hinh:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")}`).join('\n')}
.dt .dong-ban-do{right:max(4px,env(safe-area-inset-right));top:max(4px,env(safe-area-inset-top));width:59px;height:61px}
.dt-muc{position:absolute;left:calc(var(--ml) + 12px);top:calc(var(--t) + 48px);max-width:min(340px,40vw);padding:9px 11px 9px 29px;line-height:17px;z-index:0;pointer-events:auto}
.dt-muc::before{content:'';position:absolute;z-index:-1;left:0;right:0;top:5px;bottom:4px;border:0 solid transparent;border-image:var(--dt-tam-tron) 34 fill / 13px / 5px round;pointer-events:none}
.dt-muc::after{content:'';position:absolute;left:6px;top:9px;width:18px;height:18px;background:var(--huy-hieu-can-sua) center/contain no-repeat}
.dt-muc span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.dt-muc.mo span{display:block} /* chạm thì bung đủ câu */
.cua-gan .dt-muc:not(.mo){padding-right:0} /* GD-208: sát cửa tròn thì ô nhiệm vụ còn icon, chạm thì bung */
.cua-gan .dt-muc:not(.mo) span{width:0;visibility:hidden}
.dt.cua-gan button.viec.ve{width:48px;height:48px} /* GD-208: nút Về trạm còn icon nhà, khỏi đè miệng giếng */
.dt.cua-gan .viec.ve span{display:none}
.dt.cua-gan .viec.ve .dt-ic{left:9px;top:9px}
/* Hàng thứ hai dưới HUD đỉnh (hàng đầu đã kín Oxy, số mét, bình, nút dừng), giữa màn ở 54% và không lấn thẻ mục tiêu bên trái. */
.dt-bao{position:absolute;left:max(calc(var(--ml) + 20px + min(340px,40vw)),calc(54% - min(12vw,180px)));top:calc(var(--t) + 64px);width:min(24vw,360px);display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}
.dt-bao div{position:relative;z-index:0;padding:3px 10px}
.dt-bao div::before{content:'';position:absolute;z-index:-1;inset:0;border:0 solid transparent;border-image:var(--dt-tam-tron) 34 fill / 13px / 5px round}
.dt-bao .canh{color:var(--ui-hud-chu-y);font-size:16px}
/* Túi đồ mở (GD-154): còn cần trái, Oxy, mục tiêu, cảnh báo. Phần còn lại nhường cho bảng. */
.dt.tui :is(.dt-can.phai,.dash,.chay,.viec,.tu-choi,.dt-o,.map,.dung,.kg,.binh){display:none!important}
.dt.tui .dt-bao{left:var(--ml);top:calc(var(--t) + 100px);width:max-content;align-items:flex-start;text-align:left;max-width:min(360px,calc(100% - 520px - var(--ml)))}
.dt-xoay{display:none;position:fixed;inset:0;place-items:center;pointer-events:auto;background:var(--ui-nen);font-size:18px}
@media (orientation:portrait){.dt-xoay{display:grid}}
/* HUD bay và hàng nút đầu trạm của PC nhường chỗ cho bản px thật. */
${DONG_HO_DT}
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
/* Nút Tiếp tục của báo cáo đứng trên vạch Home. */
html.cham .ui-goc.dt-may .ui-man-lop .ui-bao-cao{padding-bottom:calc(max(6px,env(safe-area-inset-bottom))*var(--px))}
/* Mục tiêu ở trạm chỉ hiện câu, chạm mới bung phần còn lại. Thẻ nằm trong khung 1920 nên cỡ chữ tính theo --nut-cham (48 px màn thật). */
.ui-goc.dt-may .ui-the-muc-tieu{pointer-events:auto;width:900px;min-height:var(--nut-cham);justify-content:center}
.ui-goc.dt-may .ui-the-muc-tieu h2,.ui-goc.dt-may .ui-the-muc-tieu .ui-hang,.ui-goc.dt-may .ui-the-muc-tieu .ui-phu{font-size:calc(var(--nut-cham)*.28)}
.ui-goc.dt-may .ui-the-muc-tieu:not(.mo)>:not(h2){display:none}
.ui-goc.dt-may .ui-the-muc-tieu h2 img{width:calc(var(--nut-cham)*.7);height:calc(var(--nut-cham)*.7)}
.ui-goc.dt-may .ui-the-muc-tieu .cach{font-size:calc(var(--nut-cham)*.28)}
.ui-goc.dt-may .ui-the-muc-tieu .cach img{width:calc(var(--nut-cham)*.75);height:calc(var(--nut-cham)*.75)}
.ui-goc.dt-may .ui-the-muc-tieu .cach img.phong{width:calc(var(--nut-cham)*1.2)}
.ui-goc.dt-may .ui-the-muc-tieu .cach .hinh{gap:calc(6px*var(--px))}
/* Màn rất thấp (GD-187, iPhone ngang trong Safari còn 750 x 260): nút việc dâng tới sát đỉnh, thẻ mục tiêu ở trạm đứng bên trái ô Tally và nút đó. */
@media (max-height:300px){
/* Lúc bay trên máy thấp: chỗ cũ của nút việc che bản đồ nhỏ và nút Tạm dừng, nút sang trái nút Tạm dừng, trên Dash 16 px. Thẻ báo lên mép trên, giữa quãng cách và Tạm dừng (GD-162). */
.dt.o-bay button.viec{right:calc(var(--mr) + 160px);bottom:calc(var(--mb) + 136px)}
.dt.o-bay .dt-bao{left:calc(var(--ml) + 318px);right:calc(var(--mr) + 133px);top:calc(var(--t) + 11px);width:auto}
.ui-goc.dt-may .ui-the-muc-tieu{top:calc(6px*var(--px));right:calc((max(32px,env(safe-area-inset-right)) + 140px)*var(--px));width:calc(290px*var(--px))}
/* Báo cáo phiên: câu chỉ dẫn lùi sang trái nút Tiếp tục. */
html.cham .ui-goc:has(.ui-bao-cao) .ui-chi-dan{left:calc(50% + 90px*var(--px));transform:translateX(-100%);bottom:calc((env(safe-area-inset-bottom) + 6px)*var(--px))}
/* Dải mục tiêu lúc bay: bung ra thì câu dài nhất gói trong ba dòng, đáy dải ở trên cần lái. */
.dt-muc{max-width:min(420px,52vw);padding-top:6px;padding-bottom:6px;line-height:16px}
.dt-muc::before{top:2px;bottom:2px}
.dt-muc::after{top:6px}
.dt-muc span{line-height:16px}
/* Ở cảng (GD-190): hai nút việc hạ xuống, Từ chối không lòi khỏi mép trên và không đè Tạm dừng. */
.dt.o-cang button.viec{bottom:calc(var(--mb) + 68px)}
.dt.o-cang .tu-choi{bottom:calc(var(--mb) + 128px)}
}
`;

/** Dựng lớp chạm. Trả { capNhat(giay) } gọi mỗi khung hình. menu(): mã màn đang mở hoặc null. */
/** Lề tai thỏ bên trái, px CSS. JS không đọc thẳng được env() nên đo qua một thẻ tạm. */
export function leTrai(doc) {
  const e = doc.createElement('div');
  e.style.cssText = 'position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left)';
  doc.body.append(e);
  const v = parseFloat(doc.defaultView.getComputedStyle(e).paddingLeft) || 0;
  e.remove();
  return v;
}

/** Vuốt từ mép trái trên iPhone là lùi trang: nuốt cú chạm sát mép. Cần lái nghe pointer nên vẫn ăn, nút cần click thì chừa ra. */
export const MEP_LUI = 24;
export function chanVuotLui(doc) {
  doc.addEventListener('touchstart', (e) => {
    if ([...e.changedTouches].some((t) => t.clientX < MEP_LUI) && !e.target.closest?.('button,a,input,select,label,[role=button],[data-khoa],.ui-the-muc-tieu,.dt-muc')) e.preventDefault();
  }, { passive: false });
}

export function taoCham({ ctx, input, canvas, goc, menu, cua = window, doc = cua.document }) {
  doc.head.append(el('style', null, KIEU));
  // Toàn màn hình thử một lần ở cú chạm đầu. iPhone và trang nhúng không cho thì thôi.
  let daXin = false;
  cua.addEventListener('click', (e) => {
    if (daXin || e.pointerType !== 'touch') return;
    daXin = true;
    if (!doc.fullscreenElement && !e.target.closest?.('[data-khoa="toan"],[data-khoa^="toan:"]') && !toanManHinhBiChan(doc)) xinToanManHinh(true, doc, true);
  }, true);
  cua.addEventListener('click', (e) => e.target.closest?.('.dt-muc')?.classList.toggle('mo'));
  const [trai, phai, nutE] = [input.nguon(), input.nguon(), input.nguon()];
  phai.hut = hutCua(ctx);

  // Phím của màn và công cụ (Tab, M, Esc) đi đúng đường của bàn phím.
  const phim = (code) => { for (const loai of ['keydown', 'keyup']) doc.body.dispatchEvent(new cua.KeyboardEvent(loai, { code, key: code, bubbles: true, cancelable: true })); };

  // Nút Back của Android đi đúng đường Esc. Giữ một mục lịch sử cùng địa chỉ (trang Artifact không cho đổi đường dẫn),
  // thêm sau cú chạm vì Chrome bỏ qua mục thêm khi người chơi chưa chạm. Ở Home không có gì để đóng thì Back là của trình duyệt.
  let coMuc = !!cua.history?.state?.novent; // tải lại thì mục cũ còn đó
  const themMuc = () => {
    if (coMuc || !cua.history?.pushState) return;
    try { cua.history.pushState({ novent: 1 }, ''); coMuc = true; } catch { /* khung không cho thì Back giữ như cũ */ }
  };
  cua.addEventListener('pointerup', themMuc, true);
  cua.addEventListener('popstate', () => {
    coMuc = false;
    if (!ctx.game && !doc.querySelector?.('.ui-man-lop [data-lui]')) { cua.history.back(); return; }
    phim('Escape');
    themMuc();
  });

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
  dash.setAttribute('aria-label', 'Dash');
  // Trạm (GD-161, GD-205): giữ để chạy, thả là đi bộ. Ở chỗ nút Dash lúc bay.
  let chayGiu = false;
  const chayNut = nut('chay', 'Chạy', { giu: (v) => { chayGiu = v; } });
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
  const viecChu = el('span');
  const tuChoi = nut('tu-choi', 'Từ chối', { bam: () => input.bam('decline') });

  const oDs = [1, 2, 3, 4].map((so) => nut(null, '', { bam: () => input.chonO(so) }));
  const hop = el('div', 'dt-o', oDs);
  const met = el('div', 'met');
  const oxyDay = el('i');
  const oxyCo = el('b');
  const oxyTran = el('small');
  const oxy = el('div', 'oxy', [oxyDay, el('span', null, [oxyCo, oxyTran]), el('em', null, 'Oxy')]);
  const tuiRuot = el('i', 'ruot');
  const tuiSo = el('span');
  const kg = nut('kg', '', { bam: () => phim('Tab') });
  kg.append(tuiRuot, el('i', 'balo'), el('i', 'tam-giac'), tuiSo);
  const binh = nut('binh', '', { giu: (v) => { trai.giu.useOxygenHeld = v; } });
  const binhSo = el('b');
  const dungLai = nut('dung', '', { bam: () => phim('Escape') });
  dungLai.setAttribute('aria-label', 'Tạm dừng');
  const banDo = nut('map', '', { bam: () => phim('KeyM') });
  banDo.setAttribute('aria-label', 'Bản đồ');
  // Đang đi trong trạm: thay Minimap bằng Sổ tay, Kho, Bản đồ, Menu (mục 1).
  const tram = el('div', 'dt-tram', Object.keys(HINH_TRAM).map((ten, i) => nut(null, ten, { bam: () => phim(['KeyJ', 'Tab', 'KeyM', 'Escape'][i]) })));
  const mucChu = el('span');
  const mucTieu = el('div', 'dt-muc', mucChu);
  const bao = el('div', 'dt-bao');

  const veCan = () => { const e = el('div', 'dt-can', el('i')); e.num = e.firstChild; return e; };
  const can = { trai: veCan(), phai: veCan() };
  can.phai.classList.add('phai');
  const lop = el('div', 'dt dt-anh', [can.trai, can.phai, oxy, met, kg, binh, dungLai, banDo, tram, mucTieu, bao, hop, dash, chayNut, nutViec, tuChoi]);
  const xoay = el('div', 'dt-xoay', 'Xoay ngang máy để chơi');
  // World Map bản PC chỉ đóng bằng phím. Gửi Esc: phím M bị ô phím "M" trên chính màn đó nuốt mất (lop.mjs).
  const dongBanDo = nut('dong-ban-do ui-x', '', { bam: () => phim('Escape') });
  dongBanDo.setAttribute?.('aria-label', 'Đóng bản đồ');
  const ngoai = el('div', 'dt', [dongBanDo, xoay]);
  doc.body.append(lop, ngoai);
  const tayMa = taoTayMa(doc, ctx, lop);

  // Cần: ngón đặt lên tranh (canvas hay dải đen) trong vùng ngón cái. Nút của các lớp giao diện khác giữ nguyên.
  const ngon = {}; // { trai: { id, goc, ban } , phai }
  const le = () => { const s = cua.getComputedStyle(lop); return { l: parseFloat(s.paddingLeft) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0 }; };
  const trenTranh = (t) => t === canvas || t === doc.body || t === doc.documentElement || t?.id === 'khung';
  const veKeo = (ben, x, y, k) => {
    const e = can[ben];
    Object.assign(e.style, { left: `${x}px`, top: `${y}px` });
    e.num.style.transform = `translate(${k.dx}px, ${k.dy}px)`;
  };
  const tamDe = (ben) => {
    const a = le();
    const [ml, mr, mb] = [Math.max(32, a.l), Math.max(32, a.r), Math.max(16, a.b)];
    return { x: ben === 'trai' ? ml + 60 : cua.innerWidth - mr - 60, y: cua.innerHeight - mb - 72 };
  };
  const veNghi = () => {
    for (const ben of ['trai', 'phai']) if (!ngon[ben]) {
      const { x, y } = tamDe(ben);
      veKeo(ben, x, y, { dx: 0, dy: 0 });
      can[ben].classList.remove('keo');
    }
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
    n.cuoi = { clientX: e.clientX, clientY: e.clientY };
    const k = keoCan(n.goc, { x: e.clientX, y: e.clientY }, n.coDinh);
    veKeo(ben, n.goc.x + n.doi.x, n.goc.y + n.doi.y, k);
    can[ben].classList.add('keo');
    if (ben === 'trai') { trai.di = diTu(k, noi() === 'trip'); return; }
    const p = phaiTu(k, n.ban);
    if (p.ban && !n.ban) input.bam('fire');
    n.ban = p.ban;
    phai.ngam = p.ngam;
    phai.giu = { fireHeld: p.ban };
  };
  /** Độ dời của vòng cần để (bán kính 56 px) không còn đè lên nút. */
  function tranhNut(p, r) {
    const dx = p.x - (r.left + r.right) / 2, dy = p.y - (r.top + r.bottom) / 2;
    const [ux, uy] = Math.hypot(dx, dy) > 1 ? [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)] : [1, 0];
    let { x, y } = p;
    for (let i = 0; i < 40 && Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)) < 56; i++) { x += ux * 4; y += uy * 4; }
    return { x: x - p.x, y: y - p.y };
  }
  cua.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || lop.hidden || !trenTranh(e.target)) return;
    e.preventDefault();
    const ben = vungCham(e.clientX, e.clientY, cua.innerWidth, le());
    if (menu() === 'cargo' && ben !== 'trai') { phim('Escape'); return; } // chạm ra ngoài là đóng túi, vùng cần trái thì vẫn bay
    if (ben && !ngon[ben] && (ben === 'trai' || noi() === 'trip')) {
      const coDinh = kieuCan() === 'coDinh';
      const goc = coDinh ? tamDe(ben) : { x: e.clientX, y: e.clientY };
      ngon[ben] = { id: e.pointerId, goc, coDinh, ban: false, doi: ben === 'phai' && !coDinh ? tranhNut(goc, dash.getBoundingClientRect()) : { x: 0, y: 0 } };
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

  // Gán hidden cùng giá trị vẫn ghi vào DOM mỗi khung hình, nên chỉ ghi khi đổi (HUD đứng yên khi số không đổi).
  const an_ = (e, v) => { if (e.hidden !== v) e.hidden = v; };
  const chu = (e, s) => { const v = s ?? ''; if (e.textContent !== v) e.textContent = v; an_(e, !v); };
  const so = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  let nho = {};
  let oCu = '';
  let viecCu = '';
  let baoCu = '';
  let an = true;
  let coTui = false;
  ctx.events.on('trip:start', () => { nho = {}; });

  return {
    /** input vừa nhả hết (hết cảnh quay): cần lái đang giữ yên thì ghi lại hướng, không đợi ngón nhúc nhích. */
    docLai() { if (ngon.trai) keo('trai', ngon.trai.cuoi); },
    capNhat(giay) {
      const np = ngon.phai;
      tayMa(giay, { can: tamDe('phai'), o1: oDs[0], ngon: np && { x: np.goc.x, y: np.goc.y }, keo: !!phai.ngam });
      const kieu = input.kieu();
      const hien = kieu !== 'phim' && kieu !== 'tay'; // có phím hay tay cầm thì ẩn, chạm lại thì hiện
      goc.classList.toggle('dt-may', hien);
      an_(ngoai, !hien);
      an_(dongBanDo, menu() !== 'bando');
      const tui = menu() === 'cargo'; // túi mở: vẫn bay được bằng cần trái
      const tat = !hien || (menu() !== null && !tui);
      if (tat && !an) nhaHet();
      else if (tui && !coTui) { nhaCan('phai'); for (const n of nhaDs) n(); } // đang bắn hay giữ nút thì nhả
      coTui = tui;
      const oTram = noi() === 'station';
      trai.giu.runHeld = chayGiu && oTram && hien; // đang dùng phím hay tay cầm thì nút ẩn, không chạy hộ
      an_(chayNut, !oTram);
      chayNut.classList.toggle('bat', chayGiu);
      lop.classList.toggle('tui', tui);
      an = tat;
      an_(lop, tat);
      if (tat) return;
      napManhDt(doc); // lần đầu lúc đã vào game, bảng hình và gói nhẹ đã có

      const o = noi();
      const bay = o === 'trip' && !!ctx.player;
      viec = nutNguCanh(ctx);
      if (dangViec && viec?.viec !== dangViec.viec) { dangViec = null; nutE.giu = {}; nutE.ngam = null; }
      if (dangViec?.viec === 'khoan' && viec?.node) { // tự ngắm mỏ đang khoan
        const yaw = ((ctx.camera.yawDeg ?? 45) * Math.PI) / 180;
        const [dx, dz] = [viec.node.x - ctx.player.x, viec.node.z - ctx.player.z];
        nutE.ngam = { x: dx * Math.cos(yaw) - dz * Math.sin(yaw), y: dx * Math.sin(yaw) + dz * Math.cos(yaw) };
      }
      an_(nutViec, !viec || ctx.cua?.chim > 0); // GD-208: đang chìm thì không còn gì để bấm
      if (viec) {
        nutViec.classList.toggle('khoa', viec.viec === 'khoa');
        // GD-205: còn việc trong ngày thì Ngủ là nút phụ, người mới khỏi bấm nhầm. Sáng cam khi tới lúc ngủ.
        nutViec.classList.toggle('phu', viec.chu === 'Ngủ' && (ctx.game.phase === 'morning' || ctx.game.phase === 'afternoon') && mucTieuGame(ctx).dich !== 'ngu');
        const hinh = hinhViec(ctx, viec);
        const khoaViec = `${viec.chu}|${hinh?.ma ?? hinh?.manh ?? ''}`;
        if (khoaViec !== viecCu) { // chỉ vẽ lại khi việc đổi
          viecCu = khoaViec;
          const chuViec = viec.chu.charAt(0).toUpperCase() + viec.chu.slice(1);
          let ic = null;
          if (hinh?.ma) ic = hinhMa(hinh.ma);
          else if (hinh?.manh) { ic = el('i', 'dt-ic'); ic.style.backgroundImage = `var(--${hinh.manh})`; }
          chu(viecChu, chuViec);
          nutViec.replaceChildren(...(ic ? [ic, viecChu] : [viecChu]));
          nutViec.classList.toggle('co-hinh', !!ic);
          nutViec.classList.toggle('ve', hinh?.manh === 'dt-h-ve');
          nutViec.setAttribute('aria-label', chuViec);
          nutViec.classList.toggle('dai', chuViec.length > (ic ? 7 : 12)); // 16 px không vừa một dòng thì 14 px hai dòng
        }
      }
      const dock = o === 'port' && ctx.trade?.prompt && ['accept', 'service'].includes(ctx.trade.prompt.type);
      an_(tuChoi, !dock);
      lop.classList.toggle('o-cang', o === 'port');
      lop.classList.toggle('o-bay', o === 'trip');
      lop.classList.toggle('cua-gan', o === 'trip' && !!(ctx.cua?.gan || ctx.cua?.mo)); // GD-208: sát cửa tròn thì ô nhiệm vụ còn icon, cả lúc vừa ra kẻo câu dài che người
      for (const e of [can.phai, dash]) an_(e, !bay);

      const mo = bay ? moHinhHudUi(ctx, {}, giay, nho) : null;
      if (!mo) for (const e of [oxy, met, kg, binh, mucTieu, bao, hop, banDo]) an_(e, true);
      else for (const e of [oxy, bao]) an_(e, false);
      an_(tram, o !== 'station' || !ctx.game);
      an_(dungLai, !ctx.game || o === 'station');
      const r = canvas.getBoundingClientRect();
      const k = mo && ctx.data?.MapDisplay ? khungBanDo(ctx, 'minimap') : null;
      const ti = r.width / SCREEN_W;
      // Khung của Art ôm bản đồ vẽ trên canvas, chừa viền 11 x 8 px. Đánh Scrapmaw bản đồ còn nửa cỡ thì khung thu theo.
      const [kw, kh] = k ? [k.w * ti + 22, k.h * ti + 16] : [0, 0];
      const khungMap = k ? { left: r.left + (k.x + k.w / 2) * ti - kw / 2, top: r.top + (k.y + k.h / 2) * ti - kh / 2 } : null;
      if (khungMap) Object.assign(banDo.style, { left: `${khungMap.left}px`, top: `${khungMap.top}px`, width: `${kw}px`, height: `${kh}px` });
      if (mo) an_(banDo, !k);
      // Không có bản đồ nhỏ (đang ở cảng) thì nút nằm ở mép phải, lùi khỏi tai thỏ.
      Object.assign(dungLai.style, { left: khungMap ? `${khungMap.left - 56}px` : `calc(${r.right - 56}px - env(safe-area-inset-right))`, top: `${r.top + 8}px` });
      if (!mo) return;

      dash.classList.toggle('khoa', ctx.player.oxygen <= (ctx.params['DashProfile.DashOxyCost'] ?? 0));
      // Gán lại cùng một giá trị thì trình duyệt không vẽ lại, nhưng chuỗi và lớp chỉ đổi theo nấc.
      const p = mo.oxyMax > 0 ? Math.max(0, Math.min(1, mo.oxy / mo.oxyMax)) : 0;
      const rongKhi = `${Math.ceil(p * 20 - 1e-6) * 7}px`; // 20 vạch, mỗi vạch 7 px
      if (oxyDay.style.width !== rongKhi) oxyDay.style.width = rongKhi;
      oxy.classList.toggle('nguy', p <= 0.1);
      oxy.classList.toggle('vua', p > 0.1 && p <= 0.5);
      an_(met, !mo.met);
      chu(met, mo.met);
      if (met.dataset.so !== met.textContent) met.dataset.so = met.textContent;
      chu(oxyCo, String(mo.oxy));
      chu(oxyTran, `/${mo.oxyMax}`);
      an_(kg, mo.kgMax === null);
      if (mo.kgMax !== null) {
        const q = mo.kgMax > 0 ? Math.max(0, Math.min(1, mo.kg / mo.kgMax)) : 0;
        const cao = `${Math.round(37 * q)}px`;
        if (tuiRuot.style.height !== cao) tuiRuot.style.height = cao;
        kg.classList.toggle('cam', q >= 0.8);
        kg.classList.toggle('day', !!mo.day);
        chu(tuiSo, `${Math.floor(mo.kg + 1e-6)}/${so(mo.kgMax)}`); // nút túi làm tròn xuống
      }
      an_(binh, !mo.binh);
      if (mo.binh && binhSo.textContent !== String(ctx.player.bottles)) {
        if (!binh.firstChild) binh.append(hinhMa('CON-101') ?? el('span', null, 'Bình'), binhSo);
        chu(binhSo, String(ctx.player.bottles));
        binh.setAttribute('aria-label', `Bình Oxy, còn ${ctx.player.bottles}`);
      }
      an_(mucTieu, !mo.mucTieu);
      chu(mucChu, mo.mucTieu);
      // Ngoài Cinder đã có dấu chỉ về và câu T63 nên bỏ thẻ "Oxy thấp" (GD-162). Chỗ không có dấu thì giữ thẻ.
      const dong = [['canh', dauVe(ctx) ? null : mo.canhBao], ['', mo.thieuDash ? '✕ Không đủ Oxy để Dash' : null],
        ['', mo.baoLoi], ['', mo.ria?.canhBao], ['', mo.ria?.cuon], ...mo.dong.map((s) => ['', s]), ...mo.nhat.map((s) => ['', s]), ['', mo.khu], ['', mo.ketThuc]].filter(([, s]) => s);
      const chuoi = JSON.stringify(dong);
      if (chuoi !== baoCu) { baoCu = chuoi; bao.replaceChildren(...dong.map(([c, s]) => el('div', c, s))); }
      an_(hop, !mo.o);
      const chuoiO = JSON.stringify(mo.o);
      if (chuoiO !== oCu) {
        oCu = chuoiO;
        (mo.o ?? []).forEach((s, i) => {
          oDs[i].className = s.dung ? 'cam' : s.ten ? '' : 'khoa';
          oDs[i].replaceChildren(...(s.ten ? [hinhVat(s.ten, 'ui-hud-icon') ?? el('small', null, s.ten.split(' ').pop())] : []), ...(s.dan === null || s.dan === undefined ? [] : [el('b', null, String(s.dan))]));
          oDs[i].classList.toggle('khoa', !s.dung && !s.ten);
          oDs[i].setAttribute('aria-label', s.ten ?? 'Ô trống');
        });
      }
    },
  };
}
