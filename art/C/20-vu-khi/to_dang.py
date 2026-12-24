"""ART-69: hai tờ 1920x1080, mỗi tờ một bộ dáng bảy món: hình màu, bóng đen 40 px, Việt cầm ở cỡ trong game.
Chạy: python -B -X utf8 to_dang.py d1-v1-1 d2-v1-1 d3-v1-1 v1 [tờ tô đen đảo thứ tự]"""
import random
import sys

from PIL import Image, ImageDraw, ImageOps

import khoi_d
from to_ba_huong import H, KEM, MO, MUC, NAM, NEN, bong40, f, tach, thu, viet

TEN = {"tether": ("Plasma Tether", "Giữ con vật, kéo về"), "stasis": ("Stasis Gun", "Làm con vật khựng lại"), "rifle": ("Plasma Rifle", "Bắn xa, mạnh"),
       "drill": ("Mining Drill", "Khoan đá"), "thermal": ("Thermal Cutter", "Nung chảy, cắt băng"), "cutter": ("Salvage Cutter", "Kẹp và cắt vỏ tàu"),
       "kich": ("Bộ kích nguồn", "Kẹp vào cửa, truyền điện")}
O = {"tether": (20, 60, 400), "stasis": (430, 60, 460), "rifle": (900, 60, 600), "kich": (1510, 60, 390),
     "drill": (20, 566, 600), "thermal": (630, 566, 630), "cutter": (1270, 566, 630)}  # góc trái trên và bề ngang ô
DANG = {"1": ("Hai ngàm khum", "Loa vành đồng tâm", "Ống plasma, vòng ngắm", "Mũi xoắn, hai tay", "Lưỡi nung đỏ", "Hai hàm, pít tông", "Hộp pin, dây kẹp"),
        "2": ("Gậy gắp ba ngón", "Đồng hồ cát", "Nỏ plasma", "Búa khoan đá", "Bàn là nung", "Kìm cộng lực", "Cục pin, dây kẹp")}
U = 560  # px mỗi u, chung cho cả hai tờ


def cam(than, gang, m, mon, u=95):
    """Việt cao `u` px ở cỡ trong game, găng đè lên tay cầm. Bộ kích nguồn đặt dưới chân, cạnh người."""
    im, (gx, gy), k0, _ = mon
    k = than.height / k0
    o = Image.new("RGBA", (1300, 1300))
    o.alpha_composite(than, (300, 150))
    if m == "kich":
        r = thu(im, k)
        o.alpha_composite(r, (300 + than.width, 150 + than.height - r.height))
    else:
        o.alpha_composite(thu(ImageOps.mirror(im), k), (round(300 + NAM[0] - (im.width - gx) * k), round(150 + NAM[1] - gy * k)))
        o.alpha_composite(gang, (300, 150))
    return thu(o.crop(o.getbbox()), u / than.height)


def to(b, ds, ban, than, gang):
    t = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(t)
    d.text((28, 12), f"Bảy món, dáng {b}", font=f(28, 700), fill=MUC)
    d.text((1892, 22), "Ảnh AI, concept, chưa duyệt. Mọi món cùng tỉ lệ. Bóng dài 40 px, người ở cỡ trong game", font=f(15), fill=MO, anchor="ra")
    for i, (m, (x, y, rong)) in enumerate(O.items()):
        im, _, u, trung = ds[m]
        assert trung > .7, (b, m, trung)  # lệch khối quá thì điểm nắm sai
        print(b, m, "trùng bóng", round(trung, 2))
        d.rounded_rectangle((x, y, x + rong, y + 496), 14, fill=KEM)
        d.text((x + 18, y + 12), TEN[m][0], font=f(22, 700), fill=MUC)
        d.text((x + 18, y + 42), TEN[m][1], font=f(15), fill=MO)
        d.text((x + rong - 18, y + 18), DANG[b][list(TEN).index(m)], font=f(14, 600), fill=MO, anchor="ra")
        r = thu(im, U / u)
        assert r.width <= rong - 10 and r.height <= 350, (b, m, r.size)
        t.paste(r, (x + (rong - r.width) // 2, y + 226 - r.height // 2), r)
        g = bong40(im)
        t.paste(g, (x + 24, y + 470 - g.height), g)
        v = cam(than, gang, m, ds[m])
        t.paste(v, (x + rong - 30 - v.width, y + 482 - v.height), v)
    t.save(H / f"dang-moi-{b}-{ban}.png")


def main(mot, hai, ba, ban, bong=None):
    """Ba ảnh nguồn: bộ dáng 1, bộ dáng 2, và năm dáng thay ở lượt 2."""
    ds = {b: tach(t, khoi_d.CHO[b], lambda m, k, b=b, **kw: khoi_d.ve(b, m, k, **kw), khoi_d.K) for b, t in (("1", mot), ("2", hai), ("3", ba))}
    moi = ds.pop("3")
    ds["1"]["rifle"] = moi.pop("rifle1")
    ds["2"].update(moi)
    than, gang = viet()
    for b in ds:
        to(b, ds[b], ban, than, gang)
    if bong:
        ds_ten = [(b, m) for b in "12" for m in TEN]
        random.Random(4).shuffle(ds_ten)
        o = Image.new("RGB", (1400, 640), KEM)
        d = ImageDraw.Draw(o)
        for i, (b, m) in enumerate(ds_ten):
            x, y = 30 + (i % 7) * 195, 10 + (i // 7) * 320
            d.text((x, y), str(i + 1), font=f(24, 700), fill=MUC)
            g = bong40(ds[b][m][0])
            o.paste(g, (x, y + 40), g)
            g = g.resize((g.width * 4, g.height * 4), Image.BICUBIC)
            o.paste(g, (x, y + 110), g)
        o.save(H / bong)
        print([(i + 1, *n) for i, n in enumerate(ds_ten)])


if __name__ == "__main__":
    main(*sys.argv[1:])
