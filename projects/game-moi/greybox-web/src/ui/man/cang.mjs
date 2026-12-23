// UI-40 HUD cảng, phần ở mép màn: thời gian, Tally, Menu còn lại, tàu chờ ngoài, một dòng gợi ý (ux-ui.md 2.7, 2.14).
// Đơn, máy, nhiệt, chất thải, thẻ tại chỗ bám theo vật nên vẽ trên canvas: src/render/cang-hud.mjs.
//   moHinh(ctx, giay, nho) -> mô hình | null   (null: không trong phiên)
//   capNhatCang(ctx, giay)   gọi mỗi khung hình lúc ở cảng
import { el, hang, phim } from '../bo.mjs';
import { lopChung } from '../lop.mjs';
import { so, productName, parseKey } from '../../trade/menu.mjs';

export const id = 'cang';
export const hud = true;

const GIAY_CONG = 1.5; // số "+n Tally" hiện bao lâu
const DONG_MENU = 5;   // quá số này thì gộp dòng cuối, để thẻ không chạm khu máy
const GIAY_CUOI = 10;  // HCH-01

const tenGon = (ctx, key) => {
  const { productId, star } = parseKey(key);
  return `${productName(ctx, productId)}${star === null ? '' : star === 0 ? ' ✕ chết' : ` ${star}★`}`;
};

// Việc nên làm ngay, một dòng. Phiên hướng dẫn chỉ từng bước, phiên thường chỉ nói khi có gì đang kẹt.
function goiY(ctx) {
  const t = ctx.trade;
  const don = t.orders[0];
  if (t.stage === 'tutorial') {
    if (!t.docks.some((d) => d.ship)) return t.time < 5 ? 'Tikko sắp tới. Chờ tàu cập dock' : 'Chờ tàu đầu tiên';
    if (!don) return t.stats.delivered ? 'Xong đơn đầu tiên' : 'Tàu đang cập. Đơn sẽ hiện cạnh tàu';
    if (t.hand === don.key) return `Mang hàng tới dock ${don.dock + 1} rồi bấm E để giao`;
    if (t.counter.includes(don.key)) return 'Hàng đã ra quầy. Tới quầy, bấm E để lấy';
    return 'Fabricator tự chế theo đơn. Chờ hàng ra quầy';
  }
  if (t.overheated) return 'Máy quá nhiệt: tới chỗ Làm mát, giữ E';
  if (t.fab.blocked.includes('khay chất thải đầy')) return 'Khay chất thải đầy: tới khay, giữ E để nén';
  if (t.fab.blocked.includes('quầy đầy')) return 'Quầy đầy: lấy bớt hàng đi giao hoặc cất vào ô cất';
  const ket = t.docks.find((d) => d.needsReset);
  if (ket && t.queue.length) return `Có tàu chờ: tới dock ${ket.index + 1}, giữ E để mở khóa neo`;
  if (!t.stats.taken && !t.docks.some((d) => d.ship)) return 'Chờ tàu đầu tiên';
  return null;
}

// Món còn suất lên trước, món hết xuống dưới.
function gonMenu(ds) {
  const xep = [...ds.filter((m) => !m.het), ...ds.filter((m) => m.het)];
  if (xep.length <= DONG_MENU) return xep;
  const du = xep.slice(DONG_MENU - 1);
  return [...xep.slice(0, DONG_MENU - 1), { ten: `Và ${du.length} món nữa`, con: '', het: du.every((m) => m.het) }];
}

export function moHinh(ctx, giay = 0, nho = {}) {
  const t = ctx.trade;
  if (ctx.game?.where !== 'port' || t?.state !== 'open') return null;
  const con = Math.max(0, Math.ceil(t.duration - t.time - 1e-9));
  const tally = t.stats.goods + t.stats.tips + t.stats.services;
  if (nho.phien !== t) Object.assign(nho, { phien: t, tally, cong: 0, luc: -99 });
  if (tally > nho.tally) Object.assign(nho, { cong: tally - nho.tally, luc: giay, tally });
  return {
    gio: `Còn ${Math.floor(con / 60)}:${String(con % 60).padStart(2, '0')}`,
    gap: con <= GIAY_CUOI,
    ngung: t.stage !== 'tutorial' && t.time >= so(ctx, 'TradeSession', 'ArrivalWindowEnd') ? 'Ngừng nhận tàu' : null,
    tally: `Tally ${tally}`,
    cong: giay - nho.luc < GIAY_CONG ? `+${nho.cong} Tally` : null,
    cho: t.queue.length ? `Tàu chờ ngoài: ${t.queue.length}` : null,
    menu: gonMenu(Object.entries(t.menu).map(([key, tong]) => {
      const con1 = tong - (t.sold[key] ?? 0) - (t.reserved[key] ?? 0);
      return { ten: tenGon(ctx, key), con: con1 > 0 ? `${con1}/${tong}` : 'Hết suất', het: con1 <= 0 };
    })),
    goiY: goiY(ctx),
  };
}

const chu = (e, v) => {
  const s = v ?? '';
  if (e.textContent !== s) e.textContent = s;
  e.hidden = !s;
};
const dat = (e, kieu) => { Object.assign(e.style, kieu); return e; };

