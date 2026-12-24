"""Ghép tờ 1920x1080. Chạy: python ghep_to.py manh | viet | niamh | kiem [khong-voi0]. khong-voi0 chỉ tắt luồng phụt bậc 0, vòi nhỏ liền với ba lô của đồ mới."""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from lap import CAO, GOC, HERE, MAU, RONG, TRUC, Y0, lap
from tach_manh import doi_slot

NEN, THE, CHU, XAM = (230, 230, 230), (243, 239, 230), (28, 33, 66), (104, 106, 122)
NHAN = "Ảnh AI, concept. Bản đồ ngoài mới, chưa duyệt"
TEN = {"viet": "VIỆT", "niamh": "NIAMH"}
VOI0 = "khong-voi0" not in sys.argv  # tắt lớp vòi bậc 0, ghi ra file riêng
DUOI = "" if VOI0 else "-khong-voi0"


def font(co, dam=True):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def giua(d, x, y, t, f, mau=CHU):
    d.text((x - d.textlength(t, font=f) / 2, y), t, font=f, fill=mau)


def mo(ten):
    return doi_slot(Image.open(HERE / "manh" / f"{ten}.png"), MAU["viet"])


def vua(im, w, h, phong=9):
    k = min(w / im.width, h / im.height, phong)
    return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)


def to_xoay(ai):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 40), TEN[ai], font=font(46), fill=MAU[ai])
    hang = (("Bậc 0", 40, (), ("Bộ đồ ngoài mới.", "Vòi đẩy nhỏ liền", "đáy ba lô, nhìn trước", "thì khuất sau lưng.")),
            ("Bậc 1", 545, TRUC, ("Đủ bốn mảnh:", "Bình Oxy bình đôi", "Suit giáp xám", "Thruster vòi lớn", "Cargo túi buộc hông")))
    for t, y, deo, ghi in hang:
        d.line((250, y + 455 + 7, 1890, y + 455 + 7), fill=(196, 198, 206))
        d.text((40, y + 80), t, font=font(30), fill=CHU)
        for i, g in enumerate(ghi):
            d.text((40, y + 126 + i * 25), g, font=font(17, False), fill=XAM)
        for g, x in zip(GOC, (450, 860, 1270, 1680)):
            r = lap(ai, g, deo, voi0=VOI0)
            to.paste(r, (x - 130, y), r)
    for t, x in zip(("Trước", "3/4", "Nghiêng", "Sau"), (450, 860, 1270, 1680)):
        giua(d, x, 1028, t, font(24), MAU[ai])
    d.text((40, 1040), NHAN, font=font(14, False), fill=XAM)
    to.save(HERE / f"{ai}-bac-0-1{DUOI}.png")


