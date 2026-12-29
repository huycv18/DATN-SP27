"""GD-153: khoan đập kiểu búa hơi. Nhịp "kình kịch" là thứ nghe rõ nhất, mô tơ chỉ làm nền.

"kịch" nằm đúng đầu mỗi nửa giây, trùng tia đá drill_bite của game. tao.py lấy bản B (2 cặp) làm SFX_Mine_Drill.
Trang nghe thử ba tốc độ:  python -X utf8 tools/am-thanh/khoan.py <file.html>   (chạy ở projects/game-moi)
"""
import base64
import io
import sys
import wave
from pathlib import Path

import numpy as np

from dsp import SR, bao, can, dat, dinh_that, do_to, duong, go, hat, lach_tach, loc, mau, pho, qua_mu, sin_theo, trong_so_k, truc

VONG = 2.0  # giây, bốn nhịp khoan của game, đủ dài để các cú khác nhau chút ít mà không nghe ra vòng
NHIP = 0.5


def kinh(r, cao=1.0):
    """Pít tông nặng: cú thụi trầm và thân kim loại ngân ngắn."""
    n = mau(0.13)
    than = sin_theo(duong(n, [(0, 190 * cao), (0.018, 108 * cao), (0.13, 76 * cao)])) * bao(n, [(0, 0.05), (0.002, 1), (0.025, 0.4), (0.06, 0.05), (0.13, 0.0002)])
    sat = go(r, n, [(247 * cao, 1, 0.02), (431 * cao, 0.9, 0.016), (703 * cao, 0.6, 0.011), (1130 * cao, 0.3, 0.006)], 1.2, 0.45)
    return can(than, -12) + can(sat, -13)


def kich(r, cao=1.0):
    """Mũi đập vào đá: ngắn, khô, cao hơn hẳn."""
    n = mau(0.05)
    da = go(r, n, [(1220 * cao, 1, 0.005), (1930 * cao, 0.9, 0.0045), (2850 * cao, 0.7, 0.0035), (4100 * cao, 0.4, 0.0025)], 0.14, 0.6)
    tach = loc(r.standard_normal(n), 'band', [1100, 4800]) * bao(n, [(0, 1), (0.003, 0.35), (0.01, 0.02), (0.05, 0.0001)])
    return can(da, -12) + can(tach, -15)


def _moto(r, f):
    p = 2 * np.pi * np.cumsum(f) / SR
    return sum(np.sin(k * p + r.uniform(0, 6)) * k ** -0.9 for k in range(1, 14))


def lop_vong(so, ten='SFX_Mine_Drill'):
    """Ba lớp riêng của vòng khoan với so cặp đập mỗi nửa giây: (nhịp đập, mô tơ, vụn đá). Tách ra để đo được từng lớp."""
    r = hat(ten)
    n = mau(VONG)
    dap, vun = np.zeros(n), np.zeros(n)
    cap = NHIP / so
    lui = {2: 0.155, 3: 0.102, 4: 0.078}[so]  # kịch rồi tới kình sau chừng này: kình sát cú kịch kế, nghe thành từng cặp
    nang = {2: 1.0, 3: 0.86, 4: 1.14}[so]
    for k in range(int(round(VONG / cap))):
        luc = k * cap
        dat(dap, kich(r, r.uniform(0.97, 1.03)), luc, 10 ** (r.uniform(-1, 0.5) / 20), True)
        dat(dap, kinh(r, nang * r.uniform(0.98, 1.02)), luc + lui, 10 ** (r.uniform(-0.7, 0.5) / 20), True)
    moto = _moto(r, np.full(n, 96.0))  # 96 Hz tròn 192 chu kỳ trong 2 giây, nối vòng không gãy
    ghi = np.ones(n)
    for k in range(int(round(VONG / cap))):  # mô tơ ghì xuống sau mỗi cú kình
        dat(ghi, -0.45 * np.exp(-truc(mau(0.1)) / 0.03), k * cap + lui, 1, True)
    moto = pho(moto * ghi, [(20, -12), (90, 0), (700, 0), (1400, -10), (3000, -30), (24000, -60)])
    hat_da = lach_tach(r, n, 26, [(690, 0.7, 0.008), (1500, 0.9, 0.006), (2700, 0.7, 0.004)], True, 0.5)
    for k in range(int(round(VONG / cap))):  # vụn chỉ rơi giữa các cú, không đè lên đầu cú đập
        for t in (k * cap, k * cap + lui):
            i = mau(t)
            hat_da[i:i + mau(0.02)] *= 0.2
    return can(dap, -12, True), can(moto, -22, True), can(hat_da, -29, True)


def khoan_vong(so):
    def ham(_):  # hạt giống nằm trong lop_vong, để trang nghe thử và bản trong game ra cùng một tiếng
        dap, moto, vun = lop_vong(so)
        return qua_mu(dap + moto + vun, True, 0.7)
    return ham


def khoan_moi(r):
    """Mồi trước nhịp đầu, nửa giây: một cú chậm, nặng rồi mới vào nhịp, mô tơ kéo lên."""
    n = mau(0.5)
    x = np.zeros(n)
    dat(x, kinh(r, 0.78), 0.0, 1.35)
    dat(x, kich(r, 0.85), 0.17, 1.1)
    dat(x, kinh(r, 0.92), 0.355)  # sát cú kịch đầu của vòng lặp
    f = duong(n, [(0, 34), (0.3, 96), (0.5, 96)])
    x += can(_moto(r, f) * bao(n, [(0, 0.05), (0.15, 0.6), (0.32, 1), (0.5, 1)]), -27)
    return qua_mu(x, he=0.7)


