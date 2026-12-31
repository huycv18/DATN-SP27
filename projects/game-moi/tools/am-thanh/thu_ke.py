"""Bốn mẫu giọng người dẫn chuyện phim mở đầu để Lead chọn (GD-207), hai nam hai nữ. Chỉ giọng có sẵn của VieNeu, không gọi mạng, không phát ra loa.

    C:/Users/AHy/VieNeu-TTS/venv/Scripts/python.exe projects/game-moi/tools/am-thanh/thu_ke.py <thư mục ra> [k6]
    ... thu_ke.py <thư mục có mau-4.wav, k6.wav> phim am-thanh/goc/giong

Ra mau-1..4 và bon-mau (đọc "Mẫu một" tới "Mẫu bốn" trước mỗi mẫu), mỗi thứ một .wav và một .mp3, kèm bảng số đo.
"""
import sys
from pathlib import Path
import doc_vieneu as d  # đặt HF_HOME trước khi nạp VieNeu
import giong as g
from dsp import do_to, phong, vang
import numpy as np
import soundfile as sf
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d
from scipy.signal import butter, sosfilt

SR = g.SR
CAU = ['Trái Đất đã đi tới giới hạn của nó.', 'Nhân loại phải bắt đầu một cuộc hành trình, đi tìm ngôi nhà mới.',
       'Không may, tàu mẹ gặp nạn.', 'Các trạm con được phóng đi khẩn cấp.']
NGHI = [1.1, 1.5, .9]  # giây lặng sau câu 1, 2, 3
SO_LUOT = 6
# tên, giọng có sẵn, âm tiết mỗi giây muốn đạt, cao độ (nửa cung), mức hơi thở dBFS, độ dội, temperature
MAU = [  # người dẫn chuyện ngôi thứ ba, trầm và chậm, khác hẳn giọng Ember (Ngọc Huyền, khoảng 213 Hz)
    ('nam trầm nhất, miền Nam', 'Đức Trí', 2.9, -1, -44, .09, .75),
    ('nam trầm, miền Bắc', 'Thiện Minh', 2.9, -1, -44, .09, .75),
    ('nữ hạ ba nửa cung, miền Bắc', 'Ngọc Linh', 2.9, -3, -43, .09, .75),
    ('nữ hạ ba nửa cung, miền Nam', 'Kim Thanh', 2.9, -3, -43, .09, .75),
]
DAU = 'Trúc Ly'  # giọng đọc số trước mỗi mẫu


def loc(x, kieu, f, bac=2):
    return sosfilt(butter(bac, f, kieu, fs=SR, output='sos'), x)


