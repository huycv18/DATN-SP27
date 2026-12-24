"""ART-67: PC-01 Việt, file vẽ nhiều lớp, ba dáng: đồ ngoài 3/4, đồ trong trạm 3/4, đồ ngoài lao tới. Đường viền khai báo ở viet_ngoai.py, viet_tram.py, viet_lao.py.
python -B -X utf8 pc_01_viet.py [ngoai|tram|lao|mat]   -> PC-01-viet-*.psd, .pcraft, in số kiểm, PC-01-viet-*-doi.png (dời từng bộ phận), xuat/*.png, PC-01-viet-mat.png (mặt cạnh tranh gốc)
Ba dáng ba file: gộp một file thì PhotoCraft đòi quá giới hạn bộ nhớ của nó."""
import importlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import nguoi_ve as N
F, dv, D, ART = N.F, N.dv, N.D, N.ART; LE, DAU = 40, 150
chu = lambda c, dam=500: (lambda f: (f.set_variation_by_axes([dam]), f)[1])(ImageFont.truetype(str(ART.parent / "projects/game-moi/tools/phong-goc/montserrat-wght.ttf"), c))
MU, MS, BL, TUI, AO, AS, AH, DD = "Mũ", "Mũ, phần sau đầu", "Ba lô", "Túi đeo", "Áo khoác", "Áo khoác, phần sau người", "Áo buộc hông", "Đèn đeo cổ"
# dời: {bộ phận hoặc nhóm: (dx, dy)}, khung: chừa (trái, trên, phải, dưới)
DANG = {
    "ngoai": dict(ten="Đồ ngoài, góc 3/4", khung=(430, 380, 480, 290), mat=(612, 60, 728, 172), do=(672, 90, 706, 140), doi={
        MU: (330, -190), f"{MS}/Tai nghe phải": (330, -190), f"{MS}/Vỏ mũ": (-300, -200), f"{MS}/Lòng mũ": (150, -330), "Đầu": (-60, -270), "Khăn vai": (0, -95), "Ống thở": (470, 560), "Thân": (0, 50), "Đai": (400, 620), TUI: (-260, 470), "Găng trái": (-180, 130), "Bắp tay trái": (-140, -15), "Cẳng tay trái": (-165, 60), "Găng phải": (190, 130), "Bắp tay phải": (150, -15), "Cẳng tay phải": (175, 60),
        "Đùi trái": (-45, 140), "Ống chân trái": (-60, 225), "Giày trái": (-75, 280), "Đùi phải": (45, 140), "Ống chân phải": (60, 225), "Giày phải": (75, 280), f"{BL}/Nắp ba lô": (-400, 570), f"{BL}/Thân ba lô": (-400, 620), f"{BL}/Vòi phụt": (-400, 660), f"{BL}/Đèn vai": (-450, 560), f"{BL}/Hộp đèn": (-420, 520), f"{BL}/Đầu ăng ten": (-640, 560), f"{BL}/Cần ăng ten": (-640, 575), f"{BL}/Đế ăng ten": (-640, 590)}),
    "tram": dict(ten="Đồ trong trạm, góc 3/4", khung=(430, 330, 480, 290), mat=(612, 56, 740, 180), do=(676, 80, 716, 124), doi={
        "Đầu": (0, -270), f"{DD}/Khóa dây trên": (330, -260), f"{DD}/Khóa dây dưới": (330, -270), f"{DD}/Đai cam": (330, -250), f"{DD}/Móc đèn": (330, -235), f"{DD}/Đèn đeo": (330, -205), f"{DD}/Dây đeo": (250, -290), "Áo trong": (0, 30), f"{AO}/Ve áo trái": (-120, -70), f"{AO}/Ve áo phải": (90, -70), f"{AO}/Vạt áo trái": (-330, -270), f"{AO}/Vạt áo phải": (470, 480), f"{AO}/Tay áo phải": (290, -10), AS: (-440, 965), "Tay/Tay áo trái": (-280, 120), "Tay/Cẳng tay trái": (-270, 190), "Tay/Vòng tay": (-270, 215), "Tay/Bàn tay trái": (-265, 240), "Tay/Bo tay áo": (290, 40), "Tay/Bàn tay phải": (290, 75),
        f"{AH}/Nút buộc": (330, 560), f"{AH}/Ống tay buộc trái": (340, 640), f"{AH}/Ống tay buộc phải": (420, 640), f"{AH}/Đai áo buộc": (0, 95), f"{AH}/Tà áo buộc": (-225, 200), f"{AH}/Tà áo buộc phải": (60, 220), "Chân quần trái": (-60, 190), "Chân quần phải": (60, 190), "Giày trái": (-75, 235), "Giày phải": (75, 235)}),
    "lao": dict(ten="Đồ ngoài, lao tới", khung=(380, 330, 330, 330), mat=(258, 60, 412, 205), do=(326, 84, 388, 160), doi={
        f"{MU}/Tai nghe trái": (-330, -290), f"{MU}/Ánh kính": (300, -290), f"{MU}/Vành mũ": (300, -290), f"{MU}/Viền kính": (330, -235), f"{MU}/Cổ mũ": (530, -230), f"{MS}/Tai nghe phải": (420, -310), f"{MS}/Vỏ mũ": (-260, -300), f"{MS}/Lòng mũ": (30, -310), "Đầu": (70, -90), "Cầu vai trái": (-120, -60), "Cầu vai phải": (230, 40), "Khăn vai": (520, 290), "Ống thở": (170, 370), "Thân": (120, 130), "Bắp tay trái": (-220, 70), "Cẳng tay trái": (-300, 130), "Găng trái": (-330, 180), "Bắp tay phải": (220, 100), "Cẳng tay phải": (270, 60), "Găng phải": (310, 30),
        "Đai": (190, 780), TUI: (640, 370), "Đùi trái": (30, 270), "Ống chân trái": (10, 300), "Giày trái": (0, 300), "Dây gối phải": (-150, 180), "Đùi phải": (520, 540), "Ống chân phải": (-160, 190), "Giày phải": (-200, 200), f"{BL}/Nắp ba lô": (-290, -110), f"{BL}/Thân ba lô": (-270, -30), f"{BL}/Quai ba lô": (-160, -190), f"{BL}/Đèn vai": (-520, 20), f"{BL}/Hộp đèn": (-520, 130), f"{BL}/Đầu ăng ten": (-290, -190), f"{BL}/Cần ăng ten": (-290, -170), f"{BL}/Đế ăng ten": (-290, -150)}),
}


