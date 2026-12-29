"""GD-138: hai bài nhạc nền để Lead nghe chọn, mỗi bài hai bản. Chưa vào game.

Đứng ở projects/game-moi:  python tools/am-thanh/nhac.py
rồi  ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/nen.mjs nhac  và  tools/am-thanh/trang-nhac.mjs
Chỉ numpy và scipy, không đọc mẫu âm nào. Mọi nốt đuôi quay về đầu nên bản nào cũng lặp liền.
"""
import inspect
import json
import wave
from pathlib import Path

import numpy as np
from scipy.signal import lfilter

from dsp import SR, BUOC, hat, mau, truc, loc, dat, phong, trong_so_k, duong, sin_theo

RA = Path(__file__).resolve().parents[2] / 'am-thanh' / 'goc' / 'nhac'


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def vuot(y, vao=0.004, ra=0.05):
    a, b = min(len(y), mau(vao)), min(len(y), mau(ra))
    y[:a] *= np.linspace(0, 1, a)
    y[-b:] *= np.cos(np.linspace(0, np.pi / 2, b)) ** 2
    return y


# ---- Sổ nốt cho game tự chơi (GD-140) ----
# Mỗi nhạc cụ ghi lại lời gọi gần nhất, Ban.dat chép nó kèm giờ và mức. Game dựng lại nhạc cụ bằng Web Audio (src/am-thanh/nhac-may.mjs).

CUOI = None
CAC_BAN = {}
GOC_TEP = Path(__file__).resolve().parents[2]


def ghi_not(ten):
    def boc(ham):
        def goi(*a, **kw):
            global CUOI
            thamso = [v for v in a if not isinstance(v, np.random.Generator)]
            thamso += [v.default for v in list(inspect.signature(ham).parameters.values())[len(a):]]
            CUOI = (ten, thamso)
            return ham(*a, **kw)
        return goi
    return boc


def xuat_not(he):
    """Hai bài bản A thành một mô-đun JS. he: hệ số mức của từng bài, như khi ghi WAV."""
    tron = lambda v: round(float(v), 4)

    def bai(ten_ban, lop_cua):
        lop = {}
        for k in ten_ban:
            for e in CAC_BAN[k].not_:
                lop.setdefault(lop_cua(k, e), []).append([tron(e[0]), e[1], *map(tron, e[2:])])
        b = CAC_BAN[ten_ban[0]]
        for ds in lop.values():
            ds.sort(key=lambda e: e[0])
        return {'dai': b.n / SR, 'vang': b.thong_so_vang, 'lop': lop}

    def lop_tram(k, e):
        if e[1] == 'phim':  # nốt thứ 2 và 4 của mỗi hợp âm (lệch phải -0.2 và 0.1) chỉ chơi khi trạm đủ dàn
            return 'phimDu' if round(e[3], 2) in (-0.2, 0.1) else 'phim'
        return 'xat' if e[1] == 'trong' else e[1]

    so = {'tram': bai(['tram-a'], lop_tram),
          'ngoai': bai(['khoang-a-gan', 'khoang-a-giua', 'khoang-a-xa'], lambda k, e: ('nen' if e[1] == 'men' else 'chude') if k.endswith('gan') else k.rsplit('-', 1)[1])}
    so['ngoai']['lop'].update(lop_them())
    dai, som, sang = so['ngoai']['vang']  # vòng trễ cho đuôi ngắn hơn dsp.phong, kéo thêm 12% và cho trễ dao động 0,8 ms
    so['ngoai']['vang'] = [round(dai * 1.12, 2), som, sang, 0.8]
    so['ngoai']['loc'] = {'nha': 1600}  # lớp Nhà nghe như vọng từ trong trạm ra
    so['tram']['muc'], so['ngoai']['muc'] = tron(he['BGM_Station_Day_A']), tron(he['BGM_Wake_Near_A'])
    for ten, (ham, dich) in CHANG_3.items():
        lop = ham()
        b = next(iter(lop.values()))[0]
        tong = sum(x for _, x in lop.values())
        so[ten] = {'dai': b.n / SR, 'vang': b.thong_so_vang, 'muc': tron(he_muc([tong], dich)),
                   'lop': {t: sorted(([tron(e[0]), e[1], *map(tron, e[2:])] for e in ban.not_), key=lambda e: e[0]) for t, (ban, _) in lop.items()}}
        print(f'{ten}: {b.n / SR:.1f} s, ' + ', '.join(f'{t} {len(v)} nốt' for t, v in so[ten]['lop'].items()) + f", mức {so[ten]['muc']}")
    ma = '// Sinh bởi tools/am-thanh/nhac.py, đừng sửa tay. Một nốt: [giây, nhạc cụ, mức, lệch trái phải, gửi vang, ...tham số của nhạc cụ].\n'
    ma += 'export default ' + json.dumps(so, separators=(',', ':')) + ';\n'
    (GOC_TEP / 'greybox-web' / 'src' / 'am-thanh' / 'nhac-a.mjs').write_text(ma, encoding='utf-8', newline='\n')


