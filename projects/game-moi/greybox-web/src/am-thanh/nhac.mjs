// Nhạc nền theo chỗ đứng (GD-140, gdd/he-thong/am-nhac.md): chọn bài, mở đóng lớp, khoảng lặng, câu nhấn. Phát tiếng ở nhac-may.mjs.
// Mọi số ở đây là PROPOSED. Giờ tính theo đồng hồ âm thanh, nên ẩn tab thì đồng hồ đứng theo.
export const SO = Object.freeze({
  MUC: { tram: 0.6, ngoai: 0.35, boss: 0.35, cang: 0.45, cinder: 0.4, menu: 0.6 }, // để nhạc nằm dưới SFX và tiếng thép ở thanh mặc định
  VAO_CINDER: 4, // giây lặng từ ngoài vào Cinder, rồi phím điện mới vọng tới
  VAO: { nen: 4, chude: 2, giua: 6, xa: 8 }, // giây một lớp vào hay ra
  NGHI_CHU_DE: [40, 90], LANG: [20, 40], NGHI_TRAM: [15, 30],
  RA_NGOAI: [5, 8], // lặng sau cửa khí
  DOI_KHU: 3, // ở khu mới quá chừng này mới đổi lớp
  GAN_NHA: 60, // u, về tới đây thì nhạc trở lại
  NGUY: 12, // u, có con đang đuổi trong tầm này là nguy hiểm
  GIU_NGUY: 8, // giây, đã vào lớp Nguy hiểm thì giữ ít nhất chừng này
  NHA_RO: 10, // u, từ đây vào là lớp Nhà rõ hết cỡ
});
// Dàn nhạc trạm: lớp nào có khi khoang nào đã sửa. Phím điện thưa luôn có.
const DAN = { bass: 'KH04', moc: 'KH05', sao: 'KH06', xat: 'KH07', phimDu: 'ENG1' };
const O_PHONG = { KH05: ['moc', 1.35], KH06: ['sao', 1.5] }; // đứng trong phòng thì nhạc cụ của người đó to hơn

const hz = (m) => 440 * 2 ** ((m - 69) / 12);
// Câu nhấn: mỗi loại ba bản. Một nốt: [giây, nhạc cụ, mức, lệch trái phải, gửi vang, ...tham số].
const chuoi = (nhacCu, ds, buoc, muc, them) => ds.map((m, i) => [i * buoc, nhacCu, muc, 0.1 * (i - 1.5), 0.6, ...them(hz(m))]);
const phim = (ds, buoc = 0.22, muc = 0.3) => chuoi('phim', ds, buoc, muc, (f) => [f, 0.9, 0.8]);
const chuong = (ds, buoc = 0.22, muc = 0.18) => chuoi('chuong', ds, buoc, muc, (f) => [f, 0.7, 1.2]);
const moc = (ds, buoc = 0.18, muc = 0.3) => chuoi('moc', ds, buoc, muc, (f) => [f, 0.9, 0.5]);
const sao = (ds, buoc = 0.3, muc = 0.14) => chuoi('sao', ds, buoc, muc, (f) => [f, buoc * 1.4, 0.8]);
const bass = (ds, buoc = 0.28, muc = 0.4) => chuoi('bass', ds, buoc, muc, (f) => [f, 0.5, 0.9]);
const choi = (ds) => [...ds.map((t) => [t, 'xat', 0.2, -0.1, 0.3, 0.16, 1200, 5000, 0.9, 0.01]), [ds.at(-1) + 0.25, 'moc', 0.25, 0.3, 0.3, hz(77), 0.9, 0.35]];
const cung = (ds, giay) => giay.flatMap((t) => ds.map((e) => [e[0] + t, ...e.slice(1)])); // cùng câu, lặp lại ở giờ khác
export const CAU = {
  // Nốt chủ đề Rê La Mi Đô giữ nguyên để nhận ra, các câu khác chỉ dùng Rê Fa Sol La Đô cho hợp mọi hợp âm.
  sao3: [chuong([74, 81, 88, 96]), phim([62, 69, 76, 84]), chuong([86, 81, 88, 96], 0.18)],
  banVe: [chuong([74, 81], 0.3), chuong([79, 84], 0.3), phim([72, 79], 0.35)],
  'sua:KH04': [bass([38, 45, 50]), bass([43, 45, 50]), bass([50, 45, 38])],
  'sua:KH05': [moc([65, 69, 72, 74]), moc([74, 72, 69, 77]), moc([69, 74, 72, 77])],
  'sua:KH06': [sao([69, 72, 74]), sao([74, 72, 77]), sao([72, 77, 81])],
  'sua:KH07': [choi([0, 0.36, 0.5, 0.86]), choi([0, 0.18, 0.36, 0.72]), choi([0, 0.36, 0.72, 0.9])],
  'sua:ENG1': [phim([65, 69, 72, 77], 0.06), phim([62, 65, 69, 74], 0.06), phim([67, 72, 74, 79], 0.06)],
  ve: [phim([69, 67, 65]), phim([72, 69, 65]), phim([74, 72, 69, 65])],
  hong: [phim([84, 76, 69], 0.4), moc([84, 76, 69], 0.4), phim([72, 64, 57], 0.45)],
  ngayMoi: [phim([65, 69, 72], 0.2), phim([74, 77, 81], 0.2), phim([72, 77, 79], 0.2)],
};
const UU = (ten) => (ten.startsWith('sua') ? 3 : ten === 'banVe' ? 2 : ten === 'sao3' ? 1 : 0);

