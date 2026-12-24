"""Dáng map ngoài đọc từ map-dang-a.json của gd-world: nguồn tọa độ duy nhất của khung-map 01 đến 04 và bốn tờ map. python -X utf8 dang.py để kiểm dữ liệu."""
import json, sys
from pathlib import Path
import numpy as np
from vien import Vien
_D = Path(__file__).resolve().parents[4] / "projects/game-moi/ban-giao/art"; J, _TEN = (json.loads((_D / f"{t}.json").read_text("utf8")) for t in ("map-dang-a", "map-dang-a-ten"))
VIEN = Vien(J["vien"]["ngoai"], J["vien"]["lo"]); MOC = J["moc"]
RAN_X, RAN_Y, PHAO_Y = MOC["ran_vun"]["x"], MOC["ran_vun"]["y"], MOC["recovery_corridor"]["y"]
TEN_KHU = {"Gan": 0, "Giua": 1, "Xa": 2}; VIEN_KHU = [[Vien(p) for p in J["ranh_khu"]["vien_khu"][k]] for k in TEN_KHU]
def cach_khu(x, y): return [np.minimum.reduce([v.cach_nhanh(x, y, 60) for v in q]) for q in VIEN_KHU]      # khoảng cách có dấu tới từng khu, âm là đang ở trong
def khu_cua(x, y): return int(np.argmin([min(v.cach([x], [y])[0] for v in q) for q in VIEN_KHU]))      # 0 Gần, 1 Giữa, 2 Xa. Ngoài vùng chơi thì theo khu gần nhất
def lac(k, d):
    """Lạc sang khu khác bao xa (u), từ kết quả cach_khu. 0 là đang ở khu k hoặc bờ của nó."""
    return np.maximum(0, d[k] - np.maximum(np.minimum.reduce([q for i, q in enumerate(d) if i != k]), 0))
TEN = {v["ten"] or v["ten_en"]: (v["ten_en"], v["mo_ta"]) for v in _TEN}      # tên hiện trên map và chú thích
def khoi(v): return dict(ma=v["ma"], nhom=v["nhom"], loai=v["loai"], x=v["x"], y=v["y"], h=v["cao"], khu=TEN_KHU[v["khu"]]) | (dict(r=v["ban_kinh"]) if v["hinh"] == "tron" else dict(w=v["dai"], d=v["rong"], do=v["goc"]))
VAT = [khoi(v) for v in J["vat"]]; CUM = {c["ma"]: c | {"vat": [v for v in VAT if v["ma"] in c["vat"]]} for c in J["cum_moc"]}
SONG = next(v for v in VAT if v["nhom"] == "song_tau"); NGACH = J["ngach"]; LONG = [tuple(p) for p in NGACH[3]["long"][0]]
# Bốn khung: px mỗi u, điểm (x, y) giữa ảnh 3840 x 2160. Tranh và khung-map dùng chung
KHUNG = {"01-khu-gan": (11, (27.75, 41.45)), "02-khu-giua": (8, (208, 44)), "03-khu-xa": (7.8, (353.7, 77.9)), "04-tong-the-chuong-1": (5.2, (238, 41.5))}

if __name__ == "__main__":
    from PIL import Image, ImageDraw
    from scipy.ndimage import distance_transform_edt, label
    import xac
    O = .25; x0, y0 = VIEN.x0 - 5, VIEN.y0 - 5; w, h = int((VIEN.x1 - x0 + 5) / O), int((VIEN.y1 - y0 + 5) / O); im = Image.new("1", (w, h)); d = ImageDraw.Draw(im); q = lambda p: [((a - x0) / O, (b - y0) / O) for a, b in p]; o = lambda x, y: (int((y - y0) / O), int((x - x0) / O)); xau = []
    for i, v in enumerate(VIEN.vong): d.polygon(q(v), fill=int(i == 0))
    ho = np.asarray(im).copy(); print(f"vùng chơi {ho.sum() * O * O:.0f} u2, file ghi {J['kiem']['dien_tich']}")
    chan = lambda v: [(v["x"] + v["r"] * np.cos(a), v["y"] + v["r"] * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 40, endpoint=False)] if "r" in v else xac.xoay([(a * v["w"] / 2, b * v["d"] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], v["x"], v["y"], v["do"])
    for v in VAT:
        if v["nhom"] != "song_tau": d.polygon(q(chan(v)), fill=0)
    for le in (.05, 1.5):      # tâm người đi được: cách vật một quãng le u
        l, n = label(distance_transform_edt(np.asarray(im)) * O > le); goc = l[o(*np.add(MOC["cua_khi"], (4, 0)))]
        for ten, cho in [(f"ngách {g['so']} {g['ten']}", [(p["x"], p["y"]) for p in g.get("phong", [])] + [(p["x"], p["y"]) for p in g["mieng"]]) for g in NGACH] + [(f"vùng {v['ten']}", [v["nhan"]]) for v in J["vung"]] + [(f"hẻm {v['ten']}", v["duong"]) for v in J["hem"]]:
            for p in cho:
                a, b = o(*p); k = int(3 / O)
                if goc not in l[a - k:a + k, b - k:b + k]: xau.append(f"{ten} {tuple(p)} không nối tới Vũng Neo khi cách vật {le} u")
        print(f"cách vật {le} u: {100 * (l == goc).sum() / max(1, (l > 0).sum()):.1f}% phần trống nối liền cửa khí")
    for v in VAT:
        c = VIEN.cach(*__import__("vien").bien(chan(v)).T); n = v["nhom"]
        if n in ("bo_dac", "vien_mo", "bo_lon") and c.min() < -.3: xau.append(f"{v['ma']} ({n}) lấn vào vùng chơi {-c.min():.2f} u")
        if n in ("cum_da", "xac_le", "cum_moc") and VIEN.cach([v["x"]], [v["y"]])[0] > 0: xau.append(f"{v['ma']} ({n}) có tâm ngoài viền")
        if n in ("cum_da", "xac_le", "cum_moc") and v["khu"] != khu_cua(v["x"], v["y"]): xau.append(f"{v['ma']} ghi khu {v['khu']}, theo ranh là {khu_cua(v['x'], v['y'])}")
    for ten in ("beacon", "oxygen_cache", "tai_nguyen"):
        for v in J[ten]:
            if VIEN.cach([v["x"]], [v["y"]])[0] > 0: xau.append(f"{v['ma']} ngoài viền")
    for z in J["hazard"]:
        c = VIEN.cach(*np.linspace(z["tu"], z["toi"], 30).T).max()
        if c > 0: xau.append(f"{z['ma']} ra ngoài viền {c:.1f} u")
    yy, xx = np.mgrid[:h, :w]; k3 = np.argmin(cach_khu(xx * O + x0, yy * O + y0), 0)
    for k in range(3): l, n = label(ho & (k3 == k)); s = np.sort(np.bincount(l.ravel())[1:])[::-1] * O * O; print(f"khu {k}: {n} mảnh, {s[:4].round().tolist()} u2")
    print("\n".join(xau) or "không thấy lỗi dữ liệu"); print(len(xau), "điểm cần xem")
