"""Bản màu cảnh C (ART-80): ba lớp rời xa, giữa, gần rồi ghép. Chạy: python -P art/C/26-splash/lop_c.py
Mỗi lớp 2000x1160, dư 40 px mỗi mép quanh khung 1920x1080."""
import sys
sys.dont_write_bytecode = True
sys.path.insert(0, __file__.replace('\\', '/').rsplit('/', 1)[0])
from scipy import ndimage as nd
from ghep import D, G, H, W, Image, ImageDraw, ImageFilter, loading, logo, np

DU = 40
LW, LH = W + 2 * DU, H + 2 * DU


def tram():
    """Trạm cắt nguyên từ nền Home, không đổi màu thân."""
    im = Image.open(G / 'art/C/18-ui/nen-home/nen-home.png').convert('RGB').crop((420, 110, 1310, 540))
    a = np.asarray(im).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    than = ((r > 84) & (r > b * .64) & ~((r < 128) & (r > b * 1.02))) | ((b > 190) & (g > 110))  # thân ngà, đèn, vòng xanh ăng-ten, trừ quầng nâu quanh đèn
    n, _ = nd.label(than, np.ones((3, 3)))
    co = np.bincount(n.ravel())
    than = np.isin(n, [i for i, c in enumerate(co) if i and c >= 40])
    day = nd.binary_fill_holes(nd.binary_closing(than, iterations=2))
    cat = Image.new('L', im.size)  # bốn mẩu trời dính quanh đèn và ống, cắt tay
    for da in (((430, 354), (464, 377), (507, 377), (543, 353), (560, 400), (420, 400)),
               ((195, 238), (268, 240), (262, 244), (216, 272), (215, 291), (195, 288)),
               ((545, 118), (556, 116), (590, 116), (597, 121), (597, 100), (545, 100)),
               ((706, 144), (728, 141), (731, 159), (704, 159))):
        ImageDraw.Draw(cat).polygon(da, fill=1)
    day &= np.asarray(cat) == 0
    nho = nd.binary_dilation(day, iterations=1)  # lấy cả nét mực
    n, _ = nd.label(nho)
    nho = n == 1 + np.argmax(np.bincount(n.ravel())[1:])
    al = nd.gaussian_filter(nho.astype(float), .8)
    return Image.fromarray(np.dstack([a, al * 255]).astype('uint8'), 'RGBA')


def bo_xanh(ten):
    """Nền xanh phẳng thành trong suốt, khử ánh xanh ở mép."""
    a = np.asarray(Image.open(D / ten).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    du = g - np.maximum(r, b)
    al = 1 - np.clip((du - 20) / 170, 0, 1)
    nen_xanh = np.median(a[:8].reshape(-1, 3), 0)
    m = np.maximum(al, .02)[..., None]
    a = np.where(al[..., None] < 1, (a - (1 - al[..., None]) * nen_xanh) / m, a)
    a[..., 1] = np.where(al < 1, np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2])), a[..., 1])
    return Image.fromarray(np.dstack([a, al * 255]).clip(0, 255).astype('uint8'), 'RGBA')


def roi(ten):
    """Các món rời trên tờ nền xanh, to trước nhỏ sau."""
    im = bo_xanh(ten)
    n, _ = nd.label(np.asarray(im)[..., 3] > 40)
    ra = []
    for i, o in enumerate(nd.find_objects(n), 1):
        m = nd.binary_dilation(np.pad(n[o] == i, 3), iterations=2)
        if m.sum() < 1500:
            continue
        y, x = o[0].start - 3, o[1].start - 3
        h = np.array(im.crop((x, y, x + m.shape[1], y + m.shape[0])))
        h[..., 3] = np.where(m, h[..., 3], 0)
        ra.append(Image.fromarray(h, 'RGBA'))
        ra[-1].info.update(x=x, y=y)
    return sorted(ra, key=lambda i: -i.width * i.height)


def chinh_tim(hinh, muc=1.0):
    """Kéo tím xám về tím chàm của nền xa cho khỏi lạc màu. Viền cam (đỏ hơn lam) và mắt (lục hơn đỏ) không đổi."""
    a = np.asarray(hinh).astype(float)
    t = np.clip((a[..., 2] - a[..., 0]) / 12, 0, 1) * (1 - np.clip((a[..., 1] - a[..., 0] - 10) / 20, 0, 1))
    t = t[..., None]
    a[..., :3] *= 1 + muc * t * (np.array([.84, .62, 1.16]) - 1)
    return Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')


