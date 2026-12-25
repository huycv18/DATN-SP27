// Bước chân khi đi trên sàn (GD-119). Pha bước chạy theo quãng đường, bàn chân trụ ghim đúng chỗ trên sàn,
// góc hông và gối tính ngược từ chỗ ghim. Chỉ là hình, không đổi mô phỏng.
const kep = (v, a, b) => Math.min(b, Math.max(a, v));
const tron = (a, b, k) => a + (b - a) * k;
const em = (u) => u * u * (3 - 2 * u);
const TAU = Math.PI * 2;
const DE = 0.02; // chỗ đo bàn chân, trên đế một chút, theo chiều cao người

// Kiểu đi riêng (GD-119). nhun: hông nhún, vai: vai xoay ngược hông, lac: hông đánh, tay: tay vung, cao: nhấc chân, rong: hai chân cách nhau, nhip: nhân nhịp bước.
const KIEU = {
  viet: { nhun: 0.026, vai: 0.17, lac: 0.022, tay: 0.44, cao: 0.075, rong: 1.25, nhip: 0.96 },
  niamh: { nhun: 0.017, vai: 0.11, lac: 0.05, tay: 0.38, cao: 0.085, rong: 0.8, nhip: 1.04 },
};

/** Sải bước đôi (u) và phần chạm đất của mỗi chân ở tốc độ v. so: { nhip: bước đôi mỗi giây, cham: u một chân ở trên đất, toc: tốc độ đi tối đa }. */
export function sai(v, so, nhip = 1) {
  const nhanh = kep(v / so.toc, 0, 1);
  const dai = Math.max(0.12, v / (so.nhip * nhip * tron(0.55, 1, nhanh)));
  return { dai, cham: Math.min(0.64, so.cham / dai) };
}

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
    /** Đặt chân, hông, vai và tay lên dáng d đã làm mượt. pl: người (x, z, vx, vz), m: model, so: số ở StationMovement. */
    dat(d, pl, m, dt, { id = 'viet', so, tay = 0, yen = false } = {}) {
      const k = KIEU[id] ?? KIEU.viet;
      const { cao, chan: khop } = m;
      const rong = Math.abs(khop.hong[0]) * cao * k.rong;
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const di = v > 0.12;
      const [dx, dz] = cu ? [pl.x - cu.x, pl.z - cu.z] : [0, 0];
      const ds = Math.hypot(dx, dz);
      if (!cu || ds > 1) { // vừa hiện ra hay nhảy chỗ: hai chân đứng dưới người
        for (const [ten, , ben] of TEN) { const [x, z] = thang(d.goc, ben, rong, ben * 0.03); chan[ten] = { tru: true, x: pl.x + x, z: pl.z + z, giay: 0 }; }
        manh = di ? 1 : 0;
      }
      cu = { x: pl.x, z: pl.z };
      hien = sai(v, so, k.nhip);
      if (di && dung > 0) pha = hien.cham; // chân phải nhấc trước
      dung = di ? 0 : dung + dt;
      if (di && ds < 1) pha = (pha + ds / hien.dai) % 1;
      manh += (Math.min(1, v / so.toc) - manh) * (1 - Math.exp(-11 * dt));
      chay += (kep((0.56 - hien.cham) / 0.2, 0, 1) * (di ? 1 : 0) - chay) * (1 - Math.exp(-9 * dt));

      const dat_ = {};
      for (const [ten, lech, ben] of TEN) {
        const c = chan[ten];
        const p = (pha + lech) % 1;
        const [tx, tz] = thang(d.goc, ben, rong, di ? 0 : ben * 0.03);
        const a = (hien.cham * hien.dai) / 2;
        const dich = di ? [tx + (pl.vx / v) * a, tz + (pl.vz / v) * a] : [tx, tz];
        const nhac = () => Object.assign(c, { tru: false, tu: [c.x - pl.x, c.z - pl.z], nhac: di ? Math.min(p, 0.9) : 0, giay: 0, theoGiay: !di });
        if (c.tru) {
          const xa = Math.hypot(c.x - pl.x - tx, c.z - pl.z - tz);
          const kia = chan[ten === 'P' ? 'T' : 'P'];
          if (di ? p >= hien.cham || xa > so.cham * 0.62 : xa > 0.05 && kia.tru) nhac();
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
          if (u >= 1) Object.assign(c, { tru: true, x: pl.x + dich[0], z: pl.z + dich[1], nay: null });
          else y += k.cao * (0.45 + 0.55 * manh + 0.5 * chay) * Math.sin(Math.PI * kep(u, 0, 1) ** 0.85);
        }
        dat_[ten] = { x: c.tru ? c.x - pl.x : c.nay[0], z: c.tru ? c.z - pl.z : c.nay[1], y };
      }

      // Thân: nhún hai lần mỗi bước đôi, đi thì cao nhất lúc chân trụ thẳng, chạy thì cao nhất lúc rời đất.
      const lac = yen ? 0 : manh * (1 - tay * 0.4);
      const song = Math.cos(TAU * pha);
      const nhun = Math.cos(TAU * 2 * (pha - hien.cham / 2));
      d.nang = -0.012 - manh * tron(0.03, 0.052, chay) + lac * k.nhun * nhun * tron(0.7, -1, chay);
      d.run = lac * k.lac * Math.sin(TAU * pha);
      d.van = -lac * k.vai * song;
      if (!yen && dung > 2) { // đứng lâu thì dồn sang chân kia, 5 giây một lần
        const s = kep(Math.sin(((dung - 2) * Math.PI) / 5) * 3, -1, 1) * kep((dung - 2) / 1, 0, 1);
        const [fx, fz] = [Math.sin(d.goc), -Math.cos(d.goc)];
        d.doiX = -fz * 0.022 * s;
        d.doiZ = -fx * 0.022 * s;
        d.run = 0.022 * s;
      } else { d.doiX = 0; d.doiZ = 0; }
      const vung = manh * k.tay * (1 - tay) * (yen ? 0.6 : 1);
      const songTay = Math.cos(TAU * (pha - 0.04));
      d.vaiP += vung * songTay;
      d.vaiT -= vung * songTay;
      d.khuyuP -= manh * (1 - tay) * (0.25 + 0.75 * chay) - vung * 0.35 * Math.max(0, songTay);
      d.khuyuT -= manh * (1 - tay) * (0.25 + 0.75 * chay) - vung * 0.35 * Math.max(0, -songTay);
      d.dauX += lac * 0.03 * nhun;
      d.dauY += lac * k.vai * song * 0.8; // mặt vẫn nhìn thẳng khi vai xoay
      for (const [ten] of TEN) {
        const f = dat_[ten];
        const s = ten === 'P' ? 1 : -1;
        const g = gocChan(vaoThan(f.x, f.z, f.y, d, cao), { hong: [khop.hong[0] * s, khop.hong[1], khop.hong[2]], goi: khop.goi });
        d[`hong${ten}`] = g.h;
        d[`goi${ten}`] = g.g;
        d[`xoe${ten}`] = g.z;
      }
      return d;
    },
  };
}
