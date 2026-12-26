"""Đợt 2 của âm MVP còn thiếu: 20 tiếng người chơi gặp nhiều mà đang im. Bản nghe thử, chưa vào game và gói.

  python -X utf8 tools/am-thanh/tao_dot2.py
Ra am-thanh/goc/thu/<Tên>.wav và ban-chay/nghe-thu-am-dot2.html ở gốc repo. Huy duyệt xong mới chuyển hàm sang tao.py.
Tên, nghĩa, lúc kêu đọc từ tab AUDIO ASSETS LIST. Một tiến trình, nhẹ máy.
"""
import base64
import csv
import html
import io
import json
import wave
from pathlib import Path

from tao import GOC, chuan  # tao đặt số luồng trước khi nạp numpy
import numpy as np

from dsp import SR, bao, bao_hoa, can, dat, dinh, dinh_that, duong, go, hat, lach_tach, loc, mau, mode, nhieu_ve, phong, qua_mu, sin_theo, troi, truc, vang

GAME = GOC.parent


def chuong(r, f, giay, tat, muc):
    """Một nốt chuông máy, cùng chất với product_ready."""
    return can(go(r, mau(giay), [(f, 1, tat), (f * 2.76, 0.22, tat * 0.3), (f * 5.4, 0.08, tat * 0.1)], 0.7, 0.15), muc)


def gio(r, giay, diem_hz, diem_muc, rong=0.45, muc=-20):
    """Luồng nhiễu có đỉnh cộng hưởng chạy theo diem_hz."""
    n = mau(giay)
    f = duong(n, diem_hz)
    return can(nhieu_ve(r, n, lambda t, hz: dinh(hz, f[np.clip((t * SR).astype(int), 0, n - 1)], rong)) * bao(n, diem_muc), muc)


def xep(giay, *lop):
    x = np.zeros(mau(giay))
    for tieng, luc in lop:
        dat(x, tieng, luc)
    return x


# ---- Giao diện ----

def mo_bang(r):
    return xep(0.22, (gio(r, 0.16, [(0, 700), (0.16, 2600)], [(0, 0.05), (0.05, 1), (0.16, 0.001)]), 0), (chuong(r, 1046.5, 0.12, 0.03, -24), 0.08))


def dong_bang(r):
    return xep(0.22, (gio(r, 0.16, [(0, 2600), (0.16, 600)], [(0, 0.05), (0.03, 1), (0.16, 0.001)]), 0), (chuong(r, 698.5, 0.12, 0.03, -24), 0.07))


def chu_tiep(r):
    return can(go(r, mau(0.05), [(1900, 1, 0.006), (3100, 0.5, 0.004)], 0.25), -22)


def goi_y(r):
    n = mau(0.3)
    return sin_theo(duong(n, [(0, 784), (0.3, 784)])) * bao(n, [(0, 0.02), (0.015, 1), (0.1, 0.5), (0.3, 0.001)])


def mua_xong(r):
    xu = [(go(r, mau(0.2), mode(r, f, 6, 0.03, 0.4), 0.2), l) for f, l in ((2100, 0), (2500, 0.07), (1800, 0.13))]
    return xep(0.9, *[(can(x, -20), l) for x, l in xu], (chuong(r, 1318.5, 0.6, 0.14, -17), 0.24))


def khong_du(r):
    return xep(0.3, *[(can(go(r, mau(0.12), [(170, 1, 0.022), (268, 0.7, 0.016), (590, 0.25, 0.008)], 1.6, 0.4), m), l) for l, m in ((0, -18), (0.1, -20))])


# ---- Trong chuyến ----

