"""Tờ bốn góc của Jonas, Mei (hai bộ đồ) và tờ so cỡ bốn nhân vật chính, cùng khuôn turnaround-viet-v3.
python -X utf8 -I ghep_mei_jonas.py <ảnh sinh ra> <JONAS|MEI> <trong|ngoài> <ra.png>
python -X utf8 -I ghep_mei_jonas.py bon|bong <ra.png>   bong là bản tô đen"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

O = Path(__file__).resolve().parent
sys.path.insert(0, str(O.parents[1] / "nguoi"))
from ghep_xoay import tach  # noqa: E402

sys.path.insert(0, str(O))
from thay_lua import NGUOI, la_nen, ra as anh_bay  # noqa: E402

NEN, CHU, XAM = (230, 230, 230), (28, 33, 66), (110, 112, 125)
MAU = {"VIỆT": (242, 107, 29), "NIAMH": (214, 48, 155), "JONAS": (20, 140, 168), "MEI": (138, 146, 10)}  # chữ Jonas, Mei đậm hơn màu slot để đọc được trên nền sáng
HAI_BO = {"JONAS": "jonas-hai-bo-v6.png", "MEI": "mei-hai-bo-v11.png"}
CAO = {"VIỆT": 1.12, "NIAMH": .94, "JONAS": .94, "MEI": .82}
font = lambda co, dam=True: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def goc(p, hop=None, can=4):
    """Tách nền rồi cắt thành từng người, trái sang phải."""
    im = Image.open(p).convert("RGB")
    im = tach(im.crop(hop) if hop else im)
    a = np.asarray(im.getchannel("A")) > 60
    lab, n = ndimage.label(ndimage.binary_dilation(a, iterations=4))
    co = ndimage.sum(a, lab, range(1, n + 1))
    lon = sorted((i + 1 for i in range(n) if co[i] > co.max() * .3), key=lambda i: ndimage.find_objects(lab)[i - 1][1].start)
    assert len(lon) == can, f"tách được {len(lon)} người, cần {can}"
    ra = []
    for i in lon:
        b = np.asarray(im).copy()
        b[lab != i] = 0
        b = Image.fromarray(b)
        ra.append(b.crop(b.getchannel("A").getbbox()))
    return ra


def dat(to, im, x, day):
    to.paste(im, (x - im.width // 2, day - im.height), im)


def den(im, cao):
    s = im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)
    r = Image.new("RGBA", s.size, CHU + (0,))
    r.putalpha(s.getchannel("A"))
    return r


def to_goc(nguon, ten, bo, ra):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 38), ten, font=font(46), fill=MAU[ten])
    d.text((40, 110), f"Đồ {bo} trạm, cao {CAO[ten]:.2f} u".replace(".", ","), font=font(22), fill=CHU)
    ng = goc(nguon)
    h = min(558, round(min(370 * im.height / im.width for im in ng)))  # người quá to ngang thì thu cả hàng cho khỏi chạm nhau
    for y, t in ((739 - h, "Đỉnh đầu"), (740, "Đường chân")):
        d.line((150, y, 1890, y), fill=(205, 205, 210))
        d.text((40, y - 9), t, font=font(14, False), fill=XAM)
    d.text((40, 808), "Tô đen", font=font(21), fill=CHU)
    for x, t, im in zip((390, 790, 1190, 1590), ("Trước", "3/4", "Nghiêng", "Sau"), ng):
        dat(to, im.resize((round(im.width * h / im.height), h), Image.LANCZOS), x, 739)
        d.text((x, 752), t, font=font(23), fill=MAU[ten], anchor="ma")
        dat(to, den(im, 222), x, 1028)
    d.text((1892, 1052), "Ảnh AI, concept, chưa duyệt", font=font(13, False), fill=XAM, anchor="ra")
    to.save(ra)


def bo_lua(im):
    """Bỏ luồng lửa khỏi người đã tách nền, để bóng đen chỉ còn dáng người và bình."""
    nen = Image.new("RGB", (im.width + 20, im.height + 20), NEN)
    nen.paste(im, (10, 10), im)
    a = np.asarray(im).copy()
    a[la_nen(nen, ())[10:-10, 10:-10], 3] = 0
    lab, n = ndimage.label(a[..., 3] > 60)
    a[lab != 1 + np.argmax(ndimage.sum(a[..., 3] > 60, lab, range(1, n + 1))), 3] = 0
    return Image.fromarray(a)


def va_lo(im, khe):
    """Vá khe hẹp, lỗ nhỏ và phần kính mũ bị tách nhầm thành nền, giữ khoảng hở giữa tay và thân."""
    a = np.asarray(im).copy()
    m = np.pad(a[..., 3] > 100, 8)
    m = (ndimage.binary_closing(m, iterations=khe) | m if khe else m)[8:-8, 8:-8]
    lab, n = ndimage.label(ndimage.binary_fill_holes(m) & ~m)
    for i, o in enumerate(ndimage.find_objects(lab), 1):
        lo = lab == i
        if lo.sum() < 400 or o[0].stop < im.height * .2:
            m |= lo
    a[..., 3] = np.maximum(a[..., 3], m * 255)
    return Image.fromarray(a)


def bon(ra, bong=False):
    """Ba hàng: đồ trong trạm, đồ ngoài vũ trụ đứng yên, đồ ngoài vũ trụ bay. bong: tô đen cả tờ, bỏ lửa."""
    W, x4 = 1920, (420, 920, 1270, 1640)
    ten = ("JONAS", "VIỆT", "NIAMH", "MEI")
    lay = lambda p: goc(O / p, None, 2)
    (jt, jd), (mt, md) = lay(HAI_BO["JONAS"]), lay(HAI_BO["MEI"])
    vt, nt = lay("viet-niamh-trong-v1.png")
    vd, nd = lay("viet-niamh-ngoai-dung-v1.png")
    # người bay đã thay cùng một cỡ lửa, hệ số thu nằm trong thay_lua.py
    bay = [(goc(anh_bay(t), None, 1)[0], NGUOI[t][2]) for t in ("jonas", "viet", "niamh", "mei")]
    U = 560  # px cho 1 u
    dung = lambda *im: [(i, U * CAO[t] / i.height) for t, i in zip(ten, im)]
    hang = (("Đồ trong trạm", dung(jt, vt, nt, mt), 0), ("Đồ ngoài vũ trụ, đứng yên", dung(jd, vd, nd, md), 0), ("Đồ ngoài vũ trụ, bay", bay, 1))
    H = 740
    to = Image.new("RGB", (W, 110 + H * 3 + 30), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 30), "BỐN NHÂN VẬT CHÍNH" + (", BÓNG DÁNG" if bong else ""), font=font(40), fill=CHU)
    for h, (nhan, nguoi, lo) in enumerate(hang):
        day = 110 + H * h + H - 50
        d.text((40, day - 640), nhan, font=font(24), fill=CHU)
        for x, t, (im, f) in zip(x4, ten, nguoi):
            if bong:
                im = den(va_lo(bo_lua(im) if lo else im, 3 * lo), im.height)
            to_ = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
            # hàng bay: canh giữa theo chiều dọc
            dat(to, to_, x, day - (max(0, 600 - to_.height) // 2 if lo else 0))
            d.text((x, day + 10), t, font=font(22), fill=MAU[t], anchor="ma")
    d.text((W - 28, to.height - 28), "Ảnh AI, concept, chưa duyệt", font=font(13, False), fill=XAM, anchor="ra")
    to.save(ra)


bon(sys.argv[2], sys.argv[1] == "bong") if sys.argv[1] in ("bon", "bong") else to_goc(*sys.argv[1:])
