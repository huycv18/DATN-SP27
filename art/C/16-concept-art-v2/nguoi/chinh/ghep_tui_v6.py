"""Bản 6: hai túi vai đều đóng nắp như nhau, làm từ túi đóng đang có, không sinh ảnh. Xóa nét thừa mép tay áo.
Chạy trong chinh/: python -X utf8 ghep_tui_v6.py   (ra gen/v6-xoay.png, gen/v6-a.png, gen/v6-bieu-cam.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from scipy import ndimage

from ghep_tui import ghep

# ---- túi đóng cắt rời từ bản sinh dáng A (to và rõ nhất), toạ độ ảnh 1254 px
DA_GIAC = [(405, 483), (410, 482), (465, 498), (470, 503), (470, 510), (466, 517), (456, 529), (454, 536), (448, 548), (442, 560),
           (436, 571), (430, 580), (424, 581), (418, 578), (368, 560), (365, 554), (366, 544), (376, 528), (380, 520), (380, 512), (390, 498), (398, 488)]


def mat_na(cac, size, mem=.6):
    m = Image.new("L", (size[0] * 4, size[1] * 4), 0)
    ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in cac], fill=255)
    return np.asarray(m.resize(size, Image.LANCZOS), float) / 255


def tui_dong():
    im = Image.open("gen/v5-tui-a-1.png").convert("RGBA")
    im.putalpha(Image.fromarray((mat_na(DA_GIAC, im.size) * 255).astype("uint8")))
    return im.crop((360, 476, 476, 586))


def dan(nen, tui, rong, tam, day, xoay):
    """Dán túi: xoay (độ, ngược kim đồng hồ), thu về bề ngang rong, canh giữa x=tam, đáy y=day."""
    t = tui.rotate(xoay, resample=Image.BICUBIC, expand=True)
    t = t.crop(t.getchannel("A").point(lambda p: 255 * (p > 60)).getbbox())
    t = t.resize((rong, round(t.height * rong / t.width)), Image.LANCZOS)
    nen.paste(t, (round(tam - rong / 2), day - t.height), t)


def tra(anh, goc, cac, no=1):
    """Trả vùng đa giác về hình chưa có túi."""
    m = mat_na(cac, anh.size) > .5
    if no:  # binary_dilation với iterations=0 nghĩa là nở tới hết ảnh
        m = ndimage.binary_dilation(m, iterations=no)
    w = ndimage.gaussian_filter(m.astype(float), .7)[..., None]
    return Image.fromarray((np.asarray(anh, float) * (1 - w) + np.asarray(goc, float) * w).round().astype("uint8"))


def lat_tui(anh, goc, co_tui, o_dong, o_vai, truc):
    """Góc trước và sau: trả hai vai về hình chưa có túi, rồi dán đúng túi đóng và đai ở cả hai bên."""
    mn = ghep(goc, co_tui, (o_dong,))[1]
    toi = np.asarray(co_tui.convert("L")) < 170  # túi và đai tối, tay áo sáng giữ theo hình gốc
    mn = ndimage.binary_opening(mn & toi, np.ones((3, 3)))
    nhan, so = ndimage.label(mn)
    mn = nhan == 1 + np.argmax(ndimage.sum(mn, nhan, range(1, so + 1)))  # bỏ nét lẻ
    mn = ndimage.binary_fill_holes(ndimage.binary_closing(mn, np.ones((5, 5))))
    for x0, y0, x1, y1 in o_vai:
        anh = tra(anh, goc, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], 0)
    ys, xs = np.nonzero(mn)
    a, b = np.asarray(anh, float), np.asarray(co_tui, float)
    for x_dan in (xs, 2 * truc - xs):
        w, moi = np.zeros(mn.shape), a.copy()
        w[ys, x_dan], moi[ys, x_dan] = 1, b[ys, xs]
        w = ndimage.gaussian_filter(w, .6)[..., None]
        a = a * (1 - w) + moi * w
    return Image.fromarray(a.round().astype("uint8"))


def bon_goc(tui):
    goc = Image.open("gen/v5-goc.png").convert("RGB")
    co = Image.open("gen/v5-tui-xoay-1.png").convert("RGB").resize(goc.size, Image.LANCZOS)
    im = Image.open("gen/v5-xoay.png").convert("RGB")
    # trước: trục x 213. Sau: trục x 1310, nguồn là túi đóng ở vai phải hình
    im = lat_tui(im, goc, co, (48, 528, 134, 596), ((30, 505, 140, 605), (286, 505, 402, 605)), 213)
    im = lat_tui(im, goc, co, (1400, 532, 1484, 596), ((1110, 505, 1220, 605), (1400, 505, 1500, 605)), 1310)
    # nghiêng và 3/4: giữ đai đang có, bỏ hộp và đồ, đặt túi đóng nhìn chính diện
    v5 = im.copy()

    def noi_dai(o, x, rong):
        """Kéo dài đoạn đai sát túi cho chui xuống dưới túi mới (chỉ chép điểm tối của đai)."""
        c = v5.crop(o).resize((rong, o[3] - o[1]), Image.BICUBIC)
        im.paste(c, (x, o[1]), c.convert("L").point(lambda p: 255 * (p < 150)))

    im = tra(im, goc, [(931, 560), (938, 552), (938, 520), (982, 520), (982, 552), (988, 558), (988, 612), (931, 612)])
    noi_dai((920, 576, 931, 603), 920, 30)
    noi_dai((988, 578, 998, 603), 968, 30)
    im = tra(im, goc, [(948, 600), (978, 600), (978, 607), (948, 607)], 0)
    dan(im, tui, 60, 959, 598, 14)
    im = tra(im, goc, [(663, 548), (668, 542), (668, 510), (712, 510), (714, 540), (752, 540), (752, 600), (668, 600), (663, 590)])
    noi_dai((654, 564, 663, 591), 654, 28)
    dan(im, tui, 60, 693, 594, 20)
    im = tra(im, goc, [(377, 556), (394, 556), (394, 574), (377, 574)], 0)
    ImageDraw.Draw(im).rectangle((967, 599, 977, 602), fill=im.getpixel((972, 608)))
    return im


def dang_a(tui):
    """Túi đóng vai trái hình lật sang vai phải hình, đặt đúng chỗ hộp hở cũ."""
    ab = Image.open("gen/v5-a.png").convert("RGB")
    goc = Image.open("gen/v4-ingrid-ab-1.png").convert("RGB")
    k, dx = 1024 / 1254, 112  # ảnh 1254 về khung vuông 1024, rồi bỏ lề 112 px
    mau, vien = ab.getpixel((546, 462)), (38, 34, 64)
    # giữ đai v5 tới sát hộp hở cũ, chỉ trả hộp và đồ về hình chưa có túi
    ab = tra(ab, goc, [(672, 338), (672, 392), (690, 440), (692, 498), (664, 498), (656, 484), (598, 484), (590, 462), (586, 446), (578, 420), (572, 420), (569, 396), (556, 384), (496, 384), (496, 340)], 0)
    lop = ab.resize((ab.width * 4, ab.height * 4), Image.LANCZOS)
    d = ImageDraw.Draw(lop)
    p = lambda *q: [(x * 4, y * 4) for x, y in q]
    doan = [(575, 424), (600, 408), (606, 438), (585, 450)]  # đoạn đai chui xuống dưới túi
    d.polygon(p(*doan), fill=mau)
    d.line(p(doan[0], doan[1]), fill=vien, width=12)
    d.line(p(doan[3], doan[2]), fill=vien, width=12)
    ab.paste(lop.resize(ab.size, Image.LANCZOS), (0, 0), Image.fromarray((mat_na(doan, ab.size) * 255).astype("uint8")))
    dan(ab, ImageOps.mirror(tui), round(105 * k), 900 * k - dx, round(581 * k), -6)
    # mối ghép ngang ở y 516 làm hai nửa nét lệch nhau vài px: kéo dần nửa dưới cho khớp
    ab = khop_moi(ab, 180, 244, 516, 546, 6)
    return ve_mep(ab)


def ve_mep(anh):
    """Vẽ lại mép khuỷu tay chỗ hai mối ghép làm gãy nét."""
    mep = [(678, 479), (677, 489), (674, 498), (676, 507), (680, 516), (683, 525), (685, 534)]
    lop = anh.resize((anh.width * 4, anh.height * 4), Image.LANCZOS)
    d = ImageDraw.Draw(lop)
    p = [(x * 4, y * 4) for x, y in mep]
    da = anh.getpixel((666, 538))
    d.polygon(p + [((x - 7) * 4, y * 4) for x, y in reversed(mep)], fill=da)
    d.polygon(p + [(696 * 4, 534 * 4), (696 * 4, 479 * 4)], fill=anh.getpixel((5, 5)))
    d.line(p, fill=(38, 34, 64), width=14, joint="curve")
    m = mat_na([(668, 479), (697, 479), (697, 534), (678, 534), (667, 505)], anh.size)
    return Image.composite(lop.resize(anh.size, Image.LANCZOS), anh, Image.fromarray((m * 255).astype("uint8")))


def khop_moi(anh, x0, x1, y0, y1, lech):
    a = np.asarray(anh, float)
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(float)
    bien = np.clip(np.minimum(xx - x0, x1 - 1 - xx) / 10, 0, 1)  # tắt dần ở hai mép cửa sổ
    nguon = xx + lech * (y1 - yy) / (y1 - y0) * bien
    ra = a.copy()
    for k in range(3):
        ra[y0:y1, x0:x1, k] = ndimage.map_coordinates(a[..., k], [yy, nguon], order=1)
    return Image.fromarray(ra.round().astype("uint8"))


def bieu_cam():
    """Góc vai trái của mỗi mặt (túi, đai, tay áo) lật sang góc phải."""
    im = np.asarray(Image.open("gen/v5-bieu-cam-1.png").convert("RGB"), float).copy()
    nguon = im.copy()
    for truc, y in ((237.5, 0), (749.5, 0), (1261, 0), (492.5, 508), (973, 508)):
        cac = [(truc - 222, 322 + y), (truc - 128, 322 + y), (truc - 140, 420 + y), (truc - 140, 500 + y), (truc - 222, 500 + y)]
        m = mat_na(cac, (im.shape[1], im.shape[0])) > .5
        ys, xs = np.nonzero(m)
        xm = np.round(2 * truc - xs).astype(int)
        w, moi = np.zeros(m.shape), im.copy()
        w[ys, xm], moi[ys, xm] = 1, nguon[ys, xs]
        w = ndimage.gaussian_filter(w, 1)[..., None]
        im = im * (1 - w) + moi * w
    return xoa_vun(Image.fromarray(im.round().astype("uint8")))


def xoa_vun(anh):
    """Nét vụn nằm rời ngoài người (không dính vào hình): trả về màu nền."""
    a = np.asarray(anh, float).copy()
    nen = a[5, 5]
    nhan, so = ndimage.label(np.abs(a - nen).max(2) > 14, np.ones((3, 3)))
    co = ndimage.sum(nhan > 0, nhan, range(1, so + 1))
    vun = ndimage.binary_dilation(np.isin(nhan, 1 + np.nonzero(co < 400)[0]), iterations=1)
    a[vun & (nhan < 1) | np.isin(nhan, 1 + np.nonzero(co < 400)[0])] = nen
    return Image.fromarray(a.round().astype("uint8"))


def main():
    tui = tui_dong()
    bon_goc(tui).save("gen/v6-xoay.png")
    dang_a(tui).save("gen/v6-a.png")
    bieu_cam().save("gen/v6-bieu-cam.png")


if __name__ == "__main__":
    main()