def ha_quai(r):
    m = mau(0.6)
    than = can(sin_theo(duong(m, [(0, 190), (0.08, 90), (0.6, 42)])) * bao(m, [(0, 0.05), (0.008, 1), (0.2, 0.4), (0.6, 0.001)]), -17)
    vo = can(lach_tach(r, m, 900 * np.exp(-truc(m) / 0.09), [(420, 0.8, 0.012), (780, 0.7, 0.01), (1500, 0.5, 0.006)], tan=0.5), -18)
    xi = gio(r, 0.55, [(0, 1100), (0.55, 260)], [(0, 0.01), (0.04, 1), (0.55, 0.001)], 0.6, -23)
    return qua_mu(bao_hoa(xep(0.8, (than, 0), (vo, 0.01), (xi, 0.05)), 1.4), he=0.7)


def tether_truot_vo(r):
    """Trúng mà chưa bắt được: tiếng xẹt cụt."""
    m = mau(0.2)
    xet = can(lach_tach(r, m, 2600 * np.exp(-truc(m) / 0.04), [(1700, 1, 0.003), (2900, 0.6, 0.002)]), -18)
    ngat = can(sin_theo(duong(m, [(0, 520), (0.2, 170)])) * bao(m, [(0, 0.05), (0.004, 1), (0.07, 0.15), (0.09, 0.0005), (0.2, 0.0001)]), -20)
    return xep(0.24, (xet, 0), (ngat, 0))


def tether_sap_thoat(r):
    """Vòng 1 giây liền mạch: rung đứt quãng và bíp nhanh."""
    n = mau(1.0)
    t = truc(n)
    rung = (np.sin(2 * np.pi * 96 * t) + 0.5 * np.sin(2 * np.pi * 193 * t)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 14 * t)))
    bip = np.sin(2 * np.pi * 1240 * t) * np.clip(np.sin(2 * np.pi * 8 * t) * 4, 0, 1)
    return can(loc(np.tile(rung, 3), 'low', 900, 1)[n:2 * n], -21, True) + can(bip, -25, True)


def tether_dut(r):
    m = mau(0.5)
    day = can(sin_theo(duong(m, [(0, 430), (0.03, 190), (0.5, 55)])) * bao(m, [(0, 0.05), (0.003, 1), (0.1, 0.35), (0.5, 0.001)]), -17)
    tach = can(go(r, mau(0.1), mode(r, 820, 6, 0.012), 0.2), -18)
    return qua_mu(xep(0.6, (tach, 0), (day, 0.005)), he=0.6)


def te_liet(r):
    m = mau(0.85)
    kim = can(go(r, mau(0.12), [(240, 1, 0.018), (660, 0.6, 0.01), (2100, 0.3, 0.004)], 0.5, 0.6), -17)
    dien = can(lach_tach(r, mau(0.3), 1400 * np.exp(-truc(mau(0.3)) / 0.1), [(2400, 1, 0.003), (3700, 0.5, 0.002)]), -21)
    u = can((sin_theo(duong(m, [(0, 150), (0.85, 132)])) + 0.4 * sin_theo(duong(m, [(0, 302), (0.85, 266)]))) * (1 + 0.3 * np.sin(2 * np.pi * 22 * truc(m)))
            * bao(m, [(0, 0.01), (0.06, 1), (0.4, 0.45), (0.85, 0.001)]), -23)
    return qua_mu(xep(0.95, (kim, 0), (dien, 0.03), (u, 0.05)), he=0.5)


def qua_dai(r):
    return xep(1.1, (gio(r, 0.9, [(0, 220), (0.45, 1100), (0.9, 320)], [(0, 0.01), (0.45, 1), (0.9, 0.001)], 0.7, -23), 0),
               (chuong(r, 587.3, 0.7, 0.2, -23), 0.4))


def tui_day(r):
    return xep(0.42, *[(can(go(r, mau(0.14), [(440, 1, 0.04), (622, 0.8, 0.03), (1320, 0.2, 0.01)], 1.0, 0.2), -18), l) for l in (0, 0.14)])


