"""ART-66: file vẽ nhiều lớp mở được bằng PhotoCraft và Photoshop. Chỉ dùng numpy, scipy, Pillow.

    from file_ve import ghi, kiem, thu, tach, ghep
    ghi("vat-pham/SLV-111-hom-seed", (1024, 1024), cay)      # ra art/C/19-file-ve/vat-pham/SLV-111-hom-seed.psd và .pcraft
    kiem("vat-pham/SLV-111-hom-seed", goc)                   # PhotoCraft gộp lại rồi so với ảnh gốc, in số

    cay = tach(anh, [("Mắt", [đa giác...], {}), ("Vây trái", [...], {}), ("Thân", None, {})])      # tự tách nét, bóng, sáng, màu phẳng, xem tach()

`cay` xếp từ TRÊN xuống, mỗi mục là dict:
    nhóm: ten, con=[...]            lớp: ten, anh (PIL RGBA hoặc L), x, y
    thêm được: hoa_tron ("Normal", "Multiply", "Screen", "Overlay", "Linear Dodge"), hien (mặc định True), khoa (False),
    duc (0 tới 1), noi (tên chung: các mục cùng tên được liên kết, dời một là dời cả), kep (True: kẹp vào lớp ngay dưới, chỉ hiện trong phần đục của lớp đó, dùng cho Bóng và Sáng)
Nhóm để Normal là nhóm kín: Multiply bên trong chỉ ăn vào bộ phận đó.

python -B -X utf8 file_ve.py     -> tự kiểm"""
import hashlib, io, json, struct, subprocess, tempfile
from pathlib import Path
from types import SimpleNamespace
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

RA = Path(__file__).resolve().parents[2] / "C/19-file-ve"; SO = RA / ".da-ghi.json"
CLI = Path.home() / "AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe"
TRON = {"Normal": b"norm", "Multiply": b"mul ", "Screen": b"scrn", "Overlay": b"over", "Linear Dodge": b"lddg", "Pass Through": b"pass"}
u8, u16, i16, u32, i32 = (lambda f: lambda *v: struct.pack(">" + f * len(v), *v))("B"), *[(lambda f: lambda *v: struct.pack(">" + f * len(v), *v))(f) for f in "HhIi"]
chan = lambda b, k: b + bytes(-len(b) % k)


def nen(kenh):
    """Nén một kênh theo PackBits từng hàng (libtiff làm), trả (bảng độ dài hàng, dữ liệu)."""
    b = io.BytesIO(); Image.fromarray(kenh).save(b, "TIFF", compression="packbits", tiffinfo={278: 1}); d = b.getvalue(); b.seek(0)
    t = Image.open(b).tag_v2; dau, dai = t[273], t[279]
    return u16(*dai), b"".join(d[o:o + n] for o, n in zip(dau, dai))


