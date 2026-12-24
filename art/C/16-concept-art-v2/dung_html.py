"""Gom bộ Concept Art v2 đã duyệt thành một file HTML, ảnh nhúng bên trong.
Chạy: python dung_html.py  ->  concept-art.html (mở không cần mạng)"""
import base64, html, io, pathlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

GOC = pathlib.Path(__file__).parent
RA = GOC / 'concept-art.html'

# (mã mục, tên trên thanh điều hướng, tiêu đề, giới thiệu, [(file, tên, chú thích, rộng hết hàng?)])
MUC = [
 ('nhan-vat', 'Nhân vật', 'Việt và Niamh', 'Hai người chơi đầu tiên. Việt cao 1,0 u và là mốc đo cho mọi hình khác. Niamh cao 0,94 u.', [
  ('nhan-vat/chinh/gen/viet-vac-v6', 'Việt', 'Tự tin, việc gì cũng làm được.', 0),
  ('nhan-vat/chinh/gen/niamh-v10-1', 'Niamh', 'Duyên dáng, kín đáo. Tóc thả dài qua gối.', 0),
  ('nhan-vat/chinh/turnaround-viet-v2', 'Việt, đồ trong trạm', 'Bốn hướng.', 0),
  ('nhan-vat/chinh/turnaround-niamh-v2', 'Niamh, đồ trong trạm', 'Bốn hướng.', 0),
  ('nhan-vat/chinh/do-ngoai-hai-nguoi-chot-7', 'Đồ ngoài không gian', 'Dáng bay, khí đẩy sau lưng.', 1),
  ('nhan-vat/chinh/turnaround-viet-ngoai-v2', 'Việt, đồ ngoài không gian', 'Bốn hướng.', 0),
  ('nhan-vat/chinh/turnaround-niamh-ngoai-v3-3', 'Niamh, đồ ngoài không gian', 'Bốn hướng. Tóc búi thấp trong mũ.', 0),
  ('nhan-vat/chinh/bieu-cam-viet-v2', 'Biểu cảm Việt', '', 0),
  ('nhan-vat/chinh/bieu-cam-niamh-v2', 'Biểu cảm Niamh', '', 0),
  ('nhan-vat/dang-cam-do-hai-nguoi', 'Cầm dụng cụ', 'Ai cũng dùng được cả bảy món.', 0),
  ('nhan-vat/thao-tac-co-op', 'Thao tác hai người chơi', 'Kéo buồng ngủ đông, chia Oxy, cứu người ngạt.', 0)]),
 ('phan-dien', 'Phản diện', 'Daskel và Maro', 'Người Sennari của The Wardens. Tông tối xanh tím, nhấn lục, sạch và đối xứng, ngược với bãi vỡ lấm lem.', [
  ('nguoi/chinh/gen/daskel-chot-1', 'Daskel', 'Tự phong First Warden, cầm quyền ở Sennar. Cao 2,0 u.', 0),
  ('nguoi/chinh/gen/maro-lm-nhe-4', 'Maro lộ mặt', 'Gián điệp của Daskel. Cao 1,8 u, tay cầm áo cải trang vừa cởi.', 0),
  ('nguoi/chinh/gen/maro-mau-c-1', 'Maro cải trang', 'Giả làm thương nhân, lưng gù, cao 1,7 u.', 0),
  ('nguoi/chinh/turnaround-daskel-v5', 'Daskel, bốn góc', '', 0),
  ('nguoi/chinh/turnaround-maro-cai-trang-v3', 'Maro cải trang, bốn góc', '', 0),
  ('nguoi/chinh/turnaround-maro-lo-mat-v4', 'Maro lộ mặt, bốn góc', '', 0),
  ('nguoi/chinh/bieu-cam-daskel-v5', 'Biểu cảm Daskel', '', 0),
  ('nguoi/chinh/bieu-cam-maro-v5', 'Biểu cảm Maro', '', 0),
  ('so-co-chung', 'So cỡ', 'Bảy người và bốn Driftlife cùng một tỉ lệ.', 1)]),
 ('npc', 'NPC', 'Ingrid và Linh', 'Hai người được cứu khỏi trạm Cinder trong chương 1.', [
  ('nguoi/chinh/dang-ingrid-v6', 'Ingrid', 'Kỹ sư, mở Xưởng. Cao 0,95 u, cờ lê dài gần bằng người.', 0),
  ('nguoi/chinh/dang-linh-v6', 'Linh', 'Thông dịch viên, mở khoang liên lạc. Cao 1,05 u, khăn choàng tím dệt họa tiết sóng âm.', 0),
  ('nguoi/chinh/turnaround-ingrid-v6', 'Ingrid, bốn góc', '', 0),
  ('nguoi/chinh/turnaround-linh-v6', 'Linh, bốn góc', '', 0),
  ('nguoi/chinh/bieu-cam-ingrid-v6', 'Biểu cảm Ingrid', '', 0),
  ('nguoi/chinh/bieu-cam-linh-v6', 'Biểu cảm Linh', '', 0),
  ('nguoi/nam-buong-ingrid-linh', 'Trong buồng ngủ đông', 'Cùng một dáng nằm cho cả hai.', 1)]),
 ('driftlife', 'Driftlife', 'Bốn loài và Scrapmaw', 'Vàng và đỏ chỉ hiện khi con vật sắp ra đòn.', [
  ('driftlife/to-1-bon-driftlife', 'Bốn loài cạnh Việt', 'Cỡ và dáng tô đen để so nhanh.', 1),
  ('driftlife/chinh/trang-thai-driftmoth-v3', 'Driftmoth', 'Hiền, trôi thành đám.', 0),
  ('driftlife/chinh/trang-thai-skitter-ray-v3', 'Skitter Ray', 'Hay chạy trốn, bắt từ phía sau.', 0),
  ('driftlife/chinh/trang-thai-sting-krill-v3', 'Sting Krill', 'Đi bầy, bị đánh thì cả bầy phản công.', 0),
  ('driftlife/chinh/trang-thai-arc-eel-v3', 'Arc Eel', 'Giữ lãnh thổ. Cần Plasma Tether cấp 2 mới bắt được.', 0),
  ('driftlife/chinh/muc-thuong-tich-v3', 'Ba mức thương tích', 'Nhìn cánh rách, càng gãy, vết cắt để đoán chất lượng mẫu bắt được.', 1),
  ('driftlife/trang-thai/scrapmaw-pha-1', 'Scrapmaw, pha 1', 'Phá ba điểm neo.', 0),
  ('driftlife/trang-thai/scrapmaw-pha-2', 'Scrapmaw, pha 2', 'Đánh lõi khi ngực mở.', 0)]),
 ('map', 'Map', 'Vành đai ngoài', 'Ba vũng nối nhau bằng hẻm, xác The Keel nằm chéo ở giữa, mười ngách để tìm. Đồ và hazard đổi mỗi chuyến.', [
  ('map-ngoai/tong-the-chuong-1', 'Toàn cảnh chương 1', 'Từ trạm Ember ra tới Rạn vụn, có tên tám vùng.', 1),
  ('map-ngoai/khu-gan', 'Khu Gần', 'Mooring Basin thoáng, ít đá. Mốc: Twin Spires.', 1),
  ('map-ngoai/khu-giua', 'Khu Giữa', 'Vòng quanh The Keel, nhiều thân tàu nằm chéo.', 0),
  ('map-ngoai/khu-xa', 'Khu Xa', 'Đá gom thành cụm, chừa The Great Hollow ở giữa.', 0),
  ('map-ngoai/ember-mooring', 'Ember Mooring', 'Bến đậu trước cửa khí, nơi mọi chuyến bắt đầu.', 0),
  ('map-ngoai/recovery-corridor', 'Recovery Corridor', 'Hành lang đèn dẫn đường về trạm.', 0),
  ('map-ngoai/loi-vao-cinder', 'Lối vào Cinder', '', 0),
  ('map-ngoai/ran-vun', 'Rạn vụn', 'Tường thiên thạch chặn cuối map.', 0),
  ('map-ngoai/ba-hazard', 'Ba loại nguy hiểm', '', 0),
  ('map-ngoai/oxygen-cache', 'Oxygen Cache', 'Điểm nạp Oxy, lúc đầy và lúc đã dùng.', 0)]),
 ('cinder', 'Trạm Cinder', 'Station Cinder', 'Trạm chết, nơi tìm Ingrid, Linh và gặp Scrapmaw.', [
  ('cinder-trong/cinder-bay-khu', 'Cả trạm, bảy khu', '', 1),
  ('cinder-trong/c1-cua-khi-v2', 'C1. Cửa khí hỏng', '', 0),
  ('cinder-trong/c2-hanh-lang', 'C2. Hành lang trục', '', 0),
  ('cinder-trong/c3-ngu-dong-v3', 'C3. Khoang ngủ đông trái', 'Buồng của Ingrid.', 0),
  ('cinder-trong/c5-ngu-dong-phai', 'C5. Khoang ngủ đông phải', 'Buồng của Linh.', 0),
  ('cinder-trong/c6-khoang-may-v3', 'C6. Khoang máy', 'Phòng đánh Scrapmaw.', 0),
  ('cinder-trong/c7-khoang-lai', 'C7. Khoang lái', '', 0)]),
 ('ember', 'Trạm Ember', 'Station Ember', 'Nhà của người chơi. Kéo thanh dưới ảnh sang phải để thấy trạm được sửa.', [
  ('tram/04-cat-mai-v3', 'Cắt mái, lúc hỏng', '', 0),
  ('tram/05-cat-mai-da-sua', 'Cắt mái, cuối chương 1', '', 0),
  ('tram/06-cang', 'Phòng Cảng', 'Nơi bán hàng cho thương nhân. Ba máy trong phòng còn là hình giữ chỗ.', 1),
  ('tram/02-buong-ngu-dong-v1', 'Buồng ngủ đông', 'Bốn trạng thái của cùng một buồng.', 1)]),
 ('vat-pham', 'Vật phẩm', 'Vật phẩm', '46 icon cho bản MVP, thêm điểm khai thác và vật kể chuyện.', [
  ('icon-vat-pham/to-46-vat-pham', '46 vật phẩm', '', 1),
  ('icon-vat-pham/to-diem-khai-thac', 'Điểm khai thác', '', 0),
  ('icon-vat-pham/to-k04-vat-ke-chuyen-1920x1080', 'Vật kể chuyện và Recall Beacon', '', 0)]),
 ('trang-bi', 'Vũ khí, trang bị', 'Vũ khí và trang bị', 'Bảy dụng cụ cầm tay và bốn món nâng cấp mặc trên người.', [
  ('trang-bi/to-trang-bi-1920x1080', 'Bảy dụng cụ', '', 1),
  ('trang-bi-mac/to-manh-roi', 'Bốn món nâng cấp', 'Bình Oxy, Suit, Thruster, Cargo.', 1),
  ('trang-bi-mac/viet-bac-0-1', 'Việt, bậc 0 và bậc 1', '', 0),
  ('trang-bi-mac/niamh-bac-0-1', 'Niamh, bậc 0 và bậc 1', '', 0)]),
]
SO_SANH = ('ember-canh/sf2-ember-hong-v2', 'ember-canh/sf3-ember-da-sua-v2')


