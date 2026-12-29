// Lớp phủ: phóng khung 1920 x 1080 theo khung game, một màn mở một lúc, giữ chỗ cuộn và focus
// khi vẽ lại, phím. Màn đang mở không chặn mô phỏng: chỗ gọi tự quyết có dừng hay không.
import { el, veLaiPhim } from './bo.mjs';
import { KIEU } from './kieu.mjs';
import { urlHinh } from './hinh-vat.mjs';
import { CO } from './mau.mjs';
import { SCREEN_W } from '../core/camera.mjs';
import { noiTayCam } from './tay-cam.mjs';

// data-ngoai: bấm chuột hay phím tắt được nhưng mũi tên không đi tới (thanh đáy, cột nhóm).
const NHAN_FOCUS = 'button:not([disabled]):not([data-ngoai]), input:not([disabled])';

const chung = new WeakMap();
/** Một lớp cho mỗi khung game: mọi màn và HUD dùng chung. */
export function lopChung(khung) {
  let l = chung.get(khung);
  if (!l) chung.set(khung, l = taoLop(khung));
  return l;
}

export function datKieu(doc) {
  if (doc.getElementById('ui-kieu')) return;
  const s = doc.createElement('style');
  s.id = 'ui-kieu';
  s.textContent = KIEU;
  doc.head.append(s);
}

/** Dòng dưới số ngày khi ngủ dậy (strings.tsv UI_SLEEP_*). loi: lý do ghi bản lưu hỏng, null là đã ghi xong. */
export const chuLuu = (loi) => (loi ? ['Chưa lưu được', loi] : ['Đã lưu']);
const ngu = (ms) => new Promise((xong) => { setTimeout(xong, ms); });

