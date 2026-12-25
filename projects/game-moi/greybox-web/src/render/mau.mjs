// Màu khối theo mô tả GD-088 mục 3, và phép đổi màu cho lớp sâu (tính sẵn, không dùng ctx.filter).
export const MAU = {
  // Nền và khối lớp sâu theo họ chàm (art/projects/the-novent/style-guide.md mục 3).
  sky: '#121236', star: '#565A80', ink: '#18181C', deepWreck: '#4E5A8A', deepRock: '#364272',
  dust: '#AEB6DC', // bụi trôi và hơi vòi đẩy
  streak: '#6E78B4', // vệt bụi quanh viền map, tông chàm (Art 2026-12-24)
  gas: '205, 235, 255', // khí của Ống xì
  bellyRoof: '#465273', // nóc Bụng Tàu, cùng tông mặt trên của thân tàu
  pocketPass: '#FFFFFF', pocketLife: '#6FA8FF', pocketLoot: '#FFF2C4', // đèn miệng ngách: đường tắt, ổ Driftlife, có đồ. Oxygen Cache dùng màu cache
  silhouette: '#5A68A6', wreckLamp: '#D98A2B', // mốc nhìn: hổ phách tối, không trùng màu node hay viền tương tác

  Wreck: '#8A8A9A', Asteroid: '#96877A', Hull: '#4A5A6A', Shatterline: '#5A4A3A',
  Door: '#B478FF', CinderWall: '#A0A8BA', CinderProp: '#C8873C', unknown: '#FF00FF',
  player: '#FFFFFF', nodeShard: '#C9C2DC', corridorLight: '170, 214, 255', buoy: '#FFD9A0',
  node: '#F0D23C', creature: '#8C9AB8', beacon: '#50DCFF', cache: '#5AE68C', cinder: '#B478FF',
  H01: '#FF8C28', H02: '#FFE65A', H03: '#3C96B4',
};

export const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
export const rgbToHex = (rgb) => `#${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;
export const shade = (hex, k) => rgbToHex(hexToRgb(hex).map((v) => v * k));
export const mix = (a, b, t) => {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex(x.map((v, i) => v + (y[i] - v) * t));
};
const luma = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// Màu của một lớp: bão hòa %, độ sáng tối đa % so với khối L1, sương % về màu trời.
// Nhân theo trần sáng (không chỉ cắt ngọn) để lớp nền luôn tối hơn hẳn thứ chạm được.
export function layerColor(hex, profile) {
  const rgb = hexToRgb(hex);
  const gray = luma(rgb);
  const sat = (profile.Saturation ?? 100) / 100;
  const light = (profile.BrightnessCap ?? 100) / 100;
  const out = rgb.map((v) => (gray + (v - gray) * sat) * light);
  return mix(rgbToHex(out), MAU.sky, (profile.Fog ?? 0) / 100);
}
