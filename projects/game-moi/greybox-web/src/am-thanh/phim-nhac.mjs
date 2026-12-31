// GD-207: mức nhạc phim theo giây phim. Câu kể biết trước dài bao nhiêu nên nhạc hạ sớm và trở lại chậm, không đợi giọng kêu.
import { CAU, TRE, GIONG_DAI } from '../data/phim-mo-dau.mjs';
import { CANH } from '../render/phim-ve.mjs';

export const NHUONG = { truoc: 0.6, sau: 1.5, gop: 2, muc: -5 }; // giây, giây, giây, dB
export const NO_LUC = 1.1; // giây từ đầu cảnh 4 tới tiếng nổ
export const IM = -80;
export const DOC = 16; // dB mỗi giây nhiều nhất, tức 4,8 dB trong 0,3 giây
const LOC_MO = 18000, LOC_DUC = 500;

const s = (x) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); }; // chữ S, mềm hai đầu

/** Giây bắt đầu từng cảnh khi để phim tự chạy (cảnh giữ tới hết câu), và các đoạn có giọng đã gộp. */
export function lichPhim() {
  const tu = {}, doan = [];
  let t = 0;
  for (const n of Object.keys(CANH).map(Number)) {
    tu[n] = t;
    const ma = CAU[n], dai = ma ? (TRE[n] ?? 0) + GIONG_DAI[ma] : 0;
    if (ma) {
      const a = t + (TRE[n] ?? 0), cuoi = doan.at(-1);
      if (cuoi && a - cuoi[1] < NHUONG.gop) cuoi[1] = t + dai; else doan.push([a, t + dai]);
    }
    t += Math.max(CANH[n].giay, dai);
  }
  return { tu, doan, het: t };
}

/** dB và tần số lọc của nhạc ở giây T. */
export function mucNhac(T, { tu, doan } = lichPhim()) {
  const no = tu[4] + NO_LUC, ve = tu[5];
  if (T >= no && T < ve) { // nổ: chìm và tối dần trong 1,2 giây, đuôi 3 giây rồi lặng
    const chim = s((T - no) / 1.2), duoi = s((T - no - 1.2) / 3);
    return { db: duoi >= 1 ? IM : 3 - 17 * chim - 31 * duoi, loc: LOC_MO * (LOC_DUC / LOC_MO) ** chim };
  }
  let db = -25 * (1 - s(T / 3)); // nổi lên từ im (-25 dB dưới mức mở là không còn nghe)
  if (T >= ve) db = -34 * (1 - s((T - ve) / 4)); // trở lại sau nổ
  else db += 3 * s((T - tu[4] + 2) / 3); // dâng tới lúc nổ
  for (const [a, b] of doan) db += NHUONG.muc * (T < a ? s((T - a + NHUONG.truoc) / NHUONG.truoc) : 1 - s((T - b) / NHUONG.sau));
  return { db, loc: LOC_MO };
}
