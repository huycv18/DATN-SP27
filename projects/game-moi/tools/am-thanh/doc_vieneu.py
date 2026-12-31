"""Đọc kịch bản chương 1 (GD-128) bằng VieNeu-TTS v3 Turbo cài trên máy, không gọi mạng, giọng có sẵn được dùng thương mại (Apache-2.0).

    C:/Users/AHy/VieNeu-TTS/venv/Scripts/python.exe projects/game-moi/tools/am-thanh/doc_vieneu.py [--chi VO_BRA_01,VO_BRA_04]
    Đợt thu bổ sung có file kịch bản riêng: --kich-ban ban-giao/long-tieng/kich-ban-thu-gd175.md

Lead chốt 2026-12-26: một giọng Ngọc Huyền cho mọi vai, nói liền cả câu như đang nói chuyện. Các vai khác nhau ở cao độ và tốc độ (VAI).
Mỗi câu đọc SO_LUOT lượt, giữ lượt lên xuống giọng rõ nhất trong các lượt có độ dài bình thường.
File ra ở ban-chay/chi-de-thu/ngoc-huyen, không vào repo.
"""
import argparse, json, os, re, sys
from pathlib import Path
os.environ.setdefault('HF_HOME', str(Path(sys.prefix).parent / 'hf'))
os.environ.setdefault('HF_HUB_DISABLE_SYMLINKS_WARNING', '1')
import librosa
import numpy as np
import giong as g

RA = g.GOC / 'ban-chay' / 'chi-de-thu' / 'ngoc-huyen'
GIONG = 'Ngọc Huyền'
SO_LUOT = 5
IM_SAU = {'VO_EMB_10': 2}  # giây lặng nối sau câu: cảnh tỉnh dậy đọc liền các câu, kịch bản GD-175 dặn im sau câu này
VAI = {'Trạm Ember': (0, 4.8), 'Ingrid': (0, 5.0), 'Linh': (1, 5.5), 'Tikko': (4, 5.6), 'Bram': (-5, 4.7)}  # nửa cung, tiếng mỗi giây


NGHI = {'/': .2, '//': .45}  # giây nghỉ theo dấu ở cột Chỗ ngắt
NGHI_TOI_DA = {'/': .35, '//': .8}
THAP_HON = {'VO_LIN_26': 6, 'VO_BRA_06': 4}  # dB dưới mức chung, câu gốc LIN_25 và BRA_05 ở mức chung

# Hai câu máy đọc nhanh hơn kịch bản quá 20%: chỉ đổi chỗ ngắt và dấu câu đưa cho máy, không đổi chữ
CHO_NGAT = {'VO_EMB_10': 'Không có, / tín hiệu.', 'VO_BRA_06': 'Nói lại / lần nữa... được hông?'}


def bang_doc(them=None):
    hang = [h for f in (g.KICH_BAN, them) if f for h in g.bang(Path(f).read_text(encoding='utf-8'))]  # file sau đè file trước
    return dict(sorted(((h['Chữ'], h['Máy đọc']) for h in hang if h.get('Máy đọc')), key=lambda x: -len(x[0])))


def chu_doc(cau, ten):
    """Thay tên tiếng Anh bằng cách đọc, thêm tiếng cười, thở dài, hắng giọng nếu cột Thẻ máy có ghi."""
    chu = re.sub('|'.join(rf'\b{re.escape(t)}\b' for t in ten), lambda m: ten[m[0]], cau['Lời'])
    chu = chu[0].upper() + chu[1:]
    return f"[{cau['Thẻ máy']}] {chu}" if cau.get('Thẻ máy') else chu


def len_xuong(x):
    """Độ lên xuống giọng: khoảng giữa phân vị 10 và 90 của cao độ, tính bằng nửa cung."""
    f = librosa.yin(x, fmin=70, fmax=500, sr=g.SR, frame_length=4096, hop_length=1024)
    to = librosa.feature.rms(y=x, frame_length=4096, hop_length=1024)[0]
    f = f[:len(to)][to[:len(f)] > to.max() * .15]
    return float(np.subtract(*np.percentile(12 * np.log2(f), [90, 10]))) if len(f) > 4 else 0.


def rut_lang(x, giu=.16):
    """Khoảng lặng giữa câu dài hơn `giu` giây thì rút còn chừng đó."""
    n = g.SR // 100
    dinh = np.array([np.abs(x[i:i + n]).max() for i in range(0, len(x) - n, n)])
    ra, dem = [], 0
    for i, lang in enumerate(dinh < dinh.max() * .035):
        dem = dem + 1 if lang else 0
        if dem <= giu * 100:
            ra.append(x[i * n:(i + 1) * n])
    return np.concatenate(ra)


def gian(x, v):
    """Đổi tốc độ v lần, giữ cao độ (WSOLA). Tiếng nói nghe sạch hơn phase vocoder của librosa."""
    if v == 1:
        return x
    n, tim = 2048, 400
    h, w = n // 2, np.hanning(n)
    x = np.pad(x, (n, 2 * n + tim))
    dai = int(len(x) / v)
    y, nang, mau = np.zeros(dai + n), np.zeros(dai + n), x[:n]
    for o in range(0, dai - n, h):
        lo = max(int(o * v) - tim, 0)
        doan = x[lo:int(o * v) + tim + n]
        if len(doan) < n or len(mau) < n:
            break
        khop = np.correlate(doan, mau, 'valid') / np.sqrt(np.convolve(doan ** 2, np.ones(n), 'valid') + 1e-6)
        p = lo + (int(np.argmax(khop)) if o else 0)
        y[o:o + n] += x[p:p + n] * w
        nang[o:o + n] += w
        mau = x[p + h:p + h + n]
    y /= np.maximum(nang, .05)
    co = np.flatnonzero(np.abs(y) > 1e-3)
    return y[co[0]:co[-1] + 1] if len(co) else y


