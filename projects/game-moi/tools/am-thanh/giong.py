"""Tạo giọng AI cho kịch bản chương 1 (GD-128) qua ElevenLabs. Khóa đọc từ biến môi trường ELEVENLABS_API_KEY.

    python tools/am-thanh/giong.py --kho                      đếm câu và ký tự, không gọi mạng
    python tools/am-thanh/giong.py --thu                      mỗi vai 3 giọng ứng viên, trang nghe chọn
    python tools/am-thanh/giong.py --chay --chon 1,1,1,1,1    đọc cả kịch bản bằng giọng đã chọn (thứ tự như trên trang)

--tran N: dừng nếu lần chạy tốn hơn N ký tự (mặc định 10000). --khong-the: không chèn thẻ cảm xúc v3.
Gói miễn phí không cho dùng thương mại, file tạo ra nằm ở ban-chay/chi-de-thu và không vào repo.
"""
import argparse, base64, html, json, os, re, sys, urllib.error, urllib.request
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt

GOC = Path(__file__).resolve().parents[2]
KICH_BAN = GOC / 'ban-giao' / 'long-tieng' / 'kich-ban-thu.md'
API = 'https://api.elevenlabs.io/v1'
MAU_TTS, MAU_THIET_KE = 'eleven_v3', 'eleven_ttv_v3'  # đều đọc được tiếng Việt
# shortcut: xin pcm 24 kHz vì tài liệu không nói rõ gói nào được 48 kHz, đổi khi đã biết gói của Lead
SR_VAO, SR = 24000, 48000
BO = {'VO_EMB_08', 'VO_EMB_09', 'VO_EMB_10'}
SO_LAN = 3
# Thẻ cảm xúc của v3 (tiếng Anh, trong ngoặc vuông), dò theo chữ ở cột Cảm xúc. Không khớp thì không chèn.
THE = [('thì thào', 'whispers'), ('rùng mình', 'whispers'), ('mỏi mệt', 'tired'), ('vỡ òa', 'excited'), ('hào hứng', 'excited'),
       ('hí hửng', 'excited'), ('nhấp nhổm', 'impatient'), ('sốt ruột', 'impatient'), ('bực', 'annoyed'), ('ra lệnh', 'firmly'),
       ('giục', 'firmly'), ('xúc động', 'emotional'), ('ngượng', 'shy'), ('lo', 'worried'), ('mừng', 'happy'), ('vui', 'happy'),
       ('ấm', 'warmly'), ('phẳng', 'calm')]


def bang(van_ban):
    """Mọi hàng của mọi bảng markdown, khóa theo tên cột."""
    cot = None
    for dong in van_ban.splitlines():
        if not dong.startswith('|'):
            cot = None
            continue
        o = [c.strip() for c in dong.strip('|').split('|')]
        if cot is None:
            cot = o
        elif set(o[0]) - set('-: '):
            yield dict(zip(cot, o))


def doc_kich_ban(duong=KICH_BAN):
    hang = list(bang(Path(duong).read_text(encoding='utf-8')))
    vai = [h for h in hang if 'Câu thử giọng' in h]
    cau = [h for h in hang if h.get('Mã', '').startswith('VO_') and h['Mã'] not in BO]
    return vai, cau


def chu_gui(cau, the=True):
    cam = cau['Cảm xúc'].lower()
    nhan = next((t for tu, t in THE if re.search(rf'\b{tu}\b', cam)), None) if the else None
    return f"[{nhan}] {cau['Lời']}" if nhan else cau['Lời']


def ta_giong(v):
    """Lời tả gửi lên dịch vụ: chỉ tính chất giọng, không có cột nói vai là ai."""
    return (f"Vietnamese voice. Độ tuổi nghe ra: {v['Tuổi nghe ra']}. Chất giọng: {v['Chất giọng']}. Tốc độ: {v['Tốc độ']}. "
            f"Giọng vùng miền: {v['Giọng Việt đề xuất']}. Tránh: {v['Tránh']}.")[:1000]


def chu_thu(v, cau):
    """Câu thử giọng, ghép thêm lời của chính vai đó cho đủ 100 ký tự mà Voice Design đòi."""
    chu = v['Câu thử giọng']
    for c in cau:
        if len(chu) >= 100:
            break
        if c['Giọng'] == v['Giọng'] and c['Lời'] not in chu:
            chu += ' ' + c['Lời']
    while len(chu) < 100:
        chu += ' ' + v['Câu thử giọng']
    return chu[:1000]


