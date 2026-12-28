// Khung chính của từng động tác (GD-150 bước 3, ho-so-nhan-vat.md 7.1): đà, đỉnh, vượt, về theo giây.
// Mỗi động tác phủ lên dáng đi hay dáng bay đang có. Tay ghi bằng chỗ bàn tay với tới, không ghi góc khớp, nên bốn người dùng chung.
// P, T: bàn tay phải, trái so với vai cùng bên, tính theo chiều dài cánh tay: [ra ngoài, lên, tới trước].
// than, đơn vị độ: chui (cả người chúi tới), lung (cong lưng tới), van (ngực xoay sang trái), dau (cúi), nhin (đầu xoay sang trái), dui (đùi đưa tới trước), goi (gối gập).
//       đơn vị chiều cao người: hy (hông lên), hz (hông tới trước), day (đẩy món đang cầm tới trước). nam: 1 là nằm ngửa. siet: vai siết lại, 0 đến 1.
import { datTay } from './vu-khi.mjs';
import { lo, kep, DO } from './dong-tac.mjs';

const NGHI = [0.32, -0.86, 0.16]; // tay buông
const BUNG = [0.02, -0.5, 0.46]; // hai tay ôm thùng trước bụng

export const KHUNG = {
  // Trong trạm
  bamMay: { giay: 0.5, // S9
    P: [[0, NGHI], [0.08, [0.2, -0.5, 0.3]], [0.18, [-0.08, -0.16, 0.86]], [0.24, [-0.08, -0.18, 0.93]], [0.34, [-0.05, -0.2, 0.78]], [0.5, NGHI]],
    than: { van: [[0, 0], [0.08, -8], [0.18, 9], [0.24, 11], [0.5, 0]], chui: [[0, 0], [0.08, -2], [0.2, 5], [0.26, 6], [0.5, 0]], dau: [[0, 0], [0.16, 10], [0.3, 8], [0.5, 0]] } },
  lamMay: { giay: 1, lap: true, // giữ E ở máy, vá vỏ, làm nguội: hai tay thay nhau
    P: [[0, [0.02, -0.32, 0.6]], [0.16, [-0.1, -0.12, 0.93]], [0.36, [0.02, -0.36, 0.58]], [0.66, [0.06, -0.44, 0.48]], [1, [0.02, -0.32, 0.6]]],
    T: [[0, [0.05, -0.42, 0.5]], [0.16, [0.06, -0.44, 0.48]], [0.5, [0.02, -0.32, 0.6]], [0.66, [-0.1, -0.12, 0.93]], [0.86, [0.02, -0.36, 0.58]], [1, [0.05, -0.42, 0.5]]],
    than: { chui: [[0, 7], [0.5, 9], [1, 7]], lung: [[0, 8], [1, 8]], van: [[0, 0], [0.16, 6], [0.5, 0], [0.66, -6], [1, 0]], dau: [[0, 14], [0.5, 17], [1, 14]] } },
  nhat: { giay: 0.4, // S10
    P: [[0, NGHI], [0.05, [0.2, -0.75, 0.3]], [0.18, [0, -0.42, 0.84]], [0.26, [0, -0.36, 0.76]], [0.4, BUNG]],
    T: [[0, NGHI], [0.05, [0.2, -0.75, 0.3]], [0.18, [0, -0.42, 0.84]], [0.26, [0, -0.36, 0.76]], [0.4, BUNG]],
    than: { hy: [[0, 0], [0.18, -0.05], [0.26, -0.035], [0.4, 0]], chui: [[0, 0], [0.18, 13], [0.26, 7], [0.4, 0]], lung: [[0, 0], [0.18, 14], [0.4, 0]], dau: [[0, 0], [0.05, 14], [0.2, 10], [0.4, 0]] } },
  giao: { giay: 0.4, // S12
    P: [[0, BUNG], [0.08, [0.06, -0.52, 0.3]], [0.2, [0, -0.26, 0.92]], [0.28, [0, -0.24, 0.98]], [0.4, NGHI]],
    T: [[0, BUNG], [0.08, [0.06, -0.52, 0.3]], [0.2, [0, -0.26, 0.92]], [0.28, [0, -0.24, 0.98]], [0.4, NGHI]],
    than: { hz: [[0, 0], [0.08, -0.012], [0.2, 0.02], [0.4, 0]], chui: [[0, 0], [0.08, -5], [0.2, 8], [0.28, 9], [0.4, 0]], hy: [[0, 0], [0.08, -0.012], [0.4, 0]] } },
  keoCan: { giay: 0.9, lap: true, // S13, giữ E thì kéo lại
    P: [[0, [0, -0.1, 0.8]], [0.12, [-0.04, 0.04, 0.9]], [0.2, [-0.04, 0.02, 0.88]], [0.3, [0.06, -0.5, 0.5]], [0.38, [0.06, -0.44, 0.54]], [0.6, [0.02, -0.4, 0.6]], [0.9, [0, -0.1, 0.8]]],
    T: [[0, [0.3, -0.7, 0.35]], [0.12, [0.36, -0.6, 0.4]], [0.3, [0.42, -0.62, -0.1]], [0.6, [0.36, -0.7, 0.1]], [0.9, [0.3, -0.7, 0.35]]],
    than: { chui: [[0, 4], [0.12, 11], [0.3, -9], [0.38, -6], [0.6, -2], [0.9, 4]], hy: [[0, 0], [0.12, -0.008], [0.3, -0.036], [0.6, -0.012], [0.9, 0]], hz: [[0, 0], [0.12, 0.012], [0.3, -0.03], [0.9, 0]], van: [[0, 0], [0.12, 10], [0.3, -12], [0.6, -5], [0.9, 0]], dau: [[0, 0], [0.3, 6], [0.9, 0]] } },
  noi: { giay: 3, lap: true, // S14, hai câu một vòng: nghe, gật, đưa tay
    P: [[0, NGHI], [0.75, NGHI], [1.1, [0.24, -0.24, 0.72]], [1.3, [0.36, -0.28, 0.68]], [1.6, NGHI], [3, NGHI]],
    than: { dau: [[0, 0], [0.16, 8], [0.3, 1], [0.44, 7], [0.7, 0], [1.9, 0], [2.05, 8], [2.25, 0], [3, 0]], van: [[0, 0], [0.8, 4], [1.6, 4], [2.3, -3], [3, 0]], hx: [[0, 0], [0.8, 0.012], [1.7, 0.012], [2.4, -0.01], [3, 0]], nhin: [[0, 0], [0.8, -5], [1.6, 0], [2.4, 6], [3, 0]] } },
  nam: { giay: 3, lap: true, // S15
    P: [[0, [0.2, -0.95, 0.06]], [3, [0.2, -0.95, 0.06]]], T: [[0, [0.2, -0.95, 0.06]], [3, [0.2, -0.95, 0.06]]],
    than: { nam: [[0, 1], [3, 1]], lung: [[0, 0], [1.2, -7], [3, 0]], nhin: [[0, 10], [1.5, 14], [3, 10]], dau: [[0, 6], [1.2, 9], [3, 6]] } },
  tinhDay: { giay: 3, // S16
    P: [[0, [0.2, -0.95, 0.06]], [0.6, [0.24, -0.92, 0.14]], [1.1, [0.42, -0.66, -0.4]], [1.6, [0.4, -0.72, -0.3]], [1.95, [0.05, -0.6, 0.6]], [2.4, [0.1, -0.62, 0.62]], [3, NGHI]],
    T: [[0, [0.2, -0.95, 0.06]], [0.6, [0.2, -0.94, 0.1]], [1.15, [0.42, -0.66, -0.4]], [1.6, [0.4, -0.72, -0.3]], [1.95, [-0.1, 0.05, 0.42]], [2.3, [0, -0.2, 0.5]], [3, NGHI]],
    than: { nam: [[0, 1], [1.7, 1], [2.1, 0.62], [2.5, 0.06], [2.75, 0], [3, 0]], chui: [[0, 0], [0.7, 0], [1.6, 74], [1.9, 88], [2.15, 70], [2.5, 34], [2.8, 6], [3, 0]], lung: [[0, 0], [0.6, 6], [1.2, 34], [1.9, 30], [2.5, 20], [3, 0]], hy: [[0, 0], [1.7, 0], [2.1, -0.1], [2.45, -0.17], [3, 0]], dau: [[0, 8], [0.6, 2], [1.2, 24], [1.9, 32], [2.5, 10], [3, 0]], nhin: [[0, 14], [0.6, 4], [1.6, 0], [3, 0]] } },
  macDo: { giay: 1, // S17: sập mũ
    P: [[0, NGHI], [0.15, [0.22, -0.6, 0.4]], [0.38, [-0.02, 0.5, 0.42]], [0.5, [-0.12, 0.3, 0.42]], [0.65, [0, -0.1, 0.5]], [1, NGHI]],
    T: [[0, NGHI], [0.15, [0.22, -0.6, 0.4]], [0.38, [-0.02, 0.5, 0.42]], [0.5, [-0.12, 0.3, 0.42]], [0.65, [0, -0.1, 0.5]], [1, NGHI]],
    than: { dau: [[0, 0], [0.38, -9], [0.5, 12], [0.7, 0], [1, 0]], hy: [[0, 0], [0.4, 0], [0.52, -0.02], [0.7, 0.002], [1, 0]], siet: [[0, 0], [0.5, 0.2], [0.65, 1], [1, 0]], lung: [[0, 0], [0.38, -5], [0.52, 8], [1, 0]] } },
  // Ngoài không gian. Tay phải thường giữ súng nên chỉ ghi tay trái
  quaCua: { giay: 1, // K12: bám khung cửa kéo người qua
    T: [[0, [0.3, -0.4, 0.5]], [0.15, [0.4, 0.42, 0.7]], [0.45, [0.36, -0.42, 0.42]], [0.65, [0.44, -0.72, -0.02]], [1, [0.4, -0.5, 0.35]]],
    than: { chui: [[0, 0], [0.15, -8], [0.45, 26], [0.65, 14], [1, 0]], dui: [[0, 0], [0.2, 20], [0.5, -10], [0.68, -34], [1, 0]], goi: [[0, 0], [0.2, 40], [0.5, 10], [0.7, 26], [1, 0]], hz: [[0, 0], [0.15, -0.04], [0.45, 0.05], [1, 0]] } },
  va: { giay: 0.3, T: [[0, [0.3, -0.3, 0.6]], [0.06, [0, 0.05, 0.62]], [0.15, [0.1, 0, 0.8]], [0.3, [0.35, -0.4, 0.5]]], // K6
    than: { lung: [[0, 0], [0.06, 20], [0.3, 0]], dau: [[0, 0], [0.06, 16], [0.15, -12], [0.3, 0]], goi: [[0, 0], [0.08, 34], [0.3, 0]], dui: [[0, 0], [0.08, 26], [0.3, 0]] } },
  // Cử chỉ riêng khi đứng yên 5 giây (S2, 7.2)
  'cuChi-viet': { giay: 2.4, // đấm nhẹ nắm tay vào lòng bàn tay hai cái, vươn vai, ngẩng nhìn xa
    T: [[0, NGHI], [0.3, [-0.42, -0.42, 0.52]], [1.05, [-0.42, -0.42, 0.52]], [1.45, [0.62, -0.5, -0.3]], [1.8, [0.6, -0.54, -0.28]], [2.4, NGHI]],
    P: [[0, NGHI], [0.3, [-0.12, -0.42, 0.42]], [0.46, [-0.5, -0.4, 0.54]], [0.66, [-0.12, -0.42, 0.42]], [0.84, [-0.52, -0.4, 0.55]], [1.05, [-0.4, -0.42, 0.5]], [1.45, [0.62, -0.5, -0.3]], [1.8, [0.6, -0.54, -0.28]], [2.4, NGHI]],
    than: { lung: [[0, 0], [0.4, 5], [1.05, 4], [1.45, -13], [1.8, -11], [2.4, 0]], dau: [[0, 0], [0.4, 14], [1, 12], [1.45, -14], [1.9, -10], [2.4, 0]], van: [[0, 0], [0.46, 7], [0.66, -5], [0.84, 8], [1.1, 0], [2.4, 0]], hy: [[0, 0], [0.46, -0.006], [1.45, 0.002], [2.4, 0]], nhin: [[0, 0], [1.3, 0], [1.7, 16], [2.1, 12], [2.4, 0]] } },
  'cuChi-niamh': { giay: 2.6, // liếc đồng hồ Oxy ở cổ tay trái, gãi gáy, xoay vai
    T: [[0, NGHI], [0.3, [-0.3, -0.2, 0.56]], [0.95, [-0.28, -0.18, 0.56]], [1.35, NGHI], [2.6, NGHI]],
    P: [[0, NGHI], [0.95, NGHI], [1.3, [0.12, 0.36, -0.12]], [1.42, [0.08, 0.32, -0.16]], [1.54, [0.12, 0.38, -0.12]], [1.66, [0.08, 0.32, -0.16]], [2.1, [0.4, -0.7, 0.2]], [2.6, NGHI]],
    than: { dau: [[0, 0], [0.25, 20], [0.9, 18], [1.3, 12], [1.7, 9], [2.1, 0], [2.6, 0]], nhin: [[0, 0], [0.25, 16], [0.9, 14], [1.3, -14], [1.7, -10], [2.2, 0], [2.6, 0]], van: [[0, 0], [0.3, -9], [0.95, -7], [1.4, 8], [2.1, -5], [2.35, 3], [2.6, 0]], siet: [[0, 0], [1.9, 0], [2.15, 0.7], [2.6, 0]], hx: [[0, 0], [0.4, 0.012], [1.7, 0.012], [2.6, 0]] } },
  'cuChi-jonas': { giay: 4.4, // khoanh tay trên bụng, đứng lâu, rồi đẩy gọng kính
    P: [[0, NGHI], [0.5, [-0.34, -0.34, 0.6]], [2.7, [-0.34, -0.33, 0.6]], [3.1, [-0.34, 0.2, 0.44]], [3.3, [-0.35, 0.25, 0.42]], [3.55, [-0.3, 0.1, 0.5]], [4.4, NGHI]],
    T: [[0, NGHI], [0.5, [-0.3, -0.44, 0.58]], [2.8, [-0.3, -0.43, 0.58]], [3.4, [0.1, -0.7, 0.4]], [4.4, NGHI]],
    than: { chui: [[0, 0], [0.6, -4], [2.7, -4], [4.4, 0]], dau: [[0, 0], [0.7, 7], [2.7, 5], [3.1, 14], [3.35, 4], [4.4, 0]], hx: [[0, 0], [1.4, 0.012], [2.6, -0.01], [4.4, 0]] } },
  'cuChi-mei': { giay: 2.2, // vỗ hai bên hông (ngoài không gian là vỗ balo), nhún hai cái, ngó quanh
    P: [[0, NGHI], [0.18, [0.5, -0.72, 0.1]], [0.3, [0.12, -0.86, 0.04]], [0.46, [0.46, -0.74, 0.1]], [0.6, [0.12, -0.86, 0.04]], [0.9, [0.42, -0.72, 0.2]], [2.2, NGHI]],
    T: [[0, NGHI], [0.18, [0.5, -0.72, 0.1]], [0.3, [0.12, -0.86, 0.04]], [0.46, [0.46, -0.74, 0.1]], [0.6, [0.12, -0.86, 0.04]], [0.9, [0.42, -0.72, 0.2]], [2.2, NGHI]],
    than: { hy: [[0, 0], [0.8, 0], [0.95, -0.03], [1.12, 0.004], [1.28, -0.03], [1.45, 0.004], [1.6, 0], [2.2, 0]], van: [[0, 0], [0.95, 12], [1.28, -12], [1.6, 0], [2.2, 0]], nhin: [[0, 0], [0.9, 24], [1.28, -26], [1.8, -8], [2.2, 0]], dau: [[0, 0], [0.3, 8], [0.7, 0], [2.2, 0]] } },
  dau: { giay: 0.36, T: [[0, [0.3, -0.4, 0.5]], [0.06, [-0.05, -0.35, 0.6]], [0.15, [0.62, 0.05, 0.6]], [0.36, [0.4, -0.5, 0.4]]], // K7: gập bụng, đầu và tay văng
    than: { lung: [[0, 0], [0.07, 72], [0.16, 42], [0.36, 0]], dui: [[0, 0], [0.07, 66], [0.18, 38], [0.36, 0]], goi: [[0, 0], [0.09, 58], [0.2, 26], [0.36, 0]], dau: [[0, 0], [0.05, -12], [0.14, 26], [0.36, 0]] } },
  ngat: { giay: 1.5, lap: true, // K8
    P: [[0, [-0.32, 0.12, 0.36]], [0.75, [-0.3, 0.08, 0.4]], [1.5, [-0.32, 0.12, 0.36]]], T: [[0, [-0.3, 0.08, 0.4]], [0.75, [-0.32, 0.12, 0.36]], [1.5, [-0.3, 0.08, 0.4]]],
    than: { lung: [[0, 36], [0.75, 44], [1.5, 36]], dau: [[0, 18], [0.4, -4], [0.9, 22], [1.5, 18]], dui: [[0, 34], [0.35, 48], [0.75, 30], [1.1, 44], [1.5, 34]], goi: [[0, 46], [0.35, 60], [0.75, 40], [1.1, 58], [1.5, 46]] } },
  uong: { giay: 1, phan: true, // K9, dài bằng thời gian giữ phím
    T: [[0, NGHI], [0.13, [0.06, -0.92, 0.12]], [0.2, [0.06, -0.9, 0.16]], [0.36, [-0.3, 0.16, 0.44]], [0.9, [-0.3, 0.19, 0.42]], [1, [0, -0.4, 0.5]]],
    than: { dau: [[0, 0], [0.13, 14], [0.36, -8], [0.9, -12], [1, 0]], lung: [[0, 0], [0.36, 4], [0.7, -4], [0.95, -12], [1, -4]], van: [[0, 0], [0.13, 10], [0.36, 0], [1, 0]] } },
  recall: { giay: 1, lap: true, // K10, rung mạnh dần theo phan
    T: [[0, [0.1, 0.96, 0.1]], [0.5, [0.06, 0.98, 0.14]], [1, [0.1, 0.96, 0.1]]],
    than: { dau: [[0, -16], [0.5, -19], [1, -16]], lung: [[0, -8], [0.5, -11], [1, -8]], van: [[0, -6], [1, -6]] } },
  moTay: { giay: 0.8, lap: true, // mở hòm, lấy Oxy, móc buồng, mở cửa: với tới rồi làm bằng một tay
    T: [[0, [0, -0.14, 0.86]], [0.2, [-0.1, -0.04, 0.92]], [0.4, [0.04, -0.2, 0.84]], [0.6, [-0.04, -0.24, 0.92]], [0.8, [0, -0.14, 0.86]]],
    than: { chui: [[0, 12], [0.4, 15], [0.8, 12]], dau: [[0, 12], [0.8, 12]], van: [[0, -8], [0.4, -12], [0.8, -8]], lung: [[0, 6], [0.8, 6]] } },
  keo: { giay: 0.8, lap: true, // K11
    T: [[0, [0.24, -0.5, -0.72]], [0.4, [0.2, -0.54, -0.66]], [0.8, [0.24, -0.5, -0.72]]],
    than: { chui: [[0, -10], [0.18, 1], [0.5, -11], [0.8, -10]], dui: [[0, 30], [0.4, 22], [0.8, 30]], van: [[0, 12], [0.8, 12]], dau: [[0, -14], [0.8, -14]], lung: [[0, 8], [0.18, 14], [0.8, 8]] } },
  nhatBay: { giay: 0.35, // K13
    T: [[0, [0.2, -0.4, 0.5]], [0.08, [-0.06, -0.34, 0.92]], [0.16, [-0.04, -0.3, 0.8]], [0.35, [0.1, -0.6, 0.3]]],
    than: { chui: [[0, 0], [0.08, 12], [0.35, 0]], dau: [[0, 0], [0.06, 16], [0.35, 0]], van: [[0, 0], [0.08, -14], [0.35, 0]] } },
  hetDan: { giay: 0.3, than: { dau: [[0, 0], [0.06, 3], [0.15, 17], [0.22, 14], [0.3, 0]], day: [[0, 0], [0.06, -0.008], [0.12, 0], [0.3, 0]] } }, // V5
  // V8, V9: rướn tới trong 0,15 giây, vai gồng, rồi bị đẩy lùi rất chậm và rướn lại mỗi nhịp. Đầu mũi do vu-khi.mjs ghim đứng yên, thân chạy quanh nó.
  // rung: biên rung tay và vai (độ), dap: hai chân khua giữ thăng bằng (độ).
  khoan: { giay: 1, lap: true, than: { chui: [[0, 1], [0.15, 17], [0.3, 13], [0.6, 6], [1, 1]], hz: [[0, 0.03], [0.15, 0.09], [0.32, 0.078], [0.65, 0.05], [1, 0.03]], siet: [[0, 0.5], [0.15, 1], [0.4, 0.75], [1, 0.5]], dau: [[0, 4], [0.15, 9], [1, 4]], lung: [[0, 4], [0.15, 10], [0.6, 6], [1, 4]], rung: [[0, 2], [0.15, 2.6], [1, 2]], dap: [[0, 13], [1, 13]] } },
  cat: { giay: 2.4, lap: true, than: { van: [[0, -13], [1.2, 13], [2.4, -13]], chui: [[0, 4], [0.15, 10], [1.2, 6], [1.35, 11], [2.4, 4]], hz: [[0, 0.02], [0.15, 0.05], [1.2, 0.02], [1.35, 0.05], [2.4, 0.02]], siet: [[0, 0.35], [2.4, 0.35]], dau: [[0, 10], [2.4, 10]], rung: [[0, 0.15], [2.4, 0.15]], dap: [[0, 9], [2.4, 9]] } }, // dao nung: êm, kéo chậm theo đường cắt
  cua: { giay: 0.84, lap: true, than: { chui: [[0, 5], [0.15, 15], [0.24, 6], [0.34, 13], [0.6, 9], [0.84, 5]], hz: [[0, 0.03], [0.15, 0.115], [0.24, 0.05], [0.34, 0.1], [0.84, 0.03]], siet: [[0, 0.6], [0.24, 1], [0.84, 0.6]], dau: [[0, 9], [0.24, 3], [0.4, 10], [0.84, 9]], rung: [[0, 1.1], [0.24, 1.9], [0.45, 1.1], [0.84, 1.1]], dap: [[0, 11], [0.84, 11]] } }, // cưa đĩa: lưỡi ăn vào thì giật một cái
  thoiKhoan: { giay: 0.5, than: { chui: [[0, 5], [0.12, 17], [0.3, -4], [0.5, 0]], hz: [[0, 0], [0.12, 0.05], [0.32, -0.01], [0.5, 0]], day: [[0, 0], [0.12, 0.05], [0.5, 0]], dau: [[0, 4], [0.14, 10], [0.5, 0]], dui: [[0, 0], [0.16, -14], [0.34, 8], [0.5, 0]] } }, // hết lực cản: chúi tới rồi về
};

