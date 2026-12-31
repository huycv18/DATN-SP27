// Kho hình đã giải nén (GD-129). Thẻ img chỉ giữ file nén, vài chục KB. Bản giải nén nặng gấp trăm lần, nên chỉ giữ cho chỗ đang đứng,
// tính theo MB, đầy thì thả hình lâu không vẽ. Để trình duyệt tự lo thì nó giải nén lại ngay trong khung vẽ, phòng Cinder từng khựng tới 0,8 giây.
import { chatLuong, mayCham } from '../data/cai-dat.mjs';
import { hang } from '../core/hang-cho.mjs';
import { tungPhan } from '../core/tung-phan.mjs';
import { danhDau, goiHinh, lienLai, soCot, tachHinh } from './ghep-hinh.mjs';

const TRAN = { nhe: 150e6, vua: 180e6, dep: 180e6 }; // byte, theo Chất lượng hình. Hình đang vẽ vượt mức này thì vẫn giữ đủ, chỉ thả hình đã thôi vẽ
const NGHI = 1500; // ms không vẽ tới mới được thả
const NGHI_PHU = 200; // ms, canvas phụ dựng lại rẻ nên chỉ chừa cái còn trong màn
const LAU = 20000; // ms không vẽ tới thì thả dù kho chưa đầy: về trạm mà còn ôm hình của chuyến bay thì card giữ thừa vài trăm MB (GD-130)
const NHIP_DON = 500; // ms
const donPhu = new Set(); // kho canvas phụ dọn cùng nhịp với kho hình
const NHO = 64 * 64; // px, hình nhỏ hơn thì để trình duyệt lo

// Uint8Array.from kèm hàm đổi chậm hơn chục lần, mà việc này chạy trên luồng chính.
function giaiMa(chu) {
  const s = atob(chu);
  const ra = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) ra[i] = s.charCodeAt(i);
  return ra;
}
// Trả ngay vùng nhớ của một dải đã chép xong. Để trình duyệt tự dọn thì mỗi chuyến đọng lại 200 tới 300 MB (GD-130).
const tra = (diem) => { diem.data.buffer.transfer?.(0); };

