"""Cắt 16:9 và xuất 1920 x 1080 các cảnh theo hai nền đã chốt, bản ít chi tiết. python -X utf8 -I xuat.py"""
from pathlib import Path
from PIL import Image, ImageOps

O = Path(__file__).resolve().parent
for a, b in {"t4": "t4-khoang-neo", "n4": "n4-khoang-may-cinder", "t2": "t2-xuong", "n1": "n1-bai-xe", "n2": "n2-vuong-mien-da", "n3": "n3-kho-lanh", "t1": "t1-ngu-dong", "t3": "t3-cang"}.items():
    nguon, ra = O / f"gen/{a}-gon-1.png", O / f"{b}-v4.png"
    if nguon.exists() and not ra.exists():
        ImageOps.fit(Image.open(nguon).convert("RGB"), (1920, 1080), Image.LANCZOS).save(ra)
        print(ra.name)
