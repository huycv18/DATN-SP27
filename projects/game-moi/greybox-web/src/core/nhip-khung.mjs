// Nhịp vẽ theo sức máy (GD-130). Tự động: vẽ đủ nhịp màn, màn trên 90 Hz mà máy không kịp thì vẽ đều nửa nhịp, đổi chậm để không nhảy qua lại.
const CUA_SO = 1500; // ms mỗi lần xét
const DAY = 0.8; // 95% khung phải vẽ xong trong chừng này phần của một nhịp
const VE = 0.65; // dưới mức này đủ lâu mới thử lên đủ nhịp
const XAU = 2; // lần xét hụt liền nhau mới hạ. Một cú khựng lúc nạp cảnh từng kéo máy khỏe xuống nửa nhịp cả chục giây
const CHO = 5; // giây phải êm trước khi thử lại đủ nhịp, thử hỏng thì gấp đôi, tối đa 80
const BEN = 30; // giây chạy đủ nhịp êm thì coi như lần thử đã được
const NHANH = 11; // ms, màn chậm hơn thế thì nửa nhịp trông tệ hơn là hụt vài khung

const phan = (ds, p) => [...ds].sort((a, b) => a - b)[Math.min(ds.length - 1, Math.floor(ds.length * p))] ?? 0;

/** kieu(): 'tu', '60' hay 'man' (data/cai-dat.mjs).
 *  toi(now): khung này có vẽ không, gọi ở mỗi requestAnimationFrame. xong(ms): thời gian vẽ khung vừa rồi. nap: đang nạp cảnh thì không xét. */
export function createNhip(kieu = () => 'tu') {
  let truoc = null;
  let dem = 0;
  let nua = false;
  let man = 1000 / 60; // ms một nhịp màn
  let nhip = [];
  let ve = [];
  let tong = 0;
  let xau = 0;
  let em = 0; // giây êm đã đủ khi đang nửa nhịp. Âm là đang thử đủ nhịp, còn chừng ấy giây mới bền
  let cho = CHO;
  const buoc = () => {
    const k = kieu();
    if (k === 'man') return 1;
    if (k === '60') return Math.max(1, Math.floor((1000 / 60 + 0.5) / man));
    return nua && man < NHANH ? 2 : 1;
  };
  function xet() {
    man = Math.min(1000 / 24, Math.max(2, phan(nhip, 0.2)));
    const tre = nhip.filter((v) => v > man * 1.5).length / nhip.length;
    const nang = phan(ve, 0.95);
    xau = nang > man * DAY || tre > 0.05 ? xau + 1 : 0;
    if (!nua && xau >= XAU) {
      nua = true;
      cho = em < 0 ? Math.min(80, cho * 2) : CHO;
      em = 0;
    } else if (!nua) {
      if (!xau) em = Math.min(0, em + CUA_SO / 1000);
    } else {
      em = nang < man * VE && tre <= 0.05 ? em + CUA_SO / 1000 : 0;
      if (em >= cho) { nua = false; em = -BEN; }
    }
    nhip = []; ve = []; tong = 0;
  }
  return {
    get nua() { return buoc() > 1; },
    get man() { return man; },
    toi(now, nap = false) {
      const ms = truoc === null ? 0 : now - truoc;
      truoc = now;
      if (nap || ms > 250) { nhip = []; ve = []; tong = 0; } else if (ms > 0) { nhip.push(ms); tong += ms; if (tong >= CUA_SO) xet(); }
      dem = (dem + 1) % buoc();
      return dem === 0;
    },
    xong(ms) { ve.push(ms); },
  };
}
