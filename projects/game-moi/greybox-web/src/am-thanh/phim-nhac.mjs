// GD-207 bản E: đường chỉnh của nhạc phim theo giây phim. Bài giữ nguyên nhịp to nhỏ của nó, đường này chỉ đặt nó ở đâu:
// khi có giọng thì dưới trần (thấp hơn giọng ít nhất 14 dB), cảnh 1 tới 3 dâng tới vụ nổ, cảnh 5 tới 7 dâng tới trước "Dậy đi".
import { CAU, TRE, GIONG_DAI } from '../data/phim-mo-dau.mjs';
import { CANH } from '../render/phim-ve.mjs';

export const NO_LUC = 1.1; // giây từ đầu cảnh 4 tới tiếng nổ
export const NHO = 2.5; // dB nhạc nhô lên giữa hai câu kể
export const IM = -80;
export const DOC = 16; // dB mỗi giây nhiều nhất, tức 4,8 dB trong 0,3 giây
const LOC_MO = 18000, LOC_DUC = 500;

const s = (x) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); }; // chữ S, mềm hai đầu
/** Đi qua các mốc [giây, dB], đoạn nào cũng mềm hai đầu. */
const qua = (T, moc) => {
  let db = moc[0][1];
  for (let i = 1; i < moc.length; i++) db += (moc[i][1] - moc[i - 1][1]) * s((T - moc[i - 1][0]) / (moc[i][0] - moc[i - 1][0]));
  return db;
};

/** Giây bắt đầu từng cảnh khi để phim tự chạy (cảnh giữ tới hết câu), và giây bắt đầu, kết thúc từng câu kể. */
export function lichPhim() {
  const tu = {}, cau = {};
  let t = 0;
  for (const n of Object.keys(CANH).map(Number)) {
    tu[n] = t;
    const ma = CAU[n], dai = ma ? (TRE[n] ?? 0) + GIONG_DAI[ma] : 0;
    if (ma) cau[ma] = [t + (TRE[n] ?? 0), t + dai];
    t += Math.max(CANH[n].giay, dai);
  }
  return { tu, cau, het: t };
}

/** dB và tần số lọc của nhạc ở giây T. */
export function mucNhac(T, { tu, cau, het } = lichPhim()) {
  const k = (i) => cau[`intro.k${i}`];
  const no = tu[4] + NO_LUC, ve = tu[5];
  if (T >= no && T < ve) { // nổ: chìm và tối dần trong 1,2 giây, đuôi 3 giây rồi lặng
    const chim = s((T - no) / 1.2), duoi = s((T - no - 1.2) / 3);
    return { db: duoi >= 1 ? IM : -4 - 16 * chim - 25 * duoi, loc: LOC_MO * (LOC_DUC / LOC_MO) ** chim };
  }
  let db;
  if (T < no) {
    db = qua(T, [[0, -4.5], [k(2)[0], -11.1], [k(3)[1], -10.3], [no, -4]]);
    for (const [a, b] of [[k(1)[1], k(2)[0]], [k(2)[1], k(3)[0]]]) if (b - a > 0.8) db += NHO * s((T - a) / 0.5) * s((b - T) / 0.5);
    db -= 25 * (1 - s(T / 3)); // nổi lên từ im
  } else { // nhỏ nhất, dâng chậm, nhường hẳn cho Ember, rồi nốt cuối nổi lại
    const dayDi = k(6)[0];
    db = qua(T, [[ve, -9], [k(5)[0], -8], [k(5)[1], -6], [dayDi - 1.6, 2], [dayDi, -12], [het - 1.2, -12], [het, -3]]);
    db -= 25 * (1 - s((T - ve) / 4)); // trở lại sau nổ
  }
  return { db, loc: LOC_MO };
}
