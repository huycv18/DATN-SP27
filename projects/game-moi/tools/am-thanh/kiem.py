"""Kiểm file âm gốc và in bảng số. Thoát 1 nếu có dòng RỚT.

  python -X utf8 tools/am-thanh/kiem.py                      đo am-thanh/goc
  python -X utf8 tools/am-thanh/kiem.py --pho <thư mục>      thêm ảnh phổ từng file (PNG, cần Pillow)

Phép đạt: đỉnh thật dưới -1 dBFS, độ to lệch dưới 2 dB trong nhóm, đầu file có tiếng trong 10 ms, chỗ nối của âm lặp
không nhảy hơn các chỗ khác trong chính file đó.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

from dsp import SR, dinh_that, do_to
from tao import BU

GOC = Path(__file__).resolve().parents[2] / 'am-thanh'


def doc(ten):
    with wave.open(str(GOC / 'goc' / f'{ten}.wav')) as w:
        assert (w.getframerate(), w.getsampwidth()) == (SR, 2), f'{ten}: sai định dạng'
        x = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels()) / 32768
    return x


def noi_vong(x):
    """(bậc nhảy ở mối nối so với bậc lớn nhất trong file, thứ hạng % của biến đổi phổ ở mối nối so với mọi chỗ khác)."""
    bac = np.abs(np.diff(x, axis=0)).max()
    nhay = np.abs(x[0] - x[-1]).max() / bac
    w, h = 1024, 256
    v = np.concatenate([x[-8 * w:], x, x[:8 * w]]).mean(axis=1)
    k = (len(v) - w) // h
    S = 20 * np.log10(np.abs(np.fft.rfft(v[np.arange(w)[None] + h * np.arange(k)[:, None]] * np.hanning(w))) + 1e-7)
    bien = np.abs(S[4:] - S[:-4]).mean(axis=1)
    tam = np.arange(len(bien)) * h + 2 * h + w / 2
    gan = np.abs(tam - 8 * w) < w / 2
    return nhay, (bien[~gan] < bien[gan].max()).mean() * 100


def ve_pho(x, noi):
    from PIL import Image
    v = x.mean(axis=1)
    w = 2048
    k = 900
    i = np.linspace(0, max(1, len(v) - 1), k).astype(int)
    v = np.concatenate([np.zeros(w // 2), v, np.zeros(w)])
    S = 20 * np.log10(np.abs(np.fft.rfft(v[i[:, None] + np.arange(w)[None]] * np.hanning(w))) / w * 4 + 1e-9)
    f = np.geomspace(30, 20000, 360)
    A = S[:, np.clip((f / SR * w).round().astype(int), 1, w // 2)].T[::-1]
    d = np.clip((A + 100) / 85, 0, 1)
    rgb = np.stack([np.clip(d * 2.2 - 0.5, 0, 1), np.clip(d * 1.6 - 0.75, 0, 1) + 0.15 * d, np.clip(np.sin(d * 3.1) * 0.75, 0, 1)], -1)
    song = np.zeros((90, k, 3))
    b = np.array([np.abs(p).max() for p in np.array_split(v[w // 2:-w], k)])
    for c in range(k):
        h = int(b[c] * 44)
        song[45 - h:46 + h, c] = [0.6, 0.85, 1]
    Image.fromarray((np.concatenate([song, rgb]) * 255).astype(np.uint8)).save(noi)


def main():
    pho = Path(sys.argv[sys.argv.index('--pho') + 1]) if '--pho' in sys.argv else None
    if pho:
        pho.mkdir(parents=True, exist_ok=True)
    hang, to = [], {}
    for a in json.loads((GOC / 'danh-sach.json').read_text(encoding='utf-8')):
        for f in a['file']:
            x = doc(f['ten'])
            if pho:
                ve_pho(x, pho / f"{f['ten']}.png")
            muc = do_to(x, a['lap'])
            to.setdefault(a['nhom'], []).append(muc - BU.get(a['ten'], 0))  # hạ có chủ ý thì không tính lệch
            dau = np.nonzero(np.abs(x).max(axis=1) > 1e-3)[0][0] / SR * 1000
            P = (np.abs(np.fft.rfft(x.mean(axis=1))) ** 2)
            F = np.fft.rfftfreq(len(x), 1 / SR)
            hang.append((f['ten'], a, len(x) / SR, x.shape[1], muc, dinh_that(x), dau, noi_vong(x) if a['lap'] else None,
                         (P * F).sum() / P.sum(), P[F > 4000].sum() / P.sum() * 100))
    hong = 0
    print('| File | Nhóm | Giây | Kênh | LUFS | Lệch nhóm | Đỉnh dBFS | Lặng đầu ms | Nối vòng: bậc / phổ | Trọng tâm Hz | Trên 4 kHz | |\n|' + '---|' * 12)
    for ten, a, giay, kenh, muc, dinh, dau, noi, tam, cao in hang:
        lech = muc - BU.get(a['ten'], 0) - np.mean(to[a['nhom']])
        loi = [s for s, sai in [('đỉnh', dinh >= -1), ('độ to', np.ptp(to[a['nhom']]) >= 2), ('lặng đầu', dau > 10),
                                ('mối nối', noi and (noi[0] > 1 or noi[1] > 99.5))] if sai]
        hong += bool(loi)
        print(f"| {ten} | {a['nhom']} | {giay:.2f} | {kenh} | {muc:.1f} | {lech:+.2f} | {dinh:.1f} | {dau:.1f} | "
              f"{f'{noi[0]:.2f} / {noi[1]:.0f}%' if noi else '-'} | {tam:.0f} | {cao:.1f}% | {'RỚT ' + ', '.join(loi) if loi else 'ĐẠT'} |")
    print(f'\n{len(hang)} file, {hong} RỚT.')
    return 1 if hong else 0


if __name__ == '__main__':
    sys.exit(main())
