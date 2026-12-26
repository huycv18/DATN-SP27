"""Ghép hai phác splash ART-80: nền GPT + hai người đã chốt + logo. Chạy: python -P art/C/26-splash/ghep.py
Người chỉ xoay, thu nhỏ, chỉnh sáng. Không lật ngang (ngược đèn vai và túi)."""
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

G = Path(__file__).resolve().parents[3]
D = G / 'art/C/26-splash'
W, H = 1920, 1080
# Niamh cao 0,94 lần Việt. Trong hình gốc, đỉnh mũ tới gót: Việt 685 px, Niamh 735 px
GOC = {'viet': 685, 'niamh': 735}
CAO = {'viet': 1.0, 'niamh': 0.94}


def nguoi(ten, cao, xoay, den, lanh, am, ven, mo=0.0):
    """cao: đỉnh mũ tới gót của Việt, px. den: hướng tới đèn trạm (x, y). lanh: nhân màu phía khuất.
    am: màu viền sáng. ven: bề dày viền sáng, px. mo: phần pha sương theo độ sâu."""
    i = Image.open(G / f'art/C/16-concept-art-v2/nhan-vat/dang/{ten}-lao-ngoai-v2.png').convert('RGBA')
    a = np.asarray(i).astype(float)
    al = np.asarray(i.getchannel('A').filter(ImageFilter.MinFilter(3))).astype(float) / 253
    al = np.clip(al, 0, 1)
    # viền sáng còn sót ở mép cắt: kéo về màu nét mực
    trong = np.asarray(Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.MinFilter(5))) / 255.0
    rgb = a[..., :3] * trong[..., None] + np.minimum(a[..., :3], [30, 26, 58]) * (1 - trong[..., None])
    p = np.dstack([rgb, al * 255]).clip(0, 255).astype('uint8')
    k = cao * CAO[ten] / GOC[ten]
    p = Image.fromarray(p, 'RGBA').rotate(xoay, Image.BICUBIC, expand=True)
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    p = np.asarray(p).astype(float)
    al = p[..., 3] / 255
    rgb = p[..., :3]
    h, w = al.shape
    yy, xx = np.mgrid[0:h, 0:w]
    n = math.hypot(*den)
    dx, dy = den[0] / n, den[1] / n
    s = xx * dx + yy * dy
    s = (s - s.min()) / (s.max() - s.min())  # 0 khuất, 1 phía đèn
    rgb = rgb * (np.array(lanh) * (1 - s[..., None]) + np.array([1.02, .98, .93]) * s[..., None])
    # viền sáng ấm: phần thân mà dời về phía đèn thì hở ra
    A = Image.fromarray((al * 255).astype('uint8'))
    doi = np.asarray(A.transform(A.size, Image.AFFINE, (1, 0, dx * ven, 0, 1, dy * ven))) / 255
    v = np.clip(al - doi, 0, 1)
    v = np.asarray(Image.fromarray((v * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(max(.6, ven / 4)))) / 255
    v = (v * al * (.35 + .65 * s))[..., None] * .75
    rgb = rgb * (1 - v) + np.array(am) * v
    if mo:
        rgb = rgb * (1 - mo) + np.array([92, 72, 150]) * mo
    return Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype('uint8'), 'RGBA')


def dat(nen, hinh, tam):
    nen.alpha_composite(hinh, (round(tam[0] - hinh.width / 2), round(tam[1] - hinh.height / 2)))


def vet(nen, diem, rong, mau, dam):
    """Vệt jetpack cong qua ba điểm, đuôi nhọn và tan, đầu dày ở người."""
    L = Image.new('L', (W, H))
    d = ImageDraw.Draw(L)
    (x0, y0), (x1, y1), (x2, y2) = diem
    for j in range(301):
        t = j / 300
        x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * x1 + t * t * x2
        y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * y1 + t * t * y2
        r = rong * (.12 + .88 * t) / 2
        d.ellipse((x - r, y - r, x + r, y + r), fill=round(255 * dam * t ** 1.3))
    for r, k in ((rong * 1.6, .55), (rong * .22, 1)):
        m = L.filter(ImageFilter.GaussianBlur(r)).point(lambda v: int(v * k))
        nen.paste(Image.new('RGBA', (W, H), mau), (0, 0), m)


def logo(nen, rong, x, y):
    l = Image.open(G / 'art/C/08-ui-art/logo/lead/the-novent-logo.png').convert('RGBA')
    l = l.resize((rong, round(l.height * rong / l.width)), Image.LANCZOS)
    nen.alpha_composite(l, (x, y))


def loading(im):
    """Thanh và mẹo giả, chỉ để xem vùng giữa dưới có đủ yên."""
    im = im.convert('RGBA')
    f = ImageFont.truetype(str(G / 'projects/game-moi/tools/phong-goc/montserrat-wght.ttf'), 26)
    f.set_variation_by_axes([500])
    lop = Image.new('RGBA', im.size)
    d = ImageDraw.Draw(lop)
    x0, x1, y = 660, 1260, 930
    d.rounded_rectangle((x0, y, x1, y + 14), 7, fill=(18, 18, 54, 200), outline=(124, 138, 196, 255), width=2)
    d.rounded_rectangle((x0 + 3, y + 3, x0 + 380, y + 11), 4, fill=(242, 107, 29, 255))
    d.text((960, y + 58), 'Shift để lướt nhanh, Space để phanh', font=f, fill=(243, 239, 230, 255), anchor='mm')
    d.text((x1 + 22, y + 7), '64%', font=f, fill=(243, 239, 230, 255), anchor='lm')
    return Image.alpha_composite(im, lop).convert('RGB')


def nen(ten):
    return Image.open(D / ten).convert('RGBA').resize((W, H), Image.LANCZOS)


def phac_a(ten='nen-a-v2.png'):
    im = nen(ten)
    den = (1, -.35)
    am = (255, 165, 95)
    dat(im, nguoi('niamh', 372, -4, den, (.62, .56, .84), am, 9, .04), (275, 668))
    dat(im, nguoi('viet', 455, 0, den, (.68, .62, .88), am, 11), (690, 588))
    logo(im, 720, 90, 84)
    return im.convert('RGB')


def phac_b(ten='nen-b-v2.png'):
    im = nen(ten)
    den = (1, -.35)
    am = (255, 172, 105)
    mau = (178, 226, 240, 255)
    vet(im, ((40, 905), (330, 830), (655, 688)), 13, mau, .5)
    vet(im, ((20, 830), (240, 800), (470, 742)), 10, mau, .42)
    dat(im, nguoi('niamh', 150, -14, den, (.66, .60, .88), am, 4, .08), (528, 698))
    dat(im, nguoi('viet', 170, -14, den, (.70, .64, .90), am, 4.5, .04), (735, 636))
    logo(im, 800, 560, 78)
    return im.convert('RGB')


if __name__ == '__main__':
    a, b = phac_a(), phac_b()
    a.save(D / 'phac-a.png')
    b.save(D / 'phac-b.png')
    doi = Image.new('RGB', (W * 2 + 40, H), (243, 239, 230))
    doi.paste(loading(a), (0, 0))
    doi.paste(loading(b), (W + 40, 0))
    doi.resize((1960, 540), Image.LANCZOS).save(D / 'phac-ab-loading.png')
