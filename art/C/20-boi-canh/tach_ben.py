"""ART-68: tách tranh bến Ember thành lớp theo khối đã dựng. python -B -X utf8 tach_ben.py ban-do   -> canh-ben/ban-do.npz (mỗi điểm ảnh thuộc món nào, cao bao nhiêu so với mặt bay)"""
import sys
import canh_ben as C, khoi_ben_chot as T, sua_ben as SB
from khoi_ben import *
from canh_ben import RONG, CAO
def cac_mon():
    """Danh sách (tên, các khối). Thứ tự không quan trọng, độ sâu tự xếp."""
    c, n = T.canh(); f, o, vong, _, _ = phu(); noi = Cum("nối", 0); [noi.m.extend(noi_(l, *pq).m) for _, _, l, pq in n if l != "băng chuyền"]; ds = [("Sàn bến", [f, o]), ("Vòng đáp", [vong]), ("Đường nối", [noi])] + [(f"Cụm {k.ten}", [k]) for k in c.values()]
    ds.append(("Mạn Cradle", [C.vo_cradle()])); d, _, p = C.do_ben(); ds += [("Giàn đỡ bến", [d]), ("Tấm pin và ống lớn", [p])]; tr = C.tram_them(); ds.append(("Nền trạm", [tr[0]])); ds += [(f"Khoang trạm sau {i}", [k]) for i, k in enumerate(tr[1:], 1)] + [(f"Khoang trạm {t}", [k]) for t, k in zip(("Cửa khí", "Kho"), T.tram())]
    gian_, den = SB.thap(); ds.append(("Tháp ăng ten", [gian_, den])); cu, l = SB.cua_khi(); tach = lambda k, dk: (lambda q: (q.m.extend(v for v in k.m if dk(v[0].mean(0))), q)[1])(Cum("", 1))
    for ten, dk in (("Trụ cửa khí bắc", lambda p: p[1] > 37.96), ("Trụ cửa khí nam", lambda p: p[1] < 34.04), ("Ngưỡng cửa khí", lambda p: 34.04 <= p[1] <= 37.96)): ds.append((ten, [tach(cu, dk), tach(l, dk)]))
    td = SB.tay_do(); neo = Cum("neo", 1); [(neo.hop(9.9, 12.1, y - .45, y + .45, 2, 2.35), [neo.ong((x, y, 2.35), (x, y, 2.95), .3) for x in (10.4, 11.6)]) for y in (41.5, 30.5)]
    for ten, b in (("bắc", 1), ("nam", 0)): ds += [(f"Cọc neo {ten}", [tach(neo, lambda p: (p[1] > 36) == b)]), (f"Tay đỡ cọc neo {ten}", [tach(td, lambda p: (p[1] > 36) == b)])]
    return ds
def ban_do():
    """Một lượt vẽ mã món thay màu, giữ độ sâu để suy ngược ra vị trí 3D của từng điểm ảnh."""
    ds = cac_mon(); ma = np.zeros((CAO, RONG), np.uint8); cao = np.zeros((CAO, RONG), np.float32); X = np.zeros((CAO, RONG), np.float32); dai = 578; C.K.S = 1
    import khoi_ben as K; K.S = 1; K.W, K.H = RONG, CAO
    for y in range(0, CAO, dai):
        h = min(dai, CAO - y); K.OX, K.OY = 0, y; t = To(RONG, h)
        for i, (_, ks) in enumerate(ds, 1): [t.mat(P, (i, i, i), False) for k in ks for P, _ in k.m]
        m = t.a[..., 0].copy(); m[t.z < -1e8] = 0; ma[y:y + h] = m; Yv, Xv = np.mgrid[y:y + h, 0:RONG]; len_ = (CAO / 2 - Yv) / K.U + (K.CX + K.CZ) / 2; hh = (len_ + t.z) / (2 * R); s = (len_ - hh * R) * 2; d = (Xv - RONG / 2) / (K.U * R) + (K.CX - K.CZ); cao[y:y + h] = hh; X[y:y + h] = (s + d) / 2
    K.OX = K.OY = 0; np.savez_compressed(D / "canh-ben/ban-do.npz", ma=ma, cao=cao, x=X, ten=np.array([t for t, _ in ds])); return ds, ma, cao, X
