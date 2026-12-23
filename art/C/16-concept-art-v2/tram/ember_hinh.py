"""Hình học chung của Ember (đơn vị u). Tờ 1, 3, 4 cùng đọc file này nên luôn khớp nhau.
Thế giới: x sang đông, z lên bắc. Màn hình theo camera (45, 45, 0): s sang phải, t lên trên.
+x là phải-trên, +z là trái-trên, đúng map.md. Trục cảng là s, tức (+X, -Z), P-GDM-04."""
from math import sqrt, cos, sin, pi
R2 = sqrt(2)
def st(x, z): return (x - z) / R2, (x + z) / R2
def xz(s, t): return (s + t) / R2, (t - s) / R2
def hop(cx, cz, w, d): return [(cx-w/2, cz-d/2), (cx+w/2, cz-d/2), (cx+w/2, cz+d/2), (cx-w/2, cz+d/2)]
def vat(p, c):
    """Vát góc đa giác lồi một đoạn c."""
    r = []
    for i, b in enumerate(p):
        for q in (p[i-1], p[(i+1) % len(p)]):
            L = sqrt((q[0]-b[0])**2 + (q[1]-b[1])**2)
            r.append((b[0]+(q[0]-b[0])*c/L, b[1]+(q[1]-b[1])*c/L))
    return r
HUB = vat(hop(0, 0, 13, 12), 2.5)
# mã: (tên, tâm x, tâm z, rộng, sâu, màu sàn lấy từ 5 phòng đã vẽ)
PHONG = {
 "KH01": ("Buồng ngủ đông, hồi sức", -3.25, 10.3, 6, 6, (92,112,138)),
 "KH05": ("Xưởng", 3.25, 10.3, 6, 6, (122,84,108)),
 "KH02": ("Cửa khí", 10.4, 2.6, 5.2, 4.8, (104,122,150)),
 "KH03": ("Kho", 10.4, -2.6, 5.2, 4.8, (118,104,150)),
 "KH06": ("Khoang liên lạc, Shop", 3.25, -10.3, 6, 6, (108,120,158)),
 "KH04": ("Khoang neo", -3.25, -10.3, 6, 6, (84,92,132)),
 "KH13": ("Động cơ chính", -11.3, -2, 7, 7, (92,88,120)),
}
CANG = [xz(*p) for p in [(11.2,-1.6),(13.6,-4),(23.4,-4),(24.9,-2.5),(24.9,2.5),(23.4,4),(12.6,4),(11.2,2.6)]]
CANG_SAN = (128,120,176)
# cổ nối giữa trung tâm và phòng: (tâm x, tâm z, rộng, sâu), chờm vào hai đầu
CO = {"KH01": (-3,6.6,2,1.8), "KH05": (3,6.6,2,1.8), "KH02": (7.1,2.2,1.8,2), "KH03": (7.1,-2.2,1.8,2),
      "KH06": (3,-6.6,2,1.8), "KH04": (-3,-6.6,2,1.8), "KH13": (-7.1,-1.6,1.8,2)}
CO_CANG = [xz(*p) for p in [(6.9,-1),(11.4,-1),(11.4,1),(6.9,1)]]
# chỗ bịt ở trung tâm và ô chừa cho khoang sau MVP
SAU = {"KH09": ("Bến Skiff", 11.3, 10.8, 5.8, 5.8, (5.25,4.75)), "KH10": ("Phòng nghiên cứu", -11.3, 10.8, 5.8, 5.8, (-5.25,4.75)),
       "KH11": ("Khoang sinh quyển", -12.2, 4.6, 5.4, 5.2, (-6.5,3)), "KH08": ("Khoang dẫn đường", -11, -10.5, 5.8, 5.8, (-5.25,-4.75))}
CANH = {"KH01": (-3.25, 1), "KH05": (3.25, 1), "KH06": (3.25, -1)}  # cánh pin: x, chiều z. KH04 không có vì cáp neo kéo ra phía đó
def canh(x, dz, xa=14.3, dai=5.2, rong=4.6): return vat(hop(x, dz*(xa+dai/2), rong, dai), 1.1)
# dock: tàu mẫu chỉ để xem khung (s, t)
TAU = {1: (19.2, 5.6, 5, 2.8), 2: (27, 0, 3.8, 3), 3: (19.2, -5.6, 5, 2.8)}
DOCK = {1: (19.2, 4), 2: (24.9, 0), 3: (19.2, -4)}
MAY = {"Van làm mát": (14.6, 2, 1.5, 1.3), "Fabricator": (14.6, -.1, 2, 2.1), "Máy nén": (14.6, -2.35, 1.5, 1.5), "Quầy": (16.6, -.1, .9, 3.4)}
def o_cang(s, t, w, d): return [xz(*p) for p in hop(s, t, w, d)]

if __name__ == "__main__":  # tự kiểm: không phòng nào chồng nhau, cảng vừa một khung camera
    def trong(p, q):  # tách trục cho hai đa giác lồi, trả True nếu chồng
        for a in (p, q):
            for i in range(len(a)):
                n = (a[i][1]-a[i-1][1], a[i-1][0]-a[i][0])
                u = [n[0]*x+n[1]*z for x, z in p]; v = [n[0]*x+n[1]*z for x, z in q]
                if max(u) <= min(v)+1e-6 or max(v) <= min(u)+1e-6: return False
        return True
    K = {k: hop(*v[1:5]) for k, v in PHONG.items()} | {k: hop(*v[1:5]) for k, v in SAU.items()} | {"HUB": HUB, "KH07": CANG}
    K |= {f"tau{k}": o_cang(*v) for k, v in TAU.items()} | {f"canh{k}": canh(*v) for k, v in CANH.items()}
    ten = list(K)
    loi = [(a, b) for i, a in enumerate(ten) for b in ten[i+1:] if trong(K[a], K[b]) and "tau" not in b]
    assert not loi, loi
    ca = [st(*p) for p in CANG] + [st(*p) for v in TAU.values() for p in o_cang(*v)]
    ngang = max(p[0] for p in ca)-min(p[0] for p in ca); sau = max(p[1] for p in ca)-min(p[1] for p in ca)
    assert ngang <= 17.78 and sau <= 14.14
    m = [p for k in ten if "tau" not in k and "canh" not in k and k not in SAU for p in K[k]]
    print(f"cảng kể cả tàu {ngang:.1f} x {sau:.1f} u, trạm {max(p[0] for p in m)-min(p[0] for p in m):.1f} x {max(p[1] for p in m)-min(p[1] for p in m):.1f} u")
