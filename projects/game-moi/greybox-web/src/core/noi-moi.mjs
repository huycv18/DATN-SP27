// GD-184 P4: nơi đang đáng quay cảnh "lần đầu thấy" (Station Cinder, xác tàu lớn), và chỉ khi đang yên.
export const GAN_NOI = 15; // u, PROTOTYPE: xa hơn thì lia trong thời gian bảng cho không tới được mốc
const DUOI = 8; // u, còn con đuổi trong tầm này thì hoãn
const CUA_KHI = 15; // u, gần cửa khí hơn thì khung lùi ra lộ mép Bến Ember

const ganNhat = (p, [[ax, az], [bx, bz] = [ax, az]]) => {
  const [dx, dz] = [bx - ax, bz - az];
  const t = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz || 1)));
  return { x: ax + dx * t, z: az + dz * t };
};

/** { id, x, z } của nơi chưa quay đang ở gần, hoặc null. Đã quay thì nhớ ở game.flags.daQuay. */
export function noiMoi(ctx) {
  const { map, player: p, game } = ctx;
  if (!game?.flags || !map || map.scene === 'cinder' || !p) return null;
  if (p.oxygen / p.oxygenMax <= ctx.params?.['OxyWarningProfile.LowThreshold']) return null;
  const gan = (v, r) => Math.hypot(v.x - p.x, v.z - p.z) <= r;
  if ((ctx.creatures ?? []).some((c) => c.duoi && c.hp > 0 && gan(c, DUOI))) return null;
  const moc = (id) => map.landmarks?.find((v) => v.id === id);
  if (moc('LM-AIRLOCK') && gan(moc('LM-AIRLOCK'), CUA_KHI)) return null;
  const ds = (map.places ?? []).filter((v) => v.kind === 'Landmark').map((v) => ({ id: v.id, ...ganNhat(p, v.path) }));
  if (moc('LM-CINDER')) ds.push({ ...moc('LM-CINDER'), ten: 'Station Cinder' }); // xác tàu chưa có tên
  return ds.find((v) => !game.flags.daQuay?.[v.id] && gan(v, GAN_NOI)) ?? null;
}