const TRUOC = 1; // giây, đặt nốt trước chừng này

const napMacDinh = () => Promise.all([import('./nhac-may.mjs'), import('./nhac-a.mjs')]).then(([m, d]) => ({ moBai: m.moBai, taoKho: m.taoKho, datNot: m.datNot, bai: d.default }));

export function createNhac({ ac, dich, nap = napMacDinh, ngau = Math.random }) {
  const trong = ([a, b]) => a + ngau() * (b - a);
  let thu = null; // { moBai, bai } sau khi tải
  let dangTai = false;
  let loc = null; // đường chung: lọc đục rồi âm lượng
  let am = null;
  let kho;
  let cu = null; // bài đang phát
  let ten = null; // một khóa của nhac-a.mjs, hoặc null
  let choToi = 0; // chưa tới giờ này thì chưa mở bài
  let baiTruoc = null; // bài gần nhất, qua cửa khí có một đoạn không bài nào
  let roiLuc = -9; // lúc rời trạm
  let pha = null; // ngoài: { loai: 'chu' | 'lang' | 'nghi', het }, trạm: { het }
  let soVong = 0;
  let khu = null;
  let khuMoi = null;
  let tuKhu = 0;
  let ganNha = true;
  let duongCu = '';
  let nguyToi = 0; // lớp Nguy hiểm giữ tới giờ này
  let cho = null; // câu nhấn đang chờ phách
  let cauCu = -9;
  const banCau = new Map(); // câu nhấn -> bản vừa chơi

  function dung() {
    cu?.dong(0.3);
    cu = null;
    ten = null;
    baiTruoc = null;
    cho = null;
    kho = undefined; // tắt nhạc thì nhả đoạn nhiễu và tiếng vang
  }

  // Lọc và âm lượng chung: tạm dừng, có người nói, đang rời trạm.
  function duong(muc, hz) {
    if (`${muc} ${hz}` === duongCu) return;
    duongCu = `${muc} ${hz}`;
    am.gain.setTargetAtTime(muc, ac.currentTime, 0.2);
    loc.frequency.setTargetAtTime(hz, ac.currentTime, 0.2);
  }

  // Nhiều câu cùng lúc thì chỉ giữ câu quan trọng nhất. Rơi vào phách gần nhất, trễ không quá 0,4 giây.
  function nhan(cau, gio) {
    for (const c of cau) if (CAU[c] && (!cho || UU(c) > UU(cho))) cho = c;
    if (!cho || gio - cauCu < 1) return;
    const ds = CAU[cho];
    const truoc = banCau.get(cho);
    let i = Math.floor(ngau() * ds.length);
    if (i === truoc) i = (i + 1) % ds.length;
    banCau.set(cho, i);
    const luoi = ten === 'tram' ? 60 / 84 / 2 : 0.25; // nửa phách ở trạm, một phần tư giây ở ngoài
    const t = cu ? cu.goc + Math.ceil((gio + 0.03 - cu.goc) / luoi) * luoi : gio + 0.03;
    kho ??= thu.taoKho(ac);
    for (const e of ds[i]) thu.datNot(ac, kho, loc, e, t + e[0]);
    cauCu = gio;
    cho = null;
  }

  function lopTram(khoang, phong, tau) {
    for (const [lop, kh] of Object.entries(DAN)) {
      const to = O_PHONG[phong]?.[0] === lop ? O_PHONG[phong][1] : 1;
      cu.muc(lop, khoang?.[kh] ? to : 0, tau ?? 0.7);
    }
    cu.muc('phim', 1, tau ?? 0.7);
  }

  function phaNgoai(gio, khuThat, nguy, ve) {
    if (khu === null) { khu = khuMoi = khuThat; } else if (khuThat !== khuMoi) { khuMoi = khuThat; tuKhu = gio; }
    let coChuyen = ve;
    if (khuMoi !== khu && gio - tuKhu >= SO.DOI_KHU) { khu = khuMoi; coChuyen = true; }
    const dai = thu.bai.ngoai.dai;
    if (!pha || (coChuyen && pha.loai !== 'chu') || (gio >= pha.het && pha.loai === 'nghi')) pha = { loai: 'chu', het: gio + dai };
    else if (pha.loai === 'lang' && (nguy || gio >= pha.het)) pha = { loai: 'nghi', het: pha.nghiDen }; // đang nguy thì không lặng
    else if (gio >= pha.het) {
      soVong += 1;
      const nghiDen = gio + trong(SO.NGHI_CHU_DE);
      // Cứ hai vòng thì cả nền cũng lui, để tiếng thép và tiếng thở một mình.
      pha = soVong % 2 || nguy ? { loai: 'nghi', het: nghiDen } : { loai: 'lang', het: gio + trong(SO.LANG), nghiDen };
    }
  }

  function lopNgoai(gio, con, cuaXa) {
    const nen = pha.loai !== 'lang';
    const bat = { nen, chude: pha.loai === 'chu' && con > 0.5, giua: nen && (khu === 'Mid' || khu === 'Far'), xa: nen && khu === 'Far' };
    const tat = con <= 0.1 ? 0.12 : 1; // gần hết Oxy thì nhạc gần như tắt
    for (const [l, co] of Object.entries(bat)) cu.muc(l, co ? tat : 0, SO.VAO[l] / 3);
    const nguy = gio < nguyToi && con > 0.1;
    cu.muc('nguyhiem', nguy ? 1 : 0, nguy ? 0.33 : 2); // vào 1 giây, ra 6 giây
    // Lớp Nhà: càng gần cửa Ember càng rõ, lặng hay hết Oxy cũng vẫn còn.
    const gan = cuaXa === null ? 0 : Math.max(0, Math.min(1, (SO.GAN_NHA - cuaXa) / (SO.GAN_NHA - SO.NHA_RO)));
    cu.muc('nha', Math.round(gan ** 1.5 * 20) / 20, 0.5);
  }

  return {
    /** Đang ở bài nào, pha nào, còn lặng bao lâu. Cho trang nghe thử. */
    trangThai: () => ({ bai: ten, pha: pha?.loai ?? null, cho: Math.max(0, choToi - ac.currentTime) }),
    /** canh: { bat, bai, khu, nguy, cuaXa (u tới cửa Ember), con (phần Oxy còn), khoang, phong, cau (tên câu nhấn vừa có), dung, noi,
     * lop: mức từng lớp của bài chặng 3 (boss, cang), lớp không ghi thì mở } */
    cap({ bat = true, bai = null, khu: khuThat = null, nguy = false, cuaXa = null, con = 1, khoang = null, phong = null, cau = [], dung: tamDung = false, noi = false, lop = {} } = {}) {
      if (!bat) { if (cu || kho) dung(); return; }
      if (!thu) {
        if (bai && !dangTai) {
          dangTai = true;
          nap().then((x) => { thu = x; }).catch((err) => console.warn(`Không có nhạc: ${err.message}`));
        }
        return;
      }
      if (!am) {
        am = ac.createGain();
        am.connect(dich);
        loc = ac.createBiquadFilter();
        loc.type = 'lowpass';
        loc.frequency.value = 20000;
        loc.connect(am);
      }
      const gio = ac.currentTime;
      if (bai !== ten) {
        if (ten === 'tram') roiLuc = gio;
        const oNhip = 4 * 60 / 84; // mở bán thì vào từ đầu ô nhịp kế của bài trạm
        const choCang = bai === 'cang' && ten === 'tram' && cu ? cu.goc + Math.ceil((gio - cu.goc) / oNhip) * oNhip - gio : 0;
        cu?.dong(ten === 'tram' ? 1.5 : 2);
        cu = null;
        ten = bai;
        choToi = gio + (bai === 'ngoai' && baiTruoc === 'tram' ? trong(SO.RA_NGOAI) : bai === 'cinder' && baiTruoc === 'ngoai' ? SO.VAO_CINDER : choCang);
        baiTruoc = bai ?? baiTruoc;
        pha = null;
        soVong = 0;
        khu = null;
        ganNha = true;
      }
      // Cửa khí đóng: nhạc trạm đục dần rồi mới tắt. Lọc mở lại trước khi nền ngoài vào.
      const roi = ten !== 'tram' && gio < roiLuc + 1.5;
      const duc = roi || tamDung ? 500 : ten !== 'tram' && con <= 0.25 ? 600 : 20000; // Oxy thấp: nghe như qua nước
      duong(tamDung ? 1 / 3 : noi ? 0.5 : 1, duc);
      nhan(cau, gio);
      if (nguy) nguyToi = gio + SO.GIU_NGUY;
      if (!ten || gio < choToi) return;
      const b = thu.bai[ten];
      if (!b) return; // bài chưa có nốt thì lặng
      if (!cu) {
        cu = thu.moBai(ac, { ...b, muc: b.muc * SO.MUC[ten] }, loc, {
          tu: ten === 'ngoai' ? b.dai - 2.5 : 0, // vào trước đầu vòng một chút cho đủ nền dây
          mucDau: 0, kho,
        });
        kho = cu.kho;
        if (ten === 'tram') { lopTram(khoang, phong, 0.3); pha = { het: gio + b.dai }; }
      }
      if (ten === 'tram') {
        if (gio >= pha.het) {
          // Hết một vòng: nghỉ, đuôi nốt tự tắt, rồi mở lại từ đầu.
          cu.dong(3);
          cu = null;
          choToi = gio + trong(SO.NGHI_TRAM);
          return;
        }
        lopTram(khoang, phong);
        cu.lich(Math.min(gio + TRUOC, pha.het));
        return;
      }
      if (ten !== 'ngoai') {
        const tat = con <= 0.1 ? 0.12 : 1; // gần hết Oxy thì nhạc gần như tắt
        for (const l of Object.keys(b.lop)) cu.muc(l, (lop[l] ?? 1) * tat, 0.4);
        cu.lich(gio + TRUOC);
        return;
      }
      const veNha = cuaXa !== null && cuaXa < SO.GAN_NHA;
      const ve = veNha && !ganNha; // vừa quay về tới gần cửa
      ganNha = veNha;
      phaNgoai(gio, khuThat, gio < nguyToi, ve);
      lopNgoai(gio, con, cuaXa);
      cu.lich(gio + TRUOC);
    },
  };
}