// createImageBitmap nhận thẳng thẻ img thì giải nén ngay trên luồng chính, đúng cú khựng đang tránh. Đưa file cho nó thì nó làm ở luồng nền.
const CUNG_LUC = () => (mayCham() ? 2 : 12); // hình giải nén cùng lúc. Vẽ bằng CPU mà tới gần Cinder xin cả chục hình một lần thì các luồng nền giành hết CPU, khung vẽ khựng 0,2 giây (GD-130)
const THEM_SAN = 3; // chỗ dành riêng cho hình sàn, để nó không đợi hình phụ đang chiếm chỗ
const conCho = (img) => dangMo < CUNG_LUC() + (img.san ? THEM_SAN : 0);
let dangMo = 0;
const choLuot = [];
async function tuFile(img, thoi, luc) {
  if (!conCho(img)) await new Promise((r) => { choLuot.push({ r, img, uu: () => luc() + (img.san ? 1000 : 0) }); });
  else dangMo++;
  try {
    if (thoi()) throw new Error('đã thả');
    return await giaiNen(img, thoi);
  } finally {
    // Nhường lượt cho hình vừa được cần nhất, hình sàn trước: vào Cinder rồi lao thẳng sang C2 thì nền C2 không phải đợi sau chục hình phụ.
    dangMo--;
    const ke = choLuot.length ? choLuot.reduce((n, v, i) => (v.uu() > choLuot[n].uu() ? i : n), 0) : -1;
    if (ke >= 0 && conCho(choLuot[ke].img)) { dangMo++; choLuot.splice(ke, 1)[0].r(); }
  }
}
// Giải nén trong Worker: gọi thẳng ở trang thì lúc trả hình về, luồng chính còn mất 16 tới 19 ms một hình lớn, hai hình về cùng khung là khựng (GD-130).
// Trang cấm Worker (CSP) hay Worker hỏng thì làm thẳng như cũ. Worker khởi động mất hơn nửa giây, nên mở trễ và chỉ dùng khi nó đã báo sẵn sàng, để không giữ chân hình ở Home.
let tho = null; // { w, cho: Map số -> hàm trả, san }, false là chưa có hay không dùng được
function moTho() {
  const cho = new Map();
  try {
    const ma = 'onmessage = async ({ data: [so, file, nho] }) => { try { const b = await createImageBitmap(file, nho); postMessage([so, b], [b]); } catch { postMessage([so]); } }; postMessage([0]);';
    const w = new Worker(URL.createObjectURL(new Blob([ma], { type: 'text/javascript' })));
    const t = { w, cho, so: 0, san: false };
    w.onmessage = ({ data: [so, ban] }) => { if (!so) t.san = true; cho.get(so)?.(ban); cho.delete(so); };
    w.onerror = () => { tho = false; for (const f of cho.values()) f(); cho.clear(); };
    return t;
  } catch { return false; }
}
async function moHinh(file, nho) {
  if (tho === null) { tho = false; setTimeout(() => { tho = moTho(); }, 4000); }
  const ban = tho && tho.san && await new Promise((r) => { const so = ++tho.so; tho.cho.set(so, r); tho.w.postMessage([so, file, nho]); });
  return ban || createImageBitmap(file, nho);
}
async function giaiNen(img, thoi) {
  const src = img.tai ? await img.tai() : img.src;
  const [, kieu, chu] = /^data:([^;,]+);base64,(.*)$/s.exec(src) ?? []; // bản Artifact giữ hình trong chữ
  const file = chu ? new Blob([giaiMa(chu)], { type: kieu }) : await (await fetch(src, { cache: 'force-cache' })).blob();
  // Nhẹ máy: hình cảnh còn nửa cỡ mỗi chiều, bộ nhớ còn một phần tư. Chỉ hình bối cảnh, vì khung của nó tính theo cỡ gốc trong bảng.
  const nho = img.tai && chatLuong() === 'nhe' && { resizeWidth: Math.ceil(img.width / 2), resizeHeight: Math.ceil(img.height / 2), resizeQuality: 'high' };
  return lenCard(await moHinh(file, nho || undefined), img, thoi);
}

// ImageBitmap vẽ thẳng thì Edge giữ ba bản: bộ nhớ trang, vùng chuyển sang card và card, 200 MB hình tốn hơn 600 MB.
// Chép điểm ảnh vào một canvas thì chỉ còn bản trên card. Làm từng dải qua hàng chờ chung, để không khựng khung vẽ.
const DAI = 128; // px cao mỗi dải
let nhap = null;
const lenCard = (ban, { tach, goi, san }, thoi) => new Promise((ok, hong) => {
  const viec = tungPhan(chep(ban, tach, goi));
  hang.xep(() => {
    if (thoi()) { ban.close(); hong(new Error('đã thả')); return false; } // kho không cần hình này nữa
    try { if (viec.tiep()) return true; ok(viec.het()); } catch (e) { hong(e); } // một hình hỏng không chặn các hình sau
    return false;
  }, { gap: true, san });
});
// tach: hình có thể trống nhiều thì đọc hết các dải trước, bỏ phần trống rồi mới chép.
function* chep(ban, tach, goi) {
  const { width, height } = ban;
  const canvas = document.createElement('canvas');
  const close = () => { canvas.width = canvas.height = 0; };
  const mo = (rong, cao) => { canvas.width = rong; canvas.height = cao; return canvas.getContext('2d'); };
  let g = tach ? null : mo(width, height);
  const cot = soCot(width);
  const co = tach && new Uint8Array(cot * soCot(height));
  const dai = [];
  nhap ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  for (let y = 0; y < height; y += DAI) {
    const cao = Math.min(DAI, height - y);
    nhap.canvas.width = width; // đổi cỡ cũng là xóa sạch
    nhap.canvas.height = cao;
    nhap.drawImage(ban, 0, -y);
    const diem = nhap.getImageData(0, 0, width, cao);
    if (tach) { danhDau(co, cot, new Uint32Array(diem.data.buffer), width, y); dai.push([y, cao, diem]); } else { g.putImageData(diem, 0, y); tra(diem); }
    yield;
  }
  ban.close();
  if (!tach) return goi ? goiHinh(canvas, close) : Object.assign(canvas, { close });
  const to = tachHinh(co, width, height) ?? { rong: width, cao: height, manh: [[0, 0, width, height, 0, 0]] };
  g = mo(to.rong, to.cao);
  for (const [sx, sy, w, h, x, y] of to.chep ?? to.manh) {
    for (const [y0, cao, diem] of dai) {
      const [tren, duoi] = [Math.max(y, y0), Math.min(y + h, y0 + cao)];
      if (tren < duoi) { g.putImageData(diem, sx - x, sy - y + y0, x, tren - y0, w, duoi - tren); yield; }
    }
  }
  for (const [, , diem] of dai) tra(diem);
  return { width, height, canvas, manh: to.manh, close };
}

