"""Tranh trống của C2, C3, C5, C7: dùng lại hàm ghép đã duyệt trong cinder-trong, bỏ vật do game vẽ (hòm, Beacon, buồng, mảnh trôi), thu về cỡ tranh gốc."""
import numpy as np
from PIL import Image
from phong_c6 import GIU3, SAN3, XOA3, CIN, K, P6, k, k2, k5, trong
import ghep_c2 as g2
import ghep_c57 as g7


def c2():
    im = g2.trong_c2(); nen = Image.new("RGB", im.size, g2.TROI); nen.paste(im, mask=im.getchannel("A")); f = 52.25 / 108; return nen.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)


P2 = lambda x, z, h=0: tuple(v * 52.25 / 108 for v in g2.P(x, z, h))
U7 = 55 * K; F7 = U7 / 108


def c7():
    cu = g7.hom, g7.beacon, g7.Phong.dat; g7.hom = g7.beacon = lambda *a: None; g7.Phong.dat = lambda *a, **b: None
    try: s = g7.phong_c7(False)
    finally: g7.hom, g7.beacon, g7.Phong.dat = cu
    return s.im.resize((round(s.co[0] * F7), round(s.co[1] * F7)), Image.LANCZOS)


def P7(x, z, h=0): k5.dat("c7"); f = K; return tuple(v * f for v in k.ch(x, z, h))


def c3(): return trong("c3-v2-a-1", XOA3, SAN3, GIU3, False)


P3 = lambda x, z, h=0: P6(x - 8, z - 12, h)
