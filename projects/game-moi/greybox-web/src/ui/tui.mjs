// GD-154: túi đồ trên màn chạm (ux/dien-thoai.md 3b, ban-giao/art/ui-dien-thoai.md). Tính bằng px thật của máy:
// gốc phóng ngược khung 1920 (--px ở lop.mjs). Số vị trí là của Art ở 962 x 325, neo theo mép phải, trên và dưới.
// Dữ liệu và thao tác dùng chung với màn Cargo của PC (man/cargo.mjs).
import { el } from './bo.mjs';
import { hinhVat } from './hinh-vat.mjs';
import { napManhDt } from './manh-dt.mjs';
import { PHONG } from './mau.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';

// cat: px của file hình, vien và tran: px màn (khai-bao-dt.json).
export const vien = (ten, cat, rong, tran) => `border:0 solid transparent;border-image:var(--${ten}) ${cat} fill / ${rong} / ${tran} round`;
const G = '.ui-man-lop .dt-tui';
/** Gốc chung của màn điện thoại: tính px thật trong khung 1920, mọi thứ định vị tuyệt đối, nút không theo cỡ của PC. */
export const kieuGoc = (g) => `${g}{position:absolute;left:0;top:0;width:calc(var(--ui-co-rong) / var(--px));height:calc(var(--ui-co-cao) / var(--px));transform:scale(var(--px));transform-origin:0 0;color:var(--ui-muc);font-variant-numeric:tabular-nums}
${g} *{box-sizing:border-box;margin:0;padding:0}
${g} :is(div,i,b,span,img){position:absolute;display:block;font-style:normal;pointer-events:none}
${g} button{pointer-events:auto;position:absolute;min-width:0!important;min-height:0!important;border:0;background:none;font:inherit;color:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
${g} button::after{display:none}
${g} .hinh-chung{position:absolute;left:14%;top:8%;width:72%;height:72%;background:var(--dt-ba-lo) center/contain no-repeat}
${g} img{object-fit:contain;filter:drop-shadow(1.2px 2px 0 color-mix(in srgb,var(--ui-muc) 50%,transparent))}`;
export const KIEU_TUI = `
${kieuGoc(G)}
${G}{pointer-events:none;font:600 14px/18px ${PHONG}}
${G} .khoi{right:max(26px,env(safe-area-inset-right));top:26px;bottom:max(9px,env(safe-area-inset-bottom));width:374px;pointer-events:auto}
${G}.vao .khoi{animation:dt-tui-vao .15s ease-out}
@keyframes dt-tui-vao{from{transform:translateX(60px);opacity:0}}
${G} .quai{top:-26px;width:18px;height:30px;background:var(--dt-quai) 0 0/100% 100%}
${G} .bat{inset:0;${vien('dt-khung-bat', 66, '33px', '5px')}}
${G} .ngan{left:9px;top:20px;width:186px;bottom:84px;${vien('dt-khung-ngan', 42, '21px', '7px')}}
${G} .nap{left:4px;top:-21px;width:196px;height:36px;${vien('dt-khung-nap', 42, '21px', '5px')}}
${G} .ranh{left:14px;top:-12px;width:108px;height:18px;${vien('dt-dai-ranh', '22 18', '11px 9px', '2px')}}
${G} .ruot{left:14px;top:-12px;height:18px;background:left/48px 18px repeat-x}
${G} .khoa-dai{top:-19px;width:16px;height:32px;background:var(--dt-dai-khoa) 0 0/100% 100%}
${G} .kg{right:183px;top:-12px;font-weight:800;white-space:nowrap}
${G} .luoi{left:7px;top:17px;width:193px;bottom:83px;display:grid;grid-template-columns:repeat(3,56px);grid-auto-rows:56px;gap:6px;padding:5px;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain;pointer-events:auto}
${G} .luoi::-webkit-scrollbar{width:3px}
${G} .luoi::-webkit-scrollbar-thumb{background:var(--ui-chu-phu);border-radius:2px}
${G} .luoi .o{position:relative;width:56px;height:56px}
${G} .o::before{content:'';position:absolute;inset:-5px;background:var(--dt-o-co) 0 0/100% 100%}
${G} .o.chon::before{background-image:var(--dt-o-chon)}
${G} .o.trong::before{background-image:var(--dt-o-trong)}
${G} .o img{left:5px;top:3px;width:46px;height:46px}
${G} .o.chon img{left:3.5px;top:1.5px;width:49px;height:49px}
${G} .o .chu{inset:0;display:grid;place-items:center;font-size:14px;color:var(--ui-chu);text-align:center}
${G} .nhan{right:-1px;top:40px;height:17px;min-width:17px;padding:0 4px;line-height:17px;font-weight:800;text-align:center;${vien('dt-nhan', 16, '8px', '2px')}}
${G} .can{left:-2px;top:-2px;width:21px;height:21px;background:var(--huy-hieu-can-sua) center/contain no-repeat}
${G} .chet{left:-3px;top:-3px;width:18px;height:18px;background:var(--dt-chet) 0 0/100% 100%}
${G} .sao-dac{top:-3px;width:16px;height:16px;background:var(--sao-dac) center/contain no-repeat}
${G} .dong{left:11px;bottom:15px;width:182px;height:58px;z-index:0;display:flex;align-items:center;justify-content:center;gap:10px;color:var(--ui-chu);font-size:16px;font-weight:700}
${G} .dong::before{content:'';position:absolute;inset:0;z-index:-1;${vien('dt-nut-vai-thuong', 44, '22px', '5px')}}
${G} .dong:active::before{border-image-source:var(--dt-nut-vai-bam)}
${G} .dong i{position:static;width:36px;height:40px;background:var(--dt-ba-lo) 0 0/100% 100%}
${G} .dong span{position:static}
${G} .khoa-cai{bottom:32px;width:20px;height:47px;background:var(--dt-khoa-cai) 0 0/100% 100%}
${G} .hong{left:206px;top:-2px;width:159px;bottom:8px;border:0 solid transparent;border-image:var(--dt-khung-hong) 58 50 46 50 fill / 29px 25px 23px 25px / 7px 7px 5px 7px round}
${G} .ten{left:12px;width:135px;top:19px;text-align:center;font-size:15px;font-weight:800;max-height:36px;overflow:hidden}
${G} .to{left:43px;top:54px;width:74px;height:74px}
${G} .to img{inset:0;width:100%;height:100%}
${G} .nhan-to{left:104px;top:111px;right:auto}
${G} .to .sao-dac{top:-2px}
${G} .mau-chet{left:14px;top:124px;height:18px;padding-left:24px;font-weight:700;white-space:nowrap}
${G} .mau-chet .chet{left:0;top:0}
${G} .con{left:4px;right:4px;bottom:123px;text-align:center}
${G} .con.khoa{color:var(--ui-thieu-trang);font-weight:700}
${G} .tru,${G} .cong{bottom:69px;width:48px;height:48px}
${G} .tru{left:8px}
${G} .cong{left:100px}
${G} .tru::before,${G} .cong::before{content:'';position:absolute;inset:-5px;background:var(--dt-tru-thuong) 0 0/100% 100%}
${G} .cong::before{background-image:var(--dt-cong-thuong)}
${G} .tru:disabled::before{background-image:var(--dt-tru-khoa)}
${G} .cong:disabled::before{background-image:var(--dt-cong-khoa)}
${G} .so{left:0;right:0;bottom:81px;text-align:center;font-size:24px;line-height:24px;font-weight:800}
${G} .tha{left:5px;bottom:7px;width:149px;height:54px;z-index:0;display:flex;align-items:center;justify-content:center;gap:14px;font-size:20px;font-weight:800}
${G} .tha::before{content:'';position:absolute;inset:0;z-index:-1;${vien('dt-nut-thuong', 44, '22px', '5px')}}
${G} .tha:active::before{border-image-source:var(--dt-nut-bam)}
${G} .tha:active>*{transform:translateY(2px)}
${G} .tha:disabled::before{border-image-source:var(--dt-nut-khoa)}
${G} .tha i{position:static;width:30px;height:30px;background:var(--dt-h-tha) center/contain no-repeat}
${G} .tha:disabled i{background-image:var(--huy-hieu-khoa)}
${G} .tha span{position:static}
${G} .rong{left:42px;top:60px;width:76px;height:84px;background:var(--dt-ba-lo-rong) 0 0/100% 100%}
${G} .rong-chu{left:0;right:0;top:163px;text-align:center;font-size:18px;font-weight:800}
${G} .rong-kg{left:0;right:0;top:187px;text-align:center}
`;

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
/** Món thiếu hình thì dùng hình chung, không bao giờ in mã hay chữ thay hình. */
export const hinhChung = () => el('i', 'hinh-chung');
const icon = (ten, chet) => hinhVat(ten, 'mon', chet) ?? hinhChung();
const sao = (n, x) => Array.from({ length: n }, (_, j) => { const e = el('i', 'sao-dac'); e.style.left = `${x + j * 12}px`; return e; });
export const nutDt = (lop, khoa, con, lam) => {
  const b = el('button', lop, con);
  b.type = 'button';
  b.dataset.khoa = khoa;
  if (lam) b.addEventListener('click', lam);
  return b;
};