export function taoHudCang() {
  const gio = dat(el('div'), { fontSize: 'var(--ui-co-panel)', fontWeight: '700' });
  const ngung = el('div');
  const theGio = dat(el('div', 'ui-hud-the', [gio, ngung]), { textAlign: 'center' });
  const goi = el('div', 'ui-hud-the amber');
  const giua = dat(el('div', null, [theGio]), { position: 'absolute', left: '768px', width: '384px', top: '54px', display: 'flex', justifyContent: 'center' });

  const tally = dat(el('div'), { fontSize: 'var(--ui-co-panel)', fontWeight: '700' });
  const cong = dat(el('div'), { color: 'var(--ui-dat)', fontWeight: '700' });
  const cho = dat(el('div'), { color: 'var(--ui-amber)', fontWeight: '600' });
  const phai = dat(el('div', 'ui-hud-the', [tally, cong, cho]), { position: 'absolute', right: '96px', top: '54px', textAlign: 'right' });

  const ds = dat(el('div'), { display: 'flex', flexDirection: 'column', gap: '4px' });
  const menu = dat(el('div', 'ui-hud-the', [dat(el('div', null, 'Còn nhận đơn'), { color: 'var(--ui-chu-phu)' }), ds]), { position: 'absolute', left: '96px', top: '54px', width: '360px' });

  const phimDung = dat(el('div', null, [phim('W A S D'), ' Đi   ', phim('E'), ' Lấy, đặt, giao, giữ để làm   ', phim('Esc'), ' Tạm dừng']), {
    color: 'var(--ui-chu-phu)', fontSize: 'var(--ui-co-phu)', whiteSpace: 'pre',
  });
  const duoi = dat(el('div', null, [goi, dat(el('div', 'ui-hud-the', phimDung), {})]), {
    position: 'absolute', left: '96px', bottom: '54px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px',
  });
  const goc = el('div', 'ui-hud-man', [menu, giua, phai, duoi]);
  let menuCu = '';

  goc.capNhat = (mo) => {
    goc.hidden = !mo;
    if (!mo) return;
    chu(gio, mo.gio);
    gio.style.color = mo.gap ? 'var(--ui-nguy)' : '';
    chu(ngung, mo.ngung);
    chu(tally, mo.tally);
    chu(cong, mo.cong);
    chu(cho, mo.cho);
    chu(goi, mo.goiY);
    const s = JSON.stringify(mo.menu);
    if (s === menuCu) return;
    menuCu = s;
    ds.replaceChildren(...mo.menu.map((m) => dat(hang({ nhan: m.ten, giaTri: m.con }), { minHeight: '0', padding: '4px 8px', color: m.het ? 'var(--ui-chu-phu)' : '' })));
  };
  return goc;
}

export function dung(mo) {
  const e = taoHudCang();
  e.capNhat(mo);
  return e;
}

const noi = new WeakMap();

/** Trả false khi không có DOM (test) thì không làm gì. */
export function capNhatCang(ctx, giay) {
  if (typeof document === 'undefined' || !ctx.render?.canvas) return false;
  let s = noi.get(ctx);
  if (!s) {
    s = { e: taoHudCang(), nho: {}, goi: false };
    noi.set(ctx, s);
    lopChung(ctx.render.canvas).hud.append(s.e);
    // Khung nào không ở cảng thì không được gọi, HUD ẩn theo.
    ctx.render.addOverlay(() => {
      if (!s.goi) s.e.hidden = true;
      s.goi = false;
    });
  }
  s.goi = true;
  s.e.capNhat(moHinh(ctx, giay, s.nho));
  return true;
}

const GOC = {
  gio: 'Còn 4:35', gap: false, ngung: null, tally: 'Tally 0', cong: null, cho: null,
  menu: [{ ten: 'Hàng phế liệu', con: '8/10', het: false }, { ten: 'Hàng Driftmoth 2★', con: '1/2', het: false }], goiY: null,
};
export const mau = {
  'Chờ tàu': { ...GOC, goiY: 'Chờ tàu đầu tiên' },
  'Hướng dẫn': { ...GOC, menu: [{ ten: 'Hàng phế liệu', con: 'Hết suất', het: true }], goiY: 'Fabricator tự chế theo đơn. Chờ hàng ra quầy' },
  'Cuối phiên, đủ thứ': {
    gio: 'Còn 0:08', gap: true, ngung: 'Ngừng nhận tàu', tally: 'Tally 1284', cong: '+262 Tally', cho: 'Tàu chờ ngoài: 3',
    menu: [{ ten: 'Hàng nước tinh khiết', con: '12/20', het: false }, { ten: 'Hàng đồ Trái Đất', con: 'Hết suất', het: true },
      { ten: 'Hàng Skitter Ray ✕ chết', con: '10/12', het: false }, { ten: 'Hàng Skitter Ray 3★', con: '10/12', het: false }],
    goiY: 'Quầy đầy: lấy bớt hàng đi giao hoặc cất vào ô cất',
  },
};
