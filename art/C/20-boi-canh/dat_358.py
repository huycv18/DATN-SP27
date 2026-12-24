"""ART-68: đặt hình cho VG3, VG5, VG8. Bảng riêng dat-vung-358.json để không tranh file với phiên khác.
python -B -X utf8 dat_358.py VG3           tự xếp tấm nền L3 kín vùng, đặt cụm, ghi bảng
python -B -X utf8 dat_358.py ghep VG3      đưa vào file cảnh và kho món (đang giữ khóa xuất mới chạy)
python -B -X utf8 dat_358.py bang VG3      ghi mục của vùng vào dat-hinh-ngoai-troi.md
Tấm nền xếp so le từ xa về gần, tấm gần đè mép tấm xa. Một hình lặp lại thì lật, và hai lần dùng cách nhau xa nhất có thể."""
import json, sys
import numpy as np
import dat_vung as V
V.BANGD = V.D / "dat-vung-358.json"
man, nguoc = V.man, V.nguoc


def lot(ma, be=46.05):
    """Bãi xác L4 lát kín phần nhìn thấy, hình lật xen kẽ cho liền mép."""
    m, den, tam, _, _ = V.vung(ma); ys, xs = np.where(m); q = np.array([den(xs.min(), ys.min()), den(xs.max(), ys.max())]) - tam
    f = V.TROI["L4"]; a, b = q[0] * f - (11, 6.5), q[1] * f + (11, 6.5); h = be * 1080 / 1920; n = [int(np.ceil(v)) for v in ((b[0] - a[0]) / (be - .15), (b[1] - a[1]) / (h - .15))]; c = (a + b) / 2
    return [["xac-lat" if i % 2 else "xac", "L4", *nguoc(*(tam + c + ((i - (n[0] - 1) / 2) * (be - .15), (j - (n[1] - 1) / 2) * (h - .15)))), be, 0] for j in range(n[1]) for i in range(n[0])]


def nen(ma, hinh, buoc, hat=1, ho=None, xe=2., lop="L3"):
    """Lưới so le tấm nền L3 phủ phần nhìn thấy. hinh: [(tên, bề ngang u, các chiều được dùng)], buoc: (ngang, dọc) u, ho: (x, z, bán kính) để trống."""
    m, den, tam, _, _ = V.vung(ma); g = np.random.default_rng(hat); f = V.TROI[lop]; ys, xs = np.where(m); k = slice(None, None, 199)
    cam = np.array([den(x, y) for x, y in zip(xs[k], ys[k])]); thay = f * (cam - tam); lo, hi = thay.min(0) - (10, 6), thay.max(0) + (10, 6); dat = []; tam_ho = f * (np.array(man(*ho[:2])) - tam) if ho else None
    for j, v in enumerate(np.arange(lo[1], hi[1] + buoc[1] * .6, buoc[1])):
        for u in np.arange(lo[0] + (j % 2) * buoc[0] / 2, hi[0] + buoc[0] * .6, buoc[0]):
            p = np.array((u, v)) + g.uniform(-xe, xe, 2) * (1, .5); d = np.abs(thay - p)
            if not ((d[:, 0] < 10 + buoc[0] * .45) & (d[:, 1] < 6 + buoc[1] * .5)).any() or (ho and np.hypot(*(p - tam_ho)) < ho[2]): continue      # không khung nào thấy
            def xa(t, lat): return min([np.hypot(*(p - o)) * (1.6 if l != lat else 1) for o, s, l in dat if s == t] or [999])
            t, lat = max(((t, l) for t, _, ls in hinh for l in ls), key=lambda v: xa(*v) + g.uniform(0, 4)); dat.append((p, t, lat))
    be = {t: b for t, b, _ in hinh}; return [[t, lop, *nguoc(*(tam + p)), be[t], lat] for p, t, lat in dat]


def cum(ma, ds, lop="L2"):
    """Cụm đặt tay: (tên, x, z, bề ngang, lật), x z là chỗ camera nhìn thẳng vào cụm."""
    _, _, tam, _, _ = V.vung(ma); return [[t, lop, *nguoc(*(tam + V.TROI[lop] * (np.array(man(x, z)) - tam))), be, lat] for t, x, z, be, lat in ds]


