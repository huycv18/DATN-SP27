"""ART-54 vong 9b: Viet tha tay. To chot-7 = chot-4 voi Viet v5.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('ghep_viet_v5.py',encoding='utf-8').read())"
"""
from PIL import Image, ImageDraw, ImageFilter
goc = Image.open("gen/viet-ngoai-bay2-1.png").convert("RGB")
lop = goc.copy()
lop.paste(Image.open("gen/viet-v5-tay-1.png").convert("RGB").resize((740, 740), Image.LANCZOS), (100, 220))
m = Image.new("L", goc.size, 0)
ImageDraw.Draw(m).polygon([(122, 264), (762, 264), (762, 600), (712, 640), (712, 905), (122, 905)], fill=255)
Image.composite(lop, goc, m.filter(ImageFilter.GaussianBlur(3))).save("gen/viet-ngoai-v5.png")
s = open("ghep_bay_v1.py", encoding="utf-8").read()
s = s[s.index('s = open("ghep_chon_v7.py"'):]
for cu, thay in (("viet-ngoai-bay2-1.png", "viet-ngoai-v5.png"), ("chot-4.png", "chot-7.png"), ("(125, 645, 335, 990)", "(125, 645, 322, 990)")):
    assert cu in s
    s = s.replace(cu, thay)
exec(s, {})
