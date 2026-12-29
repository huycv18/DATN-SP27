"""python tools/am-thanh/test_giong.py - không gọi mạng."""
import io, json, os, re, sys, tempfile, contextlib
from pathlib import Path
import numpy as np
from scipy.io import wavfile

import giong as g

g.GOC_THAT = g.GOC  # phần dưới trỏ GOC sang thư mục tạm
vai, cau = g.doc_kich_ban()
assert len(vai) == 5 and len(cau) == 42 and not g.BO & {c['Mã'] for c in cau}
assert all(c['Giọng'] in {v['Giọng'] for v in vai} and c['Lọc'] in ('Có', 'Không') for c in cau)
assert all(100 <= len(g.chu_thu(v, cau)) <= 1000 and len(g.ta_giong(v)) <= 1000 for v in vai)
assert not any(t in g.ta_giong(v) for v in vai for t in ('Ingrid', 'Linh', 'Ember', 'Novent'))


def manh(x, f):
    return np.abs(np.dot(x, np.exp(-2j * np.pi * f * np.arange(len(x)) / g.SR)))


# 0,5 s lặng, 1 s hai tông (100 Hz và 1 kHz), 0,5 s lặng
t = np.arange(g.SR_VAO) / g.SR_VAO
im = np.zeros(g.SR_VAO // 2)
x = np.r_[im, 0.02 * (np.sin(2 * np.pi * 100 * t) + np.sin(2 * np.pi * 1000 * t)), im]
for bo_dam in (False, True):
    y = g.xu_ly(x, g.SR_VAO, bo_dam)
    assert 1.0 <= len(y) / g.SR <= 1.15, len(y) / g.SR
    assert np.abs(y).max() <= 10 ** (-1 / 20)
    assert np.abs(y[:480]).max() > 0.001  # không lặng quá 10 ms ở đầu
    assert abs(20 * np.log10(np.sqrt(np.mean(y[2400:g.SR] ** 2))) + 20) < 2
    ti = manh(y, 100) / manh(y, 1000)
    assert ti < 0.2 if bo_dam else ti > 0.8, (bo_dam, ti)
try:
    g.xu_ly(np.zeros(g.SR_VAO), g.SR_VAO)
    raise AssertionError('lặng phải báo lỗi')
except ValueError:
    pass

# Chạy thật với mạng giả, trong thư mục tạm
tam = Path(tempfile.mkdtemp())
g.GOC, goi_ra = tam, []
(tam / 'ban-chay').mkdir()
os.environ['ELEVENLABS_API_KEY'] = 'khoa-gia-123'


def gia(khoa, duong, than=None):
    goi_ra.append((duong, than))
    if duong == '/user/subscription':
        return json.dumps({'tier': 'free'}).encode()
    if duong == '/text-to-voice/design':
        return json.dumps({'previews': [{'audio_base_64': 'AAAA', 'generated_voice_id': f'g{i}'} for i in range(3)]}).encode()
    if duong == '/text-to-voice':
        return json.dumps({'voice_id': 'v'}).encode()
    return (x * 32767).astype('<i2').tobytes()


g.goi = gia
ra = io.StringIO()
with contextlib.redirect_stdout(ra):
    g.main(['--thu'])
    g.main(['--chay', '--chon', '1,2,3,1,2'])
    so_lan = len(goi_ra)
    g.main(['--chay', '--chon', '1,2,3,1,2'])
assert len(goi_ra) == so_lan + 1  # chạy lại chỉ hỏi gói, không tạo lại gì
d = tam / 'ban-chay' / 'chi-de-thu'
assert len(list(d.glob('VO_*.wav'))) == 42 * 3 and (d / '.gitignore').read_text() == '*\n'
assert wavfile.read(d / 'VO_ING_01_1.wav')[0] == 48000
assert 'khoa-gia' not in ra.getvalue() + ''.join(f.read_text('utf-8') for f in tam.rglob('*') if f.suffix in ('.html', '.json'))
assert (tam / 'ban-chay' / 'nghe-thu-giong.html').read_text('utf-8').count('<audio') == 15
for argv in (['--chay', '--chon', '1,1'], ['--thu', '--kho', '--tran', '10']):
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            g.main(argv)
        raise AssertionError(argv)
    except SystemExit as e:
        assert e.code
del os.environ['ELEVENLABS_API_KEY']
try:
    g.main(['--thu'])
    raise AssertionError('thiếu khóa phải dừng')
except SystemExit as e:
    assert 'ELEVENLABS_API_KEY' in str(e.code)


# Phép đo của GDM cho 24 câu GD-175: chỉ soi file đã đưa vào am-thanh/goc/giong (chưa thu lại thì không có gì để soi)
def do_cau(x, sr):
    """(giây có tiếng kể cả khoảng nghỉ, các khoảng nghỉ giữa câu, mức dB của phần có tiếng)."""
    n = sr // 50  # khung 20 ms
    nl = np.sqrt([np.mean(x[i:i + n] ** 2) for i in range(0, len(x) - n + 1, n)])
    co = np.flatnonzero(nl > nl.max() / 56)  # lặng: thấp hơn khung to nhất 35 dB
    nghi = [(b - a - 1) / 50 for a, b in zip(co, co[1:]) if b - a > 1]
    return (co[-1] - co[0] + 1) / 50, nghi, 20 * np.log10(np.sqrt(np.mean(nl[co] ** 2)))


t1 = np.sin(2 * np.pi * 200 * np.arange(8000) / 8000)
giay, nghi, muc = do_cau(np.r_[0 * t1, t1, 0 * t1[:3600], .5 * t1, 0 * t1], 8000)
assert abs(giay - 2.45) < .03 and len(nghi) == 1 and abs(nghi[0] - .45) < .03 and abs(muc + 5) < .5

THAP_HON = {'VO_LIN_26': ('VO_LIN_25', 6), 'VO_BRA_06': ('VO_BRA_05', 4), 'VO_BRA_07': ('VO_BRA_05', 5)}
def soi(thu_muc):
    do, loi = {}, []
    for c in g.bang((g.GOC_THAT / 'ban-giao' / 'long-tieng' / 'kich-ban-thu-gd175.md').read_text(encoding='utf-8')):
        f = thu_muc / f"{c.get('Mã')}.wav"
        if 'Giây' not in c or not f.exists():
            continue
        sr, x = wavfile.read(f)
        giay, nghi, muc = do[c['Mã']] = do_cau(x / (32768 if x.dtype == np.int16 else 1), sr)
        chuan = float(c['Giây'].replace(',', '.'))
        if abs(giay / chuan - 1) > .2:
            loi.append(f"{c['Mã']}: dài {giay:.1f} s, kịch bản {chuan} s")
        if sum(d >= .35 for d in nghi) < c['Chỗ ngắt'].count('//'):
            loi.append(f"{c['Mã']}: thiếu khoảng nghỉ ở dấu //")
    for ma, (goc_cau, db) in THAP_HON.items():
        if ma in do and not (goc_cau in do and abs(do[goc_cau][2] - do[ma][2] - db) <= 1.5):  # shortcut: dung sai 1,5 dB tự đặt
            loi.append(f'{ma}: phải thấp hơn {goc_cau} {db} dB')
    return do, loi


do, loi = soi(g.GOC_THAT / 'am-thanh' / 'goc' / 'giong')
assert not loi, '\n'.join(loi)
print(f'đã soi {len(do)}/24 câu GD-175')
print('ĐẠT test_giong')

try:  # phần VieNeu chỉ chạy được bằng python của C:/Users/AHy/VieNeu-TTS
    import doc_vieneu as v
except ImportError:
    print('BỎ QUA doc_vieneu (không có librosa)')
else:
    ten = v.bang_doc()
    doc = {c['Mã']: v.chu_doc(c, ten) for c in cau}
    assert v.chu_doc({'Lời': 'Đây là Station Ember'}, ten) == 'Đây là xì tây sần em bơ'  # tên dài thay trước tên ngắn
    assert doc['VO_TIK_C18_0'].startswith('Ti cô')
    assert not [d for d in doc.values() if any(t in d for t in ten)]
    assert v.chu_doc({'Lời': 'Ember', 'Thẻ máy': 'cười'}, ten) == '[cười] Em bơ' and set(v.VAI) == {x['Giọng'] for x in vai}
    t = v.np.sin(2 * v.np.pi * 200 * v.np.arange(g.SR) / g.SR)
    for toc in (.92, 1.25):  # đổi tốc độ mà không đổi cao độ
        y = v.gian(t, toc)
        assert abs(v.np.argmax(abs(v.np.fft.rfft(y))) * g.SR / len(y) - 200) < 4 and abs(len(y) * toc / g.SR - 1) < .12
    assert len(v.rut_lang(v.np.concatenate([t, 0 * t, t]))) < 2.3 * g.SR
    ra2 = v.ghep([t, t], ['//'], 2.6)
    assert abs(len(ra2) / g.SR - 2.6) < .15 and abs(do_cau(ra2, g.SR)[1][0] - .6) < .2
    moi = g.GOC_THAT / 'ban-giao' / 'long-tieng' / 'kich-ban-thu-gd175.md'
    ten2 = v.bang_doc(moi)
    cau2 = [c for c in g.bang(moi.read_text(encoding='utf-8')) if c.get('Mã', '').startswith('VO_')]
    assert len(cau2) == 24 and {c['Giọng'] for c in cau2} <= set(v.VAI) and all(c['Lọc'] in ('Có', 'Không') for c in cau2)
    assert ten2['Cradle'] == 'crây đồ' and not [c for c in cau2 if any(t in v.chu_doc(c, ten2) for t in ten2)]
    print('ĐẠT doc_vieneu')
