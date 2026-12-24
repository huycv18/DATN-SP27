"""Bốn góc và biểu cảm Việt, Niamh theo dáng chốt 2026-12-24.
Chạy: python -X utf8 -I ghep_bon_to_nv.py  (ra turnaround-*-v2.png, bieu-cam-*-v2.png)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(O.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"))
from ghep_to import CHU, NEN, font  # noqa: E402

XAM, VACH = (110, 112, 125), (196, 198, 206)
MAU = {"viet": (242, 107, 29), "niamh": (214, 48, 155)}
TEN = {"viet": "VIỆT", "niamh": "NIAMH"}
NHAN = "Ảnh AI, concept, duyệt 2026-12-24"


def bon_hinh(tep):
    """Tách 4 hình lớn nhất theo mảng liền, trả (ảnh RGBA đã bỏ nền) từ trái sang."""
    a = np.asarray(Image.open(tep).convert("RGB"), int)
    nen = np.median(a[:20], (0, 1))
    lech = np.abs(a - nen).sum(2)
    m = lech > 16  # không dùng opening: nó làm sợi tóc mảnh đứt thành chấm
    lo, so = ndimage.label(ndimage.binary_fill_holes(m) & ~m)
    for i, giua in enumerate(ndimage.median(lech, lo, range(1, so + 1)), 1):
        if giua > 6:  # lỗ là vải trắng thì lấp, lỗ đúng màu nền là khe hở thì giữ
            m |= lo == i
    nhan, n = ndimage.label(m)
    co = ndimage.sum(m, nhan, range(1, n + 1))
    lon = sorted(np.argsort(co)[-4:] + 1, key=lambda i: ndimage.find_objects((nhan == i).astype(int))[0][1].start)
    assert min(co[i - 1] for i in lon) > co.max() * .3, "không tách đủ 4 hình"
    ra = []
    for i in lon:
        lay = nhan == i
        ys, xs = ndimage.find_objects(lay.astype(int))[0]
        rgba = np.dstack([a, lay * 255]).astype("uint8")[ys, xs]
        ra.append(Image.fromarray(rgba, "RGBA"))
    return ra


def xoay(ai, tep, cao):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 40), TEN[ai], font=font(46), fill=MAU[ai])
    d.text((40, 108), f"Đồ trong trạm, cao {cao} u", font=font(22), fill=CHU)
    tren, chan = 180, 740
    for y, t in ((tren, "Đỉnh đầu"), (chan, "Đường chân")):
        d.line((150, y, 1890, y), fill=VACH)
        d.text((40, y - 10), t, font=font(15, False), fill=XAM)
    d.text((40, 806), "Tô đen", font=font(22), fill=CHU)
    for hinh, x, goc in zip(bon_hinh(tep), (390, 790, 1190, 1590), ("Trước", "3/4", "Nghiêng", "Sau")):
        h = hinh.resize((round(hinh.width * (chan - tren) / hinh.height), chan - tren), Image.LANCZOS)
        to.paste(h, (x - h.width // 2, tren), h)
        nho = h.resize((round(h.width * .4), round(h.height * .4)), Image.LANCZOS)
        den = Image.new("RGB", nho.size, (30, 34, 66))
        to.paste(den, (x - nho.width // 2, 806), nho.getchannel("A"))
        d.text((x, 750), goc, font=font(24), fill=MAU[ai], anchor="ma")
    d.text((1890, 1050), NHAN, font=font(14, False), fill=XAM, anchor="ra")
    to.save(O / f"turnaround-{ai}-v2.png")


def mat(ai, teps):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 18), TEN[ai], font=font(40), fill=MAU[ai])
    ten = (("Bình thường", "Vui", "Lo", "Quyết tâm"), ("Đau", "Mệt", "Sợ và ngạt", "Ngạc nhiên"))
    for r, (tep, hang) in enumerate(zip(teps, ten)):
        im = Image.open(tep).convert("RGB")
        im = im.resize((1536, 1024), Image.LANCZOS)
        y = 80 + r * 500
        for k, t in enumerate(hang):
            px, py = (14, 782)[k % 2] + 40, (16, 528)[k // 2]  # cùng khung cắt với tờ cũ
            o = im.crop((px, py, px + 552, py + 480)).resize((445, 387), Image.LANCZOS)
            x = 40 + k * 465
            to.paste(o, (x, y))
            d.rectangle((x, y, x + 444, y + 386), outline=VACH)
            d.text((x + 222, y + 392), t, font=font(24), fill=CHU, anchor="ma")
    d.text((1890, 1056), NHAN, font=font(14, False), fill=XAM, anchor="ra")
    to.save(O / f"bieu-cam-{ai}-v2.png")


if __name__ == "__main__":
    xoay("viet", O / "gen/viet-xoay2-1.png", "1,00")
    xoay("niamh", O / "gen/niamh-xoay3-1.png", "0,94")
    mat("viet", [O.parent / f"gen/bieu-cam-viet-{x}-1.png" for x in "ab"])
    mat("niamh", [O / f"gen/niamh-mat4{x}-1.png" for x in "ab"])
