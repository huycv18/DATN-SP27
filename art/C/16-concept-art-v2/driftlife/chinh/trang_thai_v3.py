"""Bản 3: Driftmoth chết và ba dáng Skitter Ray, dùng lại trang_thai_v2 với nguồn sinh mới. python trang_thai_v3.py <loai>"""
import sys
from PIL import Image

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


B.moi_loai = moi_loai
for t in sys.argv[1:]:
    B.main(t)
