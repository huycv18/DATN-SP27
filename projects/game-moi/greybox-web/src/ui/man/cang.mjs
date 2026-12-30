// UI-40 HUD cảng, phần ở mép màn: thời gian, Tally, Menu còn lại, tàu chờ ngoài, một dòng gợi ý (ux-ui.md 2.7, 2.14).
// Đơn, máy, nhiệt, chất thải, thẻ tại chỗ bám theo vật nên vẽ trên canvas: src/render/cang-hud.mjs.
//   moHinh(ctx, giay, nho) -> mô hình | null   (null: không trong phiên)
//   capNhatCang(ctx, giay)   gọi mỗi khung hình lúc ở cảng
import { el, phim } from '../bo.mjs';
import { hinhVat, hinhMa, tachTien } from '../hinh-vat.mjs';
import { lopChung } from '../lop.mjs';
import { so, productName, parseKey } from '../../trade/menu.mjs';
import { SO_TAM } from '../../trade/so-tam.mjs';
import { giamChuyenDong, giamNhapNhay, mayManCham } from '../../data/cai-dat.mjs';
import { nhanPhim } from '../../data/nhan-phim.mjs';
import { le, SCREEN_W } from '../../core/camera.mjs';
import { portCamera } from '../../render/cang.mjs';
import { datBangDt, tenGon as tenNgan } from '../../render/cang-hud.mjs';

export const id = 'cang';
export const hud = true;

const GIAY_CONG = 1.5; // số "+n Tally" hiện bao lâu
const DONG_MENU = 4;   // quá số này thì gộp dòng cuối, để thẻ không chạm khu máy
const GIAY_CUOI = 10;  // HCH-01

const tenGon = (ctx, key) => {
  const { productId, star } = parseKey(key);
  return `${productName(ctx, productId)}${star === null ? '' : star === 0 ? ' ✕ chết' : ` ${star}★`}`;
};

// Lần đầu gặp mỗi loại dịch vụ: một câu cách làm (strings.tsv hint.svc.*). Làm xong một lần thì thôi.
export const CACH_LAM = {
  recharge: 'Giữ E, thả khi thanh vào vùng sáng',
  hull: 'Đến từng điểm hở sát tàu, giữ E để vá',
  diag: 'Chọn module sóng đứt, nhấp lệch nhịp',
};
// Màn chạm không có phím E: gọi đúng tên nút trên màn (ui/cham.mjs).
export const CACH_CHAM = {
  ...CACH_LAM,
  recharge: 'Giữ nút Nạp, thả khi thanh vào vùng sáng',
  hull: 'Đến từng điểm hở sát tàu, giữ nút Vá',
};
const theoNut = (phim, cham) => (nhanPhim('E') === null ? cham : phim);
function dichVuMoi(ctx) {
  const t = ctx.trade;
  const p = t.prompt;
  const xa = (i) => Math.hypot(t.layout.docks[i].x - t.player.x, t.layout.docks[i].z - t.player.z);
  const [moi] = t.docks.map((d) => ({ i: d.index, v: d.ship?.service }))
    .filter(({ i, v }) => v && (v.state === 'accepted' || (v.state === 'offered' && p?.type === 'accept' && p.i === i)) && ctx.game.flags?.dichVu?.[v.kind] !== 'xong')
    .sort((a, b) => xa(a.i) - xa(b.i)); // nhận hai tàu thì chỉ việc của tàu đang đứng gần
  return moi ? theoNut(CACH_LAM, CACH_CHAM)[moi.v.kind] : null;
}

const DUT_NHIP = [1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1]; // module lỗi: mỗi số một nhịp, 1 là sáng
/** Bảng chẩn đoán, null khi không mở. Năm module thường nhấp đều nhưng lệch pha nhau, module lỗi nhấp đứt nhịp. Giảm chuyển động thì đứng yên, còn khác hình sóng. */
export function moHinhBang(ctx) {
  const t = ctx.trade;
  const { ship } = t.docks[t.board] ?? {};
  const dv = ship?.service;
  if (dv?.kind !== 'diag') return null;
  const n = Math.floor(t.time * SO_TAM.dichVu.nhipTinHieu);
  const tinh = giamChuyenDong() || giamNhapNhay();
  return {
    cho: dv.wait > 0, // không ghi số giây, khách còn chờ bao lâu xem ở vạch trên thẻ (GD-190)
    o: Array.from({ length: SO_TAM.dichVu.soModule }, (_, i) => {
      const la = i + 1 === dv.loi;
      return { la, sang: tinh || (la ? DUT_NHIP[n % DUT_NHIP.length] === 1 : (n + i) % 2 === 0), sai: dv.wait > 0 && dv.sai === i + 1 };
    }),
  };
}