def file(ma):
    g, bo, kinh, ds = importlib.import_module(f"viet_{ma}").dung(); con = []
    for t, v in bo.items(): n = [N.nhom(q) for q in v]; con += [dict(ten=t, hoa_tron="Pass Through", con=n)] if t.strip() else n
    if kinh is not None: b = kinh.getbbox(alpha_only=True); con[0]["con"].insert(0, dict(ten="Ánh kính", anh=kinh.crop(b), x=b[0], y=b[1]))
    for q in ds:      # trả bộ nhớ trước khi gọi PhotoCraft, giới hạn của nó tính theo phần còn trống
        kin = q["phu"] > .98; q.pop("rieng", 0); [q.pop(k) for k in list(q) if isinstance(q[k], np.ndarray)]; q["kin"] = kin
    return g, bo, ds, con


def cay_file(ma, g, con, x0, y0, co):
    A = np.asarray(g.getchannel("A")) > 128; y, x = np.nonzero(A); dung = ma != "lao"; diem = (x0 + int(x[y > y.max() - 60].mean()), y0 + int(y.max())) if dung else (x0 + int(x.mean()), y0 + int(y.mean())); ghi = Image.new("RGBA", (co[0], 140)); d = ImageDraw.Draw(ghi)
    for i, (t, c) in enumerate(((f"PC-01 Việt. {DANG[ma]['ten']}. Ảnh AI, concept", 700), (f"1 u = {A.any(1).sum()} px. Dấu cộng là điểm đặt chân, giữa hai bàn chân." if dung else f"1 u = {round(530 * N.K)} px. Dấu cộng là tâm người, điểm xoay khi bay.", 500), ("Đổi màu: đổ xô vào lớp Màu phẳng. Tháo rời hẳn thì bật lớp Nét khớp.", 500))): d.text((20, 16 + i * 36), t, "#F2EEFF", chu(22 if i == 0 else 17, c))
    o = Image.new("RGBA", (41, 41)); q = ImageDraw.Draw(o); q.line((0, 20, 40, 20), "#00C2FF", 3); q.line((20, 0, 20, 40), "#00C2FF", 3)
    return [{"ten": "Ghi chú", "hien": False, "con": [{"ten": "Mã, cỡ, màu", "anh": ghi}, {"ten": "Điểm đặt chân" if dung else "Tâm người", "anh": o, "x": diem[0] - 20, "y": diem[1] - 20}]}, {"ten": DANG[ma]["ten"], "hoa_tron": "Pass Through", "con": [*[F.doi_goc(c, x0, y0) for c in con], {"ten": "Hình gốc", "anh": g, "x": x0, "y": y0, "khoa": True, "hien": False}]}]


def duong(ds, cha):
    for c in ds:
        if "con" in c: yield from duong(c["con"], f"{cha}{c['ten']}/")
        else: yield cha + c["ten"]


