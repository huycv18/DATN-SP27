// Nhạc nền theo chỗ đứng (GD-140 chặng 1, gdd/he-thong/am-nhac.md): chọn bài, mở đóng lớp, khoảng lặng. Phát tiếng ở nhac-may.mjs.
// Mọi số ở đây là PROPOSED. Giờ tính theo đồng hồ âm thanh, nên ẩn tab thì đồng hồ đứng theo.
export const SO = Object.freeze({
  MUC: { tram: 0.6, ngoai: 0.35 }, // để nhạc nằm dưới SFX và tiếng thép ở thanh mặc định
  VAO: { day: 2, nen: 4, chude: 2, giua: 6, xa: 8 }, // giây một lớp vào hay ra
  NGHI_CHU_DE: [40, 90], LANG: [20, 40], NGHI_TRAM: [15, 30],
  RA_NGOAI: [5, 8], // lặng sau cửa khí
  DOI_KHU: 3, // ở khu mới quá chừng này mới đổi lớp
  GAN_NHA: 60, // u, về tới đây thì nhạc trở lại
  NGUY: 12, // u, có con đang đuổi trong tầm này thì không vào khoảng lặng
});
const TRUOC = 1; // giây, đặt nốt trước chừng này

const napMacDinh = () => Promise.all([import('./nhac-may.mjs'), import('./nhac-a.mjs')]).then(([m, d]) => ({ moBai: m.moBai, taoKho: m.taoKho, bai: d.default }));

export function createNhac({ ac, dich, nap = napMacDinh, ngau = Math.random }) {
  const trong = ([a, b]) => a + ngau() * (b - a);
  let thu = null; // { moBai, bai } sau khi tải
  let dangTai = false;
  let loc = null; // đường chung: lọc đục rồi âm lượng
  let am = null;
  let kho;
  let cu = null; // bài đang phát
  let ten = null; // 'tram' | 'ngoai' | null đang muốn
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

  function dung() {
    cu?.dong(0.3);
    cu = null;
    ten = null;
    baiTruoc = null;
    kho = undefined; // tắt nhạc thì nhả đoạn nhiễu và tiếng vang
  }

  // Lọc và âm lượng chung: tạm dừng, có người nói, đang rời trạm.
  function duong(muc, hz) {
    if (`${muc} ${hz}` === duongCu) return;
    duongCu = `${muc} ${hz}`;
    am.gain.setTargetAtTime(muc, ac.currentTime, 0.2);
    loc.frequency.setTargetAtTime(hz, ac.currentTime, 0.2);
  }

  function phaNgoai(gio, khuThat, nguy, ve) {
    if (khu === null) { khu = khuMoi = khuThat; } else if (khuThat !== khuMoi) { khuMoi = khuThat; tuKhu = gio; }
    let coChuyen = ve;
    if (khuMoi !== khu && gio - tuKhu >= SO.DOI_KHU) { khu = khuMoi; coChuyen = true; }
    const dai = thu.bai.ngoai.dai;
    if (!pha || ((coChuyen || nguy) && pha.loai !== 'chu') || (gio >= pha.het && pha.loai === 'nghi')) pha = { loai: 'chu', het: gio + dai };
    else if (gio >= pha.het && pha.loai === 'lang') pha = { loai: 'nghi', het: pha.nghiDen };
    else if (gio >= pha.het) {
      soVong += 1;
      const nghiDen = gio + trong(SO.NGHI_CHU_DE);
      // Cứ hai vòng thì cả nền cũng lui, để tiếng thép và tiếng thở một mình.
      pha = soVong % 2 || nguy ? { loai: 'nghi', het: nghiDen } : { loai: 'lang', het: gio + trong(SO.LANG), nghiDen };
    }
    const nen = pha.loai !== 'lang';
    const bat = { nen, chude: pha.loai === 'chu', giua: nen && (khu === 'Mid' || khu === 'Far'), xa: nen && khu === 'Far' };
    for (const [l, co] of Object.entries(bat)) cu.muc(l, co ? 1 : 0, SO.VAO[l] / 3);
  }

  return {
    /** canh: { bat, bai, khu, nguy, veNha (đang trong tầm cửa Ember), dung, noi } */
    cap({ bat = true, bai = null, khu: khuThat = null, nguy = false, veNha = false, dung: tamDung = false, noi = false } = {}) {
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
        cu?.dong(ten === 'tram' ? 1.5 : 2);
        cu = null;
        ten = bai;
        choToi = gio + (bai === 'ngoai' && baiTruoc === 'tram' ? trong(SO.RA_NGOAI) : 0);
        baiTruoc = bai ?? baiTruoc;
        pha = null;
        soVong = 0;
        khu = null;
        ganNha = true;
      }
      // Cửa khí đóng: nhạc trạm đục dần rồi mới tắt. Lọc mở lại trước khi nền ngoài vào.
      const roi = ten !== 'tram' && gio < roiLuc + 1.5;
      duong(tamDung ? 1 / 3 : noi ? 0.5 : 1, roi || tamDung ? 500 : 20000);
      if (!ten || gio < choToi) return;
      const b = thu.bai[ten];
      if (!cu) {
        // Dựng tiếng vang của mọi bài ngay lần đầu (đang chuyển màn), kẻo khung đứng lúc đang bay.
        kho ??= thu.taoKho?.(ac, Object.values(thu.bai));
        cu = thu.moBai(ac, { ...b, muc: b.muc * SO.MUC[ten] }, loc, {
          tu: ten === 'ngoai' ? b.dai - 2.5 : 0, // vào trước đầu vòng một chút cho đủ nền dây
          mucDau: 0, kho,
        });
        kho ??= cu.kho;
        if (ten === 'tram') { cu.muc('day', 1, 0.3); pha = { het: gio + b.dai }; }
      }
      if (ten === 'tram') {
        if (gio >= pha.het) {
          // Hết một vòng: nghỉ, đuôi nốt tự tắt, rồi mở lại từ đầu.
          cu.dong(3);
          cu = null;
          choToi = gio + trong(SO.NGHI_TRAM);
          return;
        }
        cu.lich(Math.min(gio + TRUOC, pha.het));
        return;
      }
      const ve = veNha && !ganNha; // vừa quay về tới gần cửa
      ganNha = veNha;
      phaNgoai(gio, khuThat, nguy, ve);
      cu.lich(gio + TRUOC);
    },
  };
}
