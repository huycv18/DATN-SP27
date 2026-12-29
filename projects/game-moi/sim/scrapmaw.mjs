#!/usr/bin/env node
// Sim trận Scrapmaw theo không gian (GD-148, luật lộ lõi GD-164): phòng 16 x 12 u, người bay có gia tốc, từng đòn có vùng và giờ thật.
// Chạy: node projects/game-moi/sim/scrapmaw.mjs [--lan 300] [--ra <file.md>]. Thoát 1 khi trượt một đích.
// Số của trận đọc từ config/chuong-1. Cách người chơi phản ứng là GIẢ ĐỊNH, nằm hết ở khối NGUOI. Phép tính, không thay playtest.
import { writeFileSync, readFileSync } from 'node:fs';
import { BANG as B, thamSo as P, EQ, rng, phan } from './chuong-1.mjs';

const MAP = JSON.parse(readFileSync(new URL('../ban-giao/greybox-web/greybox-map.json', import.meta.url), 'utf8'));
const C6 = MAP.CinderScene.Zones.find((z) => z.ZoneID === 'C6'), LOI = MAP.CinderScene.Props.find((p) => p.PropID === 'CORE');
const [X0, Z0, X1, Z1] = [...C6.Min, ...C6.Max], [CX, CZ] = LOI.Position, TRU = LOI.Collider.Radius;
const BAY = MAP.PlayerMovement[0], DASH = MAP.DashProfile[0], THAN = MAP.PlayerExtra[0].BodyRadius;
const NEO = MAP.CinderScene.Props.filter((p) => p.PropType === 'BossAnchor').map((p) => { // lùi vào phòng 0.5 u như bản web
  const [dx, dz] = [CX - p.Position[0], CZ - p.Position[1]], d = Math.hypot(dx, dz); return { x: p.Position[0] + dx / d * 0.5, z: p.Position[1] + dz / d * 0.5 }; });
// Hai cáp chập trong Khoang máy (H02). Tắt trong lúc đánh (2.12 luật 66c), chỉ bật ở dòng đối chiếu của mục 5.
const H02 = MAP.HazardProfile.find((h) => h.HazardProfileID === 'H02'), CHOANG_DIEN = MAP.HazardMotion.find((h) => h.HazardProfileID === 'H02').StunDuration, CHU_KY = H02.ActiveDuration + H02.Cooldown; // báo trước nằm trong giờ nghỉ, như src/hazard/phase.mjs
const DAY = MAP.CinderScene.HazardPlacement.filter((h) => h.HazardProfileID === 'H02' && h.Start[0] > X0 && h.Start[0] < X1).map((h) => ({ x: h.Start[0], z: h.Start[1], dai: Math.hypot(h.End[0] - h.Start[0], h.End[1] - h.Start[1]), ux: Math.sign(h.End[0] - h.Start[0]), uz: Math.sign(h.End[1] - h.Start[1]), lech: h.PhaseOffset }));
const BINH = MAP.OxygenConsumable[0]; // Oxy Cell: mỗi bình phải giữ nút, trúng đòn thì hỏng
const D2 = MAP.CinderScene.Openings.find((o) => o.OpeningID === 'D2'); // cửa vào, vách tây hở từ z From tới To
const DOI = P('BossPhase', 'BS-1-P2', 'ReboundDistance'), DOI_GIAY = P('BossPhase', 'BS-1-P2', 'ReboundDuration');
const TO = 1.8, TU_DO = P('BossPhase', 'BS-1-P2', 'BodyRadius'), DT = 0.02; // bán kính thân lúc ở tổ (so-tam.mjs của bản web) và lúc rời tổ (GD-167)
const RA_TO = TRU + TU_DO + 0.2, THOI_DUOI = TU_DO + 1.6; // chỗ đáp lúc rời tổ, cách tâm trụ về phía cửa. Khoảng thôi áp sát
const VACH = 0.2, BX0 = X0 + VACH, BX1 = X1 - VACH, BZ0 = Z0 + VACH, BZ1 = Z1 - VACH; // nửa bề dày vách: tâm thân không tới sát mép phòng hơn bán kính cộng chừng này
const DON = Object.fromEntries(B.AttackPattern.map((a) => [a.AttackPatternID, a])), PU = Object.fromEntries(B.HitReaction.map((h) => [h.HitReactionID, h]));
const bo = (id) => id == null ? [] : B.AttackSet.find((s) => s.AttackSetID === id).AttackIDs.split('|').map((i) => DON[i]);
const tuy = (r, f) => { try { return P('BossPhase', r, f); } catch { return null; } };
const luot = (r) => ({ nhip: P('BossPhase', r, 'AttackInterval'), mo: bo(P('BossPhase', r, 'AvailableAttackSetID')), noi: bo(tuy(r, 'FollowUpAttackSetID')), khep: bo(tuy(r, 'ClosingAttackSetID')), nghi: tuy(r, 'TransitionDuration') ?? 0, nap: tuy(r, 'BaitInterval') });
export const BO_MOI = { 3: luot('BS-1-P1-N3'), 2: luot('BS-1-P1-N2'), 1: luot('BS-1-P1-N1'), 0: luot('BS-1-P2-LOI'), nua: luot('BS-1-P2-LOI-NUA') };
// Bộ đang chạy ở bản 130, chỉ để đối chiếu phép thử đứng yên.
export const BO_CU = tuy('BS-1-P1', 'AttackInterval') && DON.scrapmaw_sweep ? (() => { const p = { ...luot('BS-1-P1'), mo: [{ ...DON.scrapmaw_sweep, MaxActivationRange: 16 }] }; return { 3: p, 2: p, 1: p }; })() : null; // Dev bỏ hàng cũ thì dòng đối chiếu tự biến mất

