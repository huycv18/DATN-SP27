// Máy chơi của bộ test: chỉ dùng phím. Lưới đường dựng lại theo cảnh đang đứng và cửa đang đóng.
import { tranhKhoi } from '../src/trade/index.mjs';
import { toWorld, toScreen } from '../src/trade/menu.mjs';
import { taoLuoi, truongKhoangCach } from '../src/metrics/duong.mjs';
import { huongVong } from '../src/creature/boss.mjs';

// Tìm đường là hàm thuần của vật cản, khung map và đích, nên nhớ lại được. Khóa gồm đủ các đầu vào đó.
const NHO_TOI_DA = 300; // khoảng 0,4 MB một trường
const nho = new Map();
function duongToi(b, solids, x, z, r, vien) {
  const khoa = JSON.stringify([!!vien, b.minX, b.maxX, b.minZ, b.maxZ, x, z, r, solids.map((v) => [v.shape, v.x, v.z, v.r, v.w, v.d, v.rotDeg])]);
  let co = nho.get(khoa);
  if (!co) {
    const luoi = taoLuoi({ solids, ...b, banKinh: 0.65, vien });
    // Nhỏ hơn 0,36 thì không ô nào lọt vào đích.
    const truong = truongKhoangCach(luoi, (a, c) => Math.hypot(a - x, c - z) <= Math.max(r * 0.7, 0.45));
    if (nho.size >= NHO_TOI_DA) nho.clear();
    nho.set(khoa, co = { luoi, truong });
  }
  return co;
}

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
    const { luoi, truong } = duongToi(ctx.map.bounds, [...ctx.map.solids, ...ctx.map.doors.filter((d) => !d.open)], x, z, r, ctx.map.rim?.vien);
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

// Đi trong cảng: vòng qua đồ đạc bằng các điểm quanh khối chặn, đoạn nào thẳng được thì nối. Vào tầm với là dừng (trả null).
const VOI = 0.95;
const NGA = [[-2.3, 2.2], [-4, 2.2], [-2.2, -3.4], [-4.2, -3.4], [-5.8, 1.6]].map(([u, v]) => toWorld(u, v));
const xaNhau = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);
const thong = (a, b) => {
  const n = Math.ceil(xaNhau(a, b) / 0.1) || 1;
  for (let i = 0; i <= n; i++) {
    const q = toScreen(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n);
    const r = tranhKhoi(q, 0.38);
    if (Math.hypot(r.u - q.u, r.v - q.v) > 1e-6) return false;
  }
  return true;
};
function duongCang(tu0, p) {
  const dich = Array.from({ length: 24 }, (_, i) => ({ x: p.x + (VOI - 0.1) * Math.cos((i * Math.PI) / 12), z: p.z + (VOI - 0.1) * Math.sin((i * Math.PI) / 12) }))
    .filter((q) => { const s = toScreen(q.x, q.z); return Math.abs(s.u) < 6.05 && Math.abs(s.v) < 3.55 && thong(q, q); });
  let tot = null;
  const thu = (tu, da, xa) => {
    if (tot && xa >= tot.xa) return;
    for (const q of dich) { const d = xa + xaNhau(tu, q); if ((!tot || d < tot.xa) && thong(tu, q)) tot = { xa: d, ds: [...da, q] }; }
    if (da.length < 3) for (const n of NGA) if (!da.includes(n) && thong(tu, n)) thu(n, [...da, n], xa + xaNhau(tu, n));
  };
  thu({ ...tu0 }, [], 0);
  return tot?.ds ?? [p];
}
let dangDi = null; // { p, ds }
export function huongCang(me, p) {
  if (xaNhau(me, p) <= VOI) { dangDi = null; return null; }
  if (dangDi?.p !== p) dangDi = { p, ds: duongCang(me, p) };
  while (dangDi.ds.length > 1 && xaNhau(me, dangDi.ds[0]) < 0.12) dangDi.ds.shift();
  const q = dangDi.ds[0];
  const d = xaNhau(me, q);
  if (d < 0.05) { dangDi = null; return {}; }
  return { moveX: (q.x - me.x) / d, moveZ: (q.z - me.z) / d };
}

