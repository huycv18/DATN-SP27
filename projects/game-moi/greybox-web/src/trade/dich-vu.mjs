// Ba dịch vụ của tàu (tram-va-cang.md B9.5 đến B9.7). Ở đây chỉ có luật của từng việc, không tiền, không màn hình.
import { SO_TAM, BO_CUC, HUONG_DOCK } from './so-tam.mjs';
import { toWorld } from './menu.mjs';

const S = SO_TAM.dichVu;
export const LOAI = ['recharge', 'hull', 'diag']; // cũng là thứ tự giới thiệu (D-GDD-04)

const tamMoi = (rng) => rng.range(S.napTamTu, S.napTamDen);

export function taoViec(rng, kind) {
  if (kind === 'recharge') return { kind, muc: 0, tam: tamMoi(rng) };
  if (kind === 'diag') return { kind, loi: 1 + rng.int(S.soModule), sai: 0 };
  const cho = [...S.choDiem];
  const n = S.diemItNhat + rng.int(S.diemNhieuNhat - S.diemItNhat + 1);
  while (cho.length > n) cho.splice(rng.int(cho.length), 1);
  return { kind, diem: cho.map((lech) => ({ lech, xong: false })) };
}

/** Điểm hở nằm trên thân tàu, ngay ngoài mép sàn, cách tâm dock lech u dọc theo mép. ngoai lớn hơn thì ra xa về phía tàu. */
export function viTriDiem(i, lech, ngoai = S.diemNgoaiMep) {
  const [u, v] = BO_CUC.docks[i];
  return HUONG_DOCK[i][0] ? toWorld(BO_CUC.half.u + ngoai, v + lech) : toWorld(u + lech, HUONG_DOCK[i][1] * (BO_CUC.half.v + ngoai));
}

export const vungSang = (dv) => [dv.tam - S.napRong / 2, dv.tam + S.napRong / 2];

/** Thả tay khi đang nạp: true là trúng. Trượt thì về 0, vùng sáng đổi chỗ. */
export function thaNap(dv, rng) {
  const [a, b] = vungSang(dv);
  if (dv.muc >= a && dv.muc <= b) return true;
  Object.assign(dv, { muc: 0, tam: tamMoi(rng), wait: S.nghiKhiSai });
  return false;
}

/** true là đúng module. Đang nghỉ sau lần sai thì không nhận. */
export function chonModule(dv, n) {
  if (dv.wait > 0 || !(n >= 1 && n <= S.soModule)) return false;
  if (n === dv.loi) return true;
  Object.assign(dv, { sai: n, wait: S.nghiKhiSai });
  return false;
}