/** tao: hàm ra bản giải nén. Trình duyệt không có thì mọi hình vẽ như cũ. trong: hình rỗng để dán thay hình chưa giải nén xong. */
export function createNong({ tao = globalThis.createImageBitmap && tuFile, laHinh = (img) => !!img?.tai || (typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement),
  tran = () => TRAN[chatLuong()] ?? TRAN.vua, gio = () => performance.now(), trong = () => Object.assign(document.createElement('canvas'), { width: 1, height: 1 }) } = {}) {
  const kho = new Map(); // img -> { ban, byte, luc, kem }, dùng gần nhất nằm cuối
  const cuaBan = new WeakMap(); // bản giải nén -> dòng của nó trong kho
  const tungHong = new WeakSet(); // hình đã hỏng một lần, đang thử lại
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
      if (img.san && nay - o.luc < LAU) continue; // sàn thả sau cùng: thiếu nó thì cả phòng trống
      bo(img, o);
    }
  };
  const nghe = (img, o) => (o.ban.canvas ?? o.ban).addEventListener?.('contextlost', () => bo(img, o)); // card khởi động lại thì canvas trắng, làm lại từ file
  let lucDon = 0;
  const donLau = (nay) => {
    lucDon = nay;
    don(nay); // vừa ra bến thì hình trạm hết việc mà không có hình mới nào vào để đẩy nó ra
    nong.thaCu(nay - LAU);
  };
  let ca = null; // tờ dùng chung để ghép lại một hình đã bỏ chỗ trống, chỉ giữ tới lần gọi sau
  /** Hình để dán: bản giải nén khi đã có, chưa có thì hình gốc và xin làm ngay. */
  function nong(img) {
    if (img?.manh) return lienLai(img, ca ??= document.createElement('canvas'));
    if (!tao || !laHinh(img) || (img.width * img.height < NHO && !img.tai)) return img;
    const nay = gio();
    if (nay - lucDon > NHIP_DON) donLau(nay);
    let o = kho.get(img);
    if (o) {
      o.luc = nay;
      kho.delete(img);
      kho.set(img, o);
      return o.ban ?? img;
    }
    kho.set(img, o = { img, ban: null, byte: img.width * img.height * 4, luc: nay, bo: false, hong: false, kem: [] });
    tong += o.byte;
    don(nay);
    tao(img, () => o.bo, () => o.luc).then((ban) => { if (o.bo) ban.close?.(); else {
      const { width, height } = ban.canvas ?? ban;
      const that = width * height * 4;
      if (that) { tong += that - o.byte; o.byte = that; } // bản Nhẹ máy và bản bỏ chỗ trống nhỏ hơn cỡ gốc
      o.ban = ban;
      tungHong.delete(img);
      cuaBan.set(ban, o);
      nghe(img, o);
    } }, () => {
      tungHong.add(img);
      o.hong = true; // thẻ img thì vẽ hình gốc, hình chưa tải thì để trống rồi 5 giây sau thử lại
      if (img.tai) setTimeout(() => bo(img, o), 5000);
    });
    return img;
  }
  /** Đang giải nén dở. Việc làm trước được thì chờ, đừng vẽ hình gốc. */
  nong.cho = (img) => { if (nong.laTrong(img)) return true; if (img?.manh) return false; nong(img); const o = kho.get(img); return !!o && !o.ban && !o.hong; };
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
  /** Thả điểm ảnh gốc của một hình đã có bản pha màu. Hình vẫn còn trong kho, ban.mat báo là chưa vẽ thẳng được. */
  nong.thaGoc = (ban) => {
    const o = cuaBan.get(ban);
    if (!o || o.bo || !ban.manh || ban.mat) return;
    const b = ban.canvas.width * ban.canvas.height * 4;
    o.byte -= b;
    tong -= b;
    ban.mat = true;
    ban.close();
  };
  /** Xin lại điểm ảnh gốc đã thả, làm qua hàng chờ như lúc nạp lần đầu. */
  nong.layGoc = (ban) => {
    const o = cuaBan.get(ban);
    if (!o || o.bo || !ban.mat || o.dangLai) return;
    o.dangLai = true;
    tao(o.img, () => o.bo, () => o.luc).then((moi) => {
      o.dangLai = false;
      if (o.bo) { moi.close?.(); return; }
      Object.assign(ban, { canvas: moi.canvas, close: moi.close, mat: false });
      const b = moi.canvas.width * moi.canvas.height * 4;
      o.byte += b;
      tong += b;
      nghe(o.img, o);
    }, () => { setTimeout(() => { o.dangLai = false; }, 5000); });
  };
  /** Bản giải nén của hình cảnh (có tai), không phải của vật rời. */
  nong.canh = (ban) => !!cuaBan.get(ban)?.img.tai;
  /** Hình này do kho giữ. */
  nong.cua = (ban) => cuaBan.has(ban);
  /** Thả ngay mọi hình và canvas phụ có lần dùng cuối trước mốc luc, cả hình đang giải nén dở. Đổi nơi thì gọi, để hàng chờ dồn cho nơi mới. */
  nong.thaCu = (luc) => {
    for (const [img, o] of kho) { if (o.luc >= luc) break; bo(img, o); } // dùng gần nhất nằm cuối
    for (const f of donPhu) f(luc);
  };
  /** Thả đúng các hình này nếu lần dùng cuối trước mốc luc. Cho hình xin trước mà nơi cần nó đã đi xa, khỏi chờ hết LAU. */
  nong.tha = (imgs, luc) => { for (const img of imgs) { const o = kho.get(img); if (o && o.luc < luc) bo(img, o); } };
  /** Bao nhiêu hình đang giải nén dở, chỉ tính hình còn được xin từ lúc tu (nơi vừa rời đi không tính). Hình đang thử lại sau khi hỏng không tính, kẻo màn chờ đợi nó mãi (GD-216). */
  nong.dangCho = (tu = -Infinity) => { let n = 0; for (const [img, o] of kho) if (o.luc >= tu && !o.ban && !o.hong && !tungHong.has(img)) n++; return n; };
  /** Các hình vừa vẽ trong nửa giây qua. */
  nong.vua = () => { const nay = gio(); return [...kho].filter(([, o]) => nay - o.luc < 500).map(([img]) => img); };
  /** Số byte đang giữ. */
  nong.tong = () => tong;
  return nong;
}

/** Hình vật rời lớn: để trình duyệt tự giải nén lúc vẽ thì mất 20 tới 60 ms một hình, nên phải xin trước và chưa xong thì chưa vẽ. */
export const laLon = (img) => !!img && img.width * img.height > 250e3;

/** Kho dùng chung của cả phần vẽ. */
export const nong = createNong();

/** Canvas phụ làm từ một hình (viền, bản pha màu đêm): giữ theo MB, lâu không vẽ thì thả. Để WeakMap tự lo thì không kịp, vì trình duyệt không tính phần nằm trên card. */
export function createPhu({ tran = 45e6, gio = () => performance.now() } = {}) {
  const theo = new WeakMap(); // hình -> Map khóa -> dòng
  const xepLuc = new Set(); // dùng gần nhất nằm cuối
  let tong = 0;
  const bo = (v) => {
    xepLuc.delete(v);
    v.cua.delete(v.khoa);
    tong -= v.byte;
    v.canvas.width = v.canvas.height = 0;
  };
  donPhu.add((luc) => { for (const v of xepLuc) { if (v.luc >= luc) break; bo(v); } });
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
          if (tong <= tran || nay - v.luc < NGHI_PHU) break;
          bo(v);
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
