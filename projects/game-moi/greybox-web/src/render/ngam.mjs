// GD-209: phao tập (hình tạm, chờ Art) và đường ngắm, dấu đích. Nét mực có viền, không nét đứt.
import { MAU as UI, MAU_HUD as H } from '../ui/mau.mjs';
import { ngam, words } from './bat.mjs';
import { giamChuyenDong, giamNhapNhay } from '../data/cai-dat.mjs';
import { PX_U } from '../core/camera.mjs';

const itNhay = () => giamChuyenDong() || giamNhapNhay();

export function vePhao(g, cam, p, time) {
  const k = PX_U * cam.scale() * p.radius;
  const q = cam.toScreen(p.x, p.z, 0.55 + (itNhay() ? 0 : Math.sin(time * 2) * 0.08));
  g.save();
  g.translate(q.x, q.y);
  g.lineJoin = 'round';
  g.strokeStyle = H.lot;
  g.lineWidth = 7;
  const khoi = (diem, mau) => {
    g.beginPath();
    diem.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * k, y * k));
    g.closePath();
    g.stroke();
    g.fillStyle = mau;
    g.fill();
  };
  khoi([[-0.12, -0.6], [0.12, -0.6], [0.12, -1.15], [-0.12, -1.15]], UI.chuPhu); // cần đèn
  khoi([[-0.8, 0], [-0.4, -0.65], [0.4, -0.65], [0.8, 0], [0.4, 0.65], [-0.4, 0.65]], UI.chuPhu); // thân
  khoi([[-0.8, -0.12], [0.8, -0.12], [0.8, 0.2], [-0.8, 0.2]], UI.amber); // đai
  khoi([[-0.22, -1.1], [0, -1.42], [0.22, -1.1]], itNhay() || (time * 1.2) % 1 < 0.6 ? UI.amber : UI.chuPhu); // đèn hỏng chớp
  g.restore();
}

function net(g, a, b, mau, rong) {
  g.lineCap = 'round';
  for (const [c, w] of [[H.lot, rong + 7], [mau, rong]]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  }
  g.lineCap = 'butt';
}

// Phao vỡ: sáu mảnh văng ra trong nửa giây.
function vePhaoVo(g, cam, ctx) {
  const vo = ctx.gear?.phaoVo;
  const t = vo ? (ctx.gear.tick - vo.tick) / 25 : 1;
  if (t >= 1) return;
  const q = cam.toScreen(vo.x, vo.z, 0.55);
  const k = PX_U * cam.scale() * 0.6;
  g.globalAlpha = 1 - t;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const d = k * (0.3 + (itNhay() ? 0.6 : t * 2));
    net(g, { x: q.x + Math.cos(a) * d, y: q.y + Math.sin(a) * d }, { x: q.x + Math.cos(a) * (d + k * 0.4), y: q.y + Math.sin(a) * (d + k * 0.4) }, i % 2 ? UI.amber : UI.chuPhu, 9);
  }
  g.globalAlpha = 1;
}

export function veNgam(g, cam, ctx, pl) {
  vePhaoVo(g, cam, ctx);
  const n = ctx.gear?.ngam;
  const cham = ctx.chamPhai; // chạm cần phải mà chưa kéo: vòng tầm
  if (!pl || (!n && !cham)) return;
  if (!n) {
    if (!cham.tam) return;
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const q = cam.toScreen(pl.x + Math.cos(a) * cham.tam, pl.z + Math.sin(a) * cham.tam, 0.55);
      g[i ? 'lineTo' : 'moveTo'](q.x, q.y);
    }
    for (const [c, w] of [[H.lot, 13], [UI.amber, 6]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
    return;
  }
  const trung = n.kieu === 'trung';
  const dich = n.x === undefined ? null : cam.toScreen(n.x, n.z, 0.55);
  if (!ctx.input.chuot) {
    const len = trung ? Math.hypot(n.x - pl.x, n.z - pl.z) - n.r : n.len;
    const tai = (d) => cam.toScreen(pl.x + n.ux * d, pl.z + n.uz * d, 0.55);
    const [a, b] = [tai(0.7), tai(Math.max(0.7, len))];
    g.globalAlpha = trung ? 1 : 0.55;
    const mau = n.kieu === 'het' ? UI.chuPhu : UI.amber;
    net(g, a, b, mau, trung ? 11 : 7);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [vx, vy] = [(-(b.y - a.y) / d) * 18, ((b.x - a.x) / d) * 18];
    if (n.kieu === 'truot') net(g, { x: b.x - vx, y: b.y - vy }, { x: b.x + vx, y: b.y + vy }, mau, 5);
    if (n.kieu === 'chan') for (const s of [1, -1]) net(g, { x: b.x - 14, y: b.y - 14 * s }, { x: b.x + 14, y: b.y + 14 * s }, UI.amber, 6);
    g.globalAlpha = 1;
    const chu = n.kieu === 'het' ? 'Hết đạn' : n.kieu === 'xa' ? 'Xa quá' : null;
    if (chu) {
      const o = tai(Math.min(len, 2.2)); // gần người: đích có thể nằm dưới ô HUD
      words(g, chu, o.x, o.y - 30, H.chu, 30);
    }
  }
  if (dich && n.kieu !== 'het') {
    g.globalAlpha = trung && n.hoi ? 0.45 : 1; // đang hồi thì nhạt
    ngam(g, dich.x, dich.y, Math.max(26, n.r * PX_U * cam.scale()) + 14, trung ? UI.amber : UI.chuPhu, 20);
    g.globalAlpha = 1;
  }
}