// Đường cong đi qua mọi khung, đứng lại ở hai đầu (hay khép kín nếu lặp).
export function docKhung(ds, t, lap) {
  const n = ds.length;
  if (t <= ds[0][0]) return ds[0][1];
  if (t >= ds[n - 1][0]) return ds[n - 1][1];
  let i = 0;
  while (ds[i + 1][0] < t) i++;
  const so = (v) => (Array.isArray(v) ? v : [v]);
  const [a, b] = [ds[i], ds[i + 1]];
  const h = b[0] - a[0];
  const u = (t - a[0]) / h;
  const doc = (j, q) => {
    if (j > 0 && j < n - 1) return (so(ds[j + 1][1])[q] - so(ds[j - 1][1])[q]) / (ds[j + 1][0] - ds[j - 1][0]);
    return lap && n > 2 ? (so(ds[1][1])[q] - so(ds[n - 2][1])[q]) / (ds[1][0] - ds[0][0] + ds[n - 1][0] - ds[n - 2][0]) : 0;
  };
  const ra = so(a[1]).map((v, q) => (2 * u ** 3 - 3 * u * u + 1) * v + (u ** 3 - 2 * u * u + u) * h * doc(i, q) + (3 * u * u - 2 * u ** 3) * so(b[1])[q] + (u ** 3 - u * u) * h * doc(i + 1, q));
  return Array.isArray(a[1]) ? ra : ra[0];
}

