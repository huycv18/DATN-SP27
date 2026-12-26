"""Demo quyển tư liệu thực tập: 10 trang A4 và một tờ A4 thu nhỏ cả 10 trang.
python -X utf8 dung.py  ->  demo-10-trang.pdf, tong-the-a4.pdf, tong-the-a4.png"""
import subprocess
from pathlib import Path

import pymupdf
from PIL import Image

O = Path(__file__).resolve().parent
C, A = O.parent, O / "anh"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
# shortcut: ảnh thật cắt từ hai tờ A4 trình thầy nên chỉ rộng khoảng 280 px, bản in thật phải lấy ảnh gốc theo link ở nghien-cuu-*/index.html
CAT = {"noah": (1, (1300, 490, 1560, 714)), "mir": (1, (177, 1695, 471, 1889)), "sua-tram": (1, (642, 1695, 921, 1889)), "emu": (1, (1096, 1695, 1380, 1883)),
       "soc-do": (1, (1550, 1695, 1841, 1889)), "thien-than-bien": (2, (153, 2274, 299, 2458)), "ca-duoi": (2, (1289, 2304, 1473, 2427))}
TO = {1: "a4-1-nhan-vat", 2: "a4-2-vu-khi-vat-pham-quai"}
A.mkdir(exist_ok=True)
for ten, (n, o) in CAT.items():
    Image.open(C / f"01-moodboard/a4-trinh-thay/{TO[n]}.png").convert("RGB").crop(o).save(A / f"{ten}.jpg", quality=95)
poster = Image.open(C / "12-nhan-dien/poster/dien-anh/14b-bai-xac-tau-brush-phan.png").convert("RGB")
poster.crop((0, 300, 2400, 2560)).resize((1600, 1507)).save(A / "bia.jpg", quality=92)
poster.resize((1000, 1500)).save(A / "poster.jpg", quality=92)

P, B = "../12-nhan-dien/pano/nen/", "../16-concept-art-v2/boi-canh-moi/bay/"
Q = "../16-concept-art-v2/driftlife/chinh/v2/"
vi = lambda s: f'<p class="vi"><b>Dùng vì</b> {s}</p>'
hinh = lambda f, chu, nguon="": f'<figure><img src="{f}"><figcaption>{chu}{f"<i>{nguon}</i>" if nguon else ""}</figcaption></figure>'
trong = lambda chu: f'<figure class="trong"><div>Chỗ này cần ảnh thật</div><figcaption>{chu}</figcaption></figure>'


def trang(ten, tieu_de, than, lop=""):
    return f'<section class="{lop}"><header>{ten}</header><h1>{tieu_de}</h1>{than}</section>'


MUC = [("Game kể chuyện gì", 3), ("Gốc cảm hứng: con tàu Noah", 4), ("Trạm hỏng có thật", 5), ("Bộ đồ du hành", 6),
       ("Nhân vật chính", 7), ("Sinh vật", 8), ("Màu, logo, poster", 9), ("Kết luận và nguồn", 10)]
