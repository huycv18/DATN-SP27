"""Góc máy chung của SF2 và SF3: trung tâm cùng KH05 (trái) và KH02 (phải), cùng hình học với tram/.
python -X utf8 canh.py -> khung/canh.png. Chỉ đọc ../tram, không ghi vào đó."""
import sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tram")); sys.dont_write_bytecode = True
import iso, iso_cat
_t = iso_cat.tuong
iso_cat.tuong = lambda c, p, cao, cua, day=.3: _t(c, p, cao*1.3, cua, day)  # cửa phải cao hơn Việt
U, OX, OY = 83, 836, 939   # khung 1672x941. Đổi ra 1920: nhân 1920/1672
K = 1920/1672
def man(s, t):  # điểm trên sàn (s, t) ra pixel 1920x1080
    return OX*K + s*U*K, (OY - t*.7071*U)*K
if __name__ == "__main__":
    iso.K = HERE / "khung"
    iso_cat.dung().ve("canh", U, OX, OY, nen=(38,42,79))
