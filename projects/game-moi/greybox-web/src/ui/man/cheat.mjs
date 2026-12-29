// Nút Cheat, chữ "Ván cheat", phím F7 và bảng cheat (GD-159). Chỉ được nạp khi Cài đặt bật Bảng cheat.
// Bảng vẽ trên lớp giao diện chung (tools/index.mjs hỏi man() mỗi lần vẽ). Luật giữ ván ở tools/cheat.mjs.
import { el, man as manPc, panel, nut, tab, xacNhan } from '../bo.mjs';
import { laDtMay, dungCheat } from '../man-dt.mjs';
import { bienCss, PHONG } from '../mau.mjs';
import { bangCheat } from '../../data/cai-dat.mjs';
import { cacThe, cheat, nhay, traVanThat, giuVanCheat, dangGiu, giuCongTac, noiMotPhat, dichToi } from '../../tools/cheat.mjs';
import { MAU } from '../../tools/cheat-mau.mjs';

const HOI = {
  ve: { ten: 'Về ván thật?', heQua: 'Mọi thay đổi từ lúc bắt đầu cheat sẽ mất.', dongY: 'Về ván thật' },
  giu: { ten: 'Giữ ván cheat?', heQua: 'Ván thật đang giữ sẽ bị bỏ, không lấy lại được.', dongY: 'Giữ ván cheat' },
};
const KIEU = `.cheat-nut,.cheat-van{${bienCss()};position:fixed;z-index:31}
.cheat-nut{min-width:56px;height:48px;padding:0 8px;border:2px solid var(--ui-amber);border-radius:12px;background:var(--ui-phu-toi);color:var(--ui-chu);font:700 14px ${PHONG};touch-action:manipulation}
.cheat-nut.thap{border:0;background:none;padding:0 0 16px}
.cheat-nut.thap::before{content:'';position:absolute;inset:0 0 16px;z-index:-1;border:2px solid var(--ui-amber);border-radius:10px;background:var(--ui-phu-toi)}
.cheat-van{transform:translateX(-50%);pointer-events:none;padding:2px 10px;border-radius:8px;background:var(--ui-amber);color:var(--ui-muc);font:800 12px ${PHONG}}
.cheat-nut[hidden],.cheat-van[hidden]{display:none}
.ui-man-lop .dt-man .giua.cheat-luoi{bottom:calc(var(--mb) + 72px)}
.ui-man-lop .dt-man .cheat-luoi .cheat{position:relative;flex:1 1 150px;max-width:220px;height:48px;flex-direction:column}
.ui-man-lop .dt-man .cheat small{font-size:11px;line-height:13px;opacity:.75}
.ui-man-lop .dt-man .cheat:disabled{opacity:.55}
.ui-man-lop .dt-man .cheat-tin{position:static;width:100%;text-align:center;font-weight:800;font-size:16px;color:var(--ui-chu)}
.ui-man-lop .dt-man .cot button.cheat{position:relative;width:200px;height:48px;margin-top:10px}
.ui-cheat .ui-luoi{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}`;

