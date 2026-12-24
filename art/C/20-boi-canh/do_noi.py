"""Đo bậc sáng tại từng mối ghép so với chỗ không có mối, và cắt ảnh cỡ thật để soi. python -B -X utf8 do_noi.py <tranh> <ra.png>"""
import sys, numpy as np
from PIL import Image
g, t = Image.open("canh-ben/tranh.png").convert("RGB"), Image.open(sys.argv[1]).convert("RGB")
def buoc(a, k, u, v, doc):
    a = np.asarray(a.convert("L")).astype(float); a = a.T if doc else a; q = a[:, u:v]; d = lambda j: np.median(np.abs(q[j + 2:j + 6].mean(0) - q[j - 6:j - 2].mean(0))); return d(k), np.median([d(k + o) for o in (-60, -45, -30, 30, 45, 60)])
for ten, k, u, v, doc in (("ngang 600", 600, 0, 2560, 0), ("ngang 600 phải", 600, 2560, 3672, 0), ("dọc 1979 trên", 1979, 0, 640, 1), ("dọc 1979 giữa", 1979, 640, 1713, 1), ("ngang 1713 trái", 1713, 0, 1690, 0), ("ngang 1713 phải", 1713, 1979, 3672, 0), ("dọc 1979 dưới", 1979, 1713, 2312, 1)): a, b = buoc(t, k, u, v, doc); print(f"{ten}: trước {buoc(g, k, u, v, doc)[0]:.1f}, sau {a:.1f}, chỗ không có mối {b:.1f}")
o = Image.new("RGB", (1500, 1500)); o.paste(t.crop((1000, 350, 2500, 850)), (0, 0)); o.paste(t.crop((1750, 500, 2300, 900)).resize((740, 538)), (0, 510)); o.paste(t.crop((2900, 1500, 3650, 2040)), (750, 510)); o.paste(t.crop((0, 380, 1500, 820)), (0, 1060)); o.save(sys.argv[2])
