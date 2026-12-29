"""Cắt nét vẽ của Art thành ảnh phủ và số đo cho model 3D trong greybox-web.
Chạy: python -X utf8 cat_hinh.py  ->  greybox-web/anh/nhan-vat/<người>-<bộ>.webp và greybox-web/src/nhan-vat/so-do.mjs
Mỗi bộ phận: bắt đường bao vào nét mực, nắn từng hàng px của mỗi góc về hình chữ nhật, lấp chỗ bị che bằng px cạnh đó.
"""
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw

from so_do import BO, KHAN, KHOP, KHUNG

GAME = Path(__file__).resolve().parents[2]
NGUON = GAME.parents[1] / "art/C/16-concept-art-v2/nhan-vat"
CHU = "TNS"
BUOC = 6  # px giữa hai hàng của khối


def doc(chu):
    ra = []
    for o in chu.split():
        y, lr = o.split(":")
        a, b = lr.split("-")
        ra.append((float(y), float(a), float(b)))
    return ra


def noi(bang, f):
    """Hàng ở vị trí f (0 đỉnh, 1 đáy) của bảng."""
    y = bang[0][0] + (bang[-1][0] - bang[0][0]) * f
    for (y0, a0, b0), (y1, a1, b1) in zip(bang, bang[1:]):
        if y <= y1 + 1e-6:
            t = (y - y0) / (y1 - y0)
            return y, a0 + (a1 - a0) * t, b0 + (b1 - b0) * t
    return bang[-1]


def va_tranh(im, va):
    """Vẽ đè chỗ tay che (chỉ trong vùng che), rồi dời một món: cắt theo đa giác, lấp chỗ cũ bằng cùng các lớp nền, dán lệch dx px."""
    def lop(vung):
        nen = Image.new("RGB", im.size, va["nen"])
        g = ImageDraw.Draw(nen)
        for ds, mau in va["lop"]:
            g.polygon(ds, fill=mau)
        for ds, mau, rong in va["net"]:
            g.line(ds, fill=mau, width=rong)
        mat = Image.new("L", im.size, 0)
        ImageDraw.Draw(mat).polygon(vung, fill=255)
        return nen, mat
    mon, dx = va["doi"]
    goc = im.copy()
    ra = im.copy()
    nen, mat = lop(va["che"])
    ra.paste(nen, (0, 0), mat)
    nen, mat = lop(mon)
    ra.paste(nen, (0, 0), mat)
    ra.paste(goc, (dx, 0), mat)
    for ds, mau in va.get("xoa", ()):
        ImageDraw.Draw(ra).polygon(ds, fill=mau)
    return ra


class Anh:
    def __init__(self, ten, va=None):
        k = KHUNG[ten]
        self.k, self.im = k, Image.open(NGUON / k.get("tranh", f"gen/{ten}-xoay-a-1.png")).convert("RGB")
        if va:
            self.im = va_tranh(self.im, va)
        if k.get("latN"):  # tranh vẽ góc nghiêng quay trái, các tờ khác quay phải: lật tại chỗ quanh trục, nửa rộng latN px
            x0 = k["giua"][1] + k["lech"][1] - k["latN"]
            o = (x0, 0, x0 + 2 * k["latN"] + 1, self.im.height)
            self.im.paste(self.im.crop(o).transpose(Image.FLIP_LEFT_RIGHT), o)
        self.p, (self.w, self.h) = self.im.load(), self.im.size
        # Nền: loang từ góc, dừng ở nét mực.
        m = self.im.copy()
        for g in ((2, 2), (self.w - 3, 2), (2, self.h - 3), (self.w - 3, self.h - 3)):
            ImageDraw.floodfill(m, g, (255, 0, 255), thresh=26)
        self.nen = m.load()

    def goc(self, v, x, y):
        return int(round(x + self.k["lech"][v])), int(round(y + self.k.get("tren", 20)))

    def la_nen(self, x, y):
        return not (0 <= x < self.w and 0 <= y < self.h) or self.nen[x, y] == (255, 0, 255)

    def sang(self, x, y):
        r, g, b = self.p[max(0, min(self.w - 1, x)), max(0, min(self.h - 1, y))]
        return .3 * r + .59 * g + .11 * b

    def bat(self, v, x, y, huong):
        """Bắt mép vào ranh nền (ưu tiên) hoặc nét mực gần nhất. huong -1 mép trái, 1 mép phải. Trả x ảnh soi, None nếu không thấy."""
        X, Y = self.goc(v, x, y)
        for d in range(0, 12):
            for s in ((d, -d) if d else (0,)):
                q = X + s * huong
                if self.la_nen(q + huong, Y) and not self.la_nen(q, Y):
                    return q - self.k["lech"][v], True
        ung = min(range(-5, 6), key=lambda s: self.sang(X + s, Y) + abs(s) * 4)
        if self.sang(X + ung, Y) < 85:
            return X + ung - self.k["lech"][v], False
        return None


