"""Ghép ảnh so sánh và bảng số từ chup.mjs. python -B -X utf8 ghep.py <thư mục ảnh> -> to-so-sanh.png, bảng in ra màn hình"""
import sys, json, pathlib
from PIL import Image, ImageDraw, ImageFont
A = pathlib.Path(sys.argv[1]); D = pathlib.Path(__file__).resolve().parent; P = D.parents[3] / "projects/game-moi/greybox-web/phong/montserrat.woff"
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
C = [("nay", "Hiện tại"), ("a", "A. Cột trái ngang bình kính"), ("b", "B. Logo trên, mục neo xuống sàn (Art nghiêng về)")]; H = [(1920, 1080, "co", "Máy tính 1920 x 1080, có ván lưu"), (1920, 1080, "chua", "Máy tính 1920 x 1080, chưa có ván lưu"), (844, 390, "co", "Điện thoại 844 x 390, có ván lưu"), (844, 390, "chua", "Điện thoại 844 x 390, chưa có ván lưu"), (750, 260, "co", "Điện thoại 750 x 260, có ván lưu"), (750, 260, "chua", "Điện thoại 750 x 260, chưa có ván lưu")]
W = 900; cao = 70 + sum(round(W * h / w) + 50 for w, h, *_ in H); o = Image.new("RGB", (3 * W + 80, cao), "#ECEAF0"); d = ImageDraw.Draw(o); y = 70
for i, (_, t) in enumerate(C): d.text((20 + i * (W + 20), 16), t, "#1D2045", F(32, 700))
for w, h, l, t in H:
    d.text((20, y), t, "#5A5D80", F(24)); y += 34; hh = round(W * h / w)
    for i, (p, _) in enumerate(C): o.paste(Image.open(A / f"{p}-{w}-{l}.png").convert("RGB").resize((W, hh), Image.LANCZOS), (20 + i * (W + 20), y))
    y += hh + 16
o.save(D / "to-so-sanh.png")
SANG = {1920: 1156, 844: 1156 * 844 / 1920, 750: 1156 * 750 / 1920}      # mép trái bình kính trên từng cỡ màn
for p in ("a", "b"):
    for w, h, l, _ in H:
        J = json.loads((A / f"{p}-{w}-{l}.json").read_text("utf8")); nut = [r for r in J if r[0].startswith("BUTTON")]; chu = [r for r in J if r[0][:2] in ("B ", "SM")]
        assert max(r[1] + r[3] for r in chu) < SANG[w] and max(r[2] + r[4] for r in J) <= h and min(r[4] for r in nut) >= (44 if w == 844 else 40), (p, w, l)
        assert all(a[2] + a[4] <= b[2] + .6 or abs(a[2] - b[2]) < 1 for a, b in zip(nut, nut[1:])), "chồng vùng bấm"
        if l == "co": print(p, w, " | ".join(f"{r[0]} {r[1]:g},{r[2]:g} {r[3]:g}x{r[4]:g}" for r in J))
