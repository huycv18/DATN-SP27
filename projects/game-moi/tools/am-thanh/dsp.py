"""Đồ nghề tổng hợp âm, chỉ numpy và scipy. Không đọc mẫu âm nào.

Một lần: lọc nhân quả (sosfilt). Lặp: mọi bước làm trên vòng tròn (FFT cả file), nên cuối file nối thẳng vào đầu.
"""
import zlib
import numpy as np
from scipy.signal import butter, sosfilt, lfilter, fftconvolve, resample_poly

SR = 48000
BUOC = 240  # mẫu, bước khung của nhiễu vẽ theo phổ. Độ dài âm lặp phải chia hết số này


def hat(ten):
    """Hạt giống cố định theo tên file, nên chạy lại ra đúng file cũ."""
    return np.random.default_rng(zlib.crc32(ten.encode()))


def mau(giay):
    return int(round(giay * SR))


def truc(n):
    return np.arange(n) / SR


def loc(x, kieu, f, bac=2):
    return sosfilt(butter(bac, f, kieu, fs=SR, output='sos'), x, axis=0)


def bao(n, diem):
    """Đường bao qua các điểm (giây, mức), nội suy theo dB nên nghe tắt dần tự nhiên."""
    t, a = zip(*diem)
    return 10 ** (np.interp(truc(n), t, 20 * np.log10(np.maximum(a, 1e-4))) / 20)


def duong(n, diem):
    """Đường tần số qua các điểm (giây, Hz), nội suy theo cao độ."""
    t, f = zip(*diem)
    return 2 ** np.interp(truc(n), t, np.log2(f))


def sin_theo(f, pha=0.0):
    return np.sin(2 * np.pi * np.cumsum(f) / SR + pha)


def dat(dich, x, luc, muc=1.0, vong=False):
    """Cộng x vào dich tại giây luc. vong: phần tràn quay về đầu."""
    i = mau(luc)
    if vong:
        np.add.at(dich, (i + np.arange(len(x))) % len(dich), x * muc)
        return
    m = min(len(x), len(dich) - i)
    if m > 0:
        dich[i:i + m] += x[:m] * muc


# ---- Nhiễu vẽ theo phổ ----

def pho(x, diem):
    """EQ trên vòng tròn. diem: [(Hz, dB)], nội suy theo log tần số."""
    n = len(x)
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1)
    g = 10 ** (np.interp(np.log2(f), np.log2([p[0] for p in diem]), [p[1] for p in diem]) / 20)
    g[0] = 0
    return np.fft.irfft(np.fft.rfft(x, axis=0) * (g if x.ndim == 1 else g[:, None]), n, axis=0)


def nhieu_ve(r, n, mat_na, vong=False):
    """Nhiễu trắng qua mặt nạ biên độ mat_na(t[khung,1], f[1,bin]). Dùng cho hơi, gió, hơi thở: cộng hưởng trôi theo thời gian."""
    w = BUOC * 4
    x = r.standard_normal(n)
    x = np.concatenate([x[-w:], x, x[:w]]) if vong else np.concatenate([r.standard_normal(w), x, r.standard_normal(w)])
    x = np.concatenate([x, np.zeros(-(len(x) - w) % BUOC)])
    k = (len(x) - w) // BUOC + 1
    cua = np.hanning(w + 1)[:w]
    i = np.arange(w)[None] + BUOC * np.arange(k)[:, None]
    t = (np.arange(k) * BUOC - w / 2)[:, None] / SR
    if vong:
        t = t % (n / SR)
    f = np.maximum(np.fft.rfftfreq(w, 1 / SR), 10)[None]
    y = np.fft.irfft(np.fft.rfft(x[i] * cua) * mat_na(t, f), w) * cua
    ra = np.zeros(len(x))
    np.add.at(ra, i.ravel(), y.ravel())
    return ra[w:w + n] / 1.5  # tổng bình phương của cửa sổ Hann ở bước 1/4