def to_manh():
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((32, 18), "Trang bị mặc trên người: tám mảnh rời", font=font(34), fill=CHU)
    d.text((1888 - d.textlength(NHAN, font=font(20)), 28), NHAN, font=font(20), fill=CHU)
    the = (("Bình Oxy", "Ba lô đang có", "Bình đôi, hai nắp van", ["ba-lo-b0"], ["binh-b1-sau", "binh-b1-nghieng"]),
           ("Suit", "Đồ vải đang có, không thêm mảnh", "Giáp xám: vai, ngực, đùi", None, ["giap-vai-b1", "giap-nguc-b1", "giap-dui-b1"]),
           ("Thruster", "Vòi nhỏ liền ba lô", "Vòi lớn, phụt sáng hơn", ["voi-b0-lien", "phut-b0"], ["voi-b1", "phut-b1"]),
           ("Cargo", "Túi đùi đang có", "Túi xám buộc sau hông, cuộn vải ngoài", ["tui-b0"], ["tui-b1"]))
    for i, (t, m0, m1, b0, b1) in enumerate(the):
        x, y = 24 + (i % 2) * 596, 80 + (i // 2) * 496
        d.rounded_rectangle((x, y, x + 584, y + 484), 16, fill=THE)
        d.text((x + 20, y + 10), t, font=font(26), fill=CHU)
        d.line((x + 200, y + 60, x + 200, y + 464), fill=(206, 203, 196), width=2)
        for tx, nh, mo_ta, ds, rong in ((x + 100, "Bậc 0", m0, b0, 172), (x + 392, "Bậc 1", m1, b1, 364)):
            giua(d, tx, y + 48, nh, font(20), MAU["viet"])
            dong, cau = [], ""
            for tu in mo_ta.split():
                if d.textlength(f"{cau} {tu}", font=font(15, False)) > rong and cau:
                    dong.append(cau)
                    cau = tu
                else:
                    cau = f"{cau} {tu}".strip()
            for k, c in enumerate(dong + [cau]):
                giua(d, tx, y + 76 + k * 20, c, font(15, False), XAM)
            if ds is None:
                hinh = [lap("viet", "truoc", voi0=False)]
            else:
                hinh = [mo(n) for n in ds]
            doc = t == "Thruster"
            o_h = 330 if not doc else 160
            w = rong if doc else (rong - 14 * (len(hinh) - 1)) / len(hinh)
            hinh = [vua(h, w, 300 if t == "Bình Oxy" else o_h, 2) for h in hinh]
            if t == "Bình Oxy" and nh == "Bậc 1":  # hai góc nhìn của cùng một bình, cùng chiều cao
                hinh = [vua(mo(n), 999, 250) for n in ds]
            if doc:  # vòi trên, luồng phụt dưới, giữ đúng tỉ lệ bậc 0 so bậc 1
                k = 330 / (60 + 105)
                kt = ((82, 60), (92, 105)) if nh == "Bậc 1" else ((26, 20), (14, 24))
                hinh = [mo(n).resize((round(a * k), round(b * k)), Image.LANCZOS) for n, (a, b) in zip(ds, kt)]
                yy = y + 126
                for h in hinh:
                    to.paste(h, (round(tx - h.width / 2), yy), h)
                    yy += h.height + 8
            else:
                xx = tx - (sum(h.width for h in hinh) + 14 * (len(hinh) - 1)) / 2
                for h in hinh:
                    to.paste(h, (round(xx), y + 296 - h.height // 2), h)
                    xx += h.width + 14
    # cột phải: cùng một tỉ lệ với Việt
    d.rounded_rectangle((1216, 80, 1896, 1060), 16, fill=THE)
    d.text((1236, 90), "Cùng một tỉ lệ với Việt", font=font(26), fill=CHU)
    d.text((1236, 126), "Mỗi mảnh đúng cỡ khi đeo", font=font(15, False), fill=XAM)
    for g, deo, x, y in (("truoc", (), 1226, 150), ("sau", TRUC, 1226, 588)):
        r = lap("viet", g, deo, voi0=False)
        r = r.resize((round(RONG * .93), round(CAO * .93)), Image.LANCZOS)
        to.paste(r, (x, y), r)
    co = {"ba-lo-b0": (85, 113), "binh-b1-sau": (128, 156), "giap-vai-b1": (66, 56), "giap-nguc-b1": (108, 98), "giap-dui-b1": (35, 63),
          "voi-b0-lien": (26, 20), "phut-b0": (14, 24), "voi-b1": (82, 60), "phut-b1": (92, 105), "tui-b0": (52, 74), "tui-b1": (56, 72)}
    dat = (("Bậc 0", 1590, None), ("Bậc 1", 1784, None),
           (None, 1590, ("ba-lo-b0", 250)), (None, 1784, ("binh-b1-sau", 224)),
           (None, 1590, None), (None, 1784, ("giap-nguc-b1", 440)), (None, 1744, ("giap-vai-b1", 552)), (None, 1826, ("giap-dui-b1", 546)),
           (None, 1590, ("voi-b0-lien", 660)), (None, 1590, ("phut-b0", 680)), (None, 1784, ("voi-b1", 644)), (None, 1784, ("phut-b1", 696)),
           (None, 1590, ("tui-b0", 890)), (None, 1784, ("tui-b1", 890)))
    for t, x, m in dat:
        if t:
            giua(d, x, 180, t, font(20), MAU["viet"])
        if m:
            w, h = (round(v * .93) for v in co[m[0]])
            h_im = mo(m[0]).resize((w, h), Image.LANCZOS)
            to.paste(h_im, (round(x - w / 2), m[1]), h_im)
    giua(d, 1590, 500, "không có mảnh", font(15, False), XAM)
    for y in (424, 632, 860):
        d.line((1500, y, 1880, y), fill=(206, 203, 196), width=2)
    to.save(HERE / "to-manh-roi.png")


def to_kiem():
    """Mỗi mảnh bậc 1 đeo riêng, bốn góc, đúng cỡ trong game, trên nền Ember Belt và tô đen."""
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((32, 14), "Kiểm lắp: từng mảnh bậc 1 đeo riêng, cỡ thật trong game", font=font(30), fill=CHU)
    d.text((1888 - d.textlength(NHAN, font=font(18)), 24), NHAN, font=font(18), fill=CHU)
    bo = (("Bậc 0", ()), ("Bình Oxy", ("binh",)), ("Suit", ("suit",)), ("Thruster", ("voi",)), ("Cargo", ("tui",)), ("Đủ bốn", TRUC))
    canh = Image.open(HERE.parent / "vanh-dai" / "canh-v1-1.png").convert("RGB")
    canh = canh.resize((1920, 1080), Image.LANCZOS)
    troi = canh.crop((0, 330, 820, 330 + 262))
    X0, BO, COT = 200, 282, 68  # x đầu, bề rộng một bộ bốn góc, bước giữa hai góc
    for i, (t, _) in enumerate(bo):
        giua(d, X0 + i * BO + 2 * COT + 5, 62, t, font(20))
    for j, (ai, cao) in enumerate((("viet", 108), ("niamh", 102))):
        k, y = cao / 455, 92 + j * 252
        for x in range(X0, 1900, 820):
            to.paste(troi.crop((0, j * 130, min(820, 1896 - x), j * 130 + 122)), (x, y))
        d.rectangle((X0, y + 124, 1896, y + 242), fill=THE)
        d.text((32, y + 24), TEN[ai], font=font(26), fill=MAU[ai])
        d.text((32, y + 60), f"cao {cao} px", font=font(16, False), fill=XAM)
        d.text((32, y + 170), "Tô đen", font=font(16, False), fill=XAM)
        for i, (_, deo) in enumerate(bo):
            for g_i, g in enumerate(GOC):
                r = lap(ai, g, deo, voi0=VOI0)
                r = r.resize((round(RONG * k), round(CAO * k)), Image.LANCZOS)
                x, day = X0 + 5 + i * BO + g_i * COT + (COT - r.width) // 2, 116
                to.paste(r, (x, y + day - r.height + round(3 * k)), r)
                to.paste((0, 0, 0), (x, y + 238 - r.height + round(3 * k)), r.getchannel("A"))
    y = 604
    for x in range(X0, 1896, 820):
        for yy in range(y, y + 436, 262):
            to.paste(troi.crop((0, 0, min(820, 1896 - x), min(262, y + 436 - yy))), (x, yy))
    d.text((32, y + 10), "Phóng 2 lần", font=font(18), fill=CHU)
    d.text((32, y + 38), "từ ảnh cỡ thật,", font=font(15, False), fill=XAM)
    d.text((32, y + 58), "góc 3/4 và sau", font=font(15, False), fill=XAM)
    for j, (ai, cao) in enumerate((("viet", 108), ("niamh", 102))):
        k = cao / 455
        for i, (_, deo) in enumerate(bo):
            for g_i, g in enumerate(("ba-phan-tu", "sau")):
                r = lap(ai, g, deo, voi0=VOI0)
                r = r.resize((round(RONG * k), round(CAO * k)), Image.LANCZOS)
                r = r.resize((r.width * 2, r.height * 2), Image.BICUBIC)
                x = X0 + 8 + i * BO + g_i * 136
                to.paste(r, (x + (136 - r.width) // 2, y + (222 if j == 0 else 434) - r.height), r)
    d.text((32, 1048), "Nền: cảnh SF1", font=font(14, False), fill=XAM)
    to.save(HERE / f"to-kiem-lap{DUOI}.png")


if __name__ == "__main__":
    {"manh": to_manh, "kiem": to_kiem}.get(sys.argv[1], lambda: to_xoay(sys.argv[1]))()
