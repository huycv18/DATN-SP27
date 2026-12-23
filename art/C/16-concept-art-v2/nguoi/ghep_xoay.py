"""Ghép tờ turnaround 1920x1080 một hàng: tách nền, đồng màu nhấn và vải, căn đỉnh, eo, đường chân, đặt nhãn, hàng tô đen.
Chạy: python -X utf8 ghep_xoay.py ingrid | linh | daskel | maro-cai-trang | maro-lo-mat
"""
import colorsys
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

NEN, CHU, XAM = (230, 230, 230), (28, 33, 66), (110, 112, 125)
CAO, Y0, COT = 640, 84, (460, 860, 1240, 1650)
# tên, vai, chiều cao, màu nhấn, ảnh nguồn, khung x 4 góc
HANG = {"ingrid": ("INGRID", "Kỹ sư", "Cao 0,95 u", (0x6A, 0x8D, 0xB8), "gen/ingrid-xoay-e.png",
                   ((5, 445), (460, 875), (950, 1230), (1305, 1770))),
        "linh": ("LINH", "Thông dịch viên", "Cao 1,05 u", (0x8A, 0x7F, 0xC9), "gen/linh-xoay-b-1.png",
                 ((20, 400), (520, 800), (980, 1220), (1360, 1750))),
        "daskel": ("DASKEL", "First Warden", "Cao 2,0 u", (0x1C, 0x21, 0x42), "gen/daskel-xoay-d.png",
                   ((60, 390), (540, 780), (1020, 1190), (1380, 1710))),
        "maro-cai-trang": ("MARO", "Cải trang thương nhân", "Cao 1,7 u, khom", (0x6E, 0x74, 0x6C), "gen/maro-cai-trang-d.png",
                           ((60, 385), (520, 765), (990, 1190), (1370, 1700))),
        "maro-lo-mat": ("MARO", "Lộ mặt, The Wardens", "Cao 2,0 u", (0x1C, 0x21, 0x42), "gen/maro-lo-mat-b.png",
                        ((80, 365), (545, 765), (1020, 1175), (1395, 1690)))}
XUONG, LUC, NGOC = (0xED, 0xEB, 0xE0), (0x7C, 0xFC, 0x3A), (0xE2, 0xEA, 0xE4)
# người vẽ trên nền xám đậm: (màu gốc đo trên ảnh, bán kính, mã đích) để kéo từng mảng về đúng mã
KEO = {"linh": (((136, 125, 186), 24, (0x8A, 0x7F, 0xC9)), ((201, 196, 201), 16, (0xD0, 0xD1, 0xD6))),
       "daskel": (((149, 215, 74), 40, LUC), ((242, 229, 215), 18, XUONG)),
       "maro-cai-trang": (((218, 224, 211), 9, NGOC), ((195, 192, 180), 14, (0xA3, 0xA8, 0xA0), 17), ((147, 150, 148), 12, (0x7E, 0x83, 0x80), 12)),
       "maro-lo-mat": (((147, 238, 28), 28, LUC), ((227, 232, 212), 9, NGOC), ((244, 232, 216), 11, XUONG))}
DINH = {"ingrid": "Đỉnh búi tóc", "linh": "Đỉnh tai nghe", "daskel": "Đỉnh vòng sáng", "maro-cai-trang": "Đỉnh mũ", "maro-lo-mat": "Đỉnh đầu"}

# số buồng: chữ, rồi góc trên trái, trên phải, dưới trái của miếng vải trên tờ, và mép phải nếu miếng vải khuất sau thân
SO = {"ingrid": ("03-A", ((475.5, 280.5), (520, 281.5), (477, 306.5)), ((908, 280), (945, 281), (913.5, 306.5))),
      "linh": ("05-A", ((494.5, 236.5), (519.5, 236.5), (495.5, 258.5)), ((905.5, 236.5), (929, 236.5), (910.5, 257), 921.5))}
DUYET = dict.fromkeys(HANG, "GDM duyệt 2026-12-24")


def font(co, dam=True):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def tach(im, khe=3):
    """Nền là vùng gần màu nền nối với mép ảnh, cộng các khe kín đúng màu nền. Trả RGBA cả ảnh."""
    a = np.asarray(im, float)
    nen = np.median(a[:30].reshape(-1, 3), 0)
    lech = np.abs(np.asarray(im.filter(ImageFilter.MedianFilter(3)), float) - nen).max(2)
    vung, n = ndimage.label(lech < 12)
    mep = np.unique(np.r_[vung[0], vung[-1], vung[:, 0], vung[:, -1]])
    la_nen = np.isin(vung, mep[mep > 0])
    for i, o in enumerate(ndimage.find_objects(vung), 1):
        m = vung[o] == i
        if m.sum() > 150 and i not in mep and np.abs(np.median(a[o][m], 0) - nen).max() < khe:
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


