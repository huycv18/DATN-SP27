"""Bon goc do ngoai tram. Chay: python -I -c "exec(open('ghep_bon_ngoai.py',encoding='utf-8').read())" """
import sys
import numpy as np
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = [".", "../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font
from ghep_bon_to_nv import MAU, TEN, VACH, XAM, bon_hinh

def hong(a):
    r, g, b = (a[..., i].astype(int) for i in range(3))
    return (r - g > 60) & (b - g > 20)

def chinh_hong(h):
    """Hong sinh ra bi nhat hon mau slot: keo trung vi ve #D6309B."""
    a = np.array(h)
    m = hong(a) & (a[..., 3] > 0)
    lech = np.array(MAU["niamh"]) - np.median(a[m][:, :3], 0)
    a[..., :3][m] = np.clip(a[..., :3][m] + lech, 0, 255)
    return Image.fromarray(a, "RGBA")

for ai, cao in (("viet", "1,00"), ("niamh", "0,94")):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 40), TEN[ai], font=font(46), fill=MAU[ai])
    d.text((40, 108), f"Đồ ngoài trạm, cao {cao} u", font=font(22), fill=CHU)
    tren, chan = 180, 740
    for y, t in ((tren, "Đỉnh đầu"), (chan, "Đường chân")):
        d.line((150, y, 1890, y), fill=VACH)
        d.text((40, y - 10), t, font=font(15, False), fill=XAM)
    d.text((40, 806), "Tô đen", font=font(22), fill=CHU)
    for hinh, x, goc in zip(bon_hinh(f"gen/{ai}-ngoai-xoay2-1.png"), (390, 790, 1190, 1590), ("Trước", "3/4", "Nghiêng", "Sau")):
        if ai == "niamh":
            hinh = chinh_hong(hinh)
        h = hinh.resize((round(hinh.width * (chan - tren) / hinh.height), chan - tren), Image.LANCZOS)
        to.paste(h, (x - h.width // 2, tren), h)
        nho = h.resize((round(h.width * .4), round(h.height * .4)), Image.LANCZOS)
        to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (x - nho.width // 2, 806), nho.getchannel("A"))
        d.text((x, 750), goc, font=font(24), fill=MAU[ai], anchor="ma")
    d.text((1890, 1050), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
    to.save(f"turnaround-{ai}-ngoai-v1.png")