def goi(khoa, duong, than=None):
    req = urllib.request.Request(API + duong, data=None if than is None else json.dumps(than).encode(),
                                 headers={'xi-api-key': khoa, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        loi = e.read().decode('utf-8', 'replace').replace(khoa, '***')[:500]
        sys.exit(f'ElevenLabs trả lỗi {e.code} ở {duong.split("?")[0]}: {loi}')
    except urllib.error.URLError as e:
        sys.exit(f'Không nối được ElevenLabs: {e.reason}')


def mien_phi(khoa):
    """Không đọc được gói (khóa thiếu quyền) thì coi là miễn phí cho an toàn."""
    try:
        return str(json.loads(goi(khoa, '/user/subscription'))['tier']).startswith('free')
    except SystemExit as e:
        print(f'{e}\nKhông đọc được gói, coi là gói miễn phí (file chỉ để thử).')
        return True


def thu_muc(free):
    d = GOC / 'ban-chay' / 'chi-de-thu' if free else GOC / 'am-thanh' / 'goc' / 'giong'
    d.mkdir(parents=True, exist_ok=True)
    if free:
        (d / '.gitignore').write_text('*\n', encoding='utf-8')
    return d


def xu_ly(x, sr, bo_dam=False):
    """x float mono. Cắt lặng hai đầu, lọc bộ đàm nếu cần, cân RMS về -20 dBFS với đỉnh dưới -1 dBFS, ra 48 kHz."""
    x = resample_poly(np.asarray(x, float), SR, sr)
    if bo_dam:
        x = sosfilt(butter(4, [300, 3400], 'bandpass', fs=SR, output='sos'), x)
        x = np.tanh(3 * x / max(np.abs(x).max(), 1e-9))
    khung = SR // 200
    muc = np.array([np.sqrt(np.mean(x[i:i + khung] ** 2)) for i in range(0, len(x), khung)])
    co = np.flatnonzero(muc > muc.max() * 10 ** (-40 / 20)) if len(muc) and muc.max() > 1e-4 else []
    if not len(co):
        raise ValueError('Âm trả về toàn lặng')
    x = x[max(co[0] * khung - SR // 200, 0):(co[-1] + 1) * khung + SR // 10].copy()
    n = min(SR // 200, len(x) // 2)  # vuốt 5 ms cho khỏi lụp bụp
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    x *= 10 ** (-20 / 20) / np.sqrt(np.mean(muc[co] ** 2))
    dinh, tran = np.abs(x).max(), 10 ** (-1.2 / 20)
    return x * min(1, tran / dinh)


def ghi_wav(duong, x):
    wavfile.write(duong, SR, np.round(x * 32767).astype(np.int16))


def kiem_tran(ton, tran):
    if ton > tran:
        sys.exit(f'Dừng: lần này tốn khoảng {ton} ký tự, vượt trần {tran}. Tăng --tran nếu chấp nhận.')


def doc_so(d):
    f = d / 'giong.json'
    return json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}


def ghi_so(d, so):
    (d / 'giong.json').write_text(json.dumps(so, ensure_ascii=False, indent=1), encoding='utf-8')


def trang(vai, so, d):
    duong = os.path.relpath(d, GOC / 'ban-chay').replace('\\', '/')
    khoi = ''.join(
        f"<h2>{html.escape(v['Giọng'])}</h2><p>{html.escape(ta_giong(v))}</p>"
        + ''.join(f'<p><label><input type="radio" name="v{i}" value="{k}"> {k} </label><audio controls src="{duong}/{u["file"]}"></audio></p>'
                  for k, u in enumerate(so[v['Giọng']]['ung_vien'], 1))
        for i, v in enumerate(vai))
    (GOC / 'ban-chay' / 'nghe-thu-giong.html').write_text(
        '<!doctype html><meta charset="utf-8"><title>Chọn giọng</title><style>body{font:16px sans-serif;max-width:640px;margin:2em auto}'
        'audio{vertical-align:middle}code{font-size:18px}</style><h1>Nghe và chọn mỗi vai một giọng</h1>' + khoi +
        f'<p>Lệnh chạy: <code id="l">chọn đủ {len(vai)} vai</code></p><script>onchange=()=>{{const c=[...Array({len(vai)})].map((_,i)=>'
        'document.querySelector(`[name=v${i}]:checked`)?.value);if(c.every(Boolean))'
        "document.getElementById('l').textContent='python tools/am-thanh/giong.py --chay --chon '+c.join(',')}</script>",
        encoding='utf-8')


def thu(khoa, vai, cau, tran):
    d = thu_muc(mien_phi(khoa))
    so = doc_so(d)
    can = [v for v in vai if len(so.get(v['Giọng'], {}).get('ung_vien', [])) < 3]  # có rồi thì không tốn lại
    kiem_tran(sum(len(chu_thu(v, cau)) for v in can), tran)
    for v in can:
        i = vai.index(v) + 1
        tra = json.loads(goi(khoa, '/text-to-voice/design', {
            'voice_description': ta_giong(v), 'model_id': MAU_THIET_KE, 'text': chu_thu(v, cau)}))
        ung = []
        for k, p in enumerate(tra['previews'][:3], 1):
            (d / f'vai{i}-{k}.mp3').write_bytes(base64.b64decode(p['audio_base_64']))
            ung.append({'file': f'vai{i}-{k}.mp3', 'generated_voice_id': p['generated_voice_id']})
        so[v['Giọng']] = {'ung_vien': ung}
        ghi_so(d, so)
        print(f"Xong {v['Giọng']}: {len(ung)} ứng viên")
    trang(vai, so, d)
    print('Mở ban-chay/nghe-thu-giong.html để nghe chọn.')


def viec_can(d, cau, the):
    """Các lần đọc chưa có file, chạy lại không tốn lần nữa."""
    return [(c, k, chu_gui(c, the)) for c in cau for k in range(1, SO_LAN + 1) if not (d / f"{c['Mã']}_{k}.wav").exists()]


def chay(khoa, vai, cau, chon, tran, the):
    free = mien_phi(khoa)
    d = thu_muc(free)
    # Lên gói trả phí vẫn dùng được giọng đã chọn lúc thử, chỉ file âm là phải tạo lại.
    so = doc_so(d) or doc_so(GOC / 'ban-chay' / 'chi-de-thu')
    if len(chon) != len(vai) or any(v['Giọng'] not in so or not 1 <= k <= len(so[v['Giọng']]['ung_vien']) for v, k in zip(vai, chon)):
        sys.exit(f'Cần --chon đủ {len(vai)} số (xem ban-chay/nghe-thu-giong.html), và đã chạy --thu trước.')
    viec = viec_can(d, cau, the)
    kiem_tran(sum(len(chu) for _, _, chu in viec), tran)
    ma_giong = {}
    for i, (v, k) in enumerate(zip(vai, chon), 1):
        u = so[v['Giọng']]['ung_vien'][k - 1]
        if 'voice_id' not in u:  # lưu giọng đã chọn vào thư viện, một lần
            u['voice_id'] = json.loads(goi(khoa, '/text-to-voice', {
                'voice_name': f'vai{i}-ung-vien{k}', 'voice_description': ta_giong(v),
                'generated_voice_id': u['generated_voice_id']}))['voice_id']
            ghi_so(d, so)
        ma_giong[v['Giọng']] = u['voice_id']
    for c, k, chu in viec:
        am = goi(khoa, f"/text-to-speech/{ma_giong[c['Giọng']]}?output_format=pcm_{SR_VAO}",
                 {'text': chu, 'model_id': MAU_TTS, 'language_code': 'vi', 'seed': k})
        x = np.frombuffer(am, '<i2') / 32768
        ghi_wav(d / f"{c['Mã']}_{k}.wav", xu_ly(x, SR_VAO, c['Lọc'] == 'Có'))
        print(f"Xong {c['Mã']}_{k}")
    print(f'{len(viec)} file mới ở {d.relative_to(GOC).as_posix()}')


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--thu', action='store_true')
    ap.add_argument('--chay', action='store_true')
    ap.add_argument('--kho', action='store_true', help='chỉ đếm, không gọi mạng')
    ap.add_argument('--chon', default='', type=lambda s: [int(x) for x in s.split(',') if x])
    ap.add_argument('--tran', default=10000, type=int)
    ap.add_argument('--khong-the', action='store_true')
    a = ap.parse_args(argv)
    if not (a.thu or a.chay or a.kho):
        ap.error('chọn --kho, --thu hoặc --chay')
    vai, cau = doc_kich_ban()
    if a.kho:
        ton = 0
        if a.thu or not a.chay:
            n = sum(len(chu_thu(v, cau)) for v in vai)
            print(f'--thu: {len(vai)} vai, {n} ký tự (ước, tài liệu không nói Voice Design tính tiền ra sao)')
            ton += n
        if a.chay or not a.thu:
            n = SO_LAN * sum(len(chu_gui(c, not a.khong_the)) for c in cau)
            print(f'--chay: {len(cau)} câu x {SO_LAN} lần, {n} ký tự')
            ton += n
        print(f'Tổng: {ton} ký tự, trần {a.tran}')
        kiem_tran(ton, a.tran)
        return
    khoa = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    if not khoa:
        sys.exit('Thiếu khóa: đặt biến môi trường ELEVENLABS_API_KEY rồi chạy lại.')
    if a.thu:
        thu(khoa, vai, cau, a.tran)
    if a.chay:
        chay(khoa, vai, cau, a.chon, a.tran, not a.khong_the)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
    main()
