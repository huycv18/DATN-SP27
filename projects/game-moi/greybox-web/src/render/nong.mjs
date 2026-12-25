// Kho hình đã giải nén (GD-129). Thẻ img chỉ giữ file nén, vài chục KB. Bản giải nén nặng gấp trăm lần, nên chỉ giữ cho chỗ đang đứng,
// tính theo MB, đầy thì thả hình lâu không vẽ. Để trình duyệt tự lo thì nó giải nén lại ngay trong khung vẽ, phòng Cinder từng khựng tới 0,8 giây.
import { chatLuong } from '../data/cai-dat.mjs';
import { hang } from '../core/hang-cho.mjs';

const TRAN = { nhe: 150e6, vua: 330e6, dep: 330e6 }; // byte, theo Chất lượng hình
const NGHI = 1500; // ms không vẽ tới mới được thả
const NHO = 64 * 64; // px, hình nhỏ hơn thì để trình duyệt lo

// createImageBitmap nhận thẳng thẻ img thì giải nén ngay trên luồng chính, đúng cú khựng đang tránh. Đưa file cho nó thì nó làm ở luồng nền.
async function tuFile(img) {
  const src = img.tai ? await img.tai() : img.src;
  const [, kieu, chu] = /^data:([^;,]+);base64,(.*)$/s.exec(src) ?? []; // bản Artifact giữ hình trong chữ
  const file = chu ? new Blob([Uint8Array.from(atob(chu), (c) => c.charCodeAt(0))], { type: kieu }) : await (await fetch(src, { cache: 'force-cache' })).blob();
  // Nhẹ máy: hình cảnh còn nửa cỡ mỗi chiều, bộ nhớ còn một phần tư. Chỉ hình bối cảnh, vì khung của nó tính theo cỡ gốc trong bảng.
  const nho = img.tai && chatLuong() === 'nhe' && { resizeWidth: Math.ceil(img.width / 2), resizeHeight: Math.ceil(img.height / 2), resizeQuality: 'high' };
  return lenCard(await (nho ? createImageBitmap(file, nho) : createImageBitmap(file)));
}

// ImageBitmap vẽ thẳng thì Edge giữ ba bản: bộ nhớ trang, vùng chuyển sang card và card, 200 MB hình tốn hơn 600 MB.
// Chép điểm ảnh vào một canvas thì chỉ còn bản trên card. Làm từng dải qua hàng chờ chung, để không khựng khung vẽ.
const DAI = 128; // px cao mỗi dải
let nhap = null;
const lenCard = (ban) => new Promise((ok, hong) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: ban.width, height: ban.height });
  const g = canvas.getContext('2d');
  nhap ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  let y = 0;
  hang.xep(() => {
    try {
      const cao = Math.min(DAI, ban.height - y);
      nhap.canvas.width = ban.width; // đổi cỡ cũng là xóa sạch
      nhap.canvas.height = cao;
      nhap.drawImage(ban, 0, -y);
      g.putImageData(nhap.getImageData(0, 0, ban.width, cao), 0, y);
    } catch (e) { hong(e); return false; } // một hình hỏng không chặn các hình sau
    y += DAI;
    if (y < ban.height) return true;
    ban.close();
    canvas.close = () => { canvas.width = canvas.height = 0; };
    ok(canvas);
    return false;
  }, { gap: true });
});

