"""Phần 4: đưa sáu nhân vật vào sáu cảnh đã sửa. Chỉ đọc hai PSD nguồn. python -X utf8 -I gon/nhanvat.py"""
import math
import os
import sys
from pathlib import Path

G = Path(__file__).resolve().parent
O = G.parent
sys.path.insert(0, str(O))

import numpy as np  # noqa: E402
from PIL import Image, ImageChops, ImageDraw, ImageFilter  # noqa: E402
from psd_tools import PSDImage  # noqa: E402
from scipy import ndimage  # noqa: E402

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
# đầu mới (ART-82): người -> (tên file, tỉ lệ và gốc đặt hình thân nguồn vào file nhân vật)
C16 = O.parents[1]
DAU = {"NIAMH": ("niamh", 2.0, 2288, 0), "LINH": ("linh", 2.083, 4625.4, 4501.3), "INGRID": ("ingrid", 2.0, 6863, 0),
       "VIET": ("viet", 2.0, 0, 0), "MARO": ("maro-lo-mat", 2.0, 10992, 0)}
RIENG = {}  # nhóm lớp của từng người sau khi đặt vào cảnh, để soi
# Phần 5: (hệ số bối cảnh quanh điểm chân cũ, dịch cảnh theo y, chỗ đứng mới); người giữ nguyên cỡ
BOI = [(.78, 0, (560, 1128)), (.80, -150, (630, 1200)), (.90, 0, (1030, 1100)), (.78, 0, (1095, 1072)),
       (1, 0, (715, 1000)), (1, 0, (615, 1050))]
SAN = ("Bệ", "Bậc thềm", "Nền bệ", "Bệ tròn", "Bệ sàn", "Đống đá trái")


def doc_lop(l):
    return dict(ten=l.name, anh=l.topil().convert("RGBA"), x=l.left, y=l.top)


def cac_bo_phan(nguon, ten):
    """Các nhóm bộ phận của một người, từ dưới lên, bỏ nền và hình gốc."""
    g = next(a for a in nguon if a.name == ten)
    g = next(x for x in g if x.is_group() and x.name in (ten, "Group 1"))
    ds = [p for p in g if p.is_group()]
    return [p for p in ds[0] if p.is_group()] if len(ds) == 1 else ds


class Lop:
    """Một lớp trong bộ nhớ, đủ thuộc tính cho thu_nho."""

    def __init__(self, name, anh, left, top):
        self.name, self.a, self.left, self.top = name, anh, left, top
        self.width, self.height = anh.size
        self.right, self.bottom = left + anh.width, top + anh.height

    def topil(self):
        return self.a