def muot(ds):
    """Trung vị 5 rồi trung bình 3, để một hàng bắt nhầm không làm gồ."""
    n = len(ds)
    tv = [sorted(ds[max(0, i - 2):i + 3])[len(ds[max(0, i - 2):i + 3]) // 2] for i in range(n)]
    return [sum(tv[max(0, i - 1):i + 2]) / len(tv[max(0, i - 1):i + 2]) for i in range(n)]


def deu(ds, r):
    return [sum(ds[max(0, i - r):i + r + 1]) / len(ds[max(0, i - r):i + r + 1]) for i in range(len(ds))]


def duong_bao(anh, v, bang, n, bat):
    ra = [list(noi(bang, i / (n - 1))) for i in range(n)]
    if not bat:
        return ra
    for cot, huong in ((1, -1), (2, 1)):
        lech = []
        for h in ra:
            q = anh.bat(v, h[cot], h[0], huong)
            lech.append(q[0] - h[cot] if q else 0)
        for h, d in zip(ra, deu(muot(lech), 3)):
            h[cot] += d
    return ra


def doi_ben(b, tong):
    """Lật sang bên kia khi hai chân trong tranh không đối xứng đúng trục. tong: trái + phải ở đỉnh và đáy bảng."""
    ra = []
    for y, p, q in b:
        s = tong[0] + (tong[1] - tong[0]) * (y - b[0][0]) / (b[-1][0] - b[0][0])
        ra.append((y, s - q, s - p))
    return ra


def trong(ds, x, y):
    c = False
    for (x0, y0), (x1, y1) in zip(ds, ds[1:] + ds[:1]):
        if (y0 > y) != (y1 > y) and x < (x1 - x0) * (y - y0) / (y1 - y0) + x0:
            c = not c
    return c


def hexa(s):
    return tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)) if s else None


def sac(c):
    return .3 * c[0] + .59 * c[1] + .11 * c[2]


def mau_mep(luoi, y, ds):
    """Màu lấp từ mấy px sát mép chỗ trống, bỏ nét mực nếu còn px sáng hơn."""
    m = [luoi[y][x] for x in ds]
    m = [c for c in m if sac(c) > 60] or m
    return tuple(sum(c[k] for c in m) / len(m) for k in range(3))


