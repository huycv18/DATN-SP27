"""ART-69: tờ bảy món hướng B, 1920x1080. Chạy: python -B -X utf8 to_b7.py b7-1-v1-1 b7-2-v1-1 huong-B-bay-mon-v1.png
Thêm tên thứ tư (vd gen/bong-b7.png) để xuất tờ tô đen che đầu, đảo thứ tự, không nhãn."""
import random
import sys

from PIL import Image, ImageDraw

import khoi
import khoi_b
from to_ba_huong import H, KEM, MO, MUC, NEN, NAM, bong40, f, tach, thu, viet
from PIL import ImageOps

TEN = {"tether": "Plasma Tether", "stasis": "Stasis Gun", "rifle": "Plasma Rifle", "drill": "Mining Drill",
       "thermal": "Thermal Cutter", "cutter": "Salvage Cutter", "kich": "Bộ kích nguồn"}
VIEC = {"tether": "Bắt sống", "stasis": "Làm tê liệt, 6 đạn", "rifle": "Bắn xa, mạnh nhất", "drill": "Khoan quặng",
        "thermal": "Cắt băng", "cutter": "Cắt xác tàu", "kich": "Mồi nguồn máy chết"}
CHO = {"tether": (165, 215), "stasis": (505, 215), "rifle": (960, 215), "kich": (1600, 330),
       "drill": (230, 520), "thermal": (690, 520), "cutter": (1160, 520)}
U = 500
TAU, TROI = "#8B90A3", "#0E1430"  # xám vỏ tàu và trời tối của Demo


def cam(than, gang, m, mon, u):
    """Việt cao `u` px, món chĩa sang phải, găng đè lên tay cầm. Bộ kích nguồn đặt dưới đất cạnh chân."""
    im, (gx, gy), k0, _ = mon
    k = than.height / k0
    o = Image.new("RGBA", (1100, 1000))
    o.alpha_composite(than, (100, 100))
    r = thu(im if m == "kich" else ImageOps.mirror(im), k)
    if m == "kich":
        o.alpha_composite(r, (100 + than.width + 10, 100 + than.height - r.height))
    else:
        o.alpha_composite(r, (round(100 + NAM[0] - (im.width - gx) * k), round(100 + NAM[1] - gy * k)))
        o.alpha_composite(gang, (100, 100))
    return thu(o.crop((60, 0, 1100, 100 + than.height)), u / than.height)


def che_dau(mon, m):
    """Chỉ giữ phần từ bàn tay trở ra sau và một đoạn thân: cắt bỏ phần trước hộp máy."""
    im, (gx, _), k0, _ = mon
    x = 0 if m == "kich" else max(0, round(gx - .13 * k0))
    im = im.crop((x, 0, im.width, im.height))
    return im.crop(im.getbbox())


def main(mot, hai, ra, bong=None):
    ds = {**tach(mot, khoi_b.KHO["1"], khoi_b.ve), **tach(hai, khoi_b.KHO["2"], khoi_b.ve)}
    assert set(ds) == set(TEN)
    for m, (im, _, u, t) in ds.items():
        assert t > .7, (m, t)  # máy vẽ lệch bản khối thì điểm nắm sai
        print(m, "trùng bóng", round(t, 2), "ngang", round(im.width / u, 2), "u")
    t = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(t)
    d.text((28, 12), "Vũ khí hướng B: đủ bảy món bậc 1", font=f(28, 700), fill=MUC)
    d.text((1892, 22), "Ảnh AI, concept, chưa duyệt. Mọi món cùng tỉ lệ. Hình tô đen dài 40 px", font=f(15), fill=MO, anchor="ra")
    d.rounded_rectangle((20, 60, 1900, 690), 14, fill=KEM)
    for m, (cx, cy) in CHO.items():
        r = thu(ds[m][0], U / ds[m][2])
        t.paste(r, (cx - r.width // 2, cy - r.height // 2), r)
        y = 640 if cy > 300 else 350
        b = bong40(ds[m][0])
        t.paste(b, (cx - 95 - b.width // 2, y + 8 - b.height // 2), b)
        d.text((cx - 65, y), TEN[m], font=f(16, 600), fill=MUC, anchor="lm")
        d.text((cx - 65, y + 20), VIEC[m], font=f(13), fill=MO, anchor="lm")
    than, gang = viet()
    for i, (nen, chu, mau) in enumerate(((TAU, "Nền tàu xám", "#1B2140"), (TROI, "Nền trời tối", "#D8D4E4"))):
        y = 704 + i * 184
        d.rounded_rectangle((20, y, 1900, y + 176), 14, fill=nen)
        d.text((40, y + 14), chu, font=f(14, 600), fill=mau)
        d.text((40, y + 34), "Cỡ trong game" if i == 0 else "Cỡ trong game", font=f(12), fill=mau)
        for j, m in enumerate(TEN):
            v = cam(than, gang, m, ds[m], 95)
            t.paste(v, (170 + j * 245, y + 160 - v.height), v)
    t.save(H / ra)
    if bong:
        ten = list(TEN)
        random.Random(5).shuffle(ten)
        o = Image.new("RGB", (1400, 560), KEM)
        d = ImageDraw.Draw(o)
        for i, m in enumerate(ten):
            x = 40 + i * 195
            d.text((x, 14), str(i + 1), font=f(24, 700), fill=MUC)
            b = bong40(ds[m][0])
            o.paste(b, (x, 60), b)
            for im, y in ((b.resize((b.width * 4, b.height * 4), 0), 120), (bong40(che_dau(ds[m], m)), 340)):
                o.paste(im, (x, y), im)
            g = bong40(che_dau(ds[m], m))
            g = g.resize((g.width * 3, g.height * 3), 0)
            o.paste(g, (x, 400), g)
        o.save(H / bong)
        print([(i + 1, m) for i, m in enumerate(ten)])


if __name__ == "__main__":
    main(*sys.argv[1:])
