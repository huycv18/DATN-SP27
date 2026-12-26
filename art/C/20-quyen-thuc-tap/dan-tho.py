"""Dàn thô cả quyển (45 trang) lên một tờ A4 ngang, theo muc-luc.md.
python -X utf8 dan-tho.py  ->  dan-tho-a4.pdf, dan-tho-a4.png. Chạy dung.py trước để có anh/*.jpg"""
import subprocess
from pathlib import Path

import pymupdf
from PIL import Image

O = Path(__file__).resolve().parent
C, A = O.parent, O / "anh"
T = A / "tho"
T.mkdir(parents=True, exist_ok=True)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
N, B = "12-nhan-dien/pano/nen/", "16-concept-art-v2/boi-canh-moi/bay/"
S, D, V = "12-nhan-dien/sticker/co-canh/", "16-concept-art-v2/driftlife/chinh/v2/", "16-concept-art-v2/"
PO = "12-nhan-dien/poster/"
tu = lambda n, o: ("a4-1-nhan-vat" if n == 1 else "a4-2-vu-khi-vat-pham-quai", o)
CAT = {"chich": tu(2, (159, 1126, 294, 1290)), "luoi": tu(2, (1289, 1154, 1473, 1282)), "cap": tu(2, (151, 1700, 301, 1884))}
for k, (f, o) in CAT.items():
    Image.open(C / f"01-moodboard/a4-trinh-thay/{f}.png").convert("RGB").crop(o).save(A / f"{k}.jpg", quality=95)


def hinh(p):
    """Đường dẫn trong C/, bắt đầu bằng @ là ảnh thật trong anh/. Trả về ảnh nhỏ."""
    f = A / f"{p[1:]}.jpg" if p[0] == "@" else C / p
    im = Image.open(f)
    trong = im.mode == "RGBA" and im.getextrema()[3][0] < 250
    im = im.convert("RGBA" if trong else "RGB")
    if trong:
        im = im.crop(im.getchannel("A").getbbox())
    im.thumbnail((640, 640))
    ra = T / (p.strip("@").replace("/", "_").rsplit(".", 1)[0] + (".png" if trong else ".jpg"))
    im.save(ra, quality=88)
    return f'<div class="o{" t" if trong else ""}"><img src="anh/tho/{ra.name}"></div>'


def o(x):
    return f'<div class="o thieu"><span>{x[1:]}</span></div>' if x[0] == "?" else f'<div class="o chu"><span>{x[1:]}</span></div>' if x[0] == "=" else f'<div class="o mau" style="background:{x}"></div>' if x[0] == "#" else hinh(x)


def trang(so, nhan, ten, xs, lop, luoi):
    dv = '<p class="vi">Dùng vì</p>' if lop == "ii" else ""
    return f'<div class="tr"><section class="{lop}"><small>{nhan}</small><h2>{ten}</h2><div class="g {luoi}">{"".join(map(o, xs))}</div>{dv}<i>{so}</i></section></div>'


