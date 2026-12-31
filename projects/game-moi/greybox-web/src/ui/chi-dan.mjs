// Thanh chỉ dẫn ở đáy màn và vòng sáng ở đích (demo-d4.md mục 2). Mô hình: src/tools/chi-dan.mjs.
import { el } from './bo.mjs';
import { giamChuyenDong, mayManCham } from '../data/cai-dat.mjs';
import { CHU, CHU_CHAM, CHU_MAY, PHIM, PHIM_CHAM, PHIM_TAY } from '../data/chi-dan.mjs';
import { MAU } from './mau.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { thayTrenMan, pxMay, vungAn } from '../render/nhan.mjs';
import { choDau, oDauVe } from '../render/dau-ve.mjs';
import { anhMan } from './hinh-vat.mjs';

/** Tách '{move} để bay' thành [{ phim }, 'chữ']. cham: lấy câu viết riêng cho màn chạm nếu có. */
export function tachChu(ma, rieng = {}, cham = false) {
  return ((cham && CHU_CHAM[ma]) || CHU[ma] || (!cham && CHU_MAY[ma]) || '').split(/(\{\w+\})/).filter(Boolean).map((t) => {
    const k = /^\{(\w+)\}$/.exec(t)?.[1];
    return k ? { phim: rieng[k] ?? PHIM[k] ?? k } : t;
  });
}

/** Tên nút theo thứ đang cầm (input.kieu()). Chưa dùng gì thì theo máy: màn chạm hay bàn phím. */
export function phimTheo(rieng, kieu, manCham) {
  const dung = kieu ?? (manCham ? 'cham' : 'phim');
  if (dung === 'tay') return { ...rieng, ...PHIM_TAY };
  if (dung === 'cham') return { ...rieng, ...PHIM_CHAM };
  return rieng;
}

/** Không phải màn chạm: bàn phím hoặc tay cầm, kể cả máy chạm cắm bàn phím. */
export const laMayTinh = (kieu, trang = globalThis.document) => (kieu ?? (trang?.documentElement?.classList.contains('cham') ? 'cham' : 'phim')) !== 'cham';

export function taoThanh() {
  const e = el('div', 'ui-chi-dan');
  e.setAttribute('role', 'status');
  e.hidden = true;
  let cu = '';
  let nutBay = [];
  let henTat;
  const tatHinh = () => {
    clearTimeout(henTat);
    for (const nut of nutBay) delete nut.dataset.goiyBay;
    nutBay = [];
  };
  /** o: 'bay', 'tran' (đang đánh Scrapmaw), 'cang', 'tram' (đang đi trong trạm) hay 'man', để thanh không đè lên thứ khác trên màn. */
  e.capNhat = (mo, o, kieu) => {
    const goc = e.ownerDocument?.documentElement;
    if (goc) {
      Object.assign(goc.dataset, { goiy: [mo?.ma, ...(mo?.hieu ?? [])].filter(Boolean).join(' '), goiyO: mo?.phim?.slot ?? '', goiyTinh: giamChuyenDong() ? '1' : '' });
      if (mo?.bayHinh && !goc.dataset.goiyTinh && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        tatHinh();
        // Gắn vào nút hiện tại để nút dựng lại không chạy lại hoạt hình.
        nutBay = goc.querySelectorAll('[data-khoa="Sổ tay"], .dt .dt-tram button:nth-child(1)');
        for (const nut of nutBay) nut.dataset.goiyBay = '1';
        henTat = setTimeout(tatHinh, 1200);
      } else if (nutBay.length && (goc.dataset.goiyTinh || !mo?.hieu?.includes('tut.t65'))) tatHinh();
      for (const k of ['oxy', 'mat']) goc.style?.setProperty(`--goiy-${k}`, mo?.phim?.[k] ?? 0); // đoạn Oxy vừa mất (tut.t31)
    }
    e.hidden = !mo?.ma;
    if (!mo?.ma) { cu = ''; return; }
    e.dataset.o = o;
    e.classList.toggle('canh', mo.canh);
    e.classList.toggle('chi-dong-ho', mo.ma === 'tut.t67');
    const trang = e.ownerDocument;
    const manCham = !!trang?.documentElement?.classList.contains('cham');
    const dungCham = !laMayTinh(kieu, trang);
    const phimO = phimTheo(mo.phim, kieu, manCham);
    if (mo.ma === 'tut.t01' && dungCham) e.hidden = true; // GD-205: màn chạm đã có ô nhiệm vụ và vệt sáng nói thay
    const s = JSON.stringify([mo.ma, phimO, dungCham]);
    if (s === cu) return;
    cu = s;
    e.replaceChildren(...tachChu(mo.ma, phimO, dungCham).map((t) => (t.phim ? el('kbd', null, t.phim) : el('span', null, t))));
  };
  return e;
}

