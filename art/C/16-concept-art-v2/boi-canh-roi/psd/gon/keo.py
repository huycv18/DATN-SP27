"""Phần 5c: bộ theo-keo, đúng cỡ và vị trí trong khung 6548 x 4928 người dùng kéo. python -X utf8 -I gon/keo.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from PIL import Image, ImageChops, ImageDraw  # noqa: E402
from psd_tools import PSDImage  # noqa: E402

import nhanvat as nv  # noqa: E402
import tile  # noqa: E402

W, H = 6548, 4928
# theo tên cảnh: (góc trên trái khung bao bối cảnh, khung bao người) đo trong psd/ban-nguoi-dung-0147.psd
KEO = [((1197, 1489), (1661, 1397, 1960, 2296)), ((2978, 1458), (3083, 1572, 3507, 2364)),
       ((4263, 1214), (4372, 1747, 4843, 2294)), ((1182, 3060), (1633, 2699, 2277, 3639)),
       ((2716, 2567), (3045, 2662, 3624, 3542)), ((4123, 2560), (4612, 2874, 4945, 3589))]


def hop(ls):
    ls = [l for l in ls if l.width]
    return (min(l.left for l in ls), min(l.top for l in ls), max(l.right for l in ls), max(l.bottom for l in ls))


def va_san(san):
    """Mảng sàn cảnh 1, tọa độ khung 6548 x 4928, màu lấy từ giữa vạt sàn."""
    goc, k = (1157, 2072), 4
    vien = [(62, 232), (68, 205), (130, 176), (300, 166), (520, 158), (640, 150), (728, 152), (716, 176), (770, 200), (850, 222), (858, 232), (820, 238), (90, 238)]
    mau = Image.new("RGBA", (W, H))
    for v in san:
        for l in reversed(v["con"]):
            mau.alpha_composite(l["anh"], (l["x"], l["y"]))
    ruot = mau.getpixel((goc[0] + 300, goc[1] + 231))[:3] + (255,)
    m = Image.new("RGBA", (900 * k, 260 * k))
    d = ImageDraw.Draw(m)
    d.polygon([(x * k, y * k) for x, y in vien], fill=ruot)
    d.line([(x * k, y * k) for x, y in vien[5:11]], fill=(74, 52, 112, 255), width=4 * k, joint="curve")
    return dict(ten="Vá sàn", anh=m.resize((900, 260), Image.LANCZOS), x=goc[0], y=goc[1])


def main():
    nguon = PSDImage.open(nv.O.parents[1] / "psd/the-novent-nhan-vat.psd")
    canh = PSDImage.open(nv.O / "sau-canh-sua.psd")
    nen = (249, 247, 250, 255)
    tat_ca, phang = [], Image.new("RGBA", (W, H))
    for n, ten in enumerate(nv.lop.VAT):
        nguoi, _, dau, giay, _, (rx, ry) = nv.VAI[n]
        (sx, sy), (px0, py0, px1, py1) = KEO[n]
        g = next(g for g in canh if g.name == ten)

        phan = nv.cac_bo_phan(nguon, nguoi)
        theo = {p.name: p for p in phan}
        x0, y0, x1, y1 = hop([l for p in phan for l in p])
        s = (py1 - py0) / (y1 - y0)
        ox, cx = (x0 + x1) / 2, (px0 + px1) / 2
        ds = [(p.name, list(p)) for p in phan]
        if nguoi in nv.DAU:
            ds = nv.thay_dau(ds, nguoi)
        nhom_nguoi = []
        for ten_bp, lop_bp in reversed(ds):
            con = []
            for l in reversed(lop_bp):
                if l.width:
                    a, x, y = nv.thu_nho(l, s, ox, y1)
                    con.append(dict(ten=l.name, anh=a, x=round(cx) + x, y=py1 + y))
            nhom_nguoi.append(dict(ten=ten_bp, con=con))

        # bóng ngay dưới chân, co theo người
        fx = round(cx + (sum((theo[v].left + theo[v].right) / 2 for v in giay) / len(giay) - ox) * s)
        fy = round(py1 + (max(theo[v].bottom for v in giay) - y1) * s)
        t = (max(theo[v].bottom for v in giay) - theo[dau].top) * s / (nv.VAI[n][1] * nv.U)
        rx, ry = round(rx * t), round(ry * t)
        m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
        ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
        m = m.resize((rx * 2 + 2, ry * 2 + 2), Image.LANCZOS)
        bong = Image.new("RGBA", m.size, (58, 40, 96, 0))
        bong.putalpha(m)
        lop_bong = dict(ten="Bóng đổ", anh=bong, x=fx - rx - 1, y=fy - ry - 2)

        # bối cảnh giữ cỡ gốc, chỉ dời về đúng chỗ
        that = [l for k in g if k.is_group() for l in k.descendants() if not l.is_group()]  # bỏ lớp nền ngà
        bx0, by0 = hop(that)[:2]
        nhom, san = {}, []
        for k in reversed(list(g)):
            if not k.is_group():
                continue
            muc_k = []
            for v in reversed(list(k)):
                con = []
                for l in reversed(list(v)):
                    if not l.width:
                        continue
                    lx, ly = l.left, l.top
                    if n == 0 and v.name == "Bệ":
                        l = tile.keo_san(l, 0, 0)
                    con.append(dict(ten=l.name, anh=l.topil().convert("RGBA"), x=sx + lx - bx0, y=sy + ly - by0))
                (san if v.name in nv.SAN else muc_k).append(dict(ten=v.name, con=con))
            nhom[k.name] = muc_k

        if n == 0:  # khe trắng giữa chân đá và vạt sàn: lót nền sàn, nằm dưới đá
            va = va_san(san)
            tren = va["anh"].copy()
            mo = Image.new("L", tren.size, 255)  # bên trái giữ sỏi đá vẽ sẵn, chuyển mềm sang mảng vá
            mo.paste(0, (0, 0, 300, tren.height))
            mo.paste(Image.linear_gradient("L").rotate(90).resize((150, tren.height)), (300, 0))
            tren.putalpha(ImageChops.multiply(tren.getchannel("A"), mo))
            san.insert(0, dict(ten="Vá sàn trên", con=[dict(va, ten="Vá sàn trên", anh=tren)]))
            san.append(dict(ten="Vá sàn lót", con=[va]))

        con = [dict(ten="Việt" if nguoi == "VIET" else nguoi.title(), con=nhom_nguoi)]
        con += [dict(ten=t_, con=nhom[t_]) for t_ in ("Hiệu ứng", "1 Nền trước") if nhom.get(t_)]
        con.append(lop_bong)
        if nhom.get("2 Giữa"):
            con.append(dict(ten="2 Giữa", con=nhom["2 Giữa"]))
        if san:
            con.append(dict(ten="Sàn", con=san))

        ds_ve = []
        tile.ve(con, ds_ve)
        gop = Image.new("RGBA", (W, H))
        for d in ds_ve:
            gop.alpha_composite(d["anh"], (d["x"], d["y"]))
        phang.alpha_composite(gop)
        b = gop.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        gop.crop((b[0] - 40, b[1] - 40, b[2] + 40, b[3] + 40)).save(nv.O.parent / f"{ten}-theo-keo.png")
        tat_ca.append(dict(ten=ten, con=con))
        rong = hop(that)
        print(f"{ten}: {nguoi} cao/rộng cảnh {(py1 - py0)}/{rong[2] - rong[0]}", flush=True)
    a = Image.new("RGBA", (W, H), nen)
    a.alpha_composite(phang)
    a.resize((W * 2400 // W, H * 2400 // W), Image.LANCZOS).convert("RGB").save(nv.O.parent / "sau-canh-theo-keo.png")
    tat_ca.append(dict(ten="Nền ngà", anh=Image.new("RGBA", (W, H), nen), x=0, y=0, hien=False))
    nv.lop.fv.psd(nv.O / "sau-canh-theo-keo.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-theo-keo.psd")


if __name__ == "__main__":
    main()
