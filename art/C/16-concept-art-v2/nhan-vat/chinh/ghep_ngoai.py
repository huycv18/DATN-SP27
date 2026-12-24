"""Xep Viet va Niamh do ngoai tram canh nhau, kem hang thu nho 108 px tren nen toi."""
import numpy as np
from PIL import Image
from scipy import ndimage

def tach(p):
    a = np.array(Image.open(p).convert("RGB"))
    nen = np.median(np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3)]), axis=0)
    lech = np.abs(a.astype(int) - nen).max(axis=2)
    vung, n = ndimage.label(lech <= 6)
    bien = set(np.unique(np.concatenate([vung[0], vung[-1], vung[:, 0], vung[:, -1]]))) - {0}
    # ho kin (giua day va nguoi) cung la nen neu mau trung han voi nen
    giua = ndimage.median(lech, vung, range(1, n + 1))
    bo = [i for i in range(1, n + 1) if i in bien or giua[i - 1] <= 2]
    alpha = Image.fromarray((~np.isin(vung, bo) * 255).astype(np.uint8))
    im = Image.fromarray(a).convert("RGBA")
    im.putalpha(alpha)
    return im.crop(alpha.getbbox()), tuple(int(v) for v in nen)

(viet, nen), (niamh, _) = tach("gen/viet-ngoai-v2.png"), tach("gen/niamh-ngoai-v2.png")
def cao(im, h):
    return im.resize((round(im.width * h / im.height), round(h)), Image.LANCZOS)
# shortcut: dang bay nen bbox khong bang chieu cao that, 0.90 uoc theo truc than de ra 1.00 / 0.94 u
H, K = 940, 0.90
to = Image.new("RGBA", (1920, 1080), nen + (255,))
a, b = cao(viet, H), cao(niamh, H * K)
dai = 380  # dai toi ben phai cho hang thu nho
kho = (1920 - dai - a.width - b.width) // 3
assert kho >= 0
to.alpha_composite(a, (kho, (1080 - a.height) // 2))
to.alpha_composite(b, (2 * kho + a.width, (1080 - b.height) // 2))
toi = Image.new("RGBA", (dai, 1080), (22, 24, 40, 255))
a, b = cao(viet, 108), cao(niamh, 108 * K)
x = (dai - a.width - b.width - 40) // 2
toi.alpha_composite(a, (x, 486))
toi.alpha_composite(b, (x + a.width + 40, 486 + (108 - b.height) // 2))
to.alpha_composite(toi, (1920 - dai, 0))
to.convert("RGB").save("do-ngoai-hai-nguoi-v2.png")
