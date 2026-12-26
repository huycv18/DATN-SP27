"""Phép kiểm của gói Unity (ART-84): dựng lại C2 và KH05 đã sửa chỉ từ 04_Hinh/ (SceneLayout.csv và PNG), rồi so với ảnh chụp trong game.
Chạy từ gốc repo, sau goi_unity.py và chup_so.mjs:  python -X utf8 projects/game-moi/tools/canh/dung_lai.py <04_Hinh> <thư mục ảnh chụp> <thư mục ra>
Lệch quá mức thì thoát mã 1. Không đọc bang-anh.json: thiếu cột nào là lộ ra ở đây."""
import csv, json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image

HINH, CHUP, RA = map(Path, sys.argv[1:4])
RONG, CAO, C = 1920, 1080, math.sqrt(.5)
KHUON = {"C2": ["C1", "C2", "C3", "C5", "C6", "C7"], "KH05-Repaired": ["KH05-Repaired"]}
SAU_CUA = {"D1": ["C5"], "D2": ["C6", "C7"], "D3": ["C7"]}  # src/render/phong.mjs
so = lambda v: float(v) if v else 0.0
hang = list(csv.DictReader(open(HINH / "SceneLayout.csv", encoding="utf-8-sig")))
for h in hang: h["foot"] = json.loads(h["Footprint"]) if h["Footprint"] else None


def hien(ds, o, dong):
    """Vách chung có hai bản, cửa mở thì bỏ cánh, phòng sau cửa đóng thì ẩn, đèn gắn trên món thì ẩn cùng món."""
    an = {p for d in dong for p in SAU_CUA[d]}
    co = [h for h in ds if h["Scene"] not in an and (not h["Door"] or h["Door"] in dong) and (not h["Show"] or (h["Scene"] == o or h["SharedWith"] in an if h["Show"] == "own" else h["SharedWith"] != o))]
    mon = {(h["Scene"], h["DrawOrder"]) for h in co}
    return [h for h in co if not h["LightOf"] or any((h["Scene"], i) in mon for i in h["LightOf"].split(";"))]


def truoc_sau(a, b):
    """Như order() ở src/render/hinh.mjs: 1 là a vẽ sau b, -1 là a vẽ trước, 0 là không phân được."""
    truc = [(1, 0), (0, 1)]
    for p in (a, b):
        for (x1, z1), (x2, z2) in zip(p, p[1:] + p[:1]):
            if (d := math.hypot(x2 - x1, z2 - z1)) > 1e-9: truc.append(((z2 - z1) / d, -(x2 - x1) / d))
    tot = manh = 0
    for x, z in truc:
        nhin = (x + z) * C
        if abs(nhin) < 1e-6: continue
        u, v = [q[0] * x + q[1] * z for q in a], [q[0] * x + q[1] * z for q in b]
        ben = 1 if min(v) >= max(u) - .02 else -1 if min(u) >= max(v) - .02 else 0
        if ben and abs(nhin) > manh: manh = abs(nhin); tot = ben * (1 if nhin > 0 else -1)
    return tot


def xep(ds):
    """Xa trước gần sau, theo chân đế (sortScene ở src/render/hinh.mjs)."""
    ds = sorted(ds, key=lambda h: -sum(x + z for x, z in h["foot"]) / len(h["foot"]))
    n = len(ds); cho = [set() for _ in ds]  # cho[i]: các món phải vẽ trước món i
    for i in range(n):
        for j in range(i + 1, n):
            (a0, b0, a1, b1), (c0, d0, c1, d1) = ds[i]["hop"], ds[j]["hop"]
            if a0 >= c1 or c0 >= a1 or b0 >= d1 or d0 >= b1: continue
            if truoc_sau(ds[i]["foot"], ds[j]["foot"]) > 0: cho[i].add(j)
            else: cho[j].add(i)
    ra = []
    while len(ra) < n:
        con = [i for i in range(n) if i not in ra]; ra.append(next((i for i in con if not cho[i] - set(ra)), con[0]))
    return [ds[i] for i in ra]


