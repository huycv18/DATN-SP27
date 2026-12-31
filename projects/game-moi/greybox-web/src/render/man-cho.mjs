// GD-216: ra bến hay về trạm thì phủ màn splash tới khi hình quanh người chơi đã giải nén xong. main.mjs cho mô phỏng đứng
// trong lúc đó, nên cảnh GD-208 tự giữ ở đoạn cửa đóng, Oxy và Driftlife chưa chạy, không có gì mới để lưu.
import { MEO, MEO_CHAM } from '../splash.mjs';

export const IT_NHAT = 1000; // ms, tải nhanh cũng không chớp
export const YEN = 300; // ms liền không còn hình nào đang chờ mới tính là xong: cảnh mới xin hình dần qua vài khung
export const CHAM = 20000; // ms, hiện dòng mạng chậm của splash kèm nút Vào luôn
export const HAN = 180000; // ms, quá thì tự cho vào, hình về sau thay dần. Đo 3G đi ngay: gói bến về sau khoảng 2 phút
const MO = 400; // ms, khớp transition của #tai trong index.html

/** mau: bản sao #tai chụp lúc mở trang. con(tu): số việc còn chờ của những gì được xin từ lúc tu. phan(tu): phần byte gói đã về. khung(noi, nay) gọi mỗi khung hình, trả true khi đang che. */
export function createManCho({ mau, con, phan = () => null, goc = globalThis.document?.body, cua = globalThis.window, han = HAN }) {
  let truoc, tu = null, yen = null, dinh = 0, cao = 0, hen = null, bo = false;
  const tim = (lop) => mau.querySelector(lop);
  const giuPhim = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || /^F\d/.test(e.code)) return;
    e.stopImmediatePropagation();
    e.preventDefault();
  };
  const ve = (t) => {
    cao = Math.max(cao, t);
    const p = Math.floor(cao * 100);
    tim('.thanh')?.setAttribute('aria-valuenow', p);
    if (tim('.thanh i')) tim('.thanh i').style.width = `${p}%`;
    if (tim('.so')) tim('.so').textContent = `${p}%`;
  };
  const che = (nay) => {
    tu = nay;
    yen = null;
    bo = false;
    if (tim('.cham')) tim('.cham').hidden = true;
    if (tim('button')) Object.assign(tim('button'), { textContent: 'Vào luôn', onclick: () => { bo = true; } });
    dinh = cao = 0;
    ve(0);
    clearTimeout(hen);
    const ds = Object.values(goc.ownerDocument?.documentElement.classList.contains('cham') ? MEO_CHAM : MEO);
    if (tim('.meo')) tim('.meo').textContent = ds[Math.floor(Math.random() * ds.length)];
    mau.classList.remove('mo');
    mau.style.zIndex = 61; // trên lớp sáng vàng của cảnh
    goc.append(mau);
    cua.addEventListener('keydown', giuPhim, true);
  };
  const mo = () => {
    tu = null;
    ve(1);
    mau.classList.add('mo');
    hen = setTimeout(() => mau.remove(), MO);
    cua.removeEventListener('keydown', giuPhim, true);
  };
  return (noi, nay) => {
    if (tu === null && ((truoc === 'trip' && noi === 'station') || (truoc === 'station' && noi === 'trip'))) che(nay);
    truoc = noi;
    if (tu === null) return false;
    const n = con(tu);
    dinh = Math.max(dinh, n);
    // Đang tải gói thì thanh theo byte thật, phần còn lại của thanh dành cho giải nén.
    const byte = phan(tu);
    ve(byte > 0 && byte < 1 ? 0.9 * byte : Math.min(0.99, dinh ? 1 - n / dinh : (nay - tu) / IT_NHAT));
    yen = n ? null : yen ?? nay;
    if (nay - tu >= CHAM && tim('.cham')) tim('.cham').hidden = false;
    if (bo || nay - tu >= han || (nay - tu >= IT_NHAT && yen !== null && nay - yen >= YEN)) mo();
    return tu !== null;
  };
}
