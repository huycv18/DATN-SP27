"""Ghép tờ turnaround 1920x1080 một hàng: tách nền, đồng màu nhấn và vải, căn đỉnh, eo, đường chân, đặt nhãn, hàng tô đen.
Chạy: python -X utf8 ghep_xoay.py ingrid
"""
import colorsys
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

NEN, CHU, XAM = (230, 230, 230), (28, 33, 66), (110, 112, 125)
CAO, Y0, COT = 640, 84, (460, 860, 1240, 1650)
# tên, vai, chiều cao, màu nhấn, ảnh nguồn, khung x 4 góc
HANG = {"ingrid": ("INGRID", "Kỹ sư", "Cao 0,95 u", (0x6A, 0x8D, 0xB8), "gen/ingrid-xoay-d.png",
                   ((5, 445), (460, 875), (950, 1230), (1305, 1770)))}

# số buồng: chữ, rồi góc trên trái, trên phải, dưới trái của miếng vải trên tờ
SO = {"ingrid": ("03-A", ((475.5, 280.5), (520, 281.5), (477, 306.5)), ((908, 280), (945, 281), (913.5, 306.5)))}
DUYET = {"ingrid": "GDM duyệt 2026-12-24"}


def font(co, dam=True):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def tach(im):
    """Nền là vùng gần màu nền nối với mép ảnh, cộng các khe kín đúng màu nền. Trả RGBA cả ảnh."""
    a = np.asarray(im, float)
    nen = np.median(a[:30].reshape(-1, 3), 0)
    lech = np.abs(np.asarray(im.filter(ImageFilter.MedianFilter(3)), float) - nen).max(2)
    vung, n = ndimage.label(lech < 12)
    mep = np.unique(np.r_[vung[0], vung[-1], vung[:, 0], vung[:, -1]])
    la_nen = np.isin(vung, mep[mep > 0])
    for i, o in enumerate(ndimage.find_objects(vung), 1):
        m = vung[o] == i
        if m.sum() > 150 and i not in mep and np.abs(np.median(a[o][m], 0) - nen).max() < 3:
            la_nen[o] |= m
    # mép mềm: độ đục theo độ đậm của nét so với nền, chỉ ở 2 px sát nền
    duc = np.where(la_nen, 0, 1.0)
    vien = ndimage.binary_dilation(la_nen, iterations=2) & ~la_nen
    duc[vien] = np.clip(np.abs(a - nen).max(2)[vien] / 110, 0, 1)
    mau = np.clip((a - nen * (1 - duc[..., None])) / np.maximum(duc, .05)[..., None], 0, 255)
    return Image.fromarray(np.dstack([mau, duc * 255]).round().astype("uint8"), "RGBA")


def dong(im, dich, vai=(0xDE, 0xDE, 0xDC)):
    """Kéo mảng màu nhấn và vải về đúng mã, nhân theo kênh nên giữ nét, bóng, hạt giấy."""
    a = np.asarray(im, float).copy()
    h, s, v = [c.astype(float) for c in np.moveaxis(np.asarray(im.convert("RGB").convert("HSV")), 2, 0)]
    hd = colorsys.rgb_to_hsv(*[c / 255 for c in dich])[0] * 255
    than = a[..., 3] > 200
    for ten, m, ma in (("nhấn", (np.abs(h - hd) < 10) & (s > 75) & (v > 120) & than, dich), ("vải", (s < 48) & (v > 195) & ((h < 45) | (h > 215)) & than, vai)):
        goc = np.median(a[m][:, :3], 0)
        w = np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
        a[..., :3] = a[..., :3] * (1 - w) + np.clip(a[..., :3] * np.array(ma) / goc, 0, 255) * w
        sau = np.median(a[m][:, :3], 0)
        print(ten, goc, "->", sau.round())
        assert np.abs(sau - ma).max() < 8, sau
    return Image.fromarray(a.round().astype("uint8"), "RGBA")


def so_buong(to, chu, a, b, c):
    """Đặt chữ vào giữa miếng vải, xô theo hai cạnh của nó."""
    k, (r, t) = 8, [np.hypot(q[0] - a[0], q[1] - a[1]) for q in (b, c)]
    o = Image.new("L", (round(r * k), round(t * k)))
    ImageDraw.Draw(o).text((o.width / 2, o.height / 2), chu, font=font(round(min(t * .56, r * .32) * k)), fill=235, anchor="mm")
    m = np.array([[(b[0] - a[0]) / o.width, (c[0] - a[0]) / o.height, a[0]], [(b[1] - a[1]) / o.width, (c[1] - a[1]) / o.height, a[1]], [0, 0, 1]])
    lon = o.transform((to.width * k // 4, 60 * k), Image.AFFINE, tuple((np.linalg.inv(m) @ np.array([[1 / k, 0, int(a[0]) - 10], [0, 1 / k, int(a[1]) - 10], [0, 0, 1]]))[:2].ravel()), Image.BICUBIC)
    to.paste(CHU, (int(a[0]) - 10, int(a[1]) - 10), lon.resize((lon.width // k, 60), Image.LANCZOS))


def main(ai):
    ten, vai, cao, mau, f, khung = HANG[ai]
    im = dong(tach(Image.open(f).convert("RGB")), mau)
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 104), ten, font=font(46), fill=mau)
    d.text((40, 170), vai, font=font(24), fill=CHU)
    d.text((40, 206), cao, font=font(24), fill=CHU)
    for t, y in (("Đỉnh búi tóc", Y0), ("Đường chân", Y0 + CAO)):
        d.line((290, y, 1890, y), fill=(196, 198, 206))
        d.text((280 - d.textlength(t, font=font(15, False)), y - 11), t, font=font(15, False), fill=XAM)
    d.text((40, 850), "Tô đen", font=font(24), fill=CHU)
    for (x0, x1), x, goc in zip(khung, COT, ("Trước", "3/4", "Nghiêng", "Sau")):
        c = im.crop((x0, 0, x1, im.height))
        c = c.crop(c.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox())
        print(goc, c.size)
        c = c.resize((round(c.width * CAO / c.height), CAO), Image.LANCZOS)
        to.paste(c, (x - c.width // 2, Y0), c)
        d.text((x - d.textlength(goc, font=font(24)) / 2, Y0 + CAO + 14), goc, font=font(24), fill=mau)
        n = c.getchannel("A").resize((round(c.width * 216 / CAO), 216), Image.LANCZOS)
        to.paste(CHU, (x - n.width // 2, 800), n)
    for o in SO.get(ai, ("",))[1:]:
        so_buong(to, SO[ai][0], *o)
    d.text((40, 1036), "Ảnh AI, concept, " + DUYET.get(ai, "chưa duyệt"), font=font(14, False), fill=XAM)
    to.save(f"turnaround-{ai}.png")


if __name__ == "__main__":
    main(sys.argv[1])
