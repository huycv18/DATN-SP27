"""Tờ dáng cầm đồ 1920x1080 và PNG nền trong từng dáng ở dang/. Chạy: python -X utf8 ghep_cam.py"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from ghep_bay import CAM, CHU, DA, HONG, NEN, XAM, cam, da_sang, font, hong, keo, mat_xam
from khung_cam import AI
from voi import gan

TEN = {"plasma_tether": "Plasma Tether", "stasis_gun": "Stasis Gun", "plasma_rifle": "Plasma Rifle", "mining_drill": "Mining Drill",
       "thermal_cutter": "Thermal Cutter", "salvage_cutter": "Salvage Cutter", "bo_kich_nguon": "Bộ kích nguồn"}
TRONG = [(260, 99, 279, 113), (284, 91, 297, 105), (996, 99, 1016, 113), (1020, 91, 1034, 105), (643, 579, 663, 593), (664, 571, 680, 586)]
MAT = {"viet": [(310, 65, 400, 155), (950, 65, 1040, 155), (310, 580, 400, 665), (950, 580, 1040, 665)],
       "niamh": [(225, 50, 318, 145), (965, 50, 1055, 145), (608, 530, 702, 627)]}
# chiều cao dáng lơ lửng trong ảnh nguồn, ứng với 108 px và 86 px trong game
CAO = {"viet": (480, 108), "niamh": (505, 86)}


def tach(ai):
    a = np.asarray(Image.open(f"gen/cam-{ai}-a-1.png").convert("RGBA"), float).copy()
    mau, loc = (CAM, cam) if ai == "viet" else (HONG, hong)
    dac = a[..., 3] > 200
    nhan_mau = loc(a[..., :3]) & dac
    if ai == "niamh":
        mat_xam(a, TRONG)
        a[..., :3] = keo(a[..., :3], nhan_mau, mau)
    da_sang(a, MAT[ai], DA[ai])
    nhan, n = ndimage.label(a[..., 3] > 60)
    ds = AI[ai][2]
    to = np.argsort(ndimage.sum_labels(np.ones_like(nhan), nhan, range(1, n + 1)))[::-1][:len(ds)] + 1
    hop = ndimage.find_objects(nhan)
    to = sorted(to, key=lambda i: (hop[i - 1][0].start > 400, hop[i - 1][1].start))
    ra = []
    for ten, i in zip(ds, to):
        b = a.copy()
        b[..., 3] *= ndimage.binary_dilation(nhan == i)
        y, x = hop[i - 1]
        ra.append((ten, Image.fromarray(b.round().astype("uint8")).crop((x.start - 2, y.start - 2, x.stop + 2, y.stop + 2))))
    return ra


def main():
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    troi = Image.open("../vanh-dai/canh-v1-1.png").convert("RGB").crop((0, 330, 690, 500))
    for x in range(30, 1890, 690):
        to.paste(troi.crop((0, 0, min(690, 1890 - x), 170)), (x, 880))
    that = []
    for r, (ai, ten_ai, mau) in enumerate((("viet", "VIỆT", CAM), ("niamh", "NIAMH", HONG))):
        d.text((30, 14 + r * 430), ten_ai, font=font(36), fill=tuple(int(v) for v in mau))
        for k, (ten, im) in enumerate(tach(ai)):
            dang = f"{ai}-cam-{ten.replace('_', '-')}"
            im = gan(im, dang, CAO[ai][0] / {"viet": 1, "niamh": .8}[ai])
            im.save(f"dang/{dang}.png")
            t = 380 / 500
            v = im.resize((round(im.width * t), round(im.height * t)), Image.LANCZOS)
            cx = 340 + k * 430
            to.paste(v, (cx - v.width // 2, 26 + r * 430 + (384 - v.height) // 2), v)
            d.text((cx - d.textlength(TEN[ten], font=font(22)) / 2, 412 + r * 430), TEN[ten], font=font(22), fill=CHU)
            s = CAO[ai][1] / CAO[ai][0]
            that.append(im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS))
    for k, v in enumerate(that):
        to.paste(v, (170 + k * 263 - v.width // 2, 965 - v.height // 2), v)
        x, y = (1535 + k * 102, 560) if k < 4 else (1575 + (k - 4) * 115, 710)
        den = Image.new("RGB", v.size, "black")
        to.paste(den, (x - v.width // 2, y - v.height // 2), v.getchannel("A").point(lambda p: 255 * (p > 127)))
    t = "Tô đen, cỡ thật"
    d.text((1690 - d.textlength(t, font=font(22)) / 2, 842), t, font=font(22), fill=CHU)
    d.text((30, 1056), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(14, False), fill=XAM)
    t = "Hàng dưới: cỡ thật trong game, Việt 108 px, Niamh 86 px. Cỡ dụng cụ theo tờ trang bị. Ai cũng cầm được mọi món."
    d.text((1890 - d.textlength(t, font=font(14, False)), 1056), t, font=font(14, False), fill=XAM)
    to.save("dang-cam-do-hai-nguoi.png")


if __name__ == "__main__":
    main()
