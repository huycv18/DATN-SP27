// Máy phát: các đường âm lượng, trần số tiếng, âm lặp, giọng nói. Không biết gì về game. Trang nghe thử dùng chung file này.
import { AM, TOI_DA, HA_KHI_NOI, LECH_CAO, BU_TONG, MUC_MAC_DINH } from './bang.mjs';

const TRUNG = 0.03; // giây, cùng một âm phát sát nhau hơn mức này thì chỉ kêu một tiếng
const he = (phanTram) => (Math.max(0, Math.min(100, phanTram)) / 100) ** 2; // tai nghe theo tỉ lệ, nên thanh 50% phải nhỏ hơn hẳn nửa biên độ
// Một âm ngắn bị gọi quá QUA_DAY lần mỗi giây là lỗi (hôm 26/12 là 28), không phải nhịp chơi: chỉ còn kêu thưa và nhỏ.
export const QUA_DAY = 8;
const THUA = 0.5; // giây
const CHONG = 4; // tiếng cùng một âm kêu chồng nhiều nhất

export function createMay(ac, { ngau = Math.random } = {}) {
  const nut = (dich, muc = 1) => { const g = ac.createGain(); g.gain.value = muc; g.connect(dich); return g; };
  const chan = ac.createDynamicsCompressor(); // nhiều tiếng chồng nhau thì ép lại, không vỡ
  chan.threshold.value = -6;
  chan.knee.value = 4;
  chan.ratio.value = 12;
  chan.attack.value = 0.002;
  chan.release.value = 0.12;
  chan.connect(ac.destination);
  const tong = nut(chan, 0);
  const nen = nut(tong); // mọi thứ trừ giọng nói, hạ xuống khi có người nói
  const duong = { nhac: nut(nen), hieuUng: nut(nen), canhBao: nut(nen), giong: nut(tong) };
  // Nhạc phim (GD-207) theo thanh Nhạc nhưng không qua 'nen': tự nhường giọng bằng đường cong (phim-nhac.mjs), khỏi hạ hai lần.
  const thanhPhim = nut(tong);
  const locPhim = ac.createBiquadFilter?.();
  locPhim?.connect(thanhPhim);
  duong.nhacPhim = nut(locPhim ?? thanhPhim);

  const kho = new Map(); // tên âm -> [{ ten, dem, tu, toi }]
  let tieng = []; // đang kêu: { ten, uu, luc, lap, nguon, g }
  const vong = new Map(); // âm lặp: tên -> { t, bien, muc, cao }
  const lucCuoi = new Map(); // tên -> giờ phát gần nhất
  const banCuoi = new Map(); // tên -> biến thể vừa phát
  const lanGoi = new Map(); // tên -> giờ các lần gọi trong 1 giây qua
  const lucTen = new Map(); // tên -> giờ kêu gần nhất, không kể biến thể
  const daBao = new Set();
  let dangNoi = null;

  const ve = (thamSo, giaTri, tau) => thamSo.setTargetAtTime(giaTri, ac.currentTime, tau);
  const bo = (t) => { tieng = tieng.filter((v) => v !== t); };
  function tat(t, tau) {
    bo(t);
    ve(t.g.gain, 0, tau);
    t.nguon.stop(ac.currentTime + tau * 6);
  }
  // Đủ chỗ thì true. Hết chỗ thì cắt tiếng kém quan trọng nhất, cùng mức thì cắt tiếng cũ nhất. Âm lặp không bị cắt.
  function nhuong(uu) {
    if (tieng.length < TOI_DA) return true;
    const kem = tieng.filter((t) => !t.lap).sort((a, b) => a.uu - b.uu || a.luc - b.luc)[0];
    if (!kem || kem.uu > uu) return false;
    tat(kem, 0.008);
    return true;
  }
  function keu(ten, ban, { muc, cao, uu, lap = false, dich, vao = 0, tre = 0, phia = 0 }) {
    if (!nhuong(uu)) return null;
    const nguon = ac.createBufferSource();
    nguon.buffer = ban.dem;
    nguon.playbackRate.value = cao;
    const g = nut(dich, vao ? 0 : muc);
    if (vao) ve(g.gain, muc, vao);
    const loa = phia && ac.createStereoPanner?.();
    if (loa) { loa.pan.value = phia; nguon.connect(loa); loa.connect(g); } else nguon.connect(g);
    const t = { ten, uu, luc: ac.currentTime, lap, nguon, g };
    nguon.onended = () => { bo(t); g.disconnect(); };
    if (lap) Object.assign(nguon, { loop: true, loopStart: ban.tu, loopEnd: ban.toi });
    nguon.start(tre ? ac.currentTime + tre : 0, ban.tu);
    tieng.push(t);
    return t;
  }

  function datMuc(moi) {
    const m = { ...MUC_MAC_DINH, ...moi };
    ve(tong.gain, he(m.tong) * BU_TONG, 0.02);
    for (const [ten, g] of Object.entries(duong)) if (ten !== 'nhacPhim') ve(g.gain, he(m[ten]), 0.02);
    ve(thanhPhim.gain, he(m.nhac), 0.02);
  }
  datMuc({});

  return {
    datMuc,
    /** goi: nội dung bo-am.json. File hỏng thì bỏ riêng file đó. */
    async nap(goi) {
      await Promise.all(goi.am.map(async (a) => {
        const ban = await Promise.all(a.file.map(async (f) => {
          try {
            const dem = await ac.decodeAudioData(Uint8Array.from(atob(f.am), (c) => c.charCodeAt(0)).buffer);
            const tu = a.lap ? goi.le : 0;
            return { ten: f.ten, dem, tu, toi: tu + f.dai };
          } catch (err) {
            console.warn(`Âm ${f.ten} không mở được: ${err.message}`);
            return null;
          }
        }));
        kho.set(a.ten, ban);
      }));
    },
    co: (ten) => kho.has(ten),
    ngat: (ten, mo = 0.03, sau = 0) => { for (const t of tieng.filter((t) => t.ten === ten)) if (sau) { bo(t); t.nguon.stop(ac.currentTime + sau); } else tat(t, mo); }, // sau: để nguyên tiếng, chỉ hẹn giờ dừng
    /** Phát một tiếng. ban: số thứ tự hay danh sách để bốc ngẫu nhiên, bỏ trống thì bốc mọi bản. muc, cao: nhân thêm. */
    phat(ten, { ban, muc = 1, cao = 1, thay, tre = 0, phia = 0 } = {}) { // tre: giây, hoãn tiếng cho khỏi chồng đầu. phia: -1 trái tới 1 phải
      const a = AM[ten];
      const ds = kho.get(ten);
      if (!a || !ds) return false;
      const chon = [ban ?? ds.map((_, i) => i)].flat();
      const khoa = `${ten}:${chon}`;
      if (ac.currentTime - (lucCuoi.get(khoa) ?? -1) < TRUNG) return false;
      const moi = chon.length > 1 ? chon.filter((i) => i !== banCuoi.get(khoa)) : chon; // không lặp lại đúng bản vừa nghe
      const i = moi[Math.floor(ngau() * moi.length)];
      const lech = a.giuCao ? 1 : 1 + (ngau() * 2 - 1) * LECH_CAO;
      const gio = ac.currentTime;
      const gan = (lanGoi.get(ten) ?? []).filter((l) => gio - l < 1);
      lanGoi.set(ten, [...gan, gio]);
      let giam = 1;
      if (gan.length >= QUA_DAY) {
        if (!daBao.has(ten)) { daBao.add(ten); console.warn(`Âm ${ten} bị gọi quá ${QUA_DAY} lần mỗi giây, đã giảm`); }
        if (gio - lucTen.get(ten) < THUA) return false;
        giam = 0.5;
      }
      const cung = tieng.filter((t) => t.ten === ten);
      if (cung.length >= CHONG) tat(cung[0], 0.008);
      if (cung.length >= 2) giam /= Math.sqrt(cung.length); // chồng nhiều thì tổng vẫn chỉ quanh mức một tiếng
      if (!ds[i] || !keu(ten, ds[i], { muc: a.muc * muc * giam, cao: cao * lech, uu: a.uu, dich: duong[a.nhom], tre, phia })) return false;
      // thay: tiếng này là tiếng chính của việc vừa làm, tắt tiếng phụ vừa mới kêu (tiếng bấm nút)
      if (thay) for (const t of tieng.filter((t) => t.ten === thay && ac.currentTime - t.luc < 0.05)) tat(t, 0.008);
      lucTen.set(ten, gio);
      lucCuoi.set(khoa, ac.currentTime);
      banCuoi.set(khoa, i);
      return true;
    },
    /** Âm lặp: gọi mỗi khung với mức đang muốn, mức 0 là tắt dần. ban đổi thì hai bản chuyển chéo. */
    lap(ten, muc, { cao = 1, ban = 0, tau = 0.12, khoa = ten } = {}) { // khoa khác tên: thêm một lớp của cùng tiếng
      const a = AM[ten];
      let v = vong.get(khoa);
      if (v && (muc <= 0 || v.ban !== ban)) {
        tat(v.t, muc <= 0 ? tau : 0.35);
        vong.delete(khoa);
        v = null;
      }
      if (muc <= 0 || !kho.get(ten)?.[ban]) return;
      if (!v) {
        const t = keu(ten, kho.get(ten)[ban], { muc: a.muc * muc, cao, uu: a.uu, lap: true, dich: duong[a.nhom], vao: tau });
        if (t) vong.set(khoa, { t, ban, muc, cao });
        return;
      }
      if (Math.abs(v.muc - muc) > 0.01) { v.muc = muc; ve(v.t.g.gain, a.muc * muc, tau); }
      if (Math.abs(v.cao - cao) > 0.002) { v.cao = cao; ve(v.t.nguon.playbackRate, cao, 0.05); }
    },
    /** Giọng nói (GD-128): một câu một lúc, câu mới cắt câu cũ. dem: AudioBuffer. Trả về hàm dừng câu này.
     * ha: false là câu nói chen giữa giờ bán, không hạ tiếng nền và tiếng báo. */
    noi(dem, { muc = 1, ha = true } = {}) {
      dangNoi?.();
      const t = keu('giong', { dem, tu: 0 }, { muc, cao: 1, uu: 11, dich: duong.giong });
      if (!t) return () => {};
      if (ha) ve(nen.gain, HA_KHI_NOI, 0.06);
      const xong = () => { if (dangNoi === dung) { dangNoi = null; ve(nen.gain, 1, 0.25); } };
      const dung = () => { tat(t, 0.02); xong(); };
      const cu = t.nguon.onended;
      t.nguon.onended = () => { cu(); xong(); };
      dangNoi = dung;
      return dung;
    },
    soTieng: () => tieng.length,
    dangKeu: () => tieng.map((t) => t.ten),
    /** Đường của nhạc nền (GD-140), thanh Nhạc trong Cài đặt chỉnh ở đây. */
    ac, duongNhac: duong.nhac, nhacPhim: { muc: duong.nhacPhim.gain, loc: locPhim?.frequency },
    /** Nút cuối cùng, để trang nghe thử gắn máy đo. */
    ngoRa: chan,
  };
}
