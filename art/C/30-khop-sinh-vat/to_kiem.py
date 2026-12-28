"""Tờ nộp GDM: bộ phận rời, hình ráp lại từ JSON cạnh tranh gốc, và vài dáng thử. python -B -X utf8 to_kiem.py DL-G01 ra.png"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import cat as K
F = lambda n, b=1: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib" if b else "segoeui") + ".ttf", n)
DANG = {"DL-G01": [
    ("Cánh lên", dict(canhTruocT=(20, .9), canhTruocP=(-16, .95), canhSauT=8, canhSauP=-8, rauT=-6, rauP=-6)),
    ("Cánh ngang, khép nửa", dict(canhTruocT=(-6, .62), canhTruocP=(8, .62), rauT=4, rauP=4)),
    ("Cánh xuống", dict(canhTruocT=(-30, .85), canhTruocP=(30, .85), canhSauT=-14, canhSauP=14, rauT=10, rauP=10)),
    ("Hoảng, lao", dict(than=-14, canhTruocT=(-26, .5), canhTruocP=(-6, .75), canhSauT=-20, canhSauP=20, rauT=25, rauP=25)),
    ("Trúng đòn", dict(than=16, canhTruocT=(25, .55), canhTruocP=(-20, 1), canhSauT=18, canhSauP=-10, rauT=-30, rauP=-26)),
    ("Tê liệt, khép cánh", dict(canhTruocT=(-34, .42), canhTruocP=(34, .42), canhSauT=(10, .6), canhSauP=(-10, .6), rauT=30, rauP=-30))]}


GAME = 1080 / (2 * 5.7) / K.MAT_DO  # camera 5,7 trên màn 1080p


def tren(im, co, nen="#3b3f63"):
    o = Image.new("RGB", co, nen); q = im.copy(); q.thumbnail((co[0] - 10, co[1] - 10), Image.LANCZOS); o.paste(q, ((co[0] - q.width) // 2, (co[1] - q.height) // 2), q); return o


def main(ma, ra):
    k = K.CON[ma]; du, to, bo, co = K.xuat(ma); du = json.loads((K.RA / f"{ma}.json").read_text("utf8")); to = Image.open(K.RA / f"{ma}.webp").convert("RGBA")
    o = Image.new("RGB", (1880, 1330), "#1E2142"); d = ImageDraw.Draw(o); d.text((30, 18), f"{ma}: bộ phận có khớp (GD-149)", font=F(34), fill="#F3EFE6")
    n = len(bo); w = (1820 - 10 * (n - 1)) // n
    for i, (b, a) in enumerate(bo):
        im = Image.fromarray(a.round().astype("uint8"), "RGBA"); im = im.crop(im.getbbox()); o.paste(tren(im, (w, 250)), (30 + i * (w + 10), 75)); d.text((34 + i * (w + 10), 330), b["ten"], font=F(20, 0), fill="#F3EFE6")
    cu = Image.open(K.RA.parent / k["cu"]).convert("RGBA"); goc = K.rap(du, to); W, H = du["khung"]["w"], du["khung"]["h"]
    mau = Image.new("RGBA", (W * 4, H * 4)); g = Image.open(K.C / k["tranh"]).convert("RGBA"); tl = K.MAT_DO / 216; q = g.resize((round(k["dat"][2] * tl * 4), round(k["dat"][2] * tl * 4 * g.height / g.width)), Image.LANCZOS); mau.alpha_composite(q, (round(k["dat"][0] * tl * 4), round(k["dat"][1] * tl * 4)))
    nho = lambda im: np.asarray(im.convert("RGBa").resize((W // 2, H // 2), Image.BOX), float); lech = np.abs(nho(goc) - nho(mau)).max(2); vung = (nho(goc)[..., 3] > 20) | (nho(mau)[..., 3] > 20); dat = (lech[vung] <= 24).mean() * 100
    x0, y0, x1, y1 = mau.getbbox(); e = 60; hop = (max(0, x0 - e), max(0, y0 - e), min(W * 4, x1 + e), min(H * 4, y1 + e))
    for i, (t, im) in enumerate((("Tranh gốc đã duyệt", mau), (f"Ráp lại từ JSON, {dat:.1f}% điểm khớp ở cỡ game", goc), ("Tấm cũ trong game, phóng to", cu.resize((W * 4, H * 4), Image.BICUBIC)))): o.paste(tren(im.crop(hop), (600, 400)), (30 + i * 610, 385)); d.text((34 + i * 610, 790), t, font=F(20, 0), fill="#F3EFE6")
    for i, (t, g) in enumerate(DANG[ma]): o.paste(tren(K.rap(du, to, g).crop((0, 0, W * 4, H * 4)), (295, 270)), (30 + i * 305, 850)); d.text((34 + i * 305, 1125), t, font=F(20, 0), fill="#F3EFE6")
    x = 30
    for t, g in [("", {})] + DANG[ma]: im = K.rap(du, to, g).resize((round(W * GAME), round(H * GAME)), Image.LANCZOS); o.paste(tren(im, (150, 130)), (x, 1170)); x += 160
    d.text((x + 10, 1210), "Cỡ thật trong game, camera 5,7", font=F(20, 0), fill="#F3EFE6"); o.save(ra); print(f"khớp {dat:.2f}%")


main(*sys.argv[1:3])