def that_bai(r):
    """Ba nốt đi xuống, tắt dần, không chói."""
    lop = []
    for f, l, muc in ((392, 0, -20), (311.1, 0.42, -22), (233.1, 0.9, -24)):
        m = mau(1.3)
        lop.append((can((sin_theo(duong(m, [(0, f), (1.3, f * 0.97)])) + 0.25 * sin_theo(duong(m, [(0, f * 2), (1.3, f * 1.94)])))
                        * bao(m, [(0, 0.02), (0.08, 1), (0.6, 0.35), (1.3, 0.001)]), muc), l))
    x = xep(2.3, *lop, (gio(r, 2.0, [(0, 900), (2.0, 180)], [(0, 0.02), (0.3, 1), (2.0, 0.001)], 0.6, -30), 0))
    return vang(x, phong(r, 1.2, 25, 1800), 0.25)


def ve_tram(r):
    x = xep(1.6, (gio(r, 1.0, [(0, 500), (1.0, 1900)], [(0, 0.01), (0.25, 1), (1.0, 0.001)], 0.8, -26), 0),
            *[(chuong(r, f, 1.1, 0.3, -20), l) for f, l in ((523.3, 0.12), (784, 0.3), (1046.5, 0.5))])
    return vang(x, phong(r, 0.8, 20, 3000), 0.18)


# ---- Trạm và cảng ----

def khoa_buong(r):
    nang = lambda f: can(go(r, mau(0.35), mode(r, f, 8, 0.06, 0.6), 1.2, 0.5), -17)
    hoi = gio(r, 0.5, [(0, 3200), (0.5, 1400)], [(0, 0.02), (0.03, 1), (0.5, 0.001)], 0.5, -24)
    return vang(xep(1.1, (nang(130), 0), (nang(180), 0.22), (hoi, 0.3), (chuong(r, 659.3, 0.4, 0.09, -23), 0.6)), phong(r, 0.5, 12, 2500), 0.14)


def che_xong(r):
    return xep(0.7, (chuong(r, 1567.98, 0.7, 0.18, -18), 0), (can(go(r, mau(0.1), mode(r, 500, 6, 0.012), 0.5), -23), 0))


def xu_tally(r):
    return xep(0.45, (can(go(r, mau(0.3), mode(r, 2300, 6, 0.05, 0.4), 0.2), -19), 0), (chuong(r, 1975.5, 0.35, 0.09, -21), 0.05))


def tau_du_hang(r):
    x = xep(1.3, *[(chuong(r, f, 0.9, 0.24, -19), l) for f, l in ((523.3, 0), (659.3, 0.11), (784, 0.22), (1046.5, 0.36))])
    return vang(x, phong(r, 0.6, 16, 3000), 0.15)


def het_ngay(r):
    m = mau(1.8)
    may = can((sin_theo(duong(m, [(0, 210), (1.8, 48)])) + 0.4 * sin_theo(duong(m, [(0, 420), (1.8, 96)]))) * bao(m, [(0, 0.02), (0.15, 1), (1.1, 0.4), (1.8, 0.001)]), -23)
    cua = can(go(r, mau(0.35), [(92, 1, 0.07), (170, 0.7, 0.05), (410, 0.3, 0.02)], 3.0, 0.5), -18)
    xi = gio(r, 0.6, [(0, 2400), (0.6, 700)], [(0, 0.02), (0.08, 1), (0.6, 0.001)], 0.5, -26)
    return vang(xep(2.1, (xi, 0), (cua, 0.45), (may, 0.3)), phong(r, 0.7, 15, 2000), 0.15)


