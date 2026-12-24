"""Tờ dáng Ingrid bản 4, 1920x1080: hai dáng A, B cạnh Việt, Niamh, Linh đúng u, ô so mặt, bảng đo.
Chạy trong chinh/: python -X utf8 ghep_v4.py   (ra dang-ingrid-v4.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v3 as v3  # noqa: E402
from ghep_v3 import MOC, gx, v2  # noqa: E402

TEP = "gen/v4-ingrid-ab-1.png"
# mỗi dáng: (mép trái, mép phải), đỉnh búi, gót, ba góc miếng số, khung mặt
DANG = {"A": ((20, 800), 196, 990, ((415, 428), (488, 427), (416, 454)), (322, 198, 452, 348)),
        "B": ((800, 1530), 196, 990, ((1143, 427), (1218, 426), (1144, 453)), (1062, 200, 1192, 350))}
MOC_A = (59, 340, 330, 419, 376, 42)  # đỉnh đầu tính từ đỉnh búi, cằm y, eo, bụng, hông, cổ chân
MAT_V3 = (428, 68, 596, 262)
U, DAT = 520, 700


def cat_dang(goc, ten):
    (trai, phai), dinh, got, so, _ = DANG[ten]
    o = goc.crop((trai, 0, phai, goc.height))
    im = v2.va_lo(gx.dong(gx.tach(o), gx.HANG["ingrid"][3]), o)
    hop = im.getchannel("A").point(lambda p: 255 * (p > 128)).getbbox()
    u = .70 * (hop[3] - hop[1]) / (got - dinh)  # cờ lê cao hơn người nên hình cắt cao hơn 0,70 u
    return im.crop(hop), ("03-A", [(x - trai - hop[0], y - hop[1]) for x, y in so]), u


def o_mat(to, d, anh, hop, y, nhan, mau):
    cao = round(185 * (hop[3] - hop[1]) / (hop[2] - hop[0]))
    to.paste(anh.crop(hop).resize((185, cao), v2.Image.LANCZOS), (1700, y))
    d.rectangle((1700, y, 1885, y + cao), outline=(196, 198, 206))
    d.text((1692, y + 8), nhan, font=gx.font(18), fill=mau, anchor="ra")


def main():
    viet, niamh, _, _ = v2.nguoi()
    linh = v3.moi("linh", "05-A", .85)
    goc = v2.Image.open(HERE / TEP).convert("RGB")
    a, b = cat_dang(goc, "A"), cat_dang(goc, "B")
    xanh = gx.HANG["ingrid"][3]
    to, d = v2.to_moi("INGRID", "Dáng bản 4: 0,70 u, gần 50 tuổi, cờ lê quá khổ. Người dùng duyệt A ngày 2026-12-24, B không dùng", xanh)
    for nhan, (c, so, u), x, mau in (("A. Vác trên vai: đã duyệt", a, 230, xanh), ("B. Cắm đất: không dùng", b, 640, xanh),
                                     ("Việt, 1,00 u", viet, 1000, gx.CHU), ("Niamh, 0,80 u", niamh, 1270, gx.CHU),
                                     ("Linh, 0,85 u", linh, 1480, gx.CHU)):
        x0, y0, k = v2.dat(to, c, u * U, x, DAT)
        d.text((x, DAT + 10), nhan, font=gx.font(20), fill=mau, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    v3goc = v2.Image.open(HERE / "gen/v3-ingrid-d.png").convert("RGB")
    o_mat(to, d, v3goc, MAT_V3, 30, "Bản 3", gx.CHU)
    o_mat(to, d, goc, DANG["A"][4], 268, "A", xanh)
    o_mat(to, d, goc, DANG["B"][4], 506, "B", xanh)

    ds = (("Việt", viet), ("Niamh", niamh), ("Ingrid A", a), ("Ingrid B", b), ("Linh", linh))
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((790, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((790, 790, 1340, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u)) in enumerate(ds):
        v2.dat(to, c, u * 235, (90, 215, 345, 515, 670)[n], 1030, True)
        d.text(((90, 215, 345, 515, 670)[n], 1036), nhan, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        v2.dat(to, c, u * 108, (840, 920, 1025, 1150, 1275)[n], 1010)
    d.text((1370, 750), "Bảng đo, tỉ lệ so với chiều cao", font=gx.font(22), fill=gx.CHU)
    cot = (1370, 1470, 1540, 1605, 1670, 1745, 1820)
    for x, t in zip(cot, ("", "Cao u", "Đầu", "Eo", "Bụng", "Hông", "Cổ chân")):
        d.text((x, 796), t, font=gx.font(16), fill=gx.CHU)
    dinh_a, got_a = DANG["A"][1], DANG["A"][2]
    hang = (("Việt", 1.0, MOC["Việt"]), ("Niamh", .8, MOC["Niamh"]), ("Ingrid 3", .95, MOC["Ingrid 3"]),
            ("Ingrid 4", .70, (dinh_a + MOC_A[0], MOC_A[1], got_a, *MOC_A[2:])), ("Linh 3", .85, MOC["Linh 3"]))
    for n, (ten, u, moc) in enumerate(hang):
        dinh, cam, got, *ngang = moc
        cao, y = got - dinh, 834 + n * 34
        d.line((1370, y - 7, 1890, y - 7), fill=(196, 198, 206))
        o = (ten, f"{u:.2f}".replace(".", ","), f"1/{cao / (cam - dinh):.0f}",
             *("che" if v is None else f"{v / cao:.1%}".replace(".", ",") for v in ngang))
        for x, t in zip(cot, o):
            d.text((x, y), t, font=gx.font(17, False), fill=gx.CHU)
    d.text((1370, 1010), "Đo tay, sai số vài px. Đầu không tính búi, chụp tai. Che: bị vạt áo.", font=gx.font(13, False), fill=gx.XAM)
    d.text((1890, 1056), "Ảnh AI, concept. Dáng A duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "dang-ingrid-v4.png")


if __name__ == "__main__":
    main()
