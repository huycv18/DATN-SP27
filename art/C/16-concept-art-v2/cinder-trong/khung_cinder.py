"""Khung khối isometric ba khu Cinder cho GPT đồ nét. python -X utf8 khung_cinder.py -> khung/c1.png c3.png c6.png"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tram"))
from iso import *  # noqa: E402,F403
from iso_cat import tuong, san  # noqa: E402

SAN, TOI = (96, 90, 122), (60, 58, 90)

def o(c, cx, cz, w, d, h, mau=TR, y=0):
    c.lang(vat(hop(cx, cz, w, d), min(w, d) * .18), y, y + h, mau, uu=.1)

def phong(co, cua):
    c = Canh3D()
    p = vat(hop(0, 0, co, co), 1); san(c, p, SAN); tuong(c, p, 2, cua)
    return c

def cua(x, z, w, d): return hop(x, z, w, d)

def c1():  # cửa khí hỏng ở vách +x, cửa vào C2 ở vách -x, Beacon B1
    c = phong(5, [cua(2.5, 0, 1, 2), cua(-2.5, 0, 1, 1.8)])
    for z in (-1.15, 1.15): o(c, 2.45, z, .5, .5, 2.2, TM)          # khung cửa khí
    o(c, 3.3, -.4, .2, 1.6, .5, TM, .4); o(c, 3.9, 1.2, .9, .6, .25, TM, .9)   # cánh cửa bung, trôi
    o(c, -.3, -1.2, .6, .6, .9, TM); o(c, -.3, -1.2, .35, .35, .45, VG, .9)    # Beacon B1
    o(c, -.6, 1.95, 2.2, .45, 1.1, TM)                                 # tủ đồ phi hành
    o(c, 1.2, .9, .7, .5, .2, TM, .5); o(c, -1.5, -.3, .4, .7, .15, TM, 1.1)
    return c

def c3():  # buồng Ingrid chạy, buồng tắt, nhật ký, hòm, vách sập C4 ở +x
    c = phong(5, [cua(0, -2.5, 2, 1), cua(2.5, -.2, 1, 2.6)])
    for x, sang in ((-1.35, True), (.25, False)):
        o(c, x, .8, .9, 1.6, .5); o(c, x, .8, .6, 1.1, .2, VG if sang else KIN, .5); o(c, x, 1.65, .5, .25, .3, TM, .5)
    o(c, -2, -.9, .55, 1, 1.1, TM); o(c, -1.95, -.9, .15, .8, .6, KIN, 1.1)   # trạm nhật ký
    o(c, 1.1, -1.5, 1, .7, .7, (150, 130, 130))                             # hòm kỹ thuật
    for x, z, h, y in ((2.55, .7, 1.9, 0), (2.4, -.9, 1.2, 0), (2.7, -.2, .7, 1.2), (2.1, .3, .5, 0), (1.9, -.6, .3, 0)):
        o(c, x, z, .65, .75, h, TM, y)                                  # đống vách sập, chừa khe
    o(c, .9, -.1, .5, .3, .15, TM, 1.3)
    return c

def c6():  # khoang máy: giữa để trống cho Scrapmaw, hai cáp chập, hòm kho, hai cửa
    c = phong(6.6, [cua(0, -3.3, 2, 1), cua(3.3, 0, 1, 1.8)])
    for x, z in ((-2.4, 2.4), (2.4, 2.4), (-2.6, -.9)):
        o(c, x, z, .9, .9, 1.5, TM); o(c, x, z, .5, .5, .3, KIN, 1.5)        # trụ máy tắt
    o(c, .2, 2.75, 2.4, .5, .8, TM)                                        # bảng điện
    for x, z, w, d in ((-1.9, 1.3, 1.6, .14), (-1.15, .75, .14, 1.1), (1.9, 1.2, .14, 1.7), (1.4, .35, 1.1, .14)):
        o(c, x, z, w, d, .12, NV)                                          # hai cáp đứt
    o(c, 2.2, -2.2, 1.3, 1, .9, (150, 130, 130))                           # kho SLV-112 đóng
    o(c, -1.3, -2.4, .6, .45, .2, TM); o(c, .9, -2.5, .35, .7, .15, TM, .6)
    return c

# (hàm, U trên khung 1672x941, ox, oy)
KHU = {"c1": (c1, 138, 790, 510), "c3": (c3, 138, 830, 510), "c6": (c6, 112, 836, 500)}
if __name__ == "__main__":
    for k, (ham, U, ox, oy) in KHU.items():
        ham().ve(k, U, ox, oy, nen=(38, 42, 79))
