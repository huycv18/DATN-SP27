"""Khung phiến đẩy xòe trên D2 (GD-207, Lead 2026-12-31: cánh xòe kiểu phiến cứng). python -B -X utf8 canh_xoe.py <hình D2 trơn> <thư mục ra> -> khung-g1..3, khung-khep"""
import sys, numpy as np
from PIL import Image, ImageDraw
from khoi_duoi import ve
KHOP = (-.36, .21)      # khớp xoay trên lưng cánh, sát gốc đuôi
# mỗi phiến: góc mở so với hướng lùi (độ), dài, độ cao. Vẽ theo thứ tự: phiến dưới trước, phiến trên sau
BAN = {"g1": [(5, .56, .01), (18, .68, .03), (31, .80, .05), (44, .92, .07)],
       "g2": [(3, .50, .00), (14, .58, .015), (25, .66, .03), (36, .75, .045), (47, .82, .05), (57, .88, .06)],
       "g3": [(2, .50, .00), (17, .56, .00), (32, .62, .00), (47, .68, .00), (9, .74, .06), (25, .86, .08), (41, .98, .10)],
       "khep": [(-9, .50, .00), (-7, .58, .01), (-5, .66, .02), (-3, .74, .03), (-1, .81, .04), (1, .88, .05)]}
def phien(L, r=1.):      # dọc phiến u, ngang v: gốc hẹp, vai gãy góc, đầu vát nhọn
    return np.array([(0, -.020), (.09, -.026), (.15, -.058), (.60, -.066), (1, .012), (.78, .040), (.50, .050), (.15, .040), (.09, .022), (0, .020)]) * (L, r * (.75 + .25 * L))
def khung(nen, ds):
    i = nen.copy(); g = ImageDraw.Draw(i); ve("d2"); c = ve.chieu
    for k in (-1, 1):
        for goc, L, z in ds:
            q = np.radians(goc); f = lambda P: list(zip(*c(KHOP[0] - P[:, 0] * np.cos(q) + P[:, 1] * np.sin(q), k * (KHOP[1] + P[:, 0] * np.sin(q) + P[:, 1] * np.cos(q)), z))); P = phien(L)
            g.polygon(f(P), "#9A8BB8"); g.line(f(P) + f(P)[:1], "#120A2A", 4); g.line(f(P[[4, 5, 6, 7]] * (.985, .8)), "#FFB040", 5); g.line(f(np.array([(.17 * L, -.012), (.72 * L, -.012)])), "#FFD890", 3); g.line(f(np.array([(.15 * L, -.05), (.15 * L, .036)])), "#120A2A", 3)
        x, y = c(KHOP[0], k * KHOP[1], .10); g.ellipse((x - 24, y - 15, x + 24, y + 15), "#5B4A7E", "#120A2A", 4); g.ellipse((x - 10, y - 6, x + 10, y + 6), "#FFB040", "#120A2A", 3)
    return i
if __name__ == "__main__":
    n = Image.open(sys.argv[1]).convert("RGB")
    for t, ds in BAN.items(): khung(n, ds).save(f"{sys.argv[2]}/khung-{t}.png")
