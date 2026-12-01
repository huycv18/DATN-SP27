# Vẽ thêm chi tiết lên bản hiện tại: đinh tán, đường nối tấm, khe thông hơi, mép sơn tróc, đường mạch.
# Gốc lấy từ v2/ (bản ít chi tiết), kết quả ghi đè ảnh ở thư mục này. Chạy hoàn toàn trên máy.
# Chạy trong thư mục phac-thao-ai: python ve-chi-tiet.py [số tờ...]
# Tọa độ theo pixel ảnh gốc 1672x941. Màu lấy mẫu tại chỗ để chi tiết ăn theo vật liệu bên dưới.
import sys, os, math
sys.stdout.reconfigure(encoding='utf-8')
from PIL import Image, ImageDraw

K = 4  # vẽ ở 4 lần cỡ rồi thu nhỏ để mượt nét
INK = (22, 19, 46)
SANG = (255, 244, 214)

def mau(goc, x, y, he_so):
    r, g, b = goc.getpixel((int(x), int(y)))[:3]
    if he_so >= 1:
        return tuple(int(c + (255 - c) * (he_so - 1)) for c in (r, g, b))
    return tuple(int(c * he_so) for c in (r, g, b))

def ve(ten, ds):
    goc = Image.open(f'v2/{ten}.png').convert('RGB')
    w, h = goc.size
    lop = Image.new('RGBA', (w * K, h * K), (0, 0, 0, 0))
    d = ImageDraw.Draw(lop)
    P = lambda x, y: (x * K, y * K)
    for e in ds:
        loai = e[0]
        if loai == 'r':  # đinh tán: r x y [bán kính]
            x, y = e[1], e[2]; r = e[3] if len(e) > 3 else 6.5
            nen = mau(goc, x, y, 0.72)
            d.ellipse([P(x - r, y - r), P(x + r, y + r)], fill=nen + (255,), outline=INK + (230,), width=int(1.6 * K))
            d.ellipse([P(x - r * 0.55, y - r * 0.6), P(x - r * 0.05, y - r * 0.1)], fill=mau(goc, x, y, 1.35) + (235,))
        elif loai == 's':  # đường nối tấm: s [(x,y)...] — nét tối và một vệt sáng song song phía dưới
            pts = e[1]
            d.line([P(x + 0.9, y + 1.4) for x, y in pts], fill=mau(goc, *pts[0], 1.25) + (170,), width=int(2.0 * K))
            d.line([P(x, y) for x, y in pts], fill=INK + (215,), width=int(2.6 * K))
        elif loai == 'v':  # khe thông hơi: v x y góc_độ dài số_khe
            x, y, goc_do, dai, n = e[1:6]
            a = math.radians(goc_do); ux, uy = math.cos(a), math.sin(a); px, py = -uy, ux
            for i in range(n):
                cx, cy = x + px * i * 8, y + py * i * 8
                d.line([P(cx - ux * dai / 2, cy - uy * dai / 2), P(cx + ux * dai / 2, cy + uy * dai / 2)], fill=INK + (215,), width=int(3.6 * K))
        elif loai == 'c':  # mép sơn tróc: c [(x,y)...] — lộ kim loại xám bên dưới
            pts = e[1]
            d.polygon([P(x, y) for x, y in pts], fill=(140, 135, 152, 235), outline=INK + (150,), width=int(1.0 * K))
        elif loai == 't':  # đường mạch trên bảng mạch: t [(x,y)...]
            d.line([P(x, y) for x, y in e[1]], fill=(170, 190, 120, 200), width=int(1.4 * K))
    lop = lop.resize((w, h), Image.LANCZOS)
    ra = Image.alpha_composite(goc.convert('RGBA'), lop).convert('RGB')
    ra.save(f'{ten}.png')
    print(ten, len(ds), 'chi tiết')

# Danh sách chi tiết từng tờ (điền dần)
TO = {}
TO['01-lao-tu'] = [
    # Hình chính: thân sau
    ('s', [(283, 297), (278, 336)]),
    ('s', [(300, 318), (392, 360)]),
    ('r', 205, 331), ('r', 252, 345), ('r', 305, 360),
    ('v', 222, 298, 15, 18, 3),
    # Dải rỉ
    ('r', 437, 417), ('r', 495, 442), ('r', 417, 472, 5.5),
    # Đoạn thân trước
    ('s', [(543, 478), (535, 506), (527, 541)]),
    ('r', 515, 521), ('r', 560, 543),
    ('c', [(586, 514), (603, 511), (598, 525), (589, 523)]),
    # Đĩa từ
    ('r', 582, 590, 5), ('r', 602, 662, 5), ('r', 680, 522, 5),
]

if __name__ == '__main__':
    chon = sys.argv[1:]
    for ten, ds in TO.items():
        if not chon or ten[:2] in chon or ten[:2].lstrip('0') in chon:
            ve(ten, ds)
