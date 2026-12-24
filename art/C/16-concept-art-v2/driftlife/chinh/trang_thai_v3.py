"""Bản 3: Driftmoth chết và ba dáng Skitter Ray, dùng lại trang_thai_v2 với nguồn sinh mới. python trang_thai_v3.py <loai>"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

import trang_thai_v2 as B
T = B.T
goc_sinh, goc_to = T.o_sinh, B.goc_to


def co(im, k):
    return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)


def o_sinh(gen, boxes):
    if not gen.startswith("b2-"):
        return goc_sinh(gen, boxes)
    if gen.startswith("b2-driftmoth"):
        o = goc_sinh("b3-driftmoth-v1", boxes)
        return {"chet": co(o["chet"], 46 / .054 / o["chet"].width)}  # ngang 46 px trong game
    ba = goc_sinh("b3-skitter-ray-v1", {"te-liet": (0, 0, .34, 1), "chet": (.66, 0, 1, 1)})
    if gen == "b2-skitter-ray-v2":
        return {"chet": ba["chet"]}
    anh, k, _ = T.cu("skitter-ray-thuong")
    bat = goc_sinh("b3-skitter-ray-v2n", {"bi-bat": (0, 0, 1, 1)})["bi-bat"]
    return {"te-liet": co(ba["te-liet"], k / .43 / .145),  # 0,43: cỡ ảnh gốc trong khung dáng
            "bi-bat": co(bat, .8 * max(anh.size) * k / max(bat.size) / .145),
            "chet": ba["chet"]}


def luu(st, ten):
    if ten.split("-")[-1] in ("chet", "liet", "bat"):
        st.save(f"v2/{ten}-b3.png")


T.o_sinh, B.luu, B.bot_moc = o_sinh, luu, lambda im: im
B.CHU["driftmoth"] = "Hai cánh chập lại, nằm nghiêng, SMP-111"
B.goc_to = lambda tep, *a: goc_to(tep.replace("-v2.png", "-v3.png"), *a)
goc_moi = B.moi_loai


def moi_loai(ten):
    ra = goc_moi(ten)
    for khoa, chu in (("s", "Hai mút cánh cụp xuống, vòng cạn dần"), ("b", "Cánh ôm thân, đuôi vòng ngoài")):
        if ten == "skitter-ray":
            ra[khoa] = (ra[khoa][0], chu, ra[khoa][2])
    return ra




def hop_buom():
    """Hộp mẫu SMP-111: khay cũ, con bên trong vẽ lại theo dáng cánh chập. Không sửa thư mục icon."""
    khay = Image.open(goc_icon / "ic_smp111_mau_chet.png").convert("RGBA")
    day = [(46, 205), (63, 189), (330, 108), (355, 112), (433, 190), (466, 239), (463, 255), (398, 286), (164, 352), (143, 355), (129, 346), (54, 238)]
    ImageDraw.Draw(khay).polygon(day, fill=khay.getpixel((110, 228)))
    con = B.xin(o_sinh("b2-driftmoth", {"chet": (0, 0, 1, 1)})["chet"], .1, 0)
    con = co(con, 290 / con.width).rotate(17, Image.BICUBIC, expand=True)
    khay.alpha_composite(con, (255 - con.width // 2, 228 - con.height // 2))
    khay.save("v2/ic_smp111_mau_chet.png")


def noi(im, k):
    """Ray trên trời tối: vạch trắng rõ hơn và một viền sáng mảnh 1 px game, không quầng."""
    a = np.array(im)
    rgb = a[..., :3].astype(int)
    a[(rgb.max(-1) > 200) & (rgb.max(-1) - rgb.min(-1) < 34), :3] = (255, 255, 250)
    return T.TT.vien(Image.fromarray(a), max(2, round(1.2 / k)), (196, 224, 250))


goc_icon, goc_chet = T.ICON, B.chet_nguyen


def chet_nguyen(than, k, ma, *a):
    if ma.startswith("smp111"):
        T.ICON = Path("v2")
    ra = goc_chet(than, k, ma, *a)
    T.ICON = goc_icon
    return ra


B.chet_nguyen = chet_nguyen
den_goc = T.DL.den


def den(im):
    """Tô đen chỉ thân: bỏ viền sáng ra trước."""
    a = np.array(im.convert("RGBA"))
    a[(a[..., :3] == (196, 224, 250)).all(-1), 3] = 0
    return den_goc(Image.fromarray(a))


T.DL.den = den
goc_main = B.goc_to


def to_ray(tep, tieu_de, phu, hang, ghi):
    if "skitter" in tep:
        hang = [[c if c[0] == "x" else (*c[:4], (noi(*c[4][:2]), *c[4][1:]), *c[5:]) for c in h] for h in hang]
        ghi += " Viền sáng mảnh và vạch trắng làm bằng code."
    goc_main(tep, tieu_de, phu, hang, ghi)


B.goc_to = to_ray
B.moi_loai = moi_loai
for t in sys.argv[1:]:
    if t == "driftmoth":
        hop_buom()
    B.main(t)
    if t in ("driftmoth", "skitter-ray"):  # đã duyệt
        p = f"trang-thai-{t}-v3.png"
        im = Image.open(p).convert("RGB")
        d = ImageDraw.Draw(im)
        d.rectangle((1500, 20, 1920, 56), fill=im.getpixel((10, 10)))
        d.text((1880, 26), "Ảnh AI, concept, duyệt 2026-12-24", font=T.TT.f(19, True), fill=(180, 70, 20), anchor="ra")
        im.save(p)
