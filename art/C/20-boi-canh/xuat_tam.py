"""Xuất vân thân tàu và đá tạm ra webp, đúng tên file game đang dùng. python -B -X utf8 xuat_tam.py <thư mục anh>"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image
D = Path(__file__).resolve().parent / "be-mat"; R = Path(sys.argv[1]); n = 0
def ghi(im, ten, q):
    global n; f = R / f"{ten}.webp"; im.save(f, quality=q, method=6); n += f.stat().st_size
# mỗi loại thân: tông màu trung bình đang dùng trong game (mặt trên, mặt bên), lật, dịch vân cho khỏi trùng nhau
LOAI = {"VL-xac": ((118, 109, 136), (112, 101, 156), 0, 0), "VL-moc": ((129, 120, 150), (123, 111, 171), 0, 648), "VL-bo": ((63, 62, 92), (60, 57, 104), 1, 0), "VL-keel": ((120, 112, 139), (114, 103, 159), 1, 648)}
for ten, (tren, ben, lat, dich) in LOAI.items():
    for k, mau in (("top", tren), ("side", ben)):
        a = np.asarray(Image.open(D / f"than-{k}-tam.png").convert("RGB")).astype(float); a = np.roll(a[:, ::-1] if lat else a, dich, 1)
        if k == "top": a = np.roll(a, dich // 2, 0)
        ghi(Image.fromarray(np.uint8(np.clip(a * np.array(mau) * (.86 if k == "side" else 1) / a.mean((0, 1)), 0, 255))), f"{ten}_{k}_a", 78)      # mặt bên có cửa sổ và vạch sáng nên hạ thêm
for t in "abcdef": ghi(Image.open(D / f"da-tam-{t}.png"), f"ENV-07_{t}", 82)
print(f"{n / 1e6:.2f} MB")
