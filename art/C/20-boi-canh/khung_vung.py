"""Dựng thử khung camera 5,7 cho vùng ngoài trời từ các món đã cắt: nền trời theo khoảng cách, lớp L3, L2, thân tàu và đá thật của map (L1), người, phế liệu, bụi. python -B -X utf8 khung_vung.py <vg3|vg8> <ra>"""
import sys
from chung import *
# mỗi khung: tâm camera, khoảng cách tới cửa khí, vùng, người đứng, món [(tên, x, z, cao so với mặt bay, bề ngang u, lớp, lật)], phế liệu
KHUNG = {
 "vg3-1": dict(c=(236, 159), kc=250, vung="VG3", nguoi=(234.2, 160.4), mon=[("vg3-nen-vo", 231, 166, -6, 25, "L3", 0), ("vg3-cum-dinh", 240.5, 154.6, -3, 17.5, "L2", 0), ("vg3-lat-cat-b", 226.5, 151, -5, 12.5, "L3", 0)], slv=[("SLV-104", 233.4, 156.6)]),
 "vg3-2": dict(c=(226, 172), kc=250, vung="VG3", nguoi=(226.5, 171.2), mon=[("vg3-nen-vo", 236, 181, -7, 27, "L3", 1), ("vg3-lat-cat-a", 219.5, 175.5, -3, 14, "L2", 0), ("vg3-lat-cat-b", 234.5, 170.5, -4.5, 12.5, "L3", 0)], slv=[("SLV-104", 229.4, 172.6)]),
 "vg8-1": dict(c=(404.5, -88), kc=435, vung="VG8", nguoi=(402.6, -86.2), mon=[("vg8-nen-bang", 408, -96, -6, 26, "L3", 0), ("vg8-nen-bang", 396, -78, -6.5, 24, "L3", 1), ("vg8-cum-dinh", 409.5, -90, -3, 16.5, "L2", 0), ("vg8-cot-bang", 397.8, -89, -2.5, 10, "L2", 0), ("vg8-re-cap", 402, -77.5, -1.5, 9, "L2", 0)], slv=[("SLV-104", 406.5, -82.7), ("SLV-102", 402, -98.4), ("SLV-102", 403.8, -98.3)]),
 "vg8-2": dict(c=(392, -72), kc=425, vung="VG8", nguoi=(391.2, -70.4), mon=[("vg8-nen-bang", 392, -82, -6, 27, "L3", 0), ("vg8-nen-bang", 398, -60, -7, 25, "L3", 1), ("vg8-cot-bang", 398.6, -76, -2.5, 11, "L2", 1), ("vg8-re-cap", 384.8, -71, -1.5, 10, "L2", 1), ("vg8-cot-bang", 386, -80, -3.5, 7.5, "L3", 0)], slv=[("SLV-104", 394.6, -70.8)])}
MUC = {"L2": (.92, .10, .4), "L3": (.72, .34, 1.1)}      # nhân sáng, pha sương, nhòe
def khung(t):
    k = KHUNG[t]; c = Cam(*k["c"]); kc = k["kc"]; to, suong = nen(kc, k["vung"], 5); sang = np.zeros((H, W, 3)); toi = float(np.interp(kc, (60, 250, 435), (1, .86, .68)))
    for lop in ("L3", "L2"):
        for m, x, z, h, be, l, lat in sorted([v for v in k["mon"] if v[5] == lop], key=lambda v: -v[1] - v[2]):
            f = D / f"vung/cat/{m}.png"; im = Image.open(f).convert("RGBA"); im = im.transpose(Image.FLIP_LEFT_RIGHT) if lat else im; g = be * U / im.width; im = im.resize((round(im.width * g), round(im.height * g)), Image.LANCZOS); s, sm, nh = MUC[l]; X, Y = c.p(x, z, h); dan(to, mo(nhuom(im, (s * toi,) * 3, suong, sm), nh), X - im.width / 2, Y - im.height / 2)
        bui(to, kc, 0, 41 if lop == "L3" else 47, (150, 150, 196) if k["vung"] == "VG3" else (120, 134, 168))
    v = vat_can(c, t); to.alpha_composite(nhuom(v, (toi * .95,) * 3)); bui(to, kc, 1, 53, (150, 150, 196) if k["vung"] == "VG3" else (120, 134, 168)); ng = Image.new("RGBA", (W, H))
    for m, x, z in k["slv"]: i, neo = tep(m); X, Y = c.p(x, z); dan(ng, i, X - i.width / 2, Y + neo - i.height)
    a, b = nguoi_dat(ng, c, *k["nguoi"]); quang(sang, a, b - 40, 330, (190, 205, 255), .10 if kc < 300 else .34, .8); o = xong(to, sang, kc, ng); bui(o, kc, 2, 61, (150, 150, 196) if k["vung"] == "VG3" else (120, 134, 168), (a, b - 40, 190)); return o
if __name__ == "__main__":
    for t in [t for t in KHUNG if t.startswith(sys.argv[1])]: im = khung(t).convert("RGB"); im.save(Path(sys.argv[2]) / f"{t}.png"); im.convert("L").resize((480, 270), Image.LANCZOS).save(Path(sys.argv[2]) / f"{t}-xam-480.png"); print(t)