# (tên dưới tờ, trang trái, trang phải). "?" là ảnh còn thiếu, "=" là chữ, "@" là ảnh thật đang có
I, II = "I. Nghiên cứu", "II. Triển khai"
DOI = [
    ("A. Giới thiệu", ("A", "Vì sao chọn đề tài", ["=Lời mở đầu, bạn tự viết"], "i", "g1"), ("A", "Mục lục", ["=I. Nghiên cứu", "=II. Triển khai"], "i", "c2")),
    ("A. Giới thiệu", ("A", "Sơ đồ cả quyển", ["=Nhận diện", "=Thế giới", "=Nhân vật", "=Sinh vật", "=Đồ vật", "=Ứng dụng"], "i", "c2"), ("A", "The Novent là gì", [B + "vuong-mien-da.png", "=Câu chuyện", "=Một ngày trong game, người chơi"], "ii k", "b2")),
    ("A. Game tham khảo", ("A", "Ba game đi trước", ["?Dave the Diver", "?Hades 2", "?Hardspace: Shipbreaker"], "i", "g1"), ("A", "Mình khác gì", ["=Bảng so sánh ba game với The Novent"], "i", "g1")),
    ("B1. Logo", (I, "Chữ trên vỏ tàu", ["?Chữ sơn trên vỏ tàu thật", "?Logo game 1", "?Logo game 2"], "i", "b2"), (II, "Logo The Novent", ["08-ui-art/logo/lead/the-novent-logo.png", "08-ui-art/logo/logo-1.png", "08-ui-art/logo/logo-2.png"], "ii", "b2")),
    ("B2. Màu và chữ", (I, "Tàn lửa trong đêm", ["?Ảnh vũ trụ thật", "?Tàn lửa", "?Chữ kỹ thuật"], "i", "b2"), (II, "Tím tối, nhấn cam", ["#130C30", "#5B47C7", "#AEBDFF", "#FBA526", "#E6E6E6", "=Aa Ăă Đđ"], "ii", "c2")),
    ("B3. Phong cách vẽ", (I, "Hình phẳng, bóng cứng", ["?Tranh tham khảo", "?Game tham khảo", "?Phim tham khảo", "?Tranh tham khảo"], "i", "c2"), (II, "Luật vẽ chung", [N + "goc-viet-0.png", N + "goc-niamh-0.png", D + "arc-eel-thuong.png", "=Nét, bóng, hình khối"], "ii", "c2")),
    ("C1. Câu chuyện", (I, "Con tàu Noah", ["@noah", "=Bốn điểm giống nhau"], "i", "b1"), (II, "Trạm Ember đi tìm Solace", [PO + "dien-anh/10b-vuong-mien-da.png"], "ii", "g1")),
    ("C2. Toàn cảnh thế giới", (I, "Trạm và rác vũ trụ thật", ["?Sơ đồ trạm ISS", "?Rác vũ trụ quanh Trái Đất"], "i", "g1"), (II, "Bản đồ và trạm Ember", [V + "map-ngoai/tong-the-chuong-1.png", V + "khung-map/06-ember.png"], "ii", "g1")),
    ("C3. Ngoài trạm", (I, "Trạm hỏng có thật", ["@mir", "@sua-tram", "?Tiểu hành tinh"], "i", "b2"), (II, "Bãi xác tàu, Vương miện đá", [B + "bai-xe.png", B + "vuong-mien-da.png"], "ii", "g1")),
    ("C4. Trong trạm", (I, "Nơi sửa và nơi bán", ["?Khoang trong ISS", "?Xưởng cơ khí", "?Tàu thuyền buôn bán"], "i", "b2"), (II, "Xưởng và Cảng", [B + "xuong.png", B + "cang.png"], "ii", "g1")),
    ("D1. Cả dàn nhân vật", (I, "Hình khối gợi tính cách", ["?Tròn, vuông, tam giác", "?Ví dụ từ phim", "?Ví dụ từ game"], "i", "b2"), (II, "Mỗi người một dáng", [V + "so-co-chung.png", "=Bản tô đen", "=Màu riêng từng người"], "ii", "b2")),
    ("D2. Việt và Niamh", (I, "Bộ đồ du hành", ["@emu", "@soc-do", "?Mũ, găng", "?Ủng, ba lô"], "i", "c2"), (II, "Việt và Niamh", [N + "ngoai-viet.png", N + "ngoai-niamh.png"], "ii", "c2")),
    ("D3*. Người cứu được", (I, "Nghề của họ", ["?Kỹ sư giàn khoan", "?Phiên dịch viên"], "i", "g1"), (II, "Ingrid và Linh", [S + "ingrid.png", S + "linh.png"], "ii", "c2")),
    ("D4*. Phe đối đầu", (I, "Quyền lực và cải trang", ["?Lễ phục, quân phục", "?Vòng sáng tranh thánh", "?Cải trang"], "i", "b2"), (II, "Daskel và Maro", [S + "daskel.png", S + "maro.png"], "ii", "c2")),
    ("E1. Sinh vật trông hiền", (I, "Mượn dáng dưới nước", ["@thien-than-bien", "@ca-duoi"], "i", "g1"), (II, "Driftmoth, Skitter Ray", [D + "driftmoth-thuong.png", D + "skitter-ray-thuong.png"], "ii", "g1")),
    ("E2. Sinh vật nguy hiểm", (I, "Đi đàn và phóng điện", ["?Krill", "?Cá chình điện"], "i", "g1"), (II, "Sting Krill, Arc Eel", [D + "sting-krill-thuong.png", D + "arc-eel-thuong.png"], "ii", "g1")),
    ("F1. Dụng cụ", (I, "Đồ nghề có thật", ["@luoi", "@chich", "?Kìm cắt cứu hộ", "?Máy khoan"], "i", "c2"), (II, "Đồ nghề trong game", [f"{V}trang-bi/gp_{x}.png" for x in ("plasma_tether", "stasis_gun", "salvage_cutter", "mining_drill")], "ii", "c2")),
    ("F2*. Vật phẩm", (I, "Thứ nhặt được", ["@cap", "?Mảnh vỏ tàu", "?Quặng sắt", "?Bo mạch"], "i", "c2"), (II, "Vật phẩm trong game", [f"{V}icon-vat-pham/ic_res10{x}.png" for x in ("2_day_cap", "1_manh_vo", "3_quang_sat", "4_bo_mach")], "ii", "c2")),
    ("G1. Poster", (I, "Poster và bố cục", ["?Observer", "?The Ascent", "?Citizen Sleeper", "?Alien: Isolation"], "i", "c2"), (II, "Từ nháp tới bản cuối", [PO + "dien-anh/14b-bai-xac-tau-brush-phan.png", PO + "hai-muoi/11-roi-neo.png", PO + "dien-anh/8a-hai-nguoi-mot-con-luon.png"], "ii", "trai")),
    ("G2. Giao diện", (I, "Bảng điều khiển", ["?Buồng lái thật", "?Giao diện game tham khảo"], "i", "g1"), (II, "Ba màn giao diện", ["08-ui-art/menu-chinh/menu-v6.png", "08-ui-art/hop-thoai/thoai-v5.png", "08-ui-art/cai-dat/cai-dat-v6.png"], "ii", "g1 du")),
    ("H. Đúc kết", ("H", "Bảng hệ thống tư liệu", ["=Tư liệu, học được gì, dùng vào đâu, trang nào"], "i", "g1"), ("H", "Rút ra điều gì", ["=Kết luận"], "i", "g1")),
    ("H. Đúc kết", ("H", "Kế hoạch đồ án", ["=Sản phẩm và mốc thời gian"], "i", "g1"), ("H", "Nguồn tư liệu", ["=Danh sách ảnh, tác giả, đường dẫn"], "i", "g1")),
]
muc = [f'<div class="d"><div class="cap"><div class="tr rong"></div><div class="tr"><section class="bia"><img src="anh/bia.jpg"><img class="lg" src="../08-ui-art/logo/lead/the-novent-logo.png"><h2>Quyển tư liệu thực tập tốt nghiệp</h2></section></div></div><p>Bìa</p></div>']
for i, (ten, a, b) in enumerate(DOI):
    muc.append(f'<div class="d{" sao" if "*" in ten else ""}"><div class="cap">{trang(2 * i + 2, *a)}{trang(2 * i + 3, *b)}</div><p>{ten}</p></div>')
