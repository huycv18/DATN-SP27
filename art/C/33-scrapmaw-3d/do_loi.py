"""Phần pha lê nhìn thấy từ camera game khi con vật mở ngực, theo góc ngực lệch khỏi camera (GD-169). python -B -X utf8 do_loi.py
Dương là quay sang phải màn. thấy: phần mặt pha lê không bị khối nào che. cỡ: mặt pha lê thấy được so với lúc nhìn thẳng."""
import numpy as np
import khoi as K
co = K.PHA_LE; m = K.dung2(True); la = [i for i, c in enumerate(m.c) if min(np.abs(c[0] - co * k).max() for k in (1.12, .94)) < 1]; assert len(la) == 12, len(la)
S = C = np.cos(np.pi / 4); px, W = 90, 720
def dem(m, a, cac):
    a = np.radians(a); ca, sa = np.cos(a), np.sin(a); chieu = lambda p: (W / 2 + (p[:, 0] * ca - p[:, 2] * sa) * px, W * .7 - (p[:, 1] * C + (p[:, 0] * sa + p[:, 2] * ca) * S) * px, (p[:, 0] * sa + p[:, 2] * ca) * C - p[:, 1] * S)
    return np.isin(K.quet(m, chieu, W, W)[4], cac).sum()
rieng = K.May(); rieng.p, rieng.n, rieng.c = ([v[i] for i in la] for v in (m.p, m.n, m.c)); goc = range(-180, 180, 10); kq = {a: (dem(m, a, la), dem(rieng, a, range(12))) for a in goc}; thang = kq[0][1]
for a, (t, r) in kq.items(): print(f"{a:5d} độ  thấy {t / r * 100:4.0f}%  cỡ {t / thang * 100:4.0f}%")
