"""Tờ mười dáng tàu mẹ khuyết, gen nhanh (GD-207). python -B -X utf8 to_muoi.py -> to-muoi.png"""
import numpy as np
from PIL import Image, ImageDraw
from to_khuyet import nen
from to_trinh import D, F, MUC, lay, rong, ta
TEN = ["Khuyết một miếng ở mép trái", "Khuyết hai bên, eo ở giữa", "Vành C mỏng", "Vành C dày, hai tầng", "Múi cam, thiếu hai múi", "Vành xoắn lệch tầng", "Lòng chảo hở một phía", "Hai vành C lồng nhau", "Đĩa nghiêng có trục giữa", "Chín khối ghép, hở một đoạn"]
co = [k for k in range(1, 11) if (D / f"goc/d{k}.webp").exists()]; hang = (len(co) + 1) // 2; RO, CO, LO = 1180, 590, 660      # ô, cao tranh, cao hàng
o = Image.new("RGB", (2 * RO + 60, 80 + hang * LO), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 16), "Tàu mẹ Cradle: mười dáng khuyết để chọn", MUC, F(40, 700))
for n, k in enumerate(co):
    x, y = 20 + n % 2 * (RO + 20), 80 + n // 2 * LO; i = lay(Image.open(D / f"goc/d{k}.webp")); a = np.asarray(i)[..., 3] > 128; c, h = np.flatnonzero(a.sum(0) > 8), np.flatnonzero(a.sum(1) > 8); i = i.crop((c[0], h[0], c[-1], h[-1])); s = min(840 / i.width, 540 / i.height); q = rong(i, i.width * s); t = nen(RO, CO); t.paste(q, (40 + (840 - q.width) // 2, (CO - q.height) // 2), q)
    e = rong(ta, q.width / 18); t.paste(e, (920, 520), e); d = ImageDraw.Draw(t); d.text((920 + e.width + 12, 520 + e.height / 2), "Ember", "#FFE2B0", F(20, 600), anchor="lm")
    m = q.getchannel("A"); m.thumbnail((210, 200), Image.LANCZOS); d.rectangle((920, 24, 1156, 244), "#FFFFFF"); t.paste(MUC, (920 + (236 - m.width) // 2, 24 + (220 - m.height) // 2), m); o.paste(t, (x, y + 48)); g.text((x, y + 4), f"{k}. {TEN[k - 1]}", MUC, F(30, 700))
o.save(D / "to-muoi.png"); print(co)