const GIU_MUI = 0.25; // giây giữ kim sau khi đích lọt vào màn, để đích thập thò ở mép không làm nháy
let khuatLuc = -Infinity;
/** Vòng sáng ở đích. Đích ở ngoài khung hay nằm dưới ô HUD thì thêm kim chỉ hướng cạnh người (GD-213). hud: các ô ở render/nhan.mjs oHud. */
export function veDich(g, cam, pl, dich, nhay, time, yen, hud = [], netPx = 0, hinh = null, kim = [anhMan('kim-de'), anhMan('kim-mat')]) {
  const nhip = yen ? 0.5 : 0.5 + 0.5 * Math.sin(time * (nhay ? 9 : 3));
  const p = cam.toScreen(dich.x, dich.z, 0);
  const r = dich.r * 108 * cam.scale() * (1 + 0.06 * nhip);
  g.strokeStyle = MAU.amber;
  const ti = netPx ? (g.canvas?.getBoundingClientRect?.().width ?? 0) / SCREEN_W : 0; // px màn trên một đơn vị vẽ
  g.lineWidth = Math.max(nhay ? 7 : 5, ti ? netPx / ti : 0);
  g.globalAlpha = nhay ? 0.35 + 0.65 * nhip : 0.6 + 0.3 * nhip;
  if (hinh) { // bốn góc ngàm của Art, nằm trên sàn (art/C/43-chi-duong/README.md, hướng (1, 0))
    const k = cam.scale() * (1 + 0.04 * nhip);
    const [c, d] = [(108 * Math.SQRT1_2 * k) / 216, (54 * k) / 216];
    g.save();
    g.globalAlpha = 0.7 + 0.3 * nhip;
    g.transform(c, -d, -c, -d, p.x, p.y);
    g.drawImage(hinh.img, -hinh.img.width / 2, -hinh.img.height / 2);
    g.restore();
  } else {
    g.beginPath();
    g.ellipse(p.x, p.y, r, r * cam.proj().squash, 0, 0, Math.PI * 2);
    g.stroke();
  }
  const a = cam.toScreen(pl.x, pl.z, 0.3);
  const [dx, dy] = [p.x - a.x, p.y - a.y];
  const L = Math.hypot(dx, dy);
  if (!thayTrenMan(p, SCREEN_W, SCREEN_H, hud)) khuatLuc = time;
  if (L && time >= khuatLuc && time - khuatLuc < GIU_MUI && kim[0] && kim[1]) {
    const s = mayManCham() ? pxMay() : 1.6; // px khung cho 1 px ở 750x260, như dấu về trạm
    const k = cam.scale(), b = cam.proj().squash;
    const tranh = [...hud, oDauVe()].filter(Boolean);
    if (pl.prompt) tranh.push({ l: a.x - 120 * k, t: a.y + 60 * k, r: a.x + 120 * k, b: a.y + 190 * k }); // lời nhắc của người nằm ngay dưới chân
    const c = choDau(cam.toScreen(pl.x, pl.z, 0.6), Math.atan2(dy, dx), s, 50 * s, vungAn(), tranh, 50);
    const giat = yen ? 0 : 5 * Math.sin(((time / 1.2) % 1) * Math.PI) ** 6; // giật ra phía đích 5 px rồi về
    g.globalAlpha = 1;
    kim.forEach((lop, i) => {
      g.save();
      g.translate(c.x, c.y - (i ? 2.4 * s : 0)); // mặt kim nhấc khỏi đế
      g.scale(1, b);
      g.rotate(Math.atan2(dy / b, dx));
      if (dx < 0) g.scale(1, -1); // mặt sáng luôn ngửa lên
      g.drawImage(lop, (giat - 40) * s, -40 * s, 80 * s, 80 * s);
      g.restore();
    });
  }
  g.globalAlpha = 1;
}