if __name__ == "__main__" and sys.argv[1] == "ban-do":
    ds, ma, cao, X = ban_do()
    for i, (t, _) in enumerate(ds, 1): m = ma == i; print(f"{i:2d} {t}: {m.sum()} px, cao {cao[m].min():.2f} đến {cao[m].max():.2f}" if m.any() else f"{i:2d} {t}: không thấy")
    g = np.random.default_rng(2); mau = g.integers(60, 255, (64, 3)); mau[0] = 0; v = mau[ma] * (1 - .45 * (cao[..., None] > 0)); Image.fromarray(np.uint8(v)).resize((1836, 1156)).save(sys.argv[2])

# ---- Dựng lớp ở 108 px mỗi u và ghi file cảnh ----
from scipy.ndimage import binary_dilation, binary_erosion, gaussian_filter, grey_closing, binary_fill_holes, label as nhan
CB = D / "canh-ben"; TL = 108 / C.K.U; LE_GIAY = 300; THEM_NAM = 1250; GIAY = (round(RONG * TL) + 2 * LE_GIAY, round((CAO + THEM_NAM) * TL) + LE_GIAY)      # mở dưới cho vỏ trạm phía nam
SAN = ["Mạn Cradle", "Tấm pin và ống lớn", "Giàn đỡ bến", "Nền trạm", "Tháp ăng ten", "Tay đỡ cọc neo bắc", "Sàn bến", "Vòng đáp", "Đường nối", "Cụm H", "Cụm G", "Cụm A", "Cụm F", "Cụm B", "Cụm E", "Cụm C", "Cụm D", "Tay đỡ cọc neo nam", "Ngưỡng cửa khí", "Khoang trạm sau 4", "Khoang trạm sau 3", "Khoang trạm Cửa khí", "Khoang trạm Kho", "Khoang trạm sau 1"]      # dưới lên trên
TREN = {"Cụm B": [("Cẩu dỡ hàng, thân trên [1,3x1,3 cao 2,7]", lambda x: x >= 5.36), ("Cẩu dỡ hàng, tay cẩu [2,4x0,9 cao 2,1]", lambda x: x < 5.36)], "Cụm D": [("Thang nâng, khung trên [1,9x1,85 cao 0,9]", lambda x: x == x)], "Cụm G": [("Vách điện, khung trên [4x0,9 cao 0,75]", lambda x: x == x)]}
DUNG = {"Trụ cửa khí bắc": "Trụ cửa khí bắc [0,76x0,76 cao 1,3]", "Trụ cửa khí nam": "Trụ cửa khí nam [0,76x0,76 cao 1,3]", "Cọc neo bắc": "Cọc neo bắc [2,2x0,9 cao 1]", "Cọc neo nam": "Cọc neo nam [2,2x0,9 cao 1]"}
def san_sach(P, ma, cao):
    """Mặt sàn bến trống: màu lấy từ chỗ sàn còn thấy rồi loang vào dưới máy, thêm hạt giấy và khe tấm sàn. Để kéo cụm đi thì dưới vẫn có sàn."""
    f, o, *_ = phu(); K_ = C.K; day = np.asarray(ve_dai([f]))[..., 3] > 128; tren = np.zeros((CAO, RONG), bool); q = Image.new("L", (RONG, CAO)); ImageDraw.Draw(q).polygon([tuple(v / K_.S for v in K_.sx(*p, -2)) for p in ((-4, 31), (12, 31), (12, 41), (-4, 41))], fill=255); tren = np.asarray(q) > 0; khong = binary_dilation((ma != 1), iterations=10); l = P.mean(2); tot = tren & ~khong & (l > 60) & (l < 150) & (np.abs(P[..., 0] - P[..., 2]) < 45); G = lambda a, r: gaussian_filter(a, r); mau = np.dstack([G(P[..., i] * tot, 60) for i in range(3)]) / np.maximum(G(tot.astype(float), 60), 1e-4)[..., None]; hat = P[760:960, 2120:2400] - np.dstack([G(P[760:960, 2120:2400, i], 9) for i in range(3)]); hat = np.clip(hat, -9, 9); hat = np.concatenate([np.concatenate([hat, hat[:, ::-1]], 1), np.concatenate([hat[::-1], hat[::-1, ::-1]], 1)], 0); hat = np.tile(hat, (CAO // hat.shape[0] + 1, RONG // hat.shape[1] + 1, 1))[:CAO, :RONG]; ke = Image.new("L", (RONG, CAO)); d = ImageDraw.Draw(ke); E = lambda x, y: tuple(v / K_.S for v in K_.sx(x, y, -2)); [d.line([E(x, 31), E(x, 41)], fill=255, width=2) for x in range(-2, 12, 2)]; [d.line([E(-4, y), E(12, y)], fill=255, width=2) for y in range(33, 41, 2)]; ke = G(np.asarray(ke) / 255., .6)[..., None]; s = (mau + hat) * (1 - .55 * ke) + np.array((40, 34, 70)) * .55 * ke; return s, tren, day
def ve_dai(ks):
    ra = Image.new("RGBA", (RONG, CAO)); [ra.paste(C.ve(0, y, RONG, min(578, CAO - y), ks, set()), (0, y)) for y in range(0, CAO, 578)]; return ra
def den_cua(P):
    """Mặt nạ đèn và màn hình: lam trắng rất sáng hoặc cam vàng rực. Màu sơn cam không tính."""
    l = P @ (.299, .587, .114); lam = np.clip((P[..., 2] - P[..., 0] - 18) / 30, 0, 1) * np.clip((l - 128) / 40, 0, 1); am = np.clip((P[..., 0] - P[..., 2] - 70) / 40, 0, 1) * np.clip((l - 158) / 25, 0, 1); m = np.maximum(lam, am)
    # lõi đèn vàng nhạt hoặc trắng nằm kẹt giữa viền màu: lấp vào, thiếu nó thì nền tối đi là lõi tắt
    m = np.maximum(m, grey_closing(m, size=(9, 9)) * np.clip((l - 165) / 25, 0, 1)); return gaussian_filter(m, .7)
def lop108(ten, rgb, al, **k):
    """Cắt gọn, phóng lên 108 px mỗi u, trả lớp cho file_ve."""
    ys, xs = np.where(al > .004)
    if not len(ys): return None
    y0, y1, x0, x1 = max(0, ys.min() - 2), min(CAO, ys.max() + 3), max(0, xs.min() - 2), min(RONG, xs.max() + 3); X0, Y0, X1, Y1 = (round(v * TL) for v in (x0, y0, x1, y1)); hop = (X0 / TL - x0, Y0 / TL - y0, X1 / TL - x0, Y1 / TL - y0); hop = (max(0, hop[0]), max(0, hop[1]), min(x1 - x0, hop[2]), min(y1 - y0, hop[3])); c = Image.fromarray(np.uint8(np.clip(rgb[y0:y1, x0:x1], 0, 255) + .5)).resize((X1 - X0, Y1 - Y0), Image.LANCZOS, box=hop).convert("RGBA"); c.putalpha(Image.fromarray(np.uint8(np.clip(al[y0:y1, x0:x1], 0, 1) * 255 + .5)).resize((X1 - X0, Y1 - Y0), Image.BICUBIC, box=hop)); return dict(ten=ten, anh=c, x=X0 + LE_GIAY, y=Y0 + LE_GIAY, **k)

def huong(thu):
    """Nhóm Hướng dẫn nguyên từ file cảnh gốc, dời theo mốc (0; 36) mới."""
    mx, my = (v / C.K.S * TL + LE_GIAY for v in C.K.sx(0, 36, 0)); dx, dy = round(mx - 1920.5), round(my - 1080.5); con, nhom = [], {}
    for l in json.loads((thu / "huong.json").read_text("utf8")):
        m = dict(ten=l["ten"], anh=Image.open(thu / l["file"]).convert("RGBA"), x=l["bounds"][0] + dx, y=l["bounds"][1] + dy, khoa=True)
        if l["ten"].startswith("Ảnh game"): continue      # ảnh chụp bản cũ, để lại sẽ che cảnh mới
        if l["cha"]:
            if l["cha"][0] not in nhom: nhom[l["cha"][0]] = dict(ten=l["cha"][0], khoa=True, hien=l["cha"][0] != "Va chạm", con=[]); con.append(nhom[l["cha"][0]])
            nhom[l["cha"][0]]["con"].append(m)
        else: con.append(m)
    return con
def nhuom_dam(im, cx, cy):
    """Dầm tiền cảnh: chàm tối của nền thay cho đen, đậm 70%, viền ấm mảnh ở mép quay về cửa khí (cx, cy) và nhạt dần theo khoảng cách."""
    a = np.asarray(im).astype(np.float32); al = a[..., 3] / 255; l = a[..., :3] @ np.array((.299, .587, .114), np.float32); Y, X = np.mgrid[:al.shape[0], :al.shape[1]].astype(np.float32); dx, dy = cx - X, cy - Y; d = np.hypot(dx, dy) + 1; m = np.array((40, 38, 80), np.float32) + ((l - 22) * .75)[..., None]
    lui = np.zeros_like(al)      # mặt nạ dời về phía cửa khí 5 px: phần thò ra là mép quay về cửa
    for sx in (-1, 0, 1):
        for sy in (-1, 0, 1): q = (np.round(dx / d) == sx) & (np.round(dy / d) == sy); lui[q] = np.roll(al, (-5 * sy, -5 * sx), (0, 1))[q]
    v = (np.clip(al - lui, 0, 1) * np.exp(-d / 2200))[..., None]; m = m * (1 - v) + np.array((255, 190, 120), np.float32) * v; return Image.fromarray(np.uint8(np.clip(np.dstack([m, a[..., 3] * np.clip(.7 + v[..., 0] * .3, 0, 1)]), 0, 255)))
def lop_l0():
    """Tiền cảnh: ba dầm giàn tối, đúng chỗ khi camera ở giữa giấy. Trôi 1,25 do game lo."""
    import khung_ben as KB, chung as CH; W0, H0, U0 = CH.W, CH.H, CH.U; ds = []; tx, tz = 4.02, 35.98      # tâm giấy trùng tâm tranh
    for i, (dam, ten) in enumerate(zip(KB.L0, ("Dầm giàn phía trạm", "Dầm giàn phía nam", "Dầm giàn phía bắc"))):
        cu = KB.L0; KB.L0 = [dam]
        for m in (CH, KB): m.W, m.H = GIAY; m.U = 108.
        im = KB.tien_canh(CH.Cam(tx, tz), (-9999, -9999)); KB.L0 = cu; im = nhuom_dam(im, *CH.Cam(tx, tz).p(.2, 36., 0)); b = im.getbbox(); buoc = 700
        for j, x in enumerate(range(b[0], b[2], buoc), 1):      # cắt đoạn cho nhẹ bộ nhớ, để nguyên thì cả khổ giấy cho một dầm chéo
            o = im.crop((x, 0, min(x + buoc, b[2]), GIAY[1])); bb = o.getbbox()
            if bb: ds.append(dict(ten=f"{ten} {j}", anh=o.crop(bb), x=x + bb[0], y=bb[1]))
    for m in (CH, KB): m.W, m.H, m.U = W0, H0, U0
    return ds
def dung(thu, ra):
    sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV; import tempfile
    z = np.load(CB / "ban-do.npz"); ma, cao, X, ten = z["ma"], z["cao"], z["x"], [str(t) for t in z["ten"]]; so = {t: i for i, t in enumerate(ten, 1)}; tim = lambda t: next((so[k] for k in so if k == t or k.startswith(t + " ") and t.startswith("Cụm")), None); P = np.asarray(Image.open(CB / "canh-chot.png").convert("RGB")).astype(float); den = den_cua(P); goc = P.copy(); ben = np.isin(ma, [i for t, i in so.items() if t.startswith(('Cụm', 'Cọc neo', 'Tay đỡ', 'Trụ cửa', 'Ngưỡng')) or t in ('Sàn bến', 'Đường nối')]); P = P * (1 - .15 * gaussian_filter(ben.astype(float), 1)[..., None]); goc = P + (goc - P) * den[..., None]; P = P * (1 - .3 * den[..., None])      # bến và máy tối hơn một bậc cho người nổi, đèn giữ nguyên.
    #      # đèn hạ bớt ở lớp vật, phần còn lại nằm ở nhóm Ánh sáng
    Yp, Xp = np.mgrid[:CAO, :RONG].astype(np.float32); tan = lambda v, r: (lambda q: q * q * (3 - 2 * q))(np.clip(v / r, 0, 1)); mep = lambda n, d, na, t: tan(Yp + 1, n) * tan(RONG - Xp, d) * tan(CAO - Yp, na) * tan(Xp + 1, t + 330 * np.clip((1250 - Yp) / 260, 0, 1)); import chung as CH; gon = 1 + .22 * CH.on(77, 46, 46, RONG, CAO); phai, phai_tram = np.clip(mep(480, 640, 480, 64) ** np.clip(gon, .5, 1.6), 0, 1), mep(420, 420, 150, 64)      # mép ngoài tan dần: bay ra xa không thấy đường cắt. Phía tây camera dừng ở x = -2 nên tan hẹp
    if True:      # mép rách gọn: tan mờ thì khối vuông vức lồng vào nền vùng, nhìn như bóng ma (Art 2026-12-25)
        from scipy.spatial import cKDTree
        g_ = np.random.default_rng(41); hat_ = np.stack([g_.uniform(0, RONG, 750), g_.uniform(0, CAO, 750)], 1); cay_ = cKDTree(hat_ * (.62, 1)); o_ = cay_.query(np.stack([Xp * .62, Yp], -1).reshape(-1, 2))[1].reshape(CAO, RONG)
        for ten_, v_ in (("phai", phai), ("tram", phai_tram)):
            giu = np.array([v_[int(y), int(x)] for x, y in hat_]) + (g_.uniform(-.2, .2, len(hat_)) if ten_ == 'phai' else .38) > .5; m_ = giu[o_]; m_ = binary_dilation(binary_erosion(m_, iterations=16), iterations=16); m_ = binary_fill_holes(m_); l_, n_ = nhan(m_); dt_ = np.bincount(l_.ravel()); dt_[0] = 0; m_ = (dt_ > (40000 if ten_ == 'phai' else dt_.max() / 9))[l_]; a_ = gaussian_filter(m_.astype(np.float32), .9)
            if ten_ == "phai": phai = a_
            else: phai_tram = np.maximum(a_, ma == so["Khoang trạm Kho"])      # khoang này vẽ liền trong Vỏ trạm phía nam, đèn phải đủ
        # hạ tông nền Cradle quanh bến về màu tấm L3 kề nó (đo trong ảnh thật): cạnh sàn bến giữ màu cũ, ra 7 u hoặc tới mép rách thì khớp hẳn. Bến, tháp, vỏ trạm không đổi (Art Lead 2026-12-25)
        from scipy.ndimage import distance_transform_edt as xa_
        nen_m = np.isin(ma, [0, so["Mạn Cradle"], so["Tấm pin và ống lớn"]]); d_ = xa_(~np.isin(ma, [i for t, i in so.items() if t.startswith("Cụm") or t in ("Sàn bến", "Đường nối", "Vòng đáp")])) / C.K.U; e_ = xa_(phai > .5) / C.K.U; t_ = np.clip(np.maximum(d_ / 7, d_ / (d_ + e_ + 1e-3)), 0, 1); t_ = (t_ * t_ * (3 - 2 * t_) * gaussian_filter(nen_m.astype(np.float32), 1))[..., None]
        he_ = np.where((ma == 0)[..., None], (.5, .8, .74), (1.24, 1.3, .9)); L_ = np.dstack([gaussian_filter(P[..., i], 22) for i in range(3)]); goc_ = goc - P; P = P * (1 - t_) + (L_ + (P - L_) * 1.3) * he_ * t_; goc = P + goc_ * (1 - .4 * t_)
        trong_ = phai > .5; vien = trong_ & ~binary_erosion(trong_, iterations=4) & nen_m; day_ = nen_m & binary_erosion(trong_, iterations=4) & ~binary_erosion(trong_, iterations=13); P[day_] = P[day_] * .55 + np.array((150, 108, 96)) * .32; P[vien] = (24, 20, 46)      # nét mực và bề dày tôn rách
    mem = lambda m, n=3: gaussian_filter(binary_dilation(m, iterations=n).astype(float), .7) if m.any() else m.astype(float); san, dau, con_, bong_, l1, sang = [], None, {}, {}, [], []
    c, _ = T.canh(); s_rgb, tren, day = san_sach(P, ma, cao); ve_ = np.asarray(SB.lop_them([k for t, ks in cac_mon() if t != "Vạch" and t not in ("Vòng đáp", "Đường nối") for k in ks], [SB.san_ve()], []))[..., 3] / 255.; ve_ = np.clip(gaussian_filter(binary_dilation(ve_ > .3, iterations=2).astype(float), .8), 0, 1) * (ma == 1)
    # nền Cradle: chỗ bị máy che thì lấp bằng khối cân màu
    k = [v for t, ks in cac_mon() if t == "Mạn Cradle" for v in ks]; h = ve_dai(k); tr = C.troi(); tr.alpha_composite(h); h = np.asarray(tr.convert("RGB")).astype(float); m = (ma == so["Mạn Cradle"]) | (ma == 0); mm = binary_erosion(m, iterations=5); v = (ma == so["Mạn Cradle"]) & mm; h = h * (P[v].mean(0) / h[v].mean(0)); w = gaussian_filter(binary_erosion(m, iterations=3).astype(float), 1.2)[..., None]; nen_ = h * (1 - w) + P * w
    for t in SAN:
        i = tim(t); mt = ma == i
        if t == "Mạn Cradle": san.append(dict(ten="Mạn Cradle và trời", con=[lop108("Hình", nen_, phai)])); continue
        if t == "Khoang trạm Kho": continue      # vẽ liền trong Vỏ trạm phía nam, vì tranh gốc cắt mất nửa dưới
        if not mt.any(): continue
        t_ = ten[i - 1]; cl = next((v for kk, v in c.items() if t == f"Cụm {kk}"), None); lam = []
        if t in TREN:
            tr_ = mt & (cao > .0); mt = mt & ~binary_erosion(tr_, iterations=3)
            for nm, dk in TREN[t]: q = tr_ & dk(X); l1.append(dict(ten=nm, con=[lop108("Hình", P, mem(q))]))
        if t == "Sàn bến": a = mem(mt | tren & day, 2); sr = np.where((tren & (cao > -2.05) & (cao < -1.9) & (ma == 1) | ~tren)[..., None], P, s_rgb); hv = (1 - ve_[..., None]); sr2 = sr * hv + s_rgb * (1 - hv); lam = [lop108("Vạch, ray, nắp hố", P, ve_), lop108("Tấm sàn", sr2, np.maximum(a, day))]
        else: lam = [lop108("Hình", P, mem(mt) * (phai_tram if "trạm" in t else phai))]
        if cl is not None:
            kh = cl.nen; q = Image.new("L", (RONG, CAO)); d = ImageDraw.Draw(q); [d.polygon([tuple(v / C.K.S for v in C.K.sx(x + .14, y - .1, -2)) for x, y in ((a0, c0), (b0, c0), (b0, d0), (a0, d0))], fill=120) for a0, b0, c0, d0 in kh[2 if t == "Cụm E" else 1:] if b0 - a0 > .3 and d0 - c0 > .3]; lam.append(lop108("Bóng sàn", np.zeros_like(P) + (16, 14, 34), gaussian_filter(np.asarray(q) / 255., 6) * tren))
        san.append(dict(ten=t_, con=[v for v in lam if v]))
        if t == "Tháp ăng ten":
            import vo_tram_nam as VN
            v = VN.dung(P.astype(np.float32), ma, ten, goc.astype(np.float32)); C.K.S = 1; b = v.getbbox(); v = v.crop(b); san.append(dict(ten="Vỏ trạm phía nam", con=[dict(ten="Hình", anh=v.resize((round(v.width * TL), round(v.height * TL)), Image.LANCZOS), x=round(b[0] * TL) + LE_GIAY, y=round(b[1] * TL) + LE_GIAY)]))
    for t, nm in DUNG.items(): l1.append(dict(ten=nm, con=[lop108("Hình", P, mem(ma == so[t]))]))
    # ánh sáng cộng: phần đèn đã hạ, thêm quầng mềm
    S_ = (goc - P) + np.dstack([gaussian_filter(goc[..., i] * den, 9) for i in range(3)]) * .16
    nhom = [("Đèn vòng đáp", ["Vòng đáp"]), ("Đèn mép sàn, đường nối", ["Đường nối", "Sàn bến"]), ("Đèn cửa khí", ["Trụ cửa khí bắc", "Trụ cửa khí nam", "Ngưỡng cửa khí"]), ("Đèn cọc neo", ["Cọc neo bắc", "Cọc neo nam", "Tay đỡ cọc neo nam", "Tay đỡ cọc neo bắc"]), ("Cửa sổ trạm", [t for t in ten if t.startswith("Khoang") or t == "Nền trạm"])] + [(f"Đèn {t}", [t]) for t in ten if t.startswith("Cụm")]; het = np.zeros(ma.shape, bool); L_ = S_.max(2, keepdims=True); mau = S_ / np.maximum(L_, 1) * 98; al = np.clip(L_[..., 0] / 98, 0, 1)      # màu dưới trần để PhotoCraft và game cộng ra như nhau
    DL = dict(hoa_tron="Linear Dodge"); sd = (CAO / 2 - Yp) / C.K.U * 2 + C.K.CX + C.K.CZ + 4 * R; dd = (Xp - RONG / 2) / (C.K.U * R) + C.K.CX - C.K.CZ; xs, zs = (sd + dd) / 2, (sd - dd) / 2; goc_ = np.abs(np.arctan2(zs - 36, xs - 3))      # tọa độ map ở mặt sàn bến
    def dong(nm, chu, a, phan, nen_=.62):
        """Món động kiểu chạy: lớp Nền luôn sáng, các lớp còn lại sáng lần lượt từ dưới lên trong `chu` giây."""
        con = [lop108(f"Nhịp {i}", mau, a * m) for i, m in enumerate(phan, 1)]; return dict(ten=f"{nm} (chạy {chu})", con=[v for v in con if v][::-1] + [lop108("Nền", mau, a * nen_)], **DL)
    for nm, ts in nhom:
        q = np.isin(ma, [so[t] for t in ts]); q = gaussian_filter(binary_dilation(q, iterations=4).astype(float), 2) * ~het; het |= np.isin(ma, [so[t] for t in ts]); a = al * q * (al > .02) * (phai_tram if "trạm" in nm else phai)
        if nm == "Đèn vòng đáp": sang.append(dong(nm, 2, a, [np.exp(-((goc_ - v) / .34) ** 2) * .75 for v in np.linspace(.2, np.pi - .1, 6)], .7)); continue      # sáng đuổi từ phía đông về cửa khí
        if nm == "Đèn cửa khí": tr = np.isin(ma, [so[t] for t in ts[:2]]) | binary_dilation(np.isin(ma, [so[t] for t in ts[:2]]), iterations=5); sang.append(dong("Vòng LED cửa khí", 2, a * tr, [np.full(a.shape, v) for v in (.15, .42, .6, .42)])); a = a * ~tr
        if nm.startswith("Đèn Cụm C"): m = (X > 1.55) & (X < 2.9); sang.append(dong("Màn cổng quét", 2, a * m, [np.exp(-(((Yp - v) / 13) ** 2)) * .8 for v in np.linspace(*np.percentile(Yp[(a * m) > .1], (8, 92)), 4)])); a = a * ~m
        if nm.startswith("Đèn Cụm G"): m = (X > 4.15) & (X < 6.35) & (cao > -1.05) & (cao < .1) & (P[..., 2] > P[..., 0]); m = binary_dilation(m, iterations=2); u = np.percentile(Xp[(a * m) > .25], (3, 97)); sang.append(dong("Màn điều khiển", 3, a * m, [np.exp(-(((Xp - (u[0] + (u[1] - u[0]) * v)) / ((u[1] - u[0]) / 5.5)) ** 2)) * .6 for v in (.16, .5, .84)])); a = a * ~m
        sang.append(lop108(nm, mau, a, **DL))
    u, v = (q / C.K.S for q in C.K.sx(6.1, 31.83, 2.72)); sang.append(lop108("Đèn cẩu (chớp 3)", np.zeros_like(P) + (150, 100, 46), np.exp(-((Xp - u) ** 2 + (Yp - v) ** 2) / (2 * 15 ** 2)) * .95, **DL))
    tm = ma == so["Tháp ăng ten"]; tt = []
    for j, (x, zz, b) in enumerate(((3.2, 47.5, 1.2), (8.6, 50, .9), (13.6, 47, -1.3), (1.8, 53.5, -2.3), (18.5, 45.5, 1.3)), 1): u, v = (q / C.K.S for q in C.K.sx(x - .78, zz - .78, b - 2 + .24)); g = np.exp(-(((np.mgrid[:CAO, :RONG][1] - u) ** 2 + (np.mgrid[:CAO, :RONG][0] - v) ** 2) / (2 * 13 ** 2))); sang.append(lop108(f"Đèn tháp {j} (chớp {3 + j % 3})", np.zeros_like(P) + (150, 100, 46), g * .95 * phai, hoa_tron="Linear Dodge"))
    cs = np.asarray(Image.open(CB / "den-cua-so.png")).astype(float); a = cs.max(2); from scipy.ndimage import label; l_, n_ = label(a > 6)
    for j in range(1, n_ + 1): q = l_ == j; am = cs[q][:, 0].sum() > cs[q][:, 2].sum(); sang.append(lop108("Cửa sổ Cradle ấm" if am else f"Cửa sổ Cradle lạnh {j}", cs / np.maximum(a[..., None], 1) * 110, np.clip(a / 110, 0, 1) * q * phai, hoa_tron="Linear Dodge"))
    con = huong(thu); moc = next(v for v in con if v["ten"].startswith("Mốc")); trong = [dict(ten="(thả hình vào nhóm này)", anh=moc["anh"], x=moc["x"], y=moc["y"], hien=False)]; Q = dict(hoa_tron="Pass Through"); sang = [v for v in sang if v]
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=con), dict(ten="L0 Tiền cảnh", con=lop_l0(), **Q), dict(ten="Ánh sáng", con=sang[::-1], **Q), dict(ten="L1 Đồ", con=l1, **Q), dict(ten="Sàn", con=san[::-1], **Q)] + [dict(ten=t, con=trong, **Q) for t in ("L2 Gần", "L3 Giữa", "L4 Xa")]
    nhe = lambda ds, c="": [w for v in ds for w in (nhe(v["con"], c + v["ten"] + "/") if "con" in v else [(v["anh"].width * v["anh"].height * 4e-6, c + v["ten"])])]; print("nặng nhất:", [(round(a), b) for a, b in sorted(nhe(cay), reverse=True)[:9]])
    with tempfile.TemporaryDirectory() as t: a, b = Path(t) / f"{ra.stem}.psd", Path(t) / f"{ra.stem}.pcraft"; FV.psd(a, GIAY, cay); FV.cli("convert", a, b); ra.write_bytes(b.read_bytes())
    def nang(ds): return sum(nang(v["con"]) if "con" in v else v["anh"].width * v["anh"].height * 4e-6 for v in ds)
    print(f"{ra.name}: {GIAY[0]} x {GIAY[1]}, {len(san)} món Sàn, {len(l1)} món L1, {len(sang)} đèn, {ra.stat().st_size / 1e6:.0f} MB trên đĩa, khoảng {nang(cay):.0f} MB bộ nhớ lớp")
if __name__ == "__main__" and sys.argv[1] == "dung": dung(Path(sys.argv[2]), Path(sys.argv[3]))
