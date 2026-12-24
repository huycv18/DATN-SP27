"""Khung xuong tu the bay (khop lay theo niamh-ngoai-v4), de voc v4 khong lan sang."""
from PIL import Image, ImageDraw
im = Image.new("RGB", (1024, 1536), "white")
d = ImageDraw.Draw(im)
def net(mau, *p, w=14):
    d.line(p, fill=mau, width=w, joint="curve")
    for x, y in p:
        d.ellipse((x - 13, y - 13, x + 13, y + 13), fill=mau)
d.ellipse((405, 110, 545, 270), outline="black", width=12)
net("black", (475, 270), (470, 330), (480, 570), (482, 640))   # than
net("black", (375, 340), (565, 340))                           # vai
net("black", (405, 645), (560, 645))                           # hong
net("blue", (375, 340), (300, 530), (200, 420))                # tay gio, cam moc day
net("red", (565, 340), (645, 500), (505, 405))                 # tay chinh dong ho
net("blue", (430, 650), (460, 1000), (575, 1275), (630, 1420))  # chan duoi
net("red", (540, 650), (520, 955), (660, 1140), (740, 1285))    # chan co goi
d.line([(200, 430), (110, 560), (100, 720), (210, 850), (300, 960), (260, 1060), (190, 1100), (195, 1160)], fill=(214, 48, 155), width=12, joint="curve")
im.save("khung/niamh-bay.png")
