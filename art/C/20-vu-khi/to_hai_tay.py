"""ART-69: tờ đồ hai tay, 1920x1080, mười dáng: màu, bóng đen 40 px, Việt cầm ở cỡ trong game.
Chạy: python -B -X utf8 to_hai_tay.py e1-v1-1 e2-v1-1 hai-tay-v1.png [tờ tô đen đảo thứ tự]"""
import math
import random
import sys

from PIL import Image, ImageDraw, ImageOps

import khoi_d
import khoi_e
import tay
from to_ba_huong import H, KEM, MO, MUC, NEN, bong40, f, tach, thu, viet
from to_dang import cam as cam_mot

U = 300  # px mỗi u, chung cả tờ
O = {  # góc trái trên, bề ngang, bề cao ô: tên, công dụng, dáng
    "rifle": (20, 60, 620, 330, "Plasma Rifle", "Bắn xa, mạnh", "Kiểu súng bắn tỉa"), "stasis": (650, 60, 480, 330, "Stasis Gun", "Làm con vật khựng lại", "Kiểu súng gây mê"),
    "drill": (1140, 60, 380, 330, "Mining Drill", "Khoan đá", "Giữ dáng 1"), "kich": (1530, 60, 370, 330, "Bộ kích nguồn", "Kẹp vào cửa, truyền điện", "Giữ dáng 1"),
    "cutter-a": (20, 398, 620, 330, "Salvage Cutter A", "Cắt vỏ tàu", "Cưa đĩa cứu hộ"), "tether-a": (650, 398, 620, 330, "Plasma Tether A", "Giữ con vật, kéo về", "Súng phóng vác hông"),
    "thermal-a": (1280, 398, 620, 330, "Thermal Cutter A", "Nung chảy, cắt băng", "Lưỡi nung cán dài"),
    "cutter-b": (20, 736, 620, 330, "Salvage Cutter B", "Cắt vỏ tàu", "Cưa xích"), "tether-b": (650, 736, 620, 330, "Plasma Tether B", "Giữ con vật, kéo về", "Sào dài ba ngón"),
    "thermal-b": (1280, 736, 620, 330, "Thermal Cutter B", "Nung chảy, cắt băng", "Giáo nhiệt"),
}


def cam(m, mon, u=95):
    than, gang, (nx, ny) = tay.tach(khoi_e.MON[m][0])
    im, (gx, gy), k0, _ = mon
    k = tay.CAO / k0
    o = Image.new("RGBA", (1500, 1300))
    o.alpha_composite(than, (300, 400))
    o.alpha_composite(thu(ImageOps.mirror(im), k), (round(300 + nx - (im.width - gx) * k), round(400 + ny - gy * k)))
    o.alpha_composite(gang, (300, 400))
    return thu(o.crop(o.getbbox()), u / tay.CAO)


def main(mot, hai, ra, bong=None):
    ds = {}
    for n, t in (("1", mot), ("2", hai)):
        ds |= tach(t, khoi_e.KHO[n], khoi_e.ve, khoi_e.K[n])
    cu = tach("d1-v1-1", khoi_d.KHO, lambda m, k, **kw: khoi_d.ve("1", m, k, **kw), khoi_d.K)
    ds |= {m: cu[m] for m in ("drill", "kich")}
    t = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(t)
    d.text((28, 12), "Đồ hai tay: mười dáng", font=f(28, 700), fill=MUC)
    d.text((1892, 22), "Ảnh AI, concept, chưa duyệt. Mọi món cùng tỉ lệ. Bóng dài 40 px, người ở cỡ trong game. S là tay sau, T là tay trước", font=f(15), fill=MO, anchor="ra")
    than, gang = viet()
    for m, (x, y, rong, cao, ten, viec, dang) in O.items():
        im, _, u, trung = ds[m]
        assert trung > .7, (m, trung)  # lệch khối quá thì điểm nắm sai
        print(m, "trùng bóng", round(trung, 2))
        d.rounded_rectangle((x, y, x + rong, y + cao), 14, fill=KEM)
        d.text((x + 16, y + 9), ten, font=f(20, 700), fill=MUC)
        d.text((x + 16, y + 36), viec, font=f(14), fill=MO)
        d.text((x + rong - 16, y + 14), dang, font=f(14, 600), fill=MO, anchor="ra")
        v = cam_mot(than, gang, m, ds[m]) if m in ("drill", "kich") else cam(m, ds[m])
        t.paste(v, (x + rong - 14 - v.width, y + cao - 10 - v.height), v)
        r = thu(im, U / u)
        rx, ry = x + 16, y + 60 + (cao - 70 - r.height) // 2
        nam = [ds[m][1]] if m != "kich" else []  # tay sau, rồi tay trước
        if m in khoi_e.MON or m == "drill":
            tx, ty = khoi_e.TRUOC[khoi_e.MON[m][0]] if m != "drill" else (-198, 165)
            c, s = math.cos(math.radians(14)), math.sin(math.radians(14))
            nam.append((nam[0][0] + (tx * c + ty * s) * u / 1000, nam[0][1] + (-tx * s + ty * c) * u / 1000))
        assert rx + r.width < x + rong - v.width - 8 or ry + r.height < y + cao - 10 - v.height, (m, r.size, v.size)
        t.paste(r, (rx, ry), r)
        print("   điểm cầm, phần trăm rộng và cao:", " ".join(f"{t} {nx / im.width:.0%} {ny / im.height:.0%}" for t, (nx, ny) in zip(("sau", "trước"), nam or [ds[m][1]])))
        for i, (nx, ny) in enumerate(nam):
            px, py = rx + nx * U / u, ry + ny * U / u
            d.ellipse((px - 10, py - 10, px + 10, py + 10), fill="#FFFFFF", outline=MUC, width=2)
            d.text((px, py), "ST"[i], font=f(12, 700), fill=MUC, anchor="mm")
        if m == "stasis":
            kr = thu(ds["kim"][0], 120 / ds["kim"][0].width)
            t.paste(kr, (x + rong - 24 - kr.width, y + 112), kr)
            d.text((x + rong - 24, y + 114 + kr.height), "Kim rời", font=f(12), fill=MO, anchor="ra")
        g = bong40(im)
        t.paste(g, (x + rong - 24 - g.width, y + 62), g)
    t.save(H / ra)
    if bong:
        ten = [m for m in O if m not in ("drill", "kich")]
        random.Random(8).shuffle(ten)
        o = Image.new("RGB", (1560, 300), KEM)
        d = ImageDraw.Draw(o)
        for i, m in enumerate(ten):
            g = bong40(ds[m][0])
            d.text((20 + i * 192, 10), str(i + 1), font=f(24, 700), fill=MUC)
            o.paste(g, (20 + i * 192, 50), g)
            g = g.resize((g.width * 4, g.height * 4), Image.BICUBIC)
            o.paste(g, (20 + i * 192, 120), g)
        o.save(H / bong)
        print(list(enumerate(ten, 1)))


if __name__ == "__main__":
    main(*sys.argv[1:])
