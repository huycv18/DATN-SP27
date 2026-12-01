# Tờ tổng hợp có chú thích bên cạnh từng món. Nguồn chữ: ITEM LIST.tsv (cột Nguồn nhận, Nguồn tiêu, Note)
# Chạy: python -P ghep-chu-thich.py   Ra: sheet-10-vat-pham-v4-chu-thich.png
# Icon cắt từ sheet-10-vat-pham-v3.png (bản không chữ), chạy ghep-to.py trước nếu đổi icon
from PIL import Image, ImageDraw, ImageFont

BG = (31, 28, 61)
INK = '#16143B'
CREAM = '#EDE4CF'
MUTED = '#A9A5C9'
TIER = {1: ('Thường', '#A7B0BA'), 2: ('Ít gặp', '#45C46A'), 3: ('Hiếm', '#4FA3FF'), 4: ('Đặc biệt', '#C77DFF')}

# tên, bậc (hoặc None), khối, lấy từ, dùng cho, ô cắt trong tờ gốc (cột, y0, y1)
ITEMS = [
    ('Mảnh vỏ Cradle', 1, 'Khối 1', 'Mảnh vỡ trôi, Hòm kỹ thuật vỡ, Tấm vỏ lớn', 'Ép tấm thép, đóng Kiện phế liệu, sửa khoang', (0, 40, 380)),
    ('Dây cáp đứt', 1, 'Khối 1', 'Mảnh vỡ trôi, Hòm kỹ thuật vỡ', 'Bện dây dẫn, đóng Kiện cáp, sửa khoang', (1, 40, 380)),
    ('Quặng sắt thiên thạch', 1, 'Khối 2', 'Mạch quặng sắt', 'Luyện thỏi sắt, đóng Kiện quặng, sửa khoang', (2, 40, 380)),
    ('Băng nước đục', 1, 'Khối 2', 'Khối băng trôi', 'Lọc băng, đóng Kiện băng, sửa khoang', (0, 440, 745)),
    ('Bo mạch cháy', 2, 'Khối 1', 'Hòm kỹ thuật vỡ, Kho hàng Seed', 'Phục hồi mạch, sửa khoang', (1, 440, 745)),
    ('Mô sinh học Vành đai ngoài', 1, 'Khối 1', 'Hạ mọi loài Vành đai ngoài', 'Quấn Lưới cuộn, pha thức ăn nuôi, đóng Kiện mô sinh học', (2, 440, 745)),
    ('Bình Oxy nhỏ', 2, 'Khối 2', 'Nạp Bình Oxy nhỏ (công thức chế)', 'Hồi 40 Oxy trong chuyến, tối đa 2 bình mỗi chuyến', (0, 795, 1125)),
    ('Hạch thủ lĩnh Vành đai ngoài', 4, 'Khối 2', 'Hạ boss Scrapmaw, kèm 5 Mô sinh học', 'Sửa khoang theo chương', (1, 795, 1125)),
    ('Kiện phế liệu', 1, 'Khối kho', 'Đóng kiện phế liệu', 'Bán theo thùng ở giờ giao thương, 1 kiện = 2,5 thùng', (2, 795, 1125)),
    ('Quặng tinh thể (tên tạm)', None, None, 'Chưa có trong GDD', 'Kính nebula (Hiếm, Khối 2, Vùng trung tâm, Sau MVP)', (1, 1195, 1520)),
]

src = Image.open('sheet-10-vat-pham-v3.png').convert('RGB')
fb = lambda s: ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', s)
fr = lambda s: ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', s)
CW = 418
COL_W, ROW_H = 850, 372
W, H = COL_W * 2 + 20, ROW_H * 5 + 20
img = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(img)

def wrap(text, font, maxw):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]

def txt(x, y, s, font, fill, stroke=0):
    d.text((x, y), s, font=font, fill=fill, stroke_width=stroke, stroke_fill=INK)

for i, (name, tier, khoi, lay, dung, (c, y0, y1)) in enumerate(ITEMS):
    col, row = i % 2, i // 2
    ox, oy = 10 + col * COL_W, 10 + row * ROW_H
    crop = src.crop((c * CW, y0, (c + 1) * CW, y1))
    s = 0.8
    crop = crop.resize((int(crop.width * s), int(crop.height * s)), Image.LANCZOS)
    ax = ox + 20 + (350 - crop.width) // 2
    img.paste(crop, (ax, oy + 20 + (290 - crop.height) // 2))
    # tên dưới món
    f = fb(24)
    nw = d.textlength(name, font=f)
    txt(ox + 20 + (350 - nw) / 2, oy + 320, name, f, CREAM, 3)
    # khung chú thích bên phải
    px, py, pw, ph = ox + 400, oy + 36, 420, 270
    col_t = TIER[tier][1] if tier else '#6C6890'
    d.rounded_rectangle((px, py, px + pw, py + ph), radius=12, fill=(40, 37, 78), outline=col_t, width=3)
    d.rectangle((px, py + 12, px + 8, py + ph - 12), fill=col_t)
    x = px + 24
    y = py + 16
    # bậc và khối, kèm 4 ô bậc
    if tier:
        txt(x, y, f'{TIER[tier][0]}  ·  {khoi}', fb(24), col_t)
        for k in range(4):
            d.rectangle((px + pw - 24 - (3 - k) * 18 - 14, y + 8, px + pw - 24 - (3 - k) * 18, y + 22), fill=col_t if k < tier else '#3B3866')
    else:
        txt(x, y, 'Bậc: chưa chốt', fb(24), '#8D89B0')
    y += 44
    for label, body in ((('Lấy', lay), ('Dùng', dung)) if tier else (('Trạng thái', lay), ('Món gần nhất', dung))):
        txt(x, y, label, fb(20), MUTED)
        y += 28
        for ln in wrap(body, fr(22), pw - 52):
            txt(x, y, ln, fr(22), CREAM)
            y += 28
        y += 10

img.save('sheet-10-vat-pham-v4-chu-thich.png')
print(img.size)
