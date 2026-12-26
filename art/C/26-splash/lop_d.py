"""Bản màu tranh D, buồng ngủ đông (ART-80). Chạy: python -P art/C/26-splash/lop_d.py . Khuôn lớp như lop_c.py."""
import sys
sys.dont_write_bytecode = True
sys.path.insert(0, __file__.replace('\\', '/').rsplit('/', 1)[0])
from lop_c import D, DU, LH, LW, Image, bo_xanh, giao, khung, nd, np, roi, skitter

CHAN = 772       # chân buồng, dưới 72% của 1080
CO_BUONG = .68
CON = (560, 262)   # góc trái trên của con vật ngoài cửa sổ, nẹp kính che một phần thân


def bong(ray):
    """Con vật thành bóng xa: thân đặc, sẫm hơn trời, vân da chỉ còn thoáng, không viền sáng. Chỉ ba mắt còn ánh xanh."""
    a = np.asarray(ray).astype(float)
    mat = np.clip((a[..., 1] - a[..., 0] - 20) / 30, 0, 1)[..., None]
    s = nd.gaussian_filter(a[..., :3] @ [.2, .3, .5], 3)
    sau = np.clip(nd.distance_transform_edt(a[..., 3] > 200) / 26, 0, 1)  # bỏ hẳn dải sáng sát mép
    s = (np.clip((s - 45) / 75, 0, 1) * sau)[..., None]
    m = (np.array([11, 6, 27.]) * (1 - s) + np.array([23, 15, 46.]) * s) * (1 - mat) + np.array([126, 196, 208.]) * mat
    return Image.fromarray(np.dstack([m, a[..., 3]]).clip(0, 255).astype('uint8'), 'RGBA')


def tach_xa():
    g = Image.open(D / 'lop-d-ngoai-goc.png').convert('RGB')
    a = np.asarray(g.resize((round(g.width * .95), round(g.height * .95)), Image.LANCZOS)).astype(float) * 1.35
    g = Image.fromarray(a.clip(0, 255).astype('uint8'))
    o = (DU + 170, DU - 8)
    troi = Image.new('RGBA', (LW, LH), (22, 15, 40, 255))  # ngoài ô cửa thì phòng che kín, chỉ cần đặc
    troi.paste(g, o)
    con = bong(skitter()).transpose(Image.FLIP_LEFT_RIGHT)  # bay sang phải, về phía xác tàu
    r = 199  # nhỏ hơn bản duyệt màu 30%
    x, y = CON
    yy, xx = np.mgrid[0:LH, 0:LW].astype(float)  # quầng trời sáng nhẹ sau lưng để bóng sẫm tách ra
    q = np.exp(-(((xx - DU - x - r / 2) / 170) ** 2 + ((yy - DU - y - r * .2) / 70) ** 2)) * 105
    quang = Image.fromarray(np.dstack([np.full((LH, LW, 3), (92, 52, 128)), q]).astype('uint8'), 'RGBA')
    return [('Trời, xác tàu, mảnh vỡ', troi), ('Quầng sau con vật', quang), ('Skitter Ray', khung(con, r, r * con.height / con.width, x, y))]


def tach_giua():
    p = bo_xanh('lop-d-phong-goc.png')
    p = p.resize((LW, LH), Image.LANCZOS)  # hẹp ngang 3% để chậu cây không bị mép khung cắt đôi
    a = np.array(p)
    lo, _ = nd.label(a[..., 3] < 200)   # chỉ khoét ba ô kính, chỗ khác đặc
    o = np.isin(lo, [i for i, c in enumerate(np.bincount(lo.ravel())) if i and c > 20000])
    a[..., 3] = np.where(nd.binary_dilation(o, iterations=3), a[..., 3], 255)
    return [('Phòng, khoét ô kính', Image.fromarray(a, 'RGBA'))]


def suong():
    """Hơi lạnh thấp sát sàn, tan trước vùng thanh loading."""
    rng = np.random.default_rng(80)
    n = sum(nd.zoom(rng.random((c, c * 3)), (LH / c, LW / (c * 3)), order=3)[:LH, :LW] * w for c, w in ((7, 1.), (15, .8), (32, .5), (60, .25))) / 2.55
    y = np.arange(LH)[:, None] - DU
    x = np.arange(LW)[None] - DU
    doc = np.exp(-((y - 752) / np.where(y < 752, 70, 46)) ** 2)
    ngang = np.clip((x - 60) / 260, 0, 1) * np.clip((1860 - x) / 260, 0, 1)
    al = (.42 + .58 * np.clip((n - .2) * 1.6, 0, 1)) * doc * ngang * .5
    return Image.fromarray(np.dstack([np.broadcast_to([142., 152, 205], (LH, LW, 3)), al * 255]).astype('uint8'), 'RGBA')


def tach_gan():
    buong = sorted(roi('lop-d-buong-goc.png')[:4], key=lambda b: b.info['x'])
    ho = [268 + i * 372 for i in range(4)]
    b = np.zeros((LH, LW))
    yy, xx = np.mgrid[0:LH, 0:LW]
    for x, h in zip(ho, buong):
        rong = h.width * CO_BUONG
        b = np.maximum(b, np.exp(-(((xx - DU - x - rong * .47) / (rong * .56)) ** 4 + ((yy - DU - CHAN + 14) / 26) ** 2)))
    sau = suong()
    truoc = np.array(sau)
    truoc[..., 3] = (truoc[..., 3] * .45).astype('uint8')
    ra = [('Bóng dưới buồng', Image.fromarray(np.dstack([np.full((LH, LW, 3), (9, 5, 26)), b * 205]).astype('uint8'), 'RGBA')), ('Hơi lạnh sau', sau)]
    ra += [(f'Buồng {i}', khung(h, h.width * CO_BUONG, h.height * CO_BUONG, x, CHAN - h.height * CO_BUONG)) for i, (x, h) in enumerate(zip(ho, buong), 1)]
    return ra + [('Hơi lạnh trước', Image.fromarray(truoc, 'RGBA'))]


if __name__ == '__main__':
    giao('d', (tach_xa(), tach_giua(), tach_gan()))
