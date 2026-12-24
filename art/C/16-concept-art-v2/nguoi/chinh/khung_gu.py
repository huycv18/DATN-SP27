"""Khung dáng Maro gù: sống lưng chữ C, nhìn gần nghiêng, quay trái. python -I khung_gu.py"""
from pathlib import Path
from PIL import Image, ImageDraw

O = Path(__file__).resolve().parent
im = Image.new("RGB", (1024, 1536), (230, 230, 230))
d = ImageDraw.Draw(im)
XAM, TOI, DA, CHAN = (163, 168, 160), (40, 44, 70), (232, 232, 226), (80, 78, 100)
# thân: lưng cong một đường liền từ hông lên đỉnh gù sau gáy rồi gập về trước
lung = [(640, 930), (700, 840), (745, 730), (760, 620), (740, 520), (690, 450), (610, 415), (530, 425), (460, 470)]
truoc = [(430, 540), (470, 610), (530, 690), (540, 790), (520, 890)]
d.polygon(lung + truoc, fill=XAM, outline=TOI, width=8)
d.line([(625, 920), (695, 790), (720, 640), (690, 520), (610, 455), (500, 465)], fill=(120, 124, 120), width=6)  # sống lưng
# cổ quạt, cổ vươn, đầu thấp ngang đỉnh gù
for x, y in ((300, 360), (370, 320), (450, 315), (520, 350)):
    d.polygon([(445, 500), (x - 40, y), (x + 40, y - 10)], fill=XAM, outline=TOI, width=6)
d.line([(480, 500), (370, 520)], fill=DA, width=60)
d.polygon([(280, 440), (360, 420), (405, 480), (385, 560), (300, 620), (260, 530)], fill=DA, outline=TOI, width=6)
# vạt áo xoè từ đai, đai
d.polygon([(520, 890), (640, 925), (800, 1250), (680, 1290), (600, 1050)], fill=XAM, outline=TOI, width=8)
d.polygon([(520, 890), (430, 1270), (320, 1230), (440, 950)], fill=XAM, outline=TOI, width=8)
d.line([(515, 885), (645, 930)], fill=CHAN, width=34)
# chân: hông đẩy ra sau, gối khuỵu sâu chụm, mũi quặp vào
for hx, kx, fx, tx in ((570, 440, 520, 440), (630, 480, 610, 540)):
    d.line([(hx, 950), (kx, 1180)], fill=CHAN, width=60)
    d.line([(kx, 1180), (fx, 1420)], fill=CHAN, width=44)
    d.line([(fx, 1430), (tx, 1445)], fill=CHAN, width=44)
# tay chìa hàng, tay mời có khuỷu
d.line([(520, 540), (380, 760), (170, 690)], fill=XAM, width=70, joint="curve")
d.line([(170, 690), (110, 660)], fill=DA, width=36)
d.rectangle((70, 590, 140, 650), fill=(130, 110, 170), outline=TOI, width=5)
d.line([(580, 560), (600, 800), (340, 850)], fill=XAM, width=76, joint="curve")
d.line([(340, 850), (210, 850)], fill=DA, width=34)
im.save(O / "khung" / "maro-gu.png")
