"""Thu giọng khách VIP bản 2 (GD-198): Elonko, Trumbo, và câu của Linh, Ingrid trong các cảnh đó. Chỉ giọng có sẵn của VieNeu.

    C:/Users/AHy/VieNeu-TTS/venv/Scripts/python.exe projects/game-moi/tools/am-thanh/thu_vip.py [elonko|trumbo|tram]
    Không ghi vai thì thu cả ba. Thu xong chỉ nén lại các câu vừa thu, câu khác giữ nguyên byte.

Đổi giọng một ông: sửa VAI_VIP rồi chạy lệnh với tên ông đó. Chữ hiện trong game ở src/data/thoai.mjs, ở đây là lời đọc.
"""
import os, subprocess, sys
from pathlib import Path
import doc_vieneu as d  # đặt HF_HOME trước khi nạp VieNeu
import giong as g
import librosa
import numpy as np
from scipy.signal import butter, lfilter

RA = g.GOC / 'am-thanh' / 'goc' / 'giong'
# giọng, cao độ (nửa cung), chọn lượt đều giọng nhất (min) hay lên xuống nhất (max)
VAI_VIP = {'elonko': ('Quốc Tuấn', 1, min), 'trumbo': ('Thiền Tâm Đức', -2, max)}
SO_LUOT = 4


def s(chu, v=1.0, db=0, nghi=0.0):
    return chu, v, db, nghi


