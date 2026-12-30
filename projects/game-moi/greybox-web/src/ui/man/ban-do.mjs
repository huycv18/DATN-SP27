// UI-33 World Map: bản đồ vẽ trên canvas (src/tools/ve.mjs), đây là tên màn và chú giải.
// Chỉ có nút X, không nhận focus: đang bay thì phím vẫn lái người. X đóng bằng đúng đường phím Esc.
import { el, panel, phim, nutX } from '../bo.mjs';
import { le } from '../../core/camera.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { mayManCham } from '../../data/cai-dat.mjs';

export const id = 'ban-do';

export function dung(mo) {
  const khung = el('div', 'khung');
  for (const [k, v] of Object.entries({ left: (mo.khung?.x ?? 58) - (mo.khung ? le() : 0), /* khung này nằm trong hộp 16:9 ở giữa (kieu.mjs .rong) */ top: mo.khung?.y ?? 112, width: mo.khung?.w ?? 1464, height: mo.khung?.h ?? 910 })) khung.style[k] = `${v}px`;
  const cham = mayManCham();
  // Chân màn sát mép dưới khung. Khung của Cinder cao hơn nên dòng nhắc đè lên mép khung.
  const chan = el('div', 'chan', cham ? el('span', null, `Chụm hai ngón để phóng, kéo để dời${mo.dangBay ? '. Thời gian vẫn chạy' : ''}`)
    : [[['Lăn chuột', '+', '-'], 'Phóng'], [['Giữ chuột trái'], 'Kéo'], [['0'], 'Trọn bản đồ']]
      .map(([ds, chu]) => el('span', 'ui-phim-day', [ds.map((v) => phim(v)), el('span', null, chu)])));
  chan.style.left = khung.style.left;
  const giai = panel({
    ten: 'Chú giải',
    con: mo.chuGiai.map((c) => {
      const dau = (c.hinh && hinhMan(`dau:${c.hinh}`, 'dau-map')) || el('span', 'dau-map', c.ky);
      dau.style.color = c.mau;
      return el('div', 'dong-giai', [dau, el('span', null, c.ten)]);
    }),
  });
  // Cheat dịch chuyển (GD-171): đã ghim thì có nút ở đáy khung, src/tools/index.mjs nghe.
  const dich = mo.ghim && el('button', 'nut-map chu', 'Dịch tới đây');
  if (dich) {
    dich.type = 'button';
    dich.dataset.dich = '1';
    Object.assign(dich.style, { left: `calc(${khung.style.left} + ${khung.style.width} / 2)`, top: `calc(${khung.style.top} + ${khung.style.height} - var(--nut-cham) * 1.8)`, width: 'auto', padding: '0 32px', fontSize: 'max(22px, calc(var(--nut-cham) * .25))', transform: 'translateX(-50%)', whiteSpace: 'nowrap' });
  }
  return el('div', 'ui-ban-do', [
    khung,
    dich,
    chan,
    cham ? nutCham(giai) : [
      el('h1', null, 'Bản đồ'),
      el('div', 'ui-phu dong', [phim('M', 'Esc'), ' Đóng', mo.dangBay && '. Thời gian vẫn chạy']),
      nutDongPc(),
    ],
    giai,
  ]);
}

function nutDongPc() {
  const b = nutX(() => { for (const loai of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(loai, { code: 'Escape', key: 'Escape', bubbles: true })); });
  b.tabIndex = -1;
  b.addEventListener('pointerdown', (p) => p.preventDefault());
  return b;
}

// Màn chạm (GD-158): nút + và - ở mép phải cho người cầm một tay, chú giải thu thành một nút. Đóng bằng "Đóng bản đồ" (ui/cham.mjs).
function nutCham(giai) {
  const phai = 1920 + le() - 270; // toạ độ khung giữa, cách mép phải màn chừng 32 px thật
  giai.style.display = 'none';
  giai.style.left = `${phai - 440}px`;
  return [['+', 'Phóng to', 1.6], ['-', 'Thu nhỏ', 1 / 1.6], ['Chú giải', 'Chú giải']].map(([chu, ten, lan], i) => {
    const b = el('button', lan ? 'nut-map' : 'nut-map chu', chu);
    b.type = 'button';
    b.setAttribute('aria-label', ten);
    // Ba nút xếp từ dưới lên ở cột phải, lùi khỏi tai thỏ. Nút X đóng nằm góc trên.
    Object.assign(b.style, {
      left: `calc(${phai}px - env(safe-area-inset-right) * var(--px, 1))`,
      top: `calc(1080px - (env(safe-area-inset-bottom) + 8px) * var(--px, 1) - ${3 - i} * (var(--nut-cham) + 6px * var(--px, 1)))`,
    });
    if (lan) b.dataset.phong = lan; // src/tools/index.mjs nghe
    else b.addEventListener('click', () => { giai.style.display = giai.style.display ? '' : 'none'; });
    return b;
  });
}

const c = (ky, ten) => ({ ky, ten, mau: 'var(--ui-chu)' });
export const mau = {
  'Chỉ lối về': { chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor')] },
  'Đủ dấu, đang bay': { dangBay: true, chuGiai: [c('▲', 'Bạn'), c('▬', 'Recovery Corridor'), c('◉', 'Beacon'), c('■', 'Lối vào Cinder'), c('⌂', 'Ember Doorstep')] },
};
