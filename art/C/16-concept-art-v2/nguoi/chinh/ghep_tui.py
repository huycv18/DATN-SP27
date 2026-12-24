"""Lấy riêng túi và đai từ bản sinh có túi, ghép lên hình gốc (không đổi phần còn lại).
Chạy trong chinh/: python -X utf8 ghep_tui.py   (ra gen/v5-xoay.png, thêm gen/v5-a.png nếu đã có bản sinh dáng A)
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

# ô chứa từng túi và đai quấn, toạ độ ảnh nguồn
O_XOAY = ((48, 528, 134, 596), (298, 508, 384, 592), (326, 698, 366, 772),
          (480, 530, 524, 588), (630, 512, 724, 592), (643, 698, 682, 778),
          (902, 522, 1012, 602), (962, 708, 1012, 788),
          (1130, 512, 1212, 592), (1400, 532, 1484, 596), (1230, 708, 1278, 786))
O_A = ((292, 388, 392, 516), (628, 338, 800, 520), (698, 604, 770, 738))  # toạ độ v5-a-goc


def ghep(goc, co_tui, cac_o, nguong=48):
    a, b = np.asarray(goc, float), np.asarray(co_tui, float)
    khac = np.abs(a - b).max(2) > nguong
    mn = np.zeros(khac.shape, bool)
    for x0, y0, x1, y1 in cac_o:
        m = ndimage.binary_closing(np.pad(khac[y0:y1, x0:x1], 6), iterations=4)
        m = ndimage.binary_fill_holes(ndimage.binary_opening(m))
        nhan, n = ndimage.label(m)
        co = ndimage.sum(m, nhan, range(1, n + 1))
        m = np.isin(nhan, 1 + np.flatnonzero(co > 60))
        mn[y0:y1, x0:x1] |= ndimage.binary_dilation(m, iterations=2)[6:-6, 6:-6]
    w = ndimage.gaussian_filter(mn.astype(float), .8)[..., None]
    return Image.fromarray((a * (1 - w) + b * w).round().astype("uint8")), mn


def main():
    goc = Image.open("gen/v5-goc.png").convert("RGB")
    tui = Image.open("gen/v5-tui-xoay-1.png").convert("RGB").resize(goc.size, Image.LANCZOS)
    ghep(goc, tui, O_XOAY)[0].save("gen/v5-xoay.png")
    # dáng A: ghép trên khung vuông đã vẽ rồi đặt lại đúng chỗ trong tờ A/B gốc (lệch ngang 112 px)
    a = Image.open("gen/v5-a-goc.png").convert("RGB")
    a_tui = Image.open("gen/v5-tui-a-1.png").convert("RGB").resize(a.size, Image.LANCZOS)
    ra, mn = ghep(a, a_tui, O_A)
    ab = Image.open("gen/v4-ingrid-ab-1.png").convert("RGB")
    mat_na = Image.fromarray((ndimage.gaussian_filter(mn.astype(float), .8) * 255).astype("uint8"))
    ab.paste(ra.crop((112, 0, 912, 1024)), (0, 0), mat_na.crop((112, 0, 912, 1024)))
    ab.save("gen/v5-a.png")


if __name__ == "__main__":
    main()
