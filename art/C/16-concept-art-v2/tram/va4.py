"""Vá tờ 4: chỉ lấy ba vùng sửa từ 04-cat-v2-1.png, còn lại giữ 04-cat-v1-1.png. python -X utf8 va4.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
goc, moi = [Image.open(p).convert("RGB") for p in ("04-cat-v1-1.png", "04-cat-v2-1.png")]
assert goc.size == moi.size
m = Image.new("L", goc.size, 0); d = ImageDraw.Draw(m)
d.polygon([(178,262),(280,248),(400,300),(420,385),(340,452),(215,452),(180,405)], fill=255)   # KH01 buồng nằm
d.polygon([(896,445),(1092,445),(1092,612),(1000,612),(940,565),(896,545)], fill=255)          # lối sang Cảng
d.polygon([(1528,428),(1590,428),(1590,560),(1528,560)], fill=255)                             # cửa neo 2
m = m.filter(ImageFilter.GaussianBlur(3))
lech = np.abs(np.asarray(goc, float)-np.asarray(moi, float)).mean(2)
print("lệch trung bình ngoài vùng vá:", round(float(lech[np.asarray(m) == 0].mean()), 1))
Image.composite(moi, goc, m).save("04-cat-v2-va.png")
