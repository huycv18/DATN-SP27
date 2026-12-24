"""Ảnh gốc để sửa Linh hướng 3: cắt từ bản 2, hạ đầu 10 px cho cổ ngắn lại, phóng lên khung 1024x1536.
Chạy trong chinh/: python -X utf8 khung_linh_v3.py
"""
import numpy as np
from PIL import Image

HA, HOP = 10, (1170, 30, 1310, 174)
im = Image.open("gen/v2-linh-b.png").convert("RGB")
nen = tuple(int(v) for v in np.median(np.asarray(im)[:20].reshape(-1, 3), 0))
dau = im.crop(HOP)
mat_na = Image.fromarray(((np.abs(np.asarray(dau, int) - nen).max(2) > 14) * 255).astype("uint8"))
im.paste(nen, HOP)
im.paste(dau, (HOP[0], HOP[1] + HA), mat_na)
o = im.crop((1024, 0, 1536, 1024)).resize((742, 1484), Image.LANCZOS)
to = Image.new("RGB", (1024, 1536), nen)
to.paste(o, (141, 26))
to.save("khung/linh-v3.png")