// vao: gắn lớp vào trong phần tử này (trang xem mẫu). Không có thì nổi trên trang, bám theo khung game.
export function taoLop(khung, { doc = document, cua = window, vao = null } = {}) {
  datKieu(doc);
  const hud = el('div', 'ui-hud');
  const lopMan = el('div', 'ui-man-lop');
  const goc = el('div', 'ui-goc', [hud, lopMan]);
  if (!vao) goc.classList.add('noi');
  // Tranh nằm trong gói mở đầu của bản đóng gói nên đi qua urlHinh, kieu.mjs không gọi thẳng đường dẫn anh/. Đặt ở html vì nút trạm trên điện thoại nằm ngoài .ui-goc.
  urlHinh('ui/tranh/ve-tikko.webp').then((f) => doc.documentElement?.style?.setProperty('--hinh-tikko', `url("${f}")`));
  (vao ?? doc.body).append(goc);
  let cu = { khoa: null, chu: null };
  let moBoi = null; // data-khoa của nút đã mở hộp xác nhận

  function canh() {
    const r = khung.getBoundingClientRect();
    if (!vao) Object.assign(goc.style, { left: `${r.left}px`, top: `${r.top}px` });
    // Khung giao diện rộng theo khung game, cao giữ 1080: HUD bám mép thật, màn đầy tự vào giữa (kieu.mjs .rong).
    goc.style.setProperty('--ui-co-rong', `${SCREEN_W}px`);
    goc.classList.toggle('rong', SCREEN_W > CO.rong);
    goc.style.transform = `scale(${r.width / SCREEN_W})`;
    // Cỡ 48 px màn thật tính theo px của khung 1920, cho nút trên màn chạm (ui/cham.mjs). Bản PC không dùng.
    goc.style.setProperty('--nut-cham', `${Math.ceil((48 * SCREEN_W) / (r.width || SCREEN_W))}px`);
    // Một px màn thật bằng mấy px của khung 1920, để phần điện thoại tính px thật (ui/tui.mjs).
    goc.style.setProperty('--px', String(SCREEN_W / (r.width || SCREEN_W)));
  }
  canh();
  cua.addEventListener('resize', canh);
  const theoDoi = cua.ResizeObserver ? new cua.ResizeObserver(canh) : null;
  theoDoi?.observe(khung);

  // Phần trên cùng: hộp xác nhận nếu đang mở, không thì cả màn.
  const xacNhanDangMo = () => lopMan.querySelector('[data-xac-nhan]');
  const tren = () => xacNhanDangMo() ?? lopMan.querySelector('.ui-hop') ?? lopMan;
  const cacNut = () => [...tren().querySelectorAll(NHAN_FOCUS)];

  /** Vẽ màn khi mô hình đổi. khoa: mã màn. dung(model) trả phần tử. */
  function mo(khoa, model, dung) {
    const chu = JSON.stringify(model);
    if (khoa === cu.khoa && chu === cu.chu) return;
    const cungMan = khoa === cu.khoa;
    const coHopCu = cungMan && !!xacNhanDangMo();
    if (!cungMan) { moBoi = null; donBao(); }
    cu = { khoa, chu };
    const dang = cungMan && doc.activeElement && lopMan.contains(doc.activeElement) ? doc.activeElement : null;
    const giu = dang ? { khoa: dang.dataset.khoa, tu: dang.selectionStart, den: dang.selectionEnd } : null;
    const cuon = cungMan ? new Map([...lopMan.querySelectorAll('[data-cuon]')].map((e) => [e.dataset.cuon, e.scrollTop])) : null;
    lopMan.replaceChildren(dung(model));
    for (const e of lopMan.querySelectorAll('[data-cuon]')) e.scrollTop = cuon?.get(e.dataset.cuon) ?? 0;
    // Hộp xác nhận vừa mở: nhớ nút đã mở nó, focus theo data-focus. Vừa đóng: trả focus về nút đó.
    const coHop = !!xacNhanDangMo();
    let nhan = giu?.khoa;
    if (coHop && !coHopCu) { moBoi = nhan ?? null; nhan = null; }
    else if (!coHop && coHopCu) { nhan = moBoi; moBoi = null; }
    const lai = nhan ? cacNut().find((e) => e.dataset.khoa === nhan) : null;
    const dich = lai ?? tren().querySelector('[data-focus]') ?? tren().querySelector('.ui-nut.chinh:not([disabled])') ?? cacNut()[0];
    dich?.focus({ preventScroll: !!lai });
    if (lai && giu && nhan === giu.khoa && giu.tu !== null && giu.tu !== undefined) { try { lai.setSelectionRange(giu.tu, giu.den); } catch { /* kiểu input không có chọn chữ */ } }
  }

  // Đổi màn thì dòng báo cũ tắt.
  function donBao() {
    for (const e of goc.querySelectorAll('.ui-bao:not([data-moi])')) e.remove();
  }

  function dong() {
    if (cu.khoa === null) return;
    cu = { khoa: null, chu: null };
    moBoi = null;
    donBao();
    if (doc.activeElement && lopMan.contains(doc.activeElement)) doc.activeElement.blur();
    lopMan.replaceChildren();
  }

  function phimXuong(e) {
    if (cu.khoa === null) return;
    const o = e.target;
    const nhap = o?.tagName === 'INPUT' && o.type !== 'range'; // thanh kéo vẫn nhận phím tắt
    // Space không được bấm nhầm nút đang focus.
    // Riêng hộp thoại nhận Space để sang câu (data-space).
    if (e.code === 'Space' && !nhap && lopMan.contains(o)) {
      e.preventDefault();
      const n = tren().querySelector('[data-space]');
      if (n && e.type === 'keydown' && !e.repeat) { e.stopPropagation(); n.click(); }
      return;
    }
    if (e.type !== 'keydown') return;
    if (e.code === 'Escape') {
      const lui = tren().querySelector('[data-lui]');
      if (lui) { e.preventDefault(); e.stopPropagation(); lui.click(); }
      return;
    }
    // data-bay: panel mở lúc đang bay (Cargo). Tab để công cụ đóng nó, mũi tên không lái nhân vật.
    const bay = !!lopMan.querySelector('[data-bay]');
    if (!nhap && /^Key[A-Z]$/.test(e.code)) {
      const n = tren().querySelector(`button[data-phim="${e.code.slice(3)}"]:not([disabled])`);
      if (n) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) n.click(); }
      return;
    }
    if (e.code === 'Tab') {
      if (bay) return;
      e.preventDefault();
      e.stopPropagation();
      nhayVung(e.shiftKey ? -1 : 1);
      return;
    }
    const buoc = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.code];
    if (!buoc || (nhap && (e.code === 'ArrowLeft' || e.code === 'ArrowRight'))) return;
    if (!cacNut().length) return;
    e.preventDefault();
    if (bay) e.stopPropagation();
    // Nút trên tranh trạm có láng giềng riêng cho từng mũi tên. Không có láng giềng thì đứng yên.
    const ben = doc.activeElement?.dataset?.ben;
    if (ben) {
      const dich = JSON.parse(ben)[e.code];
      if (dich) cacNut().find((n) => n.dataset.khoa === dich)?.focus();
      return;
    }
    const doi = /Left|Right/.test(e.code) && doc.activeElement?.doiSo;
    if (doi) { doi(buoc); return; } // dòng cài đặt: trái phải đổi giá trị
    ke(cacNut(), buoc);
  }

  const ke = (ds, buoc) => {
    const i = ds.indexOf(doc.activeElement);
    const chan = tren().querySelector('[data-khong-vong]'); // Home: tới đầu hay cuối thì đứng
    const j = chan ? Math.max(0, Math.min(ds.length - 1, i + buoc)) : (i + buoc + ds.length) % ds.length;
    ds[i < 0 ? 0 : j]?.focus();
  };

  // Tab và Shift Tab nhảy giữa các vùng (đầu, từng panel, chân). Chỉ một vùng thì đi từng nút.
  function nhayVung(buoc) {
    const vung = [...tren().querySelectorAll('.ui-dau, .ui-panel, .ui-chan, .nut-hop')].filter((v) => v.querySelector(NHAN_FOCUS));
    if (vung.length < 2) { ke(cacNut(), buoc); return; }
    const i = vung.findIndex((v) => v.contains(doc.activeElement));
    const dich = vung[i < 0 ? 0 : (i + buoc + vung.length) % vung.length];
    (dich.querySelector('.dang-chon:not([disabled])') ?? dich.querySelector(NHAN_FOCUS)).focus();
  }
  let phimChuyen = null; // đang chuyển ngày: mọi phím vào đây, màn bên dưới không nhận
  const chanPhim = (e) => {
    if (!phimChuyen || e.ctrlKey || e.altKey || e.metaKey || /^F\d/.test(e.code)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'keydown' && !e.repeat) phimChuyen();
  };
  cua.addEventListener('keydown', chanPhim, true);
  cua.addEventListener('keyup', chanPhim, true);
  cua.addEventListener('keydown', phimXuong, true);
  cua.addEventListener('keyup', phimXuong, true);
  if (!vao) noiTayCam(cua, () => cu.khoa !== null);
  // Ô phím dựng một lần rồi giữ, nên soát lại mỗi khung: đổi thiết bị là đổi chữ ngay.
  const soatPhim = () => { veLaiPhim(doc); cua.requestAnimationFrame(soatPhim); };
  if (!vao) cua.requestAnimationFrame?.(soatPhim);

  let oFps = null;
  return {
    goc, hud, mo, dong, canh,
    // Số khung hình nằm trên mọi màn. chu rỗng thì gỡ.
    fps(chu) {
      if (!chu) { oFps?.remove(); oFps = null; return; }
      if (!oFps) goc.append(oFps = el('div', 'ui-fps'));
      if (oFps.textContent !== chu) oFps.textContent = chu;
    },
    dangMo: () => cu.khoa,
    // Che kín màn rồi mới chạy lam (việc nặng), khung mới đã vẽ xong thì mở sáng. Hai lần chờ khung: lần đầu mới chạy trước khi khung che lên màn.
    async che(chu, lam) {
      const e = el('div', 'ui-che', chu);
      e.setAttribute('role', 'status');
      goc.append(e);
      const haiKhung = async () => { for (let i = 0; i < 2; i++) await new Promise((r) => { cua.requestAnimationFrame(r); }); };
      try { await haiKhung(); lam(); await haiKhung(); } finally {
        e.classList.add('mo');
        setTimeout(() => e.remove(), 200);
      }
    },
    /** Màn chuyển ngày (GD-134), khoảng 3 giây: tối dần, lam() chạy lúc đã tối, số ngày lật, sáng lại. Sau giây đầu bấm gì cũng bỏ qua phần còn lại.
     *  loi(): lý do ghi bản lưu hỏng, có thì đứng lại chờ bấm. phat(false | true): nắp buồng đóng, mở. */
    async quaNgay({ ngay, lam, loi, phat, tinh = false }) {
      const luu = el('div', 'luu');
      const e = el('div', `ui-qua-ngay${tinh ? ' tinh' : ''}`, [el('div', 'so', [el('span', 'cu', `Ngày ${ngay}`), el('span', 'moi', `Ngày ${ngay + 1}`)]), luu]);
      e.setAttribute('role', 'status');
      const dau = cua.performance.now();
      let bam;
      const daBam = new Promise((xong) => { bam = () => { if (cua.performance.now() - dau >= 1000) xong(true); }; });
      phimChuyen = bam;
      e.addEventListener('pointerdown', bam);
      goc.append(e);
      try {
        phat?.(false);
        await ngu(600);
        if (lam()?.ok === false) return;
        const hong = loi?.();
        e.classList.add('lat');
        luu.append(...chuLuu(hong).map((chu) => el('div', null, chu)), ...(hong ? [el('div', 'ui-phu', 'Bấm phím bất kỳ để chơi tiếp')] : []));
        const voi = await (hong ? daBam : Promise.race([daBam, ngu(1600)]));
        phat?.(true);
        if (!tinh) { goc.classList.add('vua-day'); setTimeout(() => goc.classList.remove('vua-day'), 1600); }
        e.classList.add('mo', ...(voi ? ['voi'] : []));
        phimChuyen = null;
        await ngu(voi ? 200 : 800);
      } finally {
        phimChuyen = null;
        e.remove();
      }
    },
    /** Dải ngang giữa màn trong một giây: đổi buổi mà không qua ngày. Hộp đang mở ẩn đi, hết dải mới hiện lại. */
    async dai(chu) {
      const e = el('div', 'ui-dai-pha', chu);
      e.setAttribute('role', 'status');
      const tat = () => e.remove();
      goc.append(e);
      cua.addEventListener('pointerdown', tat, { capture: true, once: true });
      await ngu(1200);
      cua.removeEventListener('pointerdown', tat, true);
      e.remove();
    },
    // Dòng báo (bo.baoDong) nổi trên mọi màn, chỉ giữ dòng mới nhất. Dòng đăng cùng lượt với việc đổi màn thì đi theo màn mới.
    bao(e) {
      for (const cuBao of goc.querySelectorAll('.ui-bao')) cuBao.remove();
      e.dataset.moi = '1';
      queueMicrotask(() => delete e.dataset.moi);
      goc.append(e);
    },
    huy() {
      cua.removeEventListener('keydown', chanPhim, true);
      cua.removeEventListener('keyup', chanPhim, true);
      cua.removeEventListener('keydown', phimXuong, true);
      cua.removeEventListener('keyup', phimXuong, true);
      cua.removeEventListener('resize', canh);
      theoDoi?.disconnect();
      goc.remove();
    },
  };
}
