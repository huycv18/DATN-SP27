"""ART-81: dựng ảnh so đèn cũ và mới từ các ảnh chup.mjs ra.   python -B -X utf8 so.py <thư mục ảnh chụp> [cảnh ...]
Mỗi cảnh một tờ ở cạnh file này: trước, sau, hiệu số tăng sáng 8 lần. In số đo từng cảnh.
<cảnh>-cu.png, <cảnh>-moi.png là cặp so. Có <cảnh>-cu2.png (chụp bản cũ lần hai) thì đo luôn nhiễu của cách chụp."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

H = Path(__file__).resolve().parent
TEN = {'HUB-hong': 'Trung tâm hỏng', 'HUB-da-sua': 'Trung tâm đã sửa', 'ben-ngay': 'Bến Ember, ban ngày', 'ben-dem': 'Bến Ember, ban đêm', 'C2-tay': 'C2, nửa tây', 'C2-dong': 'C2, nửa đông', 'C7': 'C7', 'cang': 'Cảng giờ giao thương'}
F = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 26)


def doc(p):
    return np.asarray(Image.open(p).convert('RGB')).astype(np.int16)


def vach(d):
    """Đường kẻ thẳng dài trong ảnh lệch: hàng hay cột có trung bình vọt hơn hai bên. Mép ô ghép luôn thẳng ngang hoặc dọc màn hình. Trả (mức vọt, 'hàng'|'cột', vị trí)."""
    m = d.max(2).astype(float)
    ra = []
    for ten, v, dai in (('hàng', m, 1), ('cột', m.T, 1)):
        for k in range(0, v.shape[1] - 255, 128):  # đoạn 256 px, để vạch ngắn không bị chìm
            t = v[:, k:k + 256].mean(1)
            vot = t[2:-2] - np.maximum(t[:-4], t[4:])
            i = int(vot.argmax())
            ra.append((round(float(vot[i]), 2), ten, i + 2, k))
    return max(ra)


def doi(a, b):
    """Ảnh b bị dời so với a mấy điểm, dò từng nửa điểm trong khoảng 2 điểm. Trả (dx, dy)."""
    A, B = a.mean(2) - a.mean(), b.mean(2) - b.mean()
    f = np.fft.rfft2(A) * np.conj(np.fft.rfft2(B))
    c = np.fft.irfft2(f, A.shape)
    y, x = np.unravel_index(c.argmax(), c.shape)
    le = lambda t, u, v: 0 if t + v - 2 * u == 0 else (t - v) / (2 * (t + v - 2 * u))
    dy = y + le(c[y - 1, x], c[y, x], c[(y + 1) % c.shape[0], x])
    dx = x + le(c[y, x - 1], c[y, x], c[y, (x + 1) % c.shape[1]])
    return round(float(-(dx - c.shape[1] * (dx > c.shape[1] / 2))), 3), round(float(-(dy - c.shape[0] * (dy > c.shape[0] / 2))), 3)


def so(a, b):
    d = np.abs(a - b)
    m = d.max(2)
    return d, dict(lon=int(m.max()), tb=round(float(m.mean()), 3), qua4=round(float((m > 4).mean() * 100), 3), qua12=round(float((m > 12).mean() * 100), 3), vach=vach(d), doi=doi(a, b))


def dung(anh, canh):
    a, b = doc(anh / f'{canh}-cu.png'), doc(anh / f'{canh}-moi.png')
    d, s = so(a, b)
    print(canh, s)
    if (anh / f'{canh}-cu2.png').exists():
        print('   nhiễu, cũ chụp hai lần:', so(a, doc(anh / f'{canh}-cu2.png'))[1])
    h, w = a.shape[:2]
    o = Image.new('RGB', (w * 3 + 40, h + 50), (24, 22, 44))
    v = ImageDraw.Draw(o)
    for i, (t, p) in enumerate((('trước', a), ('sau', b), (f"hiệu số sáng 8 lần, lệch lớn nhất {s['lon']} trên 255", np.clip(d * 8, 0, 255)))):
        o.paste(Image.fromarray(p.astype(np.uint8)), (i * (w + 20), 50))
        v.text((i * (w + 20) + 12, 8), f'{TEN[canh]}, {t}', font=F, fill='#F3EFE6')
    o.save(H / f'so-{canh}.png', optimize=True)


def kiem():
    r = np.random.default_rng(1)
    y, x = np.mgrid[0:1080, 0:1920]
    a = (np.stack([90 + 60 * np.sin(x / 90) * np.cos(y / 70)] * 3, 2) + r.normal(0, 6, (1080, 1920, 3))).clip(0, 255).astype(np.int16)
    assert so(a, a)[1]['lon'] == 0 and so(a, a)[1]['vach'][0] == 0
    b = a.copy(); b[300:700, 1024] += 3
    v = so(a, b)[1]['vach']
    assert v[1:3] == ('cột', 1024) and v[0] > 2, v
    dx, dy = doi(a, np.roll(a, (0, 1), (0, 1)))
    assert abs(dx - 1) < .1 and abs(dy) < .1, (dx, dy)


if __name__ == '__main__':
    kiem()
    anh = Path(sys.argv[1])
    for c in sys.argv[2:] or [c for c in TEN if (anh / f'{c}-moi.png').exists()]:
        dung(anh, c)
