// Cảnh C1.2 sau khi sửa Khoang neo (cot-truyen.md "Tối ngày 1"): không chữ, không giọng. Trạm tối lại,
// đèn một dock bật, tàu nhỏ trờ tới kèm bong bóng. Bấm chỗ nào cũng đóng.
// shortcut: hình dựng bằng khối trên tranh trạm, chờ Art vẽ cảnh thì thay.
import { el, nut } from '../bo.mjs';
import { nenTranh } from '../hinh-vat.mjs';
import { giamChuyenDong } from '../../data/cai-dat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'neo';

const khoi = (style) => { const e = el('div'); Object.assign(e.style, { position: 'absolute', ...style }); return e; };

export function dung(mo, lam = {}) {
  const toi = khoi({ inset: '0', background: 'var(--ui-nen)', opacity: '0.72' });
  const den = [-260, 0, 260].map((x, i) => khoi({ // ba cửa neo, chỉ cửa giữa sáng
    left: `calc(50% + ${x - 14}px)`, top: '62%', width: '28px', height: '28px', borderRadius: '14px',
    background: i === 1 ? 'var(--ui-chu)' : 'var(--ui-vien)', boxShadow: i === 1 ? '0 0 48px 18px var(--ui-vien-nut)' : 'none',
  }));
  const tau = khoi({ left: 'calc(50% - 90px)', top: '46%', width: '180px', height: '72px', borderRadius: '36px 60px 24px 24px', background: 'var(--ui-vien-nut)' });
  const bong = khoi({ left: 'calc(50% + 100px)', top: '38%', padding: '8px 24px', borderRadius: '28px', background: 'var(--ui-chu)', color: 'var(--ui-nen)', fontSize: '40px' });
  bong.textContent = '♪ ♪';
  const tiep = laFocus(nut({ chu: 'Tiếp', phim: 'E', phimTat: true, chinh: true, lam: lam.tiepCanh, khoa: 'tiep' }));
  tiep.dataset.space = '1';
  Object.assign(tiep.style, { position: 'absolute', right: '48px', bottom: '48px' });
  const e = el('div', null, [nenTranh('nen-mo-dau'), toi, ...den, tau, bong, tiep]);
  Object.assign(e.style, { position: 'absolute', inset: '0', pointerEvents: 'auto', isolation: 'isolate' });
  if (!giamChuyenDong()) {
    const hien = (v, tre, tu = {}) => v.animate?.([{ opacity: 0, ...tu }, { opacity: v.style.opacity || 1, transform: 'none' }], { duration: 900, delay: tre, fill: 'backwards', easing: 'ease-out' });
    hien(toi, 0); hien(den[1], 900); hien(tau, 1600, { transform: 'translateX(-640px)' }); hien(bong, 2400);
  }
  e.addEventListener('click', (v) => { if (!v.target.closest?.('button')) lam.tiepCanh?.(); });
  return e;
}

export const mau = { 'Tối ngày sửa neo': {} };
