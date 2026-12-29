// Bóng theo hình đang vẽ (GD-173, bật bằng ?bong=1): tô đặc hình, nướng ở cỡ nhỏ cho mép mềm, rồi ép dẹt và xô theo hướng sáng.
export const MAU_BONG = '#08081E'; // vật cảnh

/** Người đứng thẳng: tấm { anh, canh } vừa vẽ, điểm đặt là chân. */
export function bongNguoi(hinh, cam, pl) {
  if (!hinh) return null;
  const lech = cam.toScreen(pl.x, pl.z, 0).y - cam.toScreen(pl.x, pl.z, 0.5).y; // tâm tấm ở cao 0,5 u
  return { anh: hinh.anh, w: hinh.canh, h: hinh.canh, ax: 0.5, ay: 0.54 + lech / hinh.canh }; // 0.04: gót nằm dưới điểm đất
}

export function createBongHinh(makeCanvas) {
  const kho = new Map(); // khóa -> canvas nhỏ của một vật
  /** o: { anh, w, h: cỡ trên màn của g, ax, ay: điểm đặt trong hình 0..1, lat, bay: vật bơi nhìn từ trên }. (hx, hy): hướng sáng đi trên màn. */
  return (g, khoa, o, x, y, [hx, hy], { to = 1, dam, nhoe = 3 }) => {
    const [w, h] = [o.w * to, o.h * to];
    const tw = Math.max(8, Math.round(Math.min(o.bay ? 144 : 128, w / (1 + nhoe / 3))));
    const th = Math.max(6, Math.round((tw * h) / w));
    if (kho.size > 32 && !kho.has(khoa)) kho.clear();
    let tam = kho.get(khoa);
    if (!tam) kho.set(khoa, (tam = { cv: makeCanvas(tw + 2, th + 2), to: makeCanvas(2 * tw + 4, 2 * th + 4), luot: 0 }));
    const { cv } = tam;
    // Giá nằm ở lúc nướng: vài lượt mới nướng lại, bóng trễ vài khung mắt không thấy. Cùng cỡ thì xóa, không cấp lại tấm.
    if (tam.luot++ % (o.bay ? 8 : 6) === 0 || tam.anh !== o.anh || Math.abs(cv.width - 2 - tw) > 2) {
      tam.anh = o.anh;
      const c = cv.getContext('2d');
      if (Math.abs(cv.width - 2 - tw) > 2) Object.assign(cv, { width: tw + 2, height: th + 2 });
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, cv.width, cv.height);
      c.drawImage(o.anh, 1, 1, cv.width - 2, cv.height - 2);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = MAU_BONG;
      c.fillRect(0, 0, cv.width, cv.height);
      // Phóng mịn một lần ở đây: dán lên khung thì tắt làm mịn (mịn tốn gấp 5, 4,3 so với 0,8 ms ba bóng, CPU chậm 4 lần).
      if (tam.to.width !== 2 * cv.width) Object.assign(tam.to, { width: 2 * cv.width, height: 2 * cv.height });
      const d = tam.to.getContext('2d');
      d.clearRect(0, 0, tam.to.width, tam.to.height);
      d.drawImage(cv, 0, 0, tam.to.width, tam.to.height);
    }
    const n = Math.hypot(hx, hy) || 1;
    const [dai, det] = o.bay ? [0.35, 0.55] : [0.85, 0.55]; // người đứng đổ ngắn cho thân bóng gần chân; det: nắng đi ngang màn thì bóng vẫn còn bề dày
    const d = -(hy / n) * dai;
    g.save();
    g.translate(x, y);
    g.transform(1, 0, (-hx / n) * dai, hy > 0 ? Math.min(d, -det) : Math.max(d, det), 0, 0);
    if (o.lat) g.scale(-1, 1);
    g.globalAlpha *= dam;
    g.imageSmoothingEnabled = false;
    const [vx, vy] = [w / (cv.width - 2), h / (cv.height - 2)]; // viền 1 px của tấm nhỏ
    g.drawImage(tam.to, -o.ax * w - vx, -o.ay * h - vy, w + 2 * vx, h + 2 * vy);
    g.restore();
  };
}