/** tao: hàm ra bản giải nén. Trình duyệt không có thì mọi hình vẽ như cũ. trong: hình rỗng để dán thay hình chưa giải nén xong. */
export function createNong({ tao = globalThis.createImageBitmap && tuFile, laHinh = (img) => !!img?.tai || (typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement),
  tran = () => TRAN[chatLuong()] ?? TRAN.vua, gio = () => performance.now(), trong = () => Object.assign(document.createElement('canvas'), { width: 1, height: 1 }) } = {}) {
  const kho = new Map(); // img -> { ban, byte, luc, kem }, dùng gần nhất nằm cuối
  const cuaBan = new WeakMap(); // bản giải nén -> dòng của nó trong kho
  let rong = null;
  let tong = 0;
  const bo = (img, o) => {
    if (o.bo) return;
    o.bo = true;
    kho.delete(img);
    tong -= o.byte;
    o.ban?.close?.();
    for (const c of o.kem) c.width = c.height = 0; // canvas pha màu của hình này
  };
  const don = (nay) => {
    for (const [img, o] of kho) {
      if (tong <= tran() || nay - o.luc < NGHI) return;
      bo(img, o);
    }
  };
  /** Hình để dán: bản giải nén khi đã có, chưa có thì hình gốc và xin làm ngay. */
  function nong(img) {
    if (!tao || !laHinh(img) || (img.width * img.height < NHO && !img.tai)) return img;
    const nay = gio();
    let o = kho.get(img);
    if (o) {
      o.luc = nay;
      kho.delete(img);
      kho.set(img, o);
      return o.ban ?? img;
    }
    kho.set(img, o = { ban: null, byte: img.width * img.height * 4, luc: nay, bo: false, hong: false, kem: [] });
    tong += o.byte;
    don(nay);
    tao(img).then((ban) => { if (o.bo) ban.close?.(); else {
      const that = ban.width * ban.height * 4;
      if (that) { tong += that - o.byte; o.byte = that; } // bản Nhẹ máy nhỏ hơn cỡ gốc
      o.ban = ban;
      cuaBan.set(ban, o);
      ban.addEventListener?.('contextlost', () => bo(img, o)); // card khởi động lại thì canvas trắng, làm lại từ file
    } }, () => {
      o.hong = true; // thẻ img thì vẽ hình gốc, hình chưa tải thì để trống rồi 5 giây sau thử lại
      if (img.tai) setTimeout(() => bo(img, o), 5000);
    });
    return img;
  }
  /** Đang giải nén dở. Việc làm trước được thì chờ, đừng vẽ hình gốc. */
  nong.cho = (img) => { if (nong.laTrong(img)) return true; nong(img); const o = kho.get(img); return !!o && !o.ban && !o.hong; };
  /** Như nong() nhưng chưa xong thì trả hình rỗng, không bao giờ bắt trình duyệt giải nén trong khung vẽ. */
  nong.lay = (img) => {
    const r = nong(img);
    const o = r === img && kho.get(img);
    return o && (img.tai || !o.hong) ? (rong ??= trong()) : r;
  };
  nong.laTrong = (img) => !!img && img === rong;
  /** Canvas làm ra từ một bản giải nén: tính chung hạn mức, thả cùng lúc với hình. */
  nong.kem = (ban, canvas) => {
    const o = cuaBan.get(ban);
    if (!o || o.bo) return false;
    const b = canvas.width * canvas.height * 4;
    o.kem.push(canvas);
    o.byte += b;
    tong += b;
    return true;
  };
  /** Hình này do kho giữ. */
  nong.cua = (ban) => cuaBan.has(ban);
  /** Bao nhiêu hình đang giải nén dở. */
  nong.dangCho = () => { let n = 0; for (const o of kho.values()) if (!o.ban && !o.hong) n++; return n; };
  /** Số byte đang giữ. */
  nong.tong = () => tong;
  return nong;
}

/** Kho dùng chung của cả phần vẽ. */
export const nong = createNong();

/** Canvas phụ làm từ một hình (viền, bản pha màu đêm): giữ theo MB, lâu không vẽ thì thả. Để WeakMap tự lo thì không kịp, vì trình duyệt không tính phần nằm trên card. */
export function createPhu({ tran = 70e6, gio = () => performance.now() } = {}) {
  const theo = new WeakMap(); // hình -> Map khóa -> dòng
  const xepLuc = new Set(); // dùng gần nhất nằm cuối
  let tong = 0;
  return {
    /** lam trả undefined (khung này hết giờ) thì trả null, lần sau gọi lại. */
    lay(img, khoa, lam) {
      const cua = theo.get(img) ?? theo.set(img, new Map()).get(img);
      let o = cua.get(khoa);
      const nay = gio();
      if (o) xepLuc.delete(o);
      else {
        const canvas = lam();
        if (!canvas) return null;
        cua.set(khoa, o = { canvas, byte: canvas.width * canvas.height * 4 || 0, luc: nay, cua, khoa });
        tong += o.byte;
        for (const v of xepLuc) {
          if (tong <= tran || nay - v.luc < NGHI) break;
          xepLuc.delete(v);
          v.cua.delete(v.khoa);
          tong -= v.byte;
          v.canvas.width = v.canvas.height = 0;
        }
      }
      o.luc = nay;
      xepLuc.add(o);
      return o.canvas;
    },
    /** Các khóa đang có của một hình. */
    khoa: (img) => [...(theo.get(img)?.keys() ?? [])],
    tong: () => tong,
  };
}
