// GD-207: phát tiếng phim mở đầu qua bộ máy âm. Game (index.mjs) và lệnh xuất video (tools/am-thanh/phim-mp4.mjs) dùng chung.
/** keu(ma): tên tiếng trong gói, 'CAT' cắt sạch, rỗng thì tắt êm (người chơi nhảy cảnh, hết phim). */
export function createTiengPhim(may) {
  const lap = new Set(), mot = new Set();
  const tatLap = (giu, tau) => { for (const ten of lap) if (!giu || !ten.endsWith(giu)) { may.lap(ten, 0, { tau }); lap.delete(ten); } };
  const ngat = (tau) => { tatLap(null, tau); for (const ten of mot) may.ngat(ten, tau); mot.clear(); };
  return {
    keu(ma) {
      if (!ma || ma === 'CAT') return ngat(ma ? 0.015 : 0.25);
      tatLap(ma.slice(ma.lastIndexOf('_')), 0.2);
      if (/^(MUS|NEN)_/.test(ma)) { may.lap(ma, 1, { tau: 0.2 }); if (may.co(ma)) lap.add(ma); }
      else if (may.phat(ma)) mot.add(ma);
    },
  };
}
