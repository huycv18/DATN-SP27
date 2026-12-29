#!/usr/bin/env python
# Làm ảnh riêng cho wiki (Scrapmaw ghép từ tấm bộ phận, chân dung Tikko) ra wiki/anh/. Chạy lại khi Art đổi tấm: python -B tools/ghep-anh-wiki.py
import json, os
from PIL import Image

GOC = os.path.join(os.path.dirname(__file__), '..')
SV = os.path.join(GOC, 'greybox-web/anh/sinh-vat')
for ma in ['BS-1-p1', 'BS-1-p2']:
    j = json.load(open(os.path.join(SV, ma + '.json'), encoding='utf-8'))
    tam = Image.open(os.path.join(GOC, 'greybox-web/anh', j['anh'])).convert('RGBA')
    le = 600  # bộ phận được đặt ra ngoài khung, chừa lề rồi cắt theo hình
    hinh = Image.new('RGBA', (j['khung']['w'] + 2 * le, j['khung']['h'] + 2 * le))
    for p in sorted(j['boPhan'], key=lambda p: p['z']):
        x, y, w, h = p['o']
        hinh.alpha_composite(tam.crop((x, y, x + w, y + h)), tuple(round(v) + le for v in p['dat']))
    hinh = hinh.crop(hinh.getbbox())
    hinh.thumbnail((720, 720))
    hinh.save(os.path.join(GOC, 'wiki/anh', ma + '.webp'), quality=86)
    print(ma, hinh.size)

# Chân dung Tikko (Lead duyệt), thu nhỏ cho web.
Image.open(os.path.join(GOC, '../../art/C/34-mo-dau/chan-dung-tikko-vui.png')).save(os.path.join(GOC, 'wiki/anh/tikko.webp'), quality=86)