def lop_them():
    """Hai lớp chỉ có trong game (am-nhac.md 2.2), không nằm trong WAV: Nhà và Nguy hiểm. Cùng vòng 72 giây của bài ngoài."""
    nha, nguy = [], []
    for k in range(6):  # phím điện của trạm chơi chủ đề Rê La Mi Đô, mỗi lần một dáng
        dau = k * 12 + 1.0
        for i, m in enumerate([[62, 69, 64, 60], [62, 69, 64, 72], [74, 69, 64, 60]][k % 3]):
            nha.append([dau + i * 1.5 + (0.25 if i == 3 else 0), 'phim', 0.12, 0.1 * (i - 1.5), 0.5, round(hz(m), 4), 2.2, 0.7])
        for j, m in enumerate([50, 57]):
            nha.append([dau + 0.02 * j, 'phim', 0.07, -0.2, 0.5, round(hz(m), 4), 5.5, 0.45])
    for p in range(72):  # trống trầm dồn hai cú một giây, dây căng chỏi nửa cung
        nguy.append([float(p), 'trong', 0.3, 0.0, 0.15, 55.0, 0.9, 0.16])
        nguy.append([p + 0.375, 'trong', 0.2, 0.0, 0.15, 52.0, 0.7, 0.12])
    for i, p in enumerate(range(0, 72, 4)):
        for m, ben in [(50, -0.5), (51 if i % 2 else 57, 0.5)]:
            nguy.append([float(p), 'men', 0.07, ben, 0.25, round(hz(m), 4), 4.0, 0.8, 1500.0, 0.8, 1.0])
    return {'nha': sorted(nha, key=lambda e: e[0]), 'nguyhiem': sorted(nguy, key=lambda e: e[0])}


# ---- Nhạc cụ ----

@ghi_not('phim')
def dan_phim(f, dai, luc):
    """Phím điện ấm kiểu Rhodes: FM một cặp, thêm tiếng gõ thanh kim loại."""
    n = mau(dai + 0.35)
    t = truc(n)
    chi_so = 1.4 * luc * np.exp(-t / 0.45) + 0.22
    y = np.sin(2 * np.pi * f * t + chi_so * np.sin(2 * np.pi * f * 1.001 * t))
    y += 0.10 * luc * np.sin(2 * np.pi * f * 4.02 * t) * np.exp(-t / 0.07)
    y *= np.exp(-t / (2.4 * (220 / f) ** 0.35))
    y[mau(dai):] *= np.exp(-(t[mau(dai):] - dai) / 0.09)
    return vuot(y, 0.006) * luc


@ghi_not('moc')
def moc(f, luc, tat=0.55):
    """Mõ gỗ kiểu marimba."""
    n = mau(tat * 4)
    t = truc(n)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / tat)
    y += 0.30 * luc * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / 0.08)
    y += 0.08 * luc * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / 0.025)
    return vuot(y, 0.003) * luc


@ghi_not('gay')
def day_gay(r, f, dai, luc, sang=0.5):
    """Dây gảy (Karplus-Strong). sang: 0 là đục, 1 là gắt."""
    n = mau(dai)
    N = int(round(SR / f - 0.5))
    x = np.zeros(n)
    moi = r.uniform(-1, 1, N)
    x[:N] = loc(moi, 'low', 800 + 7000 * sang * luc, 1)
    a = np.zeros(N + 2)
    a[0], a[N], a[N + 1] = 1, -0.498, -0.498
    y = lfilter([1], a, x)
    y -= y.mean()
    return vuot(y / (np.abs(y).max() + 1e-9), 0.002, 0.08) * luc


@ghi_not('bass')
def bass(f, dai, luc):
    n = mau(dai + 0.15)
    t = truc(n)
    y = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.25) + 0.12 * np.sin(6 * np.pi * f * t) * np.exp(-t / 0.12)
    y *= np.exp(-t / 1.1)
    y[mau(dai):] *= np.exp(-(t[mau(dai):] - dai) / 0.04)
    return vuot(y, 0.012) * luc


@ghi_not('sao')
def huyt(r, f, dai, luc):
    """Tiếng sáo đất, hơi run, có chút hơi thổi."""
    n = mau(dai + 0.12)
    t = truc(n)
    rung = 1 + 0.008 * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - 0.18) / 0.3, 0, 1)
    truot = 1 - 0.025 * np.exp(-t / 0.035)
    y = sin_theo(f * rung * truot) + 0.09 * sin_theo(2 * f * rung * truot)
    y += 0.05 * loc(r.standard_normal(n), 'bandpass', [f * 0.9, f * 1.1])
    y[mau(dai):] *= np.linspace(1, 0, n - mau(dai))
    return vuot(y, 0.05) * luc


@ghi_not('chuong')
def chuong(f, luc, tat=2.6):
    """Thủy tinh ngân xa."""
    n = mau(tat * 3.5)
    t = truc(n)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / tat)
    y += 0.35 * np.sin(2 * np.pi * f * 2.756 * t) * np.exp(-t / (tat * 0.35))
    y += 0.12 * np.sin(2 * np.pi * f * 5.404 * t) * np.exp(-t / (tat * 0.12))
    y += 0.5 * np.sin(2 * np.pi * f * 1.0028 * t) * np.exp(-t / tat)  # hai tần số sát nhau thì ngân phập phồng
    return vuot(y / 1.8, 0.008, 0.3) * luc


@ghi_not('men')
def men(r, f, dai, luc, sang=1100, vao=2.0, ra=2.5):
    """Nền dây ngân: ba răng cưa lệch nhau, lọc bớt chói."""
    n = mau(dai + ra)
    t = truc(n)
    y = np.zeros(n)
    for lech in (-0.006, 0.0, 0.0071):
        p = f * (1 + lech) * t + r.uniform(0, 1)
        y += sum(np.sin(2 * np.pi * k * p) / k for k in range(1, max(2, min(14, int(sang * 2.5 / f)))))
    y = loc(y, 'low', sang, 2)
    bao = np.clip(t / vao, 0, 1) ** 1.5 * np.clip((dai + ra - t) / ra, 0, 1) ** 1.5
    return y * bao * luc / 3


