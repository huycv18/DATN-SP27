"""Chồng nét khung khối lên ảnh sinh để soi lệch. python -X utf8 soi_khung.py khung/x.png gen/x.png ra.png"""
import sys
from PIL import Image, ImageChops, ImageFilter
k = Image.open(sys.argv[1]).convert("L"); a = Image.open(sys.argv[2]).convert("RGB").resize(k.size, Image.LANCZOS)
a.paste((0, 255, 90), mask=k.filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 24 else 0)); a.save(sys.argv[3])
