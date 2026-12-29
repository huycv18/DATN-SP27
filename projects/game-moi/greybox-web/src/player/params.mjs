// Đọc số từ ctx.params theo khóa 'Bảng.Trường'. Đọc lại mỗi bước để chỉnh được khi đang chạy.
export function readParam(params, key) {
  if (!params) return undefined;
  return typeof params.get === 'function' ? params.get(key) : params[key];
}

const REQUIRED = {
  maxSpeed: 'PlayerMovement.MaxMoveSpeed',
  accel: 'PlayerMovement.Acceleration',
  decel: 'PlayerMovement.Deceleration',
  brake: 'PlayerMovement.BrakeDeceleration', // chỉ lúc tự hãm khi thả tay
  cornerCorrection: 'PlayerMovement.CornerCorrection',
  wallSlide: 'PlayerMovement.WallSlide',
  forceCap: 'PlayerMovement.ExternalForceSpeedCap',
  radius: 'PlayerExtra.BodyRadius',
  reverseMul: 'PlayerExtra.ReverseAccelerationMultiplier',
  stuckTime: 'PlayerExtra.StuckEjectTime',
  dashSpeed: 'DashProfile.DashSpeed',
  dashDuration: 'DashProfile.DashDuration',
  dashCooldown: 'DashProfile.DashCooldown',
  dashCost: 'DashProfile.DashOxyCost',
  dashInvuln: 'DashProfile.InvulnerabilityDuration',
  oxyMax: 'OxygenProfile.OxygenCapacity',
  oxyDrain: 'OxygenProfile.BaseConsumption',
  warnLow: 'OxyWarningProfile.LowThreshold',
  warnCritical: 'OxyWarningProfile.CriticalThreshold',
  warnEmergency: 'OxyWarningProfile.EmergencyThreshold',
  discoverRadius: 'ExtractionProfile.RecallDiscoveryRadius',
  activateRange: 'ExtractionProfile.RecallActivationRange',
  cancelRange: 'ExtractionProfile.RecallCancelRange',
  recallHold: 'ExtractionProfile.RecallHoldDuration',
};

// Thiếu khóa nào ở nhóm này thì tính năng tương ứng tắt, không tự đặt số.
// [khóa, giá trị trung tính khi thiếu]
const OPTIONAL = {
  turnSpeed: ['PlayerMovement.TurnSpeed', 0],                 // 0: quay mặt ngay
  envMul: ['EnvironmentProfile.BaseOxyMultiplier', 1],
  suitHazardMul: ['SuitStats.HazardOxyDamageMultiplier', 1],
  bottleRestore: ['OxygenConsumable.RestoreAmount', 0],
  bottleHold: ['OxygenConsumable.UseHoldDuration', 0],
  bottleCarry: ['OxygenConsumable.MaxCarryPerTrip', 0],
  bottleCapRatio: ['OxygenConsumable.TotalRestoreCapRatio', 0],
  cacheRestore: ['OxygenCache.RestoreAmount', 0],
  cacheHold: ['OxygenCache.UseDuration', 0],
  cacheLimit: ['OxygenCache.UseLimitPerTrip', 0],
  pickRange: ['InventoryRules.PickupInteractionRadius', 0],     // dùng cho node và Cache
  cargoKg: ['CargoStats.CapacityKg', Infinity],
  bottleStart: ['GreyboxRules.StartOxygenConsumableCount', 0],  // áp lúc bắt đầu chuyến, trần là MaxCarryPerTrip
  returnNeedsExit: ['GreyboxRules.CorridorPromptRequiresExit', true],
  suitCombatMul: ['SuitStats.CombatOxyDamageMultiplier', 1],
  towRange: ['TowProfile.AttachRange', 0],
  towHold: ['TowProfile.AttachDuration', 0],
  rope: ['TowProfile.RopeLength', Infinity],
  towSpeed: ['TowProfile.SoloSpeedMultiplier', 1],             // greybox chơi một mình
  towOxy: ['TowProfile.TowOxyMultiplier', 1],
  receipt: ['TowProfile.ReceiptRadius', 0],
  towDash: ['TowProfile.DashWhileTowing', false],
};

export function loadParams(params) {
  const out = {};
  const missing = [];
  for (const [name, key] of Object.entries(REQUIRED)) {
    const v = readParam(params, key);
    if (v === undefined || v === null) missing.push(key);
    else out[name] = v;
  }
  if (missing.length) throw new Error('player: ctx.params thiếu ' + missing.join(', '));
  for (const [name, [key, fallback]] of Object.entries(OPTIONAL)) {
    out[name] = readParam(params, key) ?? fallback;
  }
  return out;
}

// Chỉ liệt kê khóa mà thiếu thì tính năng tắt. Hệ số thiếu dùng 1 hoặc quay mặt ngay, không cần báo.
const NEUTRAL = new Set(['turnSpeed', 'envMul', 'suitHazardMul', 'bottleStart', 'returnNeedsExit', 'towSpeed', 'towOxy', 'towDash', 'suitCombatMul']);
export function missingOptional(params) {
  return Object.entries(OPTIONAL)
    .filter(([name, [key]]) => !NEUTRAL.has(name) && (readParam(params, key) ?? null) === null)
    .map(([, [key]]) => key);
}