def thay_dau(ds, nguoi):
    """Đặt đầu mới lên trên cùng, xóa chỗ đầu cũ lòi ra ngoài đầu mới. ds: [(nhóm, [lớp])] từ dưới lên."""
    ten, s, gx, gy = DAU[nguoi]
    g = {}
    os_cu = os.getcwd()
    os.chdir(C16 / "nguoi/chinh")
    exec(open("mat4_chung.py", encoding="utf-8").read(), g)
    exec(open("mat4_vung.py", encoding="utf-8").read(), g)
    os.chdir(os_cu)
    moi = Image.open(C16 / f"nguoi/chinh/than-mat-moi-{ten}.png").convert("RGB")
    _, (x, y, c) = g["THAN"][ten]
    # cùng mặt nạ với mat4_gan.py
    m = Image.new("L", (c, c), 0)
    ImageDraw.Draw(m).polygon([(a * c / 1024, b * c / 1024) for a, b in g["VUNG"][ten]], fill=255)
    m = np.array(m.filter(ImageFilter.GaussianBlur(1.5))).astype(float)
    if ten == "niamh":
        r = np.clip((c - np.arange(c)) / (c * .28), 0, 1)
        m[:, :c // 4] *= r[:, None]
    mm = np.zeros((moi.height, moi.width))
    mm[y:y + c, x:x + c] = m[: moi.height - y, : moi.width - x] / 255
    # nền của hình mới: màu nền, và hoặc thông ra mép ảnh hoặc hình cũ cũng trống (khe tóc)
    cu = Image.new("RGBA", moi.size)
    for _, lops in ds:
        for l in lops:
            if l.width:
                a = l.topil().convert("RGBA").resize((max(1, round(l.width / s)), max(1, round(l.height / s))), Image.LANCZOS)
                tam = Image.new("RGBA", moi.size)
                tam.paste(a, (round((l.left - gx) / s), round((l.top - gy) / s)))
                cu.alpha_composite(tam)
    arr = np.array(moi).astype(int)
    nen = np.abs(arr - arr[5, 5]).max(2) <= 9
    nhan = ndimage.label(nen)[0]
    mep = np.unique(np.concatenate([nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    so = np.arange(1, nhan.max() + 1)
    khe = so[ndimage.mean(np.array(cu.getchannel("A")), nhan, so) < 150]  # mảng kín mà hình cũ phần lớn trống
    trong = np.isin(nhan, np.union1d(mep[mep > 0], khe))
    hinh = ~trong
    # mép còn pha màu nền (viền trắng quanh sợi tóc): độ phủ theo độ tối so với nền, rồi trả lại màu nét
    mep3 = hinh & ~ndimage.binary_erosion(hinh, iterations=3)
    nen_mau = arr[5, 5].astype(float)
    sang = arr.astype(float) @ [.299, .587, .114]
    phu = np.ones(sang.shape)
    phu[mep3] = np.clip((nen_mau @ [.299, .587, .114] - sang[mep3]) / 140, 0, 1)
    rgb = np.clip((arr - (1 - phu[..., None]) * nen_mau) / np.maximum(phu[..., None], .05), 0, 255)
    rgb[trong] = (60, 46, 76)  # màu nét dưới chỗ trong, để thu nhỏ không lem trắng
    anh = Image.fromarray(rgb.astype(np.uint8)).convert("RGBA")
    anh.putalpha(Image.fromarray((mm * hinh * phu * 255).astype(np.uint8)))
    k = anh.getbbox()
    xoa = Image.fromarray((mm * ~hinh * 255).astype(np.uint8)).crop(k)
    kich = (round((k[2] - k[0]) * s), round((k[3] - k[1]) * s))
    vt = (round(gx + k[0] * s), round(gy + k[1] * s))
    dau = Lop("Đầu mới", anh.crop(k).resize(kich, Image.LANCZOS), *vt)
    xoa = xoa.resize(kich, Image.LANCZOS)

    def don(l):
        if not l.width:
            return l
        a = l.topil().convert("RGBA")
        e = Image.new("L", a.size, 0)
        e.paste(xoa, (vt[0] - l.left, vt[1] - l.top))
        a.putalpha(ImageChops.multiply(a.getchannel("A"), ImageChops.invert(e)))
        return Lop(l.name, a, l.left, l.top)

    return [(t, [don(l) for l in lops]) for t, lops in ds] + [("Đầu", [dau])]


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
        nguoi, cao, dau, giay, _, (rx, ry) = VAI[n]
        cx, cy = BOI[n][2]
        X, Y = goc_khung[n]
        w, h = khung[ten]
        phan = cac_bo_phan(nguon, nguoi)
        theo = {p.name: p for p in phan}
        dinh = theo[dau].top
        got = max(theo[g].bottom for g in giay)
        ox = sum((theo[g].left + theo[g].right) / 2 for g in giay) / len(giay)
        s = cao * U / (got - dinh)
        nhom_nguoi = []
        ds = [(p.name, list(p)) for p in phan]
        if nguoi in DAU:
            ds = thay_dau(ds, nguoi)
        for ten_bp, lop_bp in reversed(ds):  # cây ghi PSD xếp từ trên xuống
            con = []
            for l in reversed(lop_bp):
                if l.width:
                    a, x, y = thu_nho(l, s, ox, got)
                    con.append(dict(ten=l.name, anh=a, x=X + cx + x, y=Y + cy + y))
            nhom_nguoi.append(dict(ten=ten_bp, con=con))

        RIENG[nguoi] = nhom_nguoi

        # bóng đổ phẳng, mép sắc (vẽ to gấp 4 rồi thu để khử răng cưa)
        m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
        ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
        m = m.resize((rx * 2 + 2, ry * 2 + 2), Image.LANCZOS)
        bong = Image.new("RGBA", m.size, (58, 40, 96, 0))
        bong.putalpha(m)
        lop_bong = dict(ten="Bóng đổ", anh=bong, x=X + cx - rx - 1, y=Y + cy - ry - 2)

        k_, dy, _ = BOI[n]
        px, py = X + VAI[n][4][0], Y + VAI[n][4][1]  # tâm co: điểm chân trước khi dời

        def co(l):
            if k_ == 1:
                return doc_lop(l)
            a, x, y = thu_nho(l, k_, px, py)
            return dict(ten=l.name, anh=a, x=px + x, y=py + dy + y)

        cu = next(g for g in canh if g.name == ten)
        nhom = {}
        san = []
        for k in reversed(list(cu)):
            if not k.is_group():
                continue
            ds = []
            for v in reversed(list(k)):
                muc = dict(ten=v.name, con=[co(l) for l in reversed(list(v)) if l.width])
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
        o.save(O.parent / f"{ten}-mat-moi.png")
        a = Image.new("RGBA", o.size, nen)
        a.alpha_composite(o)
        t = 800 / 1330  # một thước cho cả sáu ô
        a = a.resize((round(w * t), round(h * t)), Image.LANCZOS).convert("RGB")
        hop = o.getbbox()
        o_ = Image.new("RGB", (800, 800), nen[:3])
        o_.paste(a, (round(400 - (hop[0] + hop[2]) / 2 * t), round(770 - hop[3] * t)))
        to.paste(o_, (n % 3 * 800, n // 3 * 800))
        print(f"{ten}: {nguoi} cao {cao * U:.0f} px, thu {s:.3f}", flush=True)
    to.save(O.parent / "sau-canh-mat-moi.png")
    lop.fv.psd(O / "sau-canh-mat-moi.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-mat-moi.psd")


if __name__ == "__main__":
    main()
