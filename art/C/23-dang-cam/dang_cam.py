"""ART-73: tờ dáng cầm Plasma Rifle và Plasma Tether cho model 3D (GD-122).
Hình nộm dựng từ số đo của chính model trong game (greybox-web/src/nhan-vat/so-do.mjs), tay giải bằng IK hai khớp, đo tầm với và đo chỗ đâm nhau.
python -B -X utf8 dang_cam.py [rifle|tether]    -> *-dang.png, *-khoi.png, dang-cam.json, ban-giao/art/dang-cam.md

Trục người (khop.xoay): gốc giữa hai khớp hông, x dương về bên TRÁI người, y lên, z ra hướng ngắm. 1 u = chiều cao model.
Trục món: gốc ở chỗ nắm tay sau, s dọc nòng ra trước, h lên, w sang trái người."""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd

H = Path(__file__).resolve().parent
GOC = H.parents[2]
DO = json.loads(re.search(r"export default (.*?);?\s*$", (GOC / "projects/game-moi/greybox-web/src/nhan-vat/so-do.mjs").read_text("utf8"), re.S).group(1))
HONG = np.array([0, .48564, .02219])
v3 = lambda *a: np.array(a, float)
F = lambda c, b=False: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf" if b else "C:/Windows/Fonts/segoeui.ttf", c)
so = lambda v, n=2: f"{v:.{n}f}".replace(".", ",")

KEM, THEP, THAN, NAU, XANH, CAM = (236, 228, 214), (150, 157, 184), (84, 88, 122), (170, 102, 62), (62, 98, 204), (242, 107, 29)
SANG = (120, 226, 236)
# món: (tên, màu, độ vuông, w, [(s, h, nửa cao, nửa dày), ...]). Khối trong khoi_e.py thu theo chiều dài mới.
MON = {
    "rifle": dict(ten="Plasma Rifle", ma="TOL-603", dai=.95, tay_truoc=(.120, -.014), tay_sau=(0, -.014), bang=(-.155, .034), nong=(.795, .060), phan=[
        ("Đệm vai", NAU, 3, 0, [(-.140, -.040, .015, .024), (-.140, .108, .015, .024)]),
        ("Khung báng trên", KEM, 3, 0, [(-.130, .092, .012, .015), (-.050, .075, .014, .016)]),
        ("Khung báng dưới", KEM, 3, 0, [(-.130, -.018, .012, .015), (-.050, .040, .014, .016)]),
        ("Thân", KEM, 3, 0, [(-.065, .066, .034, .026), (-.045, .066, .043, .032), (.250, .066, .043, .032), (.270, .066, .034, .026)]),
        ("Tay sau", NAU, 3, 0, [(-.004, .026, .020, .017), (.010 - .032, -.062, .020, .017)]),
        ("Cò", THAN, 3, 0, [(.026, .020, .004, .006), (.036, -.004, .004, .006), (.020, -.006, .004, .006)]),
        ("Tay trước", NAU, 3, 0, [(.120, .026, .019, .017), (.120, -.052, .019, .017)]),
        ("Bình plasma", SANG, 2, 0, [(.205, .024, .030, .030), (.205, -.036, .030, .030)]), ("Đáy bình", KEM, 2, 0, [(.205, -.036, .033, .033), (.205, -.058, .033, .033)]),
        ("Nòng", THEP, 3, 0, [(.262, .060, .024, .022), (.735, .060, .022, .020)]),
        *[(f"Vòng {i}", THAN, 3, 0, [(s, .060, .030, .028), (s + .018, .060, .030, .028)]) for i, s in enumerate((.38, .48, .58), 1)],
        ("Cổ nòng", THAN, 2, 0, [(.700, .060, .031, .031), (.735, .060, .031, .031)]), ("Đầu nòng", KEM, 2, 0, [(.735, .060, .034, .034), (.780, .060, .047, .047)]), ("Lõi đầu nòng", SANG, 2, 0, [(.780, .060, .021, .021), (.795, .060, .021, .021)]),
        ("Chân kính sau", THAN, 3, 0, [(.030, .105, .012, .010), (.030, .160, .012, .010)]), ("Chân kính trước", THAN, 3, 0, [(.170, .105, .012, .010), (.170, .160, .012, .010)]),
        ("Ống kính", NAU, 2, 0, [(-.020, .187, .037, .037), (.250, .187, .037, .037)]), ("Đuôi kính", THEP, 2, 0, [(-.045, .187, .043, .043), (-.015, .187, .043, .043)]), ("Loa kính", THEP, 2, 0, [(.250, .187, .040, .040), (.330, .187, .064, .064)]), ("Mặt kính", SANG, 2, 0, [(.325, .187, .054, .054), (.333, .187, .054, .054)]),
        ("Chân chống", THAN, 2, 0, [(.350, .026, .007, .007), (.560, .022, .007, .007)])]),
    "tether": dict(ten="Plasma Tether", ma="TOL-601", dai=.70, tay_truoc=(.130, -.012), tay_sau=(0, -.014), bang=(-.115, .068), nong=(.466, .066), phan=[
        ("Tì vai", XANH, 3, 0, [(-.105, .018, .010, .018), (-.105, .118, .010, .018)]), ("Cần tì vai", THEP, 2, 0, [(-.100, .068, .012, .012), (-.072, .068, .012, .012)]),
        ("Thân", KEM, 3, 0, [(-.079, .071, .040, .030), (-.060, .071, .049, .036), (.291, .071, .049, .036), (.309, .071, .042, .033)]),
        ("Bình khí", XANH, 2, 0, [(-.043, .149, .022, .022), (-.025, .149, .034, .034), (.185, .149, .034, .034), (.204, .149, .022, .022)]), ("Đai bình 1", THEP, 2, 0, [(.000, .149, .038, .038), (.018, .149, .038, .038)]), ("Đai bình 2", THEP, 2, 0, [(.140, .149, .038, .038), (.158, .149, .038, .038)]),
        ("Tay sau", XANH, 3, 0, [(-.004, .026, .020, .017), (-.022, -.062, .020, .017)]), ("Cò", THAN, 3, 0, [(.026, .020, .004, .006), (.036, -.004, .004, .006), (.020, -.006, .004, .006)]),
        ("Tay trước", XANH, 3, 0, [(.130, .026, .019, .017), (.130, -.050, .019, .017)]),
        ("Loa", KEM, 2, 0, [(.291, .066, .044, .040), (.401, .066, .092, .080)]), ("Vòng xanh", XANH, 2, 0, [(.366, .066, .084, .072), (.382, .066, .090, .078)]), ("Vành ngàm", THEP, 2, 0, [(.396, .066, .102, .088), (.416, .066, .102, .088)]),
        ("Trục phát", THEP, 2, 0, [(.411, .066, .014, .014), (.431, .066, .014, .014)]), ("Cầu plasma", SANG, 2, 0, [(.423, .066, .010, .010), (.432, .066, .029, .029), (.448, .066, .041, .041), (.466, .066, .044, .044), (.484, .066, .041, .041), (.500, .066, .029, .029), (.509, .066, .010, .010)]),
        *[p for t, d, w in (("trên", 1, 0), ("dưới", -1, 0)) for p in ((f"Ngàm {t}", THEP, 3, w, [(.406, .066 + d * .080, .013, .013), (.441, .066 + d * .118, .013, .013), (.506, .066 + d * .120, .013, .013), (.556, .066 + d * .085, .013, .013)]), (f"Đầu ngàm {t}", XANH, 3, w, [(.544, .066 + d * .094, .022, .020), (.581, .066 + d * .060, .022, .020)]))],
        ("Ngàm giữa", THEP, 3, 0, [(.406, .066, .012, .012), (.416, .066, .012, .012)])]),
}

