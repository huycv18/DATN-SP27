"""Hai người đồ ngoài mới nhìn xiên 45 độ (ART-64 B1): lượt v2a, ba lô Niamh lấy ở lượt v2b, màu nhấn theo nhan-vat/chinh.
Chạy: python -X utf8 nguoi_xien.py  (ra gen/nguoi-xien-v2.png, to-kiem-nguoi-xien-v2.png). Bố cục như v1: Việt nửa trái, Niamh nửa phải."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

D = Path(__file__).resolve().parent
CHINH = D.parent / "nhan-vat/chinh/gen"
NEN = (120, 200, 120)
BA_LO = [(1130, 128), (1236, 128), (1238, 212), (1262, 246), (1240, 268), (1228, 300), (1222, 330), (1218, 425), (1130, 425)]
mo = lambda t: np.asarray(Image.open(t).convert("RGB"), float)


def nhan(a, ai):
    """Mảng màu nhấn: cam của Việt, mận của Niamh."""
    r, g, b = np.moveaxis(a, 2, 0)
    return (r > 215) & (r - b > 130) & (g > 90) & (g < 175) & (r - g > 70) if ai == "viet" else (r > 140) & (r - g > 65) & (b - g > 25) & (r - b > 10)


def keo_nhan(a, ai):
    """Kéo màu nhấn của mảng ảnh a (sửa tại chỗ) về đúng màu trên tờ bốn góc mới."""
    s = mo(CHINH / {"viet": "viet-ngoai-xoay3-1.png", "niamh": "niamh-ngoai-xoay-v3-3.png"}[ai])
    rgb = a[..., :3]
    dich, goc = (np.median(v[nhan(v, ai)], 0) for v in (s, rgb))
    k = ndimage.gaussian_filter(nhan(rgb, ai).astype(float), .8)[..., None]
    rgb[:] = np.clip(rgb * (1 + k * (dich / goc - 1)), 0, 255)
    print(ai, "màu nhấn", goc.round(), "->", dich.round())


def main():
    a, b = mo(D / "gen/nguoi-xien-v2a-1.png"), mo(D / "gen/nguoi-xien-v2b-1.png")
    m = Image.new("L", (a.shape[1], a.shape[0]))
    ImageDraw.Draw(m).polygon(BA_LO, fill=255)
    w = np.asarray(m.filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
    a = a * (1 - w) + b * w
    for ai, x in (("viet", slice(0, 887)), ("niamh", slice(887, None))):
        keo_nhan(a[:, x], ai)
    r, g, bl = np.moveaxis(a, 2, 0)
    xanh = (g - r > 45) & (g - bl > 45)
    a[xanh] = NEN  # nền phẳng một màu
    l, n = ndimage.label(~xanh)
    to = np.argsort(ndimage.sum_labels(~xanh, l, range(1, n + 1)))[::-1] + 1
    a[np.isin(l, to[2:])] = NEN  # vụn
    hop = sorted((ndimage.find_objects(l)[i - 1] for i in to[:2]), key=lambda h: h[1].start)
    cao = [h[0].stop - h[0].start for h in hop]
    print("cao px", cao, "tỉ lệ", round(cao[1] / cao[0], 3))
    assert hop[0][1].stop < 887 < hop[1][1].start and abs(cao[1] / cao[0] - .94) < .02
    ra = Image.fromarray(a.round().astype("uint8"))
    ra.save(D / "gen/nguoi-xien-v2.png")

    f = lambda n, dam=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), n)
    from ghep import nguoi, tach
    t = Image.new("RGB", (1920, 1080), (230, 230, 230))
    d = ImageDraw.Draw(t)
    d.text((40, 24), "Hai người nhìn xiên 45 độ, đồ ngoài mới", font=f(32, True), fill=(28, 33, 66))
    im = tach(D / "gen/nguoi-xien-v2.png", khe=60)
    U, Y = 600, 760
    for ten, u, h, x in (("Việt 1,0 u", 1, hop[0], 420), ("Niamh 0,94 u", .94, hop[1], 960)):
        c = im.crop((h[1].start, h[0].start, h[1].stop, h[0].stop))
        for uu, xx, yy in ((U, x, Y), (108, 1450 + (x - 420) // 4, 980)):
            c2 = c.resize((round(c.width * u * uu / c.height), round(u * uu)), Image.LANCZOS)
            t.paste(c2, (xx - c2.width // 2, yy - c2.height), c2)
        d.text((x, Y + 14), ten, font=f(24, True), fill=(28, 33, 66), anchor="ma")
    for y, x1 in ((Y, 1200), (980, 1890)):
        d.line((60 if y == Y else 1300, y, x1, y), fill=(120, 122, 135))
    cu = Image.open(D / "gen/nguoi-xien-v1-1.png").convert("RGB").resize((640, 320), Image.LANCZOS)
    t.paste(cu, (1240, 100))
    t.paste(ra.resize((640, 320), Image.LANCZOS), (1240, 480))
    d.text((1240, 72), "Bản cũ v1", font=f(18), fill=(28, 33, 66))
    d.text((1240, 452), "Bản mới v2, cùng bố cục", font=f(18), fill=(28, 33, 66))
    d.text((1300, 992), "Cỡ trong game: 108 px một u", font=f(18), fill=(28, 33, 66))
    d.text((40, 1050), "Ảnh AI, concept, chưa duyệt", font=f(14), fill=(110, 112, 125))
    t.save(D / "to-kiem-nguoi-xien-v2.png")


if __name__ == "__main__":
    main()
