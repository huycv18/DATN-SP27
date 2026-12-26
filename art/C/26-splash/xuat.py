"""Xuất một tranh splash: file gốc PhotoCraft nhiều lớp và bốn webp cho game (ART-80).
python -X utf8 -P art/C/26-splash/xuat.py c|d|e . Ba lớp 2000x1160 (dư 40 px mỗi mép), tổng dưới 500 KB, bản mờ 96x54 dưới 6 KB."""
import importlib
import io
import sys
import tempfile
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from lop_c import D, DU, G, H, LH, LW, W, Image, ghep, gop, np
sys.path.insert(0, str(G / 'art/tools/file-ve'))
import file_ve as FV

TEN = {'c': 'xac-tau', 'd': 'ngu-dong', 'e': 'nhin-tren'}
TRAN, TRAN_MO = 490_000, 6_000
ma = sys.argv[1]
ten = TEN[ma]
m = importlib.import_module(f'lop_{ma}')
tach = (m.tach_xa(), m.tach_giua(), m.tach_gan())
lop = [gop(t) for t in tach]
goc = ghep(lop).convert('RGB')

# file gốc nhiều lớp, xếp từ trên xuống
l = Image.open(G / 'art/C/08-ui-art/logo/lead/the-novent-logo.png').convert('RGBA')
l = l.resize((800, round(l.height * 800 / l.width)), Image.LANCZOS)
cay = [dict(ten='Logo (không xuất)', khoa=True, anh=l, x=560 + DU, y=56 + DU)]
for n, t in zip(('Gần', 'Giữa', 'Xa'), reversed(tach)):
    cay.append(dict(ten=n, con=[dict(ten=a, anh=i) for a, i in reversed(t)]))
ra = G / f'file-craft/PhotoCraft/splash/{ten}.pcraft'
ra.parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as t:
    a, b = Path(t) / f'{ten}.psd', Path(t) / f'{ten}.pcraft'
    FV.psd(a, (LW, LH), cay)
    FV.cli('convert', a, b)
    im = FV.gop(b).convert('RGB').crop((DU, DU, DU + W, DU + H))
    ra.write_bytes(b.read_bytes())
co_logo = goc.convert('RGBA')
co_logo.alpha_composite(l, (560, 56))
lech = np.abs(np.asarray(im).astype(int) - np.asarray(co_logo.convert('RGB')).astype(int)).max(2)
print(f'{ra.name}: {ra.stat().st_size / 1e6:.1f} MB, gộp bằng PhotoCraft lệch lớn nhất {lech.max()}, điểm lệch quá 3: {(lech > 3).sum()}')
assert (lech > 3).mean() < .001, 'file gốc gộp ra khác tranh'


def sach(i):
    a = np.array(i)
    a[a[..., 3] == 0] = 0
    return Image.fromarray(a, 'RGBA')


def webp(i, q):
    b = io.BytesIO()
    i.save(b, 'WEBP', quality=q, method=6, alpha_quality=90, use_sharp_yuv=True)
    return b.getvalue()


bon = [lop[0].convert('RGB'), sach(lop[1]), sach(lop[2])]
for q in range(94, 60, -2):
    d = [webp(i, q) for i in bon]
    if sum(map(len, d)) < TRAN:
        break
else:
    raise SystemExit('không ép nổi dưới trần')
mo = webp(goc.resize((96, 54), Image.LANCZOS), 80)
assert len(mo) < TRAN_MO
T = G / 'projects/game-moi/greybox-web/anh/splash'
for n, x in zip(('xa', 'giua', 'gan', 'mo'), (*d, mo)):
    (T / f'{ten}-{n}.webp').write_bytes(x)
    print(f'{ten}-{n}.webp {len(x):,} byte')
lai = ghep([Image.open(T / f'{ten}-{n}.webp').convert('RGBA') for n in ('xa', 'giua', 'gan')]).convert('RGB')
s = np.abs(np.asarray(lai).astype(int) - np.asarray(goc).astype(int))
print(f'chất lượng {q}, ba lớp {sum(map(len, d)):,} byte, lệch trung bình {s.mean():.2f}, lớn nhất {s.max()}')
lai.save(Path(tempfile.gettempdir()) / f'splash-{ma}-webp.png')
print(Path(tempfile.gettempdir()) / f'splash-{ma}-webp.png')
