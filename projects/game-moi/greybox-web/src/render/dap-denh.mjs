// Lớp môi trường (đợt 26): mọi vật trôi lơ lửng theo một làn sóng chung, mỗi loại một hồ sơ ở FloatProfile.csv, luật chung ở FloatRule.csv.
// Chỉ là hình: vị trí mô phỏng, va chạm, tầm nhặt và chỗ bóng rơi đứng nguyên, bóng chỉ co và nhạt theo độ cao (hinh.mjs lookDistance).
import { khuTai } from '../map/vien.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';

const VONG = Math.PI * 2;
const DO = Math.PI / 180;
/** Số cố định từ 0 đến 1 của một mã, để mỗi con lệch nhau mà lần nào cũng như nhau. Mã chỉ khác một chữ cuối vẫn ra số khác hẳn. */
export const lech = (id) => createRng(hashSeed(0, String(id)))();

export function createDapDenh(ctx, { calm }) {
  let nho = new Map(); // mã vật -> nhịp riêng đang chạy
  let map = null;
  let c1 = null;
  let hoSo = new Map();
  let luat = {};
  const napBang = () => {
    c1 = ctx.c1;
    hoSo = new Map((c1?.FloatProfile ?? []).map((r) => [r.FloatProfileID, r]));
    luat = Object.fromEntries((c1?.FloatRule ?? []).map((r) => [r.FloatRuleID, r.Value]));
  };
  return {
    hoSo: (ho) => hoSo.get(ho),
    luat: (ma) => luat[ma],
    /**
     * Độ dời của một vật lúc này: { dy (u), xoay (radian), t (giờ riêng của vật) }.
     * nhanh: nhân nhịp. te: đang Tê liệt. mat: hướng mặt (độ) để nghiêng theo cú rẽ.
     */
    cua(ho, id, x, z, time, { nhanh = 1, te = false, mat = null } = {}) {
      if (c1 !== ctx.c1 || !hoSo.size) napBang();
      if (map !== ctx.map) { map = ctx.map; nho = new Map(); }
      const h = hoSo.get(ho);
      if (!h) return { dy: 0, xoay: 0, t: time };
      let s = nho.get(id);
      if (!s) nho.set(id, s = { lech: lech(id), t: time, luc: time, khu: 1, xet: -1, bien: 1, quay: 0, re: 0, mat });
      const dt = Math.max(0, Math.min(0.1, time - s.luc));
      s.luc = time;
      s.t += (dt * nhanh) / (te ? luat.StasisPeriod : 1);
      if (time > s.xet || time < s.xet - 1) { s.khu = luat[`Area${khuTai(map, x, z)?.id}`] ?? 1; s.xet = time + 1; }
      s.bien += ((te ? luat.StasisBob : 1) - s.bien) * Math.min(1, dt * 6);
      const xoayDeu = te ? luat.StasisSpin : h.SpinDegPerSec;
      if (xoayDeu) s.quay = (s.quay + xoayDeu * DO * dt * (calm() ? luat.ReducedMotion : 1)) % VONG;
      else if (s.quay) s.quay = Math.abs(s.quay) < 0.01 ? 0 : (s.quay > Math.PI ? s.quay - VONG : s.quay) * (1 - Math.min(1, dt * 6));
      if (h.BankDeg && mat !== null && dt) {
        const re = (((mat - s.mat + 540) % 360) - 180) / dt; // độ mỗi giây, rẽ 120 trở lên là nghiêng hết cỡ
        s.re += (Math.max(-1, Math.min(1, re / 120)) - s.re) * Math.min(1, dt * 8);
        s.mat = mat;
      }
      const giam = calm() ? luat.ReducedMotion : 1;
      const pha = (x + z * 0.6) / luat.WaveLength + s.lech * h.PhaseJitter;
      const cao = Math.min(luat.MaxBob, h.BobHeight * s.khu * s.bien);
      return {
        dy: giam * cao * Math.sin(VONG * (s.t / h.Period + pha)),
        xoay: s.quay + giam * DO * (h.SwayDeg * s.khu * Math.sin(VONG * (s.t / (h.Period * 1.4) + pha)) + h.BankDeg * s.re),
        t: s.t,
      };
    },
  };
}
