"""ART-54 vong 8: don ban A. Chay: python -X utf8 -I -c "exec(open('don_a.py',encoding='utf-8').read())" """
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFilter

a = np.array(Image.open("gen/niamh-ngoai-v7a-2.png").convert("RGB")).astype(float)
nen = a[10, 10].copy()
yy, xx = np.mgrid[0:1536, 0:1024]

def da_giac(p, k=8):
    m = Image.new("L", (1024 * k, 1536 * k), 0) if False else Image.new("L", (1024, 1536), 0)
    ImageDraw.Draw(m).polygon(p, fill=255)
    return np.array(m) > 0

vong = [(414, 283), (420, 290), (435, 296), (455, 299), (475, 298), (495, 292), (510, 282)]
vai = da_giac([(390, 297), (404, 289), (415, 282)] + vong + [(525, 286), (537, 295), (531, 303), (529, 316), (390, 316)])

def hong(c):
    return (c[..., 0] - c[..., 1] > 60) & (c[..., 2] - c[..., 1] > 20)

# 1. tam vai: to lai bang mat mau khop tu hong sach ngay ben duoi, them bong mem duoi vong co
mau_o = hong(a) & (xx > 395) & (xx < 530) & (yy > 303) & (yy < 340) & (a[..., 0] > 170)
X = np.stack([np.ones_like(xx), xx - 465, yy - 310, (xx - 465) ** 2], -1).astype(float)
he = [np.linalg.lstsq(X[mau_o], a[..., c][mau_o], rcond=None)[0] for c in range(3)]
phang = np.stack([X @ h for h in he], -1)
bong = da_giac(vong + [(510, 287), (495, 297), (475, 303), (455, 305), (435, 301), (420, 295), (414, 288)])
phang[bong] *= .83
w = np.array(Image.fromarray((vai * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)))[..., None] / 255
a = phang * w + a * (1 - w)
# xoa vet toi nam tren duong vai
tren = da_giac([(386, 272), (415, 272), (415, 281), (405, 286), (395, 290), (386, 295)]) | da_giac([(511, 272), (538, 272), (541, 293), (532, 286), (525, 284), (511, 279)])
a[tren] = nen

# 2. net vai ve sieu mau
im = Image.fromarray(a.clip(0, 255).astype(np.uint8))
lop = Image.new("L", (1024 * 4, 1536 * 4), 0)
d = ImageDraw.Draw(lop)
for ds in ([(386, 284), (386, 296)], [(541, 282), (541, 294)], [(385, 297), (395, 291), (405, 287), (415, 281)], [(510, 280), (525, 285), (532, 288), (541, 295)]):
    d.line([(x * 4, y * 4) for x, y in ds], fill=255, width=11, joint="curve")
im.paste((28, 18, 36), mask=lop.resize((1024, 1536), Image.LANCZOS))

# 3. nen phang: diem gan mau nen noi voi bien anh tra ve dung mau nen
a = np.array(im).astype(int)
gan = np.abs(a - nen.astype(int)).max(2) <= 12
lo, _ = ndimage.label(gan)
nen_m = np.isin(lo, np.unique(np.concatenate([lo[0], lo[-1], lo[:, 0], lo[:, -1]]))) & gan
a[nen_m] = nen.astype(int)

# 4. mep mu: lam tron duong bao (phan tren vong co) va vien lai
hinh = ndimage.binary_fill_holes(~nen_m)
k = 4
to = Image.fromarray((hinh[60:275, 340:600] * 255).astype(np.uint8)).resize((260 * k, 215 * k), Image.BICUBIC)
M = np.array(to.filter(ImageFilter.GaussianBlur(7))) > 127
ngoai = Image.fromarray((M * 255).astype(np.uint8)).resize((260, 215), Image.LANCZOS)
vien = M & ~ndimage.binary_erosion(M, iterations=9)
vien = Image.fromarray((vien * 255).astype(np.uint8)).resize((260, 215), Image.LANCZOS)
o = Image.fromarray(a.astype(np.uint8))
khuc = o.crop((340, 60, 600, 275))
khuc.paste((28, 18, 36), mask=vien)
khuc = Image.composite(khuc, Image.new("RGB", khuc.size, tuple(int(v) for v in nen)), ngoai)
dinh = Image.new("L", khuc.size, 0)
ImageDraw.Draw(dinh).rectangle((10, 0, 250, 185), fill=255)  # chi phan mu, khong dong vao vai
o.paste(khuc, (340, 60), dinh)
o.save("gen/niamh-ngoai-a-chot.png")
