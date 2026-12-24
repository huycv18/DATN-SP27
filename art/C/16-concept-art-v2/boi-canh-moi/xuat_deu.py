"""Cắt gen/<mã>-cung-1.png về 1920x1080 thành bản v5. python -X utf8 -I xuat_deu.py <mã ...>"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
O = Path(__file__).resolve().parent
TEN = {"n3": "n3-kho-lanh-v5", "t1": "t1-ngu-dong-v5", "t4": "t4-khoang-neo-v5"}
for m in sys.argv[1:]:
    ImageOps.fit(Image.open(O / f"gen/{m}-cung-1.png").convert("RGB"), (1920, 1080), Image.LANCZOS).save(O / f"{TEN[m]}.png")
