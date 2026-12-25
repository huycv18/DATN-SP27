/** Việc nặng viết bằng function*, mỗi yield là một chỗ nghỉ. tiep() làm một lát, trả true khi còn. het() làm nốt rồi trả kết quả. */
export function tungPhan(viec) {
  let xong = null;
  const tiep = () => {
    if (!xong) { const b = viec.next(); if (b.done) xong = { kq: b.value }; }
    return !xong;
  };
  return { tiep, het() { while (tiep()); return xong.kq; } };
}