def khung(hinh, rong, cao, x, y, xoay=0, sang=1.0):
    """Đặt một món vào lớp trong suốt. x, y là góc trái trên tính theo khung 1920x1080."""
    h = hinh.resize((round(rong), round(cao)), Image.LANCZOS)
    if xoay:
        h = h.rotate(xoay, Image.BICUBIC, expand=True)
    if sang != 1:
        a = np.asarray(h).astype(float)
        a[..., :3] *= [sang ** .7, sang * .93, sang ** .8]  # tối đi mà viền vẫn cam, không ngả ô liu
        h = Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')
    L = Image.new('RGBA', (LW, LH))
    L.paste(h, (round(x) + DU, round(y) + DU), h)
    return L


def xoa_tru(im):
    """Xóa hai trụ thép giống cần gạt trên sàn phải: nối hai bên theo độ dốc của sàn."""
    a = np.asarray(im).astype(float)
    ra = a.copy()
    for x0, y0, x1, y1 in ((1332, 440, 1404, 526), (1480, 408, 1610, 548)):
        yy, xx = np.mgrid[y0:y1, x0:x1].astype(float)
        t = (xx - x0) / (x1 - x0)
        doc = .06 * np.clip((yy - 490) / 25, 0, 1)
        for c in range(3):
            tr = nd.map_coordinates(a[..., c], (yy - doc * (xx - x0), 2 * x0 - xx), order=1)  # soi gương hai bên để giữ vân
            ph = nd.map_coordinates(a[..., c], (yy + doc * (x1 - xx), np.minimum(2 * x1 - xx, x1 + 14)), order=1)
            troi = [nd.gaussian_filter1d(a[y0:y1, q, c].mean(1), 3)[:, None] for q in (slice(x0 - 5, x0), slice(x1, x1 + 5))]
            san = np.clip((yy - 505 - (xx - 1332) * .05) / 3, 0, 1)  # trên đường sàn là trời trơn, dưới là vân sàn
            ra[y0:y1, x0:x1, c] = (tr * (1 - t) + ph * t) * san + (troi[0] * (1 - t) + troi[1] * t) * (1 - san)
    m = np.zeros(a.shape[:2])
    m[443:523, 1335:1401] = m[411:545, 1483:1607] = 1
    m = nd.gaussian_filter(m, 1.5)[..., None]
    return Image.fromarray((a * (1 - m) + ra * m).astype('uint8'))


def tach_xa():
    k, qx, qy = 1.225, 990, 412     # tâm quầng sáng trên hình gốc
    g = xoa_tru(Image.open(D / 'lop-xa-2-goc.png').convert('RGB'))
    g = g.resize((round(g.width * k), round(g.height * k)), Image.LANCZOS)
    x, y = round(TRAM[0] + DU - qx * k), round(TRAM[1] + DU - qy * k)
    assert x <= 0 and y <= 0 and x + g.width >= LW
    L = Image.new('RGB', (LW, LH))
    L.paste(g, (x, y))
    day = y + g.height
    if day < LH:  # đáy là khoảng tối trơn, kéo giãn cho đủ dư mép
        L.paste(g.crop((0, g.height - 120, g.width, g.height)).resize((g.width, LH - day + 120), Image.LANCZOS), (x, day - 120))
    # chỗ logo: viền sườn chìm dần vào tối, để lớp riêng
    yy, xx = np.mgrid[0:LH, 0:LW].astype(float)
    m = 1 / (1 + np.exp((yy - DU - 158) / 9)) * np.clip((560 - np.abs(xx - LW / 2)) / 160, 0, 1)
    toi = np.dstack([np.full((LH, LW, 3), (18, 3, 66)), .9 * m * 255]).astype('uint8')
    return [('Vòm sườn, trời, quầng sáng', L.convert('RGBA')), ('Tối sau logo', Image.fromarray(toi, 'RGBA'))]