def khoan_nha(r):
    """Nhả nút: thêm một cú yếu, mô tơ tụt."""
    n = mau(0.55)
    x = np.zeros(n)
    dat(x, kich(r, 0.9), 0.02, 0.45)
    dat(x, kinh(r, 0.85), 0.12, 0.6)
    f = duong(n, [(0, 96), (0.1, 90), (0.55, 30)])
    x += can(_moto(r, f) * bao(n, [(0, 0.8), (0.12, 1), (0.35, 0.35), (0.55, 0.0005)]), -22)
    return qua_mu(x, he=0.7)


def so_do(so=2):
    """Số báo cho GDM: đỉnh phổ đường bao (Hz) và lớp mô tơ thấp hơn nhịp đập bao nhiêu dB ở đoạn 40 ms to nhất."""
    dap, moto, vun = lop_vong(so)
    x = qua_mu(dap + moto + vun, True, 0.7)
    bao_x = np.abs(x)
    buoc = mau(0.005)
    e = bao_x[:len(x) // buoc * buoc].reshape(-1, buoc).max(axis=1)
    E = np.abs(np.fft.rfft(e - e.mean()))
    f = np.fft.rfftfreq(len(e), buoc / SR)
    dinh_hz = sorted(f[np.argsort(E[f <= 20])[-3:]].round(2).tolist())

    def to(y):
        k = trong_so_k(y) ** 2
        w = mau(0.04)
        c = np.concatenate([[0], np.cumsum(k)])
        return 10 * np.log10((c[w:] - c[:-w]).max() / w)
    return dinh_hz, round(float(to(dap) - to(moto)), 1), round(float(to(dap) - to(vun)), 1)


def _wav64(x, muc):
    x = x * 10 ** ((muc - do_to(x, True if len(x) == mau(VONG) else False)) / 20)
    x *= min(1, 10 ** ((-1.5 - dinh_that(x)) / 20))
    b = io.BytesIO()
    with wave.open(b, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(np.round(np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    return base64.b64encode(b.getvalue()).decode()


def trang(ra):
    moi = _wav64(khoan_moi(hat('SFX_Mine_Drill_Start')), -20)
    nha = _wav64(khoan_nha(hat('SFX_Mine_Drill_Stop')), -23)
    ban = [('A', '3 cặp mỗi 0,5 giây, nghe nặng', 3), ('B', '2 cặp mỗi 0,5 giây, từng cú rõ (đang dùng trong game)', 2), ('C', '4 cặp mỗi 0,5 giây, nghe nhanh', 4)]
    nut = ''.join(f'<p><button data-ban="{k}">Giữ để khoan - bản {k}</button> {mo}</p>' for k, mo, _ in ban)
    am = ','.join(f'"{k}":"{_wav64(khoan_vong(so)(None), -20)}"' for k, _, so in ban)
    Path(ra).write_text(f"""<!doctype html><html lang="vi"><meta charset="utf-8"><title>Nghe thử tiếng khoan</title>
<style>body{{font:16px/1.5 system-ui;margin:2rem auto;max-width:40rem;padding:0 1rem;background:#14111f;color:#eee}}button{{font:inherit;min-height:48px;padding:0 1rem;touch-action:none;user-select:none}}</style>
<h1>Tiếng máy khoan (GD-153)</h1><p>Giữ nút để khoan, nhả ra để nghe cú dừng, giống như trong game. Chưa ai nghe bằng tai.</p>{nut}
<script>
const AM = {{{am},"moi":"{moi}","nha":"{nha}"}};
let ac, dem = {{}}, vong = null;
async function mo() {{
  if (ac) return ac.resume();
  ac = new AudioContext();
  for (const [k, v] of Object.entries(AM)) dem[k] = await ac.decodeAudioData(Uint8Array.from(atob(v), (c) => c.charCodeAt(0)).buffer);
}}
function phat(k, luc, lap) {{ const s = ac.createBufferSource(); s.buffer = dem[k]; s.loop = !!lap; s.connect(ac.destination); s.start(luc); return s; }}
let giu = 0;
for (const b of document.querySelectorAll('button')) {{
  const bat = async () => {{ const lan = ++giu; await mo(); if (lan !== giu) return; const t = ac.currentTime + 0.02; vong = [phat('moi', t), phat(b.dataset.ban, t + 0.5, true)]; }};
  const tat = () => {{ giu++; if (!vong) return; vong.forEach((s) => s.stop()); vong = null; phat('nha', 0); }};
  b.onpointerdown = (e) => {{ b.setPointerCapture(e.pointerId); bat(); }};
  b.onpointerup = b.onpointercancel = tat;
  b.onkeydown = (e) => {{ if (!e.repeat && (e.key === ' ' || e.key === 'Enter')) bat(); }};
  b.onkeyup = (e) => {{ if (e.key === ' ' || e.key === 'Enter') tat(); }};
}}
</script></html>""", encoding='utf-8', newline='\n')


if __name__ == '__main__':
    for so in (3, 2, 4):
        dinh_hz, moto, vun = so_do(so)
        print(f'{so} cặp: đỉnh phổ đường bao {dinh_hz} Hz, mô tơ thấp hơn nhịp đập {moto} dB, vụn đá {vun} dB')
    if len(sys.argv) > 1:
        trang(sys.argv[1])
