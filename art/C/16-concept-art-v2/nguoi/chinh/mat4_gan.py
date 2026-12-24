"""ART-82 vong 4: dan vung dau vao hinh than. Chay: python -X utf8 -I -c "exec(open('mat4_gan.py',encoding='utf-8').read())" ten"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
exec(open("mat4_chung.py", encoding="utf-8").read())
exec(open("mat4_vung.py", encoding="utf-8").read())  # VUNG[ten] = da giac tren anh 1024
n = sys.argv[1]
p, (x, y, c) = THAN[n]
than = Image.open(p).convert("RGB")
moi = Image.open(f"gen/mat4-ra-{n}-1.png").convert("RGB").resize((c, c), Image.LANCZOS)
a_ = np.array(moi).astype(int)
nm, nc = a_[3, 3], np.array(than.crop((x, y, x + c, y + c))).astype(int)[3, 3]
a_[np.abs(a_ - nm).max(2) <= 7] = nc  # nen sinh ra lech tong: tra ve dung mau nen cu
moi = Image.fromarray(a_.astype(np.uint8))
m = Image.new("L", (c, c), 0)
ImageDraw.Draw(m).polygon([(a * c / 1024, b * c / 1024) for a, b in VUNG[n]], fill=255)
m = m.filter(ImageFilter.GaussianBlur(1.5))
if n == "niamh":  # toc dai noi xuong duoi khung cat: mo dan de khong lo vet ngang
    r = np.clip((c - np.arange(c)) / (c * .28), 0, 1)
    k = np.array(m).astype(float); k[:, :c // 4] *= r[:, None]; m = Image.fromarray(k.astype(np.uint8))
lop = than.copy(); lop.paste(moi, (x, y))
mm = Image.new("L", than.size, 0); mm.paste(m, (x, y))
ra = Image.composite(lop, than, mm)
ra.save(f"than-mat-moi-{n}.png")
a = np.array(ra).astype(int)
nen = np.abs(a - a[5, 5]).max(2) <= 9
dau = ra.convert("RGBA")
dau.putalpha(Image.fromarray((np.array(mm) * ~nen).astype(np.uint8)))
dau.save(f"gen/dau-moi-{n}.png")
ngoai = np.array(mm) == 0
assert (np.array(ra)[ngoai] == np.array(than)[ngoai]).all()
o = ra.crop((x, y, x + c, y + c)).resize((1024, 1024), Image.LANCZOS)
v = Image.new("RGB", (2048, 1024)); v.paste(Image.open(f"gen/mat4-than-{n}.png"), (0, 0)); v.paste(o, (1024, 0))
v.save(f"gen/mat4-soi-{n}.png")
