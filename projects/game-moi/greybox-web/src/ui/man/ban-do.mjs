// UI-33 World Map: bản đồ vẽ trên canvas (src/tools/ve.mjs), đây chỉ là chú giải. Không nút, không focus.
import { el, panel } from '../bo.mjs';
import { cot } from './chung.mjs';

export const id = 'ban-do';

export function dung(mo) {
  const e = cot([panel({
    ten: 'Chú giải',
    con: mo.chuGiai.map((c) => {
      const dau = el('span', null, c.ky);
      dau.style.color = c.mau;
      return el('div', null, [dau, ` ${c.ten}`]);
    }),
  })]);
  Object.assign(e.style, { position: 'absolute', left: '1536px', top: '194px', width: '288px', height: '454px', pointerEvents: 'none' });
  return e;
}

const c = (ky, ten) => ({ ky, ten, mau: 'var(--ui-chu)' });
export const mau = {
  'Chỉ lối về': { chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor')] },
  'Đủ dấu': { chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor'), c('◉', 'Beacon'), c('■', 'Lối vào Cinder'), c('⚓', 'Ember Mooring')] },
};
