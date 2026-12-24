"""Khung tro chuyen ban 3: net phan nhu man Cai dat, nen toi khi dang noi (ART-86).
python -X utf8 -I dung_v3.py gen/<nen>.png gen/<mieng>.png -> thoai-v3.png, thoai-v4.png, thoai-trang-thai-v4.png (them vet phan len nguoi)"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent


def nap(ten, duong):
    q = importlib.util.spec_from_file_location(ten, duong)
    m = importlib.util.module_from_spec(q)
    q.loader.exec_module(m)
    return m


T = nap("thoai", O / "dung.py")
P = nap("phan", O.parent / "cai-dat/dung_v3.py")
HOP = P.KHUNG = (440, 790, 1862, 1032)
NEN_TOI = .52  # phan xanh dem phu len canh khi co nguoi noi
font, NGA, CAM, DEM = T.font, T.NGA, T.CAM, T.DEM


# vet phan tren nguoi: hai dau, day, mau, do dam. Toa do man 1920 x 1080, tranh mat
VET = [
    ((352, 598), (470, 548), (7, 13), NGA, .9), ((128, 690), (206, 656), (6, 11), NGA, .8),          # can co le
    ((486, 470), (560, 432), (9, 16), NGA, .95), ((492, 612), (560, 628), (6, 12), NGA, .7),          # dau co le
    ((206, 706), (128, 846), (16, 28), (122, 164, 224), .75), ((236, 700), (176, 806), (6, 11), (170, 200, 240), .7),  # tap de, ben sang
    ((372, 872), (206, 962), (26, 40), (28, 48, 104), .6), ((404, 790), (330, 900), (14, 24), (28, 48, 104), .5),      # tap de, ben toi
    ((412, 712), (470, 742), (8, 15), (255, 255, 255), .9), ((440, 836), (506, 806), (7, 13), (150, 146, 170), .7),    # tay ao
    ((536, 836), (566, 868), (6, 11), (255, 214, 178), .8), ((20, 812), (44, 868), (8, 14), (255, 214, 178), .7),      # canh tay
    ((34, 690), (92, 684), (5, 9), (150, 156, 190), .8), ((396, 902), (470, 890), (5, 9), (150, 156, 190), .8),        # gang
    ((92, 1012), (170, 1004), (5, 9), (130, 134, 170), .7), ((384, 1010), (462, 1000), (5, 9), (130, 134, 170), .7),   # tui dung cu
    ((216, 540), (236, 528), (4, 7), (255, 240, 200), .8), ((262, 526), (290, 540), (4, 7), (255, 240, 200), .7),      # bui toc
]


def phan_len_nguoi(to, al):
    """Vet phan trong nguoi, roi vien phan dut quang quanh dang. al la mat na nguoi ca man."""
    trong = np.asarray(al, float) / 255
    for p0, p1, day, mau, dam in VET:
        to = P.son(to, P.quet(p0, p1, day, 1, .5, 12) * trong, mau, dam)
    ngoai = ndimage.distance_transform_edt(trong < .5)
    s = ngoai.shape
    nua = np.clip(P.nhieu(s, (90, 90)) * 8.5 - 2.2, 0, 5)  # cho am thi dut han, nen khong thanh vien nhan dan
    cach = 5 + (P.nhieu(s, (50, 50)) - .5) * 7 + (P.nhieu(s, (3, 3)) - .5) * 3
    hat = np.clip((P.nhieu(s, (2, 2)) * .65 + P.nhieu(s, (1, 1)) * .35 + P.nhieu(s, (8, 14)) * .5 - .5) * 3, 0, 1)
    vien = np.clip(nua - np.abs(ngoai - cach) + .6, 0, 1) * hat
    bui = (P.nhieu(s, (2, 2)) > .8) * (P.rng.random(s) > .5) * np.exp(-ngoai / 9) * np.clip(nua / 3, 0, 1) * .7
    return P.son(to, np.maximum(vien, bui) * (ngoai > 0), NGA, .95)


def man(nen, ma, mieng=None, phan=False):
    P.rng = np.random.default_rng(86)  # dung lai ra y het
    cau, nut, mat = T.CAU[ma]
    x0, y0, x1, y1 = HOP
    to = P.bang(P.toi(nen, NEN_TOI))
    khung = np.maximum.reduce([
        P.quet((x0 - 14, y0 + 2), (x1 + 18, y0 - 2)), P.quet((x1 - 1, y0 - 16), (x1 + 2, y1 + 13)),
        P.quet((x1 + 12, y1 - 1), (x0 - 18, y1 + 2)), P.quet((x0 + 2, y1 + 17), (x0 - 2, y0 - 15))])
    to = P.son(to, khung, NGA)
    the = np.maximum(P.quet((636, 782), (944, 779), (34, 42), 1, .4, 16), P.quet((640, 797), (938, 795), (30, 38), 1, .4, 16))
    to = P.son(P.son(to, np.clip(the * 1.6, 0, 1), T.XANH), the, T.XANH)
    o = np.maximum(P.quet((1634, 972), (1822, 970), (38, 46), 1, .4, 14), P.quet((1638, 994), (1818, 992), (36, 44), 1, .4, 14))
    to = P.son(to, np.clip(o * 1.8, 0, 1), CAM)
    im = T.ingrid(mat, mieng if mat == "thuong" else None)
    to.paste(im, (265 - 375, 420 - 95), im)
    if phan:
        al = Image.new("L", to.size)
        al.paste(im.getchannel("A"), (265 - 375, 420 - 95))
        to = phan_len_nguoi(to, al)
    d = ImageDraw.Draw(to)
    d.text((790, 788), "Ingrid", font=font(30, "SemiBold"), fill=NGA, anchor="mm")
    assert d.textlength(cau, font=font(32)) <= 1150, cau
    d.text((630, 878), cau, font=font(32), fill=NGA, anchor="lm")
    d.rounded_rectangle((1380, 966, 1434, 998), 7, fill=NGA)
    d.text((1407, 982), "Esc", font=font(20, "Bold"), fill=DEM, anchor="mm")
    d.text((1448, 982), "Bỏ qua", font=font(22), fill=NGA, anchor="lm")
    d.text((1728, 982), nut, font=font(28, "Bold"), fill=DEM, anchor="mm")
    return to


if __name__ == "__main__":
    nen, mieng = P.mo_nen(sys.argv[1]), sys.argv[2]
    chinh = man(nen, "VO_ING_06", mieng)
    chinh.save(O / "thoai-v3.png")
    man(nen, "VO_ING_06", mieng, phan=True).save(O / "thoai-v4.png")
    o = np.asarray(chinh)[905:940, 640:1300].reshape(-1, 3)  # long hop ngay duoi dong chu
    tp = [float(max(T.tuong_phan(*c), 1 / T.tuong_phan(*c))) for c in ((NGA, o[o.sum(1).argmax()]), (NGA, T.XANH), (DEM, CAM))]
    print("tuong phan cau, the ten, nut:", [round(v, 1) for v in tp])
    assert min(tp) >= 4.5
    to = Image.new("RGB", (1920, 590), (58, 60, 82))
    d = ImageDraw.Draw(to)
    for i, (ma, ten) in enumerate((("VO_ING_01", "Nút Tiếp"), ("VO_ING_07", "Mặt Bực, nút Xong"))):
        d.text((12 + i * 954, 30), f"{ma}: {ten}", font=font(24, "SemiBold"), fill=NGA, anchor="lm")
        to.paste(man(nen, ma, mieng, phan=True).resize((942, 530), Image.LANCZOS), (12 + i * 954, 56))
    to.save(O / "thoai-trang-thai-v4.png")