def dinh(f, giua, rong):
    """Đồi cộng hưởng: giua Hz, rong tính bằng quãng tám."""
    return np.exp(-0.5 * (np.log2(f / giua) / rong) ** 2)


def troi(r, n, hz, vong=True):
    """Đường ngẫu nhiên êm, lệch chuẩn 1, đổi nhanh nhất cỡ hz. Lặp được."""
    F = np.fft.rfftfreq(n, 1 / SR)
    X = np.fft.rfft(r.standard_normal(n)) * np.exp(-0.5 * (F / hz) ** 2)
    X[0] = 0
    y = np.fft.irfft(X, n)
    return y / y.std()


# ---- Vật rắn ----

def go(r, n, ds, cung=0.6, on=0.25, lech=0.0016):
    """Vật rắn bị gõ. ds: [(Hz, mức, giây tắt)]. cung: ms chạm, càng ngắn càng cứng. Mỗi mode tách đôi rất nhẹ như kim loại thật."""
    t = truc(n)
    y = np.zeros(n)
    for f, a, tat in ds:
        if f < SR * 0.45:
            p = r.uniform(-0.5, 0.5, 2)  # vật bị gõ bắt đầu từ chỗ đứng yên, nên pha gần 0
            d = 1 + lech * r.uniform(0.5, 1.5)
            y += a * np.exp(-t / tat) * (0.6 * np.sin(2 * np.pi * f * t + p[0]) + 0.4 * np.sin(2 * np.pi * f * d * t + p[1]))
    k = max(4, mau(cung / 1000))
    cham = np.sin(np.pi * np.arange(k) / k) * (1 - on + on * r.standard_normal(k))
    y = fftconvolve(y, cham / np.abs(cham).sum())[:n]
    v = max(1, n // 4)
    y[-v:] *= np.cos(np.linspace(0, np.pi / 2, v)) ** 2  # hết khung thì vuốt, không cắt ngang tiếng ngân
    return y


def mode(r, goc, so, tat, doc=0.8, trai=1.62, meo=0.05):
    """Bộ mode không điều hòa của tấm kim loại hay đá: tần số giãn dần, mode cao tắt nhanh hơn."""
    ds = []
    for k in range(so):
        ti = 1 + trai * k ** 1.18 * 0.62
        f = goc * ti * (1 + r.normal(0, meo))
        ds.append((f, ti ** -doc * r.uniform(0.6, 1), tat * ti ** -0.75 * r.uniform(0.7, 1.2)))
    return ds


def lach_tach(r, n, mat_do, ds, vong=False, tan=0.7):
    """Hạt vỡ, tia lửa: xung ngẫu nhiên, mat_do hạt mỗi giây (số hoặc mảng n), mỗi hạt kêu theo ds."""
    trung = r.random(n) < np.broadcast_to(mat_do, n) / SR
    x = np.where(trung, r.choice([-1, 1], n) * np.exp(r.normal(0, tan, n)), 0.0)
    ir = go(r, mau(max(d[2] for d in ds) * 7), ds, cung=0.12, on=0.5)
    if vong:
        return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(ir, n), n)
    return fftconvolve(x, ir)[:n]


# ---- Nơi phát ----

def bao_hoa(x, do):
    """Bão hòa nhẹ, tính ở 4 lần tần số lấy mẫu để không sinh tiếng rè số."""
    d = np.abs(x).max() + 1e-12
    y = resample_poly(np.tanh(resample_poly(x / d, 4, 1, axis=0) * do), 1, 4, axis=0)
    return y[:len(x)] * d / np.tanh(do)


