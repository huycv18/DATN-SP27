// Bước chân khi đi trên sàn (GD-119). Pha bước chạy theo quãng đường, bàn chân trụ ghim đúng chỗ trên sàn,
// góc hông và gối tính ngược từ chỗ ghim. Chỉ là hình, không đổi mô phỏng.
const kep = (v, a, b) => Math.min(b, Math.max(a, v));
const tron = (a, b, k) => a + (b - a) * k;
const em = (u) => u * u * (3 - 2 * u);
const TAU = Math.PI * 2;
const DE = 0.02; // chỗ đo bàn chân, trên đế một chút, theo chiều cao người

// Kiểu đi riêng (GD-119). nhun: nhân độ nhún của hông, vai: vai xoay ngược hông, lac: hông đánh, tay: tay vung, cao: nhấc chân, rong: hai chân cách nhau, nhip: nhân nhịp bước.
// Việt (GD-124): người khỏe, nặng, bước chắc. Hông gần như đứng yên, lực đi từ vai. rongDung: hai chân lúc đứng, mui: mũi chân mở ra (rad), vaiThem: khớp vai xoay thêm so với hông, xoeTay: tay buông cách thân, tayChay: tay vung lúc chạy, lun: thân lún khi gót chạm sàn, dau: đầu gật theo nhịp, don: đứng lâu có dồn chân không.
const KIEU = {
  viet: { nhun: 0.8, vai: 0.06, lac: 0.002, tay: 0.29, cao: 0.045, rong: 1.75, nhip: 0.905, rongDung: 2.3, mui: 0.175, vaiThem: 0.1, xoeTay: 0.3, tayChay: 0.45, lun: 0.0135, dau: 0.2, don: false, thang: true, ngoi: 0.002, got: 0.12 },
  niamh: { nhun: 0.85, vai: 0.1, lac: 0.045, tay: 0.32, cao: 0.055, rong: 0.8, nhip: 1.03, rongDung: 0.8, mui: 0, vaiThem: 0, xoeTay: 0, tayChay: 0.52, lun: 0, dau: 1, don: true, thang: false, ngoi: 0.006, got: 0.078 },
  // Jonas nặng và chậm, đùi to nên tay buông xa thân. Mei nhẹ, bước ngắn và nhanh, chân nhấc cao, váy không khớp nên sải nhỏ.
  jonas: { nhun: 0.7, vai: 0.07, lac: 0.02, tay: 0.24, cao: 0.04, rong: 1, nhip: 0.93, rongDung: 1, mui: 0.12, vaiThem: 0.05, xoeTay: 0.15, tayChay: 0.4, lun: 0.01, dau: 0.4, don: false, thang: true, ngoi: 0.002, got: 0.1 },
  mei: { nhun: 1.15, vai: 0.1, lac: 0.03, tay: 0.36, cao: 0.06, rong: 0.9, nhip: 1.14, rongDung: 0.9, mui: 0, vaiThem: 0, xoeTay: 0.05, tayChay: 0.5, lun: 0, dau: 1.1, don: true, thang: false, ngoi: 0.006, got: 0.07 },
};

/** Sải bước đôi (u) và phần chạm đất của mỗi chân ở tốc độ v. so: { di, toc: tốc độ đi bộ và chạy nhẹ, nhipDi, nhip: bước đôi mỗi giây ở hai tốc độ đó, cham: u một chân ở trên đất }. */
export function sai(v, so, nhip = 1) {
  // Nhanh hơn chạy nhẹ (ở Cảng) thì vừa sải dài vừa bước nhanh hơn, không nhảy từng bước dài.
  const f = v < so.di ? tron(1.1, so.nhipDi, v / so.di) : tron(so.nhipDi, so.nhip, kep((v - so.di) / (so.toc - so.di), 0, 1)) * Math.max(1, v / so.toc) ** 0.35;
  const dai = Math.max(0.12, v / (f * nhip));
  return { dai, cham: Math.min(0.64, so.cham / dai) };
}

/** Độ dài một bước đôi (u) của người này ở tốc độ v, bộ khớp cũ. */
export const saiCua = (id, v, so) => sai(v, so, KIEU[id].nhip).dai;

