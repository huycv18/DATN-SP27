"""Pa-nô in 1200 x 1700 mm, bố cục theo ảnh mẫu người dùng đưa 2026-12-25.
python -X utf8 dung.py [ten=#mã nền ...]  ->  tam/, pano.html, pano-1200x1700.pdf, pano-xem.png
Có tham số thì chỉ ra tam/thu-<ten>.png để so màu nền. Đổi hình: sửa các bảng dưới đây. Số đo trong trang là mm."""
import subprocess
import sys
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image

O = Path(__file__).resolve().parent
C = O.parents[1]
TAM = O / "tam"
TAM.mkdir(exist_ok=True)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
NEN = "#4A36A8"
V2 = C / "16-concept-art-v2"

POSTER = C / "12-nhan-dien/poster/dien-anh/14c-bai-xac-tau-funtap.png"
LOGO = C / "08-ui-art/logo/lead/the-novent-logo.png"
MAU = ["#130C30", "#5B47C7", "#AEBDFF", "#FBA526", "#E6E6E6"]
CANH = [  # bộ tỉ lệ người dùng tự kéo, sáu cảnh cùng một thước
    ("4-kho-can-cau-theo-keo-v2", "Việt", "Người chơi", "#C9500C"), ("1-cong-vom-hanh-tinh-theo-keo-v2", "Niamh", "Người chơi", "#B81D7C"),
    ("3-xuong-canh-tay-may-theo-keo", "Ingrid", "Kỹ sư, mở Xưởng", "#2F62A8"), ("2-dai-dieu-khien-theo-keo", "Linh", "Thông dịch viên", "#6A4CB0"),
    ("6-thac-bac-them-theo-keo", "Maro", "Gián điệp của Daskel", "#3F7A1E"), ("5-be-da-phat-sang-theo-keo", "Daskel", "First Warden, kẻ cầm quyền", "#3F7A1E")]
NGOAI = {"viet": (212, 162, 758, 996), "niamh": (966, 212, 1326, 996)}  # ô cắt trong do-ngoai-hai-nguoi-chot-10
GOC = {"viet": [(240, 546), (652, 928), (1104, 1272), (1436, 1746)], "niamh": [(304, 478), (698, 882), (1116, 1264), (1500, 1680)]}
TEN = {"viet": ("Nguyễn Việt", "#C9500C", "Người truyền lửa. Khoảng 29 tuổi, kíp vận hành trạm Ember."),
       "niamh": ("Niamh Doyle", "#B81D7C", "Bộ não. Khoảng 36 tuổi, kíp vận hành trạm Ember.")}
MAN = [C / "08-ui-art/menu-chinh/menu-v6.png", C / "08-ui-art/hop-thoai/thoai-v5.png", C / "08-ui-art/cai-dat/cai-dat-v6.png"]
LUONG = [(3, 0, 0), (2, 0, 1), (3, 2, 2), (4, 1, 1)]  # trang, cột, hàng trong 18-ui/figcraft: trạm, bắt Driftlife, Xưởng, Cảng
MAP = ["n1-bai-xe-v7", "t3-cang-v4", "t2-xuong-v4", "n2-vuong-mien-da-v4"]
LOAI = [("driftmoth", "Driftmoth"), ("skitter-ray", "Skitter Ray"), ("sting-krill", "Sting Krill"), ("arc-eel", "Arc Eel")]
BI = ["gp_plasma_tether", "gp_mining_drill", "gp_stasis_gun", "gp_thermal_cutter", "gp_plasma_rifle", "gp_salvage_cutter"]


def jpg(im, ten):
    im.convert("RGB").save(TAM / ten, quality=95, subsampling=0)


def gon(f, ten):
    """Cắt sát phần có hình của một PNG nền trong."""
    im = Image.open(f).convert("RGBA")
    im = im.crop(im.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox())
    im.save(TAM / ten)
    return im.size


# logo của Lead: phóng 4 lần, siết lại mép cho sắc, không đổi hình hay màu
lg = Image.open(LOGO).convert("RGBA")
lg = lg.crop(lg.getbbox())
lon = np.asarray(lg.resize((lg.width * 4, lg.height * 4), Image.BICUBIC)).astype(np.float32)
lon[..., 3] = np.clip((lon[..., 3] - 128) * 3 + 128, 0, 255)
Image.fromarray(lon.astype(np.uint8)).save(TAM / "logo.png")

jpg(Image.open(POSTER), "poster.jpg")
for i, f in enumerate(MAN):
    jpg(Image.open(f), f"man-{i}.jpg")
for i, (t, c, h) in enumerate(LUONG):
    jpg(Image.open(C / f"18-ui/figcraft/trang-{t}.png").crop((624 * c, 20 + 378 * h, 624 * c + 576, 344 + 378 * h)), f"luong-{i}.jpg")