def phong(r, dai, som, sang, tram=1.0):
    """Đáp ứng của một nơi: vài dội sớm rồi đuôi tắt theo dải. dai: RT60 giây, som: ms tới dội xa nhất, sang: Hz mà đuôi tắt nhanh gấp đôi."""
    n = mau(dai * 1.1)
    t = truc(n)
    ir = np.zeros(n)
    for f0, f1, giu in [(40, 250, tram), (250, 1000, 1.0), (1000, 3000, 1 / (1 + 1000 / sang)), (3000, 9000, 1 / (1 + 6000 / sang))]:
        dai_loc = sosfilt(butter(2, [f0, f1], 'band', fs=SR, output='sos'), r.standard_normal(n))
        ir += dai_loc * np.exp(-6.9 * t / (dai * giu))
    ir *= 1 - np.exp(-t / (som / 1000))
    ir /= np.sqrt((ir ** 2).sum())
    for k in range(7):
        ir[mau(r.uniform(0.12, 1) * som / 1000)] += 0.35 * r.choice([-1, 1]) * 0.85 ** k
    return ir


def vang(x, ir, uot, vong=False):
    if vong:
        return x + uot * np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(ir, len(x)), len(x))
    return x + uot * fftconvolve(x, ir)[:len(x)]


MU = [(20, -9), (60, -1), (170, 3), (320, 1), (700, 0), (1500, -1), (2600, -5), (4200, -12), (7000, -24), (12000, -42), (24000, -60)]


def qua_mu(x, vong=False, he=1.0, ham=0.22):
    """Nghe qua mũ và thân người: dày ở 170 Hz, đục dần từ 2 kHz, một chút dội trong vòm mũ. he: dưới 1 thì bớt đục."""
    diem = [(f, d * he) for f, d in MU]
    if vong:
        y = pho(x, diem)
    else:  # đệm đuôi, và đưa về pha tối thiểu để cú chạm không bị nhòe ra trước
        y = fftconvolve(x, pha_toi_thieu(diem))[:len(x)]
    ir = np.zeros(mau(0.03))
    for ms, a in [(0.7, 0.8), (1.25, -0.55), (2.1, 0.42), (3.3, 0.3), (5.2, -0.2), (8.4, 0.12), (13, 0.07)]:
        ir[mau(ms / 1000)] = a
    return vang(y, loc(ir, 'low', 2400, 1), ham, vong)


def pha_toi_thieu(diem, n=8192):
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1)
    L = np.interp(np.log2(f), np.log2([p[0] for p in diem]), [p[1] for p in diem]) * np.log(10) / 20
    c = np.fft.irfft(L, n)
    c[1:n // 2] *= 2
    c[n // 2 + 1:] = 0
    return np.fft.irfft(np.exp(np.fft.rfft(c)), n)[:n // 2]


# ---- Đo và chuẩn mức ----

def trong_so_k(x):
    """Lọc K của ITU-R BS.1770 ở 48 kHz."""
    x = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], x, axis=0)
    return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], x, axis=0)


def do_to(x, lap):
    """LUFS. Âm lặp: cả vòng. Âm một lần: cửa sổ 400 ms to nhất, âm ngắn hơn thì đệm lặng."""
    x = x[:, None] if x.ndim == 1 else x
    if lap:
        n = len(x)
        p = (trong_so_k(np.concatenate([x, x]))[n:] ** 2).mean(axis=0).sum()
    else:
        w = mau(0.4)
        e = np.cumsum((trong_so_k(np.concatenate([np.zeros((w, x.shape[1])), x, np.zeros((w, x.shape[1]))])) ** 2).sum(axis=1))
        p = (e[w:] - e[:-w]).max() / w
    return -0.691 + 10 * np.log10(p + 1e-20)


def can(x, db, lap=False):
    """Đặt mức một lớp theo tai: RMS qua lọc K của đoạn 40 ms to nhất (âm lặp: cả vòng) bằng db."""
    k = trong_so_k(x) ** 2
    if lap:
        p = k.mean()
    else:
        w = min(mau(0.04), len(x))
        e = np.concatenate([[0], np.cumsum(k)])
        p = (e[w:] - e[:-w]).max() / w
    return x * 10 ** (db / 20) / np.sqrt(p + 1e-20)


def dinh_that(x):
    """Đỉnh thật, dBFS, đo ở 4 lần tần số lấy mẫu."""
    return 20 * np.log10(np.abs(resample_poly(x, 4, 1, axis=0)).max() + 1e-12)
