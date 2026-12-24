"""Phần 4: đưa sáu nhân vật vào sáu cảnh đã sửa. Chỉ đọc hai PSD nguồn. python -X utf8 -I gon/nhanvat.py"""
import math
import sys
from pathlib import Path

G = Path(__file__).resolve().parent
O = G.parent
sys.path.insert(0, str(O))

from PIL import Image, ImageDraw  # noqa: E402
from psd_tools import PSDImage  # noqa: E402

import lop  # noqa: E402

U = 420
# cảnh: (nhân vật, cao (u), đầu (lớp lấy đỉnh), giày (lớp lấy gót), điểm đặt chân x, y theo tọa độ cảnh, bóng (nửa rộng, nửa cao))
VAI = [
    ("NIAMH", .94, "Tóc trước", ("Giày phải hình", "Giày trái hình"), (500, 1135), (90, 15)),
    ("LINH", 1.05, "Tóc", ("Giày phải hình", "Giày trái hình"), (630, 1215), (105, 16)),
    ("INGRID", .95, "Tóc", ("Giày phải hình", "Giày trái hình"), (665, 1125), (115, 16)),
    ("VIET", 1.0, "Tóc", ("Giày phải hình",), (900, 1100), (130, 18)),
    ("DASKEL", 2.0, "Đầu và mặt nạ", ("Chân phải hình", "Chân trái hình"), (715, 1000), (220, 34)),
    ("MARO", 1.8, "Tóc", ("Ủng phải hình", "Ủng trái hình"), (615, 1050), (150, 22)),
]
SAN = ("Bệ", "Bậc thềm", "Nền bệ", "Bệ tròn", "Bệ sàn", "Đống đá trái")


def doc_lop(l):
    return dict(ten=l.name, anh=l.topil().convert("RGBA"), x=l.left, y=l.top)


def cac_bo_phan(nguon, ten):
    """Các nhóm bộ phận của một người, từ dưới lên, bỏ nền và hình gốc."""
    g = next(a for a in nguon if a.name == ten)
    g = next(x for x in g if x.is_group() and x.name in (ten, "Group 1"))
    ds = [p for p in g if p.is_group()]
    return [p for p in ds[0] if p.is_group()] if len(ds) == 1 else ds


def thu_nho(l, s, ox, oy):
    """Thu nhỏ một lần từ gốc trên cùng một lưới cho mọi lớp. (ox, oy) là điểm gốc đặt chân."""
    a = l.topil().convert("RGBA")
    x0, y0 = math.floor((l.left - ox) * s) - 2, math.floor((l.top - oy) * s) - 2
    x1, y1 = math.ceil((l.right - ox) * s) + 2, math.ceil((l.bottom - oy) * s) + 2
    sx0, sy0, sx1, sy1 = x0 / s + ox, y0 / s + oy, x1 / s + ox, y1 / s + oy
    le = int(4 / s) + 2
    dem = Image.new("RGBA", (math.ceil(sx1 - sx0) + 2 * le, math.ceil(sy1 - sy0) + 2 * le))
    bx, by = math.floor(sx0) - le, math.floor(sy0) - le
    dem.paste(a, (l.left - bx, l.top - by))
    ra = dem.resize((x1 - x0, y1 - y0), Image.LANCZOS, box=(sx0 - bx, sy0 - by, sx1 - bx, sy1 - by))
    return ra, x0, y0


def main():
    nguon = PSDImage.open(O.parents[1] / "psd/the-novent-nhan-vat.psd")
    canh = PSDImage.open(O / "sau-canh-sua.psd")
    khung = {}
    for n, ten in enumerate(lop.VAT):
        a = Image.open(O.parent / f"{ten}-gon.png")
        khung[ten] = a.size
    goc_khung = [(151, 135), (1623, 123), (3063, 143), (125, 1539), (1610, 1516), (3083, 1503)]
    W, H = 4500, 2880
    tat_ca, phang = [], Image.new("RGBA", (W, H))
    nen = (249, 247, 250, 255)
    to = Image.new("RGB", (2400, 1600), nen[:3])
    for n, ten in enumerate(lop.VAT):
        nguoi, cao, dau, giay, (cx, cy), (rx, ry) = VAI[n]
        X, Y = goc_khung[n]
        w, h = khung[ten]
        phan = cac_bo_phan(nguon, nguoi)
        theo = {p.name: p for p in phan}
        dinh = theo[dau].top
        got = max(theo[g].bottom for g in giay)
        ox = sum((theo[g].left + theo[g].right) / 2 for g in giay) / len(giay)
        s = cao * U / (got - dinh)
        nhom_nguoi = []
        for p in reversed(phan):  # cây ghi PSD xếp từ trên xuống
            con = []
            for l in reversed(list(p)):
                if l.width:
                    a, x, y = thu_nho(l, s, ox, got)
                    con.append(dict(ten=l.name, anh=a, x=X + cx + x, y=Y + cy + y))
            nhom_nguoi.append(dict(ten=p.name, con=con))

        # bóng đổ phẳng, mép sắc (vẽ to gấp 4 rồi thu để khử răng cưa)
        m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
        ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
        m = m.resize((rx * 2 + 2, ry * 2 + 2), Image.LANCZOS)
        bong = Image.new("RGBA", m.size, (58, 40, 96, 0))
        bong.putalpha(m)
        lop_bong = dict(ten="Bóng đổ", anh=bong, x=X + cx - rx - 1, y=Y + cy - ry - 2)

        cu = next(g for g in canh if g.name == ten)
        nhom = {}
        san = []
        for k in reversed(list(cu)):
            if not k.is_group():
                continue
            ds = []
            for v in reversed(list(k)):
                muc = dict(ten=v.name, con=[doc_lop(l) for l in reversed(list(v)) if l.width])
                (san if v.name in SAN else ds).append(muc)
            nhom[k.name] = ds
        con = [dict(ten=k, con=nhom[k]) for k in ("Hiệu ứng", "1 Nền trước") if nhom.get(k)]
        con += [dict(ten=nguoi.title() if nguoi != "VIET" else "Việt", con=nhom_nguoi), lop_bong]
        if nhom.get("2 Giữa"):
            con.append(dict(ten="2 Giữa", con=nhom["2 Giữa"]))
        if san:
            con.append(dict(ten="Sàn", con=san))
        if nhom.get("3 Nền sau cùng"):
            con.append(dict(ten="3 Nền sau cùng", con=nhom["3 Nền sau cùng"]))
        con.append(dict(ten="Nền ngà", anh=Image.new("RGBA", (w, h), nen), x=X, y=Y, hien=False))
        tat_ca.append(dict(ten=ten, con=con))

        gop = Image.new("RGBA", (W, H))

        def ve(ds):
            for muc in reversed(ds):
                if not muc.get("hien", True):
                    continue
                if "con" in muc:
                    ve(muc["con"])
                else:
                    gop.alpha_composite(muc["anh"], (muc["x"], muc["y"]))

        ve(con)
        phang.alpha_composite(gop)
        o = gop.crop((X, Y, X + w, Y + h))
        o.save(O.parent / f"{ten}-nhan-vat.png")
        a = Image.new("RGBA", o.size, nen)
        a.alpha_composite(o)
        a.thumbnail((800, 800))
        to.paste(a.convert("RGB"), (n % 3 * 800, n // 3 * 800))
        print(f"{ten}: {nguoi} cao {cao * U:.0f} px, thu {s:.3f}", flush=True)
    to.save(O.parent / "sau-canh-nhan-vat.png")
    lop.fv.psd(O / "sau-canh-nhan-vat.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-nhan-vat.psd")


if __name__ == "__main__":
    main()
