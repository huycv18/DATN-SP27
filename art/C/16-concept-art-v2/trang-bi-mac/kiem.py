"""Kiểm bằng máy trên bộ đã lắp: mặt và ký hiệu không đổi, mảnh không che mảnh, đọc được ở 108 px. Chạy: python kiem.py viet"""
import itertools
import sys

import numpy as np
from PIL import Image

from lap import CAO, GOC, HERE, RONG, TRUC, Y0, lap, than

GIU = {"viet": {"truoc": {"mặt": (400, 72, 460, 128), "ký hiệu": (411, 148, 451, 178)},
                "ba-phan-tu": {"mặt": (850, 72, 905, 128), "ký hiệu": (868, 148, 908, 178)}},
       "niamh": {"truoc": {"mặt": (410, 74, 455, 120), "ký hiệu": (422, 141, 445, 162)},
                 "ba-phan-tu": {"mặt": (848, 74, 885, 120), "ký hiệu": (860, 139, 883, 161)}}}
CAO_GAME = {"viet": 108, "niamh": 86}


def a(im):
    return np.asarray(im, int)


def main(ai):
    to = np.asarray(Image.open(HERE.parent / "nhan-vat/ref" / f"turnaround-{ai}-chua-voi.png").convert("RGB"), int)
    for g, x in GOC.items():  # đặt lại lên nền xám rồi so với chính tờ đã duyệt, trừ ba dòng kẻ phụ của tờ
        r = lap(ai, g, voi0=False)
        nen = Image.new("RGBA", r.size, (230, 230, 230, 255))
        o = to[Y0:Y0 + CAO, x:x + RONG]
        ke = np.abs(o - (196, 198, 206)).max(2) < 1.5
        lech = np.abs(a(Image.alpha_composite(nen, r))[..., :3] - o).max(2)
        lech[ke] = 0
        print(f"bậc 0 tắt vòi, {g:11} lệch tối đa {lech.max()} trên 255, {(lech > 2).sum()} điểm ảnh lệch quá 2")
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
