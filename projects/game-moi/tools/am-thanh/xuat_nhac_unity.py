"""Xuất nhạc cho gói bàn giao Unity (GD-141): từng lớp WAV lặp liền, câu nhấn, nốt mẫu. Gọi từ xuat-unity.mjs.

    python -X utf8 tools/am-thanh/xuat_nhac_unity.py <thư mục ra> < cau-nhan.json

Lớp nhạc dựng bằng nhac.py, tiếng vang gốc của bản A (dsp.phong), không lấy từ bản web. In ra stdout bảng file đã ghi (JSON).
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

import nhac
from dsp import SR, dat, hat, loc

RA = Path(sys.argv[1])
CAU = json.load(sys.stdin)
BANG = []

# ---- Giữ lại tiếng từng nốt và đáp ứng vang khi nhac.py dựng bài, để tách lớp mà cộng lại vẫn đúng bản A ----
IR = []
_dat, _phong, _xong = nhac.Ban.dat, nhac.phong, nhac.Ban.xong


def dat_giu(self, x, *a, **k):
    _dat(self, x, *a, **k)
    self.__dict__.setdefault('tieng', []).append(x.astype(np.float32))  # giữ 32 bit cho nhẹ bộ nhớ


def phong_giu(*a, **k):
    IR.append(_phong(*a, **k))
    return IR[-1]


def xong_giu(self, *a, **k):
    IR.clear()
    y = _xong(self, *a, **k)
    self.irs = list(IR)
    return y


nhac.Ban.dat, nhac.phong, nhac.Ban.xong = dat_giu, phong_giu, xong_giu


def tron(dich, x, t, muc, ben, vong):
    for i, k in enumerate((np.sqrt((1 - ben) / 2), np.sqrt((1 + ben) / 2))):
        dat(dich[:, i], x, t, muc * k * 1.414, vong)


def lop(ban, chon=lambda e: True, loc_hz=None):
    kho, gui = np.zeros((ban.n, 2)), np.zeros(ban.n)
    for x, e in zip(ban.tieng, ban.not_):
        if chon(e):
            t, _, muc, ben, vang = e[:5]
            tron(kho, x, t, muc, ben, True)
            dat(gui, x, t, muc * vang, True)
    if loc_hz:  # lọc trên hai vòng rồi lấy vòng sau, mối nối vẫn liền
        kho = np.stack([loc(np.tile(kho[:, i], 2), 'low', loc_hz, 2)[ban.n:] for i in range(2)], axis=1)
    for i in range(2):
        kho[:, i] += np.fft.irfft(np.fft.rfft(gui) * np.fft.rfft(ban.irs[i], ban.n), ban.n)
    g = 1 / (1 + (32 / np.maximum(np.fft.rfftfreq(ban.n, 1 / SR), 1)) ** 4)  # như Ban.xong
    return np.fft.irfft(np.fft.rfft(kho, axis=0) * g[:, None], ban.n, axis=0)


def ghi(thu_muc, ten, x, **them):
    assert np.abs(x).max() < 1, (ten, np.abs(x).max())
    (RA / thu_muc).mkdir(parents=True, exist_ok=True)
    with wave.open(str(RA / thu_muc / f'{ten}.wav'), 'wb') as w:
        w.setnchannels(1 if x.ndim == 1 else 2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
    BANG.append({'thuMuc': thu_muc, 'ten': ten, 'giay': round(len(x) / SR, 3), **them})


def choi(r, cu, ts):
    """Một nốt [..., nhạc cụ, ...tham số] thành tiếng, đúng nhạc cụ của nhac.py."""
    ham = {'phim': nhac.dan_phim, 'moc': nhac.moc, 'bass': nhac.bass, 'sao': nhac.huyt, 'chuong': nhac.chuong,
           'men': nhac.men, 'trong': nhac.trong_cham, 'xat': nhac.xat}[cu]
    return ham(r, *ts) if cu in ('sao', 'men', 'xat') else ham(*ts)


# ---- Lớp nhạc: từng bài một, lớp nào xong ghi ngay, xong bài thì nhả tiếng từng nốt ----
tram = nhac.tram_a()
he_tram = nhac.he_muc([tram], -20)
B = nhac.CAC_BAN['tram-a']


def lop_phim(e):  # nốt 2 và 4 của mỗi hợp âm chỉ chơi khi trạm đủ dàn (như nhac.py)
    return 'phimDu' if round(e[3], 2) in (-0.2, 0.1) else 'phim'


ten_lop = lambda e: lop_phim(e) if e[1] == 'phim' else 'xat' if e[1] == 'trong' else e[1]
tong = 0
for k in ('phim', 'phimDu', 'bass', 'moc', 'sao', 'xat'):
    y = lop(B, lambda e: ten_lop(e) == k) * he_tram
    tong = tong + y
    ghi('Nhac/Lop', f'BGM_Station_{k}', y, bai='tram', lop=k)
assert np.abs(tong - tram * he_tram).max() < 1e-5, 'sáu lớp trạm cộng lại phải ra đúng bản A'
del tong, tram
B.tieng.clear()

ngoai = nhac.khoang_a()
he_ngoai = nhac.he_muc(ngoai, -23)
gan, giua, xa = (nhac.CAC_BAN[f'khoang-a-{k}'] for k in ('gan', 'giua', 'xa'))
nen, chude = lop(gan, lambda e: e[1] == 'men'), lop(gan, lambda e: e[1] != 'men')
assert np.abs(nen + chude - ngoai[0]).max() < 1e-5
for k, y in (('nen', nen), ('chude', chude), ('giua', ngoai[1]), ('xa', ngoai[2])):
    ghi('Nhac/Lop', f'BGM_Wake_{k}', y * he_ngoai, bai='ngoai', lop=k)
del nen, chude, ngoai, y
for ban in (gan, giua, xa):
    ban.tieng.clear()
for k, ds in nhac.lop_them().items():  # Nhà và Nguy hiểm: chỉ game có, dựng bằng cùng nhạc cụ và tiếng vang ngoài không gian
    b = nhac.Ban(k, 72, 72)
    for t, cu, muc, ben, vang, *ts in ds:
        b.dat(choi(b.r, cu, ts), t, muc, ben, vang, lech=0)
    b.xong(5.5, 160, 2500)
    ghi('Nhac/Lop', f'BGM_Wake_{k}', lop(b, loc_hz=1600 if k == 'nha' else None) * he_ngoai, bai='ngoai', lop=k)
    b.tieng.clear()

# ---- Câu nhấn: khô, không vang, đúng như game phát ----
r = hat('cau-nhan')
for ten, ds in CAU.items():
    for i, cau in enumerate(ds):
        tieng = [(e, choi(r, e[1], e[5:])) for e in cau]
        out = np.zeros((max(int(e[0] * SR) + len(x) for e, x in tieng) + 64, 2))
        for e, x in tieng:
            tron(out, x, e[0], e[2], e[3], False)
        ghi('Nhac/Cau-nhan', f'CAU_{ten.replace(":", "-")}_{i + 1}', out, cau=ten)

# ---- Nốt mẫu cho ai muốn chơi từ nốt: mỗi nhạc cụ, mỗi cao độ một file, lấy tiếng dài nhất, lực 1 ----
midi = lambda f: int(round(69 + 12 * np.log2(f / 440)))
mau_ = {}
for ban in (B, gan, giua, xa, *(nhac.CAC_BAN[k] for k in ('nha', 'nguyhiem'))):
    for e in ban.not_:
        cu, ts = e[1], list(e[5:])
        if cu == 'xat':
            khoa, dai = f'xat_{int(ts[1])}-{int(ts[2])}_{int(round(ts[0] * 100))}', ts[0]
            ts[3] = 1.0
        else:
            khoa = f'{cu}_{midi(ts[0])}' + (f'_{int(ts[3])}' if cu == 'men' else '')
            dai = ts[1] if cu in ('phim', 'bass', 'sao', 'men') else ts[2]
            ts[2 if cu in ('phim', 'bass', 'sao', 'men') else 1] = 1.0
        if khoa not in mau_ or dai > mau_[khoa][0]:
            mau_[khoa] = (dai, cu, ts)
for khoa, (_, cu, ts) in sorted(mau_.items()):
    x = choi(hat(khoa), cu, ts)
    ghi('Nhac/Not-mau', khoa, x / max(1, np.abs(x).max() / 0.98))

json.dump(BANG, sys.stdout)