def doi_roi(ma, g, bo, con):
    """Dời từng bộ phận trên khổ rộng bằng PhotoCraft, trả (ảnh, số px thủng)."""
    m = DANG[ma]; a, b, c, e = m["khung"]; co = (g.width + a + c, g.height + b + e); cay = cay_file(ma, g, con, a, b, co); f = F.RA / "nhan-vat/tam-soi.psd"; F.psd(f, co, cay); goc = m["ten"] + "/"
    try: im = F.thu(f, *[("doi", goc + t, *v) for t, v in m["doi"].items()], *[("hien", p) for p in duong(cay[1]["con"], goc) if p.endswith("Nét khớp")])
    finally: f.unlink()
    A = np.asarray(im)[..., 3]; phai = np.zeros(A.shape, bool)
    for t, v in bo.items():
        for q in v: d = m["doi"]; dx, dy = d.get(q["ten"]) or d.get(f"{t}/{q['ten']}") or d[t]; y, x = np.nonzero(q["kin"]); phai[y + b + dy, x + a + dx] = True
    return im, int((phai & (A < 250)).sum())


def nhan(im, t):
    to = Image.new("RGB", im.size, "#5C5878"); to.paste(im, (0, 0), im); d = ImageDraw.Draw(to); d.text((24, 16), t, "#F2EEFF", chu(26, 700)); d.text((24, 54), "Ảnh AI, concept, tách lớp và vẽ bù bằng code, chưa duyệt", "#CFC8E6", chu(18)); return to


def lam(ma):
    m = DANG[ma]; ten = f"nhan-vat/PC-01-viet-{ma}"; g, bo, ds, con = file(ma); co = (g.width + 2 * LE, g.height + DAU + LE); goc = Image.new("RGBA", co); goc.paste(g, (LE, DAU)); F.ghi(ten, co, cay_file(ma, g, con, LE, DAU, co)); r = F.kiem(ten, goc); trong = np.asarray(goc)[..., 3] > 250; e = F.lech(r, goc)
    im, thung = doi_roi(ma, g, bo, con); n = sum(map(len, bo.values())); x0, y0 = importlib.import_module(f"viet_{ma}").nguon()[1]; hop = [round((v - (x0, y0)[i % 2]) * N.K + (LE, DAU)[i % 2]) for i, v in enumerate(m["do"])]
    print(ma, "khổ", co, "bộ phận", n, "nhóm con", len(ds) - n, f"| lệch cả khổ {e.mean():.2f}, trong hình {e[trong].mean():.2f}, riêng khuôn mặt {F.lech(r.crop(hop), goc.crop(hop)).mean():.2f} | thủng {thung} px")
    nhan(im, f"PC-01 Việt, {m['ten'][0].lower() + m['ten'][1:]}: dời từng bộ phận").save(D / f"PC-01-viet-{ma}-doi.png", optimize=True); (D / "xuat").mkdir(exist_ok=True)
    r.crop((LE, DAU, LE + g.width, DAU + g.height)).save(D / f"xuat/PC-01-viet-{ma}.png", optimize=True)
    if ma == "ngoai": r = r.crop(r.getchannel("A").point(lambda v: 255 * (v > 100)).getbbox()); r = r.convert("RGBa").resize((round(r.width * 620 / r.height), 620), Image.LANCZOS).convert("RGBA"); x = Image.new("RGBA", (310, 620)); x.paste(r, ((310 - r.width) // 2, 0)); x.save(D / "xuat/dung-viet.webp", quality=90, method=6)      # hình Cửa khí trong Demo, chưa thay vào


def mat():
    """Mặt từng dáng, phóng to, trái là tranh gốc, phải là file vẽ."""
    cao = 560; to = Image.new("RGBA", (1920, 90 + 3 * (cao + 50))); d = ImageDraw.Draw(to)
    for i, (ma, m) in enumerate(DANG.items()):
        g, (x0, y0) = importlib.import_module(f"viet_{ma}").nguon(); g = g.convert("RGBa").resize((round(g.width * N.K), round(g.height * N.K)), Image.LANCZOS).convert("RGBA"); r = Image.open(D / f"xuat/PC-01-viet-{ma}.png"); h = [round((v - (x0, y0)[k % 2]) * N.K) for k, v in enumerate(m["mat"])]; k = cao / (h[3] - h[1]); y = 90 + i * (cao + 50)
        for j, (t, a) in enumerate((("tranh gốc", g), ("file vẽ", r))): q = a.crop(h); q = q.resize((round(q.width * k), cao), Image.LANCZOS); to.alpha_composite(q, (330 + j * 780, y + 30)); d.text((330 + j * 780, y), f"{m['ten']}, {t}", "#F2EEFF", chu(18, 600))
    nhan(to, "PC-01 Việt: khuôn mặt cạnh tranh gốc").save(D / "PC-01-viet-mat.png", optimize=True)


if __name__ == "__main__":
    for v in sys.argv[1:] or [*DANG, "mat"]: mat() if v == "mat" else lam(v)
