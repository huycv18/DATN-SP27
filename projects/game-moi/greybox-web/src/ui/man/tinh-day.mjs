// UI-05 Cảnh tỉnh dậy, chơi một mình (cot-truyen.md 2.7): một buồng mở, ba buồng tắt.
// Ảnh Buồng ngủ đông (ART-77), chưa có hình thì vẽ khối buồng. Radio hiện từng câu thành phụ đề trên dải tối, hết câu cuối tự vào trạm.
// Điện thoại (GD-185): chạm là sang câu thay vì bỏ cả cảnh, nút lên góc trên phải.
import { el, nut } from '../bo.mjs';
import { daNeo, goiY, datCaiDat, giamChuyenDong, mucAm } from '../../data/cai-dat.mjs';
import { nenTranh } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';
import { laDtMay } from '../man-dt.mjs';
import { napManhDt } from '../manh-dt.mjs';
import { CHO_CHAM, dauTiep } from './thoai.mjs';

export const id = 'tinh-day';

const NGHI_CAU = 0.25, VAO_SAU = 0.8; // giây

/** Câu đứng trên màn bao lâu. coTieng: theo bản thu (giay). Tắt tiếng: theo tốc độ đọc, giữ khoảng im sau câu (lang). */
export const giayCau = (d, coTieng) => (coTieng && d.giay ? d.giay : Math.max(d.giay ?? 0, 1.2 + d.cau.length / 18 + (d.lang ?? 0))) + NGHI_CAU;

// Lớp ánh và hơi lạnh đặt theo phần trăm của tranh gốc 16:9, tại buồng đang mở.
const quang = (trai, tren, rong, cao, mau, ty) => {
  const e = el('i');
  Object.assign(e.style, { position: 'absolute', left: `${trai}%`, top: `${tren}%`, width: `${rong}%`, height: `${cao}%`, background: `radial-gradient(closest-side, color-mix(in srgb, var(${mau}) ${ty}%, transparent), transparent)`, mixBlendMode: 'screen', pointerEvents: 'none', opacity: '0' });
  return e;
};