def muc(ten, hop, kenh, tron, hien=True, khoa=False, duc=1., kep=False, nhom=None):
    """Một bản ghi lớp và dữ liệu kênh của nó. nhom: 1 là đầu nhóm, 3 là cuối nhóm."""
    du = [(m, u16(1) + b"".join(nen(k))) if k.size else (m, u16(0)) for m, k in kenh]; ma = ten.encode("utf-16-be"); la = ten.encode("ascii", "replace")[:255]
    them = [(b"luni", chan(u32(len(ma) // 2) + ma, 4)), (b"lspf", u32(0x80000007 if khoa else 0))]
    if nhom: them.append((b"lsct", u32(nhom) + (b"8BIM" + TRON[tron] if nhom == 1 else b"")))
    phu = u32(0) + u32(0) + chan(u8(len(la)) + la, 4) + b"".join(b"8BIM" + k + u32(len(v)) + v for k, v in them)
    o = i32(hop[1], hop[0], hop[3], hop[2]) + u16(4) + b"".join(i16(m) + u32(len(v)) for m, v in du)
    o += b"8BIM" + (b"norm" if nhom == 3 else TRON[tron]) + u8(round(duc * 255), int(kep), (0 if hien else 2) | (24 if nhom else 8), 0) + u32(len(phu)) + phu
    return o, b"".join(v for _, v in du)


RONG = [(m, np.zeros((0, 0), "uint8")) for m in (-1, 0, 1, 2)]


def trai(cay, w, h):
    """Trải cây thành bản ghi PSD, từ dưới lên."""
    ra, day = [], None
    for m in reversed(cay):
        c = dict(hien=m.get("hien", True), khoa=m.get("khoa", False), duc=m.get("duc", 1.)); tron = m.get("hoa_tron", "Normal"); assert m["ten"].strip() and tron in TRON, m["ten"]
        if "con" in m: ra += [(*muc("</Layer group>", (0, 0, 0, 0), RONG, "Normal", nhom=3), None), *trai(m["con"], w, h), (*muc(m["ten"], (0, 0, 0, 0), RONG, tron, nhom=1, **c), m.get("noi"))]; continue
        a = m["anh"].convert("RGBA"); x, y = m.get("x", 0), m.get("y", 0)
        if m.get("kep") and day: q = (max(day[0] - x, 0), max(day[1] - y, 0), min(day[2] - x, a.width), min(day[3] - y, a.height)); a, x, y = (a.crop(q), x + q[0], y + q[1]) if q[0] < q[2] and q[1] < q[3] else (Image.new("RGBA", (1, 1)), day[0], day[1])      # ngoài khung lớp nền thì không bao giờ hiện, cắt đi cho nhẹ bộ nhớ
        b = a.getchannel("A").getbbox() or (0, 0, 1, 1); a = np.asarray(a.crop(b)); x, y = x + b[0], y + b[1]
        assert x >= 0 and y >= 0 and x + a.shape[1] <= w and y + a.shape[0] <= h, f"Lớp {m['ten']} tràn khổ {w} x {h}"
        if not m.get("kep"): day = (x, y, x + a.shape[1], y + a.shape[0])
        ra.append(muc(m["ten"], (x, y, x + a.shape[1], y + a.shape[0]), [(-1, a[..., 3].copy()), *[(i, a[..., i].copy()) for i in range(3)]], tron, kep=m.get("kep", False), **c) + (m.get("noi"),))
    return ra


def psd(duong, co, cay, phang=None):
    """Ghi file .psd. phang: ảnh gộp sẵn để phần mềm khác xem nhanh."""
    w, h = co; ra = trai(cay, w, h); than = i16(-len(ra)) + b"".join(r[0] for r in ra) + b"".join(r[1] for r in ra); than = chan(than, 4)
    ma = sorted({r[2] for r in ra} - {None}); lk = u16(*[ma.index(r[2]) + 1 if r[2] else 0 for r in ra]); lk = b"8BIM" + u16(1026, 0) + u32(len(lk)) + lk      # tài nguyên 1026: số nhóm liên kết của từng bản ghi lớp
    p = np.asarray((phang or Image.new("RGBA", co)).convert("RGBA")); k = [nen(p[..., i].copy()) for i in range(4)]
    Path(duong).write_bytes(b"8BPS" + u16(1) + bytes(6) + u16(4) + u32(h, w) + u16(8, 3) + u32(0) + u32(len(lk)) + lk + u32(len(than) + 8) + u32(len(than)) + than + u32(0) + u16(1) + b"".join(a for a, _ in k) + b"".join(b for _, b in k))


def cli(*lenh):
    r = subprocess.run([str(CLI), *map(str, lenh)], capture_output=True, text=True, encoding="utf8")
    if r.returncode: raise RuntimeError(f"photocraft-cli {lenh[0]}: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def gop(file, *lenh):
    """Ảnh gộp do PhotoCraft làm. lenh: các cặp (mã lệnh, tham số) chạy trước khi gộp, file không đổi."""
    with tempfile.TemporaryDirectory() as t:
        ra = Path(t) / "gop.png"; cli("run", file, *[v for c, p in lenh for v in ("--cmd", c, "--params", json.dumps(p))], "--out", ra) if lenh else cli("convert", file, ra)
        return Image.open(ra).convert("RGBA").copy()


def thu(file, *viec):
    """Làm thử thao tác của họa sĩ bằng PhotoCraft trên bản tạm, trả ảnh gộp. Lớp gọi theo đường dẫn "Vây trái/Màu phẳng".
    ("tat", lớp)   ("hien", lớp)   ("doi", lớp, dx, dy)   ("mau", lớp, (x, y), "#rrggbb") là đổ xô màu tại một điểm của lớp"""
    ma = {}
    def di(ds, cha=""):
        for l in ds: ma.setdefault(cha + l["name"], l["id"]); di(l.get("children", []), cha + l["name"] + "/")
    di(json.loads(cli("info", file))["layers"]); lenh = []
    for v, l, *q in viec:
        i = ma[l]
        if v in ("tat", "hien"): lenh.append(("layer.setProps", {"layer": i, "visible": v == "hien"}))
        elif v == "doi": lenh.append(("layer.translate", {"layer": i, "dx": q[0], "dy": q[1]}))
        elif v == "mau": lenh += [("layer.select", {"layer": i}), ("paint.bucket", {"x": q[0][0], "y": q[0][1], "color": q[1], "tolerance": 8})]
        else: raise ValueError(v)
    return gop(file, *lenh)


bam = lambda f: hashlib.sha256(Path(f).read_bytes()).hexdigest()


def ghi(ten, co, cay):
    """Ghi art/C/19-file-ve/<ten>.psd và .pcraft. File đã sửa tay sau lần ghi trước thì dừng, không đè.
    PhotoCraft hỏi lại khi file cần quá 355 MB bộ nhớ: chia nhỏ lớp phủ kín khổ, đừng để lớp chữ và dấu rải khắp khổ."""
    f = RA / f"{ten}.psd"; g = f.with_suffix(".pcraft"); so = json.loads(SO.read_text("utf8")) if SO.exists() else {}
    for p in (f, g):
        if p.exists() and bam(p) != so.get(p.relative_to(RA).as_posix()): raise SystemExit(f"{p.name} đã sửa tay sau lần ghi trước, không ghi đè. Muốn dựng lại thì đổi tên file đó trước.")
    f.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t:      # dựng xong ở thư mục tạm mới chép sang, để không bao giờ để lại file dở
        a, b = Path(t) / "a.psd", Path(t) / "a.pcraft"; psd(a, co, cay); psd(a, co, cay, gop(a)); cli("convert", a, b)
        so = json.loads(SO.read_text("utf8")) if SO.exists() else {}      # đọc lại vì phiên khác có thể vừa ghi
        for s, d in ((a, f), (b, g)): d.write_bytes(s.read_bytes()); so[d.relative_to(RA).as_posix()] = bam(d)
        SO.write_text(json.dumps(so, indent=1, ensure_ascii=False, sort_keys=True), "utf8")
    print(f"Đã ghi {f.relative_to(RA)} {f.stat().st_size / 1e6:.1f} MB, .pcraft {g.stat().st_size / 1e6:.1f} MB"); return f


def lech(a, b):
    """Độ lệch hai ảnh RGBA, đã nhân độ đục, theo mức màu 0 tới 255 từng điểm."""
    a, b = [np.asarray(v.convert("RGBA")).astype(float) for v in (a, b)]; a[..., :3] *= a[..., 3:] / 255; b[..., :3] *= b[..., 3:] / 255
    return np.abs(a - b).max(2)


def kiem(ten, goc):
    """PhotoCraft gộp .psd và .pcraft rồi so với ảnh gốc cùng khổ. Trả ảnh gộp."""
    for d in (".psd", ".pcraft"):
        ra = gop(RA / f"{ten}{d}"); l = lech(ra, goc); print(f"  {ten.split('/')[-1]}{d}: lệch lớn nhất {l.max():.0f} mức, trung bình {l.mean():.3f}, {(l > 6).mean() * 100:.2f}% điểm lệch quá 6")
    return ra


# ---- Tách hình phẳng thành bộ phận, mỗi bộ phận có Nét, Chi tiết, Sáng, Bóng, Màu phẳng. Cách làm theo tach_lop.py của feature/artist, viết lại bằng scipy ----
def dia(r): y, x = np.mgrid[-r:r + 1, -r:r + 1]; return np.hypot(x, y) <= r + .3
def xa(m): return nd.distance_transform_edt(m)      # cách mép gần nhất, chỉ tính bên trong m
def lop(rgb, al): return Image.fromarray(np.dstack([np.broadcast_to(rgb, al.shape + (3,)), al * 255]).clip(0, 255).round().astype("uint8"))


def khung(m, le):
    """Lát cắt vừa khung của mặt nạ, nới thêm lề. Làm trên khung nhỏ cho nhanh."""
    y, x = [np.flatnonzero(m.any(k)) for k in (1, 0)]; return np.s_[max(y[0] - le, 0):y[-1] + le + 1, max(x[0] - le, 0):x[-1] + le + 1]


def to(rgb, sach, can):
    """Vẽ tiếp màu vào vùng `can` theo điểm sạch quanh đó, thêm hạt giấy cùng độ thô. Điểm sạch giữ nguyên."""
    if not can.any(): return np.zeros_like(rgb)
    o = khung(can, 30)
    if can.size > 1.5 * can[o].size and sach[o].any(): ra = np.zeros_like(rgb); ra[o] = to(rgb[o], sach[o], can[o]); return ra
    _, (i, j) = nd.distance_transform_edt(~sach, return_indices=True); w = sach.astype(float); G = lambda a, r: nd.gaussian_filter(a, (r, r, 0)); W = lambda r: nd.gaussian_filter(w, r)[..., None]
    gan = G(rgb[i, j], 5); tb = G(rgb * w[..., None], 2.5) / np.maximum(W(2.5), 1e-4); q = np.clip(W(2.5) / .08, 0, 1); ra = tb * q + gan * (1 - q)
    y, x = np.nonzero(sach & (nd.uniform_filter(w, 7) > .95))
    if len(y) > 50: hat = (rgb - G(rgb, 1.5))[y, x].clip(-10, 10); ra = ra + hat[np.random.default_rng(0).integers(0, len(y), sach.shape)]
    return np.where(sach[..., None], rgb, ra) * can[..., None]


def khoanh(ti, hinh, bp, muc):
    """Số thứ tự bộ phận của từng điểm, 1 là trên cùng. Đường khoanh tay chỉ cần đúng trong vài px: có nét gần đó thì mép tự hít vào giữa nét."""
    tho = np.full(hinh.shape, next((i for i, b in enumerate(bp, 1) if b[1] is None), 0), "i4")
    for i, (_, ds, _) in reversed(list(enumerate(bp, 1))):
        if ds is None: continue
        m = Image.fromarray(tho); d = ImageDraw.Draw(m); [d.polygon([tuple(p) for p in q], fill=i) for q in ds]; tho = np.array(m)
    if all(b[1] is not None for b in bp) and (tho == 0).any() and tho.any(): _, (i, j) = nd.distance_transform_edt(tho == 0, return_indices=True); tho = tho[i, j]      # chỗ không ai khoanh thì theo đa giác gần nhất
    tho[~hinh] = 0; vach = np.zeros_like(hinh); vach[1:] |= tho[1:] != tho[:-1]; vach[:, 1:] |= tho[:, 1:] != tho[:, :-1]
    gia = np.where(ti > .2, ti, 0) + .15 * np.exp(-(xa(~vach) / 2.5) ** 2); moc = np.where(hinh, 0, -1).astype("i4")
    for i in range(1, len(bp) + 1):
        l, _ = nd.label(tho == i)
        for v, o in enumerate(nd.find_objects(l), 1):
            d = xa(np.pad(l[o] == v, 1))[1:-1, 1:-1]
            if d.max() > 2: moc[o][d > min(7, .5 * d.max())] = i
    r = nd.watershed_ift((np.clip(gia, 0, 1) * 250).astype("uint8"), moc); ria = (xa(hinh) < 5) & (ti > .2) | muc; _, (i, j) = nd.distance_transform_edt((r <= 0) | ria, return_indices=True); return np.where(hinh, r[i, j], 0), tho      # nét và viền ngoài theo bộ phận sát bên, không để bộ phận ở xa chảy dọc nét


def bo_dau(m, ke, cho, sau, tran):
    """Đầu phần vẽ bù của bộ phận `m` luồn sang bên `ke`: đi thẳng tối đa 14 px cho dời nhẹ không hở, rồi thuôn dần vào trong. Chỉ vẽ trong `cho`, là chỗ có hình đục che lên.
    sau: chiều sâu so với bề rộng đường nối, tran: sâu tối đa px."""
    ra = np.zeros_like(m); tiep = m & nd.binary_dilation(ke, np.ones((3, 3))); l, n = nd.label(nd.binary_dilation(tiep, dia(2))); dk = nd.maximum_filter(xa(m), 25);      # dk: nửa bề dày bộ phận quanh chỗ nối, để bộ phận mảnh dán dọc mép (râu) không phình to
    yy, xx = np.nonzero(cho)
    for v in range(1, n + 1):
        p = np.argwhere(tiep & (l == v)).astype(float)
        if len(p) < 5: continue
        q = p[:: max(1, len(p) // 200)]; k = np.hypot(*(q[:, None] - q[None]).transpose(2, 0, 1)); i, j = np.unravel_index(k.argmax(), k.shape); w = k[i, j]; tam = (q[i] + q[j]) / 2; u = (q[j] - q[i]) / w; t_ = np.array((-u[1], u[0]))
        o = lambda h: ke[tuple(np.clip((q + t_ * h).round().astype(int), 0, np.array(m.shape) - 1).T)].mean()
        if o(-5) > o(5): t_ = -t_
        doc = (p - tam) @ t_; day_ = 2 * dk[l == v].max(); d = min(max(sau * min(w, 1.6 * day_), 6), tran) + max(doc.max(), 0); z = np.stack([yy, xx], 1) - tam; a, b = z @ u / (w / 2 + .5), z @ t_
        thang = min(14, .4 * d); g = ((b >= 0) & (np.abs(a) ** 1.8 + (np.clip(b - thang, 0, None) / (d - thang)) ** 1.5 <= 1)) | ((b < 0) & (np.abs(a) <= 1) & (b >= doc.min() - 1)); ra[yy[g], xx[g]] = True
    ra |= (xa(~m) <= 13) & cho & ke; ra &= nd.binary_opening(ra | m, dia(7)) & ~m; l, n = nd.label(ra | m); return ra & np.isin(l, np.unique(l[m]))


def tach(anh, bp, lan=60, sac=1.):
    """Hình phẳng nền trong -> cây lớp cho ghi(). bp từ trên xuống: (tên, [đa giác] hoặc None là cả hình, tuỳ chọn).
    Tuỳ chọn: de=(tên, ...) các bộ phận nằm trên mà mảng `chon` vẫn được lấy điểm đúng màu của mình; bong_rieng=tên lớp, bóng quanh bộ phận trên giữ ở lớp riêng tắt được trong chính nhóm này; sat=xét màu sát nét tới mấy px, hạ xuống cho mảng mảnh; loc=hàm(rgb) điểm nào đúng màu của bộ phận, điểm khác coi là lem và tô lại; hung=True thì bóng đổ của bộ phận trên hắt xuống nó được chuyển sang nhóm "Bóng đổ" của bộ phận trên (hình phóng đôi); khuat=True thì dựng thêm nhóm phần khuất ở mép nối không nét (hình phóng đôi mặc định không dựng); manh=True cho nét mảnh như miệng, mày; vun=mảng màu nhỏ hơn số px này thì bỏ; trong=tên bộ phận chứa nó, thành nhóm con ở trong nhóm đó; sau=độ sâu phần vẽ bù so với bề rộng chỗ nối (.6); chon=hàm(rgb) trả mặt nạ, lấy mép theo màu trong vòng `noi` px quanh đa giác (3), dùng cho mảng khác màu hẳn; di_lai=nửa bề rộng nét, vẽ lại viền liền thay nét đứt; bu=[đa giác] giới hạn hình của phần vẽ bù; mang=hàm(rgb) trả mặt nạ mảng màu thứ hai trong bộ phận (tròng mắt trắng).
    mang_bu=(số mảng của phần khuất, [(số mảng, đa giác), ...]) khi mảng gần nhất không đúng, ví dụ băng cam chạy tiếp dưới túi. mang trả bảng số nguyên thì mỗi số là một mảng màu phẳng riêng (vải trắng, băng cam, băng chàm). bu dùng cho bộ phận thường: hình của phần khuất, thay cho đầu bo tự động.
    sac: tăng độ gắt của nét khi hình được phóng to, để nét vẫn sắc (2 là vừa cho hình phóng đôi).
    Bộ phận nằm dưới được vẽ bù tối đa `lan` px luồn dưới bộ phận nằm trên, đầu bo tròn có viền kín.
    Bộ phận nằm trên mà mép nối không có nét (thân với vây) thì có thêm nhóm "..., phần khuất" ở đáy, liên kết với nhóm chính: dời bộ phận kia đi thì thân vẫn có mép tròn khép kín."""
    a = np.asarray(anh.convert("RGBA")).astype(float); rgb, A = a[..., :3], a[..., 3] / 255; hinh = nd.binary_opening(A > .5, iterations=1); l, n = nd.label(hinh); hinh = np.isin(l, 1 + np.flatnonzero(np.bincount(l.ravel())[1:] > 40)); ngoai = xa(hinh)
    y = np.where(hinh, rgb @ (.299, .587, .114), 235); y = nd.gaussian_filter(y, .4); dong = np.minimum(nd.grey_closing(y, footprint=dia(5)), np.maximum(np.percentile(y[hinh], 60) * 1.1, y)); ti = np.clip((dong - y) / np.maximum(dong - 12, 14), 0, 1) * hinh
    l, n = nd.label((ti > .2) & hinh, np.ones((3, 3))); co = np.bincount(l.ravel()); muc_ = np.isin(l, np.setdiff1d(np.unique(l[ti > .42]), [0])) & (co[l] > 5); K = np.percentile(rgb[(ti > (.5 if sac == 1 else .85)) & (A > .95)], 15 if sac == 1 else 40, axis=0)
    L, tho = khoanh(ti, hinh, [(b[0], b[1] if "chon" not in b[2] else [], b[2]) for b in bp], nd.binary_dilation(np.abs(rgb - K).max(2) < 60, dia(2)) & (ti > .2) & (sac > 1))
    vun = np.zeros_like(hinh)      # mẩu rời do đường khoanh tay hụt vài px: trả về bộ phận kề bên
    for i in range(1, len(bp) + 1): l, n = nd.label(L == i); q = np.bincount(l.ravel()); q[0] = 0; vun |= (l > 0) & (sac > 1) & (q[l] < 40 * sac) | (l > 0) & (q[l] < .2 * q.max()) & (np.bincount(l.ravel(), (tho == i).ravel())[l] < .5 * q[l])
    _, (r, c) = nd.distance_transform_edt(vun | (L == 0), return_indices=True); L = np.where(vun, L[r, c], L)
    for i, (_, ds, o) in reversed(list(enumerate(bp, 1))):
        if "chon" not in o: continue
        m = np.zeros_like(hinh); mau = o["chon"](rgb) & hinh
        for q in ds: g = Image.new("1", anh.size); ImageDraw.Draw(g).polygon([tuple(p) for p in q], fill=1); m |= nd.binary_closing(mau & nd.binary_dilation(np.asarray(g), dia(o.get("noi", 3))), dia(3))      # từng đa giác một để hai mảng sát nhau không dính
        m = m if o.get("rong") else nd.binary_fill_holes(m); m = m & hinh if o.get("manh") else nd.binary_dilation(nd.gaussian_filter(nd.binary_opening(m).astype(float), sac * .7) > .5) & hinh; l, _ = nd.label(m); m = m & (np.bincount(l.ravel())[l] > 25); L[m & ((L >= i) | np.isin(L, [j for j, b in enumerate(bp, 1) if b[0] in o.get("de", ())]))] = i
    def ve(*ds): h = Image.new("1", anh.size); d = ImageDraw.Draw(h); [d.polygon([tuple(p) for p in q], fill=1) for q in ds]; return np.asarray(h)

    N = len(bp); vien = np.zeros_like(hinh); moi = {}
    for i, (_, _, o) in enumerate(bp, 1):      # bộ phận xin đi lại viền: làm trơn mép, bỏ nét cũ quanh mép, vẽ nét mới liền
        if "di_lai" not in o: continue
        m = L == i; tr = (L > 0) & (L < i); v = nd.gaussian_filter(m.astype(float), 1.4); m2 = (v > .5) & hinh & ~tr; duoi = np.where((L > 0) & ~m, L, 0); _, (r, c) = nd.distance_transform_edt(duoi == 0, return_indices=True)
        L = np.where(m & ~m2, duoi[r, c], np.where(m2, i, L)); d = np.where(m2, xa(m2) - .5, .5 - xa(~m2)); min_ = np.clip((v - .5) / np.maximum(np.hypot(*np.gradient(v)), .08), -4, 4); g = xa(~tr) > 4 if tr.any() else np.ones_like(m); vong = (d > -o["di_lai"] - 3.5) & (d < o["di_lai"] + (.7 if "mang" in o else 2.5)) & g & (ngoai > 2); vien |= vong; moi[i] = np.clip(o["di_lai"] + .5 - np.abs(min_), 0, 1) * vong      # min_: khoảng cách tới mép lẻ dưới 1 px, để nét không răng cưa
    rong = nd.binary_dilation(muc_, dia(2)) & hinh; sach = hinh & ~nd.binary_dilation(muc_, dia(round(1.5 * sac - .5))) & ~vien & (ngoai > 2.5); al = np.zeros_like(A); nen_ = np.zeros_like(rgb)
    loai = {}
    for i in range(1, N + 1):      # màu thật dưới nét, rồi độ đục của nét
        m = L == i; s = sach & m; s = s if s.sum() > 20 else m & (ngoai > 1) if (m & (ngoai > 1)).any() else m
        if "loc" in bp[i - 1][2]: k = nd.binary_erosion(bp[i - 1][2]["loc"](rgb), dia(2)); s = s & k if (s & k).any() else s
        f = bp[i - 1][2].get("mang"); c = f(rgb) if f else None
        if f and c.dtype != bool:      # nhiều mảng màu: xếp loại trên điểm sạch, bỏ vụn, điểm dưới nét theo mảng gần nhất
            if not m.any(): continue
            o = khung(m, 12); c_ = c[o]; v = m[o] & (ngoai[o] > 2.5) & ~vien[o] & ~nd.binary_dilation(np.abs(rgb[o] - K).max(2) < 52, dia(bp[i - 1][2].get("sat", round(1.5 * sac)))); s = s.copy(); s[o] = v;      # chỉ tránh chỗ gần màu mực, vì dải chàm hẹp cũng tối như nét
            lo = np.full(c_.shape, -1)
            for k in np.unique(c_[v]):
                q = nd.binary_opening(v & (c_ == k), dia(round(sac))); l, n = nd.label(q); lo[q & (np.bincount(l.ravel())[l] > bp[i - 1][2].get("vun", 60 * sac ** 2))] = k
            if (lo < 0).all(): lo[m[o]] = np.bincount(c_[m[o]]).argmax()
            _, (r, q) = nd.distance_transform_edt(lo < 0, return_indices=True); c = np.zeros(m.shape, int); c[o] = lo[r, q]; _, (r, q) = nd.distance_transform_edt(~m, return_indices=True); c = np.where(m, c, c[r, q])
            if "mang_bu" in bp[i - 1][2]:
                k, ds = bp[i - 1][2]["mang_bu"]; c[~m] = k
                for k, q in ds: c[ve(q) & ~m] = k
            loai[i] = c
            for k in np.unique(c[m]): q = m & (c == k); nen_ += to(rgb, s & q if (s & q).sum() > 10 else q, q)
        elif f:      # mảng thứ hai tô riêng để trắng không lem sang quanh tròng mắt
            h = nd.binary_dilation(bp[i - 1][2]["mang"](rgb)) & m & (xa(m) > 2); q = m & ~h & (xa(m) > 2.2); nen_ += to(rgb, q, m & ~h) + rgb * h[..., None] if q.any() else rgb * m[..., None]
        elif m.any(): nen_ += to(rgb, s, m)
    kd = nen_ - K; al = np.clip(((nen_ - rgb) * kd).sum(2) / np.maximum((kd ** 2).sum(2), 60), 0, 1) * (rong & ~vien); al[al < .06] = 0; v = (al > 0) & ~nd.binary_dilation(al > .7, dia(2)); l, n = nd.label(v, np.ones((3, 3))); to_ = np.concatenate([[0], nd.maximum(xa(v), l, range(1, n + 1))]) if n else np.zeros(1); bo = (to_[l] > 1.9 * sac ** .5) | (v & (np.bincount(l.ravel())[l] > 60 * sac ** 2)); al[bo] = 0; nen_[bo] = rgb[bo]      # mảng nhạt rộng là bóng, không phải nét
    for i, b in enumerate(bp, 1):
        if "chon" in b[2]: k = (xa(L == i) > b[2].get("di_lai", 0) + (.7 if "mang" in b[2] else 3)) & (ti < b[2].get("cham", 2)); al[k] = 0; nen_[k] = rgb[k]      # mảng tối như ô mắt không phải là nét
    gat = nd.binary_dilation(al > .55, dia(3)) if sac > 1 else np.zeros_like(hinh)      # chỉ nét đậm mới làm gắt, nét chỉ may và nếp vải nhạt giữ nguyên
    al = np.where(gat, np.clip((al - .5) * (1 + (sac - 1) * .35) + .5, 0, 1), al)
    nen_ = np.where(((al < .5) & rong & ~vien & ~gat)[..., None], np.clip((rgb - al[..., None] * K) / np.maximum(1 - al, .5)[..., None], 0, 255), nen_)
    ria = (A > 0) & (ngoai < 1.6) & nd.binary_dilation(hinh, dia(round(2 * sac))); al = np.where(ria, 1, al) * A      # vành ngoài cùng luôn là nét, nên không còn viền trắng
    _, (r, c) = nd.distance_transform_edt(L == 0, return_indices=True); L2 = L[r, c]; chu = np.where(al > 0, nd.minimum_filter(np.where(L > 0, L, 99), footprint=dia(round(2 * sac))), 99); chu = np.where(chu == 99, L2, chu); chu = np.minimum(chu, L2)
    kin = (ngoai >= 1) & (A > .98); v = (ngoai < 9) & (al > .5) & hinh; day_net = np.clip(v.sum() / max(1, ((ngoai >= 1) & (ngoai < 2)).sum()), 1.6, 5 * sac)      # bề dày viền ngoài đo từ hình
    g = nd.minimum_filter(np.where(L > 0, L, 99), 3); chu = np.where((ngoai < day_net + .5) & (g < 99), g, chu)      # viền ngoài của ai thì người đó giữ, không để mẩu viền thừa dính sang bộ phận trên
    noi = np.zeros_like(hinh); noi[1:] |= L[1:] != L[:-1]; noi[:, 1:] |= L[:, 1:] != L[:, :-1]; l, n = nd.label(al > .1, np.ones((3, 3))); dinh = np.unique(l[(ngoai < 3) & (A > 0) | noi]); nho = (l > 0) & ~np.isin(l, dinh)      # nét rời, không dính viền: đường may, dấu x, vết gạch
    ct_ = [i for i, b in enumerate(bp, 1) if "chon" in b[2]]; mo = np.isin(L, ct_) | (L == 0); L0 = L.copy()
    for i in ct_: _, (r, c) = nd.distance_transform_edt(mo | (L < i), return_indices=True); L0 = np.where(L == i, L[r, c], L0)      # L0: bỏ các dấu vẽ trên mặt, chỉ còn bộ phận thật

    rieng = [i for i, b in enumerate(bp, 1) if b[2].get("bong_rieng")]; do_ = {}; hung = [i for i, b in enumerate(bp, 1) if b[2].get("hung") or b[2].get("bong_rieng")]
    if sac > 1:      # bóng đổ của bộ phận trên hắt xuống bộ phận dưới: chuyển sang nhóm của bộ phận trên, để dời hay ẩn nó thì bóng đi theo, phần dưới trở lại sạch
        ph_ = np.zeros_like(rgb); L1 = np.where(L0 > 0, L0, 0); lo_ = np.zeros(L.shape, int)
        for i, c in loai.items(): lo_ = np.where(L == i, c + 1, lo_)
        for k in np.unique((L * 10 + lo_)[L > 0]): v = (L * 10 + lo_ == k); q = v & sach; q = q if q.sum() > 30 else v; c = nen_[q]; u = c @ (.299, .587, .114); ph_[v] = np.median(c[u >= np.percentile(u, 45)], 0)      # màu sáng thường gặp của từng mảng
        for i, (_, _, o) in enumerate(bp, 1):
            if i in ct_ or o.get("khuat") or not (L0 == i).any(): continue
            S = khung(L0 == i, 48); f = L0[S] == i; k = (L0[S] > i) & np.isin(L[S], hung); d = xa(~f); gan = np.where(k, d, 99); tren = (L0[S] > 0) & (L0[S] < i); gan[(xa(~tren) < d) if tren.any() else np.zeros_like(f)] = 99
            p_, n_ = ph_[S], nen_[S]; toi = nd.grey_opening(1 - (n_ @ (.299, .587, .114)) / np.maximum(p_ @ (.299, .587, .114), 1), (5, 5)); toi = nd.gaussian_filter(toi, 1); w = np.clip((44 - gan) / 14, 0, 1) * np.clip((toi - .03) / .05, 0, 1) * (gan < 44); l, n = nd.label(w > .05); w *= np.isin(l, np.unique(l[(gan < 5) & (w > .05)])) & (l > 0) & ((p_ @ (.299, .587, .114) > 190) | np.isin(L[S], rieng))      # chỉ vải trắng: bóng trên băng cam mà mang màu cam theo thì đổi màu sẽ lem
            if (w > .2).sum() < 60: continue
            moi_ = n_ + (np.maximum(p_, n_) - n_) * w[..., None]; al_ = np.clip(1.7 * ((moi_ - n_) / np.maximum(moi_, 1)).max(2), 0, 1); mau = np.where(al_[..., None] > .01, (n_ - moi_ * (1 - al_[..., None])) / np.maximum(al_[..., None], .01), 0).clip(0, 255); nen_[S] = moi_; al_ = al_ * k * (1 - al[S])
            for j in rieng:
                v = al_ * (L[S] == j)
                if v.max() > .1: do_.setdefault(("r", j), []).append(dict(ten=f"{bp[j - 1][2]['bong_rieng']} {bp[i - 1][0].lower()}", anh=lop(mau, v), x=S[1].start, y=S[0].start))
            al_ = al_ * ~np.isin(L[S], rieng)
            if al_.max() > .1: do_[i] = dict(ten="Bóng đổ", anh=lop(mau, al_), x=S[1].start, y=S[0].start)
    bang = {}      # màu chung của từng loại mảng trên cả hình: mọi mảnh vải trắng dùng một mã màu
    for k in np.unique(np.concatenate([np.unique(c) for c in loai.values()] or [[]])).astype(int):
        c = np.concatenate([nen_[(L == i) & (q == k) & (ngoai > 4)] for i, q in loai.items()]).clip(0, 255)
        if len(c) > 200: b = (c // 12).astype(int) @ (1, 100, 10000); u, dem = np.unique(b, return_counts=True); bang[k] = np.round(np.median(c[b == u[dem.argmax()]], 0))
    chung_, G = [None], dict(L=L, L0=L0, al=al, chu=chu, ngoai=ngoai, kin=kin, nen=nen_, sach=sach, vien=vien, danh=mo & hinh, nho=nho)

    def vien_bu(g, m, bu, cho):      # nét khép kín quanh phần vẽ bù, dày bằng viền ngoài, mịn dưới 1 px
        v = nd.gaussian_filter((m | bu).astype(float), 1.2); d = np.clip((v - .5) / np.maximum(np.hypot(*np.gradient(v)), .08), -5, 5); return np.clip(d + 1, 0, 1) * np.clip(day_net + .5 - d, 0, 1) * (nd.binary_dilation(bu, iterations=2) & cho & ~m)

    def nhom(g, ten, m, day, net, ct, o):      # một nhóm: từ màu thật và nét ra năm lớp
        ph = day & ~m; src = m & (g.ngoai > 2.5); q = nd.binary_opening(src & ~g.vien & (True if sac == 1 else ~nd.binary_dilation(g.al > .3, dia(3))) & (True if "chon" in o else ~nd.binary_dilation(g.danh, dia(4))) & (g.al < .3), dia(2)); src = q if q.sum() > 60 else src if src.sum() > 20 else m
        phang = np.zeros_like(g.nen); mau = g.nen.copy(); lo = g.loai; pc = ph | m & nd.binary_dilation((g.chu < g.i) & (g.al > .3), dia(4)) if sac > 1 and "chon" not in o else ph      # sát nét của bộ phận trên thường có quầng sáng của tranh gốc, tô lại luôn
        if pc.any():
            for k in np.unique(lo[pc]) if lo is not None else (0,): q = pc if lo is None else pc & (lo == k); n = src if lo is None or not (src & (lo == k)).any() else src & (lo == k); mau = np.where(q[..., None], to(g.nen, n, q | n), mau)
        mau /= 255; hai = o["mang"](mau * 255) & day if "mang" in o and lo is None else np.zeros_like(day)
        for v in ([day & (lo == k) for k in np.unique(lo[day])] if lo is not None else (day & ~hai, hai)):
            if not v.any(): continue
            q = m & g.sach if "mang" not in o else v & m & g.sach; q = q if q.sum() > 20 else v & m if (v & m).any() else v; k = (mau[q] * 255).clip(0, 255); b = (k // 20).astype(int) @ (1, 100, 10000); u, dem = np.unique(b, return_counts=True); mm = np.round(np.median(k[b == u[dem.argmax()]], 0)); chung_[0] = mm if chung_[0] is None else chung_[0]      # màu gặp nhiều nhất của mảng
            if lo is not None and lo[v][0] in bang and np.abs(bang[lo[v][0]] - mm).max() < 45: phang[v] = bang[lo[v][0]] / 255; continue
            phang[v] = (chung_[0] if (np.abs(k - chung_[0]).max(1) < 30).mean() > (.1 if sac == 1 else .6) else mm) / 255
        q = ((np.clip((xa(~m) - 6) / 18, 0, .85) if sac == 1 else np.clip(xa(~m) / 12, 0, 1)) * ph)[..., None]; mau = mau * (1 - q) + phang * q      # vẽ bù xa mép thì về màu phẳng, không kéo vệt sáng lạc
        bong = np.round(np.clip(mau / np.maximum(phang, 1 / 255), 0, 1) * 255) / 255; d = np.round(phang * bong * 255) / 255; sang = np.clip((mau.clip(0, 1) - d) / np.maximum(1 - d, .12), 0, 1);      # chặn mẫu số: kênh đã gần bão hòa mà chia thẳng thì hạt giấy thành đốm sáng khi đổi màu
        D = day.astype(float)
        con = [("Nét", lop(K, net), {}), ("Chi tiết", lop(K, ct), {}), ("Sáng", lop(sang * 255, D * (sang.max(2) > .006)), dict(hoa_tron="Screen", kep=True)), ("Bóng", lop(bong * 255, D * (bong.min(2) < .994)), dict(hoa_tron="Multiply", kep=True)), ("Màu phẳng", lop(phang * 255, D), {})]
        return {"ten": ten, "con": [dict(ten=t_, anh=v, x=g.x, y=g.y, **k) for t_, v, k in con if v.getchannel("A").getextrema()[1] > 20]}

    cay, khuat = [], []
    for i, (ten, _, o) in sorted(enumerate(bp, 1), key=lambda v: v[1][1] is not None):      # thân làm trước để các bộ phận cùng màu dùng chung một mã màu
        if not (L == i).any(): print("  TRỐNG:", ten); continue
        da = np.zeros_like(hinh)
        if "bu" in o: da = ve(*o["bu"]); da = da if sac == 1 or i in ct_ else nd.gaussian_filter(da.astype(float), 3 * sac) > .5      # góc phần khuất bo tròn
        S = khung((L == i) | (L0 == i) | da, lan + 25); g = SimpleNamespace(**{k: v[S] for k, v in G.items()}, i=i, y=S[0].start, x=S[1].start, loai=loai[i][S] if i in loai else None); da = da[S]; mi = moi[i][S] if i in moi else None
        m = g.L == i; net = g.al * (g.chu == i); bu = np.zeros_like(m); cu8 = np.ones((3, 3))
        if i in ct_:
            if "bu" in o: bu = da & g.kin & ((g.L > 0) & (g.L < i) | (g.chu < i) & (g.al > .5)); bu &= nd.gaussian_filter((m | bu).astype(float), 1.2) > .4
            day = (m & (g.ngoai > 1.2)) | bu
        else:
            m0 = g.L0 == i; tren = ((g.L0 > 0) & (g.L0 < i) | (g.L > 0) & (g.L < i)) & g.kin & ~m0
            if "bu" in o and sac == 1: bu |= (xa(~m0) <= 13) & tren & (g.ngoai > 2.4); bu &= nd.binary_opening(bu | m0 | da, dia(7))
            elif "bu" not in o:
              for j in np.unique(g.L0[tren & nd.binary_dilation(m0, iterations=3)]): bu |= bo_dau(m0, g.L0 == j, tren & (g.ngoai > 2.4), o.get("sau", .6), lan)
            duoc = tren | (g.chu < i) & (g.al > .5) & g.kin & ~m0; bu |= da & duoc & (g.ngoai > 1.6); bu |= nd.binary_closing(m0 | bu, dia(3)) & duoc; bu = (nd.gaussian_filter(nd.binary_opening(bu | m0, dia(6)).astype(float), 3) > .5) & duoc & ~m0 if sac > 1 else bu; bu |= nd.binary_fill_holes(m0 | bu) & tren & ~m0; day = (m0 & (g.ngoai > 1.2)) | bu; duoi = np.zeros_like(m)
            for j in np.unique(g.L0[(g.L0 > i) & nd.binary_dilation(m0, iterations=3)]) if sac == 1 or o.get("khuat") else ():
                tiep = m0 & nd.binary_dilation(g.L0 == j, cu8)
                if tiep.sum() > 4 and np.median(nd.maximum_filter(g.al, 5)[tiep]) < .4: duoi |= bo_dau(m0, g.L0 == j, (g.L0 > 0) & (g.L0 != i) & (g.ngoai > 2.4), .3, lan / 2)
            if duoi.any(): khuat.append((i, {**nhom(g, f"{ten}, phần khuất", m, duoi | (nd.binary_dilation(duoi, dia(3)) & m0 & g.kin), vien_bu(g, m0, duoi, (g.L0 > 0) & (g.L0 != i) & g.kin), np.zeros_like(net), o), "noi": ten}))
            net = np.maximum(net, g.al * (m0 & (g.al > .8) & (g.chu < i) & (g.ngoai < day_net + 1)))      # đoạn viền sát chỗ nối thuộc bộ phận trên, giữ thêm một bản ở dưới cho viền không hở
        if bu.any(): net = np.maximum(net, vien_bu(g, m, bu, g.kin & ((g.L > 0) & (g.L < i) | (g.chu < i) & (g.al > .5))) if i in ct_ else vien_bu(g, m0, bu, duoc))
        if g.loai is not None and bu.any(): v = np.zeros_like(m); v[1:] |= g.loai[1:] != g.loai[:-1]; v[:, 1:] |= g.loai[:, 1:] != g.loai[:, :-1]; net = np.maximum(net, np.clip(day_net * .4 + .5 - xa(~v), 0, 1) * bu)      # nét giữa hai mảng màu ở phần khuất
        if mi is not None: net = np.maximum(net * (mi == 0), mi)
        ct = net * g.nho * (mi == 0 if mi is not None else 1) * ~bu; net = net * ~(ct > 0); n = nhom(g, ten, m, day, net, ct, o); n["con"] = do_.get(("r", i), []) + n["con"] + ([do_[i]] if i in do_ else []); cay.append((i, {**n, "noi": ten}))
    for i, c in sorted(cay, key=lambda v: -v[0]):      # chèn từ dưới lên để nhóm con giữ đúng thứ tự
        if "trong" in bp[i - 1][2]: next(q for _, q in cay if q["ten"] == bp[i - 1][2]["trong"])["con"].insert(0, {k: v for k, v in c.items() if k != "noi"})
    cay = [(i, c) for i, c in cay if "trong" not in bp[i - 1][2]]
    return [c for _, c in sorted(cay, key=lambda v: v[0])] + [c for _, c in sorted(khuat, key=lambda v: v[0])]


def doi_goc(c, dx, dy):
    """Dời cả nhóm hay lớp, trả bản mới."""
    return {**c, "con": [doi_goc(q, dx, dy) for q in c["con"]]} if "con" in c else {**c, "x": c.get("x", 0) + dx, "y": c.get("y", 0) + dy}


def thung(cay, co, buoc=12):
    """Dời từng bộ phận (kèm phần khuất cùng `noi`, không tính bóng đổ) `buoc` px theo tám hướng, đếm điểm giữa hình bị thủng. Trả [(số điểm, tên)] từ tệ nhất."""
    bp = {}
    for c in cay:
        if "noi" in c: bp[c["noi"]] = bp.get(c["noi"], np.zeros((co[1], co[0]), bool)) | (np.asarray(ghep([{**c, "con": [v for v in c["con"] if v["ten"] != "Bóng đổ"]}], co).getchannel("A")) > 128)
    nua = sum(v.astype(int) for v in bp.values()); ruot = xa(nua > 0) > 1.5 * buoc; ch = round(buoc * .7); ra = []      # cách mép hình hơn quãng dời thì dời bộ phận nào cũng phải còn hình phía sau
    for k, q in bp.items(): con = nua - q > 0; ra.append((max(int((ruot & ~con & ~nd.shift(q, d, order=0)).sum()) for d in ((buoc, 0), (-buoc, 0), (0, buoc), (0, -buoc), (ch, ch), (ch, -ch), (-ch, ch), (-ch, -ch))), k))
    return sorted(ra, reverse=True)


def ghep(cay, co):
    """Gộp nhanh bằng numpy để soi trong lúc làm. Số nghiệm thu vẫn lấy từ kiem()."""
    ra = np.zeros((co[1], co[0], 4)); day = None
    for m in reversed(cay):
        if not m.get("hien", True): continue
        q = ghep(m["con"], co) if "con" in m else Image.new("RGBA", co)
        if "con" not in m: q.paste(m["anh"], (m.get("x", 0), m.get("y", 0)))
        q = np.asarray(q).astype(float) / 255; c, k = q[..., :3], q[..., 3:]; t_ = m.get("hoa_tron", "Normal"); d = ra[..., :3]
        c = c * d if t_ == "Multiply" else 1 - (1 - c) * (1 - d) if t_ == "Screen" else c
        if m.get("kep"): k = k * (day > 0); ra[..., :3] = c * k + d * (1 - k); continue
        s_ = k + ra[..., 3:] * (1 - k); ra = np.dstack([(c * k + d * ra[..., 3:] * (1 - k)) / np.maximum(s_, 1e-6), s_]); day = k
    return Image.fromarray((ra * 255).round().clip(0, 255).astype("uint8"))


if __name__ == "__main__":
    rng = np.random.default_rng(1); W, H = 90, 70
    y, x = np.mgrid[:H, :W]; tron = np.clip(26 - np.hypot(x - 40, y - 35) + .5, 0, 1); A = lambda rgb, a: Image.fromarray(np.dstack([np.broadcast_to(np.uint8(rgb), (H, W, 3)), np.uint8(np.round(a * 255))]))
    bong = np.uint8(rng.integers(120, 256, (H, W, 3))); cay = [
        {"ten": "Ghi chú", "hien": False, "anh": A((255, 0, 255), np.ones((H, W)))},
        {"ten": "Vây trái", "con": [{"ten": "Nét", "anh": A((20, 16, 58), tron * (np.hypot(x - 40, y - 35) > 22))}, {"ten": "Bóng", "hoa_tron": "Multiply", "kep": True, "anh": A(bong, np.ones((H, W)))}, {"ten": "Màu phẳng", "anh": A((90, 140, 220), tron)}]},
        {"ten": "Hình gốc", "khoa": True, "hien": False, "anh": A((255, 255, 0), np.ones((H, W)))}]
    with tempfile.TemporaryDirectory() as t:
        f = Path(t) / "thử.psd"; psd(f, (W, H), cay); cli("convert", f, f.with_suffix(".pcraft")); n = tron * (np.hypot(x - 40, y - 35) > 22)
        n, t_ = n[..., None], tron[..., None]; al = n + t_ * (1 - n); mau = (np.array((20, 16, 58)) * n + np.array((90, 140, 220)) * bong / 255 * t_ * (1 - n)) / np.maximum(al, 1e-6)
        mong = Image.fromarray(np.uint8(np.round(np.dstack([mau, al * 255]))))
        for g in (f, f.with_suffix(".pcraft")): l = lech(gop(g), mong); print(g.suffix, "lệch", l.max()); assert l.max() <= 3
        a = np.asarray(thu(g, ("mau", "Vây trái/Màu phẳng", (40, 35), "#ff0000"), ("doi", "Vây trái", 10, 5))); assert a[40, 50, 0] > 100 and a[40, 50, 1] < 5 and a[35, 15, 3] == 0; assert np.asarray(thu(g, ("tat", "Vây trái")))[..., 3].max() == 0
        psd(f, (W, H), [{**cay[1], "noi": "a"}, {**cay[1], "ten": "Khuất", "noi": "a"}]); cli("convert", f, g); a = np.asarray(thu(g, ("doi", "Khuất", 20, 0))); assert a[35, 16, 3] == 0, "hai mục cùng noi phải dời cùng nhau"; psd(f, (W, H), cay)
        RA = Path(t); SO = RA / "so.json"; ghi("a/b", (W, H), cay); ghi("a/b", (W, H), cay); (RA / "a/b.psd").open("ab").write(b"x")
        try: ghi("a/b", (W, H), cay)
        except SystemExit as e: print(e)
        else: raise AssertionError("đã ghi đè file sửa tay")
        la = [v for v in json.loads(cli("info", f))["layers"] if v["name"] == "Vây trái"][0]["children"]; assert la[1]["name"] == "Bóng" and la[1]["bounds"] == la[2]["bounds"], "lớp kẹp phải cắt vừa lớp nền"
    H = W = 120; y, x = np.mgrid[:H, :W]; d = 50 - np.hypot(x - 60, y - 60); mau = np.where((x < 60)[..., None], (110, 160, 220), (90, 110, 180)) * np.clip((d - 2) / 1.5, 0, 1)[..., None] + np.array((20, 28, 90)) * (1 - np.clip((d - 2) / 1.5, 0, 1))[..., None]      # hình tròn hai mảng sáng tối, viền mực
    im = lop(mau, np.clip(d + .5, 0, 1)); cay = tach(im, [("Nửa trái", [[(0, 0), (45, 0), (45, 120), (0, 120)]], {}), ("Thân", None, {})]); l = lech(ghep(cay, im.size), im); print("tách rồi gộp lệch trung bình", round(l.mean(), 2)); assert l.mean() < 1 and [c["ten"] for c in cay] == ["Nửa trái", "Thân", "Nửa trái, phần khuất"]
    p = [v for v in cay[1]["con"] if v["ten"] == "Màu phẳng"][0]; o = Image.new("RGBA", (W, H)); o.paste(p["anh"], (p["x"], p["y"])); p = np.asarray(o); assert len(np.unique(p[p[..., 3] > 0], axis=0)) == 1 and p[60, 35, 3] == 255 and (p[:, 42, 3] > 0).sum() > (p[:, 20, 3] > 0).sum(), "màu phẳng phải một màu, luồn dưới nửa trái và thu dần"
    print("ĐẠT")
