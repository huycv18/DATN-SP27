from PIL import Image, ImageDraw, ImageFont
im = Image.open('sheet-9-vat-pham-v2.png').convert('RGB')
W = im.width
cell = W / 3
names = ['Mảnh vỏ Cradle', 'Dây cáp đứt', 'Quặng sắt thiên thạch',
         'Băng nước đục', 'Bo mạch cháy', 'Mô sinh học Vành đai ngoài',
         'Bình Oxy nhỏ', 'Hạch thủ lĩnh Vành đai ngoài', 'Kiện phế liệu']
row_y = [385, 748, 1135]
font = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 25)
d = ImageDraw.Draw(im)
def wrap(t, maxw):
    words, lines, cur = t.split(), [], ''
    for w in words:
        test = (cur + ' ' + w).strip()
        if d.textlength(test, font=font) <= maxw: cur = test
        else: lines.append(cur); cur = w
    return lines + [cur]
for i, n in enumerate(names):
    cx = cell * (i % 3) + cell / 2
    y = row_y[i // 3]
    for k, line in enumerate(wrap(n, cell - 20)):
        tw = d.textlength(line, font=font)
        d.text((cx - tw / 2, y + k * 30), line, font=font, fill='#EDE4CF', stroke_width=3, stroke_fill='#16143B')
im.save('sheet-9-vat-pham-v2-ten.png')
print('ok')