def lap(luoi, w, h, mau, phang=False):
    """Lấp ô trống. phang: đổ màu nền của bộ phận. Không thì theo hàng từ hai phía rồi làm mịn dọc, hàng trống hẳn lấy màu nền hoặc hàng gần nhất."""
    trong_ = [[c is None for c in d] for d in luoi]
    day = []
    goc = [list(d) for d in luoi]
    for y in range(h):
        co = [x for x in range(w) if goc[y][x]]
        if len(co) < max(4, w * .06):
            continue
        day.append(y)
        i, nho = 0, {}
        for x in range(w):
            if goc[y][x]:
                continue
            while i + 1 < len(co) and co[i + 1] < x:
                i += 1
            a = i if co[i] < x else None
            b = i + 1 if a is not None and i + 1 < len(co) else (0 if a is None else None)
            if phang and min(abs(x - co[q]) for q in (a, b) if q is not None) > 4:
                luoi[y][x] = mau[y] if isinstance(mau, list) else mau
                continue
            if (a, b) not in nho:
                nho[a, b] = (a is not None and mau_mep(goc, y, co[max(0, a - 6):a + 1]), b is not None and mau_mep(goc, y, co[b:b + 7]))
            ma, mb = nho[a, b]
            if not ma or not mb:
                luoi[y][x] = ma or mb
            else:
                t = (x - co[a]) / (co[b] - co[a])
                luoi[y][x] = tuple(ma[k] * (1 - t) + mb[k] * t for k in range(3))
    for y in range(h):
        if y not in day:
            luoi[y] = [(mau[y] if isinstance(mau, list) else mau) or (243, 234, 223)] * w if mau or not day else list(luoi[min(day, key=lambda q: abs(q - y))])
    for _ in range(2):
        cu = [list(d) for d in luoi]
        for y in range(h):
            for x in range(w):
                if trong_[y][x]:
                    ds = [cu[q][x] for q in range(max(0, y - 2), min(h, y + 3))]
                    luoi[y][x] = tuple(sum(c[k] for c in ds) / len(ds) for k in range(3))
    for d in luoi:
        d[:] = [tuple(int(round(k)) for k in c) for c in d]


def la_nhan(c):
    """Sọc màu nhận diện: cam của Việt, hồng của Niamh."""
    r, g, b = c
    return r > 170 and g < 150 and r - min(g, b) > 95 and sac(c) < 175


def nan_soc(luoi, w, h, y0, y1, dich):
    """Kéo từng cột cho sọc màu nằm ngang ở hàng dich, để ba góc nối nhau khít."""
    tam = []
    for x in range(w):
        ys = [y for y in range(max(0, y0), min(h, y1)) if la_nhan(luoi[y][x])]
        tam.append(sum(ys) / len(ys) if len(ys) > 3 else None)
    co = [x for x in range(w) if tam[x] is not None]
    if len(co) < w * .3:
        return
    lech = [tam[min(co, key=lambda q: abs(q - x))] - dich for x in range(w)]
    lech = deu(deu(muot(lech), 6), 6)
    cu = [list(d) for d in luoi]
    for x in range(w):
        for y in range(h):
            xa = max(0, 1 - max(0, abs(y - dich) - 14) / 40)
            f = max(0, min(h - 1.001, y + lech[x] * xa))
            a, b = cu[int(f)][x], cu[int(f) + 1][x]
            luoi[y][x] = tuple(round(a[k] + (b[k] - a[k]) * (f % 1)) for k in range(3))


