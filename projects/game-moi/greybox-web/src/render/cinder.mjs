// Vẽ Station Cinder (mô tả GD-088 mục 6.3): sàn ở độ sâu L2, vật đặt sẵn, buồng, dây, vùng cổng.
// Chỉ là hình. Chỗ đứng của buồng đọc ở ctx.tow (Dev 2), cảnh đọc ở ctx.map (Dev 3).
import { profilesOf } from './lop.mjs';
import { layerColor, MAU } from './mau.mjs';
import { flat, path, screenPoly } from './khoi.mjs';

export const isCinder = (map) => map?.scene === 'cinder';

// Hình khối của vật đặt sẵn, cùng dạng với bảng GreyboxShape (dữ liệu chưa có dòng cho chúng).
export const PROP_SHAPES = {
  TowPod: { Shape: 'Box', Size: [1.4, 0.7], Height: 0.55, Color: '#E8F0FF' },
  DeadPod: { Shape: 'Box', Size: [1.4, 0.7], Height: 0.55, Color: '#565C6E' },
  Clue: { Shape: 'Box', Size: [0.5, 0.5], Height: 0.3, Color: '#F29BD0' },
  Container: { Shape: 'Box', Size: [0.8, 0.8], Height: 0.75, Color: '#C8873C' },
  BossAnchor: { Shape: 'Circle', Radius: 0.5, Height: 0.2, Color: '#C0392B' },
  QuestItem: { Shape: 'Diamond', Size: [0.6, 0.6], Height: 0.9, Color: '#7CF5C8' },
};
export const UNKNOWN_PROP = { Shape: 'Box', Size: [0.6, 0.6], Height: 0.6, Color: '#FF00FF' };
// Vật có va chạm đã nằm trong solids, chỉ lấy màu theo loại.
export const SOLID_PROP_COLOR = { EnergyCore: '#E8A33D' };

// Sàn chìa ra ngoài biên để vẫn đỡ đủ chân vách xa khi nhìn từ trên chéo xuống.
const FLOOR_MARGIN = 1.5;
const GRID = 4;

export function cinderFloor(data, params, bounds) {
  const profile = profilesOf(data, params).L2 ?? {};
  const [lo, hi] = profile.HeightRange ?? [-2.5, -1.5];
  const minX = bounds.minX - FLOOR_MARGIN;
  const maxX = bounds.maxX + FLOOR_MARGIN;
  const minZ = bounds.minZ - FLOOR_MARGIN;
  const maxZ = bounds.maxZ + FLOOR_MARGIN;
  const poly = [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]];
  const h = (lo + hi) / 2;
  return {
    h, poly, minX, maxX, minZ, maxZ,
    color: layerColor('#8C93A8', profile),
    line: layerColor('#5C6274', profile),
    // Đóng vai mặt nhận bóng, cùng dạng với một mảnh lớp sâu đã xét.
    receiver: { piece: { id: 'cinder-floor', h, variant: { poly } }, x: 0, z: 0 },
  };
}

export function drawFloor(g, cam, f) {
  path(g, screenPoly(cam, f.poly, f.h));
  g.fillStyle = f.color;
  g.fill();
  // Lưới 4 u để thấy mình đang trôi.
  g.strokeStyle = f.line;
  g.lineWidth = 2;
  g.beginPath();
  const line = (a, b) => {
    const [p, q] = screenPoly(cam, [a, b], f.h);
    g.moveTo(p[0], p[1]);
    g.lineTo(q[0], q[1]);
  };
  for (let x = Math.ceil(f.minX / GRID) * GRID; x <= f.maxX; x += GRID) line([x, f.minZ], [x, f.maxZ]);
  for (let z = Math.ceil(f.minZ / GRID) * GRID; z <= f.maxZ; z += GRID) line([f.minX, z], [f.maxX, z]);
  g.stroke();
}

// Vùng giữ E để đổi cảnh, vẽ trên mặt phẳng chơi.
export function drawPortals(g, cam, portals = []) {
  for (const p of portals) {
    const poly = [[p.minX, p.minZ], [p.maxX, p.minZ], [p.maxX, p.maxZ], [p.minX, p.maxZ]];
    // Cổng đang khóa thì xám, dòng lý do do HUD hiện khi đứng vào.
    if (p.locked) flat(g, cam, poly, 'rgba(120, 120, 130, 0.3)', '#77777F', 2);
    else flat(g, cam, poly, 'rgba(180, 120, 255, 0.3)', MAU.cinder, 2);
  }
}

// Dây từ người tới buồng đang kéo, vẽ đè lên cảnh để luôn thấy.
export function drawRope(g, cam, player, pod) {
  const a = cam.toScreen(player.x, player.z, 0.45);
  const b = cam.toScreen(pod.x, pod.z, 0.45);
  g.lineCap = 'round';
  for (const [color, width] of [[MAU.ink, 7], ['#FFD27F', 3]]) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
  }
  g.lineCap = 'butt';
}
