// Tự hạ chất lượng khi máy vẽ không kịp (GD-129): giảm độ nét khung vẽ trước, rồi mới tắt đèn, bóng và tia. Máy khỏe lại thì nâng lên.
export const NAC = [{ net: 1, nhe: false }, { net: 0.75, nhe: false }, { net: 0.5, nhe: false }, { net: 0.5, nhe: true }];
// Trình duyệt vẽ bằng CPU: luôn tắt đèn và bóng, chỉ đổi độ nét.
export const NAC_CPU = [{ net: 1, nhe: true }, { net: 0.75, nhe: true }, { net: 0.5, nhe: true }];
const CUA_SO = 3000; // ms mỗi lần xét
const CHAM = 20; // ms, 95% khung phải nhanh hơn mức này
const NAP = 1500; // ms bỏ qua sau khi đổi nơi hay hình vừa nạp xong
const YEN = 10; // số lần xét êm liền nhau (30 giây) mới thử nâng

/** dat(nac): áp một nấc. cac: danh sách nấc, nét nhất trước. dau: nấc bắt đầu. san: nấc cao nhất được phép. Trả hàm nhận khoảng cách (ms) giữa hai khung,
 *  nap: đang nạp cảnh thì khung đó không tính. Phải chậm hai lần xét liền nhau mới hạ, nên một cú khựng không làm mờ hình. */
export function createTuHa(dat, { cac = NAC, dau = 0, san = 0 } = {}) {
  let nac = dau;
  let ds = [];
  let tong = 0;
  let em = 0;
  let vuaNang = false;
  let cham = false;
  let nghi = 0;
  dat(cac[nac]);
  return (ms, nap = false) => {
    nghi = nap ? NAP : nghi - ms;
    if (nap || nghi > 0) { ds = []; tong = 0; return; }
    if (ms > 250) return; // tab vừa ẩn hay máy vừa ngủ dậy
    ds.push(ms);
    tong += ms;
    if (tong < CUA_SO) return;
    const p95 = ds.sort((a, b) => a - b)[Math.floor(ds.length * 0.95)];
    ds = [];
    tong = 0;
    if (p95 > CHAM) {
      em = 0;
      if (!cham) { cham = true; return; }
      cham = false;
      if (nac === cac.length - 1) return;
      nac += 1;
      if (vuaNang) san = nac; // vừa nâng đã chậm: nấc trên quá sức máy này, thôi không thử lại
      vuaNang = false;
      dat(cac[nac]);
    } else {
      cham = false;
      if (++em < YEN) return;
      em = 0;
      vuaNang = nac > san;
      if (vuaNang) dat(cac[--nac]);
    }
  };
}