def keo(im, bang):
    """Kéo từng mảng màu về mã đích theo khoảng cách màu, nhân theo kênh nên giữ nét, bóng, hạt giấy."""
    a = np.asarray(im, float).copy()
    g = a.copy()  # mặt nạ luôn tính trên ảnh gốc, để mảng vừa kéo không lọt vào mảng sau
    mo = np.asarray(im.convert("RGB").filter(ImageFilter.GaussianBlur(2)), float)
    for goc, bk, ma, *mem in bang:
        m = (np.abs(g[..., :3] - goc).max(2) < bk) & (g[..., 3] > 200) & (np.ptp(g[..., :3], 2) > .8 * np.ptp(goc) - 8)
        tl = np.array(ma) / np.median(g[m][:, :3], 0)
        w = np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
        w = np.maximum(w, m[..., None])  # đường mảnh vẫn đủ màu
        if mem:  # vải có vân: tắt dần theo khoảng cách màu của ảnh đã làm mờ, để không loang lổ
            w = np.clip(1 - (np.abs(mo - goc).max(2) - bk) / mem[0], 0, 1)[..., None]
        a[..., :3] = np.clip(a[..., :3] * (1 + w * (tl - 1)), 0, 255)
        sau = np.median(a[m][:, :3], 0)
        print(ma, "điểm", m.sum(), "ra", sau.round())
        assert np.abs(sau - ma).max() < 8, sau
    return Image.fromarray(a.round().astype("uint8"), "RGBA")


def so_buong(to, chu, a, b, c, mep=9999):
    """Đặt chữ vào giữa miếng vải, xô theo hai cạnh của nó."""
    k, (r, t) = 8, [np.hypot(q[0] - a[0], q[1] - a[1]) for q in (b, c)]
    o = Image.new("L", (round(r * k), round(t * k)))
    ImageDraw.Draw(o).text((o.width / 2, o.height / 2), chu, font=font(round(min(t * .56, max(r * .32, 9)) * k)), fill=235, anchor="mm")
    m = np.array([[(b[0] - a[0]) / o.width, (c[0] - a[0]) / o.height, a[0]], [(b[1] - a[1]) / o.width, (c[1] - a[1]) / o.height, a[1]], [0, 0, 1]])
    lon = o.transform((to.width * k // 4, 60 * k), Image.AFFINE, tuple((np.linalg.inv(m) @ np.array([[1 / k, 0, int(a[0]) - 10], [0, 1 / k, int(a[1]) - 10], [0, 0, 1]]))[:2].ravel()), Image.BICUBIC)
    lon.paste(0, (max(0, round((mep - int(a[0]) + 10) * k)), 0, lon.width + 99999, lon.height))
    to.paste(CHU, (int(a[0]) - 10, int(a[1]) - 10), lon.resize((lon.width // k, 60), Image.LANCZOS))


def hinh(ai):
    """Ảnh 4 góc đã tách nền và đúng mã màu."""
    im = tach(Image.open(HANG[ai][4]).convert("RGB"), 7 if ai in KEO else 3)
    im = keo(im, KEO[ai]) if ai in KEO else dong(im, HANG[ai][3])
    if ai == "maro-cai-trang":  # đường lục mờ 10% ở gáy, góc sau (hồ sơ nhân vật 2b.4)
        gay = im.crop((1534, 112, 1540, 178))
        im.paste(Image.blend(gay, Image.new("RGBA", gay.size, (*LUC, 255)), .1), (1534, 112))
    return im


def gon(c):
    return c.crop(c.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox())


def main(ai):
    ten, vai, cao, mau, f, khung = HANG[ai]
    im = hinh(ai)
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 104), ten, font=font(46), fill=mau)
    d.text((40, 170), vai, font=font(24), fill=CHU)
    d.text((40, 206), cao, font=font(24), fill=CHU)
    for t, y in ((DINH[ai], Y0), ("Đường chân", Y0 + CAO)):
        d.line((290, y, 1890, y), fill=(196, 198, 206))
        d.text((280 - d.textlength(t, font=font(15, False)), y - 11), t, font=font(15, False), fill=XAM)
    d.text((40, 850), "Tô đen", font=font(24), fill=CHU)
    for (x0, x1), x, goc in zip(khung, COT, ("Trước", "3/4", "Nghiêng", "Sau")):
        c = gon(im.crop((x0, 0, x1, im.height)))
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