T = [
    f"""<section class="bia"><img class="nen" src="anh/bia.jpg"><p class="truong">Trường Đại học Mỹ thuật Công nghiệp<br>Khoa Thiết kế Đồ họa</p>
    <div class="duoi"><img src="../08-ui-art/logo/lead/the-novent-logo.png"><h1>Quyển tư liệu<br>thực tập tốt nghiệp</h1>
    <p>Nguyễn Anh Thơ, lớp ĐH22Đh G<br>Giảng viên hướng dẫn: Lê Huy<br>Năm học 2026 - 2027</p></div></section>""",
    f"""<section class="toi"><h1>Mục lục</h1><ol>{"".join(f"<li><span>{t}</span><b>{n}</b></li>" for t, n in MUC)}</ol>
    <p class="cuoi">Mỗi tư liệu trong quyển trả lời ba câu: lấy từ đâu, học được gì, dùng vào chỗ nào trong game.</p></section>""",
    trang("Đề tài", "Nhặt từng mảnh,<br>dựng lại đường về", f"""<p class="dan">Tàu mẹ Cradle nổ. Kíp vận hành tỉnh dậy trên trạm Ember hỏng, trôi giữa bãi vỡ của chính con tàu mình.</p>
    <img class="tran" src="{B}vuong-mien-da.png">
    <h2>Một ngày trong game</h2><ol class="ngay"><li><b>Ra ngoài</b>Đổi oxy lấy tài nguyên và sinh vật</li><li><b>Về trạm</b>Sửa khoang, chế đồ</li><li><b>Giao thương</b>Bán hàng cho khách ngoài hành tinh</li><li><b>Nâng cấp</b>Đi xa hơn vào hôm sau</li></ol>
    <h2>Làm cho ai</h2><p>Người chơi PC thích phiêu lưu và quản lý, chơi một mình hoặc cùng bạn, mỗi lần 30 đến 60 phút.</p>{vi("bốn việc nối nhau thành một vòng, nên bối cảnh, sinh vật và đồ vật đều phải có chỗ dùng trong vòng đó.")}"""),
    trang("Cảm hứng", "Con tàu chở sự sống<br>đi tìm đất mới", f"""{hinh("anh/noah.jpg", "Con tàu Noah, tranh Edward Hicks, 1846.", "Wikimedia Commons")}
    <table><tr><th>Con tàu Noah</th><th>The Novent</th></tr><tr><td>Lũ nhấn chìm thế giới cũ</td><td>Trái Đất bị khai thác cạn kiệt</td></tr><tr><td>Chọn người và muôn loài lên tàu</td><td>Chọn người giỏi mọi nước lên tàu Cradle</td></tr>
    <tr><td>Trôi trên nước, chờ đất liền</td><td>Trôi giữa bãi vỡ, tìm hành tinh Solace</td></tr><tr><td>Thả bồ câu đi tìm đất</td><td>Mỗi ngày ra ngoài tìm đồ và manh mối</td></tr></table>
    {vi("cùng một câu chuyện sống sót sau thảm họa, nên game giữ cảm giác hy vọng chứ không u ám.")}""", "noah"),
    trang("Bối cảnh", "Trạm hỏng<br>có thật", f"""<div class="doi">{hinh("anh/mir.jpg", "Pin trạm Mir vỡ sau va chạm năm 1997.", "Ảnh NASA")}{hinh("anh/sua-tram.jpg", "Ra ngoài sửa pin trạm ISS, năm 2007.", "Ảnh NASA")}</div>
    <h2>Vào trong game</h2><img class="tran" src="{P}map-2.jpg"><p class="ghi">Bãi xác tàu: vỏ tàu rách, cáp đứt, cánh tay máy gãy.</p>
    {vi("trạm thật cũng vỡ và cũng phải ra ngoài sửa. Vết rách, chỗ vá và việc đi nhặt đồ mỗi ngày đều có gốc.")}"""),
    trang("Trang phục", "Bộ đồ du hành<br>vẽ lại cho dễ đọc", f"""<div class="do"><div>{hinh("anh/emu.jpg", "Thân trên cứng như cái thùng, găng và ủng to.", "Ảnh NASA")}{hinh("anh/soc-do.jpg", "Bộ có sọc đỏ và bộ không sọc, để biết ai là ai.", "Ảnh NASA")}</div>
    <div class="nguoi"><img src="{P}ngoai-viet.png"><img src="{P}ngoai-niamh.png"></div></div>
    <div class="hai">{vi("đồ thật che dáng người, nên thân trên gom thành khối to, nhìn nhỏ vẫn ra.")}{vi("NASA phân biệt người bằng sọc màu, nên Việt mang màu cam, Niamh mang màu hồng.")}</div>"""),
    trang("Nhân vật", "Cùng một kíp,<br>khác một dáng", f"""<div class="pc cam"><div class="goc">{"".join(f'<img src="{P}goc-viet-{i}.png">' for i in range(4))}</div><div><h2>Nguyễn Việt</h2><p>Người truyền lửa. Hình gốc là tam giác ngược: vai rộng, xông xáo.</p></div><svg viewBox="0 0 100 100"><path d="M8 14H92L50 90Z"/></svg></div>
    <div class="pc hong"><div class="goc">{"".join(f'<img src="{P}goc-niamh-{i}.png">' for i in range(4))}</div><div><h2>Niamh Doyle</h2><p>Bộ não. Hình gốc là hình thoi: cân đối, tính toán.</p></div><svg viewBox="0 0 100 100"><path d="M50 6 92 50 50 94 8 50Z"/></svg></div>
    {vi("nhân vật trên màn rất nhỏ, người chơi nhận ra nhau bằng dáng và màu trước khi thấy mặt.")}"""),
    trang("Sinh vật", "Sinh vật vũ trụ<br>mượn dáng biển sâu", f"""<div class="loai">{hinh("anh/thien-than-bien.jpg", "Thiên thần biển", "Ảnh NOAA")}{hinh(Q + "driftmoth-thuong.png", "Driftmoth: cánh mềm, màu lạnh, nhìn là biết hiền.")}
    {hinh("anh/ca-duoi.jpg", "Cá đuối đại bàng", "Wikimedia Commons")}{hinh(Q + "skitter-ray-thuong.png", "Skitter Ray: thân dẹt, đuôi roi, lướt rất nhanh.")}
    {trong("Tôm nhỏ sống thành đàn")}{hinh(Q + "sting-krill-thuong.png", "Sting Krill: càng to, đi theo đàn.")}
    {trong("Cá chình điện")}{hinh(Q + "arc-eel-thuong.png", "Arc Eel: thân cuộn, có vệt phát điện.")}</div>
    {vi("chưa ai thấy sinh vật vũ trụ, dáng quen từ biển giúp người chơi tin và đoán được con nào nguy hiểm.")}"""),
    trang("Nhận diện", "Bóng tối tím,<br>một đốm lửa cam", f"""<div class="nd"><img src="anh/poster.jpg"><div><div class="logo"><img src="../08-ui-art/logo/lead/the-novent-logo.png"></div>
    <div class="mau">{"".join(f'<p><i style="background:{m}"></i>{t}<br><span>{m}</span></p>' for m, t in (("#130C30", "Nền tối"), ("#5B47C7", "Tím chính"), ("#AEBDFF", "Xanh nhạt"), ("#FBA526", "Cam nhấn"), ("#E6E6E6", "Trắng đồ")))}</div>
    <p class="chu">Aa Ăă Đđ Ơơ</p><p>Space Grotesk: nét kỹ thuật, đủ dấu tiếng Việt, đọc được ở cỡ nhỏ trên màn hình.</p></div></div>
    <h2>Giao diện dùng chung màu và chữ</h2><div class="ui"><img src="../08-ui-art/menu-chinh/menu-v6.png"><img src="../08-ui-art/hop-thoai/thoai-v5.png"><img src="../08-ui-art/cai-dat/cai-dat-v6.png"></div>
    {vi("Ember là tàn lửa còn cháy, nên cam là màu nhấn trên nền tím tối, mắt tìm tới đó đầu tiên.")}"""),
    trang("Kết luận", "Từ tư liệu<br>tới quyết định vẽ", f"""<table><tr><th>Tư liệu</th><th>Quyết định trong game</th></tr><tr><td>Con tàu Noah</td><td>Câu chuyện đi tìm đất mới, giữ hy vọng</td></tr><tr><td>Trạm Mir, ISS</td><td>Bối cảnh vỡ, vá, nhiều cáp và khoang</td></tr><tr><td>Đồ du hành NASA</td><td>Khối thân to, mỗi người một màu</td></tr><tr><td>Sinh vật biển</td><td>Bốn loài Driftlife</td></tr></table>
    <img class="tran" src="{B}cang.png">
    <h2>Nguồn tư liệu</h2><ul><li>Edward Hicks, Noah's Ark, 1846. Philadelphia Museum of Art, qua Wikimedia Commons.</li><li>NASA: Damaged Spektr solar array, STS-120, STS-131, ISS-65.</li><li>NOAA: Clione limacina.</li><li>Wikimedia Commons: Spotted eagle ray (Aetobatis ocellatus).</li></ul>"""),
]
CSS = """@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:4.1mm/1.45 "Space Grotesk";color:#130C30;-webkit-print-color-adjust:exact}
section{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;background:#F6F4FB;padding:16mm 16mm 20mm;display:flex;flex-direction:column;gap:6mm}section:last-child{break-after:auto}
section:nth-child(n+3)::after{content:attr(data-so);position:absolute;bottom:9mm;right:16mm;font-weight:600;color:#5B47C7}
section:nth-child(even)::after{right:auto;left:16mm}
header{font-weight:600;color:#5B47C7}h1{font-size:13.5mm;line-height:1.08;font-weight:700;letter-spacing:-.3mm}h2{font-size:5.6mm;line-height:1.2;font-weight:700}
.dan{font-size:5.4mm;line-height:1.4;max-width:150mm}.ghi,figcaption{font-size:3.7mm;line-height:1.35;color:#3D3560}figcaption i{display:block;font-style:normal;color:#6B6390}
img{display:block}.tran{width:210mm;margin:0 -16mm;height:92mm;object-fit:cover}figure img{width:100%}figcaption{margin-top:2mm}
.vi{background:#130C30;color:#F1EEFF;padding:5mm 6mm;font-size:4.5mm;line-height:1.4;margin-top:auto}.vi b{color:#FBA526;margin-right:1mm}
table{border-collapse:collapse;width:100%}th{text-align:left;color:#5B47C7;font-weight:600}td,th{padding:2.8mm 4mm 2.8mm 0;border-bottom:.3mm solid #CFC8FF;width:50%;vertical-align:top}
.bia{background:#150F38;color:#F1EEFF;padding:0}.bia .nen{width:210mm;height:198mm;object-fit:cover}.bia .truong{position:absolute;top:14mm;left:16mm;font-weight:600}.bia .duoi{position:absolute;left:16mm;right:16mm;bottom:16mm}.bia .duoi img{width:112mm;margin-bottom:8mm}.bia h1{margin-bottom:7mm}
.toi{background:#130C30;color:#F1EEFF;padding-top:34mm}.toi ol{list-style:none;margin-top:12mm}.toi li{display:flex;justify-content:space-between;font-size:6.4mm;padding:4.6mm 0;border-bottom:.3mm solid #5B47C7}.toi li b{color:#FBA526}.toi .cuoi{margin-top:auto;font-size:5mm;max-width:130mm;color:#CFC8FF}
.ngay{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.ngay li{border-top:1mm solid #FBA526;padding-top:2.5mm;font-size:3.8mm;line-height:1.35}.ngay b{display:block;font-size:4.6mm}
.noah figure img{height:112mm;object-fit:cover}.doi{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.doi img{height:58mm;object-fit:cover}
.do{display:grid;grid-template-columns:62mm 1fr;gap:6mm;flex:1;min-height:0}.do>div:first-child{display:flex;flex-direction:column;gap:8mm;justify-content:center}.nguoi{display:flex;align-items:center;justify-content:center;gap:2mm;background:#DDD6FF;margin-right:-16mm}.nguoi img{height:116mm}.nguoi img+img{height:109mm;margin-left:-6mm}
.hai{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.pc{position:relative;display:grid;grid-template-columns:112mm 1fr;gap:9mm;align-items:center;flex:1;min-height:0;padding:0 16mm;margin:0 -16mm;overflow:hidden}.pc.cam{background:#FFE9CC}.pc.hong{background:#FBDDEE}.goc{display:flex;justify-content:space-between;align-items:flex-end;z-index:1}.goc img{height:auto;width:auto;max-height:51mm}.cam .goc img{max-height:56mm}.pc>div{z-index:1}.pc svg{position:absolute;right:-12mm;top:50%;height:92mm;transform:translateY(-50%);fill:#fff;opacity:.55}.cam h2{color:#A8400A}.hong h2{color:#B81D7C}
.loai{display:grid;grid-template-columns:1fr 1.5fr;gap:4mm 6mm;flex:1;min-height:0}.loai figure{display:grid;grid-template-columns:1fr 1fr;gap:4mm;align-items:center}.loai figure:nth-child(even){grid-template-columns:1.3fr 1fr}.loai figcaption{margin:0}.loai img{height:36mm;object-fit:cover}.loai figure:nth-child(even) img{object-fit:contain}.trong div{height:36mm;border:.4mm dashed #5B47C7;color:#5B47C7;display:grid;place-items:center;text-align:center;font-size:3.5mm;line-height:1.3;padding:3mm}
.nd{display:grid;grid-template-columns:85mm 1fr;gap:8mm}.nd>img{width:100%}.nd>div{display:flex;flex-direction:column;gap:4.5mm}.logo{background:#130C30;padding:7mm 8mm}.logo img{width:100%}.mau{display:grid;gap:1.6mm}.mau p{display:grid;grid-template-columns:22mm auto;column-gap:4mm;line-height:1.25}.mau i{grid-row:1/4;height:11mm;border:.2mm solid #CFC8FF}.mau br{display:none}.mau span{color:#6B6390;font-size:3.6mm}.chu{font-size:12mm;line-height:1;font-weight:600}
.ui{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.ui img{width:100%}ul{list-style:none;font-size:3.7mm}li{margin:0}"""
than = "".join(t.replace("<section", f'<section data-so="{i}"', 1) for i, t in enumerate(T, 1))
(O / "quyen.html").write_text(f'<!doctype html><html lang="vi"><meta charset="utf-8"><title>Quyển tư liệu thực tập</title><style>{CSS}</style><body>{than}</body></html>', encoding="utf-8")
pdf = O / "demo-10-trang.pdf"
subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000", f"--print-to-pdf={pdf}", (O / "quyen.html").as_uri()], check=True, capture_output=True, timeout=55)