for f in MAP:
    jpg(Image.open(V2 / f"boi-canh-moi/{f}.png"), f"map-{f}.jpg")
jpg(Image.open(C / "18-ui/figcraft/nen/tram-xong.webp"), "tram.jpg")
for f, _ in LOAI:
    gon(V2 / f"driftlife/chinh/v2/{f}-thuong.png", f"{f}.png")
for f in BI:
    gon(V2 / f"trang-bi/{f}.png", f"{f}.png")
VAT = sorted((V2 / "icon-vat-pham").glob("ic_*.png"))
VAT = [f for f in VAT if any(k in f.name for k in ("res10", "com10", "cgo101", "cgo151", "con101"))][:12]
assert len(VAT) == 12, [f.name for f in VAT]
for f in VAT:
    gon(f, f.name)
co = [gon(V2 / f"boi-canh-roi/{f}.png", f"canh-{i}.png") for i, (f, *_) in enumerate(CANH)]

# hai người chơi: nền tranh là #E6E6E6 đúng bằng nền ô, nên cắt chữ nhật là liền
ngoai = Image.open(V2 / "nhan-vat/chinh/do-ngoai-hai-nguoi-chot-10.png").convert("RGB")
for n, o in NGOAI.items():
    ngoai.crop(o).save(TAM / f"ngoai-{n}.png")
    g = Image.open(V2 / f"nhan-vat/chinh/turnaround-{n}-v3.png").convert("RGB")
    for i, (a, b) in enumerate(GOC[n]):
        g.crop((a, 182, b, 740)).save(TAM / f"goc-{n}-{i}.png")

# dải tiểu cảnh: cùng một thước, chung đường đáy
KHE = 14
K = (1060 - 36 - KHE * 5) / sum(w for w, _ in co)
canh = "".join(f'<figure style="width:{w * K:.1f}mm"><img src="tam/canh-{i}.png"><figcaption><b style="color:{m}">{t}</b>{v}</figcaption></figure>'
               for i, ((w, _), (_, t, v, m)) in enumerate(zip(co, CANH)))
print(f"tiểu cảnh {25.4 / K:.0f} dpi, cao nhất {max(h for _, h in co) * K:.0f} mm")

anh = lambda f, k="": f'<img class="{k}" src="tam/{f}">'
to = "".join(f'<div class="nguoi"><div class="goc">{"".join(anh(f"goc-{n}-{i}.png") for i in range(4))}</div>'
             f'<p><b style="color:{m}">{t}</b>{v}</p></div>' for n, (t, m, v) in TEN.items())