/** Động tác đang làm: [tên trong KHUNG, giây từ lúc bắt đầu] hay null. viec: từ viec.mjs, dung: đứng trên sàn trạm. id: ai, để chọn cử chỉ riêng, bỏ trống khi bật Giảm chuyển động. */
export function chonDien(viec, pl, dung, gio, id = null) {
  const cuChi = () => { const c = KHUNG[`cuChi-${id}`]; const u = ((viec.dung ?? 0) - 5) % 8; return c && u >= 0 && u < c.giay ? [`cuChi-${id}`, u] : null; };
  if (viec.dien) return viec.dien; // gọi thẳng, cho cảnh và công cụ quay
  if (dung) {
    if (viec.noi) return ['noi', gio];
    if (viec.giu) return [viec.giu === 'reset' ? 'keoCan' : 'lamMay', gio];
    if (viec.dua < 0.4) return ['giao', viec.dua];
    if (viec.lay < 0.4) return ['nhat', viec.lay];
    if (viec.mo < 0.5) return ['bamMay', viec.mo];
    return cuChi();
  }
  if (pl.mode === 'suffocating') return ['ngat', gio];
  if (viec.dau < 0.36) return ['dau', viec.dau];
  if (viec.giu === 'recall') return ['recall', gio];
  if (viec.giu === 'bottle') return ['uong', viec.phan ?? 0.5];
  if (viec.giu && viec.giu !== 'socket' && viec.giu !== 'node') return ['moTay', gio];
  if (viec.nhat > 0) return ['nhatBay', viec.lay ?? 0];
  if (viec.keo) return ['keo', gio];
  if (viec.khoan) { const t = viec.khoanTu ?? gio; return [viec.khoan === 'khoan' ? 'khoan' : viec.cua ? 'cua' : 'cat', t + 0.1 * Math.sin(t * 2.3)]; } // nhịp rướn dài ngắn khác nhau, 0,8 tới 1,2 giây
  if (viec.va < 0.3) return ['va', viec.va];
  if (viec.thoi < 0.5) return ['thoiKhoan', viec.thoi];
  if (viec.hetDan < 0.3) return ['hetDan', viec.hetDan];
  if (viec.qua < 1 && Math.hypot(pl.vx, pl.vz) < 2.5) return ['quaCua', viec.qua];
  return cuChi();
}
/** Biên của từng người ở vài động tác (7.2), nhân vào phần thân. */
const BIEN = { viet: { dau: 0.7 }, niamh: { noi: 0.8 }, jonas: { dau: 0.8 }, mei: { dau: 1.3, va: 1.3 } };
export const bienCua = (id, dien) => BIEN[id]?.[dien?.[0]] ?? 1;
/** Động tác này có cần tay trái rời súng không. */
export const canTrai = (dien) => !!(dien && KHUNG[dien[0]].T);