def sang_tram(t):
    """Thân lên trắng ngà như ở nền Home, đèn khoang rực, viền ấm mảnh. Pin và sọc cam giữ màu."""
    a = np.asarray(t).astype(float)
    r, g, b, al = (a[..., i] for i in range(4))
    pin = np.clip((b - r - 25) / 30, 0, 1)
    than = (np.clip((r - 70) / 60, 0, 1) * (1 - pin))[..., None]
    s = (a[..., :3] @ [.3, .5, .2])[..., None] / 255
    nga = np.array([255, 241, 208.]) * np.clip((s - .08) / .74, 0, 1) ** .7
    cam = np.clip((r - b - 70) / 50, 0, 1)[..., None]           # sọc cam, đèn
    a[..., :3] = a[..., :3] * (1 - .85 * than * (1 - cam)) + nga * .85 * than * (1 - cam)
    a[..., :3] = np.where(pin[..., None] > .5, a[..., :3] * [1.05, 1.1, 1.2], a[..., :3])
    den = ((r > 235) & (g > 170) & (b < 170) & (al > 200)).astype(float)
    for c, k, m in ((13, 5, .5), (5, 3.4, .85), (1.5, 1.6, .95)):  # hắt ra thân, quầng, lõi đèn
        mau = {13: (255, 206, 118), 5: (255, 158, 38), 1.5: (255, 250, 214)}[c]
        q = (nd.gaussian_filter(den, c) * k).clip(0, 1)[..., None] * m
        a[..., :3] = a[..., :3] * (1 - q) + np.array(mau) * q
    toi = (np.clip((.86 - s[..., 0]) / .3, 0, 1) * than[..., 0])[..., None]  # mặt khuất của thân ăn cam từ quầng, mặt trên vẫn trắng ngà
    a[..., :3] = a[..., :3] * (1 - .46 * toi) + a[..., :3] * [1.06, .74, .50] * .46 * toi
    xa = np.clip(np.hypot(*(np.mgrid[0:a.shape[0], 0:a.shape[1]] - np.array([[[215]], [[445]]]))) / 420, 0, 1)
    p_ = (pin * xa * .34)[..., None]
    a[..., :3] = a[..., :3] * (1 - p_) + np.array([236, 122, 62.]) * p_
    mep = np.clip(nd.gaussian_filter(1 - al / 255, 4.5) * 1.8, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 - .7 * mep) + np.array([255, 172, 84.]) * .7 * mep
    return Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')


def tach_giua():
    t = sang_tram(tram())
    x, y, rong = TRAM
    cao = rong * t.height / t.width
    L = khung(t, rong, cao, x - rong / 2, y - cao / 2)
    # lõi sáng ngay sau trạm, đi cùng trạm khi trôi, để trạm tách khỏi quầng cam
    v = np.array(L)
    v[..., 3] = np.minimum(v[..., 3], nd.gaussian_filter(v[..., 3].astype(float), .9))  # viền ngoài mềm, khỏi giống hình dán
    L = Image.fromarray(v, 'RGBA')
    al = np.asarray(L)[..., 3] / 255
    q = (nd.gaussian_filter(al, 16) * .75 + nd.gaussian_filter(al, 5) * .45).clip(0, .85)
    G_ = Image.fromarray(np.dstack([np.full((LH, LW, 3), (255, 208, 128)), q * 255]).astype('uint8'), 'RGBA')
    return [('Quầng sau trạm', G_), ('Trạm', L)]


# sống lưng con vật trên hai bản vẽ 1672x941 (hai bản trùng thân), từ gáy tới gốc đuôi
LUNG = ((300, 431), (340, 435), (400, 422), (450, 408), (500, 398), (550, 393), (600, 391), (650, 392), (700, 397), (750, 405),
        (800, 413), (850, 428), (900, 444), (950, 460), (1000, 476), (1050, 490), (1100, 504), (1150, 512), (1200, 516), (1250, 510))
CANH = .60  # cánh xa ép ngang để không che trạm


