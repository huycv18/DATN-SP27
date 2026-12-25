"""Nền cho các ô trắng của pa-nô: gradient, vệt phấn, họa tiết chìm lấy từ poster. Đọc pano.html và tam/ do dung.py sinh ra, không sửa chúng.
python -X utf8 -I dung_nen.py  ->  nen/, pano-nen.html, pano-nen-1200x1700.pdf, pano-nen-xem.png"""
import importlib.util
import re
import subprocess
import sys
from pathlib import Path

sys.dont_write_bytecode = True
import numpy as np
import pymupdf
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
C, TAM, N = O.parents[1], O / "tam", O / "nen"
N.mkdir(exist_ok=True)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
q = importlib.util.spec_from_file_location("phan", C / "08-ui-art/cai-dat/dung_v3.py")
P = importlib.util.module_from_spec(q)
q.loader.exec_module(P)  # nét phấn của giao diện đã chốt
P.rng = np.random.default_rng(17)
MAP = {"bay/cang": 90, "bay/xuong": 130, "bay/bai-xe": 110, "bay/vuong-mien-da": 100}  # nguoi_bay.py, số là mép trên khi cắt khung ngang 523 x 223.7 mm
X = 2  # px mỗi mm lúc vẽ, xuất gấp đôi
rgb = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))

# họa tiết: tách lớp theo độ sáng của tranh poster
c = np.asarray(Image.open(O.parent / "poster/dien-anh/gen/d13-cam.png").convert("L").resize((800, 1200), Image.BOX), np.float32)
t = (c - np.percentile(c, .5)) / (np.percentile(c, 99.5) - np.percentile(c, .5))
XA = Image.fromarray((ndimage.binary_opening((t > .5) & (t < .82))[330:740, :330] * 255).astype(np.uint8))      # sườn tàu và lươn
TRAM = Image.fromarray((ndimage.binary_opening(t < .56)[30:760, 330:] * 255).astype(np.uint8))                 # trạm


def nen(ten, rong, cao, day, dinh, toi, vet, hoa=(), dom=(), sao=0, het=.62):
    """day: màu đáy. dinh: màu mép trên, loang hết ở het. vet: (số vệt, màu, đậm). hoa: (mặt nạ, x, y, cao mm, màu, đậm). dom: (x, màu)."""
    w, h = P.W, P.H = round(rong * X), round(cao * X)
    y = np.linspace(0, 1, h, dtype=np.float32)[:, None]
    lo = np.clip(1 - y / het, 0, 1) ** 1.5 * toi + (P.nhieu((h, w), (28, 90)) - .5).astype(np.float32) * .12 * np.clip(1 - y / het, 0, 1)
    im = Image.new("RGB", (w, h), rgb(day))
    son = lambda m, mau, dam: im.paste(rgb(mau), (0, 0), Image.fromarray((np.clip(m * dam, 0, 1) * 255).astype(np.uint8)))
    son(lo, dinh, 1)
    for mat, hx, hy, hc, mau, dam in hoa:
        k = mat.resize((round(mat.width * hc * X / mat.height), round(hc * X)), Image.LANCZOS)
        im.paste(rgb(mau), (round(hx * X), round(hy * X)), k.point(lambda v: round(v * dam)))
    n, mau, dam = vet
    m = np.zeros((h, w), np.float32)
    for _ in range(n):  # vệt ngang hơi xiên, dày ở mép trên và rải nhẹ sát đáy
        yy = h * (P.rng.beta(1, 3.2) * .6 if P.rng.random() < .75 else P.rng.uniform(.86, 1))
        x, d = P.rng.uniform(0, w), P.rng.uniform(.12, .34) * min(w, 900)
        m = np.maximum(m, P.quet((x - d, yy + d * .07), (x + d, yy - d * .07), (10, 26), .9, .3, 30))
    son(m, mau, dam)
    for x, mau in dom:  # vầng phấn sau lưng từng người
        m = np.zeros((h, w), np.float32)
        for i in range(9):
            yy, d = h * (.2 + i * .062), (46 - abs(i - 4) * 5) * X
            m = np.maximum(m, P.quet((x * X - d + P.rng.uniform(-12, 12), yy + 16), (x * X + d + P.rng.uniform(-12, 12), yy - 16), (24, 40), .85, .2, 40))
        son(m, mau, .30)
    im = im.resize((w * 2, h * 2), Image.BICUBIC)
    d = ImageDraw.Draw(im)
    for _ in range(sao):
        x, yy, r = P.rng.uniform(0, w * 2), P.rng.uniform(0, h * 2), P.rng.choice([2, 2, 3])
        d.ellipse((x - r, yy - r, x + r, yy + r), fill=(206, 200, 250))
    im.save(N / f"{ten}.jpg", quality=93, subsampling=0)


TIM, NHAT, SANG = "#5B47C7", "#8E80E8", "#F6F4FB"
nen("to", 620, 260, SANG, NHAT, .95, (22, "#C9C0FF", .55), [(XA, -6, 128, 140, "#B9AEF0", .30), (TRAM, 475, 40, 226, "#B9AEF0", .22)])
CX = (114, 319, 484, 607, 763, 957)
nen("canh", 1060, 232, SANG, NHAT, .95, (34, "#C9C0FF", .5), [(XA, 0, 40, 160, "#B9AEF0", .22), (TRAM, 923, 20, 214, "#B9AEF0", .22)],
    list(zip(CX, ("#FFB56B", "#F59AD0", "#8FBBF2", "#BFA2F5", "#A9D88A", "#A9D88A"))))
