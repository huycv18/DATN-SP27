import numpy as np
from PIL import Image
def do(p, x0, x1, y0, y1):
    a = np.array(Image.open(p).convert("RGB")).astype(int)
    m = np.abs(a - a[10, 10]).max(2)[y0:y1, x0:x1] > 14
    hang = np.where(m.any(1))[0]
    dinh = y0 + hang[0]
    r = []
    for y in range(dinh + 30, dinh + 62):  # phan tren den vuong
        c = np.where(a[y, x0:x1].__sub__(a[10, 10]).__abs__().max(1) > 14)[0]
        r.append(c[-1] - c[0])
    print(p, "dinh", dinh, "rong mu", max(r))
for v in (2, 3):
    do(f"gen/niamh-ngoai-a-chot-{v}.png", 340, 580, 100, 300)
    for c in (185, 549, 932, 1308):
        do(f"gen/niamh-ngoai-xoay-v3-{v}.png", c - 85, c + 85, 30, 200)
