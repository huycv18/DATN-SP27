// K12: số, nhãn và vị trí chung của greybox-map.json. kiem-greybox.mjs gọi file này, không chạy riêng.
// Cách chặn: luật LOCKED và số đã có nguồn thì so đúng. Số PROPOSED chỉ chặn khi phá luật hoặc vô lý,
// vì các số đó sẽ chỉnh khi bay thử. Giới hạn vô lý nằm ở HAN, do Tech Lead đặt cho cổng, không phải luật game.
import { themBanLat } from '../greybox-web/src/map/lat.mjs';
const HAN = { oxyMotCu: 0.1, hoiCache: 0.5, giuNode: 10, mepCache: 1.5, vaoRia: 2, dayRia: 24 };

// Mã quyết định sang nhãn. Đọc CSV đủ kiểu vì cột Rule có xuống dòng và dấu phẩy trong ngoặc kép.
export function nhanQuyetDinh(chu) {
  const hang = []; let r = [], s = '', q = false;
  for (let i = 0; i < chu.length; i++) {
    const c = chu[i];
    if (q) { if (c !== '"') s += c; else if (chu[i + 1] === '"') { s += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ',') { r.push(s); s = ''; }
    else if (c === '\n') { r.push(s); hang.push(r); r = []; s = ''; }
    else s += c;
  }
  if (s || r.length) { r.push(s); hang.push(r); }
  const cot = hang[0].indexOf('Label');
  return new Map(hang.slice(1).map((h) => [h[0], h[cot]]));
}

// Các chốt của GDM cho greybox. Đổi luật thì sửa log-gdm-tu-quyet.md trước rồi mới sửa ở đây.
const LUAT_GREYBOX = {
  StartOxygenConsumableCount: 0, StartOxygenConsumableMin: 0, StartOxygenConsumableMax: 2, CorridorPromptRequiresExit: true,
  WorldMapPausesGame: false, WorldMapAllowsMovement: true, DashRequiresOxyAboveCost: true, DashBlocksHazardOxyDamage: true,
  DashBlocksDebrisPush: true, DashBlocksStun: true, DashBlocksVentFlow: false, HoldCompletesBeforeHit: true,
  ConfirmReturnStopsOxyDrain: true, ConfirmReturnBlocksDamage: true, OxyLowBeepRepeats: false,
};
const DAY = { MovingDebris: ['Impulse', 'AwayFromHazardCenter'], Vent: ['Flow', 'StartToEnd'] };
// Thứ được vẽ trên bản đồ. Node, Driftlife và đường về không được có (LOCKED D-EXP-49).
const TREN_BAN_DO = { Obstacle: 'Revealed', RecoveryCorridor: 'Always', ZoneBounds: 'Always', EmberMooring: 'Always', CinderEntrance: 'Always', RecallBeacon: 'Discovered', Player: 'Always', PocketOpen: 'Discovered', PocketClosed: 'Discovered', Passage: 'Discovered', Landmark: 'Discovered' };

// Người đứng yên cho mảnh trôi đi qua: đếm số lần trúng ở độ lệch tâm `lech`, bước 1/50 giây (log GDM 135, 137).
export function demTrungH01({ banKinh, nguoi, troi, day, giam, nhip, lech }) {
  const dt = 1 / 50, cho = Math.round(nhip / dt);
  let hx = -6, x = 0, z = lech, vx = 0, vz = 0, lan = 0, cuoi = -1e9;
  for (let n = 0; n < 5000 && hx < x + 6; n++) {
    hx += troi * dt;
    const d = Math.hypot(x - hx, z);
    if (d < banKinh + nguoi && n - cuoi >= cho) { cuoi = n; lan++; vx += d > 1e-6 ? (day * (x - hx)) / d : day; vz += d > 1e-6 ? (day * z) / d : 0; }
    const v = Math.hypot(vx, vz), k = v > 0 ? Math.max(0, v - giam * dt) / v : 0;
    vx *= k; vz *= k; x += vx * dt; z += vz * dt;
  }
  return lan;
}

export function kiemSo(J, { tsd, rai, vd, bang, quyetDinh, soQuyetDinh, sdf, theo, hzId, mkId, daiVung }) {
  const loi = [], sai = (s) => loi.push({ ma: 'K12', s });
  const hang = (t, id) => (J[t] || []).find((r) => r[`${t}ID`] === id);
  const PM = J.PlayerMovement[0], OX = J.OxygenProfile[0], EX = J.PlayerExtra[0];

  // Số có nguồn trong config, trừ PROPOSED
  for (const [t, id, tr, v, nhan] of tsd) {
    const r = hang(t, id);
    if (r && r[tr] !== undefined && nhan !== 'PROPOSED' && String(r[tr]) !== String(+v)) sai(`${t} ${id}: ${tr} = ${r[tr]}, ThamSoDon.csv ghi ${v} (${nhan})`);
  }
  for (const [t, khu, loai, v] of tsd) if (t === 'ChunkTypeWeight' && J.GeneratorSettings.ZoneTypeWeights[khu]?.[loai] !== +v) sai(`ZoneTypeWeights ${khu} ${loai} = ${J.GeneratorSettings.ZoneTypeWeights[khu]?.[loai]}, ThamSoDon.csv ghi ${v}`);
  for (const [t, id, tr, v] of tsd) if (t === 'SpawnProfile' && /^DensityMultiplier|^OreBonus|^HazardChunkRatio.|FillRatio$/.test(tr) && hang(t, id)?.[tr] !== +v) sai(`${t} ${id}: ${tr} = ${hang(t, id)?.[tr]}, ThamSoDon.csv ghi ${v}`);
  // Rải nội dung: từng dòng SpawnEntry và số Cache phải đúng config, kể cả số PROPOSED, vì hai bên là một bảng chép ra.
  const vao = new Map(J.SpawnEntry.map((e) => [e.SpawnEntryID, e]));
  for (const [id, noi, loai, nd, w, min] of rai) {
    const e = vao.get(id); vao.delete(id);
    const cum = J.SpawnEntryScope.find((s) => s.SpawnEntryID === id)?.ClusterID ?? null;
    if (!e || e.ContentType !== loai || e.ContentID !== nd || e.Weight !== +w || e.MinCount !== +min || cum !== (noi.startsWith('LM-') ? noi : null)) sai(`SpawnEntry ${id}: ${e ? `${e.ContentID}, trọng số ${e.Weight}, tối thiểu ${e.MinCount}, cụm ${cum ?? 'không'}` : 'không có'}, SpawnEntry.csv ghi ${nd}, ${+w}, ${+min}, ${noi}`);
  }
  for (const id of vao.keys()) sai(`SpawnEntry ${id}: không có trong SpawnEntry.csv`);
  const soCache = +tsd.find((h) => h[0] === 'OxygenCache' && h[2] === 'UseLimitPerTrip')?.[3];
  if (J.OxygenCache[0].UseLimitPerTrip !== soCache || J.SpawnRules[0].CacheDepthTags.length !== soCache) sai(`Oxygen Cache: đặt ${J.SpawnRules[0].CacheDepthTags.length}, dùng được ${J.OxygenCache[0].UseLimitPerTrip}, ThamSoDon.csv ghi ${soCache}`);
  for (const l of J.LayerVisualProfile) {
    if (l.HasGameplay !== (l.LayerID === 'L1')) sai(`${l.LayerID}: HasGameplay = ${l.HasGameplay}, chỉ L1 có gameplay (LOCKED D-MAP-01)`);
  }
  const cap = (khu, f) => { const r = vd.find((x) => x[0] === 'GD_VisualDepth' && x[1] === khu && x[2] === f); return r ? r[3].split('/').map((s) => (s.includes('..') ? s.split('..').map(Number) : +s)) : null; };
  for (const khu of ['outer_belt_near', 'outer_belt_mid', 'outer_belt_far', 'ember_mooring']) if (!J.LayerCoverage.some((c) => c.Area === khu)) sai(`LayerCoverage: thiếu dòng ${khu}`);
  for (const c of J.LayerCoverage) {
    const p = cap(c.Area, 'NearCoverage / FarCoverage'), w = cap(c.Area, 'WreckRatio / DriftMultiplier'), o = vd.find((x) => x[0] === 'OcclusionVisualProfile' && x[2] === 'MaxScreenCoverage');
    if (!p || !w) { sai(`LayerCoverage ${c.Area}: không có trong VisualDepth.csv`); continue; }
    for (const [k, v] of [['L2CoveragePercent', p[0]], ['L3CoveragePercent', p[1]], ['WreckRatioPercent', w[0]], ['L0MaxScreenCoveragePercent', o ? +o[3] : NaN]]) if (c[k] !== v) sai(`LayerCoverage ${c.Area}: ${k} = ${c[k]}, VisualDepth.csv ghi ${v}`);
    const m = cap(c.Area, 'NearPieceSize / NearWidthRatio / NearClusterPieces') ?? [];
    ['L2PieceSize', 'L2WidthRatio', 'L2ClusterPieces'].forEach((k, i) => { if (String(c[k]) !== String(m[i])) sai(`LayerCoverage ${c.Area}: ${k} = ${c[k]}, VisualDepth.csv ghi ${m[i]}`); });
  }

  // Nhãn LOCKED phải có một trong ba căn cứ: FieldRegistry đã LOCKED trường đó, mã quyết định LOCKED,
  // hoặc "Lead YYYY-MM-DD" với ngày có trong DECISIONS.md.
  const maQd = (s) => { const ra = []; for (const m of String(s).matchAll(/\b((?:[DP]-[A-Z0-9]+-))(\d+)((?:, \d+)*)/g)) for (const n of [m[2], ...m[3].split(', ').filter(Boolean)]) ra.push(m[1] + n); return ra; };
  for (const [ten, r] of [...J.FieldStatus.map((f) => [`FieldStatus ${f.Table} (${f.Fields.join(', ')})`, f]), ...J.PlaytestThresholds.map((t) => [`Ngưỡng ${t.ThresholdID}`, t]), ...J.TempValues.map((t) => [`TempValues ${t.Table}.${t.Field}`, t])]) {
    if (r.Status !== 'LOCKED') continue;
    if (r.Fields?.length && r.Fields.every((f) => bang[r.Table]?.[f]?.trangThai === 'LOCKED')) continue;
    const ds = maQd(r.Source), ngay = String(r.Source).match(/Lead (\d{4}-\d\d-\d\d)/)?.[1];
    if (!ds.length && !(ngay && soQuyetDinh.includes(ngay))) sai(`${ten}: ghi LOCKED mà không có căn cứ trong FieldRegistry, DecisionRegister hay DECISIONS.md`);
    for (const q of ds) if (quyetDinh.get(q) !== 'LOCKED') sai(`${ten}: ghi LOCKED nhưng ${q} ${quyetDinh.has(q) ? `là ${quyetDinh.get(q)}` : 'không có trong DecisionRegister'}`);
  }
  // Ngưỡng Lead đã chốt: D-EXP-66, D-EXP-68
  for (const [m, so, v] of [['TripMinutes', 'between', [4, 6]], ['FailRateCareful', '<', 0.05], ['FailRateGreedy', 'between', [0.15, 0.4]]]) {
    const t = J.PlaytestThresholds.find((x) => x.Metric === m);
    if (!t || t.Comparator !== so || String(t.Value) !== String(v) || t.Status !== 'LOCKED') sai(`Ngưỡng ${m}: phải là ${so} ${v}, LOCKED`);
  }

  // Người chơi, Oxy, thao tác
  if (EX.BodyRadius !== 0.4) sai(`BodyRadius = ${EX.BodyRadius}, mọi phép đo hình học và nguoi-choi.md dùng 0.4`);
  for (const c of J.OxygenCache) if (!(c.RestoreAmount > 0 && c.RestoreAmount <= OX.OxygenCapacity * HAN.hoiCache)) sai(`${c.OxygenCacheID}: hồi ${c.RestoreAmount}, quá nửa bình ${OX.OxygenCapacity}`);
  for (const n of J.NodeInteraction) if (!(n.HoldSeconds >= 0 && n.HoldSeconds <= HAN.giuNode)) sai(`${n.ContentID}: giữ ${n.HoldSeconds} giây, ngoài 0 đến ${HAN.giuNode}`);
  for (const t of J.TowProfile) {
    const b = [t.SoloSpeedMultiplier, t.TwoPlayerSpeedMultiplier, t.ThreePlayerSpeedMultiplier, t.FourPlayerSpeedMultiplier];
    if (!b.every((x, i) => x > 0 && x < 1 && (i === 0 || x > b[i - 1]))) sai(`${t.TowProfileID}: hệ số tốc kéo ${b.join(', ')} phải dưới 1 và tăng theo số người`);
  }

  // Hazard
  for (const h of J.HazardProfile) {
    const id = h.HazardProfileID, m = J.HazardMotion.find((x) => x.HazardProfileID === id);
    if (!m) { sai(`${id}: thiếu dòng HazardMotion`); continue; }
    if (h.OxyDamage < 0 || h.OxyDamage > OX.OxygenCapacity * HAN.oxyMotCu) sai(`${id}: mất ${h.OxyDamage} Oxy một cú, quá ${HAN.oxyMotCu * 100}% bình`);
    if (!(h.TelegraphDuration >= 1)) sai(`${id}: báo trước ${h.TelegraphDuration} giây, tối thiểu 1`);
    if (m.CyclePeriod !== null) {
      if (Math.abs(h.ActiveDuration + h.Cooldown - m.CyclePeriod) > 1e-6) sai(`${id}: phóng ${h.ActiveDuration} cộng nghỉ ${h.Cooldown} khác chu kỳ ${m.CyclePeriod}`);
      if (h.Cooldown < h.TelegraphDuration) sai(`${id}: nghỉ ${h.Cooldown} giây, ngắn hơn báo trước ${h.TelegraphDuration}`);
    }
    if (h.HazardType === 'MovingDebris' && !(m.MoveSpeed > 0 && m.MoveSpeed < PM.MaxMoveSpeed)) sai(`${id}: trôi ${m.MoveSpeed} u/s, phải chậm hơn người ${PM.MaxMoveSpeed}`);
    if (h.HazardType === 'Vent' && !(m.PushSpeed > 0 && m.PushSpeed < PM.MaxMoveSpeed)) sai(`${id}: luồng đẩy ${m.PushSpeed} u/s, phải dưới ${PM.MaxMoveSpeed} để bay ngược vẫn tiến (log GDM 131)`);
    if (m.PushSpeed < 0 || m.PushSpeed > PM.ExternalForceSpeedCap || (h.HazardType === 'MovingDebris' && m.PushSpeed > PM.MaxMoveSpeed)) sai(`${id}: đẩy ${m.PushSpeed} u/s, quá mức cho phép`);
    if (m.StunDuration < 0 || m.StunDuration > 1) sai(`${id}: choáng ${m.StunDuration} giây, ngoài 0 đến 1`);
  }

  // Kiểu tác động của hazard và nhịp trúng H01
  for (const h of J.HazardProfile) {
    const id = h.HazardProfileID, m = J.HazardMotion.find((x) => x.HazardProfileID === id), d = DAY[h.HazardType];
    if (!m) continue;
    if (!['MovingDebris', 'Vent', 'ElectricCable'].includes(h.HazardType)) sai(`${id}: loại ${h.HazardType} chưa có luật kiểm`);
    if (d && (m.PushMode !== d[0] || m.PushDirection !== d[1])) sai(`${id}: đẩy kiểu ${m.PushMode}, hướng ${m.PushDirection}, phải là ${d[0]}, ${d[1]} (log GDM 131, 135)`);
    if (!d && (m.PushMode !== 'None' || m.PushSpeed !== 0)) sai(`${id}: loại này không đẩy`);
    if (h.HazardType === 'MovingDebris') {
      if (m.PushDuration !== 0) sai(`${id}: PushDuration = ${m.PushDuration}, một cú hất phải là 0 (log GDM 135)`);
      const nhip = h.HitInterval ?? J.TempValues.find((t) => t.Table === 'HazardProfile' && t.RowID === id && t.Field === 'HitInterval')?.Value;
      if (!(nhip > 0)) sai(`${id}: thiếu HitInterval`);
      else {
        let nhieu = 0;
        for (let l = 0; l < h.Radius + EX.BodyRadius - 0.02; l += 0.1) nhieu = Math.max(nhieu, demTrungH01({ banKinh: h.Radius, nguoi: EX.BodyRadius, troi: m.MoveSpeed, day: m.PushSpeed, giam: PM.Deceleration, nhip, lech: l }));
        if (nhieu !== 1) sai(`${id}: đứng yên cho trôi qua thì trúng ${nhieu} lần, phải đúng 1 (log GDM 137). HitInterval đang là ${nhip} giây`);
      }
    }
    if (h.HazardType === 'ElectricCable' && !(m.StunDuration > 0)) sai(`${id}: mất Choáng, map.md 3.5 ghi 0,5 giây`);
  }

  // Luật riêng của greybox, bản đồ, vẽ
  const GR = J.GreyboxRules?.[0];
  if (!GR) sai('Thiếu bảng GreyboxRules');
  else {
    for (const [k, v] of Object.entries(LUAT_GREYBOX)) if (GR[k] !== v) sai(`GreyboxRules.${k} = ${GR[k]}, GDM chốt ${v}`);
    if (!(GR.OxyEmergencyBeepSeconds > 0 && GR.OxyEmergencyBeepSeconds < GR.OxyCriticalBeepSeconds && GR.OxyCriticalBeepSeconds <= 2)) sai(`GreyboxRules: bíp ${GR.OxyCriticalBeepSeconds} rồi ${GR.OxyEmergencyBeepSeconds} giây, mốc 10% phải nhanh hơn mốc 25% và không quá 2 giây (log GDM 133)`);
  }
  for (const b of J.OxygenConsumable || []) if (!(b.TotalRestoreCapRatio > 0 && b.TotalRestoreCapRatio <= 0.5)) sai(`${b.OxygenConsumableID}: trần hồi ${b.TotalRestoreCapRatio}, ngoài 0 đến 0.5`);
  const el = new Map((J.MapDisplayElement || []).map((e) => [e.MapDisplayElementID, e.ShowWhen]));
  for (const [k, v] of Object.entries(TREN_BAN_DO)) if (el.get(k) !== v) sai(`Bản đồ: ${k} phải hiện kiểu ${v}, đang là ${el.get(k) ?? 'không có'}`);
  for (const k of el.keys()) if (!TREN_BAN_DO[k]) sai(`Bản đồ: không được hiện ${k} (LOCKED D-EXP-49)`);
  for (const k of ['minimap', 'world_map']) if (hang('MapDisplay', k)?.Orientation !== 'SameAsScreen') sai(`MapDisplay ${k}: phải có và cùng hướng màn hình`);
  const cam = J.Camera?.[0];
  if (!cam || String(cam.EulerAngles) !== '45,45,0' || !(cam.Size >= 3 && cam.Size <= 10)) sai('Camera: góc phải là 45, 45, 0 (Lead chốt), Size trong 3 đến 10');
  const bong = J.ShadowVisualProfile?.[0];
  if (!bong || !(bong.MaxReceiverDistance > 0 && bong.OpacityFloor >= 0 && bong.OpacityBase >= bong.OpacityFloor && bong.OpacityBase <= 1 && bong.SizeFloor > 0 && bong.SizeFloor <= 1)) sai('ShadowVisualProfile: tầm phải trên 0, độ đậm và cỡ trong 0 đến 1');
  if (hang('GreyboxShape', 'Player')?.Radius !== EX.BodyRadius) sai('GreyboxShape Player: bán kính phải bằng BodyRadius');
  for (const c of J.CreatureToken || []) if (!(c.DetectionRadius > 0 && c.DetectionRadius <= 15 && c.GroupMin >= 1 && c.GroupMin <= c.GroupMax)) sai(`${c.CreatureTokenID}: tầm phát hiện hoặc cỡ đàn vô lý`);
  for (const n of J.NodeInteraction) if (!(n.AverageKg > 0 && n.AverageKg <= J.CargoStats[0].CapacityKg / 3)) sai(`${n.ContentID}: nặng ${n.AverageKg} kg, quá một phần ba túi`);
  const nhat = J.InventoryRules[0].PickupInteractionRadius ?? J.TempValues.find((t) => t.Field === 'PickupInteractionRadius')?.Value;
  if (!(nhat > EX.BodyRadius && nhat <= 3)) sai(`Tầm nhặt ${nhat} u, ngoài ${EX.BodyRadius} đến 3`);

  // Khung map
  const B = J.MapBounds, PA = B.PlayArea, RC = B.RecoveryCorridor, SH = B.StationHull, RV = B.Shatterline, L = J.MapLayout[0];
  const rong = J.ExtractionProfile[0].CorridorWidth ?? J.TempValues.find((t) => t.Table === 'ExtractionProfile' && t.Field === 'CorridorWidth')?.Value;
  const khop = (ten, a, b) => { if (String(a) !== String(b)) sai(`MapBounds ${ten} = ${a}, phải là ${b}`); };
  khop('PlayArea', [PA.Min, PA.Max], [[0, PA.Min[1]], [L.GridColumns * L.ChunkWidth, PA.Min[1] + L.GridRows * L.ChunkHeight]]);
  khop('RecoveryCorridor', [RC.Min, RC.Max], [[PA.Min[0] - rong, PA.Min[1]], [PA.Min[0], PA.Max[1]]]);
  khop('mép tây Rạn vụn', RV.Min, [PA.Max[0], PA.Min[1]]);
  khop('Rạn vụn, z lớn nhất và bề dày 8 u', RV.Max, [PA.Max[0] + 8, PA.Max[1]]);
  khop('mép đông vỏ trạm', SH.Max[0], RC.Min[0]);
  if (SH.Min[0] >= SH.Max[0] || SH.Min[1] >= SH.Max[1]) sai('MapBounds StationHull: Min phải nhỏ hơn Max');
  const S0 = B.PlayerStart;
  if (!(S0[0] >= RC.Min[0] + EX.BodyRadius && S0[0] <= PA.Max[0] - EX.BodyRadius && S0[1] >= PA.Min[1] + EX.BodyRadius && S0[1] <= PA.Max[1] - EX.BodyRadius)) sai(`PlayerStart [${S0}]: nằm ngoài vùng bay hoặc trong vỏ trạm`);
  if (!(S0[1] > SH.Min[1] && S0[1] < SH.Max[1])) sai(`PlayerStart [${S0}]: không ở trước cửa khí`);

  // Rìa map mở (GD-095). Tới viền là bị cuốn vào: không được ra tới HardLimitDistance, không được thấy mép phần rải nền.
  const O = B.OpenRim;
  if (!O) sai('MapBounds thiếu OpenRim');
  else {
    const A = O.BaseArea, mv = J.PlayerMovement[0], ds = J.DashProfile[0], cam = J.Camera[0], nhin = Math.hypot((cam.Size * 16) / 9, cam.Size / Math.sin((cam.EulerAngles[0] * Math.PI) / 180));
    khop('OpenRim.BaseArea', [A.Min, A.Max], [RC.Min, PA.Max]);
    khop('OpenRim kiểu đẩy', [O.PushMode, O.OxyDamage], ['Flow', 0]);
    for (const k of ['PushSpeed', 'RampTime', 'TargetDepth', 'ReleaseDepth', 'ReleaseDeceleration', 'SideRatio', 'SideDeadZone', 'InputFactor', 'HardLimitDistance']) if (!(O[k] > 0)) sai(`OpenRim: ${k} phải là số lớn hơn 0`);
    if (!(O.ReleaseDepth < O.TargetDepth)) sai('OpenRim: ReleaseDepth phải nhỏ hơn TargetDepth, không thì tới đích mà dòng chưa tắt');
    if (!(O.SideRatio < 1)) sai('OpenRim: SideRatio phải dưới 1, không thì hết lực đưa vào');
    if (!(O.CalmWidth >= 0 && O.CalmWidth <= 20)) sai('OpenRim: CalmWidth (khoảng bay tự do ngoài viền) phải từ 0 tới 20 u');
    if (!(O.InputFactor <= 1)) sai('OpenRim: InputFactor phải từ trên 0 tới 1');
    if (O.PushSpeed > HAN.dayRia) sai(`OpenRim: đẩy ${O.PushSpeed} u/s, quá ${HAN.dayRia}`); // lực rìa đi ngoài trần lực ngoài
    const { xa, vao } = xaNhatNgoaiRia(O, mv, ds);
    if (!(xa < O.HardLimitDistance)) sai(`OpenRim: Dash liên tục ra tới ${xa.toFixed(1)} u, phải dưới ${O.HardLimitDistance}`);
    if (!(vao <= HAN.vaoRia)) sai(`OpenRim: giữ phím và Dash ra ngoài thì ${Number.isFinite(vao) ? `${vao.toFixed(1)} giây` : 'không bao giờ'} mới bị đưa vào, cần tối đa ${HAN.vaoRia} giây`);
    const R2 = O.Shatterline, can = O.CalmWidth + O.HardLimitDistance + nhin;
    khop('OpenRim, Rạn vụn theo x', [R2.Min[0], R2.Max[0]], [RV.Min[0], RV.Max[0]]);
    if (R2.Min[1] > PA.Min[1] - can || R2.Max[1] < PA.Max[1] + can) sai(`OpenRim: Rạn vụn phải kéo dài thêm ít nhất ${can.toFixed(1)} u mỗi đầu`);
    if (O.DecorMargin < can) sai(`OpenRim: DecorMargin ${O.DecorMargin} u, camera thấy mép, cần ${can.toFixed(1)}`);
    if (SH.Min[0] > A.Min[0] - O.CalmWidth - O.HardLimitDistance) sai('OpenRim: vòng được ra sau vỏ trạm');
    const d = O.DebrisCoverage;
    if (d[0].FromDistance !== 0 || d.at(-1).ToDistance !== O.DecorMargin || d.some((v, i) => i && v.FromDistance !== d[i - 1].ToDistance)) sai('OpenRim.DebrisCoverage: các khoảng phải nối liền từ 0 tới DecorMargin');
    for (const k of ['L2CoveragePercent', 'L3CoveragePercent']) if (d.some((v, i) => v[k] < 0 || v[k] > (i ? d[i - 1][k] : Math.max(...J.LayerCoverage.filter((c) => c.Area !== 'ember_mooring').map((c) => c[k]))))) sai(`OpenRim.DebrisCoverage: ${k} phải thưa dần khi ra xa`);
  }
  for (const s of J.LayerScatter || []) {
    if (s.AllowOverlap || !(s.MinGap > 0)) sai(`LayerScatter ${s.LayerID}: mảnh phải rời nhau`);
    if (s.PieceSizes.reduce((a, p) => a + p.WeightPercent, 0) !== 100 || s.PieceSizes.some((p) => !(p.Min > 0 && p.Min < p.Max))) sai(`LayerScatter ${s.LayerID}: cỡ mảnh hoặc tỷ lệ sai`);
  }

  // Map dự phòng: Cache và hazard đang bật
  const F = J.FallbackLayout, bat = F.ActiveHazardPlacementIDs.map((i) => hzId[i]).filter(Boolean);
  const khuO = (id) => J.GeneratorSettings.ColumnDepthTags[F.Cells.find((c) => c.ChunkID === id)?.GridPosition[0]];
  khop('CachePlacements, khu', F.CachePlacements.map((c) => khuO(c.ChunkID)), J.SpawnRules[0].CacheDepthTags);
  khop('Số Oxygen Cache mỗi chuyến', [J.SpawnRules[0].CacheCountPerTrip], [J.SpawnRules[0].CacheDepthTags.length]);
  for (const CP of F.CachePlacements) {
    const oC = F.Cells.find((c) => c.ChunkID === CP.ChunkID);
    if (!J.OxygenCache.some((c) => c.OxygenCacheID === CP.OxygenCacheID)) sai(`CachePlacements: không có ${CP.OxygenCacheID}`);
    if (!oC) sai(`CachePlacements: map dự phòng không có chunk ${CP.ChunkID}`);
    else {
      const [x, z] = CP.LocalPosition;
      if (!(x >= 0 && x <= L.ChunkWidth && z >= 0 && z <= L.ChunkHeight)) sai('CachePlacements: nằm ngoài chunk');
      const ho = Math.min(...theo[CP.ChunkID].Obstacles.map((o) => sdf(o, x, z)));
      if (ho < HAN.mepCache) sai(`CachePlacements: cách vật cản ${ho.toFixed(2)} u, cần ${HAN.mepCache}`);
      for (const h of bat) if (mkId[h.SpawnMarkerID].ChunkID === CP.ChunkID && daiVung(h, x, z) < HAN.mepCache) sai(`CachePlacements: sát ${h.HazardPlacementID}`);
    }
  }
  // mỗi khu một tỷ lệ chunk có hazard, cụm mốc luôn bật nên tính riêng
  const chunkBat = new Set(bat.map((h) => mkId[h.SpawnMarkerID].ChunkID));
  for (const khu of ['Near', 'Mid', 'Far']) {
    const o = F.Cells.filter((c) => J.GeneratorSettings.ColumnDepthTags[c.GridPosition[0]] === khu && theo[c.ChunkID] && !theo[c.ChunkID].IsAnchor && !theo[c.ChunkID].ClusterID), can = Math.round(o.length * J.SpawnProfile[0][`HazardChunkRatio${khu}`]), co = o.filter((c) => chunkBat.has(c.ChunkID)).length;
    if (co !== can) sai(`Map dự phòng bật hazard ở ${co} chunk khu ${khu}, HazardChunkRatio${khu} cho ${can}`);
  }
  for (const m of J.SpawnMarker) if (m.MarkerType === 'Hazard' && theo[m.ChunkID]?.ClusterID && !chunkBat.has(m.ChunkID)) sai(`${m.ChunkID}: hazard của cụm mốc phải luôn bật`);
  for (const m of J.SpawnMarker) if (m.MarkerType === 'Hazard' && chunkBat.has(m.ChunkID)) { const n = bat.filter((h) => h.SpawnMarkerID === m.SpawnMarkerID).length; if (n !== 1) sai(`${m.SpawnMarkerID}: chunk đang bật hazard nhưng marker này có ${n} phương án, cần đúng 1`); }

  // Cửa ra của Cinder
  const C = J.CinderScene, T = C.ExitTrigger, z1 = C.Zones.find((z) => z.ZoneID === 'C1');
  if (T.Min[1] !== C.ExitGap[0] || T.Max[1] !== C.ExitGap[1] || !(T.Min[0] <= 0 && T.Max[0] > EX.BodyRadius && T.Max[0] < z1.Max[0] / 2)) sai('Cinder ExitTrigger: phải nằm đúng khe cửa ra ở x = 0 của C1');
  if (C.PlayerStart[0] <= T.Max[0] || C.PlayerStart[0] > z1.Max[0]) sai('Cinder PlayerStart: phải ở trong C1 và ngoài ExitTrigger');
  return loi;
}

// Bay thẳng ra và Dash mỗi khi hồi xong: xa nhất ngoài viền (u), và lâu nhất mới bị đưa vào tới ReleaseDepth (giây).
// Theo nguoi-choi.md 2.1: hồi Dash tính từ đầu cú, hết Dash thì về ngay tốc độ bay. Tăng tốc coi như tức thì.
// Đang bị cuốn thì phím bay nhân InputFactor, Dash giữ nguyên.
// Thử mọi thời điểm Dash lúc vừa chạm viền, lấy ca xấu nhất.
export function xaNhatNgoaiRia(O, mv, ds) {
  const dt = 1 / 50, hoi = Math.round(ds.DashCooldown / dt), dai = Math.round(ds.DashDuration / dt); let xa = 0, vao = 0;
  for (let pha = 0; pha < hoi; pha++) {
    let d = 0, i = 0;
    for (; i < 20 / dt && d > -O.ReleaseDepth; i++) {
      const v = (i + pha) % hoi < dai ? ds.DashSpeed : mv.MaxMoveSpeed * O.InputFactor;
      d += (v - O.PushSpeed * Math.min(1, ((i + 1) * dt) / O.RampTime)) * dt;
      xa = Math.max(xa, d);
    }
    vao = Math.max(vao, d > -O.ReleaseDepth ? Infinity : i * dt);
  }
  return { xa, vao };
}

// Bề rộng thật của một lối: từ giữa lối dò ra hai bên theo hình học, không qua lưới.
export function rongLoi(sdf, ds, p) {
  const m = [(p.From[0] + p.To[0]) / 2, (p.From[1] + p.To[1]) / 2], d = Math.hypot(p.To[0] - p.From[0], p.To[1] - p.From[1]), u = [(p.To[0] - p.From[0]) / d, (p.To[1] - p.From[1]) / d];
  const f = (s) => Math.min(...ds.map((o) => sdf(o, m[0] + u[0] * s, m[1] + u[1] * s)));
  const di = (g) => { let t = 0; for (let i = 0; i < 2000 && t < 12; i++) { const h = f(g * t); if (h <= 1e-4) break; t += Math.max(h, 1e-3); } return t; };
  return di(1) + di(-1);
}

// Ca làm hỏng cố ý, lấy từ lỗi L13 của gd-qa (qa/GD-088-greybox-web.md mục 5).
export function caHongSo() {
  const hm = (J, i) => J.HazardMotion.find((h) => h.HazardProfileID === i), hp = (J, i) => J.HazardProfile.find((h) => h.HazardProfileID === i);
  return [
    ['H01 đẩy 40 u/s', (J) => { hm(J, 'H01').PushSpeed = 40; }],
    ['H03 đẩy 9 u/s', (J) => { hm(J, 'H03').PushSpeed = 9; }],
    ['H02 mất 120 Oxy', (J) => { hp(J, 'H02').OxyDamage = 120; }],
    ['H02 chu kỳ 1 giây', (J) => { hm(J, 'H02').CyclePeriod = 1; }],
    ['H02 phóng 5 giây', (J) => { hp(J, 'H02').ActiveDuration = 5; }],
    ['H01 trôi 20 u/s', (J) => { hm(J, 'H01').MoveSpeed = 20; }],
    ['Bán kính người 1,4 u', (J) => { J.PlayerExtra[0].BodyRadius = 1.4; }],
    ['Cụm Tháp đôi thừa node', (J) => { J.SpawnEntry.find((e) => e.SpawnEntryID === 'SE-TW-1').MinCount = 3; }],
    ['Chỉ dùng được 2 trong 4 Cache', (J) => { J.OxygenCache[0].UseLimitPerTrip = 2; }],
    ['Cache hồi 600', (J) => { J.OxygenCache[0].RestoreAmount = 600; }],
    ['Giữ node 45 giây', (J) => { J.NodeInteraction[1].HoldSeconds = 45; }],
    ['Kéo buồng không chậm lại', (J) => { J.TowProfile[0].SoloSpeedMultiplier = 1; }],
    ['Ngưỡng thất bại 50%', (J) => { J.PlaytestThresholds.find((t) => t.Metric === 'FailRateCareful').Value = 0.5; }],
    ['Mật độ khu Xa gấp 3', (J) => { J.SpawnProfile[0].DensityMultiplierFar = 3; }],
    ['L2 phủ 90%', (J) => { J.LayerCoverage[0].L2CoveragePercent = 90; }],
    ['Khu Giữa rải mảnh vụn', (J) => { J.LayerCoverage.find((c) => c.Area === 'outer_belt_mid').L2PieceSize = [1, 3]; }],
    ['Mất dòng nền khu Xa', (J) => { J.LayerCoverage = J.LayerCoverage.filter((c) => c.Area !== 'outer_belt_far'); }],
    ['HazardMotion tự ghi LOCKED', (J) => { J.FieldStatus.find((f) => f.Table === 'HazardMotion').Status = 'LOCKED'; }],
    ['L0 có gameplay', (J) => { J.LayerVisualProfile.find((l) => l.LayerID === 'L0').HasGameplay = true; }],
    ['PlayerStart trong vỏ trạm', (J) => { J.MapBounds.PlayerStart = [-20, 36]; }],
    ['Vỏ trạm đè cửa khí', (J) => { J.MapBounds.StationHull.Max = [2, 47]; }],
    ['Rạn vụn dời về x = 100', (J) => { J.MapBounds.Shatterline.Min = [100, 0]; }],
    ['Dời mép Corridor', (J) => { J.MapBounds.RecoveryCorridor.Min = [-3, 0]; }],
    ['Rìa mở đẩy 5 u/s', (J) => { J.MapBounds.OpenRim.PushSpeed = 5; }],
    ['Rìa mở đẩy 7 u/s', (J) => { J.MapBounds.OpenRim.PushSpeed = 7; }],
    ['Rìa mở, phím mạnh gấp 3 lúc bị cuốn', (J) => { J.MapBounds.OpenRim.InputFactor = 3; }],
    ['Rìa mở, thiếu InputFactor', (J) => { delete J.MapBounds.OpenRim.InputFactor; }],
    ['Rìa mở, bay tự do 25 u', (J) => { J.MapBounds.OpenRim.CalmWidth = 25; }],
    ['Rìa mở, mảnh nền không theo khoảng tự do', (J) => { const O = J.MapBounds.OpenRim; O.CalmWidth = 8; O.DecorMargin = 24; O.DebrisCoverage = O.DebrisCoverage.filter((d) => d.ToDistance <= 24); }],
    ['Rìa mở, 5 giây mới đủ lực', (J) => { J.MapBounds.OpenRim.RampTime = 5; }],
    ['Rìa mở, thả sâu hơn đích', (J) => { J.MapBounds.OpenRim.ReleaseDepth = J.MapBounds.OpenRim.TargetDepth + 1; }],
    ['Rìa mở, trừ Oxy', (J) => { J.MapBounds.OpenRim.OxyDamage = 5; }],
    ['Rìa mở, Rạn vụn không kéo dài', (J) => { J.MapBounds.OpenRim.Shatterline = J.MapBounds.Shatterline; }],
    ['Rìa mở, mảnh nền chỉ rải 12 u', (J) => { const O = J.MapBounds.OpenRim; O.DecorMargin = 12; O.DebrisCoverage = [{ ...O.DebrisCoverage[0], ToDistance: 12 }]; }],
    ['Mảnh L2 được chồng nhau', (J) => { J.LayerScatter[0].AllowOverlap = true; }],
    ['Cache trong vách', (J) => { const F = J.FallbackLayout.CachePlacements[0]; F.LocalPosition = [...themBanLat(J).ChunkDefinition.find((c) => c.ChunkDefinitionID === F.ChunkID).Obstacles[0].Center]; }],
    ['Cache ở khu Gần', (J) => { const F = J.FallbackLayout; F.CachePlacements[0].ChunkID = F.Cells.find((c) => c.GridPosition[0] === 0 && !c.ChunkID.startsWith('AN')).ChunkID; }],
    ['Bớt một hazard đang bật', (J) => { J.FallbackLayout.ActiveHazardPlacementIDs.pop(); }],
    ['Bớt một trong hai cáp của hẻm', (J) => { J.FallbackLayout.ActiveHazardPlacementIDs.shift(); }],
    ['Đầu chuyến có 2 bình', (J) => { J.GreyboxRules[0].StartOxygenConsumableCount = 2; }],
    ['Tối đa 9 bình', (J) => { J.GreyboxRules[0].StartOxygenConsumableMax = 9; }],
    ['Dash không chặn mất Oxy', (J) => { J.GreyboxRules[0].DashBlocksHazardOxyDamage = false; }],
    ['Dash chặn luồng H03', (J) => { J.GreyboxRules[0].DashBlocksVentFlow = true; }],
    ['Bản đồ dừng game', (J) => { J.GreyboxRules[0].WorldMapPausesGame = true; }],
    ['Nút về hiện ngay', (J) => { J.GreyboxRules[0].CorridorPromptRequiresExit = false; }],
    ['Bỏ luật Oxy trên chi phí Dash', (J) => { J.GreyboxRules[0].DashRequiresOxyAboveCost = false; }],
    ['Bíp 3 giây', (J) => { J.GreyboxRules[0].OxyCriticalBeepSeconds = 3; }],
    ['H01 thành luồng đẩy', (J) => { hm(J, 'H01').PushMode = 'Flow'; }],
    ['H01 đẩy kéo dài 2 giây', (J) => { hm(J, 'H01').PushDuration = 2; }],
    ['H02 không choáng', (J) => { hm(J, 'H02').StunDuration = 0; }],
    ['H01 nhịp trúng 1 giây', (J) => { J.TempValues.find((t) => t.RowID === 'H01' && t.Field === 'HitInterval').Value = 1; }],
    ['Trần bình Oxy 100%', (J) => { J.OxygenConsumable[0].TotalRestoreCapRatio = 1; }],
    ['Bóng đậm 6', (J) => { J.ShadowVisualProfile[0].OpacityBase = 6; }],
    ['Camera góc 30', (J) => { J.Camera[0].EulerAngles = [30, 45, 0]; }],
    ['Camera size 50', (J) => { J.Camera[0].Size = 50; }],
    ['Bản đồ hiện node', (J) => { J.MapDisplayElement.push({ MapDisplayElementID: 'Node', ShowWhen: 'Always' }); }],
    ['Xóa Corridor khỏi bản đồ', (J) => { J.MapDisplayElement = J.MapDisplayElement.filter((e) => e.MapDisplayElementID !== 'RecoveryCorridor'); }],
    ['Tầm nhặt 20 u', (J) => { J.TempValues.find((t) => t.Field === 'PickupInteractionRadius').Value = 20; }],
    ['Driftlife tầm phát hiện 0', (J) => { J.CreatureToken[0].DetectionRadius = 0; }],
    ['Khối người bán kính 2', (J) => { J.GreyboxShape.find((s) => s.GreyboxShapeID === 'Player').Radius = 2; }],
    ['Node nặng 100 kg', (J) => { J.NodeInteraction[1].AverageKg = 100; }],
    ['ExitTrigger của Cinder giữa C2', (J) => { J.CinderScene.ExitTrigger = { Min: [20, 3], Max: [22, 9] }; }],
  ];
}