/** Đầu mũi lúc khoan hay cắt, cho createCam ở vu-khi.mjs: khoan rung mạnh nhất, cưa vừa, dao nung êm và đưa chậm theo đường cắt. */
export function muiKhoan(viec, yen = false) {
  const tu = viec.khoanTu ?? 1;
  const loai = viec.khoan === 'khoan' ? 'khoan' : viec.cua ? 'cua' : 'cat';
  return { tu, rung: yen ? 0 : { khoan: 1.7, cua: 1, cat: 0.12 }[loai], keo: loai === 'cat' ? -0.07 * Math.cos((tu * Math.PI) / 1.2) + 0.07 : 0 };
}

const KENH = ['chui', 'lung', 'van', 'dau', 'nhin', 'dui', 'goi', 'hx', 'hy', 'hz', 'day', 'nam', 'siet', 'rung', 'dap'];
/** Máy diễn: trộn sang động tác mới trong khoảng 0,1 giây từ đúng tư thế đang có. */
export function createDien(T) {
  const lx = {};
  const s = (ten) => (lx[ten] ??= { x: 0, v: 0 });
  let cu;
  const tay = { P: { muc: 0 }, T: { muc: 0 } };
  return {
    /** Gọi mỗi khung. Trả các kênh thân, góc đã đổi ra rad. */
    buoc(dien, dt, bien = 1) {
      const [ten, t] = dien ?? [];
      if (ten !== cu) { const n = KHUNG[ten]?.than?.nam; if (n && cu !== 'nam') Object.assign(s('nam'), { x: n[0][1], v: 0 }); cu = ten; } // cảnh nằm thì vào thẳng thế nằm
      const c = KHUNG[ten];
      const luc = c ? (c.lap ? ((t % c.giay) + c.giay) % c.giay : t) : 0;
      const ra = {};
      for (const k of KENH) {
        const ds = c?.than?.[k];
        ra[k] = lo(s(k), ds ? docKhung(ds, luc, c.lap) * (k === 'nam' ? 1 : bien) : 0, (k === 'nam' || k === 'dap' || s('nam').x > 0.05) ? 3.2 : 9, 0.85, dt) * (['hx', 'hy', 'hz', 'day', 'nam', 'siet', 'rung'].includes(k) ? 1 : DO);
      }
      for (const b of ['P', 'T']) {
        const h = tay[b];
        const dich = c?.[b] ? docKhung(c[b], luc, c.lap) : null;
        if (dich) { if (h.muc < 0.02 || !h.cho) h.cho = dich.map((x) => ({ x, v: 0 })); else dich.forEach((v, i) => lo(h.cho[i], v, 11, 0.85, dt)); }
        h.muc = kep(h.muc + (dich ? dt : -dt) / 0.12, 0, 1);
      }
      return ra;
    },
    /** Đặt tay lên dáng khớp vừa tính. trongSo: phần nhường lại cho dáng gốc của từng tay. */
    datTay(m, { P = 1, T: trai = 1 } = {}) {
      for (const [b, ben, phan] of [['P', -1, P], ['T', 1, trai]]) {
        const h = tay[b];
        const muc = h.muc * h.muc * (3 - 2 * h.muc) * phan;
        if (muc < 0.004) continue;
        const [vai, khuyu] = [m.khop[`vai${b}`], m.khop[`khuyu${b}`]];
        const L = khuyu.position.length() + m.long[b].length();
        // Cùi chỏ chĩa xuống khi với tới trước, chĩa ra sau khi tay buông: hướng này không bao giờ trùng hướng tay nên khuỷu không lật.
        const xuong = kep(-h.cho[1].x / Math.hypot(...h.cho.map((q) => q.x)), 0, 1);
        datTay(m, b, new T.Vector3(h.cho[0].x * ben * L, h.cho[1].x * L, h.cho[2].x * L).add(vai.position), new T.Vector3(ben * 0.55, -1 + xuong * 0.9, -0.35 - xuong), muc);
      }
    },
    muc: (b) => tay[b].muc,
  };
}
