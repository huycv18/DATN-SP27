"""ART-68: đặt hình cho VG4 Long Channel vào dat-vung.json. Các dải tường có ray nối đuôi nhau, chạy từ tây lên đông, giữa hai dải là vực. python -B -X utf8 dat_vg4.py"""
import json
import numpy as np
import dat_vung as V

m, den, tam, sl, _ = V.vung("VG4")
q_ = lambda x, y: [round(float(v), 1) for v in V.nguoc(*(tam + (x, y)))]
BE = 60.
NOI = np.array((50., -20.5))  # hai tấm tường kề nhau chồng mép ở bước này thì ray nối liền
mon = [[t, "L3", *q_(x, y), 46., 0] for y, le in ((-30, 0), (-6, 1), (18, 0), (40, 1)) for x, t in ((-50, "xac"), (-8, "xac-lat"), (34, "xac"), (72, "xac-lat")) for x in [x - 14 * le]]


def cum(t, x, y, be):
    """(x, y): chỗ của cụm trên màn tính từ tâm file, khi camera đứng ngay đó."""
    return [t, "L2", *q_(x * V.TROI["L2"], y * V.TROI["L2"]), be, 0]


hang = [(-92, -10), (-92, 9), (-92, 28), (-92, 47), (-92, 66), (-60, 71), (-35, 82), (0, 86)]  # tấm đầu của mỗi dải, dải xa xếp trước
tam_ = [(x + NOI[0] * i, y + NOI[1] * i) for x, y in hang for i in range(5)]
tam_ = [p for p in tam_ if abs(p[0]) < 81 + BE / 2 and abs(p[1]) < 51 + 15]
nua = len(tam_) // 2
mon += [["vg4-nen-tuong", "L2", *q_(*p), BE, 0] for p in tam_[:nua]] + [cum("vg4-tram-hang", 66, -36, 18), cum("vg4-ray-gay", -66, 6, 20)]
mon += [["vg4-nen-tuong", "L2", *q_(*p), BE, 0] for p in tam_[nua:]] + [cum("vg4-tram-hang", -36, 8, 19), cum("vg4-ray-gay", 48, 0, 22)]
b = json.loads(V.BANGD.read_text("utf8"))
goc = lambda x, y: [round(float(v)) for v in V.nguoc(*(tam + (x, y)))]
b["VG4"] = dict(vung="VG4", khung=[[*goc(-36, 8), *goc(-37, 9)], [*goc(47, 1), *goc(45, 2)], [*goc(8, 26), *goc(7, 26)]], mon=mon)
V.BANGD.write_text(json.dumps(b, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8")
print(len(mon), "hình,", len(tam_), "tấm tường")
