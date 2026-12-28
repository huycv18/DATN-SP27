// Người chơi đang làm gì, để chọn dáng (đợt 26, phần D). Chỉ đọc ctx mỗi khung vẽ, không đổi mô phỏng.
const CAT = new Set(['TOL-605', 'TOL-606']);
const NHAT = 0.35; // giây với tay sau khi nhặt được hay trao hàng

export function createViec(ctx) {
  const luc = { ban: -9, dau: -9, nhat: -9, dua: -9, mo: -9, va: -9, qua: -9, hetDan: -9, khoan: -9, thoi: -9, dung: 0 }; // giờ vẽ của lần gần nhất
  let gio = 0;
  let day = { x: 0, z: 0 }; // hướng bị đẩy của đòn vừa trúng
  let sung = null; // dòng RecoilProfile của súng vừa bắn
  let cu = { kg: 0, tay: null, choang: 0, vx: 0, vz: 0, time: null };
  const gia = { x: 0, z: 0 };
  ctx.events?.on('gear:shot', ({ id } = {}) => { luc.ban = gio; sung = ctx.c1?.RecoilProfile?.find((r) => r.RecoilProfileID === id) ?? null; });
  for (const [ten, f] of Object.entries({
    'tram:mo': () => { luc.mo = gio; }, // bấm máy ở trạm
    'trade:served': () => { luc.dua = gio; }, // giao hàng cho tàu
    'player:collide': () => { if (Math.hypot(cu.vx, cu.vz) > 2) luc.va = gio; },
    'trip:start': () => { luc.qua = gio; }, // vừa ra khỏi cửa khí
    'scene:changed': () => { luc.qua = gio; },
    'gear:note': ({ text } = {}) => { if (text === 'hết đạn') luc.hetDan = gio; },
  })) ctx.events?.on(ten, f);
  ctx.events?.on('creature:hit', (h = {}) => {
    if (!(h.oxyLoss > 0) || ctx.player?.invulnerable) return;
    luc.dau = gio;
    day = { x: h.pushX ?? 0, z: h.pushZ ?? 0 };
  });
  /** pl là người đang vẽ, cang: đang ở màn cảng. */
  return (pl, time, cang = false) => {
    const dt = cu.time === null ? 0 : time - cu.time;
    gio = time;
    if (dt < 0) for (const k of Object.keys(luc)) luc[k] = k === 'dung' ? time : -9; // giờ quay về 0: chuyến mới
    const gear = cang ? null : ctx.gear;
    const ma = gear?.slots?.[gear.active] ?? null;
    const kg = cang ? 0 : ctx.cargo?.kg ?? 0;
    const tay = cang ? ctx.trade?.hand ?? null : null;
    if (kg > cu.kg + 1e-6 || (cang && tay !== cu.tay)) luc.nhat = time;
    if (cang && !tay && cu.tay && time - luc.dua > 0.2) luc.dua = time; // đặt lại lên quầy, cất kho cũng là đưa ra
    const choang = pl.stunTime ?? 0;
    if (choang > cu.choang + 1e-6) { luc.dau = time; day = { x: pl.forceX ?? 0, z: pl.forceZ ?? 0 }; }
    // Gia tốc làm mượt trong khoảng 0,1 giây. Nhảy chỗ thì bỏ.
    if (dt > 0 && dt < 0.25) {
      const k = 1 - Math.exp(-10 * dt);
      for (const [t, v] of [['x', 'vx'], ['z', 'vz']]) gia[t] += (Math.max(-30, Math.min(30, ((pl[v] ?? 0) - cu[v]) / dt)) - gia[t]) * k;
    }
    const viecGiu = cang ? ctx.trade?.hold : pl.hold;
    const giu = viecGiu?.type ?? null;
    const keoTia = gear?.beam && gear.beam.state !== 'idle' ? gear.beam.progress : null;
    const khoan = gear?.mining?.nodeId ? (CAT.has(ma) ? 'cat' : 'khoan') : null;
    if (khoan && !cu.khoan) luc.khoan = time;
    if (!khoan && cu.khoan) luc.thoi = time;
    const ranh = !giu && keoTia === null && !khoan && !pl.aiming && Math.hypot(pl.vx ?? 0, pl.vz ?? 0) < 0.3 && time - luc.ban > 1 && time - luc.dau > 1;
    if (!ranh) luc.dung = time;
    cu = { khoan, kg, tay, choang, vx: pl.vx ?? 0, vz: pl.vz ?? 0, time };
    return {
      gia, giu, khoan, sung, day,
      tia: keoTia, // 0 đến 1 theo thanh bắt, null là không giữ con nào
      keo: !cang && !!ctx.tow?.attachedId,
      nhat: Math.max(0, 1 - (time - luc.nhat) / NHAT),
      ban: time - luc.ban, dau: time - luc.dau, // giây đã qua
      dung: time - luc.dung, // giây đứng yên không làm gì
      // Cho bản có xương (khung-chinh.mjs): giây đã qua từ lúc lấy, đưa, bấm máy, va vách, qua cửa khí, bóp cò mà hết đạn.
      lay: time - luc.nhat, dua: time - luc.dua, mo: time - luc.mo, va: time - luc.va, qua: time - luc.qua, hetDan: time - luc.hetDan,
      phan: viecGiu ? viecGiu.progress ?? (viecGiu.duration ? viecGiu.ticks / viecGiu.duration : 0) : 0, // giữ phím được bao nhiêu phần
      noi: cang && !!ctx.game?.flags?.canh?.length, // đang mở hộp thoại
      cua: ma === 'TOL-606',
      khoanTu: time - luc.khoan, thoi: time - luc.thoi, // từ lúc bắt đầu khoan hay cắt, từ lúc xong hay nhả
    };
  };
}
