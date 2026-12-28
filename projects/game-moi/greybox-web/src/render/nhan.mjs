// Nhãn trên đồ. Chế độ Chơi không hiện mã, đứng gần mới hiện tên.
// Bay thử và lúc bật công cụ đo (ctx.debug.measuring) thì giữ mã cho người thử.
import { tenVat } from '../game/index.mjs';
import { nhanPhim } from '../data/nhan-phim.mjs';
import { MAU_CANVAS, phongCanvas } from '../ui/mau.mjs';

export const NEAR = 3; // u, tính từ người tới vật

export const showCodes = (ctx) => !ctx.game || !!ctx.debug?.measuring;
export const isNear = (player, o) => !!player && Math.hypot(o.x - player.x, o.z - player.z) <= NEAR;

// Mỏ và hòm không có trong ItemDefinition nên tenVat trả lại mã: tên theo map.md, bảng loại chunk.
const NODE_NAMES = {
  'SLV-101': 'Mảnh vỡ trôi',
  'SLV-102': 'Mạch quặng sắt',
  'SLV-103': 'Tảng băng trôi',
  'SLV-104': 'Hòm kỹ thuật vỡ',
  'SLV-105': 'Tấm vỏ lớn',
};

// Không tra được tên thì trả null: thà không có nhãn còn hơn hiện mã.
export function nameOf(ctx, id) {
  if (!id) return null;
  const name = ctx.c1 ? tenVat(ctx, id) : id;
  return name !== id ? name : NODE_NAMES[id] ?? null;
}

export function dropName(ctx, drop) {
  const name = nameOf(ctx, drop.stack?.itemId);
  return name && `${name} x${drop.stack.qty}`;
}

// Beacon đứng gần: tên, thêm phím dùng khi lời nhắc cạnh người chưa hiện (chưa đủ sát để bấm).
export function beaconLines(beacon, player) {
  if (!isNear(player, beacon)) return [];
  const prompted = player.prompt?.type === 'recall' && player.prompt.targetId === beacon.id;
  return beacon.active === false || prompted ? ['Recall Beacon'] : ['Recall Beacon', nhanPhim('F') === null ? 'Lại gần để về trạm' : 'Giữ F về trạm']; // màn chạm chưa tới sát thì chưa có nút
}

export function writeName(g, text, x, y, align = 'left') {
  g.font = phongCanvas('nhan');
  g.textAlign = align;
  g.lineWidth = 4;
  g.strokeStyle = MAU_CANVAS.vienChu;
  g.fillStyle = MAU_CANVAS.chu;
  g.strokeText(text, x, y);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}
