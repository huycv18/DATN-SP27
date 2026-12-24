"""Ghi phần của một vùng vào bảng tọa độ đặt hình ngoài trời, không đụng phần của vùng khác. python -B -X utf8 bang_dat.py VG1"""
import sys, re
from dat_vung import *
F_ = GOC / "projects/game-moi/ban-giao/art/dat-hinh-ngoai-troi.md"; DAU = """# Đặt hình ngoài trời (ART-68)

Mỗi vùng một mục, máy ghi từ `art/C/20-boi-canh/dat-vung.json`. Hình đã cắt nền ở `art/C/20-boi-canh/vung/cat/<tên>.png`.

- **x, y** là chỗ tâm hình hiện ra khi camera đứng ở tâm file vùng, đúng cách đặt trong `file-craft/PhotoCraft/canh/<vùng>.pcraft`. Lớp sâu trôi quanh tâm đó: L2 0,85, L3 0,65, L4 0,4.
- **Rộng** là bề ngang hình tính bằng u.
- Độ kín đo ở 200 điểm camera ngẫu nhiên trong ranh vùng, khung 20,3 x 11,4 u, chưa tính thân tàu và đá ở mặt bay.
"""
def ghi(ma, n=200):
    b = json.loads(BANGD.read_text("utf8"))[ma]; r = do(ma, n); q = np.percentile(r[:, 0], (5, 50)); _, _, tam, _, _ = vung(ma); t = nguoc(*tam); m = [f"## {ma}", "", f"Tâm file: ({t[0]:.0f}; {t[1]:.0f}). Hình lớn che {q[1]:.0%} khung ở mức giữa, 95% số khung che từ {q[0]:.0%} trở lên.", "", "| Hình | Lớp | x | y | Rộng (u) | Lật ngang |", "|---|---|---|---|---|---|"] + [f"| `{a}` | {l} | {x:g} | {z:g} | {be:.1f} | {'Có' if lat else 'Không'} |".replace(".", ",") for a, l, x, z, be, lat in sorted(b["mon"], key=lambda v: (v[1], v[0]))]; m[2] = m[2].replace("; ", "; "); s = F_.read_text("utf8") if F_.exists() else DAU; s = re.sub(rf"\n## {ma}\n.*?(?=\n## |\Z)", "", s, flags=re.S).rstrip() + "\n\n" + "\n".join(m) + "\n"; F_.write_text(s, "utf8", newline="\n")
if __name__ == "__main__": ghi(sys.argv[1])
