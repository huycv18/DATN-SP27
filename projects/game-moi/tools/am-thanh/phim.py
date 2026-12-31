"""GD-207: bốn tiếng của phim mở đầu còn thiếu, tổng hợp số, không dùng mẫu âm nào.

Chạy ở projects/game-moi:  python -X utf8 tools/am-thanh/phim.py  rồi  nen.mjs phimam  (ra greybox-web/am-thanh/phim-am.json).
"""
from pathlib import Path

import numpy as np
from scipy.io import wavfile

from dsp import SR, bao, can, dat, dinh_that, hat, loc, mau, nhieu_ve, phong, troi, truc, vang
from nhac import dan_phim, hz, vuot

RA = Path(__file__).resolve().parents[2] / 'am-thanh' / 'goc' / 'phim'


def phim_dan(ten, dai, not_, to):
    """Một nhạc cụ duy nhất (phím điện ấm). not_: [(giây, nốt MIDI, giữ, mạnh)]."""
    r = hat(ten)
    x = np.zeros(mau(dai))
    for luc, m, giu, manh in not_:
        dat(x, dan_phim(hz(m), giu, manh), luc)
    x = vang(x, phong(r, 1.8, 60, 2500), 0.25)
    return vuot(can(x, to), 0.01, 0.8)


def mus_1(ten):
    return phim_dan(ten, 7.0, [(0.05, 48, 3.0, .5), (0.7, 55, 2.6, .4), (1.45, 64, 2.2, .45), (2.45, 62, 1.8, .4),
                               (3.4, 45, 2.6, .5), (4.1, 52, 2.0, .4), (4.8, 60, 1.6, .45)], -24)


def mus_2(ten):
    hop = lambda luc, ds, giu, manh: [(luc + 0.03 * i, m, giu, manh) for i, m in enumerate(ds)]
    x = phim_dan(ten, 7.0, hop(0.0, [41, 48, 57], 2.4, .45) + [(1.0, 64, 1.4, .55), (1.8, 67, 1.0, .6)]
                 + hop(2.5, [43, 50, 59], 2.0, .7) + [(3.2, 62, 1.6, .75), (3.6, 67, 1.6, .8)] + hop(4.1, [48, 55, 64, 72], 1.8, .95), -21)
    return x * bao(len(x), [(0, .45), (4.1, 1), (7, 1)])  # dâng dần


def u_tai(ten):
    n = mau(4.5)
    t = truc(n)
    y = np.sin(2 * np.pi * 3950 * t) + 0.6 * np.sin(2 * np.pi * 4013 * t) + 0.15 * np.sin(2 * np.pi * 7900 * t)
    y *= bao(n, [(0, .001), (0.2, 1), (1.0, .7), (2.8, .2), (4.5, .001)])
    return vuot(can(y, -26), 0.02, 0.3)


def day_sac(ten):
    r = hat(ten)
    n = mau(4.25)
    nen = loc(r.standard_normal(n), 'band', [70, 2200])
    nen *= 1 + 0.25 * troi(r, n, 25, False)
    # chạy đều 1,2 giây rồi sặc: từng cục ngắn dần, thưa dần
    diem = [(0, .001), (0.08, 1), (1.2, .8)]
    for luc, dai, muc in [(1.45, .28, .9), (1.95, .2, .7), (2.55, .16, .65), (3.25, .1, .5), (3.95, .07, .35)]:
        diem += [(luc - .14, .02), (luc, muc), (luc + dai, muc * .5), (luc + dai + .1, .02)]
    y = nen * bao(n, diem + [(4.25, .001)])
    return vuot(can(y, -20), 0.01, 0.05)


def gio(ten):
    r = hat(ten)
    n = mau(3.3)
    tam = lambda t: 2600 + 500 * np.sin(2 * np.pi * 0.31 * t) + 180 * np.sin(2 * np.pi * 0.83 * t)
    y = nhieu_ve(r, n, lambda t, f: np.exp(-0.5 * ((f - tam(t)) / 70) ** 2) + 0.35 * np.exp(-0.5 * ((f - 1.52 * tam(t)) / 90) ** 2))
    y *= bao(len(y), [(0, .001), (0.7, 1), (1.6, .5), (2.3, .8), (3.3, .001)])
    return vuot(can(y, -30), 0.05, 0.3)


BANG = {'MUS_Phim_1': mus_1, 'MUS_Phim_2': mus_2, 'SFX_Phim_U_Tai': u_tai, 'SFX_Phim_Day_Sac': day_sac, 'SFX_Phim_Gio': gio}

if __name__ == '__main__':
    RA.mkdir(parents=True, exist_ok=True)
    for ten, ham in BANG.items():
        x = ham(ten)
        d = dinh_that(x)
        assert d < -1, f'{ten} đỉnh {d:.1f} dBFS'
        wavfile.write(RA / f'{ten}.wav', SR, (x * 32767).astype(np.int16))
        print(f'{ten}  {len(x) / SR:.2f} giây  đỉnh {d:.1f} dBFS')
