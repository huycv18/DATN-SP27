"""Poster điện ảnh: logo gốc và ít chữ. python -X utf8 -I dung.py [d1 ...] (2400 x 3600)"""
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

D = Path(__file__).resolve().parent
W, H = 2400, 3600
FONT = Path(os.environ["LOCALAPPDATA"]) / "Microsoft/Windows/Fonts/SpaceGrotesk-VariableFont_wght.ttf"  # OFL
BAN = {"d1": ("1-keo-ve-nha", "Còn người, còn trạm."), "d2": ("2-trong-ban-tay", "Trạm này không bán."), "d3b": ("3-chung-mot-hoi", "Hai người. Một hơi thở."),
       "d1b": ("1b-keo-ve-nha-bay", "Còn người, còn trạm."), "d4": ("4-mat-luon", "Ngoài kia, bạn là khách."), "d4b": ("4b-mat-luon-giang-co", "Ngoài kia, bạn là khách."), "d4c": ("4c-mat-luon-ruot-duoi", "Ngoài kia, bạn là khách."), "d4d": ("4d-mat-luon-style-chung", "Ngoài kia, bạn là khách."), "d4e": ("4e-ruot-duoi-style-chung", "Ngoài kia, bạn là khách."),
       "d4f": ("4f-mat-luon-style-chung-sua", "Ngoài kia, bạn là khách."),
       "d8a": ("8a-hai-nguoi-mot-con-luon", "Một người giữ. Một người lấy."), "d8b": ("8b-ca-man-choi", "Ra ngoài. Lấy về. Sống tiếp."),
       "d5b": ("5-sau-lop-kinh", "Bắt được rồi. Rồi sao nữa?"),
       "d6b": ("6-gio-giao-thuong", "Trời tối. Khách tới."), "d7": ("7-trong-mu", "Về trước khi hết hơi.")}

DAY = {"d8a", "d8b"}  # hình chạm vùng logo nên khẩu hiệu xuống đáy
HA = {"d8b": 170}


def chu(d, s, co, dam, y, mau, gian):
    """Chữ giãn cách, canh giữa."""
    f = ImageFont.truetype(str(FONT), co)
    f.set_variation_by_axes([dam])
    rong = sum(d.textlength(c, font=f) + gian for c in s) - gian
    assert rong <= W - 240, s
    x = (W - rong) / 2
    for c in s:
        d.text((x, y), c, font=f, fill=mau, anchor="lm")
        x += d.textlength(c, font=f) + gian


def dung(ma):
    ten, khau_hieu = BAN[ma]
    a = Image.open(D / f"gen/{ma}-1.png").convert("RGB")
    k = max(W / a.width, H / a.height)
    a = a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS)
    a = a.crop(((a.width - W) // 2, a.height - H, (a.width + W) // 2, a.height))
    v = np.asarray(a).astype(float)
    if ma in HA:  # hạ hình xuống, kéo dài hàng trời trên cùng
        v = np.concatenate([np.repeat(v[:1], HA[ma], 0), v[:-HA[ma]]])
    y = np.arange(H) / H
    toi = 1 - .7 * np.clip((.25 - y) / .25, 0, 1) - (.9 if ma in ("d4d", "d4e", "d4f", "d8a", "d8b") else .75) * np.clip((y - (.845 if ma in DAY else .86)) / (.08 if ma in ("d4d", "d4e", "d4f", "d8a", "d8b") else .14), 0, 1)  # lót tối cho chữ
    p = Image.fromarray((v * toi[:, None, None]).astype(np.uint8))
    logo = Image.open(D.parents[2] / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA")
    logo = logo.crop(logo.getbbox())
    logo = logo.resize((1640, round(logo.height * 1640 / logo.width)), Image.LANCZOS)
    p.paste(logo, ((W - logo.width) // 2, 250), logo)
    d = ImageDraw.Draw(p)
    chu(d, khau_hieu, 62, 500, H - 300 if ma in DAY else 250 + logo.height + 100, (240, 240, 246), 10)
    chu(d, "MÙA XUÂN 2027   ·   PC", 44, 600, H - 190, (226, 226, 236), 14)
    chu(d, "Ember Crew  ·  Đồ án tốt nghiệp SP27  ·  Hình minh họa, chưa phải hình trong game", 32, 500, H - 118, (170, 172, 196), 2)
    p.save(D / f"{ten}.png")
    p.resize((800, 1200), Image.LANCZOS).save(D / f"gen/soi-{ma}.png")


for m in (sys.argv[1:] or BAN) if __name__ == "__main__" else []:
    dung(m)
