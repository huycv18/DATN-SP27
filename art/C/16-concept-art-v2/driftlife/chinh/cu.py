"""Dáng bình thường đang dùng của bốn loài, cắt và chỉnh màu y như tờ trạng thái (trang-thai/dung.py)."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

C = Path(__file__).resolve().parent
T = C.parent / "trang-thai"
sys.path.insert(0, str(T))
import dung as TT

# (ảnh gen, nền hồng, khe, ô cắt, số đo GDD tính bằng u, số px gen tương ứng, viền cỡ thật)
LOAI = {
    "driftmoth": ("driftmoth-a-1", True, 25, (0, 100, 440, 380), .5, 410, (1, (216, 226, 245))),
    "sting-krill": ("sting-krill-a-1", False, 90, (0, 80, 400, 390), .4, 363, (2, (243, 230, 255))),
    "skitter-ray": ("skitter-ray-b-1", False, 90, (0, 80, 430, 380), .9, 313, (1, (216, 226, 245))),
    "arc-eel": ("arc-eel-a-1", False, 90, (0, 100, 445, 350), 1, 232, (1, (216, 226, 245))),
}


def cu(loai):
    anh, hong, khe, o, *_ = LOAI[loai]
    h = TT.cat(TT.tach(T / f"gen/{anh}.png", hong, khe), o)
    if loai == "driftmoth":
        h = TT.ve_to_1(h, "moth")
    elif loai == "sting-krill":
        h = TT.ve_to_1(h, "krill")
    elif loai == "skitter-ray":
        a = np.asarray(h).astype(int)
        m = (a[..., 2] - a[..., 0] > 45) & (a[..., 2] > 110)
        a[m] = a[m] + (-17, -3, 7, 0)
        h = Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA")
    else:
        h = TT.dam_mau(h)
    return h
