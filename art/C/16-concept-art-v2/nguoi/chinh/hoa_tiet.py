"""Họa tiết dệt trên khăn Linh: bỏ hai thẻ màu, thay hai dải sóng âm ở đuôi khăn và một đường mảnh ở mép khăn vai.
Chạy trong chinh/: python -X utf8 hoa_tiet.py   (ra gen/v5-linh-goc.png, gen/v5-linh-bieu-cam.png, khung/linh-v4-m2-hoa.png)
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

VANG, NGOC, SOI, VIEN = (228, 192, 138), (146, 178, 160), (84, 60, 112), (44, 32, 66)
MEP = (236, 204, 150)


def mn(size, cac):
    m = Image.new("L", (size[0] * 4, size[1] * 4), 0)
    ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in cac], fill=255)
    return m.resize(size, Image.LANCZOS)


def vai(im, da_giac, mau, lech=0.0, mep=()):
    """Lấp vùng thẻ bằng vải khăn: lặp một miếng vải sạch (mau = x0, y0, x1, y1), dịch theo độ nghiêng của đuôi khăn."""
    a = np.asarray(im, float)
    m = mn(im.size, da_giac)
    x0, y0, x1, y1 = mau
    o = a[y0:y1, x0 + 4:x1 - 4]
    hat = o - ndimage.gaussian_filter(o, (4, 4, 0))  # chỉ lấy hạt vải, không lặp nếp và đường may
    hat = np.tile(np.concatenate([hat, hat[::-1]]), (im.height // (2 * len(hat)) + 1, im.width // hat.shape[1] + 1, 1))
    lop = np.median(o, axis=(0, 1)) + hat[:im.height, :im.width]
    ra = Image.composite(Image.fromarray(np.clip(lop, 0, 255).astype("uint8")), im, m)
    if mep:
        l4 = ra.resize((ra.width * 4, ra.height * 4), Image.LANCZOS)
        d = ImageDraw.Draw(l4)
        for c, vao in zip(mep, (8, -8)):
            d.line([(x * 4, y * 4) for x, y in c], fill=VIEN, width=13, joint="curve")
            (ax, ay), (bx, by) = c[0], c[-1]
            for t in np.arange(.04, .96, .09):  # đường may đứt nét như phần khăn còn lại
                d.line([((np.interp(ay + u * (by - ay), [q[1] for q in c], [q[0] for q in c]) + vao) * 4, (ay + u * (by - ay)) * 4)
                        for u in (t, t + .045)], fill=(206, 190, 222), width=6)
        ra = l4.resize(ra.size, Image.LANCZOS)
    return ra


def dai(im, goc4, mau):
    """Một dải dệt trong tứ giác (trên trái, trên phải, dưới phải, dưới trái): sáng tối theo vải, hơi võng theo nếp."""
    tl, tr, br, bl = [np.array(p, float) for p in goc4]
    diem = lambda u, v: tuple(((tl * (1 - u) + tr * u) * (1 - v) + (bl * (1 - u) + br * u) * v + (0, 4 * np.sin(np.pi * u))) * 4)
    lop = Image.new("RGB", (im.width * 4, im.height * 4), mau)
    m = Image.new("L", lop.size, 0)
    ImageDraw.Draw(m).polygon([diem(u, 0) for u in np.linspace(0, 1, 9)] + [diem(u, 1) for u in np.linspace(1, 0, 9)], fill=255)
    d = ImageDraw.Draw(lop)
    d.line([diem(u, .52 if i % 2 else .14) for i, u in enumerate(np.linspace(.04, .96, 7))], fill=SOI, width=10, joint="curve")
    for u in np.linspace(.14, .86, 5):
        d.line((diem(u, .68), diem(u, .9)), fill=SOI, width=10)
    lop, m = lop.resize(im.size, Image.LANCZOS), m.resize(im.size, Image.LANCZOS)
    a = np.asarray(im, float)
    toi = a.mean(2)
    he = np.clip(toi / np.median(toi[np.asarray(m) > 128]), .82, 1.1)[..., None]
    return Image.composite(Image.fromarray(np.clip(np.asarray(lop) * he, 0, 255).astype("uint8")), im, m)


def mep_khan(im, duong, bien=3.0, day=2.2):
    """Đường sóng mảnh chạy theo mép khăn, chỉ dệt lên chỗ là vải tím."""
    p = np.array(duong, float)
    doan = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    t = np.arange(0, doan[-1], 5.0)
    x, y = np.interp(t, doan, p[:, 0]), np.interp(t, doan, p[:, 1]) + bien * np.where(np.arange(len(t)) % 2, 1, -1)
    m = Image.new("L", (im.width * 4, im.height * 4), 0)
    ImageDraw.Draw(m).line(list(zip(x * 4, y * 4)), fill=255, width=round(day * 4), joint="curve")
    a = np.asarray(im, int)
    tim = (a[..., 2] - a[..., 1] > 14) & (a[..., 0] - a[..., 1] > 4)
    tim = ndimage.binary_erosion(tim, iterations=1)
    w = Image.fromarray((np.asarray(m.resize(im.size, Image.LANCZOS)) * tim).astype("uint8"))
    return Image.composite(Image.new("RGB", im.size, MEP), im, w)


def bon_goc():
    im = Image.open("gen/v4-linh-tay-a-1.png").convert("RGB")
    # (vùng thẻ, miếng vải sạch ngay dưới, hai dải)
    for x0, x1 in ((229, 270), (571, 612), (897, 927)):
        im = vai(im, [(x0, 338), (x1, 338), (x1, 444), (x0, 444)], (x0, 448, x1, 494))
        im = dai(im, ((x0 - 1, 424), (x1 + 1, 424), (x1 + 1, 452), (x0 - 1, 452)), VANG)
        im = dai(im, ((x0 - 1, 462), (x1 + 1, 462), (x1 + 1, 490), (x0 - 1, 490)), NGOC)
    for duong in (((100, 297), (130, 286), (170, 275), (205, 264), (236, 254), (262, 263), (284, 286)),
                  ((516, 290), (548, 272), (585, 258), (614, 252), (640, 266), (655, 288)),
                  ((896, 296), (920, 276), (950, 266), (975, 268), (1000, 284)),
                  ((1218, 302), (1245, 295), (1280, 304), (1312, 312), (1345, 306), (1380, 296), (1420, 300))):
        im = mep_khan(im, duong)
    a = np.asarray(im, float).copy()  # nét mực thừa lượt sinh để lại giữa hai chân góc trước
    t = np.linspace(0, 1, 11)[None, :, None]
    a[562:642, 211:222] = a[562:642, 210:211] * (1 - t) + a[562:642, 223:224] * t
    return Image.fromarray(a.round().astype("uint8"))


def bieu_cam():
    im = Image.open("gen/v4-linh-bieu-cam-a-1.png").convert("RGB")
    for dx, dy in ((0, 0), (495, 0), (987, 0), (244, 483), (741, 483)):
        im = mep_khan(im, [(x + dx, y + dy) for x, y in ((92, 448), (120, 432), (180, 429), (230, 437), (275, 439), (312, 431), (355, 412))], 4, 3)
    return im


def dang():
    im = Image.open("khung/linh-v4-m2.png").convert("RGB")
    trai, phai = [(526, 626), (527, 660), (532, 712), (536, 784), (550, 803)], [(606, 626), (613, 660), (618, 712), (626, 790), (631, 803)]
    im = vai(im, trai + phai[::-1], (556, 806, 612, 848), lech=.12, mep=(trai, phai))
    im = dai(im, ((543, 742), (621, 742), (626, 782), (547, 782)), VANG)
    im = dai(im, ((551, 798), (626, 798), (629, 840), (556, 840)), NGOC)
    return mep_khan(im, ((324, 550), (370, 540), (420, 524), (470, 505), (520, 496), (556, 508), (584, 540)), 3.5, 2.6)


if __name__ == "__main__":
    bon_goc().save("gen/v5-linh-goc.png")
    bieu_cam().save("gen/v5-linh-bieu-cam.png")
    dang().save("khung/linh-v4-m2-hoa.png")
    print("ok")
