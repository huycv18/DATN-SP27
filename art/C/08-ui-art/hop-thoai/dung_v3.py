"""Khung tro chuyen ban 3: net phan nhu man Cai dat, nen toi khi dang noi (ART-86).
python -X utf8 -I dung_v3.py gen/<nen>.png gen/<mieng>.png -> thoai-v3.png, thoai-trang-thai-v3.png"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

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


def man(nen, ma, mieng=None):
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
    o = np.asarray(chinh)[905:940, 640:1300].reshape(-1, 3)  # long hop ngay duoi dong chu
    tp = [float(max(T.tuong_phan(*c), 1 / T.tuong_phan(*c))) for c in ((NGA, o[o.sum(1).argmax()]), (NGA, T.XANH), (DEM, CAM))]
    print("tuong phan cau, the ten, nut:", [round(v, 1) for v in tp])
    assert min(tp) >= 4.5
    to = Image.new("RGB", (1920, 590), (58, 60, 82))
    d = ImageDraw.Draw(to)
    for i, (ma, ten) in enumerate((("VO_ING_01", "Nút Tiếp"), ("VO_ING_07", "Mặt Bực, nút Xong"))):
        d.text((12 + i * 954, 30), f"{ma}: {ten}", font=font(24, "SemiBold"), fill=NGA, anchor="lm")
        to.paste(man(nen, ma, mieng).resize((942, 530), Image.LANCZOS), (12 + i * 954, 56))
    to.save(O / "thoai-trang-thai-v3.png")
