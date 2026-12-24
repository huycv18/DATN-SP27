"""Mức thương tích bản 3: vết thương là ảnh sinh trên dáng rũ (tt-*.png, khung từ khung_tt.py), code chỉ làm xỉn màu."""
import json
from PIL import Image, ImageDraw

import thuong_tich_v2 as V
from khung_tt import XEP
T = V.T
hinh_goc = V.hinh
NGUON = {"Driftmoth": "tt-moth-v1", "Skitter Ray": "tt-ray-v1", "Sting Krill": "tt-krill-v2", "Arc Eel": "tt-eel-v1"}
TI = json.load(open("khung-tt.json"))  # px khung cho mỗi px nguồn
NHO = {}


def dang(ten, muc):
    if ten not in NHO:
        doc = XEP[ten][1]
        o = {1: (0, 0, 1, .5), 2: (0, .5, 1, 1)} if doc else {1: (0, 0, .5, 1), 2: (.5, 0, 1, 1)}
        NHO[ten] = T.o_sinh(NGUON[ten], o)
    p = NHO[ten][muc]
    return p.resize((round(p.width / TI[ten]), round(p.height / TI[ten])), Image.LANCZOS)


def hinh(ten, muc, khung=None):
    """Như bản 2 nhưng hình ở mức Rạn, Nặng lấy từ ảnh sinh."""
    if not muc:
        return hinh_goc(ten, muc, khung)
    im, k = dang(ten, muc), V.dang_muc(ten, muc)[2]
    goc = T.cu(V.LOAI[ten][0])[0]
    z = min(khung[0] / (goc.width * k), khung[1] / (goc.height * k * 1.12)) if khung else 1
    if khung and im.height * k * z > khung[1]:
        z = khung[1] / (im.height * k)
    con = V.MUC3[muc][2]
    return V.xin(T.TT.co(im, k * z), con, round(14 * (1 - con)))


V.hinh = hinh

if __name__ == "__main__":
    luu_goc, chu_goc, dan_goc = Image.Image.save, ImageDraw.ImageDraw.text, Image.Image.alpha_composite

    def chu(self, xy, s, *a, **k):
        s = s.replace("Thân rũ, màu xỉn, vết nứt làm bằng code", "Rũ và xỉn làm bằng code, vết rách, càng gãy, vết cắt là ảnh sinh")
        s = s.replace("Dáng rũ, màu xỉn, vết nứt làm bằng code", "Rũ và xỉn làm bằng code, vết rách, càng gãy, vết cắt là ảnh sinh")
        return chu_goc(self, xy, s, *a, **k)

    def luu(self, fp, *a, **k):
        luu_goc(self, str(fp).replace("-v2.png", "-v3.png"), *a, **k)

    ImageDraw.ImageDraw.text, Image.Image.save = chu, luu
    V.main()
    ImageDraw.ImageDraw.text, Image.Image.save = chu_goc, luu_goc
    # hàng tô đen cho cả bốn con
    tren = Image.open(V.C / "muc-thuong-tich-v3.png").convert("RGBA")
    to = Image.new("RGBA", (1920, 1270), V.NEN)
    dan_goc(to, tren, (0, 0))
    d = ImageDraw.Draw(to)
    d.line((40, 1086, 1880, 1086), fill="#CFCCC6", width=2)
    d.text((40, 1100), "Tô đen", font=V.f(26, True), fill=V.MUC)
    d.text((40, 1140), "Lành, Rạn, Nặng", font=V.f(17), fill=V.MO)
    for i, ten in enumerate(V.LOAI):
        for m in range(3):
            p = T.DL.den(V.hinh(ten, m, khung=(128, 150)))
            to.alpha_composite(p, (236 + 411 * i + 137 * m + (137 - p.width) // 2, 1180 - p.height // 2))
    im = to.convert("RGB")  # người dùng chốt 2026-12-24
    d = ImageDraw.Draw(im)
    d.rectangle((1500, 20, 1920, 56), fill=im.getpixel((10, 10)))
    d.text((1880, 26), "Ảnh AI, concept, duyệt 2026-12-24", font=T.TT.f(19, True), fill=(180, 70, 20), anchor="ra")
    im.save(V.C / "muc-thuong-tich-v3.png")