def cac_luot(may, chu):
    ra = []
    for k in range(SO_LUOT):
        np.random.seed(k)
        x = rut_lang(g.xu_ly(np.asarray(may.infer(chu, voice=GIONG, temperature=.85 + .05 * k, top_k=50), float), g.SR))
        ra.append((len(x) / g.SR, len_xuong(x), x))
    return ra


def ghep(doan, dau, giay):
    """Nối các cụm bằng khoảng nghỉ theo dấu, đổi tốc độ tối đa 10% rồi nới khoảng nghỉ cho gần thời lượng kịch bản."""
    nghi = [NGHI[d] for d in dau]
    v = float(np.clip(sum(map(len, doan)) / g.SR / max(giay - sum(nghi), .3), .9, 1.1))
    doan = [gian(x, v) for x in doan]
    thieu = giay - sum(map(len, doan)) / g.SR - sum(nghi)
    if thieu > 0 and nghi:
        du = [NGHI_TOI_DA[d] - NGHI[d] for d in dau]
        nghi = [n + min(1, thieu / sum(du)) * d for n, d in zip(nghi, du)]
    ra = [doan[0]]
    for n, x in zip(nghi, doan[1:]):
        ra += [np.zeros(int(n * g.SR)), x]
    return np.concatenate(ra)


def doc_cum(may, cau, ten):
    """Đọc từng cụm theo dấu / và //, mỗi cụm giữ lượt gần độ dài kịch bản nhất mà còn lên xuống giọng."""
    phan = re.split(r'\s*(//|/)\s*', CHO_NGAT.get(cau.get('Mã'), cau['Chỗ ngắt']))
    chu, dau = [chu_doc({**cau, 'Lời': p}, ten) for p in phan[::2]], phan[1::2]
    giay = float(cau['Giây'].replace(',', '.'))
    am = [len(re.findall(r'\w+', c)) for c in chu]
    doan = []
    for c, n in zip(chu, am):
        dich = (giay - sum(NGHI[d] for d in dau)) * n / sum(am)
        luot = cac_luot(may, c)
        gan = [l for l in luot if .85 * dich <= l[0] <= 1.15 * dich]
        doan.append((max(gan, key=lambda l: l[1]) if gan else min(luot, key=lambda l: abs(l[0] - dich)))[2])
    return ghep(doan, dau, giay)


def doc(may, cau, ten, cung=None):
    doi_cung, nhip = VAI[cau['Giọng']]
    if cau.get('Chỗ ngắt') and cau.get('Giây'):
        x = doc_cum(may, cau, ten)
    else:
        chu = chu_doc(cau, ten)
        luot = cac_luot(may, chu)
        giua = np.median([l[0] for l in luot])
        x = max((l for l in luot if .8 * giua <= l[0] <= 1.2 * giua), key=lambda l: l[1])[2]
        x = gian(x, float(np.clip(nhip * len(x) / g.SR / len(re.findall(r'\w+', chu)), .92, 1.25)))
    cung = doi_cung if cung is None else cung
    if cung:
        x = librosa.effects.pitch_shift(x, sr=g.SR, n_steps=cung)
    y = g.xu_ly(x, g.SR, cau['Lọc'] == 'Có')
    if cau['Lọc'] == 'Nhẹ':  # câu kể phim mở đầu (GD-212): nửa khô nửa lọc, cân lại mức
        loc = g.xu_ly(x, g.SR, True)
        n = min(len(y), len(loc))
        y = g.xu_ly((y[:n] + loc[:n]) / 2, g.SR)
    return y * 10 ** (-THAP_HON.get(cau.get('Mã'), 0) / 20)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--chi', default='', help='chỉ các mã này, cách nhau bằng dấu phẩy')
    ap.add_argument('--kich-ban', help='file kịch bản bổ sung, chỉ thu câu trong file đó')
    a = ap.parse_args()
    ten, chi = bang_doc(a.kich_ban), set(filter(None, a.chi.split(',')))
    # g.BO là mã bỏ của kịch bản đầu, file bổ sung dùng lại số đó nên không lọc
    cau = [c for c in (g.bang(Path(a.kich_ban).read_text(encoding='utf-8')) if a.kich_ban else g.doc_kich_ban()[1])
           if c.get('Mã', '').startswith(('VO_', 'intro.')) and (not chi or c['Mã'] in chi)]
    from vieneu import Vieneu
    may = Vieneu()
    RA.mkdir(parents=True, exist_ok=True)
    (RA.parent / '.gitignore').write_text('*\n', encoding='utf-8')
    for c in cau:
        g.ghi_wav(RA / f"{c['Mã']}.wav", np.pad(doc(may, c, ten), (0, int(IM_SAU.get(c['Mã'], 0) * g.SR))))
        if c['Giọng'] == 'Bram':  # bản không hạ giọng, để Lead so
            g.ghi_wav(RA / f"{c['Mã']}-goc.wav", doc(may, c, ten, 0))
        print('xong', c['Mã'], flush=True)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
