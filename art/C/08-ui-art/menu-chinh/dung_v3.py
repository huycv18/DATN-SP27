"""Menu ban 3: canh Kho giu Driftlife, toi trai sang phai, net phan (ART-85).
python -X utf8 -I dung_v3.py gen/menu-kho-bo-xe-1.png -> nen-kho.png, menu-v6.png"""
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


M = nap("menu_v2", O / "dung.py")
P = nap("phan", O.parent / "cai-dat/dung_v3.py")
W, H, NGA, CAM, VIEN, font, son, quet = M.W, M.H, M.NGA, M.CAM, M.VIEN, M.font, P.son, P.quet
CO, CO_CHINH, CO_PHU = 28, 40, 18  # cac dong menu, Choi tiep, dong phu duoi Choi tiep
THU = .86  # co canh so voi khung
NAP_LONG = 131  # y mep tren nap long trong nen 1080, dat ngang mep tren logo
LOGO = (150, 300, 690)  # x, y, rong


def thu_nho(nen):
    """Thu canh lai, neo mep phai, ria tren duoi trai tan vao nen dem."""
    w, h = round(W * THU), round(H * THU)
    a = np.asarray(nen.resize((w, h), Image.LANCZOS)).astype(float)
    y, x = np.mgrid[0:h, 0:w]
    k = np.clip(np.minimum.reduce([x, y, h - 1 - y]) / 110, 0, 1)[..., None]
    to = np.full((H, W, 3), VIEN, float)
    t = LOGO[1] - round(NAP_LONG * THU)
    to[t:t + h, W - w:] = (np.array(VIEN) * (1 - k) + a * k)[:H - t]
    return Image.fromarray(to.astype(np.uint8))


def toi_dan(nen):
    """Trai gan den, sang dan sang phai, tren duoi chim. Cho phat sang chi bi toi it."""
    a = np.asarray(nen).astype(float)
    x, y = np.arange(W) / W, np.abs(np.arange(H) / H - .5) * 2
    t = np.clip((x - .24) / .4, 0, 1)
    ngang = .06 + .94 * t * t * (3 - 2 * t)
    doc = 1 - .75 * np.clip((y - .5) / .5, 0, 1) ** 1.3
    k = (ngang * doc[:, None])[..., None]
    return Image.fromarray((np.array(VIEN) * (1 - k) + a * k).astype(np.uint8))


def co(m):
    return CO_CHINH if m == "Chơi tiếp" else CO


def menu(nen, chon=0):
    P.rng = np.random.default_rng(85)  # dung lai ra y het
    to = nen
    lx, ly, lr = LOGO
    logo = Image.open(O.parent / "logo/lead/the-novent-logo.png").convert("RGBA")
    logo = logo.resize((lr, round(logo.height * lr / logo.width)), Image.LANCZOS)
    to = son(to, quet((lx - 4, ly + logo.height + 26), (lx + lr + 10, ly + logo.height + 23), (3, 7), .95, .9, 24), NGA)
    y = ly + logo.height + 82
    dong = []
    for i, m in enumerate(M.MUC):
        dong.append((y, m, i == chon))
        y += 100 if m == "Chơi tiếp" else 50
    for y, m, dang in dong:
        if dang:  # vet phan cam mo sau dong dang chon, gach chan, mui ten
            rong = ImageDraw.Draw(to).textlength(m, font=font(co(m), "Bold"))
            to = son(to, np.maximum(quet((lx - 12, y - 8), (lx + 420, y - 11), (34, 44), .85, .3, 44), quet((lx - 4, y + 12), (lx + 400, y + 10), (30, 40), .8, .3, 40)), (78, 82, 142), .55)
            to = son(to, quet((lx + 46, y + 27), (lx + 52 + rong, y + 25), (4, 8), 1, .7, 14), CAM)
            tg = Image.new("L", (W, H))
            ImageDraw.Draw(tg).polygon([(lx + 6, y - 14), (lx + 28, y), (lx + 6, y + 14)], fill=255)
            to = son(to, np.asarray(tg) / 255 * np.where(P.nhieu((H, W), (2, 2)) < .2, .5, 1), CAM)
    nen_chu = np.asarray(to)
    to = to.copy()
    to.paste(logo, (lx, ly), logo)
    d = ImageDraw.Draw(to)
    xau = []
    for y, m, dang in dong:
        x = lx + 48 * dang
        o = nen_chu[y - 16:y + 16, x:x + 260].reshape(-1, 3)
        xau.append((CAM if dang else NGA, np.percentile(o, 99, axis=0)))
        d.text((x, y), m, font=font(co(m), "Bold" if m == "Chơi tiếp" or dang else "Medium"), fill=CAM if dang else NGA, anchor="lm")
        if m == "Chơi tiếp":
            d.text((x, y + 48), "Ember, ngày 3", font=font(CO_PHU, "Light"), fill=(176, 176, 204), anchor="lm")
    d.text((40, H - 40), "Bản dựng 0.1.0", font=font(18), fill=(150, 150, 184), anchor="lm")
    x = M.phim(d, W - 40, H - 40, ["Enter"], "để vào")
    M.phim(d, x - 34, H - 40, ["▲", "▼"], "để chọn")
    tp = [float(M.tuong_phan(c, n)) for c, n in xau]
    assert min(tp) >= 4.5, tp
    print("tuong phan chu thap nhat:", round(min(tp), 1))
    return to


if __name__ == "__main__":
    goc = P.mo_nen(sys.argv[1])
    nen = toi_dan(thu_nho(goc))
    ra = Path(sys.argv[2]) if len(sys.argv) > 2 else O
    nen.save(ra / "nen-kho.png")
    menu(nen).save(ra / "menu-v6.png")