assert len(DOI) * 2 + 1 == 45
K = .1072
CSS = f"""@page{{size:297mm 210mm;margin:0}}*{{box-sizing:border-box;margin:0;padding:0}}body{{width:297mm;height:210mm;background:#CDC7DE;font-family:"Space Grotesk";color:#130C30;padding:15mm 6mm;-webkit-print-color-adjust:exact}}
.dau{{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6mm}}h1{{font-size:6mm}}.dau p{{font-size:2.9mm}}.dau b{{display:inline-block;width:3mm;height:3mm;margin:0 1mm 0 4mm;vertical-align:-.4mm;border:.2mm solid #130C30}}
.luoi{{display:grid;grid-template-columns:repeat(6,{420 * K}mm);justify-content:space-between;row-gap:5.5mm}}.d>p{{font-size:2.9mm;font-weight:600;margin-top:1.2mm}}.sao>p{{color:#5B47C7}}.cap{{display:flex}}.tr{{width:{210 * K}mm;height:{297 * K}mm;overflow:hidden}}
section{{width:210mm;height:297mm;transform:scale({K});transform-origin:0 0;padding:15mm;display:flex;flex-direction:column;gap:7mm;position:relative}}.i{{background:#F6F4FB}}.ii{{background:#1B1240;color:#F1EEFF}}
small{{font-size:9mm;font-weight:600;color:#5B47C7}}.ii small{{color:#FBA526}}h2{{font-size:18mm;line-height:1.05;letter-spacing:-.4mm;min-height:38mm}}section>i{{position:absolute;bottom:4mm;font:600 9mm "Space Grotesk";right:15mm}}.tr:first-child section>i{{right:auto;left:15mm}}
.g{{flex:1;min-height:0;display:grid;gap:6mm;grid-auto-rows:minmax(0,1fr);margin-bottom:8mm}}.c2{{grid-template-columns:1fr 1fr}}.b2{{grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1.5fr) minmax(0,1fr)}}.b2>:first-child{{grid-column:1/3}}.b1{{grid-template-rows:minmax(0,1.6fr) minmax(0,1fr)}}.trai{{grid-template-columns:1.9fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr))}}.trai>:first-child{{grid-row:1/3}}
.o{{min-height:0;min-width:0;display:grid;grid-template:100%/100%;place-items:center;overflow:hidden}}.o img{{width:100%;height:100%;object-fit:cover}}.o.t{{background:#E4DEFF;padding:5mm}}.o.t img{{object-fit:contain;min-height:0}}.du img{{object-fit:contain}}.o.mau{{border:.6mm solid #6B6390}}
.thieu{{border:1.2mm dashed #C9500C;background:#FFEBD6;color:#8F3606}}.chu{{background:#E4DEFF;color:#130C30}}.o span{{font-size:12mm;line-height:1.15;text-align:center;padding:4mm;font-weight:500}}
.vi{{background:#FBA526;color:#130C30;font-size:9mm;font-weight:700;padding:4mm 6mm;margin-bottom:9mm}}.k .vi{{display:none}}
.bia{{background:#150F38;color:#F1EEFF;padding:0}}.bia img{{width:210mm}}.bia .lg{{width:170mm;margin:4mm 15mm 0}}.bia h2{{font-size:15mm;margin:0 15mm}}"""
h = f"""<!doctype html><html lang="vi"><meta charset="utf-8"><title>Dàn thô</title><style>{CSS}</style><body><div class="dau"><h1>Dàn thô cả quyển, 45 trang</h1><p><b style="background:#F6F4FB"></b>I. Nghiên cứu, bên trái<b style="background:#1B1240"></b>II. Triển khai, bên phải<b style="background:#FFEBD6;border:.3mm dashed #C9500C"></b>Ảnh còn thiếu&nbsp;&nbsp;&nbsp; * Bỏ được nếu thiếu giờ</p></div><div class="luoi">{"".join(muc)}</div></body></html>"""
(O / "dan-tho.html").write_text(h, encoding="utf-8")
pdf = O / "dan-tho-a4.pdf"
subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000", f"--print-to-pdf={pdf}", (O / "dan-tho.html").as_uri()], check=True, capture_output=True, timeout=55)
d = pymupdf.open(pdf)
assert len(d) == 1, len(d)
d[0].get_pixmap(dpi=300).save(O / "dan-tho-a4.png")
print("thiếu", h.count('class="o thieu"'), "ảnh")
