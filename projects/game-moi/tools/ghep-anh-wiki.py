#!/usr/bin/env python
# Làm ảnh riêng cho wiki (Scrapmaw lấy từ ảnh chụp mẫu 3D, chân dung Tikko) ra wiki/anh/. Chạy lại khi Art đổi tấm: python -B tools/ghep-anh-wiki.py
import os
from PIL import Image

GOC = os.path.join(os.path.dirname(__file__), '..')
D = os.path.join(GOC, 'greybox-web/anh/tam-concept/D')
for so in (1, 2):
    hinh = Image.open(os.path.join(D, f'BS-1_p{so}.webp')).convert('RGBA')
    if so == 2:  # hai ô: vỏ khép, vỏ mở. Wiki lấy ô mở, có viên lõi phải bắn
        hinh = hinh.crop((hinh.width // 2, 0, hinh.width, hinh.height))
    hinh = hinh.crop(hinh.getbbox())
    hinh.thumbnail((720, 720))
    hinh.save(os.path.join(GOC, 'wiki/anh', f'BS-1-p{so}.webp'), quality=86)
    print(so, hinh.size)

# Chân dung Tikko (Lead duyệt), thu nhỏ cho web.
Image.open(os.path.join(GOC, '../../art/C/34-mo-dau/chan-dung-tikko-vui.png')).save(os.path.join(GOC, 'wiki/anh/tikko.webp'), quality=86)