def nhung(ten, rong=1920, q=84):
    im = Image.open(GOC / f'{ten}.png')
    im = im.convert('RGBA' if 'logo' in ten else 'RGB')
    if im.width > rong:
        im = im.resize((rong, round(im.height * rong / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
    return f'data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}', im.size


def to(ten, nhan, ghi, het):
    src, (w, h) = nhung(ten, 2560 if ten.startswith('map-ngoai/') or 'bay-khu' in ten else 1920)
    e = html.escape
    return (f'<figure class="{"het" if het else ""}"><button type="button" aria-label="Phóng to {e(nhan)}">'
            f'<img src="{src}" width="{w}" height="{h}" alt="{e(nhan)}" loading="lazy" decoding="async"></button>'
            f'<figcaption><b>{e(nhan)}</b>{" " + e(ghi) if ghi else ""}</figcaption></figure>')


def muc(ma, _, tieu, gioi, ds):
    ss = ''
    if ma == 'ember':
        (a, (w, h)), (b, _s) = nhung(SO_SANH[0]), nhung(SO_SANH[1])
        ss = (f'<div class="ss"><div class="ss-khung"><img src="{a}" width="{w}" height="{h}" alt="Trạm Ember lúc hỏng">'
              f'<img class="truoc" src="{b}" width="{w}" height="{h}" alt="Trạm Ember đã sửa"></div>'
              '<label><span>Lúc hỏng</span><input type="range" min="0" max="100" value="50" aria-label="So trạm lúc hỏng và đã sửa"><span>Đã sửa</span></label></div>')
    return f'<section id="{ma}"><header><h2>{tieu}</h2><p>{gioi}</p></header>{ss}<div class="luoi">{"".join(ThreadPoolExecutor(4).map(lambda x: to(*x), ds))}</div></section>'


CSS = '''
:root{--nen:#12143a;--nen2:#1b1e4c;--chu:#f3ede2;--mo:#b3b2cf;--cam:#f26b1d;--vien:#34386f;color-scheme:dark}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:32px}
body{margin:0;background:var(--nen);color:var(--chu);font:16px/1.55 "Segoe UI",system-ui,sans-serif}
.dau{position:relative;min-height:min(86vh,56vw);display:grid;align-content:end;padding:clamp(20px,5vw,72px);overflow:hidden}
.dau>img.nen{position:absolute;inset:0;width:100%;height:106%;object-fit:cover;object-position:50% 0}
.dau::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,var(--nen))}
.dau>div{position:relative;z-index:1}.dau h1{margin:0}.dau h1 img{display:block;width:min(620px,82vw);height:auto}
.dau p{margin:16px 0 0;font-size:clamp(17px,1.7vw,22px)}
nav{position:sticky;top:0;z-index:5;background:var(--nen);border-bottom:1px solid var(--vien);display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:0 clamp(12px,4vw,64px)}
nav a{color:var(--mo);text-decoration:none;white-space:nowrap;padding:14px 12px;border-bottom:3px solid transparent}
nav a:hover{color:var(--chu)}nav a[aria-current]{color:var(--chu);border-color:var(--cam)}
main{max-width:1760px;margin:auto;padding:0 clamp(16px,4vw,64px) 96px}
section{padding-top:72px}section header{max-width:68ch;margin-bottom:28px}
h2{font-size:clamp(28px,3.4vw,46px);line-height:1.15;margin:0 0 10px;font-weight:700;text-wrap:balance}
section header p{margin:0;color:var(--mo);font-size:18px}
.luoi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 24px}.het{grid-column:1/-1}
figure{margin:0}figure button{display:block;width:100%;padding:0;border:0;background:var(--nen2);cursor:zoom-in;border-radius:6px;overflow:hidden}
figure img{display:block;width:100%;height:auto}figcaption{margin-top:10px;color:var(--mo)}figcaption b{color:var(--chu);margin-right:6px}
:focus-visible{outline:3px solid var(--cam);outline-offset:3px}
.ss{margin-bottom:36px}.ss-khung{position:relative;border-radius:6px;overflow:hidden}.ss-khung img{display:block;width:100%;height:auto}
.ss .truoc{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x,50%)) 0 0)}
.ss label{display:flex;gap:16px;align-items:center;margin-top:12px;color:var(--mo)}.ss input{flex:1;accent-color:var(--cam);height:32px}
dialog{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0b0c26;color:var(--chu)}
dialog[open]{display:grid;grid-template-rows:auto 1fr}.thanh{display:flex;gap:8px;align-items:center;padding:8px 16px}
.thanh p{margin:0 auto 0 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.thanh button{font:inherit;color:var(--chu);background:var(--nen2);border:1px solid var(--vien);border-radius:6px;padding:8px 14px;cursor:pointer;white-space:nowrap}
.xem{overflow:auto;display:grid}.xem img{margin:auto;max-width:100%;max-height:calc(100dvh - 60px);cursor:zoom-in}
.xem.that img{max-width:none;max-height:none;cursor:zoom-out}
@media(max-width:800px){.dau{display:block;min-height:0;padding:0 16px 20px}.dau>img.nen{position:static;width:calc(100% + 32px);height:auto;margin:0 -16px 16px}.dau::after{display:none}.luoi{grid-template-columns:minmax(0,1fr)}section{padding-top:52px}.thanh p{font-size:14px}.thanh button{padding:8px 10px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''
JS = '''
const d=document.querySelector('dialog'),im=d.querySelector('.xem img'),x=d.querySelector('.xem'),t=d.querySelector('p'),
 L=[...document.querySelectorAll('figure button')];let i=0;
const mo=k=>{i=(k+L.length)%L.length;const g=L[i].firstElementChild;x.classList.remove('that');im.src=g.src;im.alt=t.textContent=g.alt;if(!d.open)d.showModal()};
L.forEach((b,k)=>b.onclick=()=>mo(k));
im.onclick=()=>x.classList.toggle('that');
d.querySelector('.lui').onclick=()=>mo(i-1);d.querySelector('.toi').onclick=()=>mo(i+1);d.querySelector('.dong').onclick=()=>d.close();
d.onkeydown=e=>{if(e.key==='ArrowLeft')mo(i-1);if(e.key==='ArrowRight')mo(i+1)};d.onclose=()=>L[i].focus();
const r=document.querySelector('.ss input');r.oninput=()=>r.closest('.ss').style.setProperty('--x',r.value+'%');
const A=[...document.querySelectorAll('nav a')],n=document.querySelector('nav');
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting)A.forEach(a=>{if(a.hash==='#'+e.target.id){a.setAttribute('aria-current','true');n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.clientWidth/2})}else a.removeAttribute('aria-current')})}),{rootMargin:'-30% 0px -65%'});
document.querySelectorAll('section').forEach(s=>o.observe(s));
'''

if __name__ == '__main__':
    logo, (lw, lh) = nhung('../08-ui-art/logo/lead/the-novent-logo', 1292, 90)
    nen, _ = nhung('vanh-dai/sf1-vanh-dai-ngoai')
    trang = f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Novent - Concept Art</title><style>{CSS}</style></head><body>
<div class="dau"><img class="nen" src="{nen}" alt=""><div><h1><img src="{logo}" width="{lw}" height="{lh}" alt="The Novent"></h1>
<p>Concept Art chương 1, bản 2026-12-24. Ảnh vẽ bằng AI, chưa phải asset trong game.</p></div></div>
<nav aria-label="Các nhóm">{"".join(f'<a href="#{m[0]}">{m[1]}</a>' for m in MUC)}</nav>
<main>{"".join(muc(*m) for m in MUC)}</main>
<dialog aria-label="Xem ảnh lớn"><div class="thanh"><p></p><button class="lui" type="button">Trước</button><button class="toi" type="button">Sau</button><button class="dong" type="button">Đóng</button></div><div class="xem"><img alt=""></div></dialog>
<script>{JS}</script></body></html>'''
    assert 'src="http' not in trang and 'url(' not in trang, 'file phải tự đủ, không gọi ra ngoài'
    RA.write_text(trang, encoding='utf8')
    print(f'{RA.name}: {sum(len(m[4]) for m in MUC)} tờ, {RA.stat().st_size / 1e6:.1f} MB')