# van: xoay thân quanh trục đứng (trái ra trước), nga: ngả cả người theo hướng ngắm (dương là chúi tới), moc: chỗ neo món.
# dat: tọa độ tay sau theo trục người. huong: (chúc xuống, lệch sang trái) của nòng, độ. cuc: khuỷu bị kéo về phía nào.
DANG = {
    ("rifle", "cho"): dict(ten="Lúc chờ: ôm chéo trước ngực, nòng chúc 35 độ", van=15, nga=0, sau=(-.075, .150, .200), huong=(35, 58), cuc_sau=(-.45, -1, -.35), cuc_truoc=(.35, -1, -.1), dau=(0, 0, 8)),
    ("rifle", "dung"): dict(ten="Lúc dùng: báng tì vai phải, nòng ngang", van=35, nga=6, ti=(-.095, .775, .108), huong=(0, 0), cuc_sau=(-.55, -1, -.1), cuc_truoc=(.0, -1, .1), dau=(5, 16, 4)),
    ("tether", "cho"): dict(ten="Lúc chờ: kẹp hông phải, nòng chúc 20 độ", van=30, nga=0, sau=(-.130, .140, .130), huong=(20, 40), cuc_sau=(-.5, -1, -.6), cuc_truoc=(.4, -1, 0), dau=(5, 0, 6)),
    ("tether", "dung"): dict(ten="Lúc dùng: vác hông, người ngả ra sau 10 độ khi kéo", van=35, nga=-10, sau=(-.130, .180, .072), huong=(0, 0), cuc_sau=(-1.2, -1, -.6), cuc_truoc=(.2, -1, 0), dau=(-3, 0, -10)),
}


def quay(truc, d):
    c, s = np.cos(np.radians(d)), np.sin(np.radians(d))
    return np.array({"x": [[1, 0, 0], [0, c, -s], [0, s, c]], "y": [[c, 0, s], [0, 1, 0], [-s, 0, c]], "z": [[c, -s, 0], [s, c, 0], [0, 0, 1]]}[truc])


def sang(a, b):
    """Phép quay ngắn nhất đưa hướng a về hướng b."""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b)
    v, c = np.cross(a, b), a @ b
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + K + K @ K / (1 + c)