def doc(may, chu, giong, nhiet):
    """Lượt có độ dài giữa trong SO_LUOT lượt: máy đọc thừa hay nuốt chữ thì độ dài lệch hẳn."""
    luot = []
    for k in range(SO_LUOT):
        np.random.seed(k)
        x = g.xu_ly(np.asarray(may.infer(chu, voice=giong, temperature=nhiet, top_k=50), float), g.SR)
        luot.append(d.rut_lang(x, .35))
    return sorted(luot, key=len)[SO_LUOT // 2]


def hoi_tho(r, db):
    """Hơi hít vào trước câu: tiếng gió lọc, phồng rồi tắt."""
    n = int(.5 * SR)
    x = loc(r.standard_normal(n), 'bandpass', [500, 2600]) * np.sin(np.linspace(0, np.pi, n)) ** 2
    return x * 10 ** (db / 20) / np.sqrt(np.mean(x ** 2))


def am(x):
    """Ấm: bỏ ù, dày phần trầm, bớt dải chói 2,5 tới 5 kHz, cắt cao."""
    x = loc(x, 'highpass', 70)
    x = x + .3 * loc(x, 'lowpass', 250, 1) - .3 * loc(x, 'bandpass', [2500, 5000], 1)
    return loc(x, 'lowpass', 8000, 1)


def mau(may, so, ten, giong, dich, cung, tho, uot, nhiet, cau_doc=CAU, nghi_sau=NGHI):
    r = np.random.default_rng(so)
    cau, toc = [], []
    for chu in cau_doc:
        x = doc(may, chu, giong, nhiet)
        tieng = len(chu.split())
        if tieng > 2:  # câu cụt không kéo, kéo là méo
            x = d.gian(x, float(np.clip(dich / (tieng * SR / len(x)), .75, 1.05)))  # v < 1 là chậm lại
        if cung:
            x = d.librosa.effects.pitch_shift(x, sr=SR, n_steps=cung)
        cau.append(x)
        toc.append(tieng / (len(x) / SR))
    y = [np.zeros(int(.4 * SR)), cau[0]]
    for nghi, x in zip(nghi_sau, cau[1:]):
        hoi = hoi_tho(r, tho)
        y += [np.zeros(int(nghi * SR) - len(hoi)), hoi, np.zeros(int(.08 * SR)), x]
    y = am(np.concatenate(y + [np.zeros(int(.9 * SR))]))
    y = vang(y, phong(r, .4, 18, 2200), uot)
    return ham(y * 10 ** ((-19 - do_noi(y)) / 20)), toc


def do_noi(x):
    """LUFS chỉ tính phần có tiếng (trên -40 dB so đỉnh), khoảng nghỉ dài không kéo số xuống."""
    return do_to(x[maximum_filter1d(np.abs(x), SR // 5) > np.abs(x).max() / 100], True)


def ham(x, tran=10 ** (-1.5 / 20)):
    """Hạ riêng chỗ đỉnh vượt trần, mức hạ đổi êm trong 10 ms nên không méo."""
    n = SR // 100
    he = minimum_filter1d(np.minimum(1, tran / (np.abs(x) + 1e-9)), 2 * n)
    return x * uniform_filter1d(he, n)


def ghi(ra, ten, x):
    g.ghi_wav(ra / f'{ten}.wav', x)
    sf.write(ra / f'{ten}.mp3', x, SR)


def lang(x):
    """Các khoảng dưới -26 dB so đỉnh (hơi thở tính là lặng) dài từ 0,7 giây, không kể đầu và cuối."""
    co = np.flatnonzero(maximum_filter1d(np.abs(x), SR // 50) > np.abs(x).max() * .05)
    return ', '.join(f'{k / SR:.1f}' for k in np.diff(co) if k >= .7 * SR)


def k6(may, ra):
    """Câu k6: giọng trạm Ember trong game (Ngọc Huyền), đọc gần và khẩn hơn nên lọc bộ đàm chỉ pha nửa."""
    doan = []
    for chu in ['Dậy đi.', 'Nếu không, chúng ta sẽ mãi mãi nằm lại trong vũ trụ này.']:
        luot = []
        for k in range(SO_LUOT):
            np.random.seed(k)
            x = d.rut_lang(g.xu_ly(np.asarray(may.infer(chu, voice=d.GIONG, temperature=.95, top_k=50), float), g.SR), .3)
            luot.append(x)
        giua = np.median([len(x) for x in luot])  # lên xuống giọng nhất trong các lượt dài bình thường
        doan.append(max((x for x in luot if .85 * giua <= len(x) <= 1.15 * giua), key=d.len_xuong))
    x = np.concatenate([doan[0], np.zeros(SR), doan[1]])
    loc_dam = g.xu_ly(x, SR, True)
    n = min(len(x), len(loc_dam))
    x = g.xu_ly(.65 * x[:n] + .35 * loc_dam[:n], SR)
    ghi(ra, 'k6', x)
    print(f'| k6 | {len(x) / SR:.2f} s | {", ".join(f"{len(c.split()) * SR / len(a):.1f}" for c, a in zip(["Dậy đi.", "Nếu không, chúng ta sẽ mãi mãi nằm lại trong vũ trụ này."], doan))} âm tiết/s | '
          f'RMS {20 * np.log10(np.sqrt(np.mean(x ** 2))):.1f} | đỉnh {20 * np.log10(np.abs(x).max()):.1f} | lặng {lang(x)} |')


def phim(may, nguon, ra):
    """Bản thật intro.k1 tới k6 (Lead chọn mẫu 4). k1 tới k3 cắt từ đúng mau-4.wav đã nghe, k6 lấy bản đã thu."""
    x = sf.read(nguon / 'mau-4.wav')[0]
    co = np.flatnonzero(maximum_filter1d(np.abs(x), SR // 50) > np.abs(x).max() * .05)
    khe = np.diff(co)
    hai = sorted(np.argsort(khe)[-2:])  # hai khoảng lặng dài nhất là hai chỗ chuyển câu
    dau = [co[0]] + [co[i + 1] - int(.25 * SR) for i in hai]  # chừa đuôi hơi hít vào, gói giọng cho lặng đầu tối đa 300 ms
    cuoi = [co[i] + int(.35 * SR) for i in hai] + [co[-1] + int(.4 * SR)]
    cau = {f'intro.k{n}': x[a:b].copy() for n, (a, b) in enumerate(zip(dau, cuoi), 1)}
    for so, loi, nghi in [(4, ['Sau vụ nổ, chỉ còn lại những mảnh vỡ và xác trạm ngổn ngang.'], []),
                          (5, ['Dư chấn đã phá hỏng động cơ và bộ hãm.', 'Trạm Ember cứ thế xoay mãi giữa không gian.'], [.9])]:
        y = mau(may, so, *MAU[3], cau_doc=loi, nghi_sau=nghi)[0]
        to = np.flatnonzero(maximum_filter1d(np.abs(y), SR // 50) > np.abs(y).max() * .02)
        cau[f'intro.k{so}'] = y[max(to[0] - SR // 20, 0):to[-1] + int(.4 * SR)]
    cau['intro.k6'] = sf.read(nguon / 'k6.wav')[0]
    ra.mkdir(parents=True, exist_ok=True)
    print('| Câu | Giây | LUFS | Đỉnh dBFS |')
    for ten, y in cau.items():
        y = ham(y * 10 ** ((-19 - do_noi(y)) / 20), 10 ** (-2.5 / 20))  # chừa đỉnh cho Opus
        n = SR // 100
        y[:n] *= np.linspace(0, 1, n)
        y[-n:] *= np.linspace(1, 0, n)
        g.ghi_wav(ra / f'{ten}.wav', y)
        print(f'| {ten} | {len(y) / SR:.2f} | {do_noi(y):.1f} | {20 * np.log10(np.abs(y).max()):.1f} |', flush=True)


def main(ra):
    from vieneu import Vieneu
    may = Vieneu()
    ra.mkdir(parents=True, exist_ok=True)
    gop = []
    print('| Mẫu | Giọng | Tổng s | Âm tiết/s từng câu | LUFS | Đỉnh dBFS | Mẫu chạm đỉnh | Khoảng lặng từ 0,7 s |')
    for so, (ta, giong, *cach) in enumerate(MAU, 1):
        x, toc = mau(may, so, ta, giong, *cach)
        assert np.abs(x).max() < .9, 'vỡ tiếng'
        ghi(ra, f'mau-{so}', x)
        so_doc = doc(may, f'Mẫu {["một", "hai", "ba", "bốn"][so - 1]}.', DAU, .8)
        so_doc = ham(so_doc * 10 ** ((-19 - do_noi(so_doc)) / 20))
        gop += [so_doc, np.zeros(int(.7 * SR)), x, np.zeros(int(1.2 * SR))]
        print(f'| {so} | {giong}, {ta} | {len(x) / SR:.1f} | {", ".join(f"{t:.1f}" for t in toc)} | {do_noi(x):.1f} | '
              f'{20 * np.log10(np.abs(x).max()):.1f} | {(np.abs(x) >= .99).sum()} | {lang(x)} |', flush=True)
    ghi(ra, 'bon-mau', np.concatenate(gop))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    if sys.argv[2:3] == ['phim']:  # <thư mục loi-chot> phim <thư mục ra>
        from vieneu import Vieneu
        phim(Vieneu(), Path(sys.argv[1]), Path(sys.argv[3]))
    elif sys.argv[2:] == ['k6']:
        from vieneu import Vieneu
        ra = Path(sys.argv[1])
        ra.mkdir(parents=True, exist_ok=True)
        k6(Vieneu(), ra)
    else:
        main(Path(sys.argv[1]))