mm = 72 / 25.4
d = pymupdf.open(pdf)
assert len(d) == len(T) and all([round(v / mm) for v in p.rect[2:]] == [210, 297] for p in d), len(d)
# tờ tổng thể: A4 ngang, 5 x 2, trang thật thu nhỏ
W, G = 53, 4
to = pymupdf.open()
t = to.new_page(width=297 * mm, height=210 * mm)
t.draw_rect(t.rect, color=None, fill=(.80, .78, .87))
cao = W * 297 / 210
x0, y0 = (297 - 5 * W - 4 * G) / 2, (210 - 2 * cao - 14) / 2
for i, p in enumerate(d):
    x, y = x0 + i % 5 * (W + G), y0 + i // 5 * (cao + 14)
    a = p.get_pixmap(dpi=110)  # ảnh nhỏ cho nhẹ file, vẫn trên 400 dpi ở cỡ này
    t.insert_image(pymupdf.Rect(x * mm, y * mm, (x + W) * mm, (y + cao) * mm), stream=a.tobytes("jpeg", jpg_quality=92))
    t.insert_text((x * mm, (y + cao + 5) * mm), str(i + 1), fontsize=9, color=(.07, .05, .19))
to.save(O / "tong-the-a4.pdf")
t.get_pixmap(dpi=200).save(O / "tong-the-a4.png")
