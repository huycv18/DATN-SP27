"""Nền trời và mạn Cradle của khung bến, cùng góc máy với khoi_ben_chot.py, rồi đặt khối lên thành hình dẫn."""
from khung_mooring import *
c = Cam(-1.4, 33.8); to, suong = nen(KC, "VG1", 3); vo, o_sang = cradle(c, suong); to.alpha_composite(vo); to.save(D / "ben-chot-nen.png"); to.alpha_composite(Image.open(D / "ben-chot-khoi.png")); to.convert("RGB").save(D / "ben-chot-dan.png")