// Đứng quầy ở cảng tới khi phiên đóng: lấy món có đơn, mang tới bến, bấm E. Chỉ dùng phím.
export function banHang(w, { giayToiDa = 320 } = {}) {
  const { ctx } = w;
  let buocDaChay = 0;
  const mo = () => ctx.game.where === 'port' && buocDaChay < giayToiDa * 50;
  const buoc = (input = {}) => { w.step(input); buocDaChay++; };
  const toi = (p) => {
    for (let i = 0; i < 1000 && mo(); i++) {
      const h = huongCang(ctx.trade.player, p);
      if (!h) return;
      buoc(h);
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

// Việc của một người chơi trên bot: nhặt đồ, kéo buồng, đánh Scrapmaw, chọn menu. Chạy được cả trong trình duyệt.
export function taoNguoiChoi({ ctx, toi, giuE, buoc }, game, { planMenu, products }) {
  const chac = (dung, lyDo) => { if (!dung) throw new Error(lyDo); };

  const dangBay = () => ctx.trip.state === 'flying' || ctx.trip.state === 'ready';
  const can = (id) => (Array.isArray(id) ? id : game.congThuc(ctx, id).inputs);
  // Còn thiếu gì cho công thức đang nhắm, tính cả đồ đang nằm trong Cargo.
  const thieuGi = (id) => new Map(can(id)
    .map((i) => [i.itemId, i.qty - game.coTrongKho(ctx, i.itemId) - (ctx.cargo?.stacks.find((s) => s.itemId === i.itemId)?.qty ?? 0)])
    .filter(([, n]) => n > 0));

  const phaiVe = () => {
    const c = ctx.map.corridor;
    if (!c) return ctx.player.oxygen < 70; // trong Cinder: chừa đủ để ra cửa và bay về
    const xa = Math.hypot((c.minX + c.maxX) / 2 - ctx.player.x, (c.minZ + c.maxZ) / 2 - ctx.player.z);
    return ctx.player.oxygen < (xa / 6) * 1.6 + 60;
  };
  const veTram = () => {
    if (ctx.map.scene === 'cinder') {
      const ra = ctx.map.portals.find((c) => c.to === 'wake');
      toi((ra.minX + ra.maxX) / 2, (ra.minZ + ra.maxZ) / 2, { r: 0.6, han: 90 });
      giuE(() => ctx.map.scene !== 'cinder');
    }
    const c = ctx.map.corridor;
    // Chuyến chưa ra khỏi Corridor lần nào thì chưa có nút về: bước ra rồi quay lại.
    if (ctx.player.x <= c.maxX) toi(c.maxX + 3, (c.minZ + c.maxZ) / 2, { r: 1, han: 30 });
    toi((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2, { r: 1.2, han: 150 });
    for (let n = 0; n < 100 && dangBay(); n++) buoc({ interact: n % 10 === 5, brake: true });
  };

  const nhatDoRoi = (chiLay) => {
    for (const d of (ctx.drops ?? []).filter((x) => x.scene === (ctx.map.scene ?? 'wake') && x.stack && chiLay.has(x.stack.itemId))) {
      if (!toi(d.x, d.z, { r: 0.8, han: 20 })) continue;
      buoc({ brake: true });
      buoc({ interact: true, brake: true });
    }
  };

  // Một node: nhặt tay, giữ E mở hòm, hay khoan.
  const lam = (n) => {
    if (!toi(n.x, n.z, { r: n.kind === 'Node' ? 1.4 : 0.8, han: 60 })) return false;
    if (n.kind === 'Loose') {
      buoc({ brake: true });
      buoc({ interact: true, brake: true });
    } else if (n.kind === 'Container') {
      giuE(() => n.done, 5);
    } else {
      for (let k = 0; k < 600 && !n.done && dangBay(); k++) {
        buoc({ brake: true, slot: 2, aimX: n.x, aimZ: n.z, aimActive: true, fireHeld: true, fire: k === 0 });
      }
    }
    return n.done;
  };

  const lay = (congThuc) => {
    const boQua = new Set();
    while (dangBay() && !phaiVe()) {
      const t = thieuGi(congThuc);
      if (!t.size) break;
      const p = ctx.player;
      const ung = ctx.map.nodes
        .filter((n) => !n.done && !boQua.has(n.id) && (n.kind !== 'Node' || n.toolTag === 'Mineral') && n.loot?.some((l) => t.has(l.itemId)))
        .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
      if (!ung.length) break;
      if (!lam(ung[0])) boQua.add(ung[0].id);
      nhatDoRoi(t);
    }
  };

  // Vào Cinder, móc buồng, đưa về B1, ra ngoài.
  const cuu = (podId) => {
    const vao = ctx.map.portals.find((c) => c.to === 'cinder');
    toi((vao.minX + vao.maxX) / 2, (vao.minZ + vao.maxZ) / 2, { r: 0.6, han: 90 });
    chac(giuE(() => ctx.map.scene === 'cinder'), `không vào được Cinder, còn ${ctx.player.oxygen.toFixed(0)} Oxy`);
    const pod = ctx.tow.pods.find((x) => x.id === podId);
    chac(pod && !pod.delivered, `không có ${podId}`);
    const d1 = ctx.map.doors.find((d) => d.id === 'D1');
    if (podId === 'POD-LINH' && !d1.open) { // tới trụ, giữ E kích nguồn
      chac(toi(d1.socket.x, d1.socket.z - 1.1, { r: 0.4, han: 90 }), 'không tới được trụ cắm nguồn');
      chac(giuE(() => d1.open), 'giữ E ở trụ mà cửa D1 không mở');
    }
    chac(toi(pod.x, pod.z, { r: 1.5, han: 90 }), `không tới được ${podId}`);
    chac(giuE(() => ctx.tow.attachedId === podId), `không móc được ${podId}`);
    const b1 = ctx.map.beacons.find((b) => b.id === 'B1');
    toi(b1.x - 2.5, b1.z - 1.5, { r: 0.6, han: 90, xong: () => pod.delivered });
    chac(pod.delivered, `${podId} chưa về tới B1`);
    const ra = ctx.map.portals.find((c) => c.to === 'wake');
    toi((ra.minX + ra.maxX) / 2, (ra.minZ + ra.maxZ) / 2, { r: 0.6, han: 60 });
    giuE(() => ctx.map.scene !== 'cinder');
  };

  const cong = (dich) => ctx.map.portals.find((c) => c.to === dich);
  const quaCua = (dich) => {
    const c = cong(dich);
    toi((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2, { r: 0.6, han: 90 });
    return giuE(() => ctx.map.scene === dich);
  };

  // Một phát Tether vào đích, mỗi lần nhấn một phát.
  let nhip = 0;
  const ban = (dich, di = {}) => { const nhan = nhip++ % 2 === 0; buoc({ slot: 1, aimX: dich.x, aimZ: dich.z, aimActive: true, fire: nhan, fireHeld: nhan, ...di }); };

  // Người ở q có nằm trong vùng của đòn không, nới thêm mép them.
  const trongDon = (a, q, them) => {
    const g = (a.dirDeg * Math.PI) / 180;
    const [dx, dz] = [q.x - a.x, q.z - a.z];
    const r = 0.4 + them;
    if (a.shape === 'line') {
      const doc = dx * Math.cos(g) + dz * Math.sin(g);
      return doc >= -r && doc <= a.range + a.radius + r && Math.abs(dx * Math.sin(g) - dz * Math.cos(g)) <= a.radius + r;
    }
    if (a.shape === 'cone' && Math.abs(((Math.atan2(dz, dx) - g) * 180 / Math.PI + 540) % 360 - 180) > a.coneDeg / 2 + 10) return false;
    return Math.hypot(dx, dz) <= a.range + r;
  };
  // Chỗ gần nhất trong phòng boss không vệt nào trùm, không chui vào thân boss hay trụ.
  const choThoat = (vung, p, than) => {
    for (let s = 0.4; s < 9; s += 0.3) {
      for (let i = 0; i < 24; i++) {
        const g = (i * Math.PI) / 12;
        const q = { x: p.x + Math.cos(g) * s, z: p.z + Math.sin(g) * s };
        if (q.x < 40.6 || q.x > 55.4 || q.z < 0.6 || q.z > 11.4 || Math.hypot(q.x - 48, q.z - 6) < 1.6) continue;
        if (Math.hypot(q.x - than.x, q.z - than.z) < than.radius + 0.4) continue;
        if (!vung.some((a) => trongDon(a, q, 0.25))) return q;
      }
    }
    return null;
  };

  // Đánh Scrapmaw trong C6: phá ba neo, rồi nhử lõi vào chỗ lõi phòng phóng điện.
  const phan = (id) => ctx.creatures.find((c) => c.id === id);
  const danhBoss = () => {
    if (ctx.map.scene !== 'cinder') chac(quaCua('cinder'), 'không vào được Cinder');
    if (!toi(43, 6, { r: 1, han: 90 })) return;
    let phia = 1;
    let goc = { id: null, k: 0, hp: 0, tu: 0 };
    for (let n = 0; n < 50 * 300 && !ctx.game.flags.bossDown && dangBay() && ctx.player.oxygen > 25; n++) { // đánh tới cùng, chừa chút Oxy để thoát
      const than = phan('BS-1');
      if (!than) break;
      const p = ctx.player;
      const neo = ctx.creatures.find((c) => c.part === 'anchor');
      // Có vệt báo trùm lên người thì bay ra chỗ an toàn gần nhất, vẫn bắn.
      const vung = [than.attack, ctx.boss.core.attack].filter((a) => a && a.phase !== 'recover');
      let dich = vung.some((a) => trongDon(a, p, 0.1)) ? choThoat(vung, p, than) : null;
      const ne = !!dich;
      let ngam = neo ? { x: (neo.x + neo.den.x) / 2, z: (neo.z + neo.den.z) / 2 } : than;
      const xaThan = Math.hypot(than.x - p.x, than.z - p.z);
      if (!dich) {
        if (neo) {
          // Đứng cách xúc tu 3 u phía trong phòng. 4 giây không rạn thêm thì đổi góc đứng.
          if (goc.id !== neo.id || goc.hp !== neo.hp) goc = { id: neo.id, hp: neo.hp, k: goc.id === neo.id ? goc.k : 0, tu: n };
          else if (n - goc.tu > 200) goc = { ...goc, k: goc.k + 1, tu: n };
          const h = Math.atan2(6 - ngam.z, 48 - ngam.x) + ((goc.k % 2 ? 1 : -1) * Math.ceil(goc.k / 2) * Math.PI) / 5;
          dich = { x: ngam.x + Math.cos(h) * 3.5, z: ngam.z + Math.sin(h) * 3.5 };
        } else if (ctx.boss.exposed) dich = xaThan > 5.5 ? { x: than.x, z: than.z } : p;
        else if (ctx.boss.core.ready) dich = { x: 48 - (than.x - 48) * 1.5, z: 6 - (than.z - 6) * 1.5 };
        else if (xaThan < 4.5) dich = { x: p.x + (p.x - than.x), z: p.z + (p.z - than.z) };
        else if (xaThan > 6.5) dich = { x: than.x, z: than.z };
        else dich = { x: p.x - ((than.z - p.z) / xaThan) * phia, z: p.z + ((than.x - p.x) / xaThan) * phia };
        dich = { x: Math.max(40.8, Math.min(55.2, dich.x)), z: Math.max(0.8, Math.min(11.2, dich.z)) };
        if (vung.some((a) => trongDon(a, dich, 0.3))) dich = p;
        if (n % 150 === 149) phia = -phia;
      }
      const xa = Math.hypot(dich.x - p.x, dich.z - p.z);
      const [mx, mz] = xa > 0.3 ? huongVong(p, dich, { x: 48, z: 6 }, neo ? 2.3 : 1.5) : [0, 0];
      ban(ngam, xa > 0.3 ? { moveX: mx, moveZ: mz, ...(ne && { dash: n % 50 === 0 }) } : { brake: true });
    }
  };

  // Mỗi chuyến nhặt hết đồ nhặt tay và hòm còn mang nổi, để có hàng bán.
  const vet = () => {
    const boQua = new Set();
    while (dangBay() && !phaiVe()) {
      const p = ctx.player;
      const n = ctx.map.nodes
        .filter((x) => !x.done && !boQua.has(x.id) && x.kind !== 'Node' && x.loot?.length)
        .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
      if (!n) break;
      lam(n);
      boQua.add(n.id);
      nhatDoRoi(new Set((ctx.drops ?? []).map((d) => d.stack?.itemId)));
    }
  };

  // Menu kiếm nhiều nhất từ kho hiện có: tối đa 4 loại, mỗi loại tối đa 30 suất.
  const menuTot = () => {
    const menu = [];
    for (const m of products(ctx).sort((a, b) => b.price - a.price)) {
      if (menu.length === 4 || menu.some((x) => x.key.split(':')[0] === m.productId)) continue;
      for (let qty = Math.min(m.max, 30); qty > 0; qty--) {
        if (planMenu(ctx, [...menu, { key: m.key, qty }]).ok) { menu.push({ key: m.key, qty }); break; }
      }
    }
    return menu;
  };

  return { dangBay, thieuGi, phaiVe, veTram, lam, lay, vet, cuu, quaCua, danhBoss, menuTot, nhatDoRoi };
}
