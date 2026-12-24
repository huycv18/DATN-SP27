"""ART-68: đặt hình cho VG2 Cinder Bay vào dat-vung.json. Vệt cào mọi tấm chụm về cửa Cinder. python -B -X utf8 dat_vg2.py"""
import json
import numpy as np
import dat_vung as V

m, den, tam, sl, _ = V.vung("VG2")
CUA = np.array(V.man(110, 44))  # cửa Cinder ở mặt chơi
LOP = "L2"  # L3 trong game nhòe 3 px và chìm hơn nửa trong sương, vệt cào không đọc ra. L2 còn che luôn các mảnh bóng rải sẵn
CHUM = V.TROI[LOP] * (CUA - tam) + (-7, 1)  # điểm chụm của vệt cào trên lớp nền, nằm dưới thân Cinder để không ra hình ngôi sao
BE, CAO = 36., 868 / 1626


def nen(t, lat, x=None, y=None, be=BE):
    """Tấm nền tâm ở (x, y) u trên màn tính từ tâm file. Không ghi x, y thì đặt cho vệt cào chụm đúng CHUM."""
    if x is None:
        u, v = {"vg2-nen-cao-2": (.97, .09), "vg2-nen-cao-bac": (.04, .93)}[t]
        u = 1 - u if lat else u
        x, y = CHUM + ((.5 - u) * be, (.5 - v) * be * CAO)
    return [t, LOP, *[round(float(v), 1) for v in V.nguoc(*(tam + (x, y)))], be, lat]


def cum(t, x, z, be, lat):
    """Cụm L2 thấy đúng chỗ (x, z) khi camera đứng ở đó."""
    q = tam + V.TROI["L2"] * (np.array(V.man(x, z)) - tam)
    return [t, "L2", *[round(float(v), 1) for v in V.nguoc(*q)], be, lat]


A, B = "vg2-nen-cao-2", "vg2-nen-cao-bac"
# dưới trước, trên sau. Bên trái là các tấm chụm về phải, bên phải chụm về trái, nên mọi đường cong quay về Cinder.
# Cụm lớn chỉ hiện nguyên vẹn một lần, lần hai nằm dưới tấm nền nên chỉ lòi ra một phần.
mon = [nen(B, 0, -24, -8), nen(A, 1, 25, 8), nen(A, 1, -2, 28), nen(A, 0, -42, 44), nen(B, 1, -44, -38), nen(B, 1, -42, -21), nen(A, 0, -44, 27), nen(B, 1, -43, 3), nen(A, 1, -10, 46), nen(B, 0, -12, -38), nen(B, 0, 20, -40), nen(A, 1, 22, 44), nen(B, 0, 46, -30),
             nen(A, 1, 46, 32), nen(B, 0, 18, -22), cum("vg2-vo-rach", 174, 66, 15, 0), nen(B, 0, -9, -20), nen(B, 0, 46, -12), cum("vg2-tru-gay", 150, 2, 16, 0), nen(A, 1, 46, 14), nen(A, 1, 19, 28), nen(B, 0, 17, -3), nen(B, 0), nen(A, 1),
             cum("vg2-tru-gay", 113, 2, 16, 0), cum("vg2-vo-rach", 131, 41, 15, 0)]
b = json.loads(V.BANGD.read_text("utf8"))
b["VG2"] = dict(vung="VG2", khung=[[113, 40, 111.6, 41.4], [133, 28, 132, 29.6], [150, 52, 149, 53]], mon=mon)
V.BANGD.write_text(json.dumps(b, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8")
print(len(mon), "hình")