# tên: (nhóm, hàm). Nhóm quyết mức LUFS, như tao.py.
BANG = {
    'UI_Panel_Open': ('giao-dien', mo_bang), 'UI_Panel_Close': ('giao-dien', dong_bang), 'UI_Dialog_Advance': ('giao-dien', chu_tiep),
    'UI_Tutorial_Pop': ('giao-dien', goi_y), 'UI_Purchase_Done': ('giao-dien', mua_xong), 'UI_Not_Enough_Tally': ('giao-dien', khong_du),
    'SFX_Enemy_Defeated': ('mot-lan', ha_quai), 'SFX_Tether_Weak_Hit': ('mot-lan', tether_truot_vo), 'SFX_Tether_Slip': ('lap', tether_sap_thoat),
    'SFX_Tether_Break': ('mot-lan', tether_dut), 'SFX_Stun': ('mot-lan', te_liet), 'SFX_Zone_Cross': ('mot-lan', qua_dai),
    'SFX_Bag_Full': ('canh-bao', tui_day), 'SFX_Expedition_Fail': ('mot-lan', that_bai), 'SFX_Return_Station': ('mot-lan', ve_tram),
    'SFX_Pod_Lock': ('mot-lan', khoa_buong), 'SFX_Craft_Done': ('mot-lan', che_xong), 'SFX_Tally_Coin': ('mot-lan', xu_tally),
    'SFX_Ship_Served': ('mot-lan', tau_du_hang), 'SFX_Day_End': ('mot-lan', het_ngay),
}


def main():
    with open(GAME / 'gdd/sheet/AUDIO ASSETS LIST.tsv', encoding='utf-8', newline='') as f:
        tab = {d['Name']: d for d in csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE)}
    da_co = {a['ten'] for a in json.loads((GOC / 'danh-sach.json').read_text(encoding='utf-8'))}
    assert len(BANG) <= 20 and not set(BANG) & da_co and set(BANG) <= set(tab), 'chỉ nhận âm có trong tab mà chưa có file, tối đa 20'
    (GOC / 'goc/thu').mkdir(parents=True, exist_ok=True)
    hang = []
    for ten, (nhom, ham) in BANG.items():
        x = chuan(ham(hat(ten)), nhom, nhom == 'lap')
        giay, dinh_db = len(x) / SR, dinh_that(x)
        assert 0.04 < giay < 3 and -30 < dinh_db <= -1, (ten, giay, dinh_db)
        if nhom == 'lap':
            assert abs(x[0] - x[-1]) <= 2 * np.abs(np.diff(x)).max(), (ten, 'mối nối kêu tách')
        dem = io.BytesIO()
        with wave.open(dem, 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(np.round(np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
        (GOC / f'goc/thu/{ten}.wav').write_bytes(dem.getvalue())
        d = tab[ten]
        lap = ' loop' if nhom == 'lap' else ''
        hang.append(f'<tr><td><code>{ten}</code></td><td>{html.escape(d["Mô tả"])}</td><td>{html.escape(d["Sự kiện phát"])}</td>'
                    f'<td><audio controls{lap} preload="auto" src="data:audio/wav;base64,{base64.b64encode(dem.getvalue()).decode()}"></audio></td></tr>')
        print(f'{ten}: {giay:.2f} s, đỉnh {dinh_db:.1f} dBFS')
    trang = ('<!doctype html><html lang="vi"><meta charset="utf-8"><title>Nghe thử âm đợt 2 - The Novent</title>'
             '<style>body{font:15px system-ui;margin:24px;background:#10141c;color:#dde4f0}table{border-collapse:collapse}'
             'td,th{border-bottom:1px solid #2a3244;padding:8px 10px;text-align:left;vertical-align:middle}audio{width:260px}</style>'
             f'<h1>{len(hang)} âm mới, nghe thử</h1><p>Chưa vào game. Ghi lại tên âm nào cần sửa.</p>'
             f'<table><tr><th>Tên</th><th>Nghe ra sao</th><th>Lúc nào kêu</th><th>Nghe</th></tr>{"".join(hang)}</table></html>')
    ra = GAME.parents[1] / 'ban-chay/nghe-thu-am-dot2.html'
    ra.write_text(trang, encoding='utf-8')
    print(f'{ra.name}: {ra.stat().st_size / 2**20:.1f} MB')


if __name__ == '__main__':
    main()
