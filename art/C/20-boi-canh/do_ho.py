"""Dò mép tranh phòng bị hở trong ảnh chụp trạm: dải màu nền trơn ở rìa khung. python do_ho.py <ảnh> ..."""
import sys, numpy as np; from pathlib import Path; from PIL import Image
for f in sys.argv[1:]:
    a = np.asarray(Image.open(f).convert("RGB"), float); tron = lambda b: (np.abs(b - np.median(b, (0, 1))).max(-1) < 3).mean() > .9 and np.median(b, (0, 1))[2] > 30
    ho = {}
    for ten, lat in (("trái", lambda i: a[60:-60, i:i + 8]), ("phải", lambda i: a[60:-60, a.shape[1] - 8 - i:a.shape[1] - i]), ("trên", lambda i: a[i:i + 8, 60:-60]), ("dưới", lambda i: a[a.shape[0] - 8 - i:a.shape[0] - i, 60:-60])):
        n = 0
        while n < 400 and tron(lat(n)): n += 8
        if n: ho[ten] = n
    print(Path(f).stem, "HỞ" if ho else "kín", ho or "")
