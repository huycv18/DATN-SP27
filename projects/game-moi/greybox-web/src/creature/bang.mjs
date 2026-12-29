// Đọc các bảng số Driftlife (GD-097) trong ctx.c1.

// tables(name) trả mảng hàng của một bảng.
export function rowOf(tables, table, key, id) {
  const row = tables(table)?.find((r) => r[key] === id);
  if (!row) throw new Error(`config/chuong-1/${table}.csv thiếu dòng ${id}`);
  return row;
}

export const list = (cell) => (cell == null ? [] : String(cell).split('|'));

const SHAPE = { Dash: 'line', Line: 'line', Cone: 'cone', Area: 'circle' };

// Một đòn kèm phản ứng khi trúng, theo tên mà behavior.mjs đọc.
export function attackDef(tables, id) {
  const p = rowOf(tables, 'AttackPattern', 'AttackPatternID', id);
  const h = rowOf(tables, 'HitReaction', 'HitReactionID', p.HitReactionProfileID);
  const shape = SHAPE[p.AttackType];
  if (!shape) throw new Error(`Không hiểu AttackType của ${id}: ${p.AttackType}`);
  return {
    id: p.AttackPatternID, shape, still: p.AttackType === 'Line', // đường đứng yên, thân không lao
    weight: p.SelectionWeight ?? 1, min: p.MinActivationRange ?? 0, max: p.MaxActivationRange,
    range: shape === 'circle' ? p.AttackRadius : p.AttackLength, width: p.AttackWidth, cone: p.AttackAngle,
    speed: p.AttackMoveSpeed, oxy: p.OxyDamage, wallStop: p.WallStopGap ?? 0, backRun: p.BackstepRun ?? 0, backSpeed: p.BackstepSpeed ?? 0, telegraph: p.TelegraphDuration, active: p.ActiveDuration,
    recover: p.RecoveryDuration ?? 0, cooldown: p.Cooldown ?? 0, lock: p.TargetLockTiming,
    push: h.KnockbackForce, pushTime: h.KnockbackDuration, stun: h.ControlLockDuration, invuln: h.PostHitInvulnerability,
    interrupt: { capture: !!h.InterruptCapture, mining: !!h.InterruptMining, interaction: !!h.InterruptInteraction, oxygenShare: !!h.InterruptOxygenShare },
  };
}