// Nút Đóng nằm đúng chỗ nút túi: click sinh ra từ cú chạm mở túi rơi vào đây và đóng ngay.
// Nên chỉ nhận cú chạm đặt xuống từ chính nút này, click chỉ dành cho bàn phím (detail 0).
export function chiChamTrenNut(b, lam) {
  let xuong = false;
  b.addEventListener('pointerdown', () => { xuong = true; });
  b.addEventListener('pointercancel', () => { xuong = false; });
  b.addEventListener('pointerup', () => { if (xuong) lam(); xuong = false; });
  b.addEventListener('click', (e) => { if (!e.detail) lam(); });
}

// Giữ − + thì chạy. Mỗi lần đổi là màn vẽ lại và nút bị thay, nên nhả tay nghe ở window.
let lap = null;
const nhaLap = () => { clearTimeout(lap); lap = null; };
export function nutSo(lop, buoc, n, max, datSo) {
  const b = nutDt(lop, lop, [], (e) => { if (!e.detail) datSo(Math.max(1, Math.min(max, n + buoc))); }); // e.detail 0: bàn phím
  b.setAttribute('aria-label', buoc < 0 ? 'Bớt một' : 'Thêm một');
  b.disabled = buoc < 0 ? n <= 1 : n >= max;
  b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    let v = n;
    const di = (cho) => {
      const m = Math.max(1, Math.min(max, v + buoc));
      if (m === v) return;
      v = m;
      datSo(m);
      lap = setTimeout(di, cho, 100);
    };
    nhaLap();
    di(400);
    for (const loai of ['pointerup', 'pointercancel']) window.addEventListener(loai, nhaLap, { once: true });
  });
  return b;
}

