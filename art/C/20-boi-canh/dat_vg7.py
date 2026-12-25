"""ART-68: đặt hình cho VG7 East Point vào dat-vung.json. Vết nứt và mảnh vỡ ngả về phía tường Shatterline ở mép đông bắc. python -B -X utf8 dat_vg7.py
Cần vung/cat/vg7-nen-da.png (loạt gpt/vung/loat-vg7-nen-da.tsv)."""
import json
import dat_vung as V

m, den, tam, sl, _ = V.vung("VG7")
q_ = lambda x, y: [round(float(v), 1) for v in V.nguoc(*(tam + (x, y)))]
BE = 30.; f3, f4 = V.TROI["L3"], V.TROI["L4"]      # nền ở L3, L2 chỉ cụm dưới 9 u (luật gd-world)
day = [["vg6-suon-da", "L4", *q_(x, y), 46., i % 2] for i, (x, y) in enumerate((x + 14 * (j % 2), y) for j, y in enumerate((-18, 4, 26)) for x in (-30, 4, 38))]
day += [["vg7-nen-da", "L3", *q_(x + (9 if i % 2 else 0), y), BE, (i + k) % 2] for i, y in enumerate((-30, -20, -10, 0, 10, 20, 30)) for k, x in enumerate((-40, -20, 0, 20, 40))]
# (x, y) trên màn tính từ tâm file, khi camera đứng ngay đó. Dải 6 u trước tường không có cụm
cum = lambda t, x, y, be, lat=0: [t, "L2", *q_(x * V.TROI["L2"], y * V.TROI["L2"]), be, lat]
mon = day + [cum("vg7-ong-chong", 24, 24, 9, 1)] + [cum("vg7-lop-ep", 2, -4, 9), cum("vg7-ong-chong", -22, -16, 9)]
goc = lambda x, y: [round(float(v)) for v in V.nguoc(*(tam + (x, y)))]
b = json.loads(V.BANGD.read_text("utf8"))
b["VG7"] = dict(vung="VG7", khung=[[*goc(2, -3), *goc(1, -2)], [*goc(-22, -14), *goc(-23, -13)], [*goc(16, 4), *goc(15, 4)]], mon=mon)
V.BANGD.write_text(json.dumps(b, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8")
print(len(mon), "hình")