def dung(noi, cam):
    k = 5 / cam["size"]; khung = np.zeros((CAO, RONG, 4), np.float32)
    def hop(h):
        """CenterX, CenterZ ra px màn. Camera nằm ngang 45 độ, chúc 45 độ, 108 px mỗi u ở size 5."""
        dx, dz = so(h["CenterX"]) - cam["x"], so(h["CenterZ"]) - cam["z"]; t = 108 / so(h["PixelsPerUnit"]) * k; w, c = so(h["Width"]) * t, so(h["Height"]) * t
        x, y = RONG / 2 + 108 * C * (dx - dz) * k, CAO / 2 - 54 * (dx + dz) * k
        return x - w / 2, y - c / 2, x + w / 2, y + c / 2
    def ve(h):
        x0, y0, x1, y1 = h["hop"]; a, b, c, d = max(0, math.floor(x0)), max(0, math.floor(y0)), min(RONG, math.ceil(x1)), min(CAO, math.ceil(y1))
        if a >= c or b >= d: return
        with Image.open(HINH / h["File"]) as im: anh = Image.new("RGBA", (im.width + 8, im.height + 8)); anh.paste(im, (4, 4))
        t = so(h["Width"]) / (x1 - x0)
        s = np.asarray(anh.resize((c - a, d - b), Image.BILINEAR, box=[max(0, min(m, v)) for v, m in zip(((a - x0) * t + 4, (b - y0) * t + 4, (c - x0) * t + 4, (d - y0) * t + 4), anh.size * 2)]), np.float32) / 255
        o = khung[b:d, a:c]; mau = s[..., :3] * s[..., 3:]
        if h["Blend"] == "Add": o[..., :3] = np.minimum(1, o[..., :3] + mau)
        else: o *= 1 - s[..., 3:]; o[..., :3] += mau; o[..., 3:] += s[..., 3:]
    lop = lambda ds, l: [h for h in ds if h["Layer"] == l]
    ds = [h for h in hang if h["Scene"] in KHUON[noi]]
    if noi == "C2": ds = hien(ds, "C2", ["D1", "D2", "D3"]); lot = [h for h in hang if h["Scene"] == "CINDER-OUTSIDE" and h["Layer"] in ("Floor", "L1")]
    else: lot = [h for h in hang if h["Scene"] == cam["them"] and h["Layer"] == "Outside"]
    for h in lot + ds: h["hop"] = hop(h)
    for h in lot + lop(ds, "Outside") + lop(ds, "Floor"): ve(h)
    for h in xep([h for h in lop(ds, "L1") if h["foot"]]): ve(h)
    for h in lop(ds, "Light") + lop(ds, "L0"): ve(h)
    return khung


RA.mkdir(parents=True, exist_ok=True); hong = False
for noi in KHUON:
    cam = json.loads((CHUP / f"{noi}.json").read_text("utf8")); a = dung(noi, cam)
    g = np.asarray(Image.open(CHUP / f"{noi}-hinh.png").convert("RGB"), np.float32) / 255
    phu = a[..., 3] > .995; lech = np.abs(a[..., :3] - g).max(2) * 255
    khop = (lech[phu] <= 12).mean() * 100
    print(f"{noi}: phủ {phu.mean() * 100:.1f}% khung, {khop:.2f}% điểm ảnh lệch không quá 12/255, lệch trung bình {lech[phu].mean():.2f}/255")
    hong |= khop < 99
    anh = lambda v: Image.fromarray((np.clip(v, 0, 1) * 255).round().astype(np.uint8))
    anh(a[..., :3]).save(RA / f"{noi}_1_DungLai.png"); anh(np.repeat((lech * phu / 255 * 4)[..., None], 3, 2)).save(RA / f"{noi}_4_Lech.png")
    for t, n in (("hinh", "2_GameChiHinh"), ("game", "3_GameDuSang")): Image.open(CHUP / f"{noi}-{t}.png").convert("RGB").save(RA / f"{noi}_{n}.png")
sys.exit(int(hong))