// Việc nên làm ngay, một dòng. Phiên hướng dẫn chỉ từng bước, phiên thường chỉ nói khi có gì đang kẹt.
function goiY(ctx) {
  const t = ctx.trade;
  const don = t.orders[0];
  if (t.stage === 'tutorial') {
    if (!t.docks.some((d) => d.ship)) return t.time < 5 ? 'Tikko sắp tới. Chờ tàu cập dock' : 'Chờ tàu đầu tiên';
    if (!don) return t.stats.delivered ? 'Xong đơn đầu tiên' : 'Tàu đang cập. Đơn sẽ hiện cạnh tàu';
    if (t.hand === don.key) return `Mang hàng tới dock ${don.dock + 1} rồi ${theoNut('bấm E để giao', 'bấm Giao')}`;
    if (t.counter.includes(don.key)) return `Hàng đã ra quầy. Tới quầy, ${theoNut('bấm E để lấy', 'bấm Lấy')}`;
    return 'Fabricator tự chế theo đơn. Chờ hàng ra quầy';
  }
  const moi = dichVuMoi(ctx);
  if (moi) return moi;
  if (t.overheated) return `Máy quá nhiệt: tới chỗ Làm mát, ${theoNut('giữ E', 'giữ nút Làm mát')}`;
  if (t.fab.blocked.includes('khay chất thải đầy')) return `Khay chất thải đầy: tới khay, ${theoNut('giữ E để nén', 'giữ nút Nén rác')}`;
  if (t.fab.blocked.includes('quầy đầy')) return 'Quầy đầy: lấy bớt hàng đi giao hoặc cất vào ô cất';
  const ket = t.docks.find((d) => d.needsReset);
  if (ket && t.queue.length) return `Có tàu chờ: tới dock ${ket.index + 1}, ${theoNut('giữ E để mở khóa cập', 'giữ nút Mở khóa')}`;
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
  const hang = t.stats.goods;
  if (nho.phien !== t) Object.assign(nho, { phien: t, tally, hang, cong: 0, luc: -99 });
  // G34b: tiền giao hàng bay lên sau khi chỗ hỏng đã lành. Đang đợi mà có thêm thì cộng dồn.
  if (tally > nho.tally) Object.assign(nho, { cong: (giay < nho.luc ? nho.cong : 0) + tally - nho.tally, luc: giay + (hang > nho.hang ? SO_TAM.lanhGiay : 0), tally, hang });
  return {
    gio: `Còn ${Math.floor(con / 60)}:${String(con % 60).padStart(2, '0')}`,
    gap: con <= GIAY_CUOI,
    ngung: t.stage !== 'tutorial' && t.time >= so(ctx, 'TradeSession', 'ArrivalWindowEnd') ? 'Ngừng nhận tàu' : null,
    tally: `Tally ${tally}`,
    cong: giay >= nho.luc && giay - nho.luc < GIAY_CONG ? `+${nho.cong} Tally` : null,
    cho: t.queue.length ? `Tàu chờ ngoài: ${t.queue.length}` : null,
    menu: gonMenu(Object.entries(t.menu).map(([key, tong]) => {
      const con1 = tong - (t.sold[key] ?? 0) - (t.reserved[key] ?? 0);
      const { productId, star } = parseKey(key);
      return { ma: productId, ngan: tenNgan(productName(ctx, productId)), sao: star || 0, chet: star === 0, ten: tenGon(ctx, key), con: con1 > 0 ? `${con1}/${tong}` : 'Hết suất', het: con1 <= 0 };
    })),
    goiY: goiY(ctx),
    bang: moHinhBang(ctx),
  };
}

const chu = (e, v) => {
  const s = v ?? '';
  if (e.textContent !== s) e.replaceChildren(...tachTien(s));
  e.hidden = !s;
};

