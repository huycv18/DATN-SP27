// Chuyển động không trọng lượng trên bộ xương (GD-150 bước 2): lơ lửng, bay, đổi hướng, phanh, Dash, ngắm bắn. Chỉ là hình.
// Bộ đẩy đeo ở lưng nên ngực đi trước, hông theo, chân bị bỏ lại rồi văng qua. Mỗi đoạn thân là một lò xo ăn theo
// thay đổi vận tốc thật của người chơi, nên đổi hướng hay ngắt lúc nào cũng liền. Việc khác (khoan, kéo, mở hòm...) theo dáng của dang.mjs.
import { datPhu } from './xuong.mjs';
import { lo, kep, tron, gan, lacTreo, doMem, DO } from './dong-tac.mjs';
import { VU_KHI } from './vu-khi.mjs';

const BEN = [['P', -1], ['T', 1]];
/** Nét riêng từng người khi bay. nga: ngả theo đà (rad ở tốc độ lớn nhất), chan: chân thả lại, vang: chân văng khi đổi vận tốc, nhip: nhanh chậm chung. nhap: nhấp nhô lúc lơ lửng (u), xoay: thân xoay chậm qua lại (độ). */
export const NET_BAY = {
  viet: { nga: 0.36, chan: 0.5, vang: 1.95, nhip: 1, nhap: 0.12, xoay: 5, treo: { tuiHong: [2.2, 0.28, 16] } },
  niamh: { voi: 0.03, nga: 0.33, chan: 0.56, vang: 2.1, nhip: 1.12, nhap: 0.11, xoay: 6, treo: { tuiHong: [2.6, 0.28, 16] } },
  jonas: { nga: 0.3, chan: 0.42, vang: 1.6, nhip: 0.8, nhap: 0.11, xoay: 4, gapGoi: 1.45, binh: 5 }, // chậm một nhịp, ống quần ngắn nên gối gập ít
  mei: { voi: 0.05, nga: 0.4, chan: 0.55, vang: 2.5, nhip: 1.28, nhap: 0.12, xoay: 6 },
};

