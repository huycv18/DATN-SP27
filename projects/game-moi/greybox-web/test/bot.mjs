// Máy chơi của bộ test: chỉ dùng phím. Lưới đường dựng lại theo cảnh đang đứng và cửa đang đóng.
import { taoLuoi, truongKhoangCach } from '../src/metrics/duong.mjs';

export function taoBot(w) {
  const { ctx } = w;
  const do_ = { quang: 0, nhay: 0 };
  let doiCanh = false;
  ctx.events.on('scene:changed', () => { doiCanh = true; });
  const dangBay = () => !['extracted', 'failed', 'quit'].includes(ctx.trip.state);
  const buoc = (input = {}) => {
    const { x, z } = ctx.player;
    w.step(input);
    const d = Math.hypot(ctx.player.x - x, ctx.player.z - z);
    if (doiCanh) { do_.nhay += d; doiCanh = false; } else do_.quang += d;
  };
  const toi = (x, z, { r = 0.5, han = 90, xong = () => false } = {}) => {
    const b = ctx.map.bounds;
    const solids = [...ctx.map.solids, ...ctx.map.doors.filter((d) => !d.open)];
    const luoi = taoLuoi({ solids, ...b, banKinh: 0.65 });
    const truong = truongKhoangCach(luoi, (a, c) => Math.hypot(a - x, c - z) <= Math.max(r * 0.7, 0.45)); // nhỏ hơn 0,36 thì không ô nào lọt vào đích
    // Đi xuống dốc trên lưới vài ô rồi nhắm vào đó, để theo đúng đường vòng qua vật cản.
    const nham = (px, pz) => {
      const i0 = Math.floor((px - luoi.minX) / luoi.o);
      const j0 = Math.floor((pz - luoi.minZ) / luoi.o);
      let tot = null;
      for (let vong = 0; vong <= 4 && !tot; vong++) {
        for (let j = j0 - vong; j <= j0 + vong; j++) {
          for (let i = i0 - vong; i <= i0 + vong; i++) {
            const v = i < 0 || j < 0 || i >= luoi.nx || j >= luoi.nz ? Infinity : truong[j * luoi.nx + i];
            if (v < (tot?.v ?? Infinity)) tot = { i, j, v };
          }
        }
      }
      // Đoạn thẳng từ người tới điểm nhắm phải trống, không thì cắt góc và tì vào vật cản.
      const thong = (qx, qz) => {
        const dai = Math.hypot(qx - px, qz - pz);
        for (let q = 0.5; q < dai; q += 0.25) {
          const i = Math.floor((px + ((qx - px) * q) / dai - luoi.minX) / luoi.o);
          const j = Math.floor((pz + ((qz - pz) * q) / dai - luoi.minZ) / luoi.o);
          if (luoi.chan[j * luoi.nx + i]) return false;
        }
        return true;
      };
      let dich = tot;
      for (let n = 0; tot && n < 8; n++) {
        let tiep = tot;
        for (let j = tot.j - 1; j <= tot.j + 1; j++) {
          for (let i = tot.i - 1; i <= tot.i + 1; i++) {
            const v = i < 0 || j < 0 || i >= luoi.nx || j >= luoi.nz ? Infinity : truong[j * luoi.nx + i];
            if (v < tiep.v) tiep = { i, j, v };
          }
        }
        tot = tiep;
        if (n < 1 || thong(luoi.tamX(tot.i), luoi.tamZ(tot.j))) dich = tot;
      }
      return dich && dich.v > 0 ? { x: luoi.tamX(dich.i), z: luoi.tamZ(dich.j) } : { x, z };
    };
    for (let n = 0; n < han * 50 && dangBay(); n++) {
      const p = ctx.player;
      if (Math.hypot(x - p.x, z - p.z) <= r || xong()) return true;
      const d = nham(p.x, p.z);
      const xa = Math.hypot(d.x - p.x, d.z - p.z) || 1;
      buoc({ moveX: (d.x - p.x) / xa, moveZ: (d.z - p.z) / xa });
    }
    return xong();
  };
  // Thả hết phím cho trôi hết đà rồi giữ E tới khi xong() đúng.
  const giuE = (xong, giay = 3) => {
    for (let n = 0; n < 25 && dangBay(); n++) buoc({ brake: true });
    for (let n = 0; n < giay * 50 && dangBay() && !xong(); n++) buoc({ interact: n === 0, interactHeld: true });
    buoc();
    return xong();
  };
  return { w, ctx, buoc, toi, giuE, do_ };
}

// Đứng quầy ở cảng tới khi phiên đóng: lấy món có đơn, mang tới bến, bấm E. Chỉ dùng phím.
export function banHang(w, { giayToiDa = 320 } = {}) {
  const { ctx } = w;
  let buocDaChay = 0;
  const mo = () => ctx.game.where === 'port' && buocDaChay < giayToiDa * 50;
  const buoc = (input = {}) => { w.step(input); buocDaChay++; };
  const toi = (p) => {
    for (let i = 0; i < 1000 && mo(); i++) {
      const me = ctx.trade.player;
      const d = Math.hypot(p.x - me.x, p.z - me.z);
      if (d < 0.3) return;
      buoc({ moveX: (p.x - me.x) / d, moveZ: (p.z - me.z) / d });
    }
  };
  const bam = () => { buoc(); buoc({ interact: true, interactHeld: true }); buoc(); };
  const giu = (p, xong) => {
    toi(p);
    buoc();
    for (let i = 0; i < 1000 && mo() && !xong(); i++) buoc({ interact: i === 0, interactHeld: true });
    buoc();
  };
  while (mo()) {
    const t = ctx.trade;
    const coDon = (key) => t.orders.find((o) => o.key === key);
    const o = t.hand && coDon(t.hand);
    const i = t.counter.findIndex((key) => key && coDon(key));
    const kep = t.docks.findIndex((d) => d.needsReset);
    if (o) { toi(t.layout.docks[o.dock]); bam(); } else if (t.hand) { toi(t.layout.stash); bam(); }
    else if (i >= 0) { toi(t.layout.counter[i]); bam(); } else if (kep >= 0) giu(t.layout.docks[kep], () => !t.docks[kep].needsReset);
    else if (t.waste >= 80) giu(t.layout.waste, () => t.waste <= 0);
    else if (t.heat >= 60) giu(t.layout.cooling, () => t.heat <= 0);
    else if (t.counter.every(Boolean)) { toi(t.layout.counter[0]); bam(); }
    else buoc();
  }
  return { giay: buocDaChay / 50 };
}