// Mỗi ô một độ cao và một pha, để phải nhìn từng sóng. Sóng của module lỗi đứt một nhịp ở giữa.
const CAO = [18, 13, 16, 11, 15, 12];
const songCua = (i, la) => `M${Array.from({ length: 41 }, (_, k) => {
  const x = 4 + k * 3;
  return `${x} ${(24 - (la && x > 50 && x < 78 ? 0 : CAO[i % CAO.length] * Math.sin(((x + i * 7) / 24) * 2 * Math.PI))).toFixed(1)}`;
}).join('L')}`;
// Sáu nút giữ nguyên phần tử, chỉ đổi lớp: vẽ lại theo nhịp nhấp thì cú bấm chuột bị mất.
function taoBang(chon) {
  const dong = el('div', 'dong');
  const o = Array.from({ length: SO_TAM.dichVu.soModule }, (_, i) => {
    const song = el('span', 'song');
    const b = el('button', 'ui-nut', [phim(String(i + 1)), song]);
    b.type = 'button';
    b.setAttribute('aria-label', `Module ${i + 1}`);
    b.addEventListener('mousedown', (e) => e.preventDefault()); // không giữ focus, để Space và Enter không bấm lại
    b.addEventListener('click', () => chon(i + 1));
    return { b, song, la: null };
  });
  const goc = el('div', 'ui-tam ui-cang-bang', [el('div', 'dau-bang', [el('span', null, 'Module nào có tín hiệu lạ?')]), el('div', 'luoi', o.map((x) => x.b)), dong]);
  goc.capNhat = (mo) => {
    goc.hidden = !mo;
    if (!mo) return;
    chu(dong, mo.cho ? 'Chưa đúng, thử lại' : theoNut('Bấm 1 đến 6 hoặc bấm chuột. Esc để thôi', 'Chạm module để chọn, đi ra để thôi'));
    dong.classList.toggle('ui-chu-nguy', mo.cho);
    mo.o.forEach((m, i) => {
      const x = o[i];
      if (x.la !== m.la) { x.la = m.la; x.song.innerHTML = `<svg viewBox="0 0 128 48"><path d="${songCua(i, m.la)}"/></svg>`; }
      x.b.classList.toggle('sang', m.sang);
      x.b.classList.toggle('nguy', m.sai);
    });
  };
  return goc;
}

export function taoHudCang(chon = () => {}) {
  const gio = el('div', 'ui-to');
  const ngung = el('div');
  const goi = el('div', 'ui-tam ui-cang-goi');
  const giua = el('div', 'ui-cang-gio', el('div', 'ui-tam', [gio, ngung]));

  const tally = el('div', 'ui-to');
  const cong = el('div', 'ui-dam ui-chu-dat');
  const cho = el('div', 'cho');
  const phai = el('div', 'ui-tam ui-cang-tally', [cong, cho, tally]);

  const ds = el('div', 'ds');
  const menu = el('div', 'ui-tam ui-cang-menu', ds);

  const bang = taoBang(chon);
  const goc = el('div', 'ui-hud-man ui-cang', [menu, giua, phai, goi, bang]);
  let menuCu = '';

  goc.capNhat = (mo) => {
    goc.hidden = !mo;
    if (!mo) return;
    chu(gio, mo.gio);
    gio.classList.toggle('ui-chu-nguy', !!mo.gap);
    chu(ngung, mo.ngung);
    chu(tally, mo.tally);
    chu(cong, mo.cong);
    chu(cho, mo.cong ? null : mo.cho); // một hàng: vừa cộng tiền thì chữ tàu chờ nhường chỗ
    chu(goi, mo.goiY);
    bang.capNhat(mo.bang);
    const s = JSON.stringify(mo.menu);
    if (s === menuCu) return;
    menuCu = s;
    ds.replaceChildren(...mo.menu.map((m) => {
      const h = el('div', `mon${m.het ? ' het' : ''}${m.chet ? ' chet' : ''}`, [
        m.ma ? hinhMa(m.ma) : hinhVat(m.ten),
        // "Hết suất" đứng dưới tên: để bên phải thì thẻ rộng ra, đè bảng Fabricator, còn bỏ tên thì không biết món nào hết.
        el('span', 'ten', [el('span', null, m.ngan ?? m.ten), el('span', 'duoi', [m.sao ? el('small', 'sao', '★'.repeat(m.sao)) : m.chet && el('small', null, '✕ Chết'), m.het && el('small', null, m.con)])]),
        el('b', m.het ? 'het' : null, m.het ? 'Hết' : m.con)]); // máy tính giấu chữ Hết, đã có Hết suất dưới tên
      h.setAttribute('aria-label', `${m.ten}, ${m.con}`);
      return h;
    }));
  };
  // Tiền bay từ tàu vừa trả lên ô Tally, tu là điểm trên trang.
  goc.bayTien = (tu, so, cham) => {
    const nua = mayManCham() ? 42 : 22; // nửa bề ngang đồng tiền, theo .dong-tien
    const n = Math.min(6, 2 + Math.ceil(so / 40));
    const khung = goc.getBoundingClientRect();
    const o = tally.getBoundingClientRect();
    const ti = khung.width / goc.offsetWidth || 1; // giao diện đang phóng thu
    const p = (x, y) => [(x - khung.left) / ti - nua, (y - khung.top) / ti - nua];
    const [x0, y0] = p(tu.x, tu.y);
    const [x1, y1] = p(o.left + o.height / 2, o.top + o.height / 2);
    for (let i = 0; i < n; i++) {
      const e = hinhMa('TALLY', 'dong-tien');
      if (!e || !e.animate || giamChuyenDong()) { if (i < 2) cham(i); continue; }
      const [xg, yg] = [x0 + (i - (n - 1) / 2) * 30, y0 - 70 - 18 * (i % 2)]; // bung lên khỏi tàu trước, rồi mới bay về ô tiền
      const d = (x, y, k) => `translate(${x}px,${y}px) scale(${k})`;
      goc.append(e);
      const a = e.animate([
        { transform: d(x0, y0, 0.4), opacity: 0, easing: 'ease-out' },
        { transform: d(xg, yg, 1.15), opacity: 1, offset: 0.35, easing: 'ease-in' },
        { transform: d(x1, y1, 0.75), opacity: 1 },
      ], { duration: 750, delay: i * 90, fill: 'both' });
      a.onfinish = () => {
        e.remove();
        tally.animate([{ transform: 'scale(1.18)' }, { transform: 'none' }], 140);
        cham(i);
      };
    }
  };
  goc.choBang = () => datBangDt(le() + giua.offsetLeft, giua.offsetTop + giua.offsetHeight); // điện thoại: bảng máy trên canvas nằm dưới ô giờ
  return goc;
}