export function createDongTacBay(T, dien = null) {
  const V3 = (...a) => new T.Vector3(...a);
  const e = new T.Euler();
  const quat = (x, y, z) => new T.Quaternion().setFromEuler(e.set(x, y, z, 'YXZ'));
  // Nghiêng cả đoạn thân về phía (x, z) trên mặt phẳng ngang, độ dài là góc.
  const nghieng = (x, z) => { const g = Math.hypot(x, z); return g < 1e-6 ? new T.Quaternion() : new T.Quaternion().setFromAxisAngle(V3(z / g, 0, -x / g), g); };
  const loX = {};
  const s = (ten, x = 0) => (loX[ten] ??= { x, v: 0 });
  // Lò xo hai chiều trên mặt phẳng ngang. xung cộng vào vận tốc, tran là độ dài lớn nhất.
  const lo2 = (ten, [dx, dz], [xx, xz], f, z, dt, tran) => {
    const [a, b] = [s(`${ten}x`, dx), s(`${ten}z`, dz)];
    a.v += xx; b.v += xz;
    lo(a, dx, f, z, dt); lo(b, dz, f, z, dt);
    const g = Math.hypot(a.x, b.x);
    if (g > tran) { const k = tran / g; a.x *= k; b.x *= k; a.v *= 0.6; b.v *= 0.6; }
    return [a.x, b.x];
  };
  // Góc quay một vòng: đích luôn đi đường ngắn nhất.
  const loGoc = (ten, dich, f, z, dt) => { const a = s(ten, dich); return lo(a, a.x + gan(dich - a.x), f, z, dt); };
  let cu = null;
  let gio = 0;
  let nhap = 0;

  return {
    get nhap() { return nhap; }, // u, người đang nhô lên hay hụp xuống bao nhiêu, cho bóng dưới chân
    /** m: người dựng ở dung-da.mjs, d: dáng của dang.mjs đã làm mượt (và qua createCam().truoc khi cầm súng), viec: đang làm gì, cam: createCam() khi cầm súng 3D. */
    dat(m, d, pl, dt, { id = 'viet', yen = false, viec = {}, cam = null, kenh = {} } = {}) {
      if (cu && dt <= 0 && cu.m === m) return;
      const k = NET_BAY[id] ?? NET_BAY.viet;
      const { xuong: x, cho } = m;
      const { chui: kChui = 0, lung: kLung = 0, van: kVan = 0, dau: kDau = 0, dui: kDui = 0, goi: kGoi = 0, hy: kY = 0, hz: kZ = 0, day: kDay = 0, siet: kSiet = 0, rung: kRung = 0, dap: kDap = 0 } = kenh; // động tác phủ thêm (khung-chinh.mjs)
      const nhe = yen ? 0.3 : 1;
      const n = k.nhip;
      gio += dt;
      const [vx, vz] = [pl.vx ?? 0, -(pl.vz ?? 0)]; // trục Z của game ngược với three.js
      const v = Math.hypot(vx, vz);
      const lao = !!pl.dashing;
      const nhay = !cu || Math.hypot(pl.x - cu.x, pl.z - cu.z) > 2;
      if (nhay) for (const t of Object.keys(loX)) delete loX[t];
      const dv = nhay ? [0, 0] : [vx - cu.vx, vz - cu.vz];
      const lon = Math.hypot(...dv);
      if (lon > 2.5) { dv[0] *= 2.5 / lon; dv[1] *= 2.5 / lon; } // Dash bật tốc trong một khung
      const xung = (c) => dv.map((q) => q * c * nhe);

      // Đang làm việc khác thì theo dáng gốc, vào ra êm.
      const khac = viec.giu || viec.khoan || viec.keo || viec.nhat > 0 || (viec.tia ?? null) !== null || pl.mode === 'suffocating' || pl.mode === 'stunned' || (pl.stunTime ?? 0) > 0;
      const W = kep(lo(s('khac', khac ? 1 : 0), khac ? 1 : 0, 4.5, 0.95, dt), 0, 1);
      const nhanh = lao ? 1 : Math.min(1, v / 4.8);
      const tha = 1 - nhanh;
      const huong = v > 0.05 ? [vx / v, vz / v] : [0, 0];
      const day = [viec.gia?.x ?? 0, -(viec.gia?.z ?? 0)].map((q) => kep(q / 16, -1, 1));
      const ngam = [Math.sin(d.goc), Math.cos(d.goc)];
      const phanh = pl.mode === 'braking' && v > 0.3 ? 1 : 0;
      const manh = phanh ? cu?.manh || Math.min(1, v / 4.8) : 0; // theo tốc độ lúc buông
      const ham = lo(s('ham'), manh, 3, 0.7, dt); // còn dư âm một nhịp sau khi đã dừng
      const muc = cam?.muc ?? 0; // đang giơ súng
      const xoayCham = k.xoay * DO * Math.sin(gio * 0.8) * tha * nhe * (1 - muc) * (lao ? 0 : 1);

      // Bắn: thân ngả ra sau rồi về, chân văng tới trễ hơn. Trúng đòn: gập bụng, bật theo hướng đòn.
      const [giat, dau] = [[0, 0], [0, 0]];
      let gapXung = 0;
      const tia = viec.tia ?? null; // đang giữ luồng Tether: số là thanh bắt
      if (cu && !yen) {
        if (tia !== null && cu.tia === null) { giat[0] = -ngam[0] * 0.26; giat[1] = -ngam[1] * 0.26; s('siet').v += 7; } // luồng vừa bám: vai siết lại, người bị ghì lùi
        if ((viec.ban ?? 9) < cu.ban) { const g = Math.max(11, viec.sung?.BodyTiltDeg ?? 5) * DO; giat[0] = -ngam[0] * g; giat[1] = -ngam[1] * g; }
        if ((viec.dau ?? 9) < cu.dau) { const L = Math.hypot(viec.day?.x ?? 0, viec.day?.z ?? 0); if (L > 1e-6) { dau[0] = viec.day.x / L; dau[1] = -viec.day.z / L; } }
        if (lao && !cu.lao) gapXung += 5; // co người rồi duỗi thẳng
        if (phanh && !cu.phanh) gapXung += 4.5 * manh;
      }

      // Ngả của ngực, hông: vector ngang trong thế giới.
      const troi = [0.15 * Math.sin(gio * 0.71 + 0.8) * tha * nhe, 0.15 * Math.cos(gio * 0.53) * tha * nhe];
      const tuDo = [0, 1].map((i) => (lao ? huong[i] * 1.02 : huong[i] * nhanh * k.nga + day[i] * 0.2 + troi[i]));
      const gocNga = d.goc + d.huongNga;
      const cang = tia === null ? 0 : 0.1 + 0.06 * Math.sin(gio * 7.85) * nhe; // giữ luồng: căng về sau, ghì theo nhịp 0,8 giây
      const theoDang = [Math.sin(gocNga) * d.nga - ngam[0] * cang, Math.cos(gocNga) * d.nga - ngam[1] * cang];
      const dich = tuDo.map((q, i) => tron(q, theoDang[i], W) + ngam[i] * kChui);
      const f = lao ? 2.6 : 1;
      const tN = lo2('nguc', dich, [0, 1].map((i) => dv[i] * 0.22 * nhe + giat[i] * 31 + dau[i] * 3), 2 * f * n, lao ? 0.85 : 0.5, dt, 1.15);
      const tH = lo2('hong', dich.map((q) => q * 0.92), [0, 1].map((i) => -dv[i] * 0.12 * nhe + giat[i] * 9 + dau[i] * 2), 1.45 * f * n, lao ? 0.85 : 0.46, dt, 1.15);
      const gap = lo(s('gap'), 0.05 + 0.05 * tha + ham * 0.3 - (lao ? 0.1 : 0), 2.4, 0.5, dt) + kLung + 0.012 * Math.sin(gio * 2.1) * nhe;
      s('gap').v += gapXung;

      // Hướng: hông theo súng của createCam, không súng thì trễ sau ngực rồi vượt nhẹ.
      const matNguc = loGoc('matNguc', d.goc + (d.van ?? 0) + xoayCham, cam ? 7 : 4.2, 0.8, dt) + kVan;
      const hongDich = (cam?.hong ?? d.goc) + k.xoay * 1.2 * DO * Math.sin(gio * 0.8 - 0.9) * tha * nhe * (1 - muc);
      loGoc('matHong', hongDich, 2 * n, 0.52, dt);
      const lechHong = gan(loX.matHong.x - matNguc);
      if (Math.abs(lechHong) > 1.25) loX.matHong.x = matNguc + Math.sign(lechHong) * 1.25; // quay gấp thì hông bị kéo theo, không để trễ quá nửa vòng rồi lật bên
      const matHong = loX.matHong.x;
      const run = d.run + (yen ? 0 : Math.sin(gio * 71) * kRung * 0.35 * DO) + (viec.tia > 0 && !yen ? Math.sin(gio * 40) * 0.03 * viec.tia : 0);
      const qH = nghieng(...tH).multiply(quat(0, matHong, run));
      const qN = nghieng(...tN).multiply(quat(0, matNguc, run));
      x.goc.position.set(0, 0, 0);
      x.hong.quaternion.copy(qH);
      x.hong.position.set(0, cho.hong[1] - 0.5, cho.hong[2]).applyQuaternion(qH).add(V3(d.doiX ?? 0, 0.5, d.doiZ ?? 0));
      const siet = lo(s('siet'), tia === null ? 0 : 0.35, 3.2, 0.45, dt) + kSiet;
      const ghi = lo(s('ghi'), viec.khoan ? 1 : 0, 2.5, 0.95, dt);
      nhap = tron(k.nhap * tha * nhe * Math.sin(gio * 2.094), d.nang * m.cao, Math.max(W * 0.6, 1 - tha)) * (1 - 0.8 * ghi); // 3 giây một nhịp, đang ghì khoan thì gần như đứng
      x.hong.position.y += nhap / m.cao + kY;
      x.hong.position.x += ngam[0] * (kZ + (k.voi ?? 0) * ghi);
      x.hong.position.z += ngam[1] * (kZ + (k.voi ?? 0) * ghi);
      const bat = lo2('bat', [0, 0], dau.map((q) => q * 3), 2.2, 0.6, dt, 0.16); // trúng đòn: cả người bật theo hướng đòn rồi về
      x.hong.position.x += bat[0];
      x.hong.position.z += bat[1];
      x.hong.position.x -= ngam[0] * siet * 0.07;
      x.hong.position.z -= ngam[1] * siet * 0.07;

      // Cột sống: chia đều góc giữa hông và ngực, cộng gập bụng.
      const lechN = qH.clone().invert().multiply(qN);
      for (const [ten, phan] of [['song1', 0.3], ['song2', 0.36], ['song3', 0.34]]) x[ten].quaternion.identity().slerp(lechN, phan).multiply(quat(gap * phan, 0, 0));

      // Đầu: nhìn hướng ngắm, ngả ít hơn thân, trễ hơn ngực.
      const tD = lo2('dau', tN.map((q) => q * (lao ? 0.12 : 0.4)), [0, 0], 2.7, 0.5, dt, 0.8);
      const matDau = loGoc('matDau', d.goc + (d.van ?? 0) + d.dauY, 6.5, 0.75, dt);
      const qD = nghieng(...tD).multiply(quat(d.dauX * (cam ? 1 : tron(0.4, 1, W)) + gap * 0.4 + kDau, matDau, d.dauZ ?? 0));
      const ngucThat = qH.clone().multiply(x.song1.quaternion).multiply(x.song2.quaternion).multiply(x.song3.quaternion);
      const qCo = ngucThat.clone().invert().multiply(qD);
      x.co.quaternion.identity().slerp(qCo, 0.4);
      x.dau.quaternion.copy(x.co.quaternion).invert().multiply(qCo);

      // Chân: chỗ chân trôi về so với hông. Đổi vận tốc thì chân giữ đà cũ, rồi kéo theo sau.
      const w = lo2('chan', lao ? huong.map((q) => -q * 1.02) : huong.map((q, i) => (-q * nhanh * k.chan - day[i] * 0.12) * (1 - W)), [0, 1].map((i) => -dv[i] * k.vang * (1 + 0.9 * manh) * nhe - giat[i] * 11 - dau[i] * 4.5), (lao ? 3 : 1.4) * n, lao ? 0.8 : 0.38, dt, lao || ham > 0.05 ? 1.2 : 0.85);
      const [hf, hs] = [[Math.sin(matHong), Math.cos(matHong)], [Math.cos(matHong), -Math.sin(matHong)]];
      const trong = (q, h2) => q[0] * h2[0] + q[1] * h2[1];
      const [chuiH, liecH] = [trong(tH, hf), trong(tH, hs)];
      const [wf, ws] = [trong(w, hf), trong(w, hs)];
      for (const [ten, ben] of BEN) {
        const pr = ten === 'P';
        const nhip = Math.sin(gio * (pr ? 1.57 : 1.18) + (pr ? 0 : 2.2)) * 0.24 * nhe * (0.35 + 0.65 * tha) * (lao ? 0 : 1);
        const lechC = lao ? (pr ? -0.03 : 0.03) : tron(pr ? 0.06 : -0.16, pr ? -0.62 : -0.08, tha) + nhip;
        const khua = kDap * nhe * Math.sin(gio * 8.2 + (pr ? 0 : 2.4)); // hai chân khua lệch nhịp
        const goiC = lao ? 0.05 : tron(pr ? 0.42 : 0.3, pr ? 1.05 : 0.62, tha) + ham * 0.35 + Math.sin(gio * (pr ? 1.57 : 1.18) + (pr ? -0.9 : 1.3)) * 0.2 * tha * nhe;
        const chuiD = Math.cos(d.huongNga) * d.nga;
        const dui = lo(s(`dui${ten}`, -wf + lechC), tron(-wf + lechC, d[`hong${ten}`] + chuiD, W), (lao ? 5 : 3.4) * n, 0.75, dt); // góc đùi so với phương đứng, dương là ra sau
        const ong = lo(s(`ong${ten}`, dui + goiC), dui + tron(goiC, d[`goi${ten}`], W), (lao ? 4 : 1.75) * n * (pr ? 1 : 1.12), 0.5, dt);
        const chanW = lo(s(`ban${ten}`, ong + 0.5), ong + 0.5, 2.3 * n, 0.45, dt);
        const goi = kep(ong - dui, 0.04, k.gapGoi ?? 2.05);
        x[`dui${ten}`].rotation.set(kep(dui - chuiH - gap * 0.3 - kDui + khua, -2.1, 0.75), ben * 0.12, kep(ws * (pr ? 0.95 : 1.05) + liecH, -0.5, 0.5) + ben * (0.05 + 0.09 * tha), 'YXZ');
        x[`ongChan${ten}`].rotation.set(Math.min(goi + kGoi * (pr ? 1 : 0.8) + Math.max(0, khua) * 0.8, (k.gapGoi ?? 2.05) + 0.2), 0, 0);
        x[`banChan${ten}`].rotation.set(kep(chanW - ong, -0.15, 0.95), 0, 0);
        x[`muiChan${ten}`].rotation.set(kep((chanW - ong) * 0.3, -0.1, 0.35), 0, 0);
      }

      // Tay khi không khóa vào súng: trôi theo đà, trễ hơn ngực. Cầm súng thì vu-khi.mjs đặt lại sau.
      const t2 = lo2('tay', lao ? huong.map((q) => -q * 1.1) : huong.map((q) => -q * nhanh * 0.42), xung(-1.25).map((q, i) => q - giat[i] * 8 - dau[i] * 5), (lao ? 3.4 : 1.5) * n, 0.42, dt, 1.1);
      const [nf, ns] = [[Math.sin(matNguc), Math.cos(matNguc)], [Math.cos(matNguc), -Math.sin(matNguc)]];
      const theoD = cam ? 1 : W;
      const traiRanh = lo(s('traiRanh', 0), cam && VU_KHI[cam.ma]?.nghi.motTay && muc < 0.5 ? 1 : 0, 2.2, 0.95, dt); // món xách một tay thì tay trái ra giữ thăng bằng, chuyển dần cho tay khỏi văng
      const xoe = lo(s('xoe', 0.5), lao ? 0.06 : 0.34 + 0.28 * tha + ham * 0.75, 2.6, 0.6, dt);
      for (const [ten, ben] of BEN) {
        const pr = ten === 'P';
        const theoTay = pr ? theoD : tron(theoD, W, traiRanh);
        const lac = Math.sin(gio * (pr ? 1.05 : 1.22) + (pr ? 1 : 3)) * 0.1 * tha * nhe;
        const vai = -trong(t2, nf) - trong(tN, nf) - (lao ? 0 : 0.32 + 0.24 * tha) + lac;
        const khuyu = lo(s(`khuyu${ten}`, -0.6), lao ? -0.06 : -0.45 - 0.45 * tha + lac, 1.9, 0.5, dt);
        x[`baVai${ten}`].rotation.set(0, 0, ben * (0.05 * ham + 0.02 * Math.sin(gio * 2.1) * nhe + siet * 0.35 + (yen ? 0 : Math.sin(gio * 83 + (pr ? 0 : 1.7)) * kRung * DO)), 'YXZ');
        x[`baVai${ten}`].rotation.y = -ben * siet * 0.45;
        x[`canhTay${ten}`].rotation.set(tron(kep(vai, -1.5, 0.9), d[`vai${ten}`], theoTay), 0, tron(ben * xoe + trong(t2, ns) * 0.35, ben * (d.dang + d[`dang${ten}`]) - (pr ? 0 : d.vao), theoTay));
        x[`cangTay${ten}`].rotation.set(Math.min(-0.03, tron(khuyu, d[`khuyu${ten}`], theoTay)), 0, 0);
        x[`banTay${ten}`].rotation.set(cam ? 0 : 0.12 + lac, 0, cam ? 0 : -ben * 0.1);
        x[`ngon${ten}`].rotation.set(0, 0, -ben * (cam ? 1.15 : 0.3));
        x[`ngonCai${ten}`].rotation.set(cam ? -0.5 : 0, 0, 0);
      }

      doMem(T, s, m, { dy: cu ? (nhap - cu.nhap) / m.cao : 0, dv: [(dv[0] * hf[0] + dv[1] * hf[1]) / m.cao, (dv[0] * hs[0] + dv[1] * hs[1]) / m.cao], quay: cu && dt > 0 ? gan(matHong - cu.matHong) / dt : 0, dt, nhe });
      // Cụm bộ đẩy lắc trễ, tối đa 3 độ, hai bình của Jonas 5 độ.
      const l = lo2('lung', [0, 0], xung(-0.3), 3.6, 0.32, dt, (k.binh ?? 3) * DO);
      x.lung.rotation.set(trong(l, nf), 0, -trong(l, ns));

      dien?.datTay(m, { P: cam ? 0 : 1 }); // tay phải đang giữ súng thì để vu-khi.mjs khóa
      datPhu(m);
      m.goc.updateMatrixWorld(true);
      lacTreo(T, s, m, k.treo, pl, hf, dt, nhe, nhay, (ten, b, doc, ngang) => b.rotation.set(doc, 0, ngang));
      // Khung giữ súng: đi cùng ngực nhưng quay theo hướng ngắm, để nòng chỉ đúng con trỏ dù thân đang trễ.
      const { nga } = m.khop;
      nga.quaternion.copy(nghieng(...tN)).multiply(quat(0, d.goc, 0));
      nga.position.copy(m.goc.worldToLocal(x.song3.getWorldPosition(V3()))).sub(V3(cho.song3[0], cho.song3[1] - 0.5, cho.song3[2]).applyQuaternion(nga.quaternion));
      nga.position.x += ngam[0] * kDay;
      nga.position.z += ngam[1] * kDay;
      cu = { m, x: pl.x, z: pl.z, vx, vz, ban: viec.ban ?? 9, dau: viec.dau ?? 9, lao, phanh, manh, tia, nhap, matHong };
    },
  };
}
