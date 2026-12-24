"""Phần 5b: bộ ti-le, theo bố cục người dùng kéo. python -X utf8 -I gon/tile.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402
from PIL import Image, ImageChops, ImageDraw, ImageFilter  # noqa: E402
from scipy import ndimage  # noqa: E402
from psd_tools import PSDImage  # noqa: E402

import nhanvat as nv  # noqa: E402

U = 560
O_CANH = 1900  # một ô vuông cho mỗi cảnh, đáy nội dung ở DAY
DAY = 1820
# (hệ số bối cảnh, điểm đặt chân sau khi co, theo tọa độ cảnh)
BO = [(.60, (414, 675)), (.95, (600, 1000)), (1.0, (650, 1115)), (.65, (560, 705)), (1.15, (822, 1150)), (1.15, (707, 1208))]


# cảnh 1: mặt sàn cắt thẳng từ hình gốc (tọa độ hình gốc); đá và cây vẽ đè lên đúng chỗ cũ
VIEN_SAN = [(27, 1133), (38, 1143), (70, 1151), (150, 1157), (400, 1161), (700, 1163), (900, 1161), (1060, 1153), (1150, 1145),
            (1215, 1132), (1244, 1118), (1252, 1104), (1245, 1092), (1220, 1084), (1180, 1078), (1100, 1073), (1040, 1058), (960, 1048),
            (880, 1040), (800, 1036), (740, 1036), (680, 1036), (640, 1040), (600, 1048), (450, 1062), (250, 1085), (100, 1100), (40, 1112)]
NET = (62, 44, 102, 255)
CHAN_1 = (690, 1125)  # điểm đặt chân của Niamh trên sàn, tọa độ hình gốc


def san_goc():
    goc = Image.open(nv.O.parent / "1-cong-vom-hanh-tinh.png").convert("RGBA")
    k = 4
    m = Image.new("L", (goc.width * k, goc.height * k))
    ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in VIEN_SAN], fill=255)
    net = Image.new("L", m.size)  # viền tím than quanh sàn, dày bằng nét đá
    ImageDraw.Draw(net).line([(x * k, y * k) for x, y in VIEN_SAN + VIEN_SAN[:2]], fill=255, width=4 * k, joint="curve")
    net = net.resize(goc.size, Image.LANCZOS)
    goc.paste(NET, (0, 0), net)
    goc.putalpha(ImageChops.lighter(m.resize(goc.size, Image.LANCZOS), net))
    b = goc.getbbox()
    return nv.Lop("Mặt sàn", goc.crop(b), 151 + b[0], 135 + b[1])  # 151, 135: góc cảnh 1 trong sau-canh-sua.psd


DAU_DA = [(645, 974), (643, 988), (638, 1002), (628, 1029), (620, 1037), (611, 1044)]  # cạnh đầu phải đống đá trái


def don_da(l, ten):
    a = np.array(l.topil().convert("RGBA"))
    xam = a[..., :3].astype(float) @ [.299, .587, .114]
    giua = ndimage.median_filter(xam, 9)
    cham = (xam - giua > 16) & (xam > 145) & (a[..., 3] > 200)
    nhan, so = ndimage.label(cham, np.ones((3, 3)))
    if so:
        nho = np.flatnonzero(np.bincount(nhan.ravel()) <= 24)
        cham = ndimage.binary_dilation(cham & np.isin(nhan, nho[nho > 0])) & (a[..., 3] > 0)
        for c in range(3):
            a[..., c][cham] = ndimage.median_filter(a[..., c], 11)[cham]
    anh = Image.fromarray(a)
    if ten == "Đống đá trái":
        k, x0, y0 = 4, l.left - 151, l.top - 135
        pt = [((x - x0) * k, (y - y0) * k) for x, y in DAU_DA]
        cat = Image.new("L", (anh.width * k, anh.height * k), 255)
        ImageDraw.Draw(cat).polygon(pt + [((700 - x0) * k, (1044 - y0) * k), ((700 - x0) * k, (974 - y0) * k)], fill=0)
        net = Image.new("L", cat.size)
        ImageDraw.Draw(net).line(pt, fill=255, width=4 * k, joint="curve")
        net = net.resize(anh.size, Image.LANCZOS)
        con = ImageChops.multiply(anh.getchannel("A"), cat.resize(anh.size, Image.LANCZOS))
        net_trong = ImageChops.multiply(net, anh.getchannel("A").filter(ImageFilter.MaxFilter(7)))
        anh.paste(NET, (0, 0), net_trong)
        anh.putalpha(ImageChops.lighter(con, net_trong))
    return nv.Lop(l.name, anh, l.left, l.top)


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


def xep(to, nen, le=95, khe=95):
    """Bốn cảnh hàng trên, hai cảnh hàng dưới, cỡ 1:1, mỗi hàng chung một đường đáy."""
    hang = [to[:4], to[4:]]
    rong = [sum(a.width for a in h) + khe * (len(h) - 1) for h in hang]
    cao = [max(a.height for a in h) for h in hang]
    ra = Image.new("RGBA", (max(rong) + 2 * le, sum(cao) + khe + 2 * le), nen)
    y = le
    for h, r, c in zip(hang, rong, cao):
        x = (ra.width - r) // 2
        for a in h:
            ra.alpha_composite(a, (x, y + c - a.height))
            x += a.width + khe
        y += c + khe
    return ra.convert("RGB")


def main():
    nguon = PSDImage.open(nv.O.parents[1] / "psd/the-novent-nhan-vat.psd")
    canh = PSDImage.open(nv.O / "sau-canh-sua.psd")
    goc_khung = [(151, 135), (1623, 123), (3063, 143), (125, 1539), (1610, 1516), (3083, 1503)]
    W, H = O_CANH * 3, O_CANH * 2
    nen = (249, 247, 250, 255)
    tat_ca, phang, to = [], Image.new("RGBA", (W, H)), []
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

        if n == 0:
            rx, ry = 90, 13
        m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
        ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
        m = m.resize((rx * 2 + 2, ry * 2 + 2), Image.LANCZOS)
        bong = Image.new("RGBA", m.size, (58, 40, 96, 0))
        bong.putalpha(m)
        lop_bong = dict(ten="Bóng đổ", anh=bong, x=cx - rx - 1, y=cy - ry - 2 - (9 if n == 0 else 0))

        nhom, san = {}, []
        for k in reversed(list(next(g for g in canh if g.name == ten))):
            if not k.is_group():
                continue
            muc_k = []
            for v in reversed(list(k)):
                con = []
                lops = [san_goc()] if n == 0 and v.name == "Bệ" else list(reversed(list(v)))
                for l in lops:
                    if not l.width:
                        continue
                    if n == 0 and v.name != "Bệ":
                        l = don_da(l, v.name)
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
        if n in (0, 3):
            o.save(nv.O.parent / f"{ten}-ti-le-v2.png")
        to.append(o.crop(o.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()))
        print(f"{ten}: {nguoi} cao {cao * U:.0f} px, cảnh x{k_}", flush=True)
    xep(to, nen).save(nv.O.parent / "sau-canh-ti-le-v2.png")
    nv.lop.fv.psd(nv.O / "sau-canh-ti-le-v2.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-ti-le-v2.psd")


if __name__ == "__main__":
    main()
