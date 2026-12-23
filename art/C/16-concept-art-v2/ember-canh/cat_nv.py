"""Tách nền xám hai hình đã chốt, không sửa nét. python -X utf8 cat_nv.py -> khung/viet.png, khung/niamh.png"""
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
HERE = Path(__file__).resolve().parent
GOC = HERE.parents[1] / "05-nhan-vat/style-citizen-sleeper"
for ten, f in (("viet", "viet-trong-d5-mau.png"), ("niamh", "niamh-trong-d6-mau.png")):
    im = Image.open(GOC / f).convert("RGB"); w, h = im.size
    a = np.asarray(im, float); bg = np.median(a[:20, :20].reshape(-1, 3), 0)
    gan = np.abs(a-bg).max(2) < 14
    m = Image.fromarray((gan*255).astype("uint8")).convert("L")
    def loang(p):
        ImageDraw.floodfill(m, p, 128)
    for p in [(0,0), (w-1,0), (0,h-1), (w-1,h-1)]:
        if m.getpixel(p) == 255: loang(p)
    # lỗ kín giữa tay và thân: vùng nền còn sót, đủ to, trung bình đúng màu nền xám trung tính (vải trắng thì ấm hơn)
    for y in range(4, h, 8):
        for x in range(4, w, 8):
            if m.getpixel((x, y)) == 255:
                truoc = np.asarray(m).copy(); loang((x, y)); vung = (np.asarray(m) == 128) & (truoc != 128)
                c = a[vung].mean(0)
                if not (vung.sum() > 250 and np.abs(c-bg).max() < 4.5 and abs(c[0]-c[2]) < 3):
                    m = Image.fromarray(np.where(vung, 64, np.asarray(m)).astype("uint8")).copy()  # fromarray chỉ đọc, floodfill cần bản ghi được  # giữ lại, khỏi xét lần nữa
    alpha = Image.fromarray(np.where(np.asarray(m) == 128, 0, 255).astype("uint8")).filter(ImageFilter.MinFilter(3))
    out = im.convert("RGBA"); out.putalpha(alpha); out = out.crop(alpha.getbbox())
    out.save(HERE / "khung" / f"{ten}.png"); print(ten, out.size)