LOI = {'elonko': {
    'VO_FIZ_01': [s('Ờ...', .72, 0, .6), s('hai tuần nữa tới Xô lát. Chắc vậy.', .95, 0, .9), s('Thôi, năm sau.', 1.3)],
    'VO_FIZ_02': [s('Tự lái đó.', 1.05, 0, .35), s('An toàn, chín mươi chín, phẩy bảy.', .8, 0, .8), s('[cười] Nãy là phần còn lại.', 1.25)],
    'VO_FIZ_03': [s('Cháy, cháy đuôi hả?', 1.0, 0, .4), s('Không, đó là,', .75, 0, .8), s('dữ liệu.', .85, 0, .6), s('Mười bảy lần dữ liệu.', 1.3)],
    'VO_FIZ_04': [s('Trạm này,', .9, 0, .8), s('được. Ê lon cô mua.', 1.05, 0, .4), s('Đùa thôi. [cười]', 1.2, 0, 1.3), s('Bao nhiêu?', .8, -5)],
    'VO_FIZ_11': [s('Không bán?', 1.0, 0, .35), s('Ờ...', .7, 0, .8), s('vậy bán Ê lon cô cái lõi đẩy mạnh nhất bãi.', 1.3)],
    'VO_FIZ_05': [s('Mạnh cỡ nào?', 1.0, 0, .35), s('Ờ...', .72, 0, .6), s('nói ph, phần trăm đi.', 1.0, 0, .5), s('Phần trăm bự vô.', 1.25)],
    'VO_FIZ_06': [s('Miếng nào tới cũng tính.', 1.2, 0, .7), s('Khoan.', .9, 0, 1.0), s('Ngược?', .8, -4, .5), s('Ai nói ngược?', .8, -6)],
    'VO_FIZ_07': [s('Họ,', .75, 0, .7), s('có bán vé trước không?', 1.15)],
    'VO_FIZ_08': [s('Thầy!', .9, 2)],
    'VO_FIZ_09': [s('Nó chạy.', 1.0, 0, .6), s('Nó,', .9, 0, .4), s('không nổ.', .9, 0, 1.2), s('Ê lon cô, hơi thất vọng.', .85, -4)],
    'VO_FIZ_10': [s('Hai tuần nữa tới mỏ quặng gần đây.', 1.25, 0, 1.1), s('Năm sau.', .85, -2, .8), s('Cô nhắc Ê lon cô nha.', .92, -5)],
    'VO_FIZ_C1': [s('Chưa có? Ổn.', 1.0, 0, .4), s('Ê lon cô mới nổ xong,', 1.05, 0, .5), s('đang bận đọc dữ liệu. [cười]', 1.25)],
    'VO_FIZ_C2': [s('Cái này Ê lon cô làm hai ngày là xong.', 1.2, 0, .5), s('Hai ngày Ê lon cô.', 1.0, 0, 1.2), s('Ờ, cả tháng.', .85, -6)],
    'VO_FIZ_C3': [s('Ê lon cô không giục.', 1.0, 0, .5), s('Chỉ bán trước, vé coi trạm giao hàng.', 1.15, 0, .7), s('[cười] [cười]', 1.1)],
    'VO_FIZ_X1': [s('Ba ngày không nổ.', 1.1, 2, .9), s('Thiếu dữ liệu,', 1.0, 0, .6), s('trầm trọng.', .8, 1)],
    'VO_FIZ_X2': [s('Tự lái đậu đúng bến rồi!', 1.25, 2, .9), s('Bến người ta.', .8, -4, .7), s('[cười] Vậy là đúng tám chục phần trăm.', 1.2)],
    'VO_FIZ_X3': [s('Ê lon cô biết hỏi, ống lắp chiều nào rồi.', 1.15, 0, .5), s('Tiến, tiến hoá đó.', .95, 0, .3), s('[cười] [cười]', 1.1)],
}, 'trumbo': {
    'VO_DOB_01': [s('Trăm bô tới!', .82, 1, .7), s('Cập bến to nhất.', .75, 1, .9), s('To.', .65, 3, 1.3), s('Nhiều người nói vậy.', .88, -1)],
    'VO_DOB_02': [s('Ai cũng gọi Trăm bô, than trạm này nhỏ.', .95, 0, .6), s('Nhỏ xíu.', .68, -2, 1.0), s('Ghi tên vô là to.', .82, 2)],
    'VO_DOB_03': [s('Thằng Xì Khói toàn đồ bé.', .95, 0, .4), s('Buồn.', .68, -2, .7), s('Trăm bô cần đồ to.', .85, 1, .5), s('To nhất.', .65, 3)],
    'VO_DOB_04': [s('Một trăm tám mươi?', .9, 0, .5), s('Yếu.', .72, -3, .7), s('Ba trăm sáu mươi!', .82, 2, .6), s('Trăm bô thắng.', .8, 1, .7), s('Thắng đậm.', .65, 4)],
    'VO_DOB_05': [s('To thật.', .7, 2, .7), s('Không lọt cửa.', .85, 0, .5), s('Cửa dở.', .8, -2, .7), s('Bảng đẹp.', .75, 1, .4), s('Đẹp nhất.', .68, 2, .7), s('Tên là Trăm bô.', .82, 1)],
    'VO_DOB_06': [s('Trả gấp đôi.', .82, 1, .5), s('Vụ ngon.', .75, 1, .5), s('Người ta khóc luôn.', .85, 0, .9), s('Giờ thích Trăm bô gấp đôi đi.', .85, 1)],
    'VO_DOB_07': [s('Vậy,', .8, -9, .8), s('mấy người ghét Trăm bô hả?', .82, -9)],
    'VO_DOB_08': [s('Canh này nhỏ quá.', .85, -4, 1.3), s('Cho Trăm bô chén nữa.', .85, -9)],
    'VO_DOB_C1': [s('Chưa có?', .9, 0, .4), s('Trăm bô chờ giỏi.', .8, 1, .6), s('Giỏi nhất.', .65, 3, 1.0), s('Ai cũng gọi hỏi bí quyết.', .9)],
    'VO_DOB_C2': [s('Sơn tên chỗ để nó rồi.', .95, 0, .1), s('Sơn vàng.', .8, 1, .1), s('Vàng nhất.', .7, 2, .1), s('Cái sàn giờ đáng tiền.', .9, 1)],
    'VO_DOB_C3': [s('Làm lâu cũng được.', .9, -2, .7), s('Trăm bô thắng rồi.', .82, 1, .9), s('Chờ lâu nhất, cũng là thắng.', .78, 2)],
    'VO_DOB_X1': [s('Cả bãi nói cái bảng.', .9, 1, .5), s('Thằng Xì Khói khóc.', .9, 0, .4), s('Khóc to.', .7, 2, 1.0), s('Bảng to hơn.', .75, 1)],
    'VO_DOB_X2': [s('Ghé làm ăn.', .85, 0, .5), s('Tàu Trăm bô mạ vàng. Đẹp lắm.', .85, 1, 1.0), s('Nói tới đâu?', .9, -3, .9), s('Canh chín chưa?', .8, -2)],
    'VO_DOB_X3': [s('Cái chén này Trăm bô không đề tên đâu.', .88, 0, 1.4), s('Đề nhỏ thôi.', .85, -11)],
}}

