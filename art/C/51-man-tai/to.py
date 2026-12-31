"""Tờ thử tranh màn tải GD-221: phủ kín màn (cover, neo giữa), chữ và thanh đặt như #tai trong index.html. python -B -X utf8 to.py <ra.webp> <tranh...>"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = pathlib.Path(__file__).resolve().parent; G = D.parents[2] / "projects/game-moi"
LOGO = Image.open(G / "greybox-web/anh/the-novent-logo.png").convert("RGBA")
def chu(co, dam=500): f = ImageFont.truetype(str(G / "tools/phong-goc/montserrat-wght.ttf"), round(co)); f.set_variation_by_axes([dam]); return f
def phu(t, r, c): k = max(r / t.width, c / t.height); w, h = r / k, c / k; x, y = (t.width - w) / 2, (t.height - h) / 2; return t.resize((r, c), Image.LANCZOS, (x, y, x + w, y + h))
def man(t, r, c, d=1):
    """r, c: cỡ cửa sổ theo px CSS. d: mật độ."""
    o = phu(t, r * d, c * d); g = ImageDraw.Draw(o, "RGBA"); w = min(r, c * 16 / 9) * d; h = w * 9 / 16; x0, y0 = (r * d - w) / 2, (c * d - h) / 2; X = lambda p: x0 + w * p / 100; Y = lambda p: y0 + h * p / 100
    lw = round(w * .416667); l = LOGO.resize((lw, round(LOGO.height * lw / LOGO.width)), Image.LANCZOS); o.paste(l, (round(X(29.1667)), round(Y(5.1852))), l)
    cao = w * .007292; b = [X(34.375), Y(86.1111), X(65.625), Y(86.1111) + cao]; v = max(1, round(w * .00104)); g.rounded_rectangle(b, cao / 2, (18, 18, 54, 200), (124, 138, 196), v); g.rounded_rectangle([b[0] + 2 * v, b[1] + 2 * v, b[0] + (b[2] - b[0]) * .64, b[3] - 2 * v], cao / 3, (242, 107, 29))
    f = chu(max(11 * d, w * .013542)); g.text((X(66.7708), Y(86.7593)), "64%", (243, 239, 230), f, "lm"); g.text((X(50), Y(91.4815)), "Shift lướt nhanh, thả tay là dừng", (243, 239, 230), f, "mm"); return o
if __name__ == "__main__":
    ra, *ds = sys.argv[1:]; CO = [(1915, 911, 1), (1366, 768, 1), (750, 260, 3)]; H = 380; rong = [round(H * r / c) for r, c, _ in CO]; R = sum(rong) + 20 * 4; to = Image.new("RGB", (R, 20 + (H + 60) * len(ds)), (70, 70, 74)); g = ImageDraw.Draw(to)
    for k, p in enumerate(ds):
        t = Image.open(p).convert("RGB"); y = 20 + k * (H + 60); a = np.asarray(phu(t, 1280, 720).convert("L")).astype(float); s = f"{pathlib.Path(p).stem.upper()}   sáng trung bình {a.mean():.0f}/255, phần tối hơn 50: {(a < 50).mean() * 100:.0f}%"; g.text((20, y), s, (255, 255, 255), chu(22, 600)); print(s, t.size); x = 20
        for (r, c, d), w in zip(CO, rong): to.paste(man(t, r, c, d).resize((w, H), Image.LANCZOS), (x, y + 32)); g.text((x + w, y), f"{r}x{c}", (210, 210, 210), chu(18), "ra"); x += w + 20
    to.save(ra, quality=90); print(to.size)