export function dung(mo) {
  const e = taoHudCang();
  e.capNhat(mo);
  return e;
}

const noi = new WeakMap();

/** Trả false khi không có DOM (test) thì không làm gì. */
export function capNhatCang(ctx, giay, cam) {
  if (typeof document === 'undefined' || !ctx.render?.canvas) return false;
  let s = noi.get(ctx);
  if (!s) {
    s = { e: taoHudCang((pick) => ctx.events.emit('trade:board', { pick })), nho: {}, goi: false, dock: 0, daBay: -99 };
    noi.set(ctx, s);
    for (const su of ['trade:served', 'trade:service']) ctx.events.on(su, ({ dock }) => { s.dock = dock; }); // tiền bay ra từ tàu trả sau cùng
    // Bảng chẩn đoán đang mở thì Esc đóng bảng, không mở Tạm dừng.
    window.addEventListener('keydown', (e) => {
      if (e.code !== 'Escape' || s.e.hidden || ctx.game?.where !== 'port' || (ctx.trade?.board ?? null) === null || ctx.debug?.paused) return;
      e.preventDefault();
      e.stopPropagation();
      ctx.events.emit('trade:board', { dong: true });
    }, true);
    lopChung(ctx.render.canvas).hud.append(s.e);
    // Khung nào không ở cảng thì không được gọi, HUD ẩn theo.
    ctx.render.addOverlay(() => {
      if (!s.goi) s.e.hidden = true;
      s.goi = false;
    });
  }
  s.goi = true;
  s.e.capNhat(moHinh(ctx, giay, s.nho));
  const { nho } = s;
  if (cam && nho.phien === ctx.trade && nho.cong > 0 && nho.luc !== s.daBay && giay >= nho.luc) {
    s.daBay = nho.luc;
    const d = ctx.trade.layout.docks[s.dock];
    const p = portCamera(cam).toScreen(d.x, d.z, 1);
    const k = ctx.render.canvas.getBoundingClientRect();
    s.e.bayTien({ x: k.left + (p.x * k.width) / SCREEN_W, y: k.top + (p.y * k.width) / SCREEN_W }, nho.cong, (i) => ctx.events.emit('ui:dongTien', { i }));
  }
  if (mayManCham()) s.e.choBang();
  return true;
}

const GOC = {
  gio: 'Còn 4:35', gap: false, ngung: null, tally: 'Tally 0', cong: null, cho: null,
  menu: [{ ten: 'Hàng phế liệu', con: '8/10', het: false }, { ten: 'Hàng Driftmoth 2★', con: '1/2', het: false }], goiY: null,
};
export const mau = {
  'Chờ tàu': { ...GOC, goiY: 'Chờ tàu đầu tiên' },
  'Hướng dẫn': { ...GOC, menu: [{ ten: 'Hàng phế liệu', con: 'Hết suất', het: true }], goiY: 'Fabricator tự chế theo đơn. Chờ hàng ra quầy' },
  'Bảng chẩn đoán': { ...GOC, goiY: CACH_LAM.diag, bang: { cho: true, o: [0, 1, 2, 3, 4, 5].map((i) => ({ la: i === 4, sang: i !== 4, sai: i === 1 })) } },
  'Cuối phiên, đủ thứ': {
    gio: 'Còn 0:08', gap: true, ngung: 'Ngừng nhận tàu', tally: 'Tally 1284', cong: '+262 Tally', cho: 'Tàu chờ ngoài: 3',
    menu: [{ ten: 'Hàng nước tinh khiết', con: '12/20', het: false }, { ten: 'Hàng đồ Trái Đất', con: 'Hết suất', het: true },
      { ten: 'Hàng Skitter Ray ✕ chết', con: '10/12', het: false }, { ten: 'Hàng Skitter Ray 3★', con: '10/12', het: false }],
    goiY: 'Quầy đầy: lấy bớt hàng đi giao hoặc cất vào ô cất',
  },
};
