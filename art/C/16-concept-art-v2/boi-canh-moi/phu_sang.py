"""Phủ sáng giữa, tối dần ra rìa cho bốn map người dùng chọn, ra thư mục sang/. python -X utf8 -I phu_sang.py [tên ...]"""
import sys
from pathlib import Path
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from den import dung
from PIL import Image


def do_sang(a):
    """Độ sáng trung vị của phần có vật, bỏ trời đêm."""
    g = sorted(v for v in a.convert("L").resize((320, 180)).tobytes() if v > 45)
    return g[len(g) // 2]


BO = {"kho-lanh": "n3-kho-lanh-v5", "khoang-may-scrapmaw": "n4-khoang-may-scrapmaw-v5",
      "ngu-dong": "t1-ngu-dong-v5", "khoang-neo": "t4-khoang-neo-v5"}
MUC = do_sang(Image.open(O / "n4-khoang-may-scrapmaw-v5.png"))
(O / "sang").mkdir(exist_ok=True)
for ten in sys.argv[1:] or BO:
    nguon = O / f"{BO[ten]}.png"
    if nguon.exists():
        a = Image.open(nguon).convert("RGB")
        s = min(1, max(.84, MUC / do_sang(a)))  # kéo về độ sáng phòng Scrapmaw, dưới .84 thì màu xỉn
        tam = O / f"sang/{ten}.png"
        a.point(lambda v: round(v * s)).save(tam)
        dung(tam, tam, ria=.24)
        print(f"{ten}: nhân {s:.2f}")
    else:
        print("chưa có", ten)
