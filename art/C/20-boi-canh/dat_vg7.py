"""ART-68: đặt hình cho VG7 East Point vào dat-vung.json. Vết nứt và mảnh vỡ ngả về phía tường Shatterline ở mép đông bắc. python -B -X utf8 dat_vg7.py
Cần vung/cat/vg7-nen-da.png (loạt gpt/vung/loat-vg7-nen-da.tsv)."""
import json
import dat_vung as V

m, den, tam, sl, _ = V.vung("VG7")
q_ = lambda x, y: [round(float(v), 1) for v in V.nguoc(*(tam + (x, y)))]
BE = 34.
day = [["vg7-nen-da", "L2", *q_(x + (7 if i % 2 else 0), y), BE, 0] for i, y in enumerate((-32, -20, -8, 4, 16, 28)) for x in (-38, -12, 14, 40)]
# (x, y) trên màn tính từ tâm file, khi camera đứng ngay đó. Dải 6 u trước tường không có cụm
cum = lambda t, x, y, be, lat=0: [t, "L2", *q_(x * V.TROI["L2"], y * V.TROI["L2"]), be, lat]
mon = day[:10] + [cum("vg7-ong-chong", 24, 24, 13, 1)] + day[10:] + [cum("vg7-lop-ep", 2, -4, 15), cum("vg7-ong-chong", -22, -16, 14)]
goc = lambda x, y: [round(float(v)) for v in V.nguoc(*(tam + (x, y)))]
b = json.loads(V.BANGD.read_text("utf8"))
b["VG7"] = dict(vung="VG7", khung=[[*goc(2, -3), *goc(1, -2)], [*goc(-22, -14), *goc(-23, -13)], [*goc(16, 4), *goc(15, 4)]], mon=mon)
V.BANGD.write_text(json.dumps(b, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8")
print(len(mon), "hình")