def ghi(ma, khung, mon):
    b = json.loads(V.BANGD.read_text("utf8")) if V.BANGD.exists() else {}; b[ma] = dict(vung=ma, khung=khung, mon=[[t, l, round(float(x), 2), round(float(z), 2), be, lat] for t, l, x, z, be, lat in mon]); V.ghi_bang(b); print(ma, {l: sum(v[1] == l for v in mon) for l in ("L4", "L3", "L2")}, "món kho:", sorted({v[0] + "-l" * v[5] for v in mon}))


def cho_trong(ma, xa_vat=3.):
    """Chỗ đặt cụm được: không nằm dưới thân tàu hay đá, cách điểm sinh. In lưới để chọn tay."""
    m, den, tam, sl, _ = V.vung(ma); ys, xs = np.where(m); vt = V.vat_the(); ra = []
    for k in np.random.default_rng(4).permutation(len(ys))[:5000]:
        q = np.array(den(xs[k], ys[k])); x, z = nguoc(*q)
        if any(np.hypot(*(q - o)) < 9 for *_, o in ra) or any(np.hypot(*((q - np.array(s[1:])) / (7.7, 6.2))) < 1 for s in sl) or V.che_boi(vt, x, z) < xa_vat: continue
        ra.append((round(float(x)), round(float(z)), q))
    return [(x, z) for x, z, _ in ra]


def nhuom():
    """Tấm vỏ mượn của VG1, VG2 đổi sang chàm cho hợp VG5: rút bớt cam và hồng, ngả xanh. Ghi vung/cat/vg5-nen-*.png."""
    from PIL import Image
    for a, b in (("vg1-nen-phang", "vg5-nen-phang"), ("vg2-nen-cao-bac", "vg5-nen-cao")):
        im = Image.open(V.D / "vung/cat" / f"{a}.png").convert("RGBA"); im.thumbnail((1200, 1200)); v = np.asarray(im).astype("float32"); x = v[..., :3].mean(2, keepdims=True); v[..., :3] = np.clip((x + (v[..., :3] - x) * .45) * (.80, .82, 1.06), 0, 255); Image.fromarray(v.astype("uint8")).save(V.D / "vung/cat" / f"{b}.png")


# Món lớn mỗi vùng dùng một lần, lần hai phải lật (luật 6). Cụm ghi sau tấm nền nên nằm trên.
def vg3():
    m = "VG3"; mon = lot(m) + nen(m, [("vg3-nen-vo", 34, (0, 1)), ("vg1-nen-phang", 36, (0, 1))], (28.5, 14.2), hat=5) + nen(m, [("vg3-nen-vo", 27, (0, 1)), ("vg1-nen-phang", 29, (0, 1))], (29.5, 13), hat=5, lop="L2")
    mon += cum(m, [("vg3-cum-dinh", 234, 109, 18, 0), ("vg3-cum-dinh", 296, 117, 17, 1), ("vg3-lat-cat-a", 224, 173, 13, 0), ("vg3-lat-cat-a", 265, 123, 12.5, 1), ("vg3-lat-cat-b", 245, 146, 13, 0), ("vg3-lat-cat-b", 191, 155, 12.5, 1)])
    ghi(m, [[234, 109, 232.6, 110.4], [224, 173, 226, 171], [245, 146, 244, 147]], mon)


def vg5():
    m, ho = "VG5", (372, 10, 15); mon = lot(m) + cum(m, [("vg5-vet-rach", 374, 8, 56, 0)], "L4") + nen(m, [("vg5-vet-rach", 38, (0, 1)), ("vg5-mep-rach", 35, (0, 1)), ("vg6-suon-da", 40, (0, 1))], (27.5, 12.5), hat=3, ho=ho) + cum(m, [("vg5-bo-da", 372, 34, 44, 0)], "L3")
    mon += nen(m, [("vg5-vet-rach", 30, (0, 1)), ("vg5-nen-phang", 29, (0,)), ("vg5-nen-cao", 29, (0,))], (28, 13), hat=3, ho=(372, 10, 38), lop="L2")
    mon += cum(m, [("vg5-mep-rach", 339, 39, 15, 0), ("vg5-mep-rach", 414, 23, 16, 1), ("vg5-bo-da", 361, 95, 22, 0), ("vg5-bo-da", 335, -24, 22, 1)])
    ghi(m, [[372, 10, 370.6, 11.4], [339, 39, 340, 41], [414, 23, 413, 25]], mon)


