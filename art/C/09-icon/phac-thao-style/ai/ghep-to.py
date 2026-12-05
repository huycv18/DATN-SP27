# Ghép bản sửa vào tờ tổng hợp: thay Quặng sắt và Băng, thêm Quặng tinh thể ở hàng 4, rồi chèn tên
# Chạy: python -P ghep-to.py   Ra: sheet-10-vat-pham-v3-ten.png (và bản không chữ)
import statistics
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def border_bg(im):
    a = np.asarray(im)
    edge = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    return tuple(int(statistics.median(edge[:, i])) for i in range(3))

sheet = Image.open('sheet-9-vat-pham-v2.png').convert('RGB')
BG = border_bg(sheet)
H_EXTRA = 370
canvas = Image.new('RGB', (sheet.width, sheet.height + H_EXTRA), BG)
canvas.paste(sheet, (0, 0))

def place(path, cx, bottom, maxw, maxh, clear=None, thr=12):
    im = Image.open(path).convert('RGB')
    shift = np.array(BG) - np.array(border_bg(im))
    a = np.clip(np.asarray(im).astype(int) + shift, 0, 255).astype(np.uint8)
    diff = np.abs(a.astype(int) - np.array(BG)).max(axis=2)
    ys, xs = np.where(diff > thr)
    pad = 14
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad, im.width)
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad, im.height)
    crop = Image.fromarray(a[y0:y1, x0:x1])
    s = min(maxw / (xs.max() - xs.min()), maxh / (ys.max() - ys.min()))
    crop = crop.resize((int(crop.width * s), int(crop.height * s)), Image.LANCZOS)
    if clear:
        ImageDraw.Draw(canvas).rectangle(clear, fill=BG)
    # mặt nạ mờ dần ở rìa để không lộ đường nối nền
    w, h = crop.size
    f = 16
    yy, xx = np.mgrid[0:h, 0:w]
    m = np.minimum.reduce([xx, yy, w - 1 - xx, h - 1 - yy]).clip(0, f) / f
    mask = Image.fromarray((m * 255).astype(np.uint8))
    canvas.paste(crop, (int(cx - w / 2), int(bottom - h + pad * s)), mask)

place('quang-sat-v5.png', 1045, 362, 310, 285, clear=(836, 30, 1254, 380))
place('bang-nuoc-duc-v5.png', 210, 728, 260, 255, clear=(0, 440, 418, 745))
place('binh-oxy-v4.png', 210, 1118, 210, 305, clear=(0, 795, 418, 1125))
place('quang-tinh-the-v2.png', 627, 1500, 300, 290)
canvas.save('sheet-10-vat-pham-v3.png')

font = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 25)
d = ImageDraw.Draw(canvas)
names = ['Mảnh vỏ Cradle', 'Dây cáp đứt', 'Quặng sắt thiên thạch',
         'Băng nước đục', 'Bo mạch cháy', 'Mô sinh học Vành đai ngoài',
         'Bình Oxy nhỏ', 'Hạch thủ lĩnh Vành đai ngoài', 'Kiện phế liệu']
row_y = [385, 748, 1135, 1522]
cell = sheet.width / 3
slots = [(cell * (i % 3) + cell / 2, row_y[i // 3], n) for i, n in enumerate(names)]
slots.append((cell * 1.5, row_y[3], 'Quặng tinh thể (tên tạm)'))
for cx, y, n in slots:
    tw = d.textlength(n, font=font)
    d.text((cx - tw / 2, y), n, font=font, fill='#EDE4CF', stroke_width=3, stroke_fill='#16143B')
canvas.save('sheet-10-vat-pham-v3-ten.png')
print(canvas.size)
