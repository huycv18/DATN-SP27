"""Bản màu tranh E, nhìn thẳng từ trên (ART-80). Chạy: python -P art/C/26-splash/lop_e.py . Khuôn lớp như lop_c.py."""
import sys
sys.dont_write_bytecode = True
sys.path.insert(0, __file__.replace('\\', '/').rsplit('/', 1)[0])
from lop_c import DU, LH, LW, Image, bo_xanh, chinh_tim, giao, khung, nd, np, roi

TRAM = (957, 428, 230)     # tâm x, tâm y, bề rộng
CON = (290, 152, 1230)      # góc trái trên và bề rộng của con vật
MANH = [  # số thứ tự món, tỉ lệ, x, y, xoay, sáng
    (0, .92, -140, -110, 24, .46), (1, .9, 1660, -80, -150, .46), (2, .9, -170, 850, -18, .44), (3, .95, 1630, 740, 12, .46),
    (5, .38, 330, 962, 20, .54), (4, .42, 70, 500, 62, .56), (6, .38, 1500, 965, -24, .54), (7, .32, 1720, 440, 10, .6), (7, .2, 300, 80, 140, .56)]


def luoi():
    y, x = np.mgrid[0:LH, 0:LW].astype(float)
    return y - DU, x - DU


def tach_xa():
    y, x = luoi()
    rng = np.random.default_rng(26)
    n = sum(nd.zoom(rng.random((c, c * 2)), (LH / c, LW / (c * 2)), order=3)[:LH, :LW] * w for c, w in ((4, 1.), (8, .55), (18, .3), (40, .14))) / 1.99
    may = np.clip((n - .42) * 2.6, 0, 1)[..., None]
    a = np.array([9, 5, 42.]) * (1 - may) + np.array([42, 18, 104.]) * may
    sau = np.clip(np.hypot((x - 900) / 1050, (y - 430) / 640), 0, 1)[..., None]   # giữa sáng hơn bốn mép một chút
    a = a * (1.25 - .55 * sau)
    a += rng.normal(0, 1.1, (LH, LW, 1))   # hạt giấy, cũng chống vằn
    for _ in range(330):
        sx, sy, s = rng.integers(4, LW - 4), rng.integers(4, LH - 4), rng.random() ** 3
        if 620 < sx - DU < 1400 and 890 < sy - DU < 1030:
            continue  # chừa vùng thanh loading
        a[sy, sx] += np.array([170, 165, 220]) * (.25 + .75 * s)
        if s > .5:
            a[sy, sx + 1] += np.array([70, 66, 110]) * s
    troi = Image.fromarray(a.clip(0, 255).astype('uint8')).convert('RGBA')
    ray = bo_xanh('lop-e-ray-goc.png')
    ray = ray.crop(ray.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
    cx, cy, rong = CON
    L = khung(ray, rong, rong * ray.height / ray.width, cx, cy)
    b = np.asarray(L).astype(float)
    # xa trạm thì chìm về chàm, gần trạm thì ăn ánh cam theo chính vân da
    d = np.hypot(x - TRAM[0], (y - TRAM[1]) * 1.12)
    gan = np.exp(-(d / 390) ** 2)[..., None]
    # giảm tương phản nét ở lưng: pha với bản nhòe của chính nó, mạnh nhất ngay dưới trạm. Nhòe có trừ phần ngoài thân, không thì mép bị tối
    al = b[..., 3:] / 255
    nhoe = np.dstack([nd.gaussian_filter(b[..., c] * al[..., 0], 5) for c in range(3)]) / np.maximum(nd.gaussian_filter(al[..., 0], 5), .02)[..., None]
    w = .20 + .30 * np.exp(-(d / 330) ** 2)[..., None]
    mat_ = np.clip((b[..., 1] - b[..., 0] - 10) / 20, 0, 1)[..., None]
    b[..., :3] = b[..., :3] * (1 - w * (1 - mat_)) + nhoe * w * (1 - mat_)
    s = (b[..., :3] @ [.35, .4, .25])[..., None] / 255
    sac = b[..., :3] * [.74, .70, 1.08] * (1 - .1 * np.clip(d / 900, 0, 1)[..., None])
    mat = np.clip((b[..., 1] - b[..., 0] - 10) / 20, 0, 1)[..., None]
    sac = sac * (1 - mat) + b[..., :3] * mat
    am = np.array([255, 158, 74.]) * np.clip(s * 2.6, 0, 1)
    b[..., :3] = sac * (1 - .46 * gan) + (sac * .55 + am) * .46 * gan
    con = Image.fromarray(b.clip(0, 255).astype('uint8'), 'RGBA')
    q = np.asarray(L)[..., 3] / 255.
    ho = Image.fromarray(np.dstack([np.full((LH, LW, 3), (74, 44, 150)), nd.gaussian_filter(q, 26) * 95]).astype('uint8'), 'RGBA')  # quầng tím cho dáng tách khỏi trời
    # quầng cam loang rộng trên lưng: ở lớp xa vì lớp này đặc, để lớp trong suốt thì rìa loãng nén thành vòng
    rong_ = np.array([255, 170, 78.]) * np.ones((LH, LW, 1))
    loang = Image.fromarray(np.dstack([rong_, 61 * np.exp(-(d / 300) ** 2) + rng.random((LH, LW))]).astype('uint8'), 'RGBA')
    return [('Trời', troi), ('Quầng quanh con vật', ho), ('Skitter Ray', con), ('Sương', suong(d, q)), ('Quầng cam loang', loang)]


def suong(d, than):
    """Sương tím phủ kín cả lớp xa (đủ 2000x1160, trôi cùng con vật nên không có mép), dày trên thân nhất là dưới trạm, ngoài trời mỏng để dáng còn nổi."""
    rng = np.random.default_rng(7)
    n = sum(nd.zoom(rng.random((c, c * 2)), (LH / c, LW / (c * 2)), order=3)[:LH, :LW] * w for c, w in ((5, 1.), (11, .5), (24, .22))) / 1.72
    al = .09 + .21 * np.clip((n - .3) * 2.2, 0, 1) + .13 * np.exp(-(d / 380) ** 2)
    al *= .22 + .78 * nd.gaussian_filter(than, 12)
    mau = np.array([98, 66, 176.]) * np.ones((LH, LW, 1))
    return Image.fromarray(np.dstack([mau, al * 255]).astype('uint8'), 'RGBA')


def tach_giua():
    t = bo_xanh('lop-e-tram-goc.png')
    t = t.crop(t.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
    a = np.asarray(t).astype(float)
    den = ((a[..., 0] > 225) & (a[..., 1] > 165) & (a[..., 2] < 130) & (a[..., 3] > 200)).astype(float)
    for c, k, muc, mau in ((14, 4.5, .45, (255, 206, 118)), (5, 3, .8, (255, 166, 48)), (1.5, 1.5, .95, (255, 248, 210))):
        q = (nd.gaussian_filter(den, c) * k).clip(0, 1)[..., None] * muc
        a[..., :3] = a[..., :3] * (1 - q) + np.array(mau) * q
    t = Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')
    x0, y0, rong = TRAM
    cao = rong * t.height / t.width
    L = khung(t, rong, cao, x0 - rong / 2, y0 - cao / 2)
    al = np.asarray(L)[..., 3] / 255.
    q = (nd.gaussian_filter(al, 46) * .62 + nd.gaussian_filter(al, 14) * .22).clip(0, .9)
    quang = np.dstack([np.full((LH, LW, 3), (255, 170, 78)), q * 255])
    return [('Quầng đèn trạm', Image.fromarray(quang.astype('uint8'), 'RGBA')), ('Trạm nhìn từ trên', L)]


def tach_gan():
    mon = roi('lop-e-manh-goc.png')
    mon = sorted(mon, key=lambda m: (m.info['y'] > 500, m.info['x']))   # hàng trên rồi hàng dưới, trái sang phải
    ra = []
    for i, (so, k, x, y, xoay, sang) in enumerate(MANH, 1):
        m = chinh_tim(mon[so], .45)
        ra.append((f'Mảnh vỡ {i}', khung(m, m.width * k, m.height * k, x, y, xoay, sang)))
    return ra


if __name__ == '__main__':
    giao('e', (tach_xa(), tach_giua(), tach_gan()))
