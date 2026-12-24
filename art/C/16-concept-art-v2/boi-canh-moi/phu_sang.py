"""Phủ sáng giữa, tối dần ra rìa cho cả bộ map, ra thư mục sang/. python -X utf8 -I phu_sang.py [tên ...]"""
import sys
from pathlib import Path
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from den import dung

BO = {"vuong-mien-da": "n2-vuong-mien-da-v4", "bai-xe": "n1-bai-xe-v7", "kho-lanh": "n3-kho-lanh-v5", "khoang-may-scrapmaw": "n4-khoang-may-scrapmaw-v5",
      "ngu-dong": "t1-ngu-dong-v5", "xuong": "t2-xuong-v4", "cang": "t3-cang-v4", "khoang-neo": "t4-khoang-neo-v5"}
(O / "sang").mkdir(exist_ok=True)
for ten in sys.argv[1:] or BO:
    nguon = O / f"{BO[ten]}.png"
    if nguon.exists():
        dung(nguon, O / f"sang/{ten}.png", ria=.24)
        print(ten)
    else:
        print("chưa có", ten)
