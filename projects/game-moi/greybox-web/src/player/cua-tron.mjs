// GD-208: cửa tròn dưới sàn bến (ban-giao/art/cong-va-chuyen-canh.md). Luật ở đây, hình ở render/cua-tron.mjs. Số ở ExtractionProfile.
const so = (ctx, ten) => ctx.params?.[`ExtractionProfile.${ten}`];

/** Tâm cửa, null khi nơi này không có bến (xác Cinder, hay data thiếu số). */
export function choCua(ctx) {
  const x = so(ctx, 'DoorX'), z = so(ctx, 'DoorZ');
  return ctx.map?.corridor && Number.isFinite(x) && Number.isFinite(z) ? { x, z } : null;
}

/** mo, phan: cánh đang muốn mở và đã mở bao nhiêu. nhan: cửa đã nhận người. gan, nghieng: khung màn chạm nhích. chim: 0 đến 1, chuyển cảnh đặt. */
export const cuaMoi = () => ({ mo: false, phan: 0, nhan: false, giu: 0, gan: false, nghieng: 0, chim: 0 });

// Hai chỗ móc cho chuyển cảnh, mỗi hàm chỉ được gọi từ một chỗ: batDauChim lúc cửa nhận người về, troiLen lúc bắt đầu chuyến.
export function batDauChim(ctx) { ctx.events.emit('cua:chim', {}); }
export function troiLen(ctx) { ctx.events.emit('cua:troi', {}); }

const toi = (a, b, buoc) => a + Math.max(-buoc, Math.min(buoc, b - a));

/** Một bước. duocVe: người này đang về được (không kéo đồ, không ngạt). Trả true đúng bước cửa nhận người. */
export function buocCua(ctx, c, dt, duocVe) {
  const d = choCua(ctx);
  if (!d) return false;
  const me = ctx.player;
  const xa = Math.hypot(me.x - d.x, me.z - d.z);
  if (xa <= so(ctx, 'DoorOpenRange')) c.mo = true;
  else if (xa > so(ctx, 'DoorCloseRange')) c.mo = false;
  c.phan = toi(c.phan, c.mo ? 1 : 0, dt / so(ctx, 'DoorOpenSeconds'));
  if (xa > so(ctx, 'DoorRearmRange')) c.nhan = true;
  if (c.nhan && xa <= so(ctx, 'DoorLeanRange')) c.gan = true;
  else if (xa > so(ctx, 'DoorLeanOut')) c.gan = false;
  c.nghieng = toi(c.nghieng, c.gan ? 1 : 0, dt / so(ctx, 'DoorLeanSeconds'));
  const dung = duocVe && c.nhan && xa <= so(ctx, 'DoorEnterRadius') && Math.hypot(me.vx, me.vz) <= so(ctx, 'DoorEnterMaxSpeed');
  c.giu = dung ? c.giu + dt : 0;
  return c.giu > so(ctx, 'DoorEnterHold');
}
