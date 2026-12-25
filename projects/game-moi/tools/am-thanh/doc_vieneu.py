"""Đọc kịch bản chương 1 (GD-128) bằng VieNeu-TTS v3 Turbo cài trên máy, không gọi mạng, giọng có sẵn được dùng thương mại (Apache-2.0).

    C:/Users/AHy/VieNeu-TTS/venv/Scripts/python.exe projects/game-moi/tools/am-thanh/doc_vieneu.py --thu     mỗi vai 3 giọng, 2 câu
    ... doc_vieneu.py --chay --chon "Mai Anh,Quỳnh Anh,Mỹ Duyên,Trúc Ly,Đức Trí"                              cả kịch bản

Mỗi câu đọc SO_LUOT lượt, giữ lượt lên xuống giọng nhiều nhất trong các lượt có độ dài bình thường (vai Trạm Ember giữ lượt đều nhất).
File ra ở ban-chay/chi-de-thu/vieneu, không vào repo.
"""
import argparse, json, os, re, sys
from pathlib import Path
os.environ.setdefault('HF_HOME', str(Path(sys.prefix).parent / 'hf'))
os.environ.setdefault('HF_HUB_DISABLE_SYMLINKS_WARNING', '1')
import librosa
import numpy as np
import giong as g

RA = g.GOC / 'ban-chay' / 'chi-de-thu' / 'vieneu'
SO_LUOT = 4
NANG = {'Tikko': 3}  # nửa cung, cho giọng nhỏ và lạ
UNG_VIEN = {'Trạm Ember': ['Mai Anh', 'Ngọc Linh', 'Đoan Trang'], 'Ingrid': ['Quỳnh Anh', 'Ngọc Huyền', 'Ngọc Linh'],
            'Linh': ['Mỹ Duyên', 'Thục Đoan', 'Kim Thanh'], 'Tikko': ['Trúc Ly', 'Thục Đoan', 'Adam bựa'], 'Bram': ['Đức Trí', 'Thái Sơn', 'Adam']}
CAU_THU = {'Trạm Ember': ['VO_EMB_01', 'VO_EMB_06'], 'Ingrid': ['VO_ING_01', 'VO_ING_07'], 'Linh': ['VO_LIN_04', 'VO_LIN_08'],
           'Tikko': ['VO_TIK_C18_1', 'VO_TIK_C18_2'], 'Bram': ['VO_BRA_01', 'VO_BRA_04']}


def bang_doc():
    hang = g.bang(g.KICH_BAN.read_text(encoding='utf-8'))
    return dict(sorted(((h['Chữ'], h['Máy đọc']) for h in hang if h.get('Máy đọc')), key=lambda x: -len(x[0])))


def chu_doc(cau, ten, the=True):
    """Thay tên tiếng Anh bằng cách đọc, thêm tiếng cười, thở dài, hắng giọng ở đầu câu."""
    chu = re.sub('|'.join(rf'\b{re.escape(t)}\b' for t in ten), lambda m: ten[m[0]], cau['Lời'])
    chu = chu[0].upper() + chu[1:]
    return f"[{cau['Thẻ máy']}] {chu}" if the and cau.get('Thẻ máy') else chu


def len_xuong(x):
    """Độ lên xuống giọng: khoảng giữa phân vị 10 và 90 của cao độ, tính bằng nửa cung."""
    f = librosa.yin(x, fmin=70, fmax=500, sr=g.SR, frame_length=4096, hop_length=1024)
    to = librosa.feature.rms(y=x, frame_length=4096, hop_length=1024)[0]
    f = f[:len(to)][to[:len(f)] > to.max() * .15]
    return float(np.subtract(*np.percentile(12 * np.log2(f), [90, 10]))) if len(f) > 4 else 0.


def doc(may, vai, cau, giong, ten):
    luot = []
    for k in range(SO_LUOT):
        np.random.seed(k)
        x = np.asarray(may.infer(chu_doc(cau, ten), voice=giong, temperature=.8 + .1 * k, top_k=40), float)
        if vai in NANG:
            x = librosa.effects.pitch_shift(x, sr=g.SR, n_steps=NANG[vai])
        x = g.xu_ly(x, g.SR)
        luot.append((len(x) / g.SR, len_xuong(x), x))
    giua = np.median([l[0] for l in luot])
    duoc = [l for l in luot if .75 * giua <= l[0] <= 1.3 * giua] or luot
    return (min if vai == 'Trạm Ember' else max)(duoc, key=lambda l: l[1])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--thu', action='store_true')
    ap.add_argument('--chay', action='store_true')
    ap.add_argument('--chon', default='')
    a = ap.parse_args()
    if a.thu == a.chay:
        ap.error('chọn một trong hai: --thu hoặc --chay')
    vai, cau = g.doc_kich_ban()
    ten, theo_ma = bang_doc(), {c['Mã']: c for c in cau}
    if a.thu:
        viec = [(v, theo_ma[m], gi) for v in UNG_VIEN for gi in UNG_VIEN[v] for m in CAU_THU[v]]
    else:
        chon = [x.strip() for x in a.chon.split(',')]
        if len(chon) != len(vai):
            ap.error(f'--chon cần đủ {len(vai)} giọng, theo thứ tự vai trong kịch bản')
        chon = dict(zip([v['Giọng'] for v in vai], chon))
        viec = [(c['Giọng'], c, chon[c['Giọng']]) for c in cau]
    from vieneu import Vieneu
    may = Vieneu()
    RA.mkdir(parents=True, exist_ok=True)
    (RA.parent / '.gitignore').write_text('*\n', encoding='utf-8')
    so = []
    for v, c, gi in viec:
        dai, nhun, x = doc(may, v, c, gi, ten)
        f = f"{c['Mã']}--{gi.replace(' ', '-')}.wav"
        g.ghi_wav(RA / f, x)
        so.append({'vai': v, 'ma': c['Mã'], 'giong': gi, 'loi': c['Lời'], 'doc': chu_doc(c, ten), 'file': f, 'giay': round(dai, 1), 'len_xuong': round(nhun, 1)})
        print(f, so[-1]['giay'], so[-1]['len_xuong'], flush=True)
        (RA / ('thu.json' if a.thu else 'chay.json')).write_text(json.dumps(so, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
