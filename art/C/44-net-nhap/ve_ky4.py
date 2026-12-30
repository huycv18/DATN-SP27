"""GD-210 thêm, 2026-12-30: bốn góc ngàm cỡ nhỏ cho đồ nhặt và phao tập, cùng họ với ngam-cam. python -B -X utf8 ve_ky4.py -> xuat/ngam-nho-cam.webp"""
import numpy as np
from ve_ky import R, T, anh_sang, cd
from PIL import Image
def ngam_nho(dam, mau, sang):      # 1 u mỗi cạnh, tay ngắn, nét dày bằng cỡ lớn để còn đọc ở 750 x 260
    a = cd.BAC_DAM, cd.BAC, cd.BAC_SANG; cd.BAC_DAM, cd.BAC, cd.BAC_SANG = dam, mau, sang; s = T(-64, -64, 64, 64, 4); d = np.full(s.X.shape, 99.)
    for x in (-1, 1):
        for y in (-1, 1): d = np.minimum(d, s.doan([(x * 46, y * 23), (x * 46, y * 38), (x * 38, y * 46), (x * 23, y * 46)]) - 7.5)
    anh_sang(s, d, 8, 11); cd.BAC_DAM, cd.BAC, cd.BAC_SANG = a; return s.xong().resize((256, 256), Image.LANCZOS)
if __name__ == "__main__": ngam_nho("#8A3208", "#F9812F", "#FFE7CF").save(R / "ngam-nho-cam.webp", quality=92, method=6)