export function dung(mo, lam = {}) {
  const tranh = nenTranh('tinh-day');
  const buong = tranh ? null : el('div', null, mo.buong.map((sang) => {
    const o = el('div');
    Object.assign(o.style, {
      width: '220px', height: '420px', borderRadius: '110px', borderStyle: 'solid', borderWidth: '2px',
      borderColor: sang ? 'var(--ui-chu)' : 'var(--ui-vien)', background: sang ? 'var(--ui-vien-nut)' : 'var(--ui-o)',
    });
    return o;
  }));
  if (buong) Object.assign(buong.style, { display: 'flex', gap: '64px' });
  const hoiLanh = tranh && quang(40, 43, 20, 18, '--ui-chu', 55);
  const den = tranh && quang(33, 34, 16, 24, '--ui-amber', 80);
  // Hộp giữ tỉ lệ tranh, phủ kín vùng trên dải phụ đề. Màn dẹt thì cắt lệch lên để giữ buồng.
  const hop = tranh ? el('div', null, [tranh, hoiLanh, den]) : buong;
  if (tranh) {
    Object.assign(hop.style, { position: 'absolute', width: 'max(100cqw, 177.78cqh)', aspectRatio: '16/9', left: 'calc((100cqw - max(100cqw, 177.78cqh)) / 2)', top: 'calc((100cqh - max(100cqw, 177.78cqh) * .5625) * .38)', transformOrigin: '40% 45%', isolation: 'isolate' });
  }
  const khung = el('div', null, hop);
  Object.assign(khung.style, { flex: '1', alignSelf: 'stretch', position: 'relative', overflow: 'hidden', containerType: 'size', display: 'flex', alignItems: 'center', justifyContent: 'center', maskImage: 'linear-gradient(var(--ui-muc) 82%, transparent)' });

  const chu = el('div');
  Object.assign(chu.style, { fontSize: 'max(34px, calc(15px * var(--px, 1)))', lineHeight: '1.35', color: 'var(--ui-chu)', textAlign: 'center', minHeight: '1.35em', padding: '0 32px' });
  const boQua = laFocus(nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: lam.boCanh, khoa: 'bo-qua' }));
  // Người chơi lại (máy từng sửa xong Khoang neo) tắt được gợi ý ngay từ cảnh đầu (ux-ui.md 2.10).
  const tat = daNeo() && goiY() ? nut({ chu: 'Tắt gợi ý', lui: true, lam: () => { datCaiDat({ goiY: false }); tat.remove(); }, khoa: 'tat-goi-y' }) : null;
  const nutHang = el('div', null, [boQua, tat]);
  Object.assign(nutHang.style, { display: 'flex', gap: '24px', justifyContent: 'center' });
  const dai = el('div', null, [chu, nutHang]);
  Object.assign(dai.style, { alignSelf: 'stretch', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '16px 0 32px' });

  const e = el('div', 'ui-tinh-day', [khung, dai]);
  Object.assign(e.style, { position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--ui-nen)', pointerEvents: 'auto', isolation: 'isolate' });
  const dt = laDtMay();
  if (dt) {
    e.classList.add('dt-anh'); napManhDt(); // nút cùng khung dt-nut-* với các nút điện thoại
    Object.assign(chu.style, { fontSize: 'calc(17px * var(--px))', lineHeight: 'calc(24px * var(--px))', minHeight: 'calc(48px * var(--px))', textWrap: 'balance', padding: '0 calc(max(32px, env(safe-area-inset-left), env(safe-area-inset-right)) * var(--px))' });
    Object.assign(dai.style, { maxHeight: '40%', position: 'relative', padding: 'calc(8px * var(--px)) 0 calc(20px * var(--px))' });
    Object.assign(nutHang.style, { position: 'absolute', flexDirection: 'row-reverse', gap: 'calc(8px * var(--px))', top: 'calc(max(8px, env(safe-area-inset-top)) * var(--px))', right: 'calc(max(32px, env(safe-area-inset-right)) * var(--px))' });
    e.append(nutHang);
  }

  // shortcut: nhịp phụ đề theo thời lượng ghi sẵn, không hỏi máy giọng đã đọc xong chưa. Gói giọng tải chậm thì câu đầu mất tiếng.
  const cau = mo.radio ?? [];
  const coTieng = mucAm().tong > 0 && mucAm().giong > 0;
  let dang = 0, hen = 0, hienLuc = 0, dau = null;
  const chay = (i) => {
    dang = i;
    const d = cau[i];
    if (!d) return void (hen = setTimeout(() => { if (e.isConnected) lam.boCanh?.(); }, VAO_SAU * 1000));
    chu.textContent = `${d.ten}: ${d.cau}`;
    hienLuc = performance.now();
    if (dt) { dau?.remove(); dai.append(dau = dauTiep()); }
    if (d.ma) e.dataset.giong = d.ma; // am-thanh đọc câu đang hiện (GD-128)
    hen = setTimeout(() => { if (e.isConnected) chay(i + 1); }, giayCau(d, coTieng) * 1000);
  };
  if (cau.length) chay(0);
  // Máy tính bấm chỗ nào cũng bỏ cả cảnh, điện thoại sang câu. Nút tự xử lý lượt bấm của nó.
  e.addEventListener('click', (ev) => {
    if (ev.target.closest?.('button')) return;
    if (dt) {
      if (performance.now() - hienLuc < CHO_CHAM) return;
      clearTimeout(hen);
      if (dang + 1 < cau.length) return chay(dang + 1);
    }
    lam.boCanh?.();
  });

  if (tranh && !giamChuyenDong() && hop.animate) {
    const tong = cau.reduce((n, d) => n + giayCau(d, coTieng), VAO_SAU) * 1000;
    hop.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }], { duration: tong, easing: 'ease-out', fill: 'forwards' });
    hoiLanh.animate([{ opacity: 0, transform: 'translate(0, 0) scale(.8)' }, { opacity: 1, offset: 0.35 }, { opacity: 0, transform: 'translate(45%, 30%) scale(1.8)' }], { duration: 3600, iterations: Infinity });
    den.animate([{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 900 });
  }
  return e;
}

export const mau = {
  'Một người': { buong: [true, false, false, false], radio: [{ ten: 'Trạm Ember', cau: 'Buồng ngủ đông đã mở. Chào mừng trở lại.' }, { ten: 'Trạm Ember', cau: 'Vòi hãm hỏng. Trạm đang xoay.' }] },
  'Bốn người': { buong: [true, true, true, true], radio: [] },
};
