// GD-184: lớp phủ lúc chạy cảnh quay. Ẩn giao diện, máy tính thêm hai dải đen 9%, cú chạm hay phím mới thì bỏ qua.
// Cần và nút chạm (.dt) nằm ngoài gốc giao diện nên ẩn riêng, và không cho chúng nhận chạm để cú chạm rơi vào lớp bỏ qua.
const KIEU = `.ui-goc.phim>:not(.ui-phim){visibility:hidden}
body.phim>.dt{opacity:0}body.phim>.dt,body.phim>.dt *{pointer-events:none!important}
.ui-phim{position:absolute;inset:0;pointer-events:auto;touch-action:none;z-index:50}
.ui-phim i{position:absolute;left:0;right:0;height:9%;background:var(--ui-den)}
.ui-phim i:first-child{top:0}.ui-phim i:last-child{bottom:0}`;

/** goc: gốc giao diện. boQua(): người chơi vừa bấm mới. cham: màn chạm đã dẹt nên không thêm dải đen. Trả hàm gọi mỗi khung: co đang chạy cảnh không. */
export function createLopPhim(goc, { boQua, cham = () => false, cua = globalThis }) {
  let lop = null;
  const phim = (e) => { if (!lop || e.repeat) return; e.preventDefault(); e.stopPropagation(); boQua(); };
  return (co) => {
    if (co === !!lop) return;
    goc.classList.toggle('phim', co);
    goc.ownerDocument.body.classList.toggle('phim', co);
    if (!co) { lop.remove(); lop = null; cua.removeEventListener('keydown', phim, true); return; }
    const d = goc.ownerDocument;
    if (!d.getElementById('kieu-phim')) d.head.append(Object.assign(d.createElement('style'), { id: 'kieu-phim', textContent: KIEU }));
    lop = Object.assign(d.createElement('div'), { className: 'ui-phim' });
    if (!cham()) lop.append(d.createElement('i'), d.createElement('i'));
    lop.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); boQua(); });
    goc.append(lop);
    cua.addEventListener('keydown', phim, true);
  };
}
