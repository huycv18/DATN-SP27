// Màn splash lúc mở trang (GD-134). Tranh, logo và thanh nằm sẵn trong index.html (#tai) để hiện trước khi có file mã nào.
// File này đếm phần đã tải, đổi mẹo, rồi mờ sang Home khi đủ hình.
export const MEO = { // chữ theo strings/strings.tsv
  UI_TIP_01: 'Shift để lướt nhanh, Space để phanh',
  UI_TIP_02: 'Oxy sắp cạn thì giữ G để dùng bình',
  UI_TIP_03: 'Giữ F ở Recall Beacon để về trạm',
  UI_TIP_04: 'Bấm Tab xem túi đồ, M xem bản đồ',
};
export const MEO_CHAM = { // màn chạm (GD-151), cùng thứ tự với MEO
  UI_TIP_01: 'Dash để lướt nhanh né đòn, giữ Phanh để dừng',
  UI_TIP_02: 'Oxy sắp cạn thì giữ nút Bình để dùng',
  UI_TIP_03: 'Giữ nút Về trạm ở Recall Beacon để về',
  UI_TIP_04: 'Chạm ô kg để xem Cargo, chạm bản đồ nhỏ để xem bản đồ lớn',
};
/** Mỗi phần chiếm bao nhiêu trên thanh, gần đúng theo số KB phải tải. */
export const PHAN = { ma: 48, bang: 17, nguoi: 8, home: 7, phong: 1, tram: 19 };
export const TONG = Object.values(PHAN).reduce((a, b) => a + b, 0);
const IT_NHAT = 1500; // ms, mở nhanh quá thì tranh chớp một cái rồi mất
const DOI_MEO = 4000;
const MO = 400; // ms, khớp transition trong index.html

/** Cộng các phần thành một số 0 tới 1, chỉ tăng. */
export function createTienDo(bao = () => {}, phan = PHAN) {
  const tong = Object.values(phan).reduce((a, b) => a + b, 0);
  const da = {};
  let cao = 0;
  return {
    dat(ten, t) {
      da[ten] = Math.max(da[ten] ?? 0, Math.min(1, t));
      const nay = Object.entries(da).reduce((s, [k, v]) => s + (phan[k] ?? 0) * v, 0) / tong;
      if (nay > cao) { cao = nay; bao(cao); }
    },
    nay: () => cao,
  };
}

const ngu = (ms) => new Promise((xong) => { setTimeout(xong, ms); });

/** goc: phần tử #tai. ve(0..1): vẽ thanh, hàm có sẵn trong index.html. */
export function createSplash({ goc, ve = () => {}, cua = globalThis.window, gio = () => performance.now(), itNhat = IT_NHAT } = {}) {
  const phan = [];
  let boQua;
  const vaoLuon = new Promise((xong) => { boQua = xong; });
  const tien = createTienDo(ve);
  const tim = (lop) => goc?.querySelector(lop);
  const giuPhim = (e) => { // Home đã dựng xong ở dưới, chưa thấy thì đừng bấm trúng
    if (goc?.contains(e.target) || e.ctrlKey || e.altKey || e.metaKey || /^F\d/.test(e.code)) return;
    e.stopImmediatePropagation();
    e.preventDefault();
  };
  cua?.addEventListener('keydown', giuPhim, true);
  const nut = tim('button'); // trước khi có mã thì nút này là Tải lại
  if (nut) Object.assign(nut, { textContent: 'Vào luôn', onclick: () => boQua() });
  const dau = gio();
  const nhip = setInterval(() => {
    const meo = tim('.meo');
    const ds = Object.values(goc?.ownerDocument?.documentElement?.classList.contains('cham') ? MEO_CHAM : MEO); // main gắn lớp sau khi dựng splash
    if (meo) meo.textContent = ds[Math.floor((gio() - dau) / DOI_MEO) % ds.length];
  }, 250);
  let het = false;
  const dong = () => {
    het = true;
    clearInterval(nhip);
    cua?.removeEventListener('keydown', giuPhim, true);
    boQua();
    goc?.remove();
  };
  return {
    /** Đủ các phần đã khai, hoặc người chơi bấm Vào luôn. */
    du: () => Promise.race([Promise.all(phan), vaoLuon]),
    /** Một phần xong khi mọi lời hứa trong hua xong. Hỏng cũng tính là xong, chỗ đó đã có hình dự phòng. */
    theo(ten, ...hua) {
      let n = 0;
      const p = Promise.all(hua.map((h) => Promise.resolve(h).catch(() => {}).then(() => tien.dat(ten, ++n / hua.length))));
      phan.push(p);
      return p;
    },
    /** Một phần phải hỏi lại mới biết: tinh() trả 0 tới 1. */
    hoi(ten, tinh) {
      const p = (async () => { for (let t = 0; t < 1 && !het;) { t = tinh(); tien.dat(ten, t); if (t < 1) await ngu(50); } })();
      phan.push(p);
      return p;
    },
    /** Chờ đủ các phần (hay người chơi bấm Vào luôn), chờ hình trên màn ở dưới sẵn sàng, rồi mờ đi. */
    async xong(hinhDuoi = () => []) {
      await this.du();
      await ngu(Math.max(0, itNhat - (gio() - (cua?.performance?.getEntriesByType?.('paint')[0]?.startTime ?? 0))));
      await Promise.race([Promise.all([...hinhDuoi()].map((i) => i.decode().catch(() => {}))), vaoLuon, ngu(3000)]);
      ve(1);
      await ngu(150); // cho thấy thanh đầy
      goc?.classList.add('mo');
      await ngu(MO);
      dong();
    },
    /** Bỏ ngay, không chờ gì: trình chiếu và đo tốc độ có cách chờ riêng. */
    bo: dong,
  };
}
