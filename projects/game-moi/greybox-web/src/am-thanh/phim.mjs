// GD-207: phát tiếng phim mở đầu qua bộ máy âm. Game (index.mjs) và lệnh xuất video (tools/am-thanh/phim-mp4.mjs) dùng chung.
/** keu(ma): tên tiếng trong gói. 'CAT': cắt sạch (vụ nổ). 'HET': hết phim, nhạc tắt dần vào game. Rỗng: người chơi nhảy cảnh,
 * chỉ tắt tiếng của cảnh, nhạc chạy tiếp vì một clip nhạc đi qua nhiều cảnh. */
export function createTiengPhim(may) {
  const dang = new Set();
  return {
    keu(ma) {
      if (ma && ma !== 'CAT' && ma !== 'HET') { if (may.phat(ma)) dang.add(ma); return; }
      for (const ten of dang) {
        const nhac = ten.startsWith('MUS_');
        if (!ma && nhac) continue;
        may.ngat(ten, ma === 'CAT' ? 0.015 : ma === 'HET' && nhac ? 1.2 : 0.25);
        dang.delete(ten);
      }
    },
  };
}
