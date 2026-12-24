"""Tờ dáng bản 3 của Ingrid và Linh (hướng 3), 1920x1080. Khung tờ lấy của ghep_v2.
Chạy trong chinh/: python -X utf8 ghep_v3.py ingrid|linh   (ra dang-<ai>-v3.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v2 as v2  # noqa: E402
from ghep_v2 import gx  # noqa: E402

# đỉnh đầu, cằm, gót, eo, bụng, hông, một cổ chân (px trên ảnh nguồn)
MOC = {
    "Việt": (55, 137, 1495, 180, 175, 322, 36),
    "Niamh": (45, 213, 1478, 93, 100, 337, 25),
    "Ingrid 2": (143, 258, 1507, 218, 222, 470, 30),
    "Ingrid 3": (143, 255, 1510, 400, 550, 540, 48),
    "Linh 2": (78, 163, 995, 63, 80, None, 22),  # None: hông bị vạt gi-lê che
    "Linh 3": (362, 484, 1470, 101, 127, None, 26),
}
# ảnh nguồn và ba góc miếng số buồng của bản 3
NGUON = {"ingrid": ("gen/v3-ingrid-d.png", ((540, 407), (634, 406), (543, 449))),
         "linh": ("khung/linh-v3b.png", ((464, 615), (519, 614), (465, 644)))}


def moi(ai, chu, u):
    f, so = NGUON[ai]
    goc = v2.Image.open(HERE / f).convert("RGB")
    im = v2.gx.tach(goc)
    if ai == "ingrid":
        im = gx.dong(im, gx.HANG["ingrid"][3])
    im = v2.va_lo(im, goc)
    hop = im.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox()
    return im.crop(hop), (chu, [(x - hop[0], y - hop[1]) for x, y in so]), u


def bang(to, d, ds, ghi):
    """Hàng tô đen, cỡ thật, bảng đo có cột bụng."""
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((790, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((790, 790, 1340, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u)) in enumerate(ds):
        x = 105 + n * 150
        v2.dat(to, c, u * 235, x, 1030, True)
        d.text((x, 1036), nhan, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        v2.dat(to, c, u * 108, 845 + n * 108, 1010)
    d.text((1370, 750), "Bảng đo, so với chiều cao", font=gx.font(22), fill=gx.CHU)
    cot = (1370, 1490, 1570, 1650, 1735, 1820)
    for x, t in zip(cot, ("", "Đầu", "Eo", "Bụng", "Hông", "Cổ chân")):
        d.text((x, 796), t, font=gx.font(18), fill=gx.CHU)
    hang = [t for t in MOC if t in ("Việt", "Niamh") or t in dict(ds)]
    for n, (ten, (dinh, cam, got, *ngang)) in enumerate((t, MOC[t]) for t in hang):
        cao, y = got - dinh, 834 + n * 34
        d.line((1370, y - 7, 1890, y - 7), fill=(196, 198, 206))
        o = (ten, f"1/{cao / (cam - dinh):.0f}", *("che" if v is None else f"{v / cao:.1%}".replace(".", ",") for v in ngang))
        for x, t in zip(cot, o):
            d.text((x, y), t, font=gx.font(18, False), fill=gx.CHU)
    d.text((1370, 1010), ghi, font=gx.font(13, False), fill=gx.XAM)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")


def main(ai):
    viet, niamh, ingrid2, linh = v2.nguoi()
    xanh, tim = gx.HANG["ingrid"][3], gx.HANG["linh"][3]
    ghi = "Đo tay, sai số vài px. Đầu không tính búi, chụp tai."
    if ai == "ingrid":
        moi_ = moi("ingrid", "03-A", .95)
        to, d = v2.to_moi("INGRID", "Dáng bản 3: to béo lùn, bụng hơi phệ", xanh)
        v2.hang_lon(to, d, (("Ingrid, bản 3", moi_, 350, xanh), ("Ingrid, bản 2", ingrid2, 860, gx.CHU),
                            ("Việt, đã chốt", viet, 1330, gx.CHU), ("Niamh, đã chốt", niamh, 1730, gx.CHU)))
        bang(to, d, (("Việt", viet), ("Niamh", niamh), ("Ingrid 2", ingrid2), ("Ingrid 3", moi_)), ghi)
    else:
        moi_, ingrid3 = moi("linh", "05-A", .85), moi("ingrid", "03-A", .95)
        to, d = v2.to_moi("LINH", "Dáng bản 3, hướng 3. Cao 0,85 u", tim)
        v2.hang_lon(to, d, (("Linh, bản 3", moi_, 260, tim), ("Hướng 3, bản 2", linh[2], 590, gx.CHU),
                            ("Việt, đã chốt", viet, 950, gx.CHU), ("Niamh, đã chốt", niamh, 1290, gx.CHU),
                            ("Ingrid, bản 3", ingrid3, 1660, gx.CHU)))
        bang(to, d, (("Việt", viet), ("Niamh", niamh), ("Ingrid 3", ingrid3), ("Linh 2", linh[2]), ("Linh 3", moi_)),
             ghi + " Che: hông bị vạt áo.")
    to.save(HERE / f"dang-{ai}-v3.png")


if __name__ == "__main__":
    main(sys.argv[1])
