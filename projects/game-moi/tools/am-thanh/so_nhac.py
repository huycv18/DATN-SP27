"""So bản game tự chơi (so-nhac.mjs ghi .f32) với WAV bản A: độ to từng đoạn 4 giây và phổ theo quãng tám."""
import sys
import wave
from pathlib import Path

import numpy as np

GOC = Path(__file__).resolve().parents[2] / 'am-thanh' / 'goc' / 'nhac'
db = lambda x: 10 * np.log10(x + 1e-12)

for f in sorted(Path(sys.argv[1]).glob('*.f32')):
    with wave.open(str(GOC / f'{f.stem}.wav')) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32767
    b = np.fromfile(f, '<f4').reshape(-1, 2)
    n = min(len(a), len(b))
    a, b = a[:n], b[:n]
    print(f'{f.stem}: cả bài {db((b ** 2).mean()) - db((a ** 2).mean()):+.1f} dB, đỉnh {20 * np.log10(np.abs(b).max() + 1e-12):.1f} dBFS (bản A {20 * np.log10(np.abs(a).max()):.1f})')
    k = 4 * 48000
    lech = np.array([db((b[i:i + k] ** 2).mean()) - db((a[i:i + k] ** 2).mean()) for i in range(0, n - k + 1, k)])
    print(f'  đoạn 4 s: lệch trung vị {np.median(lech):+.1f}, từ {lech.min():+.1f} tới {lech.max():+.1f} dB')
    F = np.fft.rfftfreq(n, 1 / 48000)
    pa, pb = (np.abs(np.fft.rfft(x, axis=0)) ** 2 for x in (a, b))
    dong = []
    for lo in (31, 62, 125, 250, 500, 1000, 2000, 4000, 8000):
        m = (F >= lo) & (F < lo * 2)
        muc_a = db(pa[m].sum() / pa.sum())
        dong.append(f'{lo}:{db(pb[m].sum()) - db(pa[m].sum()):+.1f}({muc_a:.0f})')
    print('  quãng tám Hz: lệch dB (phần của bản A, dB) ' + ' '.join(dong))