class Nguoi:
    def __init__(s, id="viet-ngoai", co=1.):
        s.bp = [b for b in DO[id]["boPhan"] if "hang" in b]
        k = {t: np.array(v, float) for t, v in DO[id]["khop"].items()}
        s.co, s.k = co, k
        s.tam = {}
        ban = next(b for b in s.bp if b["ten"] == "ban-tayP")["hang"]
        r = ban[len(ban) // 4 + 1]
        s.long = v3(r[1], r[0], r[3])  # giữa lòng bàn tay
        s.L1, s.L2 = np.linalg.norm(k["khuyu"] - k["vai"]), np.linalg.norm(s.long - k["khuyu"])
        s.cao_hong = v3(0, k["hong"][1], k["hong"][2])

    def dung(s, d):
        """Đặt thân theo dáng. Trả hàm đổi điểm đứng thẳng -> trục người (chưa trừ gốc hông)."""
        A = quay("x", d["nga"]) @ quay("y", -d["van"])
        c = v3(0, .5, 0)
        s.A, s.M = A, lambda p: (np.asarray(p, float) - c) @ A.T + c
        s.goc = s.M(s.cao_hong)

    def tay(s, ben, dich, cuc):
        """IK hai khớp. dich: lòng bàn tay, trục người (gốc hông). cuc: hướng kéo khuỷu."""
        g = v3(1 if ben == "T" else -1, 1, 1)
        S0, E0, H0 = (p * v3(-1, 1, 1) * g for p in (s.k["vai"], s.k["khuyu"], s.long))
        S = s.M(S0)
        D = np.asarray(dich) / s.co + s.goc
        n = D - S
        dx = np.linalg.norm(n)
        thieu = max(0, dx - (s.L1 + s.L2) * .999)
        n = n / dx
        dx = min(dx, (s.L1 + s.L2) * .999)
        a = (s.L1 ** 2 - s.L2 ** 2 + dx ** 2) / (2 * dx)
        c = np.asarray(cuc, float)
        c = c - n * (c @ n)
        E = S + n * a + c / np.linalg.norm(c) * np.sqrt(s.L1 ** 2 - a * a)
        T = S + n * dx
        R1 = sang(s.A @ (E0 - S0), E - S) @ s.A
        R2 = sang(R1 @ (H0 - E0), T - E) @ R1
        khuyu = np.degrees(np.arccos(np.clip((s.L1 ** 2 + s.L2 ** 2 - dx ** 2) / (2 * s.L1 * s.L2), -1, 1)))
        vai = np.degrees(np.arccos((S - E)[1] / s.L1))
        return dict(S=S, E=E, T=T, S0=S0, E0=E0, R1=R1, R2=R2, khuyu=khuyu, vai=vai, dx=dx, thieu=thieu)

    def dat(s, d, tay):
        """Mỗi bộ phận -> (tên, phép quay, điểm gốc cũ, điểm gốc mới)."""
        dy, dz, dx = d["dau"]
        k = s.k
        Rd = quay("x", d["nga"]) @ quay("y", -dy) @ quay("z", dz) @ quay("x", dx)
        ra = []
        for b in s.bp:
            t, kh = b["ten"], b["khop"]
            if t in ("dau", "co", "bang", "khoa", "ang-ten", "voi", "vong-khuyuP", "vong-khuyuT") or t.startswith(("ban-tay", "ngon", "den", "soc", "vien")):
                continue  # hình nộm trơn: không mặt, không trang trí, bàn tay thay bằng nắm đấm
            if kh[:-1] in ("vai", "khuyu"):
                q = tay[kh[-1]]
                R, a, m = (q["R1"], q["S0"], q["S"]) if kh[:-1] == "vai" else (q["R2"], q["E0"], q["E"])
            elif kh[:-1] in ("hong", "goi"):  # chân đứng chùng nhẹ, chân trái trước
                g = v3(1 if kh[-1] == "T" else -1, 1, 1)
                h0, g0 = k["hong"] * v3(-1, 1, 1) * g, k["goi"] * v3(-1, 1, 1) * g
                goc_h = -14 if kh[-1] == "T" else 6
                Rh = s.A @ quay("z", 4 * g[0]) @ quay("x", goc_h)
                hm = s.M(h0)
                R, a, m = (Rh, h0, hm) if kh[:-1] == "hong" else (Rh @ quay("x", 16), g0, hm + Rh @ (g0 - h0))
            elif kh == "dau":
                R, a, m = Rd, k["dau"], s.M(k["dau"])
            else:
                R, a, m = s.A, v3(0, .5, 0), v3(0, .5, 0)
            ra.append((b, R, a, m))
        return ra


def mon_dat(ma, d, ng):
    """Trả (chỗ tay sau trên trục người, ma trận [s, h, w] -> trục người)."""
    chuc, lech = d["huong"]
    a = v3(np.sin(np.radians(lech)) * np.cos(np.radians(chuc)), -np.sin(np.radians(chuc)), np.cos(np.radians(lech)) * np.cos(np.radians(chuc)))
    w = np.cross(v3(0, 1, 0), a)
    w /= np.linalg.norm(w)
    B = np.stack([a, np.cross(a, w), w], 1)
    m = MON[ma]
    goc = (ng.M(d["ti"]) - ng.goc) - B @ v3(*m["bang"], 0) if "ti" in d else v3(*d["sau"]) - B @ v3(*m["tay_sau"], 0)
    return goc, B


def giai(ma, luc, ng=None):
    ng, d, m = ng or Nguoi(), DANG[ma, luc], MON[ma]
    ng.dung(d)
    goc, B = mon_dat(ma, d, ng)
    diem = {t: goc + B @ v3(*m[k], 0) for t, k in (("tay sau", "tay_sau"), ("tay trước", "tay_truoc"), ("đáy báng", "bang"), ("đầu nòng", "nong"))}
    diem["tâm món"] = goc + B @ v3((m["bang"][0] + m["nong"][0]) / 2, .066, 0)
    tay = {"P": ng.tay("P", diem["tay sau"], d["cuc_sau"]), "T": ng.tay("T", diem["tay trước"], d["cuc_truoc"])}
    return dict(ng=ng, d=d, goc=goc, B=B, diem=diem, tay=tay, dat=ng.dat(d, tay))


# ---------- đo chỗ đâm nhau ----------
def sau_trong(b, q):
    """Độ sâu của điểm q (tọa độ lúc đứng thẳng) trong một ống tiết diện superellipse, âm hoặc 0 là ở ngoài."""
    h = np.array(b["hang"])[::-1]
    y = q[:, 1]
    r = np.stack([np.interp(y, h[:, 0], h[:, i]) for i in range(1, 5)], 1)
    f = (np.abs((q[:, 0] - r[:, 0]) / r[:, 1]) ** b["mu"] + np.abs((q[:, 2] - r[:, 2]) / r[:, 3]) ** b["mu"]) ** (1 / b["mu"])
    return np.where((y > h[0, 0]) & (y < h[-1, 0]), (1 - f) * np.minimum(r[:, 1], r[:, 3]), 0)


def dam(kq, ma):
    """Món đâm vào người sâu bao nhiêu, và cẳng tay, bắp tay trước đâm vào thân bao nhiêu."""
    ng = kq["ng"]
    P = np.concatenate([(luoi_phan(p, 24, 40)[0].reshape(-1, 3)) @ kq["B"].T + kq["goc"] for p in MON[ma]["phan"]]) + ng.goc
    ra = {}
    for b, R, a, m in kq["dat"]:
        s = sau_trong(b, (P - m) @ R + a).max()
        if s > .004:
            ra[b["ten"]] = round(float(s), 3)
    than = [x for x in kq["dat"] if x[0]["ten"] in ("than", "dai", "binh")]
    for ben in "PT":
        q = kq["tay"][ben]
        for t, A, C, r in (("cẳng tay", q["E"], q["T"], .040), ("bắp tay", q["S"], q["E"], .072)):
            k = np.linspace(.35, 1, 12)[:, None]
            X = A + (C - A) * k
            for b, R, a, m in than:
                loc = (X - m) @ R + a
                h = np.array(b["hang"])[::-1]
                cx, rx, cz, rz = (np.interp(loc[:, 1], h[:, 0], h[:, i]) for i in range(1, 5))
                f = (np.abs((loc[:, 0] - cx) / rx) ** b["mu"] + np.abs((loc[:, 2] - cz) / rz) ** b["mu"]) ** (1 / b["mu"])
                xa = (f - 1) * np.hypot(loc[:, 0] - cx, loc[:, 2] - cz) / np.maximum(f, 1e-3)  # khoảng cách từ trục tay tới mặt thân
                xa = np.where((loc[:, 1] > h[0, 0]) & (loc[:, 1] < h[-1, 0]), xa, 9)
                if r - xa.min() > .004:
                    ra[f"{t} {'phải' if ben == 'P' else 'trái'} / {b['ten']}"] = round(float(r - xa.min()), 3)
    return ra


# ---------- vẽ ----------
def mat_ong(hang, mu, nt, ny, nr=None):
    """Mặt ống từ các hàng [y, cx, rx, cz, rz], kèm nắp. Trả điểm và pháp tuyến."""
    h = np.array(hang, float)
    t = np.concatenate([[0], np.cumsum(np.hypot(np.diff(h[:, 0]), np.abs(np.diff(h[:, [2, 4]], axis=0)).max(1)) + 1e-6)])
    u = np.linspace(0, t[-1], ny)
    r = np.stack([np.interp(u, t, h[:, i]) for i in range(5)], 1)
    nr = nr or max(11, nt // 6)  # số vòng của nắp
    k = np.linspace(0, 1, nr + 1)[:-1, None]
    nap = lambda e: np.concatenate([np.repeat(e[None, :1], nr, 0), np.repeat(e[None, 1:2], nr, 0), e[2] * k, np.repeat(e[None, 3:4], nr, 0), e[4] * k], 1)
    r = np.concatenate([nap(r[0]), r, nap(r[-1])[::-1]])
    a = np.linspace(0, 2 * np.pi, 4001)
    c, s = np.cos(a), np.sin(a)
    C, S = np.sign(c) * np.abs(c) ** (2 / mu), np.sign(s) * np.abs(s) ** (2 / mu)
    dai = np.concatenate([[0], np.cumsum(np.hypot(np.diff(C), np.diff(S)))])  # chia đều theo chu vi, không thì mặt phẳng bị thưa điểm
    a = np.linspace(0, dai[-1], nt, endpoint=False)
    C, S = np.interp(a, dai, C), np.interp(a, dai, S)
    P = np.stack([r[:, 1:2] + r[:, 2:3] * C, np.repeat(r[:, :1], nt, 1), r[:, 3:4] + r[:, 4:5] * S], -1)
    n = np.cross(np.gradient(P, axis=0), np.roll(P, -1, 1) - np.roll(P, 1, 1))
    n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-12
    ngoai = P - np.stack([r[:, 1:2], np.repeat(r[:, :1].mean(0)[None], len(r), 0), r[:, 3:4]], -1)
    n *= np.where((n * ngoai).sum(-1, keepdims=True) < 0, -1, 1)
    n[:nr], n[-nr:] = (0, np.sign(r[0, 0] - r[-1, 0]) or 1, 0), (0, np.sign(r[-1, 0] - r[0, 0]) or -1, 0)
    return P, n


def luoi_phan(p, nt, ny):
    """Một phần của món: ống đi qua các trạm trong mặt phẳng s-h. Trả điểm, pháp tuyến ở trục món."""
    T = np.array(p[4], float)
    X, N = [], []
    for a, b in zip(T[:-1], T[1:]):
        d = b[:2] - a[:2]
        L = np.hypot(*d)
        d = d / L
        P, n = mat_ong([[0, 0, a[2], 0, a[3]], [L, 0, b[2], 0, b[3]]], p[2], nt, ny)
        doi = lambda q, g: np.stack([g[0] + q[..., 1] * d[0] - q[..., 0] * d[1], g[1] + q[..., 1] * d[1] + q[..., 0] * d[0], q[..., 2] + g[2]], -1)
        X.append(doi(P, (a[0], a[1], p[3])))
        N.append(doi(n, (0, 0, 0)))
    return np.concatenate(X), np.concatenate(N)


HUONG = {  # hướng nhìn: (trục phải của màn, trục lên, trục về phía mắt)
    "truoc": (v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)), "phai": (v3(0, 0, 1), v3(0, 1, 0), v3(-1, 0, 0)), "trai": (v3(0, 0, -1), v3(0, 1, 0), v3(1, 0, 0)), "tren": (v3(1, 0, 0), v3(0, 0, -1), v3(0, 1, 0)),
}


def chup(manh, huong, tam, kho, px):
    """manh: [(điểm, pháp tuyến, màu, nhóm)]. Vẽ điểm dày có so độ sâu, viền ở chỗ đổi bộ phận hoặc nhảy độ sâu."""
    S = 2
    w, h, k = kho[0] * S, kho[1] * S, px * S
    r, u, e = HUONG[huong]
    X, Y, Z, C, I = [], [], [], [], []
    ds = v3(-.35, .75, .6) if not huong.endswith("tren") else v3(-.4, .9, .3)
    ds = ds / np.linalg.norm(ds)
    den = r * ds[0] + u * ds[1] + e * ds[2]
    for i, (P, n, mau, _) in enumerate(manh):
        P, n = P.reshape(-1, 3), n.reshape(-1, 3)
        x, y = ((P - tam) @ r * k + w / 2).round().astype(int), (h / 2 - (P - tam) @ u * k).round().astype(int)
        ok = (x >= 0) & (x < w) & (y >= 0) & (y < h)
        d = np.clip(n @ den, 0, 1)
        X.append(x[ok]), Y.append(y[ok]), Z.append((P @ e)[ok]), I.append(np.full(ok.sum(), i))
        C.append((np.array(mau) * (.62 + .43 * d[:, None])).clip(0, 255)[ok])
    X, Y, Z, C, I = map(np.concatenate, (X, Y, Z, C, I))
    t = np.argsort(Z, kind="stable")
    im, zz, ii = np.zeros((h, w, 3)), np.full((h, w), -9.), np.full((h, w), -1)
    im[Y[t], X[t]], zz[Y[t], X[t]], ii[Y[t], X[t]] = C[t], Z[t], I[t]
    for _ in range(2):  # vá lỗ kim giữa các điểm
        trong = (ii < 0) & (nd.uniform_filter((ii >= 0).astype(float), 3) > .6)
        g = nd.distance_transform_edt(ii < 0, return_distances=False, return_indices=True)
        im[trong], zz[trong], ii[trong] = im[g[0], g[1]][trong], zz[g[0], g[1]][trong], ii[g[0], g[1]][trong]
    net = np.zeros((h, w), bool)
    for ax in (0, 1):
        b, zb = np.roll(ii, 1, ax), np.roll(zz, 1, ax)
        net |= (b != ii) & ((np.abs(zb - zz) > .006) | (b < 0) | (ii < 0))
    net = nd.binary_dilation(net, iterations=1)
    im[net] = (38, 42, 78)
    a = np.where((ii >= 0) | net, 255, 0)
    return Image.fromarray(np.dstack([im, a]).astype("uint8")).resize(kho, Image.LANCZOS)


def manh_nguoi(kq, px):
    ng, ra = kq["ng"], []
    mau = {"P": (232, 200, 176), "T": (176, 204, 232)}
    for b, R, a, m in kq["dat"]:
        h = np.array(b["hang"])
        cao, vong = np.hypot(np.diff(h[:, 0]), np.abs(np.diff(h[:, [2, 4]], axis=0)).max(1)).sum(), 2 * np.pi * h[:, [2, 4]].max()
        P, n = mat_ong(h, b["mu"], int(vong * px * 3) + 24, int(cao * px * 3) + 8)
        c = mau[b["khop"][-1]] if b["khop"][:-1] in ("vai", "khuyu") else (168, 172, 186) if b["khop"] == "lung" else (212, 214, 222)
        ra.append(((P - a) @ R.T + m - ng.goc, n @ R.T, c, b["ten"]))
    for ben in "PT":  # nắm đấm đúng cỡ lòng bàn tay của model
        q = kq["tay"][ben]
        t = np.linspace(-1, 1, 15)
        P, n = mat_ong([[y * .033, 0, .032 * np.sqrt(1 - y * y * .98), 0, .030 * np.sqrt(1 - y * y * .98)] for y in t], 2.3, int(.2 * px * 3), int(.07 * px * 3))
        ra.append((P @ kq["B"][:, [2, 1, 0]].T + q["T"] - ng.goc, n @ kq["B"][:, [2, 1, 0]].T, tuple(int(v * .86) for v in mau[ben]), "tay" + ben))
    return ra


def manh_mon(ma, goc, B, px):
    ra = []
    for p in MON[ma]["phan"]:
        T = np.array(p[4])
        P, n = luoi_phan(p, int(2 * np.pi * T[:, 2:].max() * px * 3) + 24, int(np.hypot(*np.diff(T[:, :2], axis=0).T).max() * px * 3) + 6)
        ra.append((P @ B.T + goc, n @ B.T, p[1], p[0]))
    return ra


def luoi_nen(d, o, kho, tam, huong, px, nhan=True):
    """Lưới 0,1 u, đường đậm qua gốc hông."""
    r, u, _ = HUONG[huong]
    x0, y0 = o[0] + kho[0] / 2 - tam @ r * px, o[1] + kho[1] / 2 + tam @ u * px
    for i in range(-20, 21):
        for truc, v0, lo, dai in ((0, x0, o[0], kho[0]), (1, y0, o[1], kho[1])):
            v = v0 + i * .1 * px
            if lo <= v <= lo + dai:
                dd = (v, o[1], v, o[1] + kho[1]) if truc == 0 else (o[0], v, o[0] + kho[0], v)
                d.line(dd, fill="#B9B4C8" if i == 0 else "#DEDAE6", width=2 if i == 0 else 1)
    return lambda p: (x0 + np.dot(p, r) * px, y0 - np.dot(p, u) * px)


MAU_DIEM = {"tay sau": "#D2452B", "tay trước": "#2263C8", "đáy báng": "#1F8A52", "đầu nòng": "#8A3FB8", "tâm món": "#5A5A5A"}


def to_dang(ma):
    px, cao, L, Y0 = 520, 660, 20, 96
    rong = {"truoc": 470, "phai": 740, "trai": 740, "tren": 470}
    cot = [("truoc", "Nhìn trước"), ("phai", "Nhìn ngang, từ bên phải"), ("trai", "Nhìn ngang, từ bên trái"), ("tren", "Nhìn từ trên")]
    o = Image.new("RGB", (L + sum(rong.values()) + 4 * L, Y0 + 2 * (cao + 132)), "#F6F3EC")
    d = ImageDraw.Draw(o)
    d.text((L, 14), f"{MON[ma]['ten']}: dáng cầm cho model 3D (ART-73)", font=F(34, True), fill="#23264A")
    d.text((L, 58), "Hình nộm đúng số đo model Việt trong game, 1 u = chiều cao người. Ô lưới 0,1 u, đường đậm đi qua giữa hai khớp hông. Tay phải màu cam, tay trái màu xanh.", font=F(20), fill="#5A5870")
    for j, luc in enumerate(("cho", "dung")):
        kq = giai(ma, luc)
        manh = manh_nguoi(kq, px) + manh_mon(ma, kq["goc"], kq["B"], px)
        y, x = Y0 + j * (cao + 132), L
        P, T = kq["tay"]["P"], kq["tay"]["T"]
        d.text((L, y), kq["d"]["ten"], font=F(26, True), fill="#23264A")
        d.text((L, y + 36), f"Khuỷu phải {P['khuyu']:.0f} độ, khuỷu trái {T['khuyu']:.0f} độ. Bắp tay phải mở {P['vai']:.0f} độ, bắp tay trái mở {T['vai']:.0f} độ so với phương thẳng đứng. Thân xoay {kq['d']['van']} độ, cả người ngả {kq['d']['nga']} độ.", font=F(20), fill="#5A5870")
        for i, (hg, ten) in enumerate(cot):
            tam = {"truoc": v3(.14 if (ma, luc) == ("rifle", "cho") else 0, -.02, 0), "phai": v3(0, -.02, .38), "trai": v3(0, -.02, .38), "tren": v3(.14 if luc == "cho" else 0, 0, .375)}[hg]
            kho, g = (rong[hg], cao), (x, y + 72)
            x += rong[hg] + L
            d.rectangle((*g, g[0] + kho[0], g[1] + kho[1]), fill="#FFFFFF", outline="#C9C4D6")
            q = luoi_nen(d, g, kho, tam, hg, px)
            im = chup(manh, hg, tam, kho, px)
            o.paste(im, g, im)
            for ben, m in (("P", "#D2452B"), ("T", "#2263C8")):
                t = kq["tay"][ben]
                X = [q(t[k] - kq["ng"].goc) for k in "SET"]
                d.line(X, fill="#FFFFFF", width=6)
                d.line(X, fill=m, width=3)
                for a in X[:2]:
                    d.ellipse((a[0] - 5, a[1] - 5, a[0] + 5, a[1] + 5), fill="#FFFFFF", outline=m, width=3)
            for t, p in kq["diem"].items():
                a = q(p)
                if t != "tâm món" and g[0] < a[0] < g[0] + kho[0] and g[1] < a[1] < g[1] + kho[1]:
                    d.ellipse((a[0] - 8, a[1] - 8, a[0] + 8, a[1] + 8), fill=MAU_DIEM[t], outline="#FFFFFF", width=2)
            d.text((g[0] + 12, g[1] + 8), ten, font=F(20, True), fill="#23264A")
    x = L
    y = o.height - 34
    for t in ("tay sau", "tay trước", "đáy báng", "đầu nòng"):
        d.ellipse((x, y + 4, x + 16, y + 20), fill=MAU_DIEM[t])
        d.text((x + 24, y - 2), t.capitalize(), font=F(20), fill="#23264A")
        x += 160
    d.text((x + 20, y - 2), "Vạch gãy là khớp vai, khuỷu, lòng bàn tay.", font=F(20), fill="#5A5870")
    o.save(H / f"{ma}-dang.png", optimize=True)


def tranh(ma, dai_px):
    """Tranh đã duyệt xoay cho nòng nằm ngang, chĩa phải, dài dai_px. Trả ảnh và hai chỗ nắm trên tranh."""
    m = MON[ma]["ma"]
    moc = json.loads((H.parent / "20-vu-khi/bay-mon/moc.json").read_text("utf8"))[m]
    im = Image.open(H.parent / f"20-vu-khi/bay-mon/{m}.png").convert("RGBA")
    c = np.array(im.size) / 2
    im = im.rotate(-14, Image.BICUBIC, expand=True)
    R = quay("z", 14)[:2, :2]
    q = [R @ (np.array(moc[k]) - c) + np.array(im.size) / 2 for k in ("nam_sau", "nam_truoc")]
    b = im.getbbox(alpha_only=True)
    k = dai_px / (b[2] - b[0])
    im = im.crop(b).resize((dai_px, round((b[3] - b[1]) * k)), Image.LANCZOS).transpose(Image.FLIP_LEFT_RIGHT)
    return im, [(dai_px - (p[0] - b[0]) * k, (p[1] - b[1]) * k) for p in q]


def to_khoi(ma):
    m = MON[ma]
    px = 1200 if ma == "rifle" else 1500
    T = [np.array(p[4]) for p in m["phan"]]
    s0, s1 = min((t[:, 0] - t[:, 2] * (np.ptp(t[:, 0]) < .03) * (np.ptp(t[:, 1]) > .03)).min() for t in T), max((t[:, 0] + t[:, 2] * (np.ptp(t[:, 0]) < .03) * (np.ptp(t[:, 1]) > .03)).max() for t in T)
    dai = s1 - s0
    assert abs(dai - m["dai"]) < .012, (ma, dai)
    A = {"m ngang": (v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)), "m tren": (v3(1, 0, 0), v3(0, 0, -1), v3(0, 1, 0)), "m truoc": (v3(0, 0, 1), v3(0, 1, 0), v3(1, 0, 0))}
    HUONG.update(A)
    W, W2 = int((dai + .12) * px), int(.34 * px)
    ht = {"ngang": .40, "tren": .26}
    im0, nam = tranh(ma, round(dai * px))
    Y = [110, 110 + im0.height + 90]
    Y.append(Y[1] + int(ht["ngang"] * px) + 86)
    o = Image.new("RGB", (60 + W + W2, Y[2] + int(ht["tren"] * px) + 40), "#F6F3EC")
    d = ImageDraw.Draw(o)
    d.text((20, 12), f"{m['ten']}: bản vẽ ba mặt, dài {so(m['dai'])} u (ART-73)", font=F(36, True), fill="#23264A")
    d.text((20, 60), "Lưới 0,1 u. Gốc 0 là lòng bàn tay sau. Số trên hình là khoảng cách dọc nòng tính từ lòng bàn tay sau, u.", font=F(21), fill="#5A5870")
    x0 = 20 + round((.06) * px)
    o.paste(im0, (x0, Y[0]), im0)
    for (x, y), t in zip(nam, ("tay sau", "tay trước")):
        p = (x0 + x, Y[0] + y)
        d.ellipse((p[0] - 9, p[1] - 9, p[0] + 9, p[1] + 9), fill=MAU_DIEM[t], outline="#FFFFFF", width=2)
    d.multiline_text((40 + W, Y[0]), "Tranh đã duyệt, thu\nvề cùng chiều dài.\nHai chấm là chỗ nắm\ntrên tranh, đã dời ở\nbản vẽ bên dưới.", font=F(20), fill="#5A5870", spacing=8)
    B = np.eye(3)
    manh = manh_mon(ma, v3(0, 0, 0), B, px * .8)
    tm = (s0 + s1) / 2
    for ten, g, kho, tam, chu in (("ngang", (20, Y[1]), (W, int(ht["ngang"] * px)), v3(tm, .085, 0), "Mặt ngang"), ("tren", (20, Y[2]), (W, int(ht["tren"] * px)), v3(tm, 0, 0), "Nhìn từ trên"), ("truoc", (40 + W, Y[1]), (W2, int(ht["ngang"] * px)), v3(0, .085, 0), "Nhìn từ trước")):
        d.rectangle((*g, g[0] + kho[0], g[1] + kho[1]), fill="#FFFFFF", outline="#C9C4D6")
        q = luoi_nen(d, g, kho, tam, "m " + ten, px)
        im = chup(manh, "m " + ten, tam, kho, px)
        o.paste(im, g, im)
        d.text((g[0] + 10, g[1] - 32), chu, font=F(21, True), fill="#23264A")
        if ten == "truoc":
            rong = 2 * max(t[:, 3].max() for t in T)
            a, b = q(v3(0, -.10, -rong / 2)), q(v3(0, -.10, rong / 2))
            d.line((a, b), fill="#23264A", width=2)
            d.text(((a[0] + b[0]) / 2, a[1] + 4), f"dày nhất {so(rong, 3)}", font=F(20), fill="#23264A", anchor="ma")
            continue
        for t, k in (("tay sau", "tay_sau"), ("tay trước", "tay_truoc"), ("đáy báng", "bang"), ("đầu nòng", "nong")):
            p = q(v3(*m[k], 0))
            d.ellipse((p[0] - 9, p[1] - 9, p[0] + 9, p[1] + 9), fill=MAU_DIEM[t], outline="#FFFFFF", width=2)
            if ten == "ngang":
                v = g[1] + kho[1] - 8
                d.line((p[0], p[1] + 10, p[0], v - 24), fill=MAU_DIEM[t], width=2)
                d.text((p[0], v), f"{t} {so(m[k][0], 3)}", font=F(19, True), fill=MAU_DIEM[t], anchor="ms", stroke_width=4, stroke_fill="#FFFFFF")
    o.save(H / f"{ma}-khoi.png", optimize=True)
    return dai


