// Hàng chờ chung cho việc nặng lúc đổi nơi (GD-130): mỗi khung chỉ làm chừng HAN ms rồi nhường, để không khung nào khựng.
export const HAN = 4; // ms mỗi khung
const LAT_SAN = 4; // lát của hình sàn làm mỗi khung dù đã quá giờ: máy quá tải mà mỗi khung một lát thì nền phòng hiện trễ hơn một giây

/** khung: hàm hẹn khung kế. Không có (chạy trong Node) thì lam() làm ngay, xep() không chạy nền, nơi cần sẽ tự làm nốt. */
export function createHang({ han = HAN, gio = () => performance.now(), khung = () => globalThis.requestAnimationFrame } = {}) {
  const cho = [[], [], []]; // hình sàn, việc gấp (hình khác của chỗ đang tới), rồi việc chuẩn bị trước
  let daLam = 0; // ms phần vẽ đã dùng qua lam() ở khung này
  let hen = false;
  const chay = () => {
    hen = false;
    const dau = gio();
    const con = han - daLam;
    daLam = 0;
    try {
      for (let lat = 0; gio() - dau < con || (lat < LAT_SAN && cho[0].length); lat++) {
        const h = cho.find((v) => v.length);
        if (!h) return;
        const viec = h.shift(); // lấy ra trước, việc hỏng thì không chặn việc sau
        if (viec()) h.unshift(viec);
      }
    } finally {
      if (cho.some((v) => v.length)) henKhung();
    }
  };
  function henKhung() { if (!hen) { hen = true; khung()(chay); } }
  return {
    /** Làm ngay nếu khung này còn giờ, hết giờ thì trả undefined, khung sau gọi lại. Để dành cho việc phần vẽ đang cần. */
    lam(fn) {
      if (!khung()) return fn();
      henKhung(); // khung sau tính giờ lại từ đầu
      if (daLam >= han) return undefined;
      const dau = gio();
      const kq = fn();
      daLam += gio() - dau;
      return kq;
    },
    /** tiep: làm một lát vài ms, trả true khi còn. */
    xep(tiep, { gap = false, san = false } = {}) {
      if (!khung()) return;
      cho[san ? 0 : gap ? 1 : 2].push(tiep);
      henKhung();
    },
  };
}

export const hang = createHang();