/** viec: { ve(), veMoDau(), choiTiep() } của trang. duoc(): đang ở chỗ hiện được nút. dung(mo): tạm dừng hay chạy lại. */
export function moCheat({ ctx, trang, viec, luu, khung, duoc, dung }) {
  let the = 'tien'; let chon = 0; let hoi = null; let loi = null;
  let bat = {}; // công tắc lúc bay, không lưu: tải lại trang là tắt
  noiMotPhat(ctx, () => bat);
  trang.batCheat = () => bat; // bản đồ hỏi công tắc dịch chuyển (GD-171)
  trang.dichToi = (diem) => dichToi(ctx, diem);
  setInterval(() => {
    if (!bangCheat() || (ctx.game && !ctx.game.flags.cheat)) bat = {}; // ván thật không bao giờ dính công tắc
    giuCongTac(ctx, bat);
  }, 100);
  const ve = () => viec.ve();
  const dong = () => { trang.cheat = null; hoi = null; loi = null; dung(); ve(); };
  const mo = () => {
    if (!bangCheat() || !ctx.game || trang.cheat || !duoc()) return;
    trang.cheat = { mo: moHinh, dung: veBang };
    dung(); ve();
  };
  const van = { roi: () => viec.veMoDau(), vao: () => viec.choiTiep() };
  const xong = (r, dongBang) => {
    loi = r.ok ? null : r.lyDo;
    if (r.ok && dongBang) { dong(); return; }
    ve();
  };

  function moHinh() {
    const ds = cacThe(ctx, chon, bat);
    return { the, loi, hoi: hoi && HOI[hoi], giu: dangGiu(luu), cacThe: ds.map(({ id, ten }) => ({ id, ten })), nut: ds.find((t) => t.id === the).nut };
  }
  // Tra lại nút lúc bấm: ván đổi thì phép sửa theo ván mới.
  function bam(id) {
    const n = cacThe(ctx, chon, bat).flatMap((t) => t.nut).find((x) => x.id === id);
    if (!n || n.lyDo) return;
    if (n.buoc) { chon += n.buoc; ve(); return; }
    if (n.moc) {
      trang.cheat = null; dung();
      const r = nhay(ctx, luu, MAU[n.moc], van);
      if (!r.ok) { trang.cheat = { mo: moHinh, dung: veBang }; dung(); }
      xong(r);
      return;
    }
    xong(cheat(ctx, luu, n.sua), n.dong);
  }
  function dongY() {
    const viecHoi = hoi; hoi = null;
    if (viecHoi === 'giu') { giuVanCheat(luu); ve(); return; }
    trang.cheat = null; dung();
    van.roi(); // rời ván cheat trước: giữa chuyến thì game tự ghi ván cheat
    const r = traVanThat(ctx, luu);
    if (r.ok) { van.vao(); return; }
    viec.bao?.(r.lyDo, 'thieu');
  }
  const lam = {
    bam, dong,
    the: (id) => { the = id; ve(); },
    ve: () => { hoi = 've'; ve(); },
    giu: () => { hoi = 'giu'; ve(); },
    quay: () => { hoi = null; ve(); },
    dongY,
  };

  function veBang(m) {
    if (laDtMay()) return dungCheat(m, lam);
    const giu = m.giu ? [nut({ chu: 'Về ván thật', lam: lam.ve }), nut({ chu: 'Giữ ván cheat', lam: lam.giu })] : [];
    const goc = manPc({
      ten: 'Cheat',
      phu: m.loi ?? (m.giu ? 'Ván thật đang giữ' : 'Cheat đầu tiên sẽ giữ lại ván thật trước khi sửa'),
      phai: [...giu, nut({ chu: 'Đóng', phim: 'Esc', lui: true, lam: dong })],
      than: panel({
        khoa: `cheat:${m.the}`,
        con: [tab(m.cacThe.map((t) => ({ ten: t.ten, chon: m.the === t.id, lam: () => lam.the(t.id) }))),
          el('div', 'ui-luoi', m.nut.map((n) => (n.tin ? el('div', 'ui-muc', n.chu) : nut({ chu: n.chu, khoa: n.id, tat: !!n.lyDo, lyDo: n.lyDo, lam: () => bam(n.id) }))))],
      }),
    });
    goc.classList.add('ui-cheat');
    if (m.hoi) goc.append(xacNhan({ ten: m.hoi.ten, heQua: [m.hoi.heQua], dongY: { chu: m.hoi.dongY, lam: dongY }, quayLai: { lam: lam.quay } }));
    return goc;
  }

  // Nút đứng cạnh ô Tally (ở trạm), cạnh nút tạm dừng (đang bay, ở cảng), không có thì ở góc trên phải.
  const nutMo = el('button', 'cheat-nut', 'Cheat');
  nutMo.type = 'button';
  nutMo.addEventListener('pointerup', mo);
  nutMo.addEventListener('click', (e) => { if (!e.detail) mo(); });
  const chuVan = el('div', 'cheat-van', 'Ván cheat');
  document.head.append(el('style', null, KIEU));
  document.body.append(nutMo, chuVan);
  const thay = (s) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect()).find((r) => r.width > 0);
  const dat = () => {
    const bat = bangCheat() && !!ctx.game;
    nutMo.hidden = !bat || !!trang.cheat || !duoc();
    chuVan.hidden = !bat || !!trang.cheat || !dangGiu(luu); // bảng đang mở thì đã ghi ở cột phải
    if (!bat) return;
    const k = khung.getBoundingClientRect();
    chuVan.style.left = `${k.left + k.width / 2}px`;
    chuVan.style.top = `${k.top + 2}px`;
    // Hàng ô Tally thấp hơn 48 px (dưới nó là khung nhiệm vụ): vẽ nút cao 32, vùng chạm vẫn 48.
    const tally = ctx.game.where === 'station' ? thay('.ui-tram .ui-dam') : null;
    nutMo.classList.toggle('thap', !!tally);
    if (tally) {
      nutMo.style.left = `${tally.left - nutMo.offsetWidth - 8}px`;
      nutMo.style.top = `${tally.top + tally.height / 2 - 16}px`;
      return;
    }
    const canh = thay('.dt .dung');
    const duoi = canh && ctx.game.where === 'port'; // trong phiên bán, ô Tally nằm ngay trái nút tạm dừng
    nutMo.style.left = `${duoi ? canh.right - nutMo.offsetWidth : canh ? canh.left - nutMo.offsetWidth - 10 : k.right - nutMo.offsetWidth - 10}px`;
    nutMo.style.top = `${duoi ? canh.bottom + 8 : canh ? canh.top + (canh.height - 48) / 2 : k.top + 10}px`;
  };
  setInterval(dat, 200);
  dat();
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'F7' || !bangCheat()) return;
    e.preventDefault();
    if (trang.cheat) dong(); else mo();
  });
}
