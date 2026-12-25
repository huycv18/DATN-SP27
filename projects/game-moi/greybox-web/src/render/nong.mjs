// Hình cảnh giữ sẵn bản đã giải nén (GD-121). Hình webp to vẽ thẳng thì trình duyệt phải giải nén lại mỗi khi kho của nó tràn,
// phòng Cinder từng khựng 200 tới 800 ms một khung vì vậy. Ở đây chỉ giữ hình đang dùng, lâu không vẽ mà kho đầy thì thả.
const TRAN = 420e6; // byte, đủ hai phòng Cinder nặng nhất (C2 khoảng 250 MB)
const NGHI = 2000; // ms không vẽ tới mới được thả
const NHO = 64 * 64; // px, hình nhỏ hơn thì để trình duyệt lo

// createImageBitmap nhận thẳng thẻ img thì giải nén ngay trên luồng chính, đúng cú khựng đang tránh. Đưa file cho nó thì nó làm ở luồng nền.
async function tuFile(img) {
  const [, kieu, chu] = /^data:([^;,]+);base64,(.*)$/s.exec(img.src) ?? []; // bản Artifact giữ hình trong chữ
  const file = chu ? new Blob([Uint8Array.from(atob(chu), (c) => c.charCodeAt(0))], { type: kieu }) : await (await fetch(img.src, { cache: 'force-cache' })).blob();
  return createImageBitmap(file);
}

/** tao: hàm ra bản giải nén. Trình duyệt không có thì mọi hình vẽ như cũ. */
export function createNong({ tao = globalThis.createImageBitmap && tuFile, laHinh = (img) => typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement, tran = TRAN, gio = () => performance.now() } = {}) {
  const kho = new Map(); // img -> { ban, byte, luc }, dùng gần nhất nằm cuối
  let tong = 0;
  const don = (nay) => {
    for (const [img, o] of kho) {
      if (tong <= tran || nay - o.luc < NGHI) return;
      kho.delete(img);
      tong -= o.byte;
      o.ban?.close?.();
      o.bo = true;
    }
  };
  /** Hình để dán: bản giải nén khi đã có, chưa có thì hình gốc và xin làm ngay. */
  function nong(img) {
    if (!tao || !laHinh(img) || img.width * img.height < NHO) return img;
    const nay = gio();
    let o = kho.get(img);
    if (o) {
      o.luc = nay;
      kho.delete(img);
      kho.set(img, o);
      return o.ban ?? img;
    }
    kho.set(img, o = { ban: null, byte: img.width * img.height * 4, luc: nay, bo: false, hong: false });
    tong += o.byte;
    don(nay);
    tao(img).then((ban) => { if (o.bo) ban.close?.(); else o.ban = ban; }, () => { o.hong = true; }); // máy thiếu bộ nhớ thì vẽ hình gốc như cũ
    return img;
  }
  /** Đang giải nén dở. Việc làm trước được thì chờ, đừng vẽ hình gốc. */
  nong.cho = (img) => { nong(img); const o = kho.get(img); return !!o && !o.ban && !o.hong; };
  return nong;
}

/** Kho dùng chung của cả phần vẽ. */
export const nong = createNong();