function cotMon(mo, lam) {
  const c = mo.chon;
  if (!c) return [el('i', 'rong'), el('div', 'rong-chu', 'Túi trống'), el('div', 'rong-kg', `Trống ${mo.con} kg`)];
  if (c.binh) return [el('div', 'ten', c.ten), el('div', 'to', icon(c.ten)), el('b', 'nhan nhan-to', `x${c.max}`), el('div', 'con', c.phu)];
  const tha = nutDt('tha', 'tha', [el('i'), el('span', null, 'Thả')], () => lam.tha?.(c.tha));
  tha.dataset.phim = 'R';
  tha.disabled = !!mo.lyDo;
  return [
    el('div', 'ten', c.ten),
    el('div', 'to', [icon(c.ten, c.chet), sao(c.sao, -6)]),
    c.max > 1 && el('b', 'nhan nhan-to', `x${c.max}`),
    c.chet && el('div', 'mau-chet', [el('i', 'chet'), 'Mẫu chết']),
    el('div', mo.lyDo ? 'con khoa' : 'con', mo.lyDo ?? `Trống ${c.trong} kg`),
    c.max > 1 && [nutSo('tru', -1, c.n, mo.lyDo ? 1 : c.max, (n) => lam.datSo?.(n)), el('div', 'so', String(c.n)), nutSo('cong', 1, c.n, mo.lyDo ? 1 : c.max, (n) => lam.datSo?.(n))],
    tha,
  ];
}

/** Phần tử túi đồ cho lopMan. mo: moHinh của man/cargo.mjs. */
export function dungTui(mo, lam = {}, doc = document) {
  if (!doc.getElementById('dt-tui-kieu')) doc.head.append(Object.assign(el('style', null, KIEU_TUI), { id: 'dt-tui-kieu' }));
  napManhDt(doc);
  const p = mo.capKg > 0 ? Math.min(1, mo.kg / mo.capKg) : 0;
  const muc = mo.day || p >= 1 ? 'day' : p >= 0.8 ? 'cam' : 'nga';
  const ruot = el('i', 'ruot');
  Object.assign(ruot.style, { width: `${108 * p}px`, backgroundImage: `var(--dt-dai-${muc})` });
  const khoa = el('i', 'khoa-dai');
  khoa.style.left = `${6 + 108 * p}px`;
  // Ô trống cho đủ màn đang thấy: 9 ô ở cao 325, 12 ô ở 390.
  const soO = Math.max((globalThis.innerHeight ?? 325) >= 370 ? 12 : 9, Math.ceil(mo.mon.length / 3) * 3);
  const o = Array.from({ length: soO }, (_, i) => {
    const m = mo.mon[i];
    if (!m) return el('div', 'o trong');
    const b = nutDt(`o${m.chon ? ' chon' : ''}`, m.khoa, [
      icon(m.ten, m.chet), sao(m.sao, -3), m.can && el('i', 'can'), m.chet && el('i', 'chet'), m.sl > 1 && el('b', 'nhan', String(m.sl)),
    ], () => lam.chon?.(m.khoa));
    b.setAttribute('aria-label', m.ten);
    return b;
  });
  const luoi = el('div', 'luoi', o);
  luoi.dataset.cuon = 'tui';
  const dong = nutDt('dong', 'dong', [el('i'), el('span', null, 'Đóng')]);
  chiChamTrenNut(dong, () => lam.dong?.());
  dong.dataset.lui = '1';
  const viTri = (lop, x) => { const e = el('i', lop); e.style.left = `${x}px`; return e; };
  const e = el('div', `dt-tui dt-anh${!doc.querySelector('.dt-tui') && !giamChuyenDong() ? ' vao' : ''}`, el('div', 'khoi', [
    viTri('quai', 33), viTri('quai', 145), viTri('quai', 313),
    el('i', 'bat'), el('i', 'ngan'), el('i', 'nap'), el('i', 'ranh'), p > 0 && ruot, khoa,
    el('div', 'kg', `${so(mo.kg)}/${so(mo.capKg)}`),
    luoi, dong, viTri('khoa-cai', 21), viTri('khoa-cai', 163),
    el('div', 'hong', cotMon(mo, lam)),
  ]));
  e.dataset.bay = '1';
  return e;
}