def viet_so(tat):
    """Bảng số cho Tech Lead và bản máy đọc."""
    cot = lambda p, n=3: " / ".join(so(v, n) for v in p)
    js, md = {}, []
    for ma, m in MON.items():
        js[ma] = dict(ten=m["ten"], dai=m["dai"], truc_mon="s dọc nòng ra trước, h lên, w sang trái người, gốc ở chỗ nắm tay sau (s=0, h=0), lòng bàn tay ở h=tay_sau[1]", tay_sau=m["tay_sau"], tay_truoc=m["tay_truoc"], day_bang=m["bang"], dau_nong=m["nong"],
                      khoi=[dict(ten=p[0], mau="#%02X%02X%02X" % p[1], vuong=p[2], w=p[3], tram_s_h_nuacao_nuaday=[[round(float(v), 4) for v in q] for q in p[4]]) for p in m["phan"]], dang={})
        md.append(f"\n## {m['ten']}, dài {so(m['dai'])} u\n\n| Điểm trên món | s, dọc nòng (u) | h, lên (u) |\n|---|---|---|")
        md += [f"| {t} | {so(m[k][0], 3)} | {so(m[k][1], 3)} |" for t, k in (("Lòng bàn tay sau", "tay_sau"), ("Lòng bàn tay trước", "tay_truoc"), ("Đáy báng, giữa đệm", "bang"), ("Đầu nòng, chỗ tia ra", "nong"))]
        md.append("\n| Số, trục người x / y / z (u) | Lúc chờ | Lúc dùng |\n|---|---|---|")
        kq = {l: tat[ma, l] for l in ("cho", "dung")}
        hang = lambda t, f: md.append(f"| {t} | {f(kq['cho'])} | {f(kq['dung'])} |")
        for t in ("tay sau", "tay trước", "đáy báng", "đầu nòng", "tâm món"):
            hang({"đáy báng": "Đáy báng" + (" (lúc dùng là chỗ tì vai)" if ma == "rifle" else "")}.get(t, t.capitalize()), lambda k: cot(k["diem"][t]))
        for ben, t in (("P", "phải"), ("T", "trái")):
            hang(f"Khớp vai {t}", lambda k: cot(k["tay"][ben]["S"] - k["ng"].goc))
            hang(f"Khớp khuỷu {t}", lambda k: cot(k["tay"][ben]["E"] - k["ng"].goc))
        hang("Hướng nòng: chúc / lệch sang trái (độ)", lambda k: f"{k['d']['huong'][0]} / {k['d']['huong'][1]}")
        hang("Góc khuỷu phải / trái (độ)", lambda k: f"{k['tay']['P']['khuyu']:.0f} / {k['tay']['T']['khuyu']:.0f}")
        hang("Bắp tay phải / trái mở so với phương đứng (độ)", lambda k: f"{k['tay']['P']['vai']:.0f} / {k['tay']['T']['vai']:.0f}")
        hang("Vai tới lòng bàn tay, phải / trái (tối đa 0,366 u)", lambda k: f"{so(k['tay']['P']['dx'], 3)} / {so(k['tay']['T']['dx'], 3)}")
        hang("Thân xoay, vai trái ra trước (`than.rotation.y`, độ)", lambda k: f"-{k['d']['van']}")
        hang("Cả người ngả tới (`nga`, độ, âm là ngả sau)", lambda k: f"{k['d']['nga']}")
        hang("Đầu: lệch khỏi hướng ngắm về phải / nghiêng sang phải / cúi (độ)", lambda k: "{} / {} / {}".format(*k["d"]["dau"]))
        for l, k in kq.items():
            js[ma]["dang"][l] = dict(ten=k["d"]["ten"], than_xoay=-k["d"]["van"], nga=k["d"]["nga"], dau=k["d"]["dau"], nong_chuc_lech=k["d"]["huong"], diem={t: [round(float(v), 4) for v in p] for t, p in k["diem"].items()},
                                     khop={f"{t}{b}": [round(float(v), 4) for v in k["tay"][b][c] - k["ng"].goc] for b in "PT" for t, c in (("vai", "S"), ("khuyu", "E"))}, khuyu_do={b: round(float(k["tay"][b]["khuyu"]), 1) for b in "PT"})
    (H / "dang-cam.json").write_text(json.dumps(js, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    return "\n".join(md)


DAU = """# Dáng cầm vũ khí cho model 3D (ART-73, GD-122)

Trạng thái: chờ Art Lead duyệt. File này do `art/C/23-dang-cam/dang_cam.py` ghi, đừng sửa tay. Hình: `rifle-dang.png`, `rifle-khoi.png`, `tether-dang.png`, `tether-khoi.png` cùng thư mục. Bản máy đọc: `dang-cam.json`, có đủ khối của từng món để dựng thẳng.

## Đọc số thế nào

- Số đo người lấy từ `src/nhan-vat/so-do.mjs`, bộ `viet-ngoai`. **1 u ở đây là chiều cao model, chưa nhân `bu`.** Gắn món vào trong cây khớp thì nó tự to theo người.
- **Trục người** là khớp `xoay`: gốc ở giữa hai khớp hông, x dương về bên trái người, y lên, z ra hướng ngắm. Tay phải là tay sau.
- **Trục món:** gốc ở tay cầm sau, s dọc nòng ra trước, h lên.
- Góc khuỷu 180 độ là tay duỗi thẳng.

## Tay có với tới không

Tay Việt từ khớp vai tới lòng bàn tay dài 0,366 u, hai khớp vai cách nhau 0,313 u, nên tay trái mất phần lớn tầm với chỉ để vòng qua ngực. Hai chỗ nắm trên tranh ở ngoài tầm, đã dời về gần báng:

| Món | Cách đáy báng, trên tranh thu về cỡ mới (u): tay sau / tay trước | Đã dời (u): tay sau / tay trước |
|---|---|---|
| Plasma Rifle | 0,234 / 0,429 | 0,155 / 0,275 |
| Plasma Tether | 0,150 / 0,363 | 0,115 / 0,245 |

- Rifle: báng ngắn lại, nòng dài thêm cho đủ 0,95 u. **Tay trước đổi chỗ với bình plasma**, giờ tay trước nằm sau bình.
- Tether: báng ngắn lại, tay cầm trước lùi về giữa thân, tì vai hẹp hơn để lọt nách.
"""
CUOI = """

## Đã kiểm

| Kiểm | Kết quả |
|---|---|
| Lòng bàn tay tới chỗ nắm | 0 u ở cả bốn dáng (IK hai khớp, khớp vai không phải dời) |
| Khuỷu | Bốn dáng từ 87 tới 152 độ, khuỷu luôn thấp hơn vai |
| Khuỷu phải cách mặt thân, lúc dùng | Rifle 0,056 u, Tether 0,113 u |
| Báng ép vào ngực, vai | Rifle 0,022 u, Tether 0,024 u, coi như đồ mềm bị ép |
| Bắp tay trái lấn vào ngực | Rifle 0,044 u, Tether 0,059 u. Tay buông thẳng đã lấn sẵn 0,023 u |
| Khung xương Niamh, cùng hai chỗ nắm | Với tới. Khuỷu trái lúc dùng: Rifle 163 độ, hơi thẳng, Tether 133 độ |

## Lưu ý khi dựng

- Khuỷu trái của Rifle thấp hơn thân súng nhưng lệch sang trái 0,14 u, không nằm thẳng dưới súng. Vai rộng nên không đưa vào thẳng được.
- Rifle lúc dùng: mũ nghiêng 16 độ cho mép phải chạm mép trong ống ngắm. Dáng hiện chưa có góc nghiêng đầu này, cần thêm trục z cho khớp `dau`.
- Số của Niamh chưa có bảng riêng, tờ này chỉ vẽ Việt.
- Đường may, đinh, đèn, đệm má trên thân: lấy theo tranh, khối ở đây chỉ giữ hình và cỡ.
"""

if __name__ == "__main__":
    # tự kiểm: IK trả đúng chiều dài xương và đúng chỗ nắm
    TAT = {}
    for ma in MON:
        for luc in ("cho", "dung"):
            kq = TAT[ma, luc] = giai(ma, luc)
            for b, t in (("P", "tay sau"), ("T", "tay trước")):
                q = kq["tay"][b]
                assert q["thieu"] == 0 and np.allclose(q["T"] - kq["ng"].goc, kq["diem"][t], atol=1e-6), (ma, luc, t, "không với tới")
                assert abs(np.linalg.norm(q["E"] - q["S"]) - kq["ng"].L1) < 1e-6 and abs(np.linalg.norm(q["T"] - q["E"]) - kq["ng"].L2) < 1e-6
                assert np.allclose(q["R2"] @ (kq["ng"].long * v3(1 if b == "P" else -1, 1, 1) - q["E0"]), q["T"] - q["E"], atol=1e-6)
                assert 75 <= q["khuyu"] <= 153 and q["E"][1] < q["S"][1], (ma, luc, b, q["khuyu"])
            P, T = kq["tay"]["P"], kq["tay"]["T"]
            print(ma, luc, "khuỷu", P["khuyu"].round(), T["khuyu"].round(), "vai", P["vai"].round(), T["vai"].round(), "| đâm", dam(kq, ma))
    bang = viet_so(TAT)
    (GOC / "projects/game-moi/ban-giao/art/dang-cam.md").write_text(DAU + bang + CUOI, "utf8", newline="\n")
    for ma in [a for a in sys.argv[1:] if a in MON] or list(MON):
        to_dang(ma)
        print(ma, "dài", round(to_khoi(ma), 3))
