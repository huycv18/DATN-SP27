// UI-33 World Map: bản đồ vẽ trên canvas (src/tools/ve.mjs), đây là tên màn và chú giải.
// Không nút, không focus: đang bay thì phím vẫn lái người.
import { el, panel, phim } from '../bo.mjs';
import { le } from '../../core/camera.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { mayManCham } from '../../data/cai-dat.mjs';

export const id = 'ban-do';

export function dung(mo) {
  const khung = el('div', 'khung');
  for (const [k, v] of Object.entries({ left: (mo.khung?.x ?? 58) - (mo.khung ? le() : 0), /* khung này nằm trong hộp 16:9 ở giữa (kieu.mjs .rong) */ top: mo.khung?.y ?? 112, width: mo.khung?.w ?? 1464, height: mo.khung?.h ?? 910 })) khung.style[k] = `${v}px`;
  // Chân màn sát mép dưới khung. Khung của Cinder cao hơn nên dòng nhắc đè lên mép khung.
  const chan = el('div', 'chan', [[['Lăn chuột', '+', '-'], 'Phóng'], [['Giữ chuột trái'], 'Kéo'], [['0'], 'Trọn bản đồ']]
    .map(([ds, chu]) => el('span', 'ui-phim-day', [ds.map((v) => phim(v)), el('span', null, chu)])));
  chan.style.left = khung.style.left;
  return el('div', 'ui-ban-do', [
    khung,
    chan,
    el('h1', null, 'Bản đồ'),
    // Màn chạm đóng bằng nút "Đóng bản đồ", chữ "Đóng" đứng một mình ở đây bấm không được.
    el('div', 'ui-phu dong', mayManCham() ? mo.dangBay && 'Thời gian vẫn chạy' : [phim('M', 'Esc'), ' Đóng', mo.dangBay && '. Thời gian vẫn chạy']),
    panel({
      ten: 'Chú giải',
      con: mo.chuGiai.map((c) => {
        const dau = (c.hinh && hinhMan(`dau:${c.hinh}`, 'dau-map')) || el('span', 'dau-map', c.ky);
        dau.style.color = c.mau;
        return el('div', 'dong-giai', [dau, el('span', null, c.ten)]);
      }),
    }),
  ]);
}

const c = (ky, ten) => ({ ky, ten, mau: 'var(--ui-chu)' });
export const mau = {
  'Chỉ lối về': { chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor')] },
  'Đủ dấu, đang bay': { dangBay: true, chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor'), c('◉', 'Beacon'), c('■', 'Lối vào Cinder'), c('⚓', 'Ember Mooring')] },
};