def nan(anh, v, hang, che, mau, vien, phang=False, soc=None, vanh=0, mau_vanh=None, bo_nen=False, doi_xung=False):
    """Nắn vùng giữa hai mép thành hình chữ nhật, bỏ nét mực ở mép."""
    w = max(6, round(max(b - a for _, a, b in hang)))
    h = max(6, round(hang[-1][0] - hang[0][0]))
    luoi = []
    dem = 3 if w > 45 else 1
    for j in range(h):
        f = j / (h - 1) * (len(hang) - 1)
        i = min(int(f), len(hang) - 2)
        t = f - i
        y, a, b = (hang[i][k] * (1 - t) + hang[i + 1][k] * t for k in range(3))
        le = min(vien, (b - a) * .3)
        yy = max(hang[0][0] + min(vien, h * .12), min(hang[-1][0] - min(vien, h * .12), y))
        dong = []
        for i2 in range(w):
            x = a + le + (b - a - 2 * le) * i2 / (w - 1)
            X, Y = anh.goc(v, x, yy)
            xau = any(anh.la_nen(X + d, Y) for d in (-dem, 0, dem)) or any(trong(c, x + d, yy + e) for c in che for d, e in ((0, 0), (4, 0), (-4, 0), (0, 4), (0, -4)))
            c = anh.p[max(0, min(anh.w - 1, X)), max(0, min(anh.h - 1, Y))]
            dong.append(None if xau or bo_nen and max(c) - min(c) < 12 and sac(c) > 205 else c)
        luoi.append(dong)
    if doi_xung:  # chỗ bị che lấy nét ở nửa bên kia
        luoi = [[c or d[-1 - i] for i, c in enumerate(d)] for d in luoi]
    if isinstance(mau, list):  # màu nền đổi theo độ cao, ví dụ áo khoác rồi tới quần
        ys = [hang[0][0] + (hang[-1][0] - hang[0][0]) * j / (h - 1) for j in range(h)]
        mau = [next((c for yc, c in mau if y < yc), mau[-1][1]) for y in ys]
    lap(luoi, w, h, mau, phang)
    if vanh:  # vòng ở đầu tay áo: một màu đều, khỏi lẫn nét mực của món nằm trên
        ds = sorted((c for d in luoi[:vanh] for c in d), key=sac)
        for d in luoi[:vanh]:
            d[:] = [mau_vanh or ds[len(ds) * 2 // 3]] * w
    if soc:
        nan_soc(luoi, w, h, *(round(q - hang[0][0]) for q in soc))
    im = Image.new("RGB", (w, h))
    im.putdata([c for d in luoi for c in d])
    return im


def phang(anh, v, khung, da, mau):
    """Cắt phẳng một vùng, chỉ giữ px trong đa giác da."""
    x0, y0, x1, y1 = khung
    luoi = []
    for y in range(y0, y1):
        dong = []
        for x in range(x0, x1):
            X, Y = anh.goc(v, x, y)
            dong.append(anh.p[X, Y] if trong(da, x, y) and all(trong(da, x + d, y + e) for d, e in ((6, 0), (-6, 0), (0, 6), (0, -6))) and anh.sang(X, Y) > 85 else None)
        luoi.append(dong)
    w, h = x1 - x0, y1 - y0
    lap(luoi, w, h, None)
    im = Image.new("RGB", (w, h))
    im.putdata([c for d in luoi for c in d])
    return im


def xep(manh, rong=1024):
    """Xếp kệ, mỗi mảnh có lề 8 px lặp mép cho mipmap khỏi lem."""
    y = x = cao = 0
    cho = {}
    for k, im in sorted(manh.items(), key=lambda t: -t[1].height):
        w, h = im.width + 16, im.height + 16
        if x + w > rong:
            x, y, cao = 0, y + cao, 0
        cho[k] = (x + 8, y + 8)
        x, cao = x + w, max(cao, h)
    to = Image.new("RGB", (rong, (y + cao + 7) // 8 * 8))
    for k, im in manh.items():
        X, Y = cho[k]
        for hop, cho_dat in (((0, 0, im.width, 1), (X, Y - 8, im.width, 8)), ((0, im.height - 1, im.width, im.height), (X, Y + im.height, im.width, 8)),
                             ((0, 0, 1, im.height), (X - 8, Y, 8, im.height)), ((im.width - 1, 0, im.width, im.height), (X + im.width, Y, 8, im.height))):
            to.paste(im.crop(hop).resize(cho_dat[2:]), cho_dat[:2])
        to.paste(im, (X, Y))
    return to, cho


def lam(ten):
    anh, k = Anh(ten), KHUNG[ten]
    anh_va = Anh(ten, k["va"]) if k.get("va") else None
    gT, gN, gS = k["giua"]
    cao, dinh = k["cao"], k["dinh"]
    X = lambda x: round((x - gT) / cao, 5)
    Yy = lambda y: round(1 - (y - dinh) / cao, 5)
    Z = lambda z: round((z - gN) / cao, 5)
    manh, bo_phan = {}, []
    guong = lambda b, g, d: [(y, d + (g - q), d + (g - p)) for y, p, q in b]
    vien = 4 if cao < 800 else 5
    for o in BO[ten]:
        che = {v: list(ds) for v, ds in o.get("che", {}).items()}
        if o.get("cheDoi"):  # chỗ che ở tay bên này cũng che ở tay bên kia
            for v, g in (("T", gT), ("S", gS)):
                che[v] = che.get(v, []) + [[(2 * g - x, y) for x, y in ds] for ds in che.get(v, [])]
        goc_bang = {v: doc(o[v]) if o.get(v) else None for v in CHU}
        if k.get("latN"):  # số đo ghi theo tranh gốc nên lật cùng ảnh
            if goc_bang["N"]:
                goc_bang["N"] = [(y, 2 * gN - b, 2 * gN - a) for y, a, b in goc_bang["N"]]
            if che.get("N"):
                che["N"] = [[(2 * gN - x, y) for x, y in ds] for ds in che["N"]]
        if goc_bang["S"] is None and goc_bang["T"]:
            goc_bang["S"] = guong(goc_bang["T"], gT, gS) if not o.get("quay") else None
        elif o.get("doi") and not o.get("daoS") and o.get("S"):
            goc_bang["S"] = goc_bang["S"]
        elif o.get("daoS"):  # bảng S đo bên trái ảnh (bên trái nhân vật), lật sang bên phải
            goc_bang["S"] = guong(goc_bang["S"], gS, gS)
        for ben in ("P", "T") if o.get("doi") else ("",):
            bang = dict(goc_bang)
            if ben == "T":
                bang["T"] = doc(o["TT"]) if o.get("TT") else guong(bang["T"], gT, gT) if not o.get("tong") else doi_ben(bang["T"], o["tong"])
                bang["S"] = guong(bang["S"], gS, gS)
            chinh = o.get("chinh") or ("T" if bang["T"] else "N")
            d = bang[chinh]
            n = max(5, round((d[-1][0] - d[0][0]) / BUOC) + 1)
            bao = {v: duong_bao(anh, i, bang[v], n, not o.get("khongBat") or o["khongBat"] != 2 and v != "N") if bang[v] else None for i, v in enumerate(CHU)}
            uv = {}
            for i, v in enumerate(CHU):
                if bao[v] and not o.get("tron") and v not in o.get("boVe", ""):
                    khoa = f'{o["ten"]}{ben}.{v}'
                    mau = o["mau"][v] if isinstance(o.get("mau"), dict) else o.get("mau")
                    mau = [(y, hexa(c)) for y, c in mau] if isinstance(mau, list) else hexa(mau)
                    manh[khoa] = nan(anh_va if o.get("va") else anh, i, bao[v], che.get(v, []), mau, o.get("vien", vien), bool(o.get("phang")), o.get("soc"), o.get("vanh", 0), hexa(o.get("mauVanh")), o["ten"].startswith("ban-tay"), v in o.get("doiXung", ""))
                    uv[v] = khoa
            # Khối: ngang lấy góc trước (hoặc sau), dày lấy góc nghiêng.
            ngang = bao["T"] or [(y, gT + gS - b, gT + gS - a) for y, a, b in bao["S"]]
            p = o.get("phong", 0) - 1
            hang = []
            for i in range(n):
                y = bao[chinh][i][0]
                _, a, b = ngang[i]
                if bao["N"]:
                    _, c, e = bao["N"][i]
                else:
                    c, e = gN - o["day"] / 2, gN + o["day"] / 2
                dx, dy, dz = o.get("dich", (0, 0, 0))  # xê khối khỏi chỗ đo, px
                hang.append([Yy(y + dy), X((a + b) / 2 + dx), round(((b - a) / 2 + p) / cao, 5), Z((c + e) / 2 + dz), round(((e - c) / 2 + p) / cao, 5)])
            bp = dict(ten=o["ten"] + ben, khop=o["khop"] + (ben if o["khop"] in ("vai", "khuyu", "hong", "goi") else ""), mu=o["mu"], hang=hang, uv=uv)
            if o.get("quay"):
                bp.update(quay=o["quay"], tai=[X(o["tai"][0]), Z(o["tai"][1])])
            if o.get("cau"):
                a, b, c, r = o["cau"]
                bp.update(cau=[X(a), Yy(b), Z(c), round(r / cao, 5)], ho=o["ho"])
            if o.get("sau"):
                bp["sau"] = o["sau"]
            if o.get("dia"):
                bp["dia"] = o["dia"]
            if o.get("net"):
                bp["net"] = round(o["net"] * 2.6 / cao, 5)
            if "bo" in o:
                bp["bo"] = o["bo"]
            if o.get("tron"):
                bp["mau"] = o["tron"]
            bo_phan.append(bp)
    khan = None
    if ten in KHAN:
        q = KHAN[ten]
        manh["khan.T"] = phang(anh, 0, q["T"], q["Tp"], None)
        for v in "NS":  # hai góc này trong tranh chỉ hở một dải hẹp, đổ màu trơn
            manh[f"khan.{v}"] = Image.new("RGB", (8, 8), hexa(q["mau"]))
        x0, x1 = q["T"][0] - q["lech"], q["T"][2] - q["lech"]
        khan = dict(T=[X(x0), Yy(q["T"][1]), X(x1), Yy(q["T"][3])])
    to, cho = xep(manh)
    f = lambda kk: [round(v, 5) for v in ((cho[kk][0] + .5) / to.width, (cho[kk][1] + .5) / to.height, (cho[kk][0] + manh[kk].width - .5) / to.width, (cho[kk][1] + manh[kk].height - .5) / to.height)]
    for b in bo_phan:
        b["uv"] = {v: f(kk) for v, kk in b["uv"].items()}
    if khan:
        khan["uv"] = {v: f(f"khan.{v}") for v in CHU}
    ra = GAME / "greybox-web/anh/nhan-vat"
    ra.mkdir(parents=True, exist_ok=True)
    anh_ra = k.get("ra", ten)  # ingrid-tram.webp là hình 2D đang dùng, bản 3D ghi tên khác
    to.save(ra / f"{anh_ra}.webp", quality=90, method=6)
    if len(sys.argv) > 1:
        to.save(Path(sys.argv[1]) / f"to-{ten}.png")
    if k.get("coLe"):  # cờ lê để lại ở Xưởng (GD-182): cắt rời, nền trong, kể cả lỗ tròn
        o, lo = k["coLe"]
        c = Image.open(NGUON / k["tranh"]).convert("RGB").crop(o)
        nen = c.copy()
        for g in ((1, 1), (c.width - 2, 1), (1, c.height - 2), (c.width - 2, c.height - 2), lo):
            ImageDraw.floodfill(nen, g, (255, 0, 255), thresh=26)
        c.putalpha(Image.frombytes("L", c.size, bytes(0 if p == (255, 0, 255) else 255 for p in nen.getdata())))
        c.resize((c.width // 2, c.height // 2), Image.LANCZOS).save(ra / f"{ten.split('-')[0]}-colle.webp", quality=90, method=6)
    print(ten, to.size, (ra / f"{anh_ra}.webp").stat().st_size // 1024, "KB", len(bo_phan), "bộ phận")
    kh = {a: [X(b[0]), Yy(b[1]), Z(2 * gN - b[2] if k.get("latN") else b[2])] for a, b in KHOP[ten].items()}
    return dict(khop=kh, boPhan=bo_phan, **({"khan": khan} if khan else {}))


if __name__ == "__main__":
    with ProcessPoolExecutor(4) as tho:  # mỗi bộ đồ một tiến trình
        du = dict(zip(BO, tho.map(lam, BO)))
    chu = "// Sinh bằng tools/nhan-vat-3d/cat_hinh.py từ tranh của Art, đừng sửa tay. Đơn vị: chiều cao cả người.\nexport default " + json.dumps(du, ensure_ascii=False, separators=(",", ":")).replace('{"ten"', '\n{"ten"') + ";\n"
    (GAME / "greybox-web/src/nhan-vat/so-do.mjs").write_text(chu, encoding="utf8", newline="\n")
    print(len(chu) // 1024, "KB so-do.mjs")