o = lambda ten, k, trong: f'<div class="o {k}"><h3>{ten}</h3><div>{trong}</div></div>'
html = lambda nen: f"""<!doctype html><html lang="vi"><meta charset="utf-8"><title>The Novent, pa-nô 1200 x 1700 mm</title><style>
@page{{size:1200mm 1700mm;margin:0}} html{{background:{nen}}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1200mm;height:1700mm;position:relative;overflow:hidden;background:{nen};color:#231A4A;font:7.4mm/1.3 "Space Grotesk";-webkit-print-color-adjust:exact}}
body>*{{position:absolute}} img{{display:block}} h3{{font-size:8.4mm;line-height:1;font-weight:600}}
.logo{{left:70mm;top:66mm;width:620mm;height:270mm;background:#130C30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20mm}}
.logo img{{width:540mm}} .logo p{{font-size:14mm;line-height:1;letter-spacing:1.2mm;color:#F1EEFF}}
.mau{{left:70mm;top:352mm;width:620mm;height:26mm;display:flex}} .mau i{{flex:1}}
.to{{left:70mm;top:394mm;width:620mm;height:272mm;background:#E6E6E6;border-top:12mm solid #FBA526;display:flex;padding:0 14mm}}
.bay{{width:300mm;display:flex;align-items:center;justify-content:space-between}} .bay img{{height:232mm}} .bay img+img{{height:218mm}}
.phai{{flex:1;margin-left:14mm;padding-left:14mm;border-left:.6mm solid #B9B4CC;display:flex;flex-direction:column;justify-content:space-evenly}}
.goc{{display:flex;justify-content:space-between}} .goc img{{height:92mm}} .nguoi+.nguoi .goc{{padding:0 14mm}}
.nguoi p{{margin-top:3mm;font-size:7mm;line-height:1.25}} .nguoi b{{font-size:9.4mm;margin-right:3mm}}
.poster{{left:730mm;top:66mm;width:400mm;height:600mm;outline:5mm solid #CFC8FF}}
.canh{{left:70mm;top:690mm;width:1060mm;height:232mm;background:#F6F4FB;display:flex;justify-content:space-between;align-items:flex-end;padding:0 18mm 10mm}}
.canh img{{width:100%}} .canh figcaption{{text-align:center;height:28mm;padding-top:5mm;font-size:8.6mm;white-space:nowrap;display:flex;flex-direction:column;align-items:center}} .canh b{{font-size:12mm;line-height:1.1}}
.cot{{top:944mm;height:679mm;display:flex;flex-direction:column;justify-content:space-between}} .cot img{{width:100%}}
.a{{left:70mm;width:283mm}} .b{{left:367mm;width:466mm}} .c{{left:847mm;width:283mm}}
.doi{{display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:4.6mm}} .doi img{{width:139.2mm}} .b .doi img{{width:226mm}}
.o{{height:159.2mm;background:#E6E6E6;padding:9mm 11mm;display:flex;flex-direction:column}}
.o>div{{flex:1;min-height:0;display:grid;place-items:center;margin-top:5mm}} .o img{{width:auto;max-width:100%;max-height:100%}}
.loai>div{{grid-template:1fr 1fr/1fr 1fr;gap:3mm}} .loai figure{{display:flex;flex-direction:column;align-items:center;gap:2mm;font-size:7.4mm;line-height:1}} .loai img{{height:48mm;max-width:112mm;object-fit:contain}}
.bi>div{{grid-template:1fr 1fr/repeat(3,1fr);gap:5mm 8mm}} .bi img{{height:57mm;object-fit:contain}}
.vat{{background:#130C30;color:#F1EEFF}} .vat>div{{grid-template:repeat(3,1fr)/repeat(4,1fr);gap:4mm}} .vat img{{height:37mm;object-fit:contain}}
.chan{{left:70mm;top:1643mm;width:1060mm;display:flex;justify-content:space-between;font-size:7mm;line-height:1;color:#DDD6FF}}
</style><body>
<div class="logo">{anh("logo.png")}<p>Nhặt từng mảnh, dựng lại đường về.</p></div>
<div class="mau">{"".join(f'<i style="background:{m}"></i>' for m in MAU)}</div>
<div class="to"><div class="bay">{anh("ngoai-viet.png")}{anh("ngoai-niamh.png")}</div><div class="phai">{to}</div></div>
{anh("poster.jpg", "poster")}
<div class="canh">{canh}</div>
<div class="cot a">{"".join(anh(f"man-{i}.jpg") for i in range(3))}<div class="doi">{"".join(anh(f"luong-{i}.jpg") for i in range(4))}</div></div>
<div class="cot b">{anh(f"map-{MAP[0]}.jpg")}{anh(f"map-{MAP[1]}.jpg")}<div class="doi">{anh(f"map-{MAP[2]}.jpg")}{anh(f"map-{MAP[3]}.jpg")}</div></div>
<div class="cot c">{anh("tram.jpg")}{o("Driftlife", "loai", "".join(f"<figure>{anh(f + '.png')}{t}</figure>" for f, t in LOAI))}{o("Trang bị", "bi", "".join(anh(f + ".png") for f in BI))}{o("Vật phẩm", "vat", "".join(anh(f.name) for f in VAT))}</div>
<div class="chan"><span>Ember Crew, 2027</span><span>Concept art có dùng ảnh AI</span></div>
</body></html>"""


def xuat(nen, trang, pdf):
    trang.write_text(html(nen), encoding="utf-8")
    subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=20000",
                    f"--print-to-pdf={pdf}", trang.as_uri()], check=True, capture_output=True, timeout=100)
    d = pymupdf.open(pdf)
    mm = [round(v / 72 * 25.4) for v in d[0].rect[2:]]
    assert len(d) == 1 and mm == [1200, 1700], (len(d), mm)
    d[0].draw_rect(d[0].rect + (-2, -2, 2, 2), color=None, fill=[int(nen[i:i + 2], 16) / 255 for i in (1, 3, 5)], overlay=False)  # lấp vệt trắng ở mép do làm tròn
    d.saveIncr()
    return d[0]


if len(sys.argv) > 1:
    for t in sys.argv[1:]:
        ten, nen = t.split("=")
        xuat(nen, O / "pano.html", TAM / "thu.pdf").get_pixmap(dpi=16).save(TAM / f"thu-{ten}.png")
    sys.exit()
pdf = O / "pano-1200x1700.pdf"
p = xuat(NEN, O / "pano.html", pdf)
p.get_pixmap(dpi=50).save(O / "pano-xem.png")
for ten, q in {"tren": (50, 50, 710, 680), "canh": (50, 680, 1150, 935), "duoi": (50, 930, 1150, 1670)}.items():
    p.get_pixmap(dpi=45, clip=[v * 72 / 25.4 for v in q]).save(TAM / f"soi-{ten}.png")
print("PDF 1200 x 1700 mm,", round(pdf.stat().st_size / 1e6, 1), "MB")