// GIẢ ĐỊNH về người chơi. tre: giây từ lúc báo đòn tới lúc tay phản ứng. DodgeSuccessRate của PlayerBehavior là tỷ lệ đọc đúng đòn khi đã quen,
// hoc nhân tỷ lệ đọc hụt ở lần thử 1, 2, từ 3. Đọc hụt là phản ứng trễ thêm 0.6 giây.
// trungXT: tỷ lệ trúng xúc tu, GD-147 đo 81 đến 91% sau commit c4d8bf55 (cả xúc tu nhận đạn, giữ chuột bắn tiếp). Lõi vẫn dùng CombatHitRate.
export const NGUOI = {
  moi: { ten: 'Mới', hs: 'moi_can_than', trungXT: 0.81, tre: 0.45, dash: 0.6 },
  tb: { ten: 'Trung bình', hs: 'tb_can_than', trungXT: 0.86, tre: 0.35, dash: 0.65 },
  gioi: { ten: 'Giỏi', hs: 'gioi_can_bang', trungXT: 0.91, tre: 0.25, dash: 0.6 },
};
const CU_HAM = DON.scrapmaw_charge_repeat, NGAN_CUA = 2, KHUNG = 0.7; // cú đâm mà đầu đường lọt vào cửa D2 thì đổi thành cú hãm rồi ngắm lại, nhiều nhất hai lần mỗi lượt. KHUNG: tâm thân vào trong mép cửa bấy nhiêu u thì thân húc trúng khung
const HOC = [1.6, 1.2, 1], DOC_HUT = 0.6, NGAM = 0.4; // NGAM: giây kịp ngắm khi lõi vừa lộ
const THANG = 322, VAO = 285; // Oxy lúc vào phòng với bình 360 (GD-179): bay thẳng từ Cửa khí tốn 38 (Dev 3 đo thật), có ghé nhặt đồ dọc đường tốn 75. Hao thêm theo quãng cách dưới 1 và dưới 5 Oxy, chưa trừ
export const oxyVao = () => VAO; // sim/chuong-1.mjs gọi
const HS = Object.fromEntries(B.PlayerBehavior.map((h) => [h.PlayerBehaviorID, h]));