@ghi_not('trong')
def trong_cham(f, luc, tat=0.22):
    n = mau(tat * 5)
    t = truc(n)
    y = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.2 * np.exp(-t / 0.025))) / SR) * np.exp(-t / tat)
    return vuot(y, 0.003) * luc


@ghi_not('xat')
def xat(r, dai, lo, hi, luc, vao=0.01):
    """Chổi quét, sỏi lắc: nhiễu cắt dải."""
    n = mau(dai)
    t = truc(n)
    y = loc(r.standard_normal(n), 'bandpass', [lo, hi])
    y *= np.clip(t / vao, 0, 1) * np.exp(-np.maximum(t - vao, 0) / (dai / 3.5))
    return vuot(y / 3, 0.002, 0.01) * luc


# ---- Bàn trộn ----

class Ban:
    """Một đoạn lặp: đặt nốt theo phách, có đường gửi vang chung."""

    def __init__(self, ten, giay, phach):
        self.n = int(np.ceil(giay * SR / BUOC)) * BUOC
        self.phach = self.n / SR / phach  # giây một phách
        self.kho = np.zeros((self.n, 2))
        self.gui = np.zeros(self.n)
        self.r = hat(ten)
        self.not_ = []
        CAC_BAN[ten] = self

    def dat(self, x, phach, muc=1.0, ben=0.0, vang=0.15, lech=0.007):
        luc = phach * self.phach + self.r.normal(0, lech)
        self.not_.append([luc % (self.n / SR), CUOI[0], muc, ben, vang, *CUOI[1]])
        for i, k in enumerate((np.sqrt((1 - ben) / 2), np.sqrt((1 + ben) / 2))):
            dat(self.kho[:, i], x, luc % (self.n / SR), muc * k * 1.414, True)
        dat(self.gui, x, luc % (self.n / SR), muc * vang, True)

    def xong(self, dai, som, sang, uot=1.0):
        self.thong_so_vang = [dai, som, sang]
        y = self.kho.copy()
        for i in range(2):
            ir = phong(self.r, dai, som, sang)
            y[:, i] += uot * np.fft.irfft(np.fft.rfft(self.gui) * np.fft.rfft(ir, self.n), self.n)
        F = np.maximum(np.fft.rfftfreq(self.n, 1 / SR), 1)
        g = 1 / (1 + (32 / F) ** 4)  # bỏ rung dưới 32 Hz, loa nhỏ không phát được
        return np.fft.irfft(np.fft.rfft(y, axis=0) * g[:, None], self.n, axis=0)


# ---- Trạm ban ngày, bản A: phím điện, mõ gỗ, chổi quét, đung đưa ----