def vg8():
    m = "VG8"; mon = lot(m) + nen(m, [("vg8-nen-bang", 38, (0, 1)), ("vg6-suon-da", 40, (0, 1))], (30, 12), hat=2) + nen(m, [("vg8-nen-bang", 28, (0, 1)), ("vg6-suon-da", 30, (0, 1))], (26, 11.5), hat=1, lop="L2")
    mon += cum(m, [("vg8-re-cap", 391, -74, 13, 0), ("vg8-re-cap", 423, -50, 13, 1), ("vg8-cot-bang", 437, -65, 15, 0), ("vg8-cot-bang", 371, -99, 15, 1), ("vg8-cum-dinh", 376, -32, 18, 0)])
    ghi(m, [[391, -74, 389.6, -72.6], [371, -99, 373, -100], [437, -65, 436, -63]], mon)


RONG = {"vg1-nen-phang": 900, "vg1-nen-phang-l": 900, "vg3-nen-vo": 1000, "vg3-nen-vo-l": 900, "vg3-cum-dinh": 1100, "vg3-lat-cat-a": 900, "vg3-lat-cat-b": 900, "vg3-cum-dinh-l": 800, "vg3-lat-cat-a-l": 700, "vg3-lat-cat-b-l": 700, "vg5-bo-da-l": 1000, "vg5-vet-rach": 1200, "vg5-vet-rach-l": 900, "vg5-mep-rach": 1000, "vg5-mep-rach-l": 1000, "vg5-nen-phang": 900, "vg5-nen-cao": 900, "vg5-bo-da": 1400, "vg8-nen-bang": 1200, "vg8-nen-bang-l": 1200, "vg8-cum-dinh": 1100, "vg8-re-cap": 900, "vg8-re-cap-l": 900, "vg8-cot-bang": 1000, "vg8-cot-bang-l": 1000, "vg6-suon-da": 1200, "vg6-suon-da-l": 1200}      # px bề ngang trong kho, món riêng của ba vùng này


def kho(ma):
    """Ghi trước món riêng ở đúng cỡ. Chỉ ghi khi đổi tranh hoặc đổi cỡ."""
    import ghep_vung as G, tempfile, pathlib; from PIL import Image; so = V.D / "vung/kho-358.json"; cu = json.loads(so.read_text()) if so.exists() else {}
    for m in sorted({t + "-l" * lat for t, *_, lat in json.loads(V.BANGD.read_text("utf8"))[ma]["mon"]} & set(RONG)):
        goc = V.D / "vung/cat" / f"{m.removesuffix('-l')}.png"; dau = [RONG[m], goc.stat().st_mtime]; f = G.CANH / "mon" / f"{m}.pcraft"
        if cu.get(m) == dau and f.exists(): continue
        im = Image.open(goc).convert("RGBA"); im = im.transpose(Image.FLIP_LEFT_RIGHT) if m.endswith("-l") else im; w = min(RONG[m], im.width)
        with tempfile.TemporaryDirectory() as t: p = pathlib.Path(t) / f"{m}.png"; im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(p); f.unlink(missing_ok=True); G.chay("convert", p, f)
        cu[m] = dau; so.write_text(json.dumps(cu, indent=1)); print("kho:", m, w)


def ghep(ma):
    """Chạy ghep_vung.py, nhưng món kho chưa đổi tranh thì giữ nguyên từng byte: xuat.mjs đặt tên webp theo mã băm file và xóa bản cũ."""
    kho(ma); import ghep_vung as G; cu = {f.name: f.read_bytes() for f in (G.CANH / "mon").glob("*.pcraft") if f.stat().st_mtime > (V.D / "vung/cat" / f"{f.stem.removesuffix('-l')}.png").stat().st_mtime}; that = G.chay
    G.chay = lambda *l: l[2].write_bytes(cu[l[2].name]) if l[0] == "convert" and l[2].name in cu else that(*l)
    G.main(ma)


if __name__ == "__main__":
    if sys.argv[1] == "trong": print(cho_trong(sys.argv[2]))
    elif sys.argv[1] == "ghep": ghep(sys.argv[2])
    elif sys.argv[1] == "bang": import bang_dat; bang_dat.BANGD = V.BANGD; bang_dat.ghi(sys.argv[2])
    else: globals()[sys.argv[1].lower()]()
