"""Ba cảnh splash không người (ART-80): đưa về 1920x1080 và tờ so có logo, thanh giả.
Chạy: python -P art/C/26-splash/ghep_cde.py goc-c.png goc-d.png goc-e.png (bản được chọn của từng cảnh)"""
import sys
sys.dont_write_bytecode = True
sys.path.insert(0, __file__.replace('\\', '/').rsplit('/', 1)[0])
from ghep import D, H, W, Image, loading, logo, nen, np


def nang(im):
    """Cảnh E: nâng riêng quãng sáng của con vật (22 lên 32), giữ nền đen và đèn trạm. Đường cong tăng đều nên không có vành."""
    a = np.asarray(im.convert('RGB')).astype(float)
    s = a @ [.2126, .7152, .0722]
    k = np.interp(s, [0, 8, 22, 60, 140, 255], [0, 7, 32, 72, 146, 255]) / np.maximum(s, 1)
    return Image.fromarray((a * k[..., None]).clip(0, 255).astype('uint8')).convert('RGBA')


def len_tren(im, px=30):
    """Cảnh D: dịch lên cho chân buồng không chạm thanh loading, kéo giãn dải sàn trơn bù phía dưới."""
    ra = im.crop((0, px, W, H + px))
    ra.paste(im.crop((0, 960, W, H)).resize((W, H - 960 + px), Image.LANCZOS), (0, 960 - px))
    return ra


to = Image.new('RGB', (W * 3 + 80, H), (243, 239, 230))
for i, (ten, goc) in enumerate(zip('cde', sys.argv[1:4], strict=True)):
    im = nen(goc)
    if ten == 'e':
        im = nang(im)
    if ten == 'd':
        im = len_tren(im)
    im.convert('RGB').save(D / f'phac-{ten}.png')
    logo(im, 800, 560, 56)
    to.paste(loading(im), (i * (W + 40), 0))
to.resize((2920, 540), Image.LANCZOS).save(D / 'phac-cde-loading.png')
