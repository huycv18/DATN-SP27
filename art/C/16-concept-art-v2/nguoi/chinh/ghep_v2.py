"""Tờ dáng bản 2, 1920x1080: dáng mới cạnh Việt và Niamh, hàng tô đen, hàng cỡ thật 108 px một u, bảng đo tỉ lệ.
Chạy trong chinh/: python -X utf8 ghep_v2.py  (ra dang-ingrid-v2.png, dang-linh-v2.png)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.dont_write_bytecode = True
import ghep_xoay as gx  # noqa: E402

CHUAN = HERE.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"
U, DAT = 600, 700

# mốc đo tay trên ảnh nguồn (px): đỉnh đầu (không tính búi, không tính chụp tai), cằm, gót, bề ngang eo, hông, một cổ chân
MOC = {"Việt": (55, 137, 1495, 180, 322, 36), "Niamh": (45, 213, 1478, 93, 337, 25),
       "Ingrid": (143, 258, 1507, 218, 470, 30), "Linh": (78, 163, 995, 63, 116, 22)}  # hông Linh đo ở hướng 2, hai hướng kia bị vạt che
# miếng vải số buồng trên ảnh nguồn: góc trên trái, trên phải, dưới trái
SO_I = ((533, 408), (618, 408), (537, 447))
SO_L = [((283, 258), (318, 257), (286, 279)), ((771, 263), (808, 261), (774, 284)), ((1248, 272), (1284, 271), (1249, 294))]


def va_lo(rgba, goc, toi_da=600):
    """Lỗ kín nhỏ hơn toi_da px (tròng kính, đốm sáng) lấy lại điểm ảnh gốc."""
    duc = np.asarray(rgba.getchannel("A")) > 128
    nhan, n = ndimage.label(ndimage.binary_fill_holes(duc) & ~duc)
    lo = np.isin(nhan, [i for i in range(1, n + 1) if (nhan == i).sum() < toi_da])
    rgba = rgba.copy()
    rgba.paste(goc.convert("RGBA"), (0, 0), Image.fromarray((lo * 255).astype("uint8")))
    return rgba


def cat(im, so=None, chu=""):
    """Tách nền, cắt sát; trả hình và miếng số đã đổi về toạ độ hình cắt."""
    goc, im = im, gx.tach(im)
    im = va_lo(im, goc)
    hop = im.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox()
    return im.crop(hop), (chu, [(x - hop[0], y - hop[1]) for x, y in so]) if so else None


def nguoi():
    mo = lambda f: Image.open(f).convert("RGB")
    viet = (*cat(mo(CHUAN / "viet-trong-d5-mau.png")), 1.0)
    niamh = (*cat(mo(CHUAN / "niamh-trong-d6-mau.png")), .8)
    goc = mo(HERE / "gen/v2-ingrid-b.png")
    i = va_lo(gx.dong(gx.tach(goc), gx.HANG["ingrid"][3]), goc)
    hop = i.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox()
    ingrid = (i.crop(hop), ("03-A", [(x - hop[0], y - hop[1]) for x, y in SO_I]), .95)
    l = mo(HERE / "gen/v2-linh-b.png")
    linh = []
    for n, so in enumerate(SO_L):
        o = l.crop((n * 512, 0, n * 512 + 512, 1024))
        linh.append((*cat(o, [(x - n * 512, y) for x, y in so], "05-A"), 1.05))
    return viet, niamh, ingrid, linh


def to_moi(ten, phu, mau):
    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 28), ten, font=gx.font(46), fill=mau)
    d.text((40, 92), phu, font=gx.font(20), fill=gx.CHU)
    d.line((40, DAT, 1890, DAT), fill=(196, 198, 206))
    return to, d


def dat(to, c, h, x, y, den=False):
    n = c.resize((round(c.width * h / c.height), round(h)), Image.LANCZOS)
    to.paste(gx.CHU if den else n, (x - n.width // 2, y - n.height), n.getchannel("A") if den else n)
    return x - n.width // 2, y - n.height, n.height / c.height


def hang_lon(to, d, ds):
    for nhan, (c, so, u), x, mau in ds:
        x0, y0, k = dat(to, c, u * U, x, DAT)
        d.text((x, DAT + 10), nhan, font=gx.font(20), fill=mau, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])


def day(to, d, ds):
    """Hàng tô đen, hàng cỡ thật trong game, bảng đo."""
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((790, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((790, 790, 1340, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u)) in enumerate(ds):
        x = 100 + n * 122
        dat(to, c, u * 235, x, 1030, True)
        d.text((x, 1036), nhan, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        dat(to, c, u * 108, 840 + n * 90, 1010)
    d.text((1370, 750), "Bảng đo, so với chiều cao", font=gx.font(22), fill=gx.CHU)
    cot = (1370, 1520, 1620, 1720, 1830)
    for x, t in zip(cot, ("", "Đầu", "Eo", "Hông", "Cổ chân")):
        d.text((x, 796), t, font=gx.font(18), fill=gx.CHU)
    for n, (ten, (dinh, cam, got, eo, hong, chan)) in enumerate(MOC.items()):
        cao, y = got - dinh, 834 + n * 36
        d.line((1370, y - 8, 1890, y - 8), fill=(196, 198, 206))
        o = (ten, f"1/{cao / (cam - dinh):.0f}", *(f"{v / cao:.1%}".replace(".", ",") for v in (eo, hong, chan)))
        for x, t in zip(cot, o):
            d.text((x, y), t, font=gx.font(18, False), fill=gx.CHU)
    d.text((1370, 990), "Đo tay, sai số vài px. Đầu không tính búi, chụp tai. Hông Linh đo ở hướng 2.", font=gx.font(13, False), fill=gx.XAM)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")


def main():
    viet, niamh, ingrid, linh = nguoi()
    cam, hong, xanh, tim = (242, 107, 29), (214, 48, 155), gx.HANG["ingrid"][3], gx.HANG["linh"][3]

    to, d = to_moi("INGRID", "Dáng bản 2, theo quy tắc tạo hình", xanh)
    hang_lon(to, d, (("Ingrid, bản 2", ingrid, 520, xanh), ("Việt, đã chốt", viet, 1080, gx.CHU), ("Niamh, đã chốt", niamh, 1520, gx.CHU)))
    day(to, d, (("Việt", viet), ("Niamh", niamh), ("Ingrid", ingrid), ("Linh 1", linh[0])))
    to.save(HERE / "dang-ingrid-v2.png")

    to, d = to_moi("LINH", "Dáng bản 2, ba hướng trang phục", tim)
    hang_lon(to, d, (("1. Cắt may áo dài", linh[0], 470, tim), ("2. Áo ngắn, loa ở vai", linh[1], 770, tim),
                     ("3. Sứ giả, khăn thẻ màu", linh[2], 1070, tim), ("Việt, đã chốt", viet, 1430, gx.CHU), ("Niamh, đã chốt", niamh, 1760, gx.CHU)))
    day(to, d, (("Việt", viet), ("Niamh", niamh), ("Ingrid", ingrid), ("Linh 1", linh[0]), ("Linh 2", linh[1]), ("Linh 3", linh[2])))
    to.save(HERE / "dang-linh-v2.png")


if __name__ == "__main__":
    main()
