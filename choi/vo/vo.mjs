// Vỏ chỉ có trong bản Artifact, nạp trước src/main.mjs. Bù những thứ khung Artifact chặn:
//   ?xem=map, ?map=...  -> nút ở màn mở đầu
//   tải file, alert      -> hộp trong trang, có nút Chép
//   phím F bị giữ        -> thanh "Phím thử"
// Không đụng mô phỏng, không đọc ctx.
const KHOA = 'novent.artifact.mo';
let cho = '';
try { cho = sessionStorage.getItem(KHOA) ?? ''; sessionStorage.removeItem(KHOA); } catch { /* bị chặn thì vào màn mở đầu */ }
globalThis.NOVENT_DIA_CHI = cho;

const tao = (the, chu, lam) => {
  const e = document.createElement(the);
  if (chu) e.textContent = chu;
  if (lam) { e.type = 'button'; e.addEventListener('click', () => { e.blur(); lam(); }); }
  return e;
};
const mo = (diaChi) => {
  try { sessionStorage.setItem(KHOA, diaChi); } catch { hop('Trình duyệt chặn bộ nhớ của trang nên không mở được phần này'); return; }
  location.reload();
};

const kieu = tao('style', `
.vo{font:15px/1.45 "Segoe UI",system-ui,sans-serif;color:#eef1f8}
.vo button{font:inherit;min-height:36px;margin:2px;padding:5px 12px;border-radius:6px;border:1px solid #48557f;background:#1b2441;color:#eef1f8;cursor:pointer}
#vo-tin{position:fixed;left:38vw;right:4vw;top:12vh;z-index:40;max-height:74vh;overflow:auto;padding:14px 20px;box-sizing:border-box;border:1px solid #4e5a8a;border-radius:8px;background:#1b2350}
#vo-tin p{margin:4px 0}#vo-tin b{color:#ffd27a}
#vo-hop{position:fixed;inset:0;z-index:90;display:grid;place-items:center;background:rgba(0,0,0,.6)}
#vo-hop>div{width:min(640px,90vw);padding:18px;border-radius:10px;border:1px solid #48557f;background:#111729}
#vo-hop textarea{box-sizing:border-box;width:100%;height:200px;font:13px Consolas,monospace;background:#080b14;color:#eef1f8}
#vo-phim{position:fixed;right:64px;bottom:8px;z-index:30}
body:not(.dev) #vo-tin,body:not(.dev) #vo-phim{display:none}
#vo-phim button{min-height:28px;padding:2px 8px;font-size:13px;opacity:.75}
`);
document.head.append(kieu);

// Hộp thay alert và thay tải file.
function hop(chu, noiDung) {
  document.getElementById('vo-hop')?.remove();
  const nen = tao('div');
  nen.id = 'vo-hop';
  nen.className = 'vo';
  const trong = tao('div');
  trong.append(tao('p', chu));
  if (noiDung !== undefined) {
    const o = tao('textarea');
    o.readOnly = true;
    o.value = noiDung;
    const chep = tao('button', 'Chép', async () => {
      try { await navigator.clipboard.writeText(noiDung); chep.textContent = 'Đã chép'; } catch { o.focus(); o.select(); chep.textContent = 'Bấm Ctrl+C để chép'; }
    });
    trong.append(o, chep);
  }
  trong.append(tao('button', 'Đóng', () => nen.remove()));
  nen.append(trong);
  document.body.append(nen);
}
window.alert = (s) => hop(String(s));
const blob = new Map();
const taoUrl = URL.createObjectURL.bind(URL);
URL.createObjectURL = (b) => { const u = taoUrl(b); blob.set(u, b); return u; };
document.addEventListener('click', async (e) => {
  const a = e.target?.closest?.('a[download]');
  const b = a && blob.get(a.href);
  if (!b) return;
  e.preventDefault();
  blob.delete(a.href);
  hop(`Trang này không tải file được. Chép nội dung rồi dán vào file ${a.download}`, await b.text());
}, true);

// Tin cập nhật và đường vào, nằm bên phải màn mở đầu.
const tin = await fetch('vo/ban-tin.json').then((r) => r.json()).catch(() => null);
const khoi = tao('section');
khoi.id = 'vo-tin';
khoi.className = 'vo';
if (tin) {
  const dong = (ten, chu) => { const p = tao('p'); p.append(tao('b', `${ten}: `), chu); return p; };
  khoi.append(dong('Cập nhật', tin.gio), dong('Vừa thêm', tin.them.join('. ')), dong('Chưa xong', tin.chuaXong.join('. ')));
}
khoi.append(tao('button', 'Xem toàn map', () => mo('?xem=map')), tao('button', 'Bay trong Station Cinder', () => mo('?map=cinder')), tao('button', 'Màn trình chiếu', () => mo('?trinh-chieu=1')), tao('button', 'Đo tốc độ máy (20 giây)', () => mo('?do-toc-do=1')),
  tao('button', 'Bay map ngẫu nhiên', () => mo(`?map=seed:${Math.floor(Math.random() * 1000)}`)));
// Màn mở đầu là màn có nút Thế giới mới (src/ui/man/mo-dau.mjs). Đang hỏi ghi đè thì ẩn.
const gan = () => {
  const mo = document.querySelector('.ui-man-lop [data-khoa="moi"]') && !document.querySelector('.ui-man-lop .ui-hop');
  if (!mo) khoi.remove();
  else if (!khoi.isConnected) document.body.append(khoi);
};
new MutationObserver(gan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });

// Phím thử: gửi đúng phím vào trang như bấm thật.
const thanh = tao('div');
thanh.id = 'vo-phim';
thanh.className = 'vo';
const PHIM = [['F1', 'Ô map'], ['F2', 'Điểm sinh'], ['F4', 'Rìa cũ, mới'], ['F5', 'Bán kính'], ['F6', 'Thước'], ['F7', 'Hazard'], ['F8', 'Bảng số'], ['F9', 'Khối, ảnh'], ['KeyC', 'Camera']];
const bam = (code) => {
  for (const loai of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(loai, { code, cancelable: true }));
};
const day = tao('span');
day.hidden = true;
day.append(...PHIM.map(([code, chu]) => tao('button', `${code.replace('Key', '')} ${chu}`, () => bam(code))));
if (cho) thanh.append(tao('button', 'Về màn mở đầu', () => mo('')));
thanh.append(day, tao('button', 'Phím thử', () => { day.hidden = !day.hidden; }));
document.body.append(thanh);
