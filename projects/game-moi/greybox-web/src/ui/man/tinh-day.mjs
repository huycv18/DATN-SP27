// UI-05 Cảnh tỉnh dậy, chơi một mình (cot-truyen.md 2.7): một buồng mở, ba buồng tắt. Bấm một lần là bỏ qua.
// Ảnh Buồng ngủ đông phủ kín khung (ART-77), một buồng mở. Chưa có hình thì vẽ khối buồng. Hai dòng radio tự động của trạm hiện cùng cảnh.
import { el, nut } from '../bo.mjs';
import { CANH } from '../../data/thoai.mjs';
import { nenTranh } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'tinh-day';

export function dung(mo, lam = {}) {
  const tranh = nenTranh('tinh-day');
  const buong = el('div', null, tranh ? null : mo.buong.map((sang) => {
    const o = el('div');
    Object.assign(o.style, {
      width: '220px', height: '420px', borderRadius: '110px', borderStyle: 'solid', borderWidth: '2px',
      borderColor: sang ? 'var(--ui-chu)' : 'var(--ui-vien)', background: sang ? 'var(--ui-vien-nut)' : 'var(--ui-o)',
    });
    return o;
  }));
  Object.assign(buong.style, tranh ? { height: '560px' } : { display: 'flex', gap: '64px' }); // có tranh thì chừa chỗ cho hình ở giữa
  const boQua = laFocus(nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: lam.boCanh, khoa: 'bo-qua' }));
  const radio = el('div', 'ui-phu', (mo.radio ?? []).map((d) => el('div', null, `${d.ten}: ${d.cau}`)));
  const e = el('div', null, [tranh, buong, radio, boQua]);
  if (mo.radio?.length) e.dataset.giong = CANH['UI-05'].map((d) => d.ma).join(' '); // am-thanh đọc lần lượt (GD-128)
  Object.assign(e.style, {
    position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: tranh ? '40px' : '96px', background: 'var(--ui-nen)', pointerEvents: 'auto', isolation: 'isolate',
  });
  // Bấm chỗ nào cũng bỏ qua cả cảnh. Nút tự xử lý lượt bấm của nó.
  e.addEventListener('click', (ev) => { if (!ev.target.closest?.('button')) lam.boCanh?.(); });
  return e;
}

export const mau = {
  'Một người': { buong: [true, false, false, false], radio: [{ ten: 'Trạm Ember', cau: 'Station Ember. Trạm đang trôi, chưa neo.' }, { ten: 'Trạm Ember', cau: 'Buồng ngủ đông đã mở. Liên lạc hỏng. Cảng hỏng.' }] },
  'Bốn người': { buong: [true, true, true, true], radio: [] },
};
