// GD-210: khoang sáng đèn trở lại khi sửa xong, thay hai vòng sóng của 'room:repaired'. Cách nối ở README.md, mục "Sửa xong khoang".
export const GIAY = 1.4; // cả hiệu ứng
const QUET = 0.85; // giây, vệt sáng đi từ cửa tới vách xa
const muot = (t) => 1 - (1 - t) ** 2;

/** Cửa của phòng: giữa cạnh gần tâm Trung tâm nhất. dinh, hub: [[x, z], ...] từ nocPhong(). */
export function cuaPhong(dinh, hub) {
  const tb = (ds) => [0, 1].map((i) => ds.reduce((s, p) => s + p[i], 0) / ds.length);
  const o = tb(hub);
  return dinh.map((p, i) => tb([p, dinh[(i + 1) % dinh.length]])).sort((a, b) => Math.hypot(a[0] - o[0], a[1] - o[1]) - Math.hypot(b[0] - o[0], b[1] - o[1]))[0];
}

/** Giây vệt sáng tới điểm (x, z). Dùng chung cho đèn, mép vách và hạt bụi nên mọi thứ sáng đúng lúc vệt đi qua. */
export function lucToi(dinh, cua, x, z) {
  const { u, dai } = truc(dinh, cua);
  return QUET * (1 - Math.sqrt(1 - Math.max(0, Math.min(1, u(x, z) / dai))));
}

function truc(dinh, cua) {
  const [tx, tz] = [0, 1].map((i) => dinh.reduce((s, p) => s + p[i], 0) / dinh.length - cua[i]);
  const L = Math.hypot(tx, tz) || 1;
  const [dx, dz] = [tx / L, tz / L];
  const u = (x, z) => (x - cua[0]) * dx + (z - cua[1]) * dz;
  return { dx, dz, u, dai: Math.max(...dinh.map(([x, z]) => u(x, z))) };
}

/** Vẽ sau lớp tối (anhSang.phu), trước người. t: giây từ lúc sửa xong. yen: giảm chuyển động. */
export function veSangPhong(g, cam, { dinh, cua }, t, yen = false) {
  if (t < 0 || t >= GIAY) return;
  const { dx, dz, dai } = truc(dinh, cua);
  const [o, a, b] = [[0, 0], [dx, dz], [-dz, dx]].map(([x, z]) => cam.toScreen(cua[0] + x, cua[1] + z, 0));
  const tb = [0, 1].map((i) => dinh.reduce((s, p) => s + p[i], 0) / dinh.length);
  const tan = Math.min(1, (GIAY - t) / 0.6);
  const d = yen ? dai / 2 : muot(Math.min(1, t / QUET)) * dai; // tâm vũng sáng
  const r = Math.min(4.2, yen ? dai * 0.95 : dai * (0.5 + 0.35 * Math.min(1, t / QUET))); // vào sâu thì tỏa rộng ra, phòng lớn như Cảng cũng không quá 4,2 u
  const manh = yen ? 0.55 * Math.sin((Math.PI * t) / GIAY) : 0.8 * Math.min(1, t / 0.12) * tan;
  g.save();
  g.beginPath(); // sàn và phần vách trên sàn, để sáng không tràn ra ngoài phòng
  for (const h of [0, 0.9, 1.8]) { dinh.forEach(([x, z], i) => { const p = cam.toScreen(tb[0] + (x - tb[0]) * 0.95, tb[1] + (z - tb[1]) * 0.95, h); g[i ? 'lineTo' : 'moveTo'](p.x, p.y); }); g.closePath(); }
  g.clip();
  g.transform(a.x - o.x, a.y - o.y, b.x - o.x, b.y - o.y, o.x, o.y); // từ đây tính bằng u: x là đi sâu vào phòng, y là ngang
  g.globalCompositeOperation = 'color-dodge'; // chỗ tối vẫn tối, chỗ sáng bừng lên: giống đèn rọi, không đục như lớp phủ. Màu không được có kênh 255: kênh đó cháy hết cỡ, chỗ tối thành đỏ
  const n = g.createRadialGradient(d, 0, 0, d, 0, r);
  for (const c of [0, 0.25, 0.5, 0.75, 1]) n.addColorStop(c, `rgba(180,168,92,${(manh * (1 - c * c) ** 2).toFixed(3)})`); // vật cảnh
  g.fillStyle = n;
  g.fillRect(d - r, -r, r * 2, r * 2);
  g.restore();
  if (yen) return;
  // Hạt bụi lóe khi vệt đi qua: sao bốn cánh, bay lên một chút rồi tắt.
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const [r1, r2, r3] = [(i * 0.618 + 0.2) % 1, (i * 0.755 + 0.4) % 1, (i * 0.37 + 0.1) % 1];
    const [k, m] = [Math.floor(r1 * dinh.length), 0.2 + 0.6 * r2];
    const [x, z] = [0, 1].map((j) => tb[j] + (dinh[k][j] - tb[j]) * m);
    const q = (t - lucToi(dinh, cua, x, z)) / (0.35 + 0.2 * r3);
    if (q <= 0 || q >= 1) continue;
    const p = cam.toScreen(x, z, 0.3 + 0.7 * r3 + 0.25 * q);
    const c = (9 + 9 * r3) * Math.sin(Math.PI * q ** 0.6) * Math.max(0.8, cam.scale());
    g.fillStyle = 'rgba(255,236,200,0.95)'; // vật cảnh
    g.beginPath();
    for (let j = 0; j < 8; j++) { const [w, l] = [(j * Math.PI) / 4, j % 2 ? c * 0.2 : c]; g.lineTo(p.x + Math.cos(w) * l, p.y + Math.sin(w) * l); }
    g.fill();
  }
  g.restore();
}