# Linh và Ingrid: giọng Ngọc Huyền như mọi cảnh khác, chữ đúng như trên màn.
TRAM = {
    'VO_LIN_F01': ('Linh', 'Tàu ông vừa húc vô bến kìa.'),
    'VO_LIN_F03': ('Linh', 'Người Trái Đất cũng từng nổ rất nhiều tên lửa rồi mới bay được.'),
    'VO_LIN_F04': ('Linh', '...Có người bán.'),
    'VO_LIN_F05': ('Linh', 'Trạm báo có tàu vừa húc vô bến.'),
    'VO_LIN_D01': ('Linh', 'Ai đâu? Tối nay bến trống mà.'),
    'VO_LIN_D02': ('Linh', 'Ghét thì ai nấu cho ông ăn? Ngồi xuống đi, canh nguội bây giờ.'),
    'VO_ING_F01': ('Ingrid', 'Ống xả lắp ngược. Đừng lắp thêm gì mạnh vào đó.'),
    'VO_ING_F02': ('Ingrid', 'Trăm phần trăm. Ống ngược thì ông tới Solace thành trăm miếng.'),
    'VO_ING_F03': ('Ingrid', 'Lật lại. Siết bốn con ốc. Đừng dùng vé làm gioăng.'),
    'VO_ING_F04': ('Ingrid', 'Nghe tiếng là biết. Ống xả lắp ngược. Đừng lắp thêm gì mạnh.'),
    'VO_ING_D01': ('Ingrid', 'Một trăm tám mươi Tally.'),
    'VO_ING_D02': ('Ingrid', 'Tiền thừa cầm về. Tôi không bán cái đó.'),
}


def cum(may, chu, giong, chon):
    ra = []
    for k in range(SO_LUOT):
        np.random.seed(k)
        x = d.rut_lang(g.xu_ly(np.asarray(may.infer(chu, voice=giong, temperature=.85 + .05 * k, top_k=50), float), g.SR))
        ra.append((len(x) / g.SR, d.len_xuong(x), x))
    giua = np.median([l[0] for l in ra])  # lượt dài bất thường hay là đọc thêm tiếng
    return chon((l for l in ra if .8 * giua <= l[0] <= 1.2 * giua), key=lambda l: l[1])[2]


def loc(x, ai):
    if ai == 'trumbo':  # hơi mũi: nhấn dải 800 tới 1500 Hz
        b, a = butter(2, [800, 1500], 'bandpass', fs=g.SR)
        return x + lfilter(b, a, x)
    b, a = butter(1, 250, 'highpass', fs=g.SR)  # giọng mỏng
    return lfilter(b, a, x)


def doc_vip(may, ai, phan):
    giong, cung, chon = VAI_VIP[ai]
    doan = []
    for chu, v, db, nghi in phan:
        x = librosa.effects.pitch_shift(d.gian(cum(may, chu, giong, chon), v), sr=g.SR, n_steps=cung)
        doan += [g.xu_ly(loc(x, ai), g.SR) * 10 ** (db / 20), np.zeros(int(nghi * g.SR))]
    x = np.concatenate(doan)
    return x / max(1, np.abs(x).max() / .8)  # chừa đỉnh cho Opus


def main(vai):
    from vieneu import Vieneu
    may = Vieneu()
    ten = {**d.bang_doc(), 'Solace': 'Xô lát', 'Tally': 'ta li'}
    RA.mkdir(parents=True, exist_ok=True)
    moi = []
    for ai in vai:
        if ai == 'tram':
            d.SO_LUOT = 5
            cau = ((ma, d.doc(may, {'Giọng': ai_, 'Lời': loi, 'Lọc': '', 'Mã': ma}, ten)) for ma, (ai_, loi) in TRAM.items())
        else:
            cau = ((ma, doc_vip(may, ai, phan)) for ma, phan in LOI[ai].items())
        for ma, x in cau:
            g.ghi_wav(RA / f'{ma}.wav', x)
            moi.append(ma)
            print('xong', ma, round(len(x) / g.SR, 2), flush=True)
    node = Path.home() / 'AppData/Local/Programs/Microsoft VS Code/Code.exe'
    sys.exit(subprocess.run([str(node), 'tools/am-thanh/nen.mjs', 'giong', ','.join(moi)], cwd=g.GOC, env={**os.environ, 'ELECTRON_RUN_AS_NODE': '1'}).returncode)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[1:] or ['elonko', 'trumbo', 'tram'])
