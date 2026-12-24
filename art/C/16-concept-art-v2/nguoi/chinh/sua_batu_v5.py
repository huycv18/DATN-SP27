"""Góc 3/4: thêm tóc bạc, nếp nhăn cho khớp góc trước, xóa loang cam ở tay áo và ống quần.
Chạy trong chinh/: python -X utf8 sua_batu_v5.py   (ra gen/v5-batu.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

im = Image.open("gen/v4-batu-c.png").convert("RGB")

# ---- loang cam trên vải: điểm cam nhạt nằm xa da thật (da có độ bão hòa cao) thì kéo về trắng lạnh
a = np.asarray(im, float)
hsv = np.asarray(im.convert("HSV"), float)
da = (hsv[..., 0] < 30) & (hsv[..., 1] > 88) & (hsv[..., 2] > 120)
gan_da = np.asarray(Image.fromarray((da * 255).astype("uint8")).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(13))) > 0
loang = (hsv[..., 0] < 34) & (hsv[..., 1] > 14) & (hsv[..., 1] <= 92) & (hsv[..., 2] > 160) & ~gan_da
loang[:460] = False  # chừa đầu
loang[840:1090, 740:860] = False  # cuộn đồ vàng
loang[715:940, 640:800] = False  # cẳng tay gần
loang[715:900, 130:240] = False  # cẳng tay xa
w = np.asarray(Image.fromarray((loang * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
sang = a @ (.3, .55, .15)
lanh = np.clip(sang[..., None] * np.array((1.05, .99, .935)), 0, 255)  # kem như ba góc kia
im = Image.fromarray((a * (1 - w) + lanh * w).round().astype("uint8"))

# ---- nét vẽ: toạ độ lấy trên ảnh soi đầu phóng 3 lần, gốc (330, 180), vẽ ở 4 lần rồi thu
S = 4


def lop(net, rong, dam):
    m = Image.new("L", (im.width * S, im.height * S), 0)
    d = ImageDraw.Draw(m)
    for p in net:
        p = [(330 + x / 3, 180 + y / 3) for x, y in p]
        if len(p) == 3:  # cong bậc hai
            (x0, y0), (x1, y1), (x2, y2) = p
            p = [((1 - t) ** 2 * x0 + 2 * t * (1 - t) * x1 + t * t * x2,
                  (1 - t) ** 2 * y0 + 2 * t * (1 - t) * y1 + t * t * y2) for t in np.linspace(0, 1, 16)]
        d.line([(x * S, y * S) for x, y in p], fill=dam, width=round(rong / 3 * S), joint="curve")
    return m.resize(im.size, Image.LANCZOS)


BAC = (((588, 410), (660, 440), (712, 500)), ((612, 398), (700, 430), (760, 470)), ((736, 520), (766, 590), (700, 660)),
       ((752, 500), (796, 560), (748, 640)), ((690, 630), (690, 668), (662, 682)), ((556, 208), (600, 120), (700, 100)),
       ((640, 215), (700, 130), (800, 140)), ((720, 240), (800, 210), (850, 270)), ((585, 455), (625, 505), (622, 590)))
NHAN = (((540, 476), (556, 470), (572, 464)), ((542, 489), (558, 490), (574, 493)), ((537, 501), (550, 508), (562, 517)),
        ((448, 510), (490, 524), (530, 504)), ((312, 494), (336, 504), (362, 496)), ((418, 556), (466, 588), (472, 640)),
        ((320, 570), (302, 598), (310, 630)), ((392, 388), (455, 366), (524, 386)), ((408, 408), (456, 392), (504, 406)),
        ((482, 636), (492, 656), (486, 676)))
im.paste((226, 224, 230), (0, 0), lop(BAC, 7, 215))
im.paste((150, 92, 82), (0, 0), lop(NHAN, 4.5, 170))
im.save("gen/v5-batu.png")

# ---- tờ nguồn bốn góc cùng một cỡ: góc 3/4 mới thay vào cột hai của v4-xoay-c
goc = Image.open("gen/v4-xoay-c.png").convert("RGB")
NEN = goc.getpixel((5, 5))
ImageDraw.Draw(goc).rectangle((420, 370, 789, 1000), fill=NEN)
# chiều cao thật đo trên hai ảnh: đỉnh búi tới gót
dinh, got = 406, 938          # góc trước trong v4-xoay-c
b_dinh, b_got = 202, 1492     # góc 3/4 trong v5-batu
k = (got - dinh) / (b_got - b_dinh)
nho = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
nho = nho.crop((round(100 * k), round(180 * k), round(860 * k), round(1510 * k)))
na = np.asarray(nho, float)
ngoai = np.abs(na - na[2, 2]).max(2) < 11  # nền: đưa về đúng màu nền của tờ, không để lộ ô chữ nhật
nho = Image.fromarray(np.where(ngoai[..., None], np.array(NEN), na).astype("uint8"))
goc.paste(nho, (442, round(dinh - (b_dinh - 180) * k)))
goc.save("gen/v5-goc.png")
