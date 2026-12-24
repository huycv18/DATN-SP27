"""Hai buồng ngủ đông phóng to, đúng hướng nằm trong C3, để vẽ riêng rồi thu về 2 u. python -X utf8 khung_buong_v2.py -> khung/c3-buong-v2.png"""
from PIL import Image
import khung_c6_v2 as k
from khung_c6_v2 import C, SAN, Ve
from khung_c3_v2 import buong
UB, TAM = 380, ((480, 620), (1440, 620))          # px mỗi u trên 1920x1080, tâm chân buồng trên hình: còn chạy, đã tắt

if __name__ == "__main__":
    v = Ve(SAN); k.U = UB
    for (k.OX, k.OY), chay in zip(TAM, (True, False)):
        for x, y in ((-.72, -.3), (.62, -.3), (-.72, .24)): v.hop(x - .1, y - .1, x + .12, y + .06, 0, .3, (92, 86, 120), (92, 86, 120), (74, 70, 104))
        buong(v, 0, 0, chay)
    v.ra().resize((1672, 941), Image.LANCZOS).save(C / "khung/c3-buong-v2.png")
