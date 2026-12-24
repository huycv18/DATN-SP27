"""ART-54 vong 5: to so dang chinh Niamh va to hai nguoi v4, do hong va mu.
Chay: OPENBLAS_NUM_THREADS=1 python -I -c "exec(open('ghep_niamh_v5.py',encoding='utf-8').read())"
"""
import sys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = ["../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font
s = open("ghep_niamh_v3.py", encoding="utf-8").read()
exec(s[s.index("def tach(tep):"):s.index('GOC = ("Trước"')])

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 30), "NIAMH, dáng chính", font=font(34), fill=(214, 48, 155))
for tep, x, ten, hop in (("gen/niamh-v10-1.png", 620, "Trong trạm (v10)", (310, 120, 510, 320)),
                         ("gen/niamh-ngoai-v5.png", 1300, "Ngoài trạm (v5)", (295, 125, 495, 325))):
    o = tach(tep)
    print(ten, "cao", o.height)
    o = o.resize((round(o.width * 660 / o.height), 660), Image.LANCZOS)
    to.paste(o, (x - o.width // 2, 40), o)
    to.paste(Image.open(tep).convert("RGB").crop(hop).resize((320, 320), Image.LANCZOS), (x - 160, 718))
    d.rectangle((x - 160, 718, x + 159, 1037), outline=(196, 198, 206))
    d.text((x, 1044), ten, font=font(20), fill=CHU, anchor="ma")
d.text((1900, 1055), "Ảnh AI, concept", font=font(14, False), fill=(110, 112, 125), anchor="ra")
to.save("so-niamh-dang-chinh.png")

s = open("ghep_ngoai.py", encoding="utf-8").read()
# K 0,94: Niamh v5 gan dung thang nen bbox gan bang chieu cao that, Viet co goi nen bbox ngan hon
s = s.replace("viet-ngoai-v2.png", "viet-ngoai-v3.png").replace("niamh-ngoai-v2.png", "niamh-ngoai-v5.png")
exec(s.replace("do-ngoai-hai-nguoi-v2.png", "do-ngoai-hai-nguoi-v4.png").replace("H, K = 940, 0.90", "H, K = 940, 0.94"))
