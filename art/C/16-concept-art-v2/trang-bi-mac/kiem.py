"""Kiểm bằng máy trên bộ đã lắp: mặt và ký hiệu không đổi, mảnh không che mảnh, đọc được ở 108 px. Chạy: python kiem.py viet"""
import itertools
import sys

import numpy as np
from PIL import Image

from lap import CAO, GOC, HERE, RONG, TRUC, Y0, lap, than

GIU = {"viet": {"truoc": {"mặt": (412, 72, 450, 118), "ký hiệu": (420, 140, 452, 166)},
                "ba-phan-tu": {"mặt": (855, 74, 902, 118), "ký hiệu": (885, 140, 914, 166)}},
       "niamh": {"truoc": {"mặt": (410, 72, 450, 118), "ký hiệu": (421, 131, 441, 150)},
                 "ba-phan-tu": {"mặt": (835, 72, 875, 118), "ký hiệu": (853, 131, 871, 150)}}}
CAO_GAME = {"viet": 108, "niamh": 102}  # Niamh 0,94 u


def a(im):
    return np.asarray(im, int)


def main(ai):
    for g in GOC:  # cùng chiều cao, cùng đường chân ở bốn góc
        y = np.flatnonzero((a(than(ai)[g])[..., 3] > 128).any(1))
        assert abs(y[0] + Y0 - 62) <= 1 and abs(y[-1] + 1 + Y0 - 517) <= 1, (g, y[0] + Y0, y[-1] + 1 + Y0)
    for g, o in GIU[ai].items():
        goc = a(than(ai)[g])
        for r in range(5):
            for deo in itertools.combinations(TRUC, r):
                m = a(lap(ai, g, deo))
                for ten, (x0, y0, x1, y1) in o.items():
                    s = np.s_[y0 - Y0:y1 - Y0, x0 - GOC[g]:x1 - GOC[g]]
                    dac = goc[s][..., 3] == 255
                    assert (np.abs(m[s] - goc[s])[dac] <= 1).all(), (g, deo, ten)
    print("mặt, ký hiệu: không đổi ở cả 16 tổ hợp, hai góc")
    for g in GOC:  # phần thấy được của mỗi mảnh khi đeo riêng, còn lại bao nhiêu khi đeo đủ bốn
        du = np.zeros((CAO, RONG), int)
        lap(ai, g, TRUC, chu=du)
        for i, t in enumerate(TRUC, 1):
            rieng = np.zeros_like(du)
            lap(ai, g, (t,), chu=rieng)
            print(f"{g:11} {t:5} thấy {(rieng == i).sum():6} px, còn {(du == i).sum() / (rieng == i).sum():4.0%} khi đeo đủ bốn")
    for g in GOC:  # cỡ thật trong game
        k = CAO_GAME[ai] / 455
        nho = [lap(ai, g, d).resize((round(260 * k), round(465 * k)), Image.LANCZOS) for d in [()] + [(t,) for t in TRUC]]
        n = [np.asarray(Image.alpha_composite(Image.new("RGBA", x.size, (24, 28, 52, 255)), x), int) for x in nho]
        print(f"{g:11} {CAO_GAME[ai]} px, số điểm ảnh khác bậc 0:", {t: int((np.abs(x - n[0]).max(2) > 40).sum()) for t, x in zip(TRUC, n[1:])})


if __name__ == "__main__":
    main(sys.argv[1])
