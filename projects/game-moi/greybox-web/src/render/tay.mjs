// Tầm của đòn Scrapmaw trong phòng.
/** Cắt độ dài cho ngọn không xuyên vách: z là khung phòng, (x, z) gốc, goc radian. */
export function daiTrongPhong(dai, phong, x, z, goc) {
  if (!phong) return dai;
  const [ux, uz] = [Math.cos(goc), Math.sin(goc)];
  if (Math.abs(ux) > 1e-6) dai = Math.min(dai, ((ux > 0 ? phong.maxX : phong.minX) - x) / ux);
  if (Math.abs(uz) > 1e-6) dai = Math.min(dai, ((uz > 0 ? phong.maxZ : phong.minZ) - z) / uz);
  return dai;
}
