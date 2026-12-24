"""ART-82 buoc 1. Chay: python -X utf8 -I ghep_mat_chung.py truoc|sau"""
import sys
from PIL import Image, ImageDraw, ImageFont
goc = Image.open("so-mat-truoc.png").convert("RGB")
# (ten, cot, hang) cua o tren so-mat-truoc
O = [("Việt", 0, 0), ("Niamh", 1, 0), ("Ingrid", 2, 0), ("Linh", 3, 0), ("Maro lộ mặt", 0, 1), ("Maro cải trang", 1, 1)]
truoc = [goc.crop((8 + 408 * c, 8 + 448 * r, 408 + 408 * c, 408 + 448 * r)) for _, c, r in O]
if sys.argv[1] == "truoc":
    k = Image.new("RGB", (1536, 1024), (230, 230, 230))
    for i, o in enumerate(truoc):
        k.paste(o.resize((504, 504), Image.LANCZOS), (512 * (i % 3) + 4, 512 * (i // 3) + 4))
    k.save("gen/mat-chung-khung.png")
else:
    s = Image.open("gen/mat-chung-sau-1.png").convert("RGB").resize((1536, 1024), Image.LANCZOS)
    sau = [s.crop((512 * (i % 3) + 4, 512 * (i // 3) + 4, 512 * (i % 3) + 508, 512 * (i // 3) + 508)) for i in range(6)]
    # Niamh bi nga da ram: keo mau da ve nuoc da goc (trung vi vung ma)
    import numpy as np
    from scipy import ndimage
    a = np.array(sau[1]).astype(float)
    ma = lambda im: np.median(np.array(im.resize((400, 400))).reshape(400, 400, 3)[232:262, 140:250].reshape(-1, 3), 0)
    da, moi = ma(sau[1]), ma(truoc[1])
    sac = lambda v: v / v.sum(-1, keepdims=True).clip(1)
    m = (np.abs(sac(a) - sac(da)).max(2) < .035) & (a[..., 0] > 160)
    m = ndimage.binary_opening(m)
    m = ndimage.gaussian_filter(m.astype(float), .8)[..., None]
    sau[1] = Image.fromarray((a * (1 - m) + np.minimum(a * (moi / da), 255) * m).astype(np.uint8))
    sau[0] = truoc[0]  # o Viet la moc, giu nguyen
    f = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 24)
    to = Image.new("RGB", (1920, 760), (230, 230, 230))
    d = ImageDraw.Draw(to)
    for i, (ten, _, _) in enumerate(O):
        for y, o in ((8, truoc[i]), (330, sau[i])):
            to.paste(o.resize((312, 312), Image.LANCZOS), (320 * i + 4, y))
        d.text((320 * i + 160, 660), ten, font=f, fill=(40, 39, 61), anchor="ma")
        to.paste(sau[i].resize((60, 60), Image.LANCZOS), (320 * i + 130, 695))  # thu 60 px
    d.text((200, 735), "Trên: trước. Dưới: sau. Ảnh AI, concept", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 14), fill=(110, 112, 125))
    to.save("mat-chung-style-v1.png")
