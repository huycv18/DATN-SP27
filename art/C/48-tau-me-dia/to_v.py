"""Tờ mười dáng theo hướng vành mỏng quanh tháp giữa (GD-207). python -B -X utf8 to_v.py [thư mục tranh] -> to-v.png. Có thư mục thì lấy png ở đó, không thì goc/v*.webp"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw
from to_khuyet import nen
from to_trinh import D, F, MUC, lay, rong, ta
TEN = {1: "Vành kín, tháp kim rất cao", 2: "Gọng ô: cầu cong từ đỉnh tháp", 3: "Hai vành nghiêng ngược nhau", 4: "Tháp pháo đài lùn, cầu cặp đôi", 5: "Tháp hình thoi, vành dốc", 6: "Vành gãy thành bốn cung", 7: "Tháp lệch tâm, cầu xòe quạt", 8: "Tháp treo dưới vành", 9: "Vành đeo năm khối lớn", 10: "Cầu cong xoáy chong chóng"}
N = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None; tep = lambda k: N / f"v{k}.png" if N else D / f"goc/v{k}.webp"
co = [k for k in TEN if tep(k).exists()]; hang = (len(co) + 1) // 2; RO, CO, LO = 1000, 640, 710; BONG = {}
o = Image.new("RGB", (2 * RO + 60, 80 + hang * LO), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 16), "Tàu mẹ Cradle: vành mỏng quanh tháp giữa, mười dáng", MUC, F(40, 700))
for n, k in enumerate(co):
    x, y = 20 + n % 2 * (RO + 20), 80 + n // 2 * LO; i = lay(Image.open(tep(k))); i = i.crop(i.getchannel("A").point(lambda a: 255 * (a > 128)).getbbox()); s = min(700 / i.width, 600 / i.height); q = rong(i, i.width * s); t = nen(RO, CO); t.paste(q, (24 + (700 - q.width) // 2, (CO - q.height) // 2), q); d = ImageDraw.Draw(t)
    e = rong(ta, q.width / 18); t.paste(e, (760, 580), e); d.text((760 + e.width + 12, 580 + e.height / 2), "Ember", "#FFE2B0", F(20, 600), anchor="lm")
    m = q.getchannel("A"); m.thumbnail((200, 200), Image.LANCZOS); d.rectangle((756, 24, 976, 244), "#FFFFFF"); t.paste(MUC, (756 + (220 - m.width) // 2, 24 + (220 - m.height) // 2), m); z = Image.new("L", (100, 100)); z.paste(m.resize((m.width // 2, m.height // 2)), ((100 - m.width // 2) // 2, (100 - m.height // 2) // 2)); BONG[k] = np.asarray(z) > 128
    o.paste(t, (x, y + 48)); g.text((x, y + 4), f"V{k}. {TEN[k]}", MUC, F(30, 700))
o.save(D / "to-v.png"); print(co, "bóng giống nhau nhất:", sorted(((round(float((BONG[i] & BONG[j]).sum() / (BONG[i] | BONG[j]).sum()), 2), i, j) for i in co for j in co if i < j), reverse=True)[:4])