def tram_a():
    O = {'F': [53, 57, 60, 64], 'Dm': [50, 57, 60, 65], 'Gm': [50, 55, 58, 65], 'C': [52, 58, 62, 64],
         'Bb': [50, 57, 58, 65], 'Am': [52, 55, 60, 64], 'Bbm': [49, 53, 55, 62], 'D7': [54, 57, 60, 63]}
    GOC = {'F': 41, 'Dm': 38, 'Gm': 43, 'C': 36, 'Bb': 46, 'Am': 45, 'Bbm': 46, 'D7': 38}
    nhip = ['F', 'Dm', 'Gm', 'C'] + ['F', 'Dm', 'Bb', 'C'] + ['F', 'Dm', 'Gm', 'C'] + ['Bb', 'Am', 'Gm', 'C'] + ['Bb', 'Bbm', 'Am', 'D7'] + ['Gm', 'C', 'F', 'C']
    B = Ban('tram-a', len(nhip) * 4 * 60 / 84, len(nhip) * 4)
    r = B.r
    le = 2 / 3  # nốt móc thứ hai rơi muộn: đung đưa
    for i, ten in enumerate(nhip):
        dau = i * 4
        kieu = [[(0, 1.6, 0.8), (1 + le, 0.5, 0.55)], [(0, 0.9, 0.7), (2 + le, 1.2, 0.6)], [(le, 1.4, 0.65), (3, 0.6, 0.45)], [(0, 3.0, 0.75)]][(i * 3 + i // 4) % 4]
        for p, d, luc in kieu:
            for j, m in enumerate(O[ten]):
                B.dat(dan_phim(hz(m), d * B.phach, luc * r.uniform(0.85, 1)), dau + p + j * 0.015, 0.16, -0.35 + 0.15 * j, 0.2)
        goc = GOC[ten]
        B.dat(bass(hz(goc), 1.4 * B.phach, 0.9), dau, 0.24, 0, 0.03)
        B.dat(bass(hz(goc + 7), 0.9 * B.phach, 0.7), dau + 2, 0.2, 0, 0.03)
        if i % 2 == 1:
            sau = GOC[nhip[(i + 1) % len(nhip)]]
            B.dat(bass(hz(sau - 1), 0.3 * B.phach, 0.6), dau + 3 + le, 0.19, 0, 0.03)
        for p in range(4):
            B.dat(xat(r, 0.55 * B.phach, 1800, 6500, 0.6, 0.25 * B.phach), dau + p, 0.07, 0.25, 0.1)
            B.dat(xat(r, 0.07, 6000, 12000, r.uniform(0.5, 0.9)), dau + p + le, 0.05, 0.45, 0.05)
        for p in (1, 3):
            B.dat(xat(r, 0.16, 1200, 5000, r.uniform(0.75, 1)), dau + p, 0.12, -0.1, 0.2)
        B.dat(trong_cham(52, 0.8, 0.12), dau, 0.08, 0, 0.02)
    # Giai điệu: (ô, phách, nốt, ngân). Câu A hỏi, câu A' đáp, đoạn B đi lên rồi chùng xuống, câu cuối bỏ lửng cho vòng lại.
    cau_a = [(0, 0, 69, .5), (0, le, 72, .5), (0, 1 + le, 76, 1), (0, 3, 74, .5), (1, 0, 72, 1.5), (1, 2 + le, 69, .4), (2, 0, 70, .5), (2, le, 74, .5), (2, 1 + le, 77, .8), (2, 3, 74, .5), (3, 0, 76, .3), (3, .25, 75, .1), (3, .34, 76, 1.2), (3, 2 + le, 72, .4)]
    cau_a2 = [(4, 0, 69, .5), (4, le, 72, .5), (4, 1 + le, 76, 1), (4, 3, 77, .5), (5, 0, 81, 1.5), (5, 2, 77, .4), (5, 2 + le, 74, .4), (6, 0, 74, .5), (6, le, 77, .5), (6, 1 + le, 81, .8), (7, 0, 79, 1.2), (7, 2 + le, 76, .3), (7, 3, 72, .8)]
    cau_b = [(0, 1, 77, .3), (0, 1 + le, 74, .3), (0, 2, 70, 1.5), (1, 1, 76, .3), (1, 1 + le, 72, .3), (1, 2, 69, 1.5), (2, 0, 74, .5), (2, le, 75, .2), (2, 1, 77, .5), (2, 2, 74, 1), (3, 0, 76, 2), (4, 0, 77, .5), (4, le, 81, .5), (4, 1 + le, 82, 1), (5, 0, 80, 1.8), (5, 3, 77, .4), (6, 0, 79, .5), (6, 1, 76, .5), (6, 2, 72, .5), (6, 3, 75, .5), (7, 0, 74, 1.5)]
    for o0, cau in [(0, cau_a), (0, cau_a2), (8, cau_a), (12, cau_b)]:
        for o, p, m, d in cau:
            B.dat(moc(hz(m), r.uniform(0.7, 1), 0.25 + 0.3 * d), (o0 + o) * 4 + p, 0.2, 0.3, 0.3)
    for o, p, m, d in [(20, 0, 70, 1.5), (20, 2, 74, 1), (21, 0, 76, .5), (21, le, 77, .5), (21, 1 + le, 79, 2), (22, 0, 81, 2.5), (23, 2, 72, .4), (23, 2 + le, 74, .4), (23, 3, 76, .4)]:
        B.dat(huyt(r, hz(m), d * B.phach, 0.8), o * 4 + p, 0.085, -0.2, 0.3)
    return B.xong(1.1, 45, 3500)


# ---- Trạm ban ngày, bản B: nhịp ba, đàn dây gảy và hộp nhạc, như một tiệm nhỏ ----

def tram_b():
    O = {'G': (43, [59, 62, 67]), 'Em': (40, [59, 64, 67]), 'C': (48, [60, 64, 67]), 'D': (50, [57, 62, 66]),
         'Am': (45, [57, 60, 64]), 'Bm': (47, [59, 62, 66]), 'D7': (50, [57, 60, 66])}
    nhip = 'G Em C D G Em Am D C D Bm Em C Am D7 D7 G Em C D G Bm C D C D Bm Em Am D7 G D7'.split()
    B = Ban('tram-b', len(nhip) * 3 * 60 / 96, len(nhip) * 3)
    r = B.r
    for i, ten in enumerate(nhip):
        goc, hop = O[ten]
        dau = i * 3
        B.dat(day_gay(r, hz(goc), 1.6, 0.9, 0.2), dau, 0.34, -0.15, 0.1)
        for p, nhom in [(1, hop[:2]), (2, hop[1:])]:
            for j, m in enumerate(nhom):
                B.dat(day_gay(r, hz(m), 0.9, r.uniform(0.55, 0.8), 0.45), dau + p + j * 0.035, 0.13, -0.4 + 0.1 * j, 0.15)
        if i % 4 == 3:
            B.dat(day_gay(r, hz(goc + 7), 0.8, 0.7, 0.2), dau + 2.5, 0.26, -0.15, 0.1)
        if i % 2 == 1:
            B.dat(go_go(1150), dau + 2, 0.07, 0.5, 0.2)
        B.dat(xat(r, 0.08, 5000, 10000, 0.6), dau + 1.5, 0.045, -0.5, 0.05)
    hop_nhac = [(0, 0, 74, 1), (0, 1, 79, 1), (0, 2, 83, 1), (1, 0, 81, 2), (1, 2, 79, 1), (2, 0, 76, 1), (2, 1, 79, 1), (2, 2, 84, 1), (3, 0, 81, 3),
                (4, 0, 74, 1), (4, 1, 79, 1), (4, 2, 83, 1), (5, 0, 86, 2), (5, 2, 83, 1), (6, 0, 84, 1), (6, 1, 81, 1), (6, 2, 76, 1), (7, 0, 78, 2), (7, 2.5, 76, .5)]
    for o0 in (0, 16):
        for o, p, m, d in hop_nhac:
            B.dat(chuong(hz(m), r.uniform(0.7, 0.95), 0.35 + 0.15 * d), (o0 + o) * 3 + p, 0.14, 0.3, 0.3)
    sao = [(0, 0, 76, 2), (0, 2, 79, 1), (1, 0, 78, 1.5), (1, 1.5, 76, .5), (1, 2, 74, 1), (2, 0, 74, 1), (2, 1, 78, 1), (2, 2, 83, 1), (3, 0, 79, 2.5),
           (4, 0, 76, .5), (4, .5, 79, .5), (4, 1, 84, 1.5), (5, 0, 81, 1.5), (5, 2, 76, 1), (6, 0, 78, 1), (6, 1, 81, 1), (6, 2, 84, .5), (6, 2.5, 83, .5), (7, 0, 81, 1.5)]
    for o0 in (8, 24):
        for o, p, m, d in sao:
            if o0 + o < 30:
                B.dat(huyt(r, hz(m - 12), d * B.phach * 0.92, 0.9), (o0 + o) * 3 + p, 0.12, -0.1, 0.3)
    for o, p, m, d in [(30, 0, 79, 1), (30, 1, 74, 1), (30, 2, 71, 1), (31, 0, 69, 1), (31, 1, 72, 1), (31, 2, 74, 1)]:
        B.dat(chuong(hz(m), 0.8, 0.5), o * 3 + p, 0.14, 0.3, 0.3)
    return B.xong(0.9, 30, 4500)


def go_go(f):
    n = mau(0.12)
    t = truc(n)
    return vuot((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t / 0.02), 0.001)


# ---- Ngoài không gian, bản A: nền dây thưa và rộng, chuông thủy tinh ----

def khoang_a():
    giay = 72
    gan, giua, xa = (Ban(f'khoang-a-{k}', giay, giay) for k in ('gan', 'giua', 'xa'))  # một phách là một giây
    hop = [[50, 57, 64], [46, 53, 64], [43, 50, 57], [45, 52, 59], [46, 57, 62], [45, 55, 62]]
    for i, ds in enumerate(hop):
        for j, m in enumerate(ds):
            gan.dat(men(gan.r, hz(m), 10.5, 0.8, 900, 4.0, 4.5), i * 12 - 2 + j * 0.7, 0.07, (-0.6, 0.55, 0.0)[j], 0.35)
        gan.dat(men(gan.r, hz(ds[0] - 12), 11, 0.8, 260, 3.0, 4.0), i * 12 - 1.5, 0.17, 0, 0.1)
    # Chủ đề bốn nốt Rê La Mi Đô, mỗi lần trở lại một khác, giữa hai lần là khoảng trống.
    for p, m, luc in [(3, 74, .8), (4.6, 81, .6), (7.4, 76, .7), (16, 77, .5), (21.5, 69, .6), (23, 74, .5), (27, 84, .35),
                      (33, 74, .8), (34.6, 81, .6), (37.4, 79, .7), (39, 72, .45), (48, 76, .55), (52.5, 81, .4),
                      (57, 74, .7), (58.6, 81, .5), (62, 76, .65), (66.5, 72, .5)]:
        gan.dat(chuong(hz(m), luc, 3.0), p, 0.12, gan.r.uniform(-0.6, 0.6), 0.9, 0.03)
    for p, m in [(12.5, 62), (45, 57), (68, 64)]:
        gan.dat(dan_phim(hz(m), 2.5, 0.6), p, 0.14, -0.25, 0.8, 0.03)
    # Khu Giữa: nhịp rải chậm và một nhịp trầm.
    for i in range(48):
        ds = hop[int(i * 1.5 // 12) % 6]
        m = (ds + [ds[1] + 12])[[0, 2, 1, 3][i % 4]] + 12
        giua.dat(dan_phim(hz(m), 1.1, 0.45 + 0.2 * (i % 4 == 0)), i * 1.5, 0.13, 0.5 if i % 2 else -0.5, 0.7)
    for i in range(18):
        giua.dat(trong_cham(hz(38), 0.8, 0.5), i * 4, 0.16, 0, 0.25)
    # Khu Xa: thủy tinh rít nhẹ ở cao, tim đập chậm, một nốt chỏi nửa cung.
    for i, m in enumerate([86, 87, 93, 86, 92, 87]):
        xa.dat(men(xa.r, hz(m), 10, 0.7, 4200, 5.0, 5.0), i * 12 - 3, 0.022, -0.7 if i % 2 else 0.7, 1.0)
        xa.dat(men(xa.r, hz(39 if i % 2 else 38), 9, 0.8, 650, 4.0, 5.0), i * 12, 0.13, 0, 0.2)
    for i in range(12):
        xa.dat(trong_cham(46, 0.9, 0.18), i * 6 + 1, 0.17, 0, 0.35)
        xa.dat(trong_cham(43, 0.55, 0.18), i * 6 + 1.42, 0.17, 0, 0.35)
    return [b.xong(5.5, 160, 2500) for b in (gan, giua, xa)]


# ---- Ngoài không gian, bản B: đàn gảy lẻ loi, thủy tinh kéo vĩ, tiếng hú rất xa ----

def khoang_b():
    nhip, o = 66, 22  # 22 ô 4/4 = 80 giây
    gan, giua, xa = (Ban(f'khoang-b-{k}', o * 4 * 60 / nhip, o * 4) for k in ('gan', 'giua', 'xa'))
    r = gan.r
    T = gan.n / SR
    t = truc(gan.n)
    for i, (m, chu_ky, muc) in enumerate([(40, 3, 1.0), (47, 4, 0.6), (54, 5, 0.3), (59, 2, 0.22), (66, 7, 0.1)]):
        f = round(hz(m) * T) / T  # số chu kỳ nguyên trong cả đoạn thì vòng lại không hụt
        phap = 0.55 + 0.45 * np.sin(2 * np.pi * chu_ky * t / T + i * 1.7)
        nen = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * (f + 2 / T) * t) + 0.18 * np.sin(2 * np.pi * 2 * f * t)) * phap ** 2
        for k in range(2):
            gan.kho[:, k] += 0.022 * muc * np.roll(nen, k * mau(0.9))
        gan.gui += 0.013 * muc * nen
    # Câu gảy: thưa, lặp lại có biến đổi, nốt cuối câu để ngân.
    cau = [(1, 64, .9), (1.75, 71, .7), (2.5, 74, .8), (4, 76, .6)]
    for p0, doi in [(2, 0), (20, -2), (38, 0), (54, 3), (72, -5)]:
        for p, m, luc in cau:
            moi = m + doi - (1 if doi == 3 and m == 76 else 0)
            gan.dat(day_gay(r, hz(moi), 3.5, luc, 0.55), p0 + p, 0.24, r.uniform(-0.45, 0.45), 0.9, 0.02)
    for p, m in [(12, 59), (14, 66), (31, 62), (48, 57), (64, 64), (66.5, 71), (83, 59)]:
        gan.dat(day_gay(r, hz(m), 3.0, 0.6, 0.35), p, 0.15, r.uniform(-0.5, 0.5), 0.9, 0.02)
    for p, a, b, dai, ben in [(10, 210, 300, 5.5, -0.6), (44, 330, 190, 6.5, 0.6), (75, 180, 250, 5.0, -0.2)]:
        n = mau(dai)
        u = truc(n)
        f = duong(n, [(0, a), (dai * 0.45, b * 1.06), (dai, b * 0.9)]) * (1 + 0.012 * np.sin(2 * np.pi * 4.3 * u))
        hu = (sin_theo(f) + 0.25 * sin_theo(2 * f)) * np.sin(np.pi * u / dai) ** 2
        gan.dat(hu, p, 0.045, ben, 1.6, 0)
    # Khu Giữa: trống khung bịt tay và bass gảy thưa.
    for i in range(o * 2):
        giua.dat(trong_cham(78, 0.85, 0.16), i * 2, 0.19, -0.1, 0.25)
        giua.dat(xat(giua.r, 0.09, 700, 3200, 0.6), i * 2 + 1.5, 0.075, 0.3, 0.3)
        if i % 4 == 3:
            giua.dat(trong_cham(104, 0.6, 0.1), i * 2 + 1, 0.14, 0.2, 0.3)
    for i in range(o):
        goc = [28, 28, 31, 26][(i // 2) % 4]
        giua.dat(day_gay(giua.r, hz(goc + 12), 2.4, 0.9, 0.15), i * 4, 0.26, 0, 0.15)
        giua.dat(day_gay(giua.r, hz(goc + 19), 1.2, 0.6, 0.15), i * 4 + 2.5, 0.2, 0.15, 0.15)
    # Khu Xa: kèn trầm dâng rồi rút, nốt Pha chỏi vào Mi, cồng rất xa.
    for i in range(o // 2):
        m = [40, 41, 40, 43, 40, 41, 38, 40, 41, 40, 39][i]
        xa.dat(men(xa.r, hz(m), 6.0, 0.9, 700, 3.5, 3.0), i * 8, 0.13, -0.3, 0.4)
        xa.dat(men(xa.r, hz(m + 7), 5.0, 0.6, 900, 3.0, 3.0), i * 8 + 1, 0.07, 0.35, 0.5)
    for p in (0, 32, 64):
        xa.dat(chuong(hz(52), 0.9, 4.5), p, 0.12, 0.2, 1.0)
        xa.dat(trong_cham(hz(28), 0.9, 1.0), p, 0.2, 0, 0.5)
    return [b.xong(4.5, 120, 3000) * k for b, k in zip((gan, giua, xa), (1, 0.7, 0.45))]  # hai lớp thêm không được lấn nền


# ---- Bốn bài chặng 3 (GD-140, am-nhac.md 4): chỉ có trong game, không xuất WAV ----
# Mỗi bài trả về {lớp: Ban}. Các lớp của một bài cùng độ dài, chạy song song, game chỉ mở đóng.

def _cac_lop(bai, giay, phach, ten):
    return {t: Ban(f'{bai}-{t}', giay, phach) for t in ten}


def boss():
    """Scrapmaw, 120 nhịp, 8 ô: chủ đề đảo ngược (Rê Sol Đô Mi) ép xuống quãng trầm. Lõi lộ thì đổi sang lớp 'loi'."""
    L = _cac_lop('boss', 16.0, 32, ('nen', 'neo1', 'neo2', 'neo3', 'loi'))
    r = L['nen'].r
    dao = [38, 31, 36, 40]
    for o in range(8):
        dau = o * 4
        for k in range(8):  # trầm đi móc đơn trên Rê, cuối ô nhích nửa cung cho gắt
            L['nen'].dat(bass(hz(39 if k == 7 and o % 2 else 38), 0.22, 0.9 if k % 2 == 0 else 0.55), dau + k / 2, 0.22, 0, 0.05)
        for p in (0, 2):
            L['nen'].dat(trong_cham(46, 0.95, 0.22), dau + p, 0.3, 0, 0.15)
        L['nen'].dat(men(L['nen'].r, hz(dao[o % 4] + 12), 1.8, 0.9, 420, 0.3, 0.6), dau, 0.16, 0, 0.3)
        for p in (1, 3):  # neo 1: trống đáp và chổi gõ
            L['neo1'].dat(trong_cham(62, 0.8, 0.14), dau + p, 0.2, 0.2, 0.2)
        for k in range(8):
            L['neo1'].dat(xat(L['neo1'].r, 0.05, 5000, 9000, 0.9 if k % 2 else 0.6), dau + k / 2 + 0.01, 0.045, 0.35, 0.05)
        for p, i in [(0, 0), (0.75, 1), (1.5, 2), (2.5, 3), (3.25, 0)]:  # neo 2: mõ gỗ lảy chủ đề đảo, lệch phách
            L['neo2'].dat(moc(hz([50, 43, 48, 52][(i + o) % 4]), 0.8, 0.18), dau + p, 0.13, -0.3, 0.2)
        for m, ben in [(50, -0.5), (51, 0.5)]:  # neo 3: dây căng chỏi nửa cung, giật mỗi ô
            L['neo3'].dat(men(L['neo3'].r, hz(m), 0.9, 0.8, 1300, 0.08, 0.7), dau + 2.5, 0.07, ben, 0.3)
        for p in range(4):  # lõi lộ: bốn cú mỗi ô, chủ đề quay xuôi, đi lên
            L['loi'].dat(trong_cham(50, 0.9, 0.16), dau + p, 0.28, 0, 0.1)
        L['loi'].dat(dan_phim(hz([62, 69, 64, 60][o % 4]), 0.9, 0.9), dau, 0.2, 0.15, 0.3)
        L['loi'].dat(dan_phim(hz([62, 69, 64, 60][o % 4] + 12), 0.4, 0.7), dau + 2.5, 0.12, -0.2, 0.3)
        for k in range(16):
            L['loi'].dat(xat(L['loi'].r, 0.04, 3500, 8000, r.uniform(0.5, 0.9)), dau + k / 4, 0.035, -0.3, 0.05)
    return {t: (b, b.xong(1.4, 40, 2200)) for t, b in L.items()}


def cang():
    """Giờ giao thương, 108 nhịp, 16 ô: cùng chủ đề, tươi và đung đưa. Tàu đậu thêm thì thêm lớp, không dồn dập."""
    O = {'F': [53, 57, 60, 64], 'Dm': [50, 57, 60, 65], 'Gm': [50, 55, 58, 65], 'C': [52, 58, 62, 64], 'Bb': [50, 57, 58, 65], 'Am': [52, 55, 60, 64]}
    GOC = {'F': 41, 'Dm': 38, 'Gm': 43, 'C': 36, 'Bb': 46, 'Am': 45}
    nhip = 'F Dm Gm C F Dm Bb C Bb Am Gm C F Dm Gm C'.split()
    L = _cac_lop('cang', 64 * 60 / 108, 64, ('nen', 'tau1', 'tau2', 'tau3'))
    r = L['nen'].r
    le = 2 / 3
    for i, ten in enumerate(nhip):
        dau = i * 4
        for p, luc in [(le, 0.7), (1 + le, 0.55), (2 + le, 0.75), (3 + le, 0.5)]:  # phím điện đánh lệch phách
            for j, m in enumerate(O[ten][1:]):
                L['nen'].dat(dan_phim(hz(m), 0.28, luc * r.uniform(0.85, 1)), dau + p + j * 0.012, 0.13, -0.3 + 0.2 * j, 0.2)
        for p, m in [(0, GOC[ten]), (2, GOC[ten] + 7)]:
            L['nen'].dat(bass(hz(m), 0.45, 0.85), dau + p, 0.22, 0, 0.03)
        for p in (1, 3):
            L['nen'].dat(xat(L['nen'].r, 0.14, 1400, 5500, 0.9), dau + p, 0.1, -0.1, 0.2)
        for p in range(4):  # tàu thứ hai: lắc đều và trống nhỏ
            L['tau2'].dat(xat(L['tau2'].r, 0.06, 6000, 11000, 0.6), dau + p, 0.05, 0.4, 0.05)
            L['tau2'].dat(xat(L['tau2'].r, 0.06, 6000, 11000, 0.9), dau + p + le, 0.05, 0.45, 0.05)
        for p in (0, 2 + le):
            L['tau2'].dat(trong_cham(56, 0.8, 0.14), dau + p, 0.12, 0, 0.05)
    # Tàu đầu tiên: mõ gỗ chơi chủ đề Rê La Mi Đô theo kiểu đung đưa, hỏi rồi đáp.
    cau = [(0, 0, 74), (0, le, 81), (0, 1 + le, 76), (0, 3, 72), (1, le, 74), (1, 2, 77), (2, 0, 74), (2, le, 81), (2, 1 + le, 79), (2, 3, 76), (3, le, 72), (3, 2, 76)]
    for o0 in (0, 4, 8, 12):
        for o, p, m in cau:
            L['tau1'].dat(moc(hz(m + (-2 if o0 == 8 else 0)), r.uniform(0.7, 1), 0.3), (o0 + o) * 4 + p, 0.17, 0.3, 0.3)
    for o, p, m, d in [(1, 0, 69, 2), (3, 0, 72, 2.5), (5, 0, 74, 2), (7, 0, 76, 2), (9, 0, 77, 2), (11, 0, 76, 2.5), (13, 0, 74, 1.5), (13, 2, 77, 1.5), (15, 0, 72, 3)]:
        L['tau3'].dat(huyt(L['tau3'].r, hz(m), d * 60 / 108, 0.8), o * 4 + p, 0.09, -0.25, 0.3)
    return {t: (b, b.xong(1.0, 35, 4000)) for t, b in L.items()}


def cinder():
    """Station Cinder, 60 nhịp: đúng nhạc cụ của trạm Ember nhưng thấp hơn một chút, lệch nhau và thiếu nốt."""
    L = _cac_lop('cinder', 32.0, 32, ('nen', 'phim', 'may'))
    r = L['phim'].r
    lech = lambda m: hz(m - 0.28 + r.uniform(-0.09, 0.09))  # thấp chừng 28 cent, mỗi nốt một kiểu
    for i, m in enumerate([38, 34, 31, 33]):
        L['nen'].dat(men(L['nen'].r, lech(m), 8.0, 0.8, 380, 3.0, 3.5), i * 8, 0.2, 0, 0.3)
        L['nen'].dat(men(L['nen'].r, lech(m + 19), 6.0, 0.6, 700, 3.0, 3.0), i * 8 + 1.5, 0.05, 0.4, 0.5)
    # Chủ đề mất nốt: Rê La Mi (thiếu Đô), rồi Rê _ Mi, hợp âm trạm cụt một chân.
    for p, m, d in [(1, 62, 2.0), (2.6, 69, 1.6), (4.3, 64, 3.5), (11, 62, 2.0), (14.2, 64, 3.0), (19, 53, 3.0), (19.05, 60, 3.0), (25, 69, 1.2), (27.5, 62, 3.5)]:
        L['phim'].dat(dan_phim(lech(m), d, 0.55), p, 0.2, r.uniform(-0.4, 0.4), 0.8, 0.05)
    L['phim'].dat(moc(lech(76), 0.45, 0.5), 8.4, 0.08, 0.5, 0.9, 0.05)
    L['phim'].dat(moc(lech(74), 0.3, 0.5), 22.7, 0.08, -0.5, 0.9, 0.05)
    for i in range(8):  # máy còn chạy dở: phụt hơi và cạch sắt, cứ bốn giây một lần
        L['may'].dat(xat(L['may'].r, 1.4, 250, 1400, 0.8, 0.5), i * 4 + 0.3, 0.07, -0.5, 0.4)
        L['may'].dat(trong_cham(70, 0.6, 0.07), i * 4 + 2.1 + (0.35 if i % 3 == 2 else 0), 0.11, 0.55, 0.6)
    return {t: (b, b.xong(3.2, 90, 2200)) for t, b in L.items()}


def menu():
    """Menu chính: phím điện một mình, nhịp tự do, rất thưa."""
    L = _cac_lop('menu', 48.0, 48, ('phim',))
    for p, m, d, luc in [(1, 62, 3.0, .7), (3.4, 69, 2.5, .6), (6.8, 64, 3.0, .55), (8.1, 60, 4.0, .6),
                         (15, 50, 4.0, .5), (15.08, 57, 4.0, .45), (19.5, 77, 2.0, .45), (21.2, 76, 3.5, .4),
                         (28, 62, 2.0, .65), (29.3, 69, 2.0, .6), (31.5, 76, 2.5, .5), (33.6, 72, 4.0, .5),
                         (40, 46, 5.0, .5), (40.1, 53, 5.0, .45), (42.8, 74, 3.0, .45)]:
        L['phim'].dat(dan_phim(hz(m), d, luc), p, 0.22, (m - 64) / 40, 0.6, 0.02)
    return {t: (b, b.xong(3.0, 80, 3000)) for t, b in L.items()}


CHANG_3 = {'boss': (boss, -21), 'cang': (cang, -20), 'cinder': (cinder, -23), 'menu': (menu, -22)}  # LUFS khi bật đủ lớp, như hai bài cũ


# ---- Chuẩn mức và ghi ----

def lufs(x):
    p = (trong_so_k(x) ** 2).sum(axis=1)
    k = mau(0.4)
    khoi = np.array([p[i:i + k].mean() for i in range(0, len(p) - k, k // 4)])
    khoi = khoi[khoi > 10 ** ((-70 + 0.691) / 10)]
    khoi = khoi[khoi > khoi.mean() / 10]
    return -0.691 + 10 * np.log10(khoi.mean())


def he_muc(lop, dich):
    """Hệ số mức của một bài: chuẩn theo lớp nền, các lớp kia giữ tỉ lệ đã trộn."""
    he = 10 ** ((dich - lufs(lop[0])) / 20)
    dinh = np.abs(sum(lop)).max() * he
    return he * min(1, 0.84 / dinh)  # cả ba lớp cùng bật vẫn không vỡ


def ghi(ten, x):
    with wave.open(str(RA / f'{ten}.wav'), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())


def main():
    RA.mkdir(parents=True, exist_ok=True)
    bang = []
    muc = {}
    for ten, lop, dich in [('BGM_Station_Day_A', [tram_a()], -20), ('BGM_Station_Day_B', [tram_b()], -20),
                           ('BGM_Wake_Near_A', khoang_a(), -23), ('BGM_Wake_Near_B', khoang_b(), -23)]:
        ten_lop = [ten] if len(lop) == 1 else [ten, ten + '_Mid', ten + '_Far']
        he = he_muc(lop, dich)
        muc[ten] = he
        for t, x in zip(ten_lop, lop):
            y = x * he
            ghi(t, y)
            bang.append({'ten': t, 'lap': True, 'file': [{'ten': t}]})
            noi = np.abs(y[0] - y[-1]).max() / (np.abs(np.diff(y, axis=0)).max() + 1e-12)
            assert np.abs(y).max() < 0.9 and noi <= 1.0, (t, noi)
            print(f'{t}: {len(y) / SR:.1f} s, {lufs(y):.1f} LUFS, đỉnh {20 * np.log10(np.abs(y).max()):.1f} dBFS, mối nối {noi:.2f}')
    (RA / 'danh-sach.json').write_text(json.dumps(bang), encoding='utf-8')
    xuat_not(muc)


if __name__ == '__main__':
    main()