/** Góc hông (h), gối (g), xòe (z) để điểm đế chân tới p, tính trong hệ của thân. c: { hong, goi } của bên đó. Xa quá thì duỗi hết chân. */
export function gocChan(p, c) {
  const K = [c.goi[1] - c.hong[1], c.goi[2] - c.hong[2]];
  const l1 = Math.hypot(...K);
  const l2 = c.goi[1] - DE;
  const t = [p[0] - c.hong[0], p[1] - c.hong[1], p[2] - c.hong[2]];
  const phi = (y, z) => Math.atan2(-z, -y);
  const d = Math.min(Math.hypot(...t), (l1 + l2) * 0.9995);
  const g = phi(...K) + Math.acos(kep((d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1));
  const q = [K[0] - l2 * Math.cos(g), K[1] - l2 * Math.sin(g)];
  const z = Math.asin(kep(-t[0] / q[0], -0.5, 0.5));
  return { h: phi(t[1], t[2]) - phi(q[0] * Math.cos(z), q[1]), g, z };
}

// Điểm trên sàn (x, z của game, so với người) sang hệ của thân đang xoay, nghiêng và ngả.
function vaoThan(rx, rz, y, d, cao) {
  let [X, Y, Z] = [rx / cao - (d.doiX ?? 0), y - d.nang, -rz / cao - (d.doiZ ?? 0)];
  const xoayY = (a) => { [X, Z] = [X * Math.cos(a) - Z * Math.sin(a), X * Math.sin(a) + Z * Math.cos(a)]; };
  xoayY(d.goc);
  const r = d.run ?? 0;
  [X, Y] = [X * Math.cos(r) + Y * Math.sin(r), Y * Math.cos(r) - X * Math.sin(r)];
  // Ngược của độ ngả quanh điểm cao 0,5.
  const [ax, az, n] = [Math.cos(d.huongNga), -Math.sin(d.huongNga), -d.nga];
  const [c, s, y0] = [Math.cos(n), Math.sin(n), Y - 0.5];
  const cham = ax * X + az * Z;
  [X, Y, Z] = [X * c - az * y0 * s + ax * cham * (1 - c), 0.5 + y0 * c + (az * X - ax * Z) * s, Z * c + ax * y0 * s + az * cham * (1 - c)];
  xoayY(d.van ?? 0);
  return [X, Y, Z];
}

export function createBuoc() {
  let cu = null; // chỗ đứng của khung trước
  let pha = 0;
  let manh = 0; // 0 đứng, 1 đi hết cỡ: để tay và hông vào ra êm
  let chay = 0; // 0 đi, 1 chạy: phần thời gian cả hai chân rời đất
  let dung = 0; // giây đứng yên
  let hien = { dai: 1, cham: 0.6 };
  const treo = []; // hướng của từng khúc tóc, khúc sau trễ hơn khúc trước
  let vuaCham = 0; // số bàn chân vừa chạm sàn khi đang đi, ở lần dat gần nhất
  const chan = {}; // P, T: { tru, x, z: chỗ ghim, tu: chỗ nhấc so với người, nhac: pha lúc nhấc, giay }
  const TEN = [['P', 0, -1], ['T', 0.5, 1]]; // lệch pha, phía bên hông

  // Chỗ đứng thẳng của một chân, so với người, theo hướng mặt goc.
  const thang = (goc, ben, rong, truoc) => {
    const [fx, fz] = [Math.sin(goc), -Math.cos(goc)];
    return [fz * -1 * ben * rong + fx * truoc, fx * ben * rong + fz * truoc];
  };
  return {
    get tru() { return { P: chan.P?.tru ?? true, T: chan.T?.tru ?? true }; },
    get pha() { return pha; },
    get vuaCham() { return vuaCham; },
    /** Đặt chân, hông, vai và tay lên dáng d đã làm mượt. pl: người (x, z, vx, vz), m: model, so: số ở StationMovement. */
    dat(d, pl, m, dt, { id = 'viet', so, tay = 0, yen = false } = {}) {
      const k = KIEU[id] ?? KIEU.viet;
      const { cao, chan: khop } = m;
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const di = v > 0.12;
      const rong = Math.abs(khop.hong[0]) * cao * (di ? k.rong : k.rongDung);
      const lech0 = k.don ? 0.03 : 0; // chân trước chân sau lúc đứng
      const [dx, dz] = cu ? [pl.x - cu.x, pl.z - cu.z] : [0, 0];
      const ds = Math.hypot(dx, dz);
      if (!cu || ds > 1) { // vừa hiện ra hay nhảy chỗ: hai chân đứng dưới người
        for (const [ten, , ben] of TEN) { const [x, z] = thang(d.goc, ben, rong, ben * lech0); chan[ten] = { tru: true, x: pl.x + x, z: pl.z + z, giay: 0 }; }
        manh = di ? 1 : 0;
      }
      cu = { x: pl.x, z: pl.z };
      hien = sai(v, so, k.nhip);
      if (di && dung > 0) pha = hien.cham; // chân phải nhấc trước
      dung = di ? 0 : dung + dt;
      if (di && ds < 1) pha = (pha + ds / hien.dai) % 1;
      manh += (Math.min(1, v / so.di) - manh) * (1 - Math.exp(-11 * dt));
      chay += (kep((v - so.di) / (so.toc - so.di), 0, 1) - chay) * (1 - Math.exp(-9 * dt));

      // thang: nghiêng cả người từ cổ chân, không gập ở hông. Độ ngả xoay quanh điểm cao 0,5 nên đưa cả thân tới bấy nhiêu, chân cũng đặt xa thêm chừng đó.
      const toi = k.thang ? 0.5 * Math.sin(d.nga) * Math.cos(d.huongNga) : 0;

      const dat_ = {};
      vuaCham = 0;
      for (const [ten, lech, ben] of TEN) {
        const c = chan[ten];
        const p = (pha + lech) % 1;
        const [tx, tz] = thang(d.goc, ben, rong, di ? 0 : ben * lech0);
        const a = hien.cham * hien.dai * 0.39 + toi * cao; // chạm đất gần người, rời đất ở xa sau lưng
        const dich = di ? [tx + (pl.vx / v) * a, tz + (pl.vz / v) * a] : [tx, tz];
        const nhac = () => Object.assign(c, { tru: false, tu: c.nay ?? [c.x - pl.x, c.z - pl.z], nay: null, tuCao: c.y ?? DE, nhac: di ? Math.min(p, 0.9) : 0, giay: 0, theoGiay: !di });
        if (c.tru) {
          const xa = Math.hypot(c.x - pl.x - tx, c.z - pl.z - tz);
          const kia = chan[ten === 'P' ? 'T' : 'P'];
          if (di ? p >= hien.cham || xa > so.cham * 0.78 : xa > 0.05 && kia.tru) nhac();
        }
        let y = DE;
        if (!c.tru) {
          c.giay += dt;
          if (c.theoGiay && di) Object.assign(c, { theoGiay: false, tu: c.nay ?? c.tu, nhac: Math.min(p, 0.9) });
          if (!c.theoGiay && !di) Object.assign(c, { theoGiay: true, tu: c.nay ?? c.tu, giay: 0 });
          // Đang đi mà pha đã sang vòng mới thì chân chạm đất.
          const u = c.theoGiay ? c.giay / 0.17 : p < c.nhac - 0.02 ? 1 : (p - c.nhac) / Math.max(0.05, 1 - c.nhac);
          const e = em(kep(u, 0, 1));
          c.nay = [tron(c.tu[0], dich[0], e), tron(c.tu[1], dich[1], e)];
          if (u >= 1) { Object.assign(c, { tru: true, x: pl.x + dich[0], z: pl.z + dich[1], nay: null }); if (di) vuaCham += 1; }
          else y += (c.tuCao - DE) * (1 - e) + k.cao * (0.45 + 0.55 * manh + 1.1 * chay) * Math.sin(Math.PI * kep(u, 0, 1) ** 0.8);
        }
        let day = 0;
        if (c.tru && di) { // lăn bàn chân: chạm bằng gót, rời đất bằng mũi nên gót nhấc lên lúc chân ở sau
          const r = ((c.x - pl.x) * pl.vx + (c.z - pl.z) * pl.vz) / v;
          const sau = kep((-r - 0.1) / 0.2, 0, 1) ** 2;
          y += k.got * sau + 0.02 * kep((r - 0.1) / 0.1, 0, 1);
          day = 0.03 * sau;
          c.nay = [c.x - pl.x + (pl.vx / v) * day, c.z - pl.z + (pl.vz / v) * day];
        } else if (c.tru) c.nay = null;
        c.y = y;
        dat_[ten] = c.nay ? { x: c.nay[0], z: c.nay[1], y } : { x: c.x - pl.x, z: c.z - pl.z, y };
      }

      // Thân: nhún hai lần mỗi bước đôi, đi thì cao nhất lúc chân trụ thẳng, chạy thì cao nhất lúc rời đất.
      const lac = yen ? 0 : manh * (1 - tay * 0.4);
      const song = Math.cos(TAU * pha);
      const nhun = Math.cos(TAU * 2 * (pha - hien.cham / 2));
      d.nang = -0.003 - manh * tron(k.ngoi, -0.011, chay) + lac * k.nhun * nhun * tron(0.007, -0.0095, chay);
      d.run = lac * k.lac * Math.sin(TAU * pha);
      d.van = -lac * k.vai * song;
      d.vaiXoay = -lac * k.vaiThem * song;
      if (k.lun) for (const [, lech] of TEN) { const p = (pha + lech) % 1; if (p < 0.16) d.nang -= lac * k.lun * Math.sin((Math.PI * p) / 0.16); }
      d.dang += k.xoeTay * (1 - tay) * (1 - 0.35 * chay);
      if (k.don && !yen && dung > 2) { // đứng lâu thì dồn sang chân kia, 5 giây một lần
        const s = kep(Math.sin(((dung - 2) * Math.PI) / 5) * 3, -1, 1) * kep((dung - 2) / 1, 0, 1);
        const [fx, fz] = [Math.sin(d.goc), -Math.cos(d.goc)];
        d.doiX = -fz * 0.022 * s;
        d.doiZ = -fx * 0.022 * s;
        d.run = 0.022 * s;
      } else {
        d.doiX = Math.sin(d.goc) * toi;
        d.doiZ = Math.cos(d.goc) * toi;
      }
      const vung = manh * tron(k.tay, k.tayChay, chay) * (1 - tay) * (yen ? 0.6 : 1);
      const gap = manh * (1 - tay) * tron(0.2, 1.38, chay); // khuỷu: đi khoảng 20 độ, chạy khoảng 88 độ
      const songTay = Math.cos(TAU * (pha - 0.04));
      d.vaiP += vung * songTay + 0.16 * chay * (1 - tay);
      d.vaiT += -vung * songTay + 0.16 * chay * (1 - tay);
      d.khuyuP -= gap - 0.07 * manh * (1 - tay) * songTay;
      d.khuyuT -= gap + 0.07 * manh * (1 - tay) * songTay;
      // Tóc: bốn khúc nối nhau, khúc sau trễ pha và trễ hướng hơn khúc trước.
      d.tocX = [];
      d.tocZ = [];
      for (let i = 0; i < 4; i++) {
        const lech = treo[i] === undefined ? 0 : Math.atan2(Math.sin(treo[i] - d.goc), Math.cos(treo[i] - d.goc));
        treo[i] = d.goc + lech * Math.exp(-(9 - 1.7 * i) * dt);
        const truoc = i ? treo[i - 1] : d.goc;
        d.tocZ.push(kep(0.5 * Math.sin(treo[i] - truoc), -0.3, 0.3) + lac * (0.03 + 0.035 * i) * Math.sin(TAU * pha - 0.6 - 0.85 * i));
        d.tocX.push(lac * (0.03 + 0.045 * i) * Math.sin(TAU * 2 * pha - 0.9 * i));
      }
      d.dauX += lac * 0.03 * k.dau * nhun;
      d.dauY += lac * k.vai * song * (k.dau < 1 ? 1 : 0.8); // mặt vẫn nhìn thẳng khi vai xoay
      for (const [ten] of TEN) {
        const f = dat_[ten];
        const s = ten === 'P' ? 1 : -1;
        // Mũi chân mở: xoay chỗ đặt chân ngược lại quanh khớp hông rồi mới giải, để bàn chân vẫn nằm đúng chỗ ghim.
        const mui = (ten === 'P' ? -1 : 1) * k.mui;
        const p = vaoThan(f.x, f.z, f.y, d, cao);
        const [hx, hz] = [p[0] - khop.hong[0] * s, p[2] - khop.hong[2]];
        p[0] = khop.hong[0] * s + hx * Math.cos(mui) - hz * Math.sin(mui);
        p[2] = khop.hong[2] + hx * Math.sin(mui) + hz * Math.cos(mui);
        const g = gocChan(p, { hong: [khop.hong[0] * s, khop.hong[1], khop.hong[2]], goi: khop.goi });
        d[`hong${ten}`] = g.h;
        d[`goi${ten}`] = g.g;
        d[`xoe${ten}`] = g.z;
        d[`mui${ten}`] = mui;
      }
      return d;
    },
  };
}
