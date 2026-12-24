"""Phần 5b: bộ ti-le, theo bố cục người dùng kéo. python -X utf8 -I gon/tile.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from PIL import Image, ImageDraw  # noqa: E402
from psd_tools import PSDImage  # noqa: E402

import nhanvat as nv  # noqa: E402

U = 560
O_CANH = 1900  # một ô vuông cho mỗi cảnh, đáy nội dung ở DAY
DAY = 1820
# (hệ số bối cảnh, điểm đặt chân sau khi co, theo tọa độ cảnh)
BO = [(.60, (430, 690)), (.95, (600, 1000)), (1.0, (650, 1115)), (.65, (560, 705)), (1.15, (822, 1150)), (1.15, (707, 1208))]


def keo_san(l, X, Y):
    """Cảnh 1: kéo vạt sàn trái (x 0..578 của lớp) dài ra 830 px cho đủ chỗ đứng."""
    a = l.topil().convert("RGBA")
    ruot = a.crop((440, 125, 460, a.height))  # một lát sàn sạch, đủ viền trên dưới
    moi = Image.new("RGBA", a.size)
    moi.paste(ruot.resize((540, ruot.height), Image.LANCZOS), (200, 125))  # lót dưới đá và nối dài
    moi.alpha_composite(a.crop((470, 125, 578, a.height)), (722, 125))  # đầu bo bên phải
    cu = a.copy()
    cu.paste((0, 0, 0, 0), (450, 125, 578, a.height))  # bỏ đầu bo cũ
    moi.alpha_composite(cu)
    return nv.Lop(l.name, moi, l.left, l.top)


def ve(ds, len_):
    for muc in reversed(ds):
        if "con" in muc:
            ve(muc["con"], len_)
        else:
            len_.append(muc)


def doi(ds, dx, dy):
    for muc in ds:
        if "con" in muc:
            doi(muc["con"], dx, dy)
        else:
            muc["x"] += dx
            muc["y"] += dy


def main():
    nguon = PSDImage.open(nv.O.parents[1] / "psd/the-novent-nhan-vat.psd")
    canh = PSDImage.open(nv.O / "sau-canh-sua.psd")
    goc_khung = [(151, 135), (1623, 123), (3063, 143), (125, 1539), (1610, 1516), (3083, 1503)]
    W, H = O_CANH * 3, O_CANH * 2
    nen = (249, 247, 250, 255)
    tat_ca, phang, to = [], Image.new("RGBA", (W, H)), Image.new("RGB", (2400, 1600), nen[:3])
    for n, ten in enumerate(nv.lop.VAT):
        nguoi, cao, dau, giay, _, (rx, ry) = nv.VAI[n]
        k_, (cx, cy) = BO[n]
        X, Y = goc_khung[n]
        rx, ry = round(rx * U / nv.U), round(ry * U / nv.U)

        phan = nv.cac_bo_phan(nguon, nguoi)
        theo = {p.name: p for p in phan}
        got = max(theo[g].bottom for g in giay)
        ox = sum((theo[g].left + theo[g].right) / 2 for g in giay) / len(giay)
        s = cao * U / (got - theo[dau].top)
        ds = [(p.name, list(p)) for p in phan]
        if nguoi in nv.DAU:
            ds = nv.thay_dau(ds, nguoi)
        nhom_nguoi = []
        for ten_bp, lop_bp in reversed(ds):
            con = []
            for l in reversed(lop_bp):
                if l.width:
                    a, x, y = nv.thu_nho(l, s, ox, got)
                    con.append(dict(ten=l.name, anh=a, x=cx + x, y=cy + y))
            nhom_nguoi.append(dict(ten=ten_bp, con=con))

        m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
        ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
        m = m.resize((rx * 2 + 2, ry * 2 + 2), Image.LANCZOS)
        bong = Image.new("RGBA", m.size, (58, 40, 96, 0))
        bong.putalpha(m)
        lop_bong = dict(ten="Bóng đổ", anh=bong, x=cx - rx - 1, y=cy - ry - 2)

        nhom, san = {}, []
        for k in reversed(list(next(g for g in canh if g.name == ten))):
            if not k.is_group():
                continue
            muc_k = []
            for v in reversed(list(k)):
                con = []
                for l in reversed(list(v)):
                    if not l.width:
                        continue
                    if n == 0 and v.name == "Bệ":
                        l = keo_san(l, X, Y)
                    a, x, y = nv.thu_nho(l, k_, X, Y)
                    con.append(dict(ten=l.name, anh=a, x=x, y=y))
                (san if v.name in nv.SAN else muc_k).append(dict(ten=v.name, con=con))
            nhom[k.name] = muc_k

        con = [dict(ten="Việt" if nguoi == "VIET" else nguoi.title(), con=nhom_nguoi)]
        con += [dict(ten=t, con=nhom[t]) for t in ("Hiệu ứng", "1 Nền trước") if nhom.get(t)]
        con.append(lop_bong)
        if nhom.get("2 Giữa"):
            con.append(dict(ten="2 Giữa", con=nhom["2 Giữa"]))
        if san:
            con.append(dict(ten="Sàn", con=san))

        # đặt cả cảnh vào ô: giữa theo chiều ngang, đáy nội dung cùng một đường
        ds_ve = []
        ve(con, ds_ve)
        hop = [(d["x"] + b[0], d["y"] + b[1], d["x"] + b[2], d["y"] + b[3])
               for d in ds_ve for b in [d["anh"].getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()] if b]
        x0, y0 = min(h[0] for h in hop), min(h[1] for h in hop)
        x1, y1 = max(h[2] for h in hop), max(h[3] for h in hop)
        assert x1 - x0 <= O_CANH and y1 - y0 <= DAY, f"{ten} lớn hơn ô: {x1 - x0} x {y1 - y0}"
        X, Y = n % 3 * O_CANH, n // 3 * O_CANH
        doi(con, X + (O_CANH - x0 - x1) // 2, Y + DAY - y1)
        gop = Image.new("RGBA", (W, H))
        for d in ds_ve:
            gop.alpha_composite(d["anh"], (d["x"], d["y"]))
        con.append(dict(ten="Nền ngà", anh=Image.new("RGBA", (O_CANH, O_CANH), nen), x=X, y=Y, hien=False))
        tat_ca.append(dict(ten=ten, con=con))
        phang.alpha_composite(gop)
        o = gop.crop((X, Y, X + O_CANH, Y + O_CANH))
        o.save(nv.O.parent / f"{ten}-ti-le.png")
        a = Image.new("RGBA", o.size, nen)
        a.alpha_composite(o)
        to.paste(a.resize((800, 800), Image.LANCZOS).convert("RGB"), (n % 3 * 800, n // 3 * 800))
        print(f"{ten}: {nguoi} cao {cao * U:.0f} px, cảnh x{k_}", flush=True)
    to.save(nv.O.parent / "sau-canh-ti-le.png")
    nv.lop.fv.psd(nv.O / "sau-canh-ti-le.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-ti-le.psd")


if __name__ == "__main__":
    main()