def skitter_lop():
    """Con Skitter Ray gồm cánh xa và thân, dùng chung cho C và bóng xa ở D. Bản 2 cho đầu và viền thân, bản 3 cho vân lưng và cánh xa rộng."""
    b2, b3 = (np.asarray(bo_xanh(f'lop-ray-{n}-goc.png')).astype(float) for n in (2, 3))
    h, w = b2.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    lung = nd.gaussian_filter1d(np.interp(np.arange(w), *zip(*LUNG)), 8)
    # thân: bỏ cánh xa cũ, lấy vân lưng của bản 3 phía trong viền
    than = b2.copy()
    mem = np.clip((yy - lung[None] + 8) / 5, 0, 1)  # cắt mềm 5 px cho khỏi răng cưa
    than[..., 3] = np.where((xx > 300) & (xx < 850), than[..., 3] * mem, than[..., 3])
    m = np.clip((xx - 235) / 40, 0, 1) * np.clip((yy - lung[None] - 6) / 10, 0, 1) * (b3[..., 3] > 250) * (b2[..., 3] > 250)
    than[..., :3] = than[..., :3] * (1 - m[..., None]) + b3[..., :3] * m[..., None]
    # cánh xa: phần trên sống lưng của bản 3, ép ngang, hạ xuống cho gốc luôn nằm sau thân
    c = b3.copy()
    c[..., 3] = np.where((yy < lung[None] - 6) & (xx > 262) & (xx < 1302), c[..., 3], 0)  # dừng trên viền lưng, không kéo viền theo
    c[..., :3] *= c[..., 3:] / 255
    xs = 300 + (xx - 300) / CANH
    ha = np.maximum(0, lung[None] - np.interp(xs, np.arange(w), lung)) + 24
    canh = np.dstack([nd.map_coordinates(c[..., i], (yy - ha, xs), order=1) for i in range(4)])
    canh[..., :3] /= np.maximum(canh[..., 3:] / 255, .004)
    canh[xx < 284] = 0
    ra = [Image.fromarray(i.clip(0, 255).astype('uint8'), 'RGBA') for i in (canh, than)]
    khung_con = Image.alpha_composite(*ra).getchannel('A').point(lambda v: 255 * (v > 40)).getbbox()
    for i, im in enumerate(ra):
        a = np.asarray(im.crop(khung_con)).astype(float)
        t = np.clip((a[..., 2] - a[..., 0] + 25) / 80, 0, 1) * (1 - np.clip((a[..., 1] - a[..., 0] - 10) / 20, 0, 1))
        t = t[..., None]  # tím ngả chàm và tối đi, chuyển êm sang phần ăn nắng, chừa ba mắt
        a[..., :3] *= 1 + t * (np.array([.70, .60, 1.0]) - 1)
        ra[i] = Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')
    return ra


def skitter():
    return Image.alpha_composite(*skitter_lop())


def tach_gan():
    k = 1398 / (con := skitter_lop())[0].width
    ra = [(ten, khung(m, m.width * k, m.height * k, 168, 752 - m.height * k)) for ten, m in zip(('Skitter Ray, cánh xa', 'Skitter Ray, thân'), con)]
    manh = [chinh_tim(m) for m in roi('lop-gan-goc.png')[1:]]  # mảnh vỡ lấy từ tờ đầu
    for i, (m, (k, x, y, xoay, sang)) in enumerate(zip(manh, MANH), 1):
        ra.append((f'Mảnh vỡ {i}', khung(m, m.width * k, m.height * k, x, y, xoay, sang)))
    return ra


def gop(cac):
    """Chồng các lớp con (tên, ảnh) từ dưới lên thành một lớp."""
    im = cac[0][1].copy()
    for _, i in cac[1:]:
        im.alpha_composite(i)
    return im


TRAM = (1140, 412, 266)  # tâm x, tâm y, bề rộng
MANH = [(1.15, -70, 890, 8, .62), (.62, 1610, 800, -14, .8), (.95, 1690, 930, 20, .6), (.34, 330, 838, 30, .85), (.3, 1500, 742, 0, .85)]


def ghep(lop, doi=((0, 0),) * 3):
    """Chồng ba lớp, mỗi lớp dịch một đoạn, rồi cắt về khung."""
    im = Image.new('RGBA', (W, H))
    for l, (dx, dy) in zip(lop, doi):
        im.alpha_composite(l.crop((DU + dx, DU + dy, DU + dx + W, DU + dy + H)))
    return im


def giao(ten, tach):
    lop = [gop(t) for t in tach]
    for n, l in zip(('xa', 'giua', 'gan'), lop):
        l.save(D / f'mau-{ten}-lop-{n}.png')
    im = ghep(lop)
    logo(im, 800, 560, 56)
    im.convert('RGB').save(D / f'mau-{ten}.png')
    im.convert('RGB').resize((960, 540), Image.LANCZOS).save(D / f'mau-{ten}-960.png')
    loading(im).save(D / f'mau-{ten}-loading.png')


if __name__ == '__main__':
    giao('c', (tach_xa(), tach_giua(), tach_gan()))
