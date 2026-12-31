// Giọng đọc (GD-128, briefs/dot45-giong-vao-game.md): một câu một lúc, câu trong cảnh đi trước, câu ngắn theo tình huống.
// bo-giong.json chỉ tải khi gọi nap(), mỗi câu chỉ giải nén đúng lúc đọc nên không khung nào phải giải cả bộ.
export const NHOM = {
  oxyThap: ['VO_EMB_03', 'VO_EMB_04', 'VO_EMB_05'],
  oxyCan: ['VO_EMB_06', 'VO_EMB_07'],
  monXong: ['VO_ING_08', 'VO_ING_09'],
  quaNong: ['VO_ING_10', 'VO_ING_11'],
  tauToi: ['VO_LIN_10', 'VO_LIN_11', 'VO_LIN_12'],
  sapDi: ['VO_LIN_13', 'VO_LIN_14'],
  tikkoDung: ['VO_TIK_05', 'VO_TIK_06', 'VO_TIK_07'],
  tikkoCho: ['VO_TIK_08', 'VO_TIK_09', 'VO_TIK_10'],
};
export const CACH_NHOM = 20; // giây giữa hai câu cùng nhóm
export const MUC_GHE = .6;

/** may: () => bộ phát. giai: chuỗi base64 -> AudioBuffer. gio: () => giây. cam: () => thanh Giọng nói đang ở 0. */
export function createGiong({ may, giai, gio, layGoi, cam = () => false, ngau = Math.random }) {
  let dangTai = null;
  let kho = null; // mã -> base64
  let dang = null; // câu đang đọc: { canh, nhom, tat }, tat có sau khi giải nén xong
  let hang = []; // câu trong cảnh còn chờ đọc
  let khoaCanh = '';
  const lucNhom = new Map();
  const banCuoi = new Map();

  const ban = () => !!dang && (!dang.tat || may().dangKeu().includes('giong'));
  function thoi() {
    dang?.tat?.();
    dang = null;
  }
  function doc(ma, canh, nhom, cach) {
    thoi();
    const am = kho.get(ma);
    if (!am || cam()) return;
    const cau = dang = { canh, nhom };
    giai(am)
      .then((dem) => { if (dang === cau) cau.tat = may().noi(dem, cach); }) // bấm qua trong lúc giải nén thì bỏ
      .catch((err) => { console.warn(`Giọng ${ma} không mở được: ${err.message}`); if (dang === cau) dang = null; });
  }

  return {
    dangDoc: ban,
    nap() {
      dangTai ??= Promise.resolve().then(layGoi)
        .then((g) => { kho = new Map(g.am.map((a) => [a.ten, a.file[0].am])); })
        .catch((err) => console.warn(`Không có giọng đọc: ${err.message}`));
      return dangTai;
    },
    /** Gọi mỗi khung với mã các câu đang hiện trên màn, theo thứ tự đọc. Câu rời màn thì im. */
    canh(ds) {
      const khoa = ds.join(' ');
      if (khoa !== khoaCanh) {
        if (!kho && khoa) return; // chưa tải xong thì khung sau thử lại
        khoaCanh = khoa;
        if (dang?.canh) thoi();
        hang = [...ds];
      }
      if (hang.length && !(dang?.canh && ban())) doc(hang.shift(), true);
    },
    /** Câu khách ghé giữa giờ bán: nhỏ hơn, đang có giọng khác thì trả false để khung sau thử lại. */
    ghe(ma) {
      if (!kho || khoaCanh || ban()) return false;
      doc(ma, false, 'ghe', { muc: MUC_GHE, ha: false });
      return true;
    },
    /** Phát một câu trong nhóm. Trả false khi phải nhường: đang có câu trong cảnh, nhóm vừa nói, hoặc đang có giọng khác. */
    ngan(nhom) {
      if (!kho || khoaCanh) return false;
      const luc = gio();
      if (luc - (lucNhom.get(nhom) ?? -Infinity) < CACH_NHOM) return false;
      if (ban() && !(nhom === 'oxyCan' && dang.nhom !== 'oxyCan')) return false; // Oxy sắp cạn cắt được câu khác
      const chon = NHOM[nhom].filter((ma) => ma !== banCuoi.get(nhom));
      const ma = chon[Math.floor(ngau() * chon.length)];
      lucNhom.set(nhom, luc);
      banCuoi.set(nhom, ma);
      doc(ma, false, nhom);
      return true;
    },
  };
}