const xa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// Điểm q (tâm người) có trong vùng của đòn không. them: nới thêm mép.
function trong(d, q, them = 0) {
  const { a, x, z, ux, uz } = d, dx = q.x - x, dz = q.z - z, r = THAN + them;
  if (a.AttackType === 'Area') return Math.hypot(dx, dz) <= a.AttackRadius + r;
  if (a.AttackType === 'Cone') return Math.hypot(dx, dz) <= a.AttackLength + r && Math.acos(Math.max(-1, Math.min(1, (dx * ux + dz * uz) / (Math.hypot(dx, dz) || 1)))) * 180 / Math.PI <= a.AttackAngle / 2 + (them ? 8 : 0);
  const doc = dx * ux + dz * uz, ngang = Math.abs(dx * uz - dz * ux);
  return doc >= -r && doc <= a.AttackLength + d.than + r && ngang <= Math.max(a.AttackWidth / 2, a.AttackType === 'Dash' ? d.than : 0) + r;
}
const trongPhong = (q, r = THAN) => q.x > X0 + r && q.x < X1 - r && q.z > Z0 + r && q.z < Z1 - r;
// Chỗ an toàn gần nhất, dò 24 hướng. vat: vòng tròn không đứng vào được.
function thoat(ds, p, vat) {
  for (let s = 0.2; s < 9; s += 0.2) for (let i = 0; i < 24; i++) {
    const g = i * Math.PI / 12, q = { x: p.x + Math.cos(g) * s, z: p.z + Math.sin(g) * s };
    if (trongPhong(q) && Math.hypot(q.x - vat.x, q.z - vat.z) > vat.r + THAN && !ds.some((d) => trong(d, q, 0.15))) return q;
  }
  return null;
}
const cat = (p, q, c, r) => { const dx = q.x - p.x, dz = q.z - p.z, t = Math.max(0, Math.min(1, ((c.x - p.x) * dx + (c.z - p.z) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(p.x + dx * t - c.x, p.z + dz * t - c.z) < r; };

// Quãng tâm thân bán kính r đi được từ b theo hướng (ux, uz) tới lúc mép thân chạm vách phòng hoặc húc trụ lõi. tru: quãng tới trụ, Infinity khi không húc
// (lệch tâm trụ quá nửa thân thì chỉ trượt theo mép trụ). cua: chỗ chạm lọt giữa cửa D2, thân không vướng khung cửa.
export function toiVach(b, ux, uz, r) {
  const tx = ux > 1e-9 ? (BX1 - r - b.x) / ux : ux < -1e-9 ? (BX0 + r - b.x) / ux : Infinity, tz = uz > 1e-9 ? (BZ1 - r - b.z) / uz : uz < -1e-9 ? (BZ0 + r - b.z) / uz : Infinity;
  const v = Math.max(0, Math.min(tx, tz)), z = b.z + uz * v, doc = (CX - b.x) * ux + (CZ - b.z) * uz, ngang = Math.abs((CX - b.x) * uz - (CZ - b.z) * ux);
  const tru = doc > 0 && ngang < TRU + r / 2 ? Math.max(0, doc - Math.sqrt((TRU + r) ** 2 - ngang ** 2)) : Infinity;
  return { s: Math.min(v, tru), tru, cua: tru > v && ux < 0 && tx <= tz && z - r >= D2.From[1] && z + r <= D2.To[1] };
}

// Hướng từ p tới q, vòng theo mép vòng tròn c bán kính r khi nó nằm giữa.
function huong(p, q, c, r) {
  const g = xa(p, q) || 1, m = [(q.x - p.x) / g, (q.z - p.z) / g]; if (!cat(p, q, c, r)) return m;
  const f = xa(p, c) || 1, cx = (c.x - p.x) / f, cz = (c.z - p.z) / f, a = Math.asin(Math.min(1, r / f)) * (cx * m[1] - cz * m[0] >= 0 ? 1 : -1); // tiếp tuyến phía gần đích
  return [cx * Math.cos(a) - cz * Math.sin(a), cx * Math.sin(a) + cz * Math.cos(a)];
}

// Điểm gần q nhất trên xúc tu, từ chân neo tới sát thân.
function tren(neo, q) {
  const f = xa(neo, { x: CX, z: CZ }), dx = (CX - neo.x) * (f - TO - 0.3) / f, dz = (CZ - neo.z) * (f - TO - 0.3) / f, k = Math.max(0, Math.min(1, ((q.x - neo.x) * dx + (q.z - neo.z) * dz) / (dx * dx + dz * dz)));
  return { x: neo.x + dx * k, z: neo.z + dz * k };
}

/** Giây cộng vào thời gian báo của mọi đòn sau n lần thua (2.12 luật 72a). */
export const buBao = (n) => Math.min(P('BossDefinition', 'BS-1', 'RetryTelegraphMax'), n * P('BossDefinition', 'BS-1', 'RetryTelegraphStep'));

/** Một trận. lan: lần thử thứ mấy, thua càng nhiều thì báo càng lâu (bu). n: hồ sơ, hoặc null là đứng yên ở chỗ dau và không bắn. */
export function tran(R, n, { lan = 1, oxy = 1e9, boDon = BO_MOI, dau = { x: X0 + 1.5, z: CZ }, het = 400, sat = false, doBen = P('BossPart', 'BS-1-XT', 'PartHP'), dashNhan = 1, cap = false, rifle = 0, bottles = 0, pha2 = false, treThem = 0, hutNhan = 1, nha = null, omTru = false, bu = buBao(lan - 1) } = {}) {
  const h = n && HS[n.hs], k = Math.min(lan, 3) - 1, hut = n ? (1 - h.DodgeSuccessRate) * HOC[k] * hutNhan : 1, tet = EQ.tether_lv1, sungTia = rifle ? EQ['rifle_lv' + rifle] : null, LOI_DAY = P('BossDefinition', 'BS-1', 'MaxHP'), NAC = LOI_DAY / P('BossPart', 'BS-1-LOI-NAC', 'CrackStages');
  const p = { ...dau, vx: 0, vz: 0, mien: 0, lachDien: 0, khoa: 0, dash: 0 }, o = { x: CX, z: CZ };
  const neo = NEO.map((q) => ({ ...q, hp: doBen })), thuTu = neo.map((_, i) => i).sort(() => R() - 0.5);
  const b = { x: CX, z: CZ, r: TO, loi: P('BossDefinition', 'BS-1', 'MaxHP'), ho: 0, doi: 0 };
  const kq = { t: 0, thang: false, trung: 0, don: 0, dash: 0, dien: 0, matDien: 0, matTrung: 0, matLonNhat: 0, trungLuc: [], lucLo: [], tPha1: null, cuaSo: 0, theo: {}, cuoi: { khung: 0, tru: 0, du: 0, che: 0, cua: 0, trung: 0, vach: 0, ket: 0, dai: [], xaNguoi: [], goc: [] } };
  if (pha2) Object.assign(b, { x: CX - RA_TO, r: TU_DO });
  let dan = sungTia?.AmmoCapacity ?? 0, con = pha2 ? 0 : 3, L = boDon[con], choLuot = 1, hang = [], d = null, sung = 0.8, hoLau = 0, dien = null, choDien = 8, doiVao = 0, nganCua = 0, binh = bottles, giuBinh = 0;
  const day = n && cap ? DAY.map((q) => ({ ...q, a: { AttackType: 'Line', AttackLength: q.dai, AttackWidth: H02.Width, TelegraphDuration: H02.TelegraphDuration }, than: 0, pha: 2, t: 0, trung: false, dong: q.lech + R() * CHU_KY })) : [];
  const nham = () => ({ x: Math.max(BX0 + b.r, Math.min(BX1 - b.r, p.x)), z: Math.max(BZ0 + b.r, Math.min(BZ1 - b.r, p.z)) }); // cú lao nhắm vào điểm tâm thân tới được, gần người nhất: người ép sát vách thì đường lao chạy dọc vách
  const khungCua = () => ({ x: BX0 + b.r, z: p.z < (D2.From[1] + D2.To[1]) / 2 ? D2.From[1] + KHUNG : D2.To[1] - KHUNG }); // tâm thân lúc húc vào khung cửa D2 gần người hơn
  const datDon = (a, x = b.x, z = b.z, q = a.AttackType === 'Dash' ? nham() : p) => { const g = Math.hypot(q.x - x, q.z - z) || 1, e = { a, x, z, ux: (q.x - x) / g, uz: (q.z - z) / g, than: b.r, pha: 0, t: 0, di: 0, trung: false }; kq.don++;
    if (n) { e.phanUng = (n.tre + treThem) * (0.8 + 0.4 * R()) + (R() < hut ? DOC_HUT : 0); e.dungDash = R() < n.dash * dashNhan; } return e; };
  const dam = (a) => a.AttackType === 'Dash' && !(a.WallStopGap > 0);
  const thong = (a) => { if (a.AttackType !== 'Dash') return true; const q = nham(), g = xa(q, b) || 1; return toiVach(b, (q.x - b.x) / g, (q.z - b.z) / g, b.r).tru >= g - b.r - THAN; }; // trụ nằm trước người (húc trụ trước khi tới người) thì không lao
  const chon = (ds) => { const g = xa(p, b); return ds.find((a) => g >= a.MinActivationRange && g <= a.MaxActivationRange && thong(a)); };
  const trungDon = (e) => { if (e.trung || p.lachDien > 0) return; if (p.mien > 0) { if (e.a.AttackType === 'Dash') e.trung = true; return; } e.trung = true; // đang được miễn sau cú trúng trước thì cú lao vẫn tính là trúng người, chỉ không trừ Oxy. Dash thì lách qua hẳn
    const u = PU[e.a.HitReactionProfileID], g = xa(p, e) || 1; kq.trung++; kq.trungLuc.push(kq.t); kq.matTrung += e.a.OxyDamage; kq.matLonNhat = Math.max(kq.matLonNhat, e.a.OxyDamage); kq.theo[e.a.AttackPatternID] = (kq.theo[e.a.AttackPatternID] ?? 0) + 1;
    oxy -= e.a.OxyDamage; p.mien = u.PostHitInvulnerability; if (!n) return; giuBinh = 0; p.khoa = u.ControlLockDuration; const [ux, uz] = e.a.AttackType === 'Area' || e.a.AttackType === 'Cone' ? [(p.x - e.x) / g, (p.z - e.z) / g] : [e.ux, e.uz]; p.vx = ux * u.KnockbackForce; p.vz = uz * u.KnockbackForce; };
  // Chạy một đòn một bước. Trả true khi xong hẳn.
  const chay = (e) => {
    e.t += DT;
    if (e.pha === 0) {
      if (e.a.BackstepRun > 0 && toiVach(b, e.ux, e.uz, b.r).s < e.a.BackstepRun) { // cú đâm: lùi thẳng ra sau cho đủ đà
        const s = e.a.BackstepSpeed * DT, x = Math.max(BX0 + b.r, Math.min(BX1 - b.r, b.x - e.ux * s)), z = Math.max(BZ0 + b.r, Math.min(BZ1 - b.r, b.z - e.uz * s));
        if (Math.hypot(x - CX, z - CZ) > TRU + b.r) { b.x = e.x = x; b.z = e.z = z; } }
      if (e.t >= e.a.TelegraphDuration + bu) { e.pha = 1; e.t = 0; if (e.a.BackstepRun > 0) kq.cuoi.dai.push(toiVach(b, e.ux, e.uz, b.r).s); } return false; }
    if (e.pha === 1) {
      if (e.a.AttackType === 'Dash') { // cú hãm (WallStopGap > 0) dừng trước vách, cú đâm (0) chạy tới vách
        const v = toiVach(b, e.ux, e.uz, b.r), ham = e.a.WallStopGap ?? 0, het = Math.min(e.a.AttackLength - e.di, ham ? Math.max(0, v.s - ham) : Infinity), s = Math.min(e.a.AttackMoveSpeed * DT, het), x = b.x + e.ux * s, z = b.z + e.uz * s; e.di += s;
        const f = Math.hypot(x - CX, z - CZ) || 1, day = Math.max(1, (TRU + b.r) / f), cx = CX + (x - CX) * day, cz = CZ + (z - CZ) * day, nx = Math.max(BX0 + b.r, Math.min(BX1 - b.r, cx)), nz = Math.max(BZ0 + b.r, Math.min(BZ1 - b.r, cz));
        const vach = !ham && v.s <= s + 1e-6, ket = !vach && s > 1e-9 && (nx - b.x) * e.ux + (nz - b.z) * e.uz < s * 0.5, [x0, z0] = [b.x, b.z]; b.x = nx; b.z = nz; // ket: vướng trụ lõi
        if (xa(p, b) < Math.max(b.r, e.a.AttackWidth / 2) + THAN) trungDon(e);
        if (ham && v.s - ham <= s + 1e-6 && trong({ ...e, a: { ...e.a, AttackLength: v.s - s }, x: b.x, z: b.z }, p)) trungDon(e); // hãm: càng chống vào vách, người kẹt giữa thân và vách vẫn trúng
        if (!ham && e.trung) { if (vach) { b.x = x0; b.z = z0; } e.pha = 2; e.t = 0; return false; } // trúng người: hãm tại chỗ, chưa chạm vách hay trụ
        if (vach) { e.vach = true; e.tru = v.tru <= v.s; if (e.tru) return true; e.goc = Math.asin(Math.min(1, Math.max(b.x - (BX0 + b.r) < 0.01 && e.ux < 0 || BX1 - b.r - b.x < 0.01 && e.ux > 0 ? Math.abs(e.ux) : 0, b.z - (BZ0 + b.r) < 0.01 && e.uz < 0 || BZ1 - b.r - b.z < 0.01 && e.uz > 0 ? Math.abs(e.uz) : 0))) * 180 / Math.PI; return true; } // chạm vách: hết đòn, lộ lõi ngay
        if (ket || het <= s + 1e-9) { e.pha = 2; e.t = 0; } return false; }
      if (trong(e, p)) trungDon(e); if (e.t >= e.a.ActiveDuration) { e.pha = 2; e.t = 0; } return false;
    }
    return e.t >= e.a.RecoveryDuration;
  };
  while (kq.t < het) {
    kq.t += DT; if (n) oxy -= DT; if (oxy <= 0) { kq.oxy = 0; return kq; }
    p.mien -= DT; p.khoa -= DT; p.dash -= DT; choLuot -= DT; b.ho = Math.max(0, b.ho - DT); hoLau = b.ho > 0 ? hoLau + DT : 0;
    // --- Scrapmaw ---
    if (b.ho > 0 && b.doi > 0) { const s = Math.min(b.doi, DOI / DOI_GIAY * DT), x = Math.max(BX0 + b.r, Math.min(BX1 - b.r, b.x + b.ux * s)), z = Math.max(BZ0 + b.r, Math.min(BZ1 - b.r, b.z + b.uz * s)); b.doi -= s; if (Math.hypot(x - CX, z - CZ) >= TRU + b.r) { b.x = x; b.z = z; } } // dội ngược sau cú đâm
    if (doiVao > 0) { doiVao -= DT; if (doiVao <= 0 && con === 0) { b.r = TU_DO; b.x = CX - RA_TO; choLuot = 1; } }
    else if (d) { if (chay(d)) { const vua = d; d = null; while (hang.length && !d) { const a = hang.shift(); if (dam(a)) kq.cuoi.du++; if (!thong(a)) { if (dam(a)) kq.cuoi.che++; continue; }
        const q = nham(), g = xa(q, b) || 1, v = dam(a) && toiVach(b, (q.x - b.x) / g, (q.z - b.z) / g, b.r); if (v && v.cua && nganCua++ < NGAN_CUA) { kq.cuoi.cua++; d = datDon(CU_HAM); hang = [a]; } else { if (v && v.cua) kq.cuoi.khung++; d = datDon(a, b.x, b.z, v && v.cua ? khungCua() : undefined); } }
      if (dam(vua.a) && vua.a.AttackType === 'Dash') { if (vua.vach) { b.ho = P('BossPart', 'BS-1-LOI-NAC', 'VulnerableDuration'); kq.cuaSo++; kq.lucLo.push(kq.t); kq.cuoi[vua.tru ? 'tru' : 'vach']++; b.doi = DOI; b.ux = -vua.ux; b.uz = -vua.uz; kq.cuoi.xaNguoi.push(xa(p, b)); if (!vua.tru) kq.cuoi.goc.push(vua.goc); } else if (vua.trung) kq.cuoi.trung++; else kq.cuoi.ket++; }
      if (!d && L.khep.length && vua.a.AttackType === 'Dash') hang = ['khep']; } }
    else if (hang[0] === 'khep') { if (b.ho <= 0) { hang = []; const a = chon(L.khep); if (a) d = datDon(a); } }
    else if (choLuot <= 0 && chon(L.mo)) { d = datDon(chon(L.mo)); hang = [...L.noi]; nganCua = 0; choLuot = L.nhip; }
    else if (con === 0 && (xa(p, b) > THOI_DUOI || choLuot <= 0 && xa(p, b) > b.r + THAN)) { // đuổi giữa hai lượt, vòng quanh trụ
      const v = B.CreatureMovement.find((m) => m.CreatureMovementID === 'BS-1-P2').ChaseSpeed * DT, [ux, uz] = huong(b, p, o, TRU + b.r + 0.1);
      b.x = Math.max(BX0 + b.r, Math.min(BX1 - b.r, b.x + ux * v)); b.z = Math.max(BZ0 + b.r, Math.min(BZ1 - b.r, b.z + uz * v));
    }
    // Lõi năng lượng phòng, chỉ pha 2
    if (con === 0 && doiVao <= 0) {
      const a = DON.scrapmaw_room_discharge, gan = Math.hypot(b.x - CX, b.z - CZ) <= a.AttackRadius; if (b.ho > 0) dien = null; else choDien -= DT; // lõi đang lộ thì phòng không phóng điện
      if (!dien && b.ho <= 0 && choDien <= 0 && gan) { dien = datDon(a, CX, CZ); choDien = L.nap; }
      if (dien) { const xong = chay(dien); if (xong) dien = null; }
    }
    if (!n) continue;
    // --- Người chơi ---
    const vat = con > 0 ? { ...o, r: TO } : { ...o, r: TRU }, neoNay = con > 0 ? neo[thuTu.find((i) => neo[i].hp > 0)] : null, dich = neoNay ? tren(neoNay, p) : b;
    let toi = null, ne = false;
    for (const e of day) { // cáp chập: báo trước, có điện, nghỉ. Mỗi lần có điện trúng một lần, chỉ Dash miễn
      e.dong += DT; const c = e.dong % CHU_KY, pha = c < H02.TelegraphDuration ? 0 : c < H02.TelegraphDuration + H02.ActiveDuration ? 1 : 2;
      if (pha === 0 && e.pha !== 0) { e.trung = false; e.cho = null; e.phanUng = n.tre * (0.8 + 0.4 * R()) + (R() < hut ? DOC_HUT : 0); e.dungDash = false; }
      e.pha = pha; e.t = pha ? c - H02.TelegraphDuration : c;
      if (pha === 1 && !e.trung && p.lachDien <= 0 && trong(e, p)) { e.trung = true; oxy -= H02.OxyDamage; kq.dien++; kq.matDien += H02.OxyDamage; p.khoa = Math.max(p.khoa, CHOANG_DIEN); giuBinh = 0; }
    }
    const thay = [d, dien, ...day].filter((e) => e && e.pha < 2 && (e.pha === 0 ? e.t : e.t + e.a.TelegraphDuration + (day.includes(e) ? 0 : bu)) >= e.phanUng); // các vệt báo đã đọc được
    for (const e of thay) if (!toi && trong(e, p, 0.1)) {
      if (!e.cho || xa(p, e.cho) < 0.15 || thay.some((q) => trong(q, e.cho, 0.1))) e.cho = thoat(thay, p, vat); toi = e.cho; ne = !!toi;
      if (toi && e.dungDash && p.dash <= 0 && e.pha === 0) { e.dungDash = false; p.dash = DASH.DashCooldown; p.luot = DASH.DashDuration; p.mien = Math.max(p.mien, DASH.InvulnerabilityDuration); p.lachDien = DASH.InvulnerabilityDuration; oxy -= DASH.DashOxyCost; kq.dash++; const g = xa(p, toi) || 1; p.lx = (toi.x - p.x) / g; p.lz = (toi.z - p.z) / g; }
    }
    p.lachDien -= DT;
    if (giuBinh > 0) { giuBinh -= DT; if (giuBinh <= 0) { binh--; oxy += BINH.RestoreAmount; } } else if (binh > 0 && oxy < 100 && !ne && p.khoa <= 0 && b.ho <= 0) giuBinh = BINH.UseHoldDuration;
    if (!toi && nha) toi = nha; // phép thử dụ: giữ một chỗ, không bắn
    if (!toi && omTru && con === 0) { const f = xa(b, o) || 1; toi = { x: CX + (b.x - CX) / f * 1.5, z: CZ + (b.z - CZ) / f * 1.5 }; if (xa(p, toi) < 0.15) toi = null; } // đứng sát trụ, phía Scrapmaw, cho nó húc trụ
    else if (!toi) { // về chỗ bắn được
      const g = xa(p, dich), che = con > 0 && cat(p, dich, o, TO);
      if (con > 0) { if (g > tet.EffectiveRange - 0.5 || che || (sat ? Math.hypot(p.x - CX, p.z - CZ) > 3.8 : Math.hypot(p.x - CX, p.z - CZ) < 4.6)) toi = (sat ? [[-2.3, 2.3], [-2.3, -2.3], [2.3, 2.3], [2.3, -2.3]] : [[-4.5, 2.4], [-4.5, -2.4], [4.5, 2.4], [4.5, -2.4]]).map(([x, z]) => ({ x: CX + x, z: CZ + z })).filter((q) => { const m = tren(neoNay, q); return xa(q, m) < tet.EffectiveRange - 0.5 && !cat(q, m, o, TO); }).sort((q, w) => xa(p, q) - xa(p, w))[0]; }
      else if (g > b.r + (sat ? 1.2 : 4.1)) toi = b; else if (!sat && g < b.r + 2.6 && b.ho <= 0) { const s = { x: p.x + (p.x - b.x) / g * 2, z: p.z + (p.z - b.z) / g * 2 }; toi = trongPhong(s) ? s : { x: CX + (CX - p.x) * 0.3, z: CZ + (p.z > CZ ? 4.5 : -4.5) }; }
      if (toi) toi = { x: Math.max(X0 + 0.6, Math.min(X1 - 0.6, toi.x)), z: Math.max(Z0 + 0.6, Math.min(Z1 - 0.6, toi.z)) };
    }
    let [mx, mz] = [0, 0];
    if (toi && xa(p, toi) > 0.1) { [mx, mz] = huong(p, toi, vat, vat.r + THAN);
      // Đã đọc được đòn thì không tự bay trở lại vùng đòn.
      const q = { x: p.x + mx * 0.4, z: p.z + mz * 0.4 }; if (!ne && thay.some((e) => trong(e, q, 0.1))) mx = mz = 0; }
    if (p.luot > 0) { p.luot -= DT; p.vx = p.lx * DASH.DashSpeed; p.vz = p.lz * DASH.DashSpeed; if (p.luot <= 0) { p.vx = p.lx * BAY.MaxMoveSpeed; p.vz = p.lz * BAY.MaxMoveSpeed; } }
    else if (p.khoa <= 0) { const [wx, wz] = [mx * BAY.MaxMoveSpeed - p.vx, mz * BAY.MaxMoveSpeed - p.vz], g = Math.hypot(wx, wz), s = Math.min(g, (mx || mz ? BAY.Acceleration : BAY.BrakeDeceleration) * DT); if (g > 1e-9) { p.vx += wx / g * s; p.vz += wz / g * s; } }
    p.x = Math.max(X0 + THAN, Math.min(X1 - THAN, p.x + p.vx * DT)); p.z = Math.max(Z0 + THAN, Math.min(Z1 - THAN, p.z + p.vz * DT));
    { const g = Math.hypot(p.x - vat.x, p.z - vat.z); if (g < vat.r + THAN) { p.x = vat.x + (p.x - vat.x) / g * (vat.r + THAN); p.z = vat.z + (p.z - vat.z) / g * (vat.r + THAN); } }
    // Bắn: mỗi phát theo nhịp súng. Đang né thì trúng bằng 0.75 lúc rảnh.
    sung -= DT;
    const vk = con === 0 && dan > 0 ? sungTia : tet;
    if (!nha && sung <= 0 && giuBinh <= 0 && p.khoa <= 0 && doiVao <= 0 && xa(p, dich) <= vk.EffectiveRange && !cat(p, dich, o, con > 0 ? TO : TRU) && (con > 0 || hoLau > NGAM)) {
      sung = vk.FireInterval; if (vk === sungTia) dan--;
      if (R() < (con > 0 ? n.trungXT : h.CombatHitRate) * (ne ? 0.75 : 1)) {
        if (con > 0) { neoNay.hp -= vk.DamagePerHit; if (neoNay.hp <= 0) { con--; d = null; hang = []; L = boDon[con]; doiVao = con ? L.nghi : P('BossPhase', 'BS-1-P2', 'TransitionDuration'); choLuot = doiVao; if (!con) kq.tPha1 = kq.t; } }
        else { // lõi rạn từng nấc: tới nấc thì vỏ khép, sát thương thừa bỏ
          const san = (Math.ceil(b.loi / NAC - 1e-9) - 1) * NAC; b.loi -= vk.DamagePerHit;
          if (b.loi <= san + 1e-9) { b.loi = san; if (san < 1e-9) { kq.thang = true; kq.oxy = oxy; return kq; } b.ho = 0; hang = ['khep']; if (b.loi <= LOI_DAY / 2 && boDon.nua) L = boDon.nua; }
        }
      }
    }
  }
  return kq;
}

/** Đứng yên ở mọi ô 0.5 u ngoài thân trong 30 giây: giây tới cú trúng đầu và khoảng trống dài nhất giữa hai cú, lấy chỗ tệ nhất. */
export function dungYen(boDon, con) {
  let [dauLau, trongLau, soO, thoatHan] = [0, 0, 0, 0];
  for (let x = X0 + 0.5; x < X1; x += 0.5) for (let z = Z0 + 0.5; z < Z1; z += 0.5) {
    if (Math.hypot(x - CX, z - CZ) < TO + THAN) continue; soO++;
    const L = boDon[con], k = tran(() => 0.5, null, { dau: { x, z }, boDon: { 3: L, 0: L }, het: 30, pha2: con === 0 }), t = k.trungLuc;
    if (!t.length) { thoatHan++; dauLau = trongLau = Infinity; continue; }
    dauLau = Math.max(dauLau, t[0]); for (let i = 1; i < t.length; i++) trongLau = Math.max(trongLau, t[i] - t[i - 1]);
  }
  return { dauLau, trongLau, soO, thoatHan };
}
/** Pha 2, giữ một chỗ, chỉ rời ra để né rồi quay lại, không bắn: mỗi ô 0.5 u thử 4 lần, mỗi lần 90 giây. Trả giây tới cú đâm vách đầu và số cú đâm. */
export function duVach() {
  const ds = [];
  for (let x = X0 + 0.5; x < X1; x += 0.5) for (let z = Z0 + 0.5; z < Z1; z += 0.5) {
    if (Math.hypot(x - CX, z - CZ) < TRU + THAN + 0.1) continue;
    const ks = [0, 1, 2, 3].map((i) => tran(rng(900 + i), NGUOI.gioi, { lan: 3, bu: 0, dau: { x, z }, nha: { x, z }, pha2: true, het: 90 }));
    ds.push({ x, z, dau: Math.max(...ks.map((k) => k.lucLo[0] ?? Infinity)), so: Math.min(...ks.map((k) => k.cuaSo)) });
  }
  return ds;
}
/** Giây cần để bay thường ra khỏi vùng từ chỗ tệ nhất của một đòn hẹp hay tròn, chưa tính phản ứng. */
export function giayNe(a) {
  const s = (a.AttackType === 'Area' ? a.AttackRadius - (a.AttackPatternID === 'scrapmaw_tail' ? TU_DO : TRU) : a.AttackType === 'Cone' ? a.AttackLength - TO : Math.max(a.AttackWidth / 2, a.AttackType === 'Dash' ? TU_DO : 0) + THAN), v = BAY.MaxMoveSpeed, g = BAY.Acceleration, s1 = v * v / 2 / g;
  return s <= s1 ? Math.sqrt(2 * s / g) : v / g + (s - s1) / v;
}
/** Chuỗi lần thử tới khi thắng, tối đa 8 lần. */
export function chuoi(R, n, o = {}) { const ds = []; for (let lan = 1; lan <= 8; lan++) { const k = tran(R, n, { lan, ...o, oxy: VAO + (o.them ?? 0) }); ds.push(k); if (k.thang) break; } return ds; }

if (process.argv[1]?.endsWith('scrapmaw.mjs')) {
  const co = (k, m) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : m; }, N = +co('--lan', 300), ra = [], w = (s) => ra.push(s), f = (x, n = 1) => x === Infinity ? 'không bao giờ' : x.toFixed(n).replace('.', ','), pc = (x) => Math.round(x * 100) + '%', p5 = (a, q = .5) => a.length ? phan(a, q) : NaN, loi = [];
  const dat = (c, s) => { if (!c) loi.push(s); };
  w('# Sim trận Scrapmaw (GD-148, GD-164, GD-167)'); w(''); w(`Chạy bằng \`sim/scrapmaw.mjs\`, ${N} chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell. Vào phòng còn ${THANG} Oxy khi bay thẳng từ Cửa khí, ${VAO} khi có ghé nhặt đồ. Mục 4 và 5 dùng mức ${VAO}. Oxy tính đủ thở 1 mỗi giây, Dash ${DASH.DashOxyCost} mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.`); w('');
  w('## 1. Đứng yên một chỗ'); w(''); w('| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |'); w('|---|---|---|---|---|');
  for (const [ten, bd, c] of [['Bản 130', BO_CU, 3], ['Mới', BO_MOI, 3], ['Mới', BO_MOI, 2], ['Mới', BO_MOI, 1], ['Mới', BO_MOI, 0]]) { if (!bd) continue; const k = dungYen(bd, c); w(`| ${ten} | ${c || 'Pha 2'} | ${f(k.dauLau, 2)} | ${f(k.trongLau, 2)} | ${k.thoatHan} trên ${k.soO} ô |`); if (bd === BO_MOI && c) dat(k.dauLau <= 4 && k.trongLau <= 4, `đứng yên còn ${c} neo`); } w('');
  { const ds = duVach(), q = (k, x) => p5(ds.map((o) => o[k]), x), lau = ds.reduce((a, o) => o.dau > a.dau ? o : a);
    w('## 1b. Dụ cú đâm vách từ mọi chỗ'); w(''); w('Pha 2. Người chơi giữ một chỗ, chỉ rời ra để né rồi quay lại, không bắn. Mỗi ô 0,5 u thử 4 lần, mỗi lần 90 giây.'); w(''); w('| Số ô | Ô không dụ được | Giây tới cú đâm vách đầu, P50 | P90 | Lâu nhất | Ô lâu nhất (x, z) | Số cú đâm trong 90 giây, ô ít nhất | P50 |'); w('|---|---|---|---|---|---|---|---|');
    w(`| ${ds.length} | ${ds.filter((o) => o.dau === Infinity).length} | ${f(q('dau', .5))} | ${f(q('dau', .9))} | ${f(lau.dau)} | ${f(lau.x)}, ${f(lau.z)} | ${Math.min(...ds.map((o) => o.so))} | ${q('so', .5)} |`); w(''); dat(ds.every((o) => o.dau < 90), 'có ô không dụ được cú đâm vách'); }
  w('## 2. Né bằng bay thường'); w(''); w('| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |'); w('|---|---|---|---|');
  for (const id of ['scrapmaw_stab', 'scrapmaw_whip', 'scrapmaw_sweep_near', 'scrapmaw_charge_long', 'scrapmaw_charge_repeat', 'scrapmaw_charge_wall', 'scrapmaw_tail', 'scrapmaw_room_discharge']) { const a = DON[id], g = giayNe(a); w(`| \`${id}\` | ${f(a.TelegraphDuration)} | ${f(g, 2)} | ${f(a.TelegraphDuration - g, 2)} |`); dat(a.TelegraphDuration - g >= 0.25, `${id} không kịp né bằng bay thường`); } w('');
  w('## 3. Trận theo hồ sơ'); w(''); w('| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |'); w('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
  const the = {};
  for (const vao of [THANG, VAO]) for (const rifle of [0, 1]) for (const [ma, n] of Object.entries(NGUOI)) {
    const ch = Array.from({ length: rifle ? N / 2 : N }, (_, i) => chuoi(rng(148 + i * 7919), n, { rifle, them: vao - VAO })), ti = (l) => { const c = ch.filter((x) => x.length >= l); return c.length ? pc(c.filter((x) => x[l - 1].thang).length / c.length) : '-'; }, lan = ch.map((x) => x.at(-1).thang ? x.length : 9), th = ch.map((x) => x.at(-1)).filter((x) => x.thang), thua = ch.flat().filter((x) => !x.thang);
    const kq = the[ma + (rifle ? 'Rifle' : '') + (vao === VAO ? '' : 'Thang')] = { lan1: ch.filter((x) => x[0].thang).length / ch.length, lan: p5(lan), phut: p5(th.map((x) => x.t)) / 60, thuaTrung: p5(thua.map((x) => x.trung)), th, thua };
    w(`| ${n.ten} | ${rifle ? 'Tether và Rifle cấp 1' : 'Tether'} | ${vao} | ${ti(1)} | ${ti(2)} | ${ti(3)} | ${kq.lan > 8 ? 'hơn 8' : kq.lan} | ${p5(lan, .9) > 8 ? 'hơn 8' : p5(lan, .9)} | ${f(kq.phut)} | ${f(p5(th.map((x) => x.t), .9) / 60)} | ${f(p5(th.map((x) => x.tPha1)) / 60)} | ${p5(th.map((x) => x.trung))} | ${thua.length ? kq.thuaTrung : '-'} | ${Math.round(p5(th.map((x) => x.oxy)))} |`);
  } w('');
  w('## 3b. Cú đâm vách, vào phòng ' + THANG + ' Oxy, chỉ Tether'); w(''); w('Phần trăm tính trên số lần Scrapmaw định ra cú đâm. Đâm vách và đâm trụ là lộ lõi, các cột kia thì không.'); w(''); w('| Hồ sơ | Đâm vách | Đâm trụ | Trúng người | Trụ che, bỏ cú | Đổi thành cú hãm vì đầu đường là cửa D2 | Số lần lộ lõi mỗi trận thắng P50 | Cách người lúc đâm, P50 (u) | P90 |'); w('|---|---|---|---|---|---|---|---|---|');
  for (const [ma, n] of Object.entries(NGUOI)) { const { th, thua } = the[ma + 'Thang'], ks = [...th, ...thua], t = (k) => ks.reduce((a, x) => a + x.cuoi[k], 0), xn = ks.flatMap((x) => x.cuoi.xaNguoi); w(`| ${n.ten} | ${['vach', 'tru', 'trung', 'che', 'cua'].map((k) => pc(t(k) / t('du'))).join(' | ')} | ${p5(th.map((x) => x.cuaSo))} | ${f(p5(xn))} | ${f(p5(xn, .9))} |`); } w('');
  w('## 3c. Đứng sát trụ cả pha 2 cho nó húc trụ'); w(''); w('Chỉ Tether. Người chơi luôn đứng giữa Scrapmaw và trụ, chỉ rời ra để né. So với cách chơi thường ở lần thử đầu.'); w(''); w('| Hồ sơ | Oxy lúc vào phòng | Thắng lần 1, chơi thường | Thắng lần 1, sát trụ | Lần lộ lõi do đâm trụ, chơi thường | Sát trụ | Cú trúng mỗi trận P50, chơi thường | Sát trụ |'); w('|---|---|---|---|---|---|---|---|');
  for (const [ma, n] of Object.entries(NGUOI)) for (const vao of [THANG, VAO]) { const [a, c] = [false, true].map((omTru) => { const ks = Array.from({ length: N }, (_, i) => tran(rng(148 + i * 7919), n, { oxy: vao, omTru })), t = (k) => ks.reduce((q, x) => q + x.cuoi[k], 0); return { thang: ks.filter((x) => x.thang).length / N, tru: t('tru') / (t('tru') + t('vach')), trung: p5(ks.map((x) => x.trung)) }; }); w(`| ${n.ten} | ${vao} | ${pc(a.thang)} | ${pc(c.thang)} | ${pc(a.tru)} | ${pc(c.tru)} | ${a.trung} | ${c.trung} |`); dat(c.thang <= a.thang + 0.05, `đứng sát trụ dễ hơn hẳn chơi thường, ${n.ten} ${vao}`); } w('');
  w('## 3d. Thua thì lần sau báo đòn lâu hơn'); w(''); w(`Chỉ Tether, không Oxy Cell, đánh tới khi thắng, nhiều nhất 12 lần. Mỗi lần thua cộng ${f(buBao(1), 2)} giây vào thời gian báo, tối đa ${f(buBao(99), 2)} giây. Lần đầu không đổi.`); w(''); w('| Hồ sơ | Oxy lúc vào phòng | Cộng thời gian báo | Thắng ở lần thứ, P50 | P90 | Chưa thắng sau 12 lần |'); w('|---|---|---|---|---|---|');
  for (const [ma, n] of Object.entries(NGUOI)) if (ma !== 'gioi') for (const vao of [THANG, VAO]) for (const co of [false, true]) { const ls = Array.from({ length: N }, (_, i) => { for (let j = 1; j <= 12; j++) if (tran(rng(148 + i * 7919 + j * 104729), n, { lan: j, oxy: vao, ...(!co && { bu: 0 }) }).thang) return j; return 13; }), so = (x) => x > 12 ? 'hơn 12' : x; w(`| ${n.ten} | ${vao} | ${co ? 'Có' : 'Không'} | ${so(p5(ls))} | ${so(p5(ls, .9))} | ${f(100 * ls.filter((x) => x > 12).length / N)}% |`); if (co && ma === 'moi') dat(p5(ls) <= 4 && ls.filter((x) => x > 12).length < N / 100, `người mới vào ${vao} quá 4 lần hoặc kẹt`); } w('');
  w('## 4. Oxy của trận thua, hồ sơ trung bình'); w(''); { const t = the.tb.thua, tb = (g) => t.reduce((a, x) => a + g(x), 0) / t.length; w('| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |'); w('|---|---|---|---|'); w(`| ${Math.round(tb((x) => x.t))} | ${Math.round(tb((x) => x.matTrung))} | ${Math.round(tb((x) => x.dash) * DASH.DashOxyCost)} | ${Math.max(...t.map((x) => x.matLonNhat))} |`); w(''); w('Cú trúng theo đòn, mọi trận trung bình, mỗi trận: ' + Object.entries([...t, ...the.tb.th].reduce((o, x) => { for (const k in x.theo) o[k] = (o[k] ?? 0) + x.theo[k]; return o; }, {})).sort((a, b) => b[1] - a[1]).map(([k, v]) => `\`${k}\` ${f(v / (t.length + the.tb.th.length))}`).join(', ') + '.'); dat(tb((x) => x.trung) >= 5, 'trận thua có dưới 5 cú trúng'); } w('');
  { // Mốc game thật: script né hoàn hảo của Dev 3, xúc tu 21, vào phòng 292
    const k = Array.from({ length: N }, (_, i) => tran(rng(148 + i * 7919), NGUOI.gioi, { lan: 3, bu: 0, oxy: 292, doBen: 21 })).filter((x) => x.thang), q = (g) => [.1, .5, .9].map((x) => Math.round(p5(k.map(g), x))).join(' / ');
    w('## 4b. Mốc game thật'); w(''); w('Xúc tu 21, vào phòng 292 Oxy, chỉ Tether, cáp chập tắt.'); w(''); w('| Nguồn | Giây tới lúc thắng | Oxy còn |'); w('|---|---|---|'); w('| Script né không trễ của Dev 3, ba trận | 70, 71, 83 | 163, 146, 169 |'); w(`| Hồ sơ giỏi trong sim, P10 / P50 / P90 | ${q((x) => x.t)} | ${q((x) => x.oxy)} |`); w(''); }
  w('## 5. Đổi điều kiện'); w(''); w('| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |'); w('|---|---|---|---|---|');
  const cap1 = P('OxygenProfile', 'oxy_lv1', 'OxygenCapacity') - P('OxygenProfile', 'oxy_lv0', 'OxygenCapacity');
  for (const [ten, ma, o] of [['Mang 2 Oxy Cell', 'moi', { bottles: 2 }], ['Mang 2 Oxy Cell và bình Oxy cấp 1', 'moi', { bottles: 2, them: cap1 }], ['Bình Oxy cấp 1', 'moi', { them: cap1 }], ['Mang 2 Oxy Cell', 'tb', { bottles: 2 }], ['Dash bằng một nửa', 'tb', { dashNhan: 0.5 }], ['Hai cáp chập vẫn bật', 'tb', { cap: true }], ['Đứng ôm sát Scrapmaw cả trận', 'tb', { sat: true }], ['Đứng ôm sát Scrapmaw cả trận', 'gioi', { sat: true }], ['Phản ứng chậm thêm 0,1 giây', 'tb', { treThem: 0.1 }], ['Phản ứng nhanh hơn 0,1 giây', 'tb', { treThem: -0.1 }], ['Đọc hụt nhiều hơn 25%', 'tb', { hutNhan: 1.25 }], ['Đọc hụt ít hơn 25%', 'tb', { hutNhan: 0.75 }]]) {
    const ch = Array.from({ length: N / 2 }, (_, i) => chuoi(rng(148 + i * 7919), NGUOI[ma], o)), lan = ch.map((x) => x.at(-1).thang ? x.length : 9); the[ten + ma] = p5(lan); w(`| ${ten} | ${NGUOI[ma].ten} | ${pc(ch.filter((x) => x[0].thang).length / ch.length)} | ${p5(lan) > 8 ? 'hơn 8' : p5(lan)} | ${p5(lan, .9) > 8 ? 'hơn 8' : p5(lan, .9)} |`); } w('');
  { const c = the.tb, lan1 = c.lan1; dat(lan1 >= 0.6 && lan1 <= 0.8, `trung bình vào ${VAO} thắng lần đầu ${pc(lan1)}`); } // GD-179: đích xét ở mức có ghé nhặt đồ, trước là mức bay thẳng
  dat(the['Đứng ôm sát Scrapmaw cả trậntb'] >= the.tb.lan, 'ôm sát dễ hơn đứng xa');
  dat(the.tb.lan <= 2, `trung bình thắng lần thứ ${the.tb.lan}`); dat(the.tb.phut >= 1.5 && the.tb.phut <= 2, `trung bình ${f(the.tb.phut, 2)} phút`); dat(p5(the.tb.th.map((x) => x.oxy)) >= 25, 'trung bình thắng mà còn dưới 25 Oxy'); dat(the['Mang 2 Oxy Cellmoi'] <= 5, 'người mới mang hai bình cần quá 5 lần');
  w('## 6. Đích'); w(''); w(loi.length ? loi.map((x) => '- TRƯỢT ' + x).join('\n') : `Đạt cả, xét ở mức ${VAO} Oxy: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, ô nào cũng dụ được cú đâm vách, trung bình thắng lần đầu 60 tới 80%, trung bình chỉ Tether thắng ở lần 1 hoặc 2 trong 1,5 đến 2 phút và còn từ 25 Oxy, người mới không mang bình thắng ở lần 4 trở xuống và dưới 1% chưa thắng sau 12 lần, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa, đứng sát trụ không dễ hơn chơi thường quá 5 điểm phần trăm.`);
  const s = ra.join('\n') + '\n', tep = co('--ra'); if (tep) writeFileSync(tep, s); console.log(s); process.exitCode = loi.length ? 1 : 0;
}
