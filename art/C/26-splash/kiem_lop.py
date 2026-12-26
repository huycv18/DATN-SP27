"""Kiểm ba lớp của một tranh splash: python -P art/C/26-splash/kiem_lop.py c <ảnh ra>
Lớp xa phải kín, cả ba đủ cỡ 2000x1160, dịch lệch 40 px không lộ mép. Ảnh ra: bốn kiểu dịch để soi bằng mắt."""
import sys
sys.dont_write_bytecode = True
sys.stdout.reconfigure(encoding='utf8')
sys.path.insert(0, __file__.replace('\\', '/').rsplit('/', 1)[0])
from lop_c import D, LH, LW, Image, ghep, np

ten, ra = sys.argv[1:3]
lop = [Image.open(D / f'mau-{ten}-lop-{n}.png').convert('RGBA') for n in ('xa', 'giua', 'gan')]
assert all(l.size == (LW, LH) for l in lop)
assert np.asarray(lop[0])[..., 3].min() == 255, 'lớp xa còn lỗ'
to = Image.new('RGB', (1920, 1080))
for i, (dx, dy) in enumerate(((-40, -40), (40, -40), (-40, 40), (40, 40))):
    im = ghep(lop, ((-dx, -dy), (0, 0), (dx, dy)))
    assert np.asarray(im)[..., 3].min() == 255, 'lộ lỗ khi dịch'
    to.paste(im.convert('RGB').resize((960, 540), Image.LANCZOS), (i % 2 * 960, i // 2 * 540))
to.save(ra)
print('ĐẠT', ten)