nen("trang", 1200, 1700, "#33238A", "#5A46C4", 1, (70, "#6A57D2", .35), het=1)

# hai người chơi nằm trên nền xám liền, phải lột nền mới thấy gradient phía sau
for f in [*TAM.glob("ngoai-*.png"), *TAM.glob("goc-*.png")]:
    a = np.asarray(Image.open(f).convert("RGB")).astype(np.int16)
    xam = np.abs(a - 230).max(-1) <= 5
    nhan, so = ndimage.label(xam)
    to = np.bincount(nhan.ravel()) > 260
    to[0] = False
    bo = to[nhan]
    le = np.unique(np.concatenate([nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    assert .3 < bo.mean() < .9, (f.name, bo.mean())
    al = ndimage.gaussian_filter((~ndimage.binary_dilation(bo)).astype(np.float32), .6)
    Image.fromarray(np.dstack([a.astype(np.uint8), (al * 255).astype(np.uint8)]), "RGBA").save(N / f.name)

html = (O / "pano.html").read_text(encoding="utf-8")
for k in ("logo", "to", "canh", "cot a", "chan"):
    assert f'class="{k}"' in html, k
ing = Image.open(C / "16-concept-art-v2/boi-canh-roi/3-xuong-canh-tay-may-ingrid-to.png")  # người dùng muốn Ingrid to hơn
ing.crop(ing.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox()).save(N / "canh-2.png")
assert html.count("tam/canh-2.png") == 1
html = html.replace("tam/canh-2.png", "nen/canh-2.png")
for f in [*N.glob("ngoai-*.png"), *N.glob("goc-*.png")]:
    html = html.replace(f"tam/{f.name}", f"nen/{f.name}")
# phần dưới: người dùng bỏ dòng chân trang, sơ đồ trạm, Driftlife, trang bị, vật phẩm và bốn màn luồng chơi, thay bằng ba màn UI to và bốn map
for i, (m, tren) in enumerate(MAP.items()):
    Image.open(C / "16-concept-art-v2/boi-canh-moi" / f"{m}.png").convert("RGB").crop((0, tren, 1920, tren + 821)).save(N / f"map-{i}.jpg", quality=95, subsampling=0)
hang = lambda k, ds: f'<div class="h{k}">{"".join(f'<img src="{x}">' for x in ds)}</div>'
duoi = '<div class="duoi">' + hang(3, [f"tam/man-{i}.jpg" for i in range(3)]) + hang(2, ["nen/map-0.jpg", "nen/map-1.jpg"]) + hang(2, ["nen/map-2.jpg", "nen/map-3.jpg"]) + "</div>\n"
html, n = re.subn(r'<div class="cot a">.*<div class="chan">.*?</div>', duoi, html, flags=re.S)
assert n == 1
anh = lambda t: f"background:url(nen/{t}.jpg) 0 0/100% 100%"
html = html.replace("</style>", f"""
body{{{anh("trang")}}} .to{{{anh("to")}}} .canh{{{anh("canh")}}}
.duoi{{left:70mm;top:944mm;width:1060mm;height:679mm;display:flex;flex-direction:column;justify-content:space-between}} .duoi div{{display:flex;justify-content:space-between}}
.duoi .h2 img{{width:523mm;height:223.7mm}} .duoi .h3{{margin-bottom:8mm}} .duoi .h3 img{{width:344mm}}
.ten{{left:70mm;top:8mm;width:174mm;height:50mm;background:#fff;color:#1A1A1A;border:.5mm solid #1A1A1A;display:grid;grid-template:repeat(3,1fr)/46mm 1fr;font:7.6mm/1 "Times New Roman"}}
.ten img{{grid-row:1/4;place-self:center;width:30mm}} .ten p{{border-left:.4mm solid #1A1A1A;padding-left:4.5mm;display:flex;align-items:center;white-space:nowrap}} .ten p+p{{border-top:.4mm solid #1A1A1A}}
</style>""").replace("<body>", """<body>
<div class="ten"><img src="logo-truong.svg"><p>HỌ VÀ TÊN: NGUYỄN ANH THƠ</p><p>LỚP: DH22ĐhG</p><p>GVHD: LÊ HUY</p></div>""")
(O / "pano-nen.html").write_text(html, encoding="utf-8")
pdf = O / "pano-nen-1200x1700.pdf"
subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=20000",
                f"--print-to-pdf={pdf}", (O / "pano-nen.html").as_uri()], check=True, capture_output=True, timeout=150)
d = pymupdf.open(pdf)
mm = [round(v / 72 * 25.4) for v in d[0].rect[2:]]
assert len(d) == 1 and mm == [1200, 1700], (len(d), mm)
d[0].draw_rect(d[0].rect + (-2, -2, 2, 2), color=None, fill=[v / 255 for v in rgb("#4632A6")], overlay=False)  # lấp vệt trắng ở mép do làm tròn
d.saveIncr()
d[0].get_pixmap(dpi=50).save(O / "pano-nen-xem.png")
for ten, o in {"tren": (50, 0, 710, 680), "canh": (50, 680, 1150, 935), "duoi": (50, 930, 1150, 1670)}.items():
    d[0].get_pixmap(dpi=45, clip=[v * 72 / 25.4 for v in o]).save(N / f"soi-{ten}.png")
print("PDF 1200 x 1700 mm,", round(pdf.stat().st_size / 1e6, 1), "MB")
