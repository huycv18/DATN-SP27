"""Phần chung khi ghép tờ trình."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
NEN, NAVY, NHAT, CAM = (243,239,230), (38,42,79), (96,97,130), (242,107,29)
F = lambda c, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), c)
def can_mau(path):  # như boi-canh/can_mau.py: trắng ngả kem về #F3EFE6, không đổi nét
    a = np.asarray(Image.open(path).convert("RGB"), float); chroma = a.max(2)-a.min(2)
    m = (a.min(2) > 150) & (chroma < 48) & (a[..., 0] > a[..., 2]+4)
    goc = np.median(a[m & (a.min(2) > 205)], 0)
    w = np.asarray(Image.fromarray((m*255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)), float)[..., None]/255
    b = np.clip(a*(1-w)+np.clip(a*np.array(NEN)/goc, 0, 255)*w, 0, 255).astype("uint8")
    assert np.abs(b.astype(float)-a).max() < 40
    return Image.fromarray(b)
def to_moi(tieu, phu, nen=NEN, chu=NAVY, mo=NHAT):
    im = Image.new("RGB", (1920,1080), nen); d = ImageDraw.Draw(im)
    d.text((32,18), tieu, chu, F(30,True)); d.text((32,60), phu, mo, F(17))
    d.text((1888,30), "Ảnh AI, concept, duyệt 2026-12-24", mo, F(16), anchor="ra")
    return im, d
