// UI-33 World Map: bản đồ vẽ trên canvas (src/tools/ve.mjs), đây là tên màn và chú giải.
// Không nút, không focus: đang bay thì phím vẫn lái người.
import { el, panel, phim } from '../bo.mjs';

export const id = 'ban-do';

export function dung(mo) {
  return el('div', 'ui-ban-do', [
    el('h1', null, 'Bản đồ'),
    el('div', 'ui-phu dong', [phim('M'), ' Đóng', mo.dangBay && '. Thời gian vẫn chạy']),
    panel({
      ten: 'Chú giải',
      con: mo.chuGiai.map((c) => {
        const dau = el('span', null, c.ky);
        dau.style.color = c.mau;
        return el('div', null, [dau, ` ${c.ten}`]);
      }),
    }),
  ]);
}

const c = (ky, ten) => ({ ky, ten, mau: 'var(--ui-chu)' });
export const mau = {
  'Chỉ lối về': { chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor')] },
  'Đủ dấu, đang bay': { dangBay: true, chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor'), c('◉', 'Beacon'), c('■', 'Lối vào Cinder'), c('⚓', 'Ember Mooring')] },
};
