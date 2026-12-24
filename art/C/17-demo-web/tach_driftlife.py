"""ART-61 nhóm 1: bốn Driftlife bản chốt (driftlife/chinh/v2, chỉ đọc) thành hình cho Demo web, kèm icon LIV và SMP 111 đến 114.
Không sinh ảnh: chỉ thu theo hệ số của tờ trang-thai-*-v3, tô lại màu đòn, bỏ vành ngoài của phóng điện.
python -B -X utf8 tach_driftlife.py -> greybox-web/anh/tam-concept/C/*.webp, khai-bao-C.json, tám icon ở tam-concept/B, to-kiem-C.png"""
import colorsys, importlib.util, io, json, subprocess, time
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter, label
C = Path(__file__).resolve().parent; V2 = C.parent / "16-concept-art-v2"; NGUON = V2 / "driftlife/chinh/v2"; ANH = C.parents[2] / "projects/game-moi/greybox-web/anh"; RA = ANH / "tam-concept/C"
_s = importlib.util.spec_from_file_location("dung_tt", V2 / "driftlife/trang-thai/dung.py"); dung = importlib.util.module_from_spec(_s); _s.loader.exec_module(dung); f, co = dung.f, dung.co

U, LE, CU = 216, 4, "a5f15b3"      # px mỗi u, mép trong suốt, commit còn hình cũ
VANG, DO = (229, 166, 46), (224, 72, 60)      # #E5A62E, #E0483C trong luat-style-sinh-vat.md
VIEN_RAY, VIEN_KRILL = (196, 224, 250), (240, 214, 255)      # viền sáng Skitter Ray theo tờ v3. Viền Sting Krill cho khỏi chìm trên ống tím
# dáng: trạng thái -> (tên file, px game ở 108 px mỗi u cho mỗi px hình, theo trang_thai.py, trang_thai_v2.py, dang_v2.py bên nhánh Art)
K1, K2, K4 = 58 / 1406, 112 / 1218, 56 / 1734
DANG = {
    "driftmoth": {"drift": ("thuong", K1), "alert": ("canh-giac", .066), "flee": ("bi-bat", .066), "stasis": ("te-liet", .066), "dead": ("chet-b3", .054)},
    "skitter-ray": {"drift": ("thuong", K2), "alert": ("canh-giac", K2 * 1.85), "flee": ("luot-chay", K2 * 1.85), "stasis": ("te-liet-b3", .145), "dead": ("chet-b3", 108 / 512)},
    "sting-krill": {"drift": ("thuong", K4), "alert": ("canh-giac", K4 * 1.85), "attack": ("bao-lao-chich", 56 / 809), "stasis": ("te-liet", K4 * 1.85), "dead": ("chet-b2", .046)},
    "arc-eel": {"drift": ("thuong", 112 / 1205), "alert": ("canh-giac", .17), "attack": ("bao-lao-can-b2", 216 / 952 / 1.5), "attack2": ("bao-phong-dien-lo-xo-b2", 216 * 1.2 / 1589), "stasis": ("te-liet-b2", 216 / 952), "dead": ("chet-b2", 185 / 681)}}
# mã, loài, r va chạm (CreatureStats.csv), nửa khung cũ, hệ số chung để drift dài bằng hình cũ theo u: sải cánh 0,47, mũi tới chót đuôi 1,36, càng tới đuôi 0,39. Arc Eel thân duỗi 2,0 u như cũ
LOAI = {"DL-G01": ("driftmoth", .4, (72, 64), .47 / (58 / 108)), "DL-G02": ("skitter-ray", .5, (154, 100), .97), "DL-G04": ("sting-krill", .35, (66, 54), .39 / (56 / 108)), "DL-G05": ("arc-eel", .7, (214, 138), 1)}
PHONG = dict.fromkeys((("arc-eel", "drift"), ("arc-eel", "alert")), 1.35 / (112 / 108))      # GDM: hai dáng cuộn chữ S phóng cho drift cao 1,35 u, gần bằng vòng va chạm 1,4 u. Chung hệ số để đổi trạng thái không giật
TEN = {"DL-G01": "Driftmoth", "DL-G02": "Skitter Ray", "DL-G04": "Sting Krill", "DL-G05": "Arc Eel"}; MA = {"driftmoth": 111, "skitter-ray": 112, "sting-krill": 113, "arc-eel": 114}
TT = ("drift", "alert", "flee", "attack", "attack2", "stasis", "dead")


def luu(im, p, **k):
    b = io.BytesIO(); im.save(b, p.suffix[1:], **k)
    for i in range(6):      # OneDrive đang đồng bộ thì khóa file một lát
        try: return p.write_bytes(b.getvalue())
        except OSError:
            if i == 5: raise
            time.sleep(1)


def mo(ten): return Image.open(NGUON / f"{ten}.png").convert("RGBA")


def doi(im, tu, den, moc):
    """Đổi điểm đậm màu trong dải sắc `tu` (0..255) sang màu `den`, giữ sáng tối. Công thức mau_don_v3.py bên nhánh Art."""
    a = np.array(im); hsv = np.array(Image.fromarray(a[..., :3]).convert("HSV")).astype(float); h, s, v = np.moveaxis(hsv, 2, 0); chon = (((h - tu[0]) % 256) <= (tu[1] - tu[0]) % 256) & (s > 60)
    hd, sd, vd = colorsys.rgb_to_hsv(*(c / 255 for c in den)); hsv[chon] = np.stack([np.full_like(h, hd * 255), s * .2 + sd * 255 * .8, np.clip(v * vd * 255 / moc, 0, 255)], -1)[chon]
    a[..., :3] = np.array(Image.fromarray(hsv.clip(0, 255).astype("uint8"), "HSV").convert("RGB")); return Image.fromarray(a)


def bo_vanh(im):
    """Bỏ vành răng cưa ngoài cùng của phóng điện: mảng rời ôm gần trọn khung ảnh."""
    a = np.array(im); l, n = label(a[..., 3] > 20, np.ones((3, 3))); x = [np.ptp(np.nonzero((l == i).any(0))[0]) for i in range(1, n + 1)]; vanh = [i + 1 for i, w in enumerate(x) if w > .95 * im.width]; assert len(vanh) == 1, "không tách được vành"; a[l == vanh[0], 3] = 0; return Image.fromarray(a)


def dang(loai, tt, vien_krill=True):
    """Hình nguồn của một trạng thái, đã đúng màu đòn, đầu quay sang trái, và px game mỗi px hình."""
    ten, k = DANG[loai][tt]; im = mo(f"{loai}-{ten}")
    if tt == "attack": im = doi(im, (240, 14), VANG, 240)      # đòn hẹp, thẳng: vàng
    if tt == "attack2": im = doi(bo_vanh(im), (160, 245), DO, 200)      # đòn vùng: đỏ
    if (loai, tt) == ("driftmoth", "flee"): im = ImageOps.mirror(im)      # hình gốc bay sang phải
    if loai == "skitter-ray" and tt != "dead":      # như noi() của trang_thai_v3.py: vạch trắng rõ hơn, viền sáng 1,2 px game
        a = np.array(im); c = a[..., :3].astype(int); a[(c.max(-1) > 200) & (np.ptp(c, -1) < 34), :3] = (255, 255, 250); im = dung.vien(Image.fromarray(a), max(2, round(1.2 / k)), VIEN_RAY)
    if vien_krill and loai == "sting-krill" and tt in ("drift", "alert", "stasis"): im = dung.vien(im, max(2, round(1.2 / k)), VIEN_KRILL)      # Art Lead chọn: báo đòn để vàng đậm, con chết không nổi hơn con sống
    return im, k


def dat(im, s):
    """Đặt hình đã thu s lần lên khung to, tâm khung là trọng tâm hình."""
    to = Image.new("RGBA", (4 * U, 4 * U)); q = co(im, s); to.alpha_composite(q, (2 * U - q.width // 2, 2 * U - q.height // 2)); a = np.asarray(to).copy(); a[a[..., 3] < 10] = 0; w = a[..., 3].astype(float); y, x = np.mgrid[:4 * U, :4 * U]
    return Image.fromarray(a).transform(to.size, Image.AFFINE, (1, 0, round((w * x).sum() / w.sum()) - 2 * U, 0, 1, round((w * y).sum() / w.sum()) - 2 * U))


def tach():
    hinh, bang, use = {}, {}, {}
    for ma, (loai, r, cu, he) in LOAI.items():
        o = {t: dat(im, k * U / 108 * he * PHONG.get((loai, t), 1)) for t in DANG[loai] for im, k in [dang(loai, t)]}; s = 2 * U; b = [im.getbbox() for im in o.values()]
        ban = [max(c, -(-(max(max(s - q[i], q[i + 2] - s) for q in b) + LE) // 2) * 2) for i, c in enumerate(cu)]      # nửa khung chung cả loài, chỉ nới khi hình mới to hơn khung cũ
        if ban != list(cu): print(ma, "khung đổi", [2 * c for c in cu], "->", [2 * c for c in ban])
        for t, im in o.items(): hinh[ma, t] = im = im.crop((s - ban[0], s - ban[1], s + ban[0], s + ban[1])); luu(im, RA / f"{ma}_{t}.webp", quality=90, method=6)
        for t in ("drift", "alert", "flee", "attack", "stasis", "dead", "attack2"):
            g = t if t in o else "alert" if t == "flee" else None      # hai loài dữ không bỏ chạy, dùng tạm hình cảnh giác
            if g: bang[f"{ma}_{t}"] = {"type": "sprite", "file": f"tam-concept/C/{ma}_{g}.webp", "pxPerU": U, "anchorUp": ban[1], "base": {"r": r}, **({} if t == "drift" else {"state": t}), "nguon": f"art/C/16-concept-art-v2/driftlife/chinh/v2/{loai}-{DANG[loai][g][0]}.png"}
        use[ma] = [n for n in bang if n.startswith(ma)]
    (RA / "khai-bao-C.json").write_text(json.dumps({"images": bang, "use": use}, ensure_ascii=False, indent=2) + "\n", "utf8"); return hinh, bang


def kiem(hinh, bang):
    for (ma, t), im in hinh.items():
        w, h = im.size; a = np.asarray(im.getchannel("A")); assert w % 4 == h % 4 == 0 and not (a[:LE].any() or a[-LE:].any() or a[:, :LE].any() or a[:, -LE:].any()), (ma, t)
        assert im.size == hinh[ma, "drift"].size and bang[f"{ma}_{t}"]["anchorUp"] * 2 == h; y, x = np.mgrid[:h, :w]; e = np.hypot((a * x).sum() / a.sum() - w / 2, (a * y).sum() / a.sum() - h / 2) / U; assert e < .02, (ma, t, e)
    dung_ = {Path(b["file"]).name for b in bang.values()}; thua = {p.name for p in RA.glob("*.webp")} - dung_; assert not thua, ("file thừa", thua); tong = sum(p.stat().st_size for p in RA.iterdir()); assert tong < 1.5e6; print(len(hinh), "hình,", round(tong / 1024), "KB"); return tong


# ---------------------------------------------------------------- icon mẫu sống, mẫu chết
def khay():
    """Khay của ic_smp111 cũ, xóa con vật bên trong: lấp bằng màu lòng khay kề bên, giữ vành và nét gạch."""
    im = Image.open(V2 / "icon-vat-pham/ic_smp111_mau_chet.png").convert("RGBA"); a = np.asarray(im).astype(float); L = a[..., :3].mean(2); m = Image.new("L", im.size); ImageDraw.Draw(m).polygon([(60, 212), (75, 200), (180, 168), (335, 124), (352, 130), (446, 240), (446, 258), (398, 282), (165, 348), (146, 348)], fill=255)
    trong = np.asarray(m) > 0; con = binary_dilation(trong & (gaussian_filter(L, 1.5) > 74), iterations=9) & trong; i = distance_transform_edt(~(trong & ~con), return_distances=False, return_indices=True); g = np.random.default_rng(2).normal(size=(*L.shape, 1)) * 2
    nen = np.stack([gaussian_filter(a[..., c][i[0], i[1]], 14) for c in range(3)], 2) + g; w = gaussian_filter(con.astype(float), 1.5)[..., None] * trong[..., None]; a[..., :3] = a[..., :3] * (1 - w) + nen * w; return Image.fromarray(a.clip(0, 255).astype("uint8"))


VET = {111: [(256, 262, 214, 196, 226), (256, 262, 240, 200, 222), (256, 262, 226, 312, 336), (256, 262, 250, 315, 333)], 112: [(250, 250, 200, 228, 256), (250, 250, 226, 232, 252), (250, 250, 200, 48, 76), (250, 250, 226, 52, 72)],
       113: [(262, 252, 205, 318, 344), (262, 252, 231, 322, 340), (262, 252, 185, 100, 128), (262, 252, 211, 104, 124)], 114: [(262, 262, 200, 318, 348), (262, 262, 226, 322, 344), (262, 262, 200, 140, 168), (262, 262, 226, 144, 164)]}      # vệt động theo ghep_mon.py
SONG = {111: 384, 112: 430, 113: 420, 114: 430}; CHET = {111: (300, 17, 0, 0), 112: (270, 6, 4, -4), 113: (300, 14, 0, -2), 114: (300, 14, 2, 0)}      # cạnh dài. Mẫu chết: bề ngang, góc xoay, dời x, y


def icon():
    """Tám icon 512 px, khổ và kiểu viền như bộ cũ. nhom_b.py gọi hàm này nên chạy lại bên đó không ra hình cũ."""
    ra, k = {}, khay()
    for loai, so in MA.items():
        o = Image.new("RGBA", (2048, 2048)); d = ImageDraw.Draw(o)
        for day, mau in ((17, "#1B2344"), (9, "#F3EFE6")):
            for x, y, r, a, b in VET[so]:
                for t in np.radians(np.linspace(a, b, 160)): u, v = 4 * (x + r * np.cos(t)), 4 * (y + r * np.sin(t)); d.ellipse((u - 2 * day, v - 2 * day, u + 2 * day, v + 2 * day), fill=mau)
        o = o.resize((512, 512), Image.LANCZOS); c = mo(f"{loai}-thuong"); c = dung.vien(co(c, SONG[so] / max(c.size)), 6, (216, 226, 245)); o.alpha_composite(c, ((512 - c.width) // 2, (512 - c.height) // 2)); ra[f"LIV-{so}"] = o
        w, goc, dx, dy = CHET[so]; c = mo(f"{loai}-{DANG[loai]['dead'][0]}"); a = np.array(c).astype(float); L = a[..., :3] @ [.299, .587, .114]; a[..., :3] = a[..., :3] * .3 + L[..., None] * .7; c = Image.fromarray(a.astype("uint8")); c = co(c, w / c.width).rotate(goc, Image.BICUBIC, expand=True)
        o = k.copy(); x, y = 253 + dx - c.width // 2, 230 + dy - c.height // 2; b = Image.new("RGBA", o.size); q = Image.new("RGBA", c.size, (18, 20, 34, 255)); q.putalpha(c.getchannel("A").point(lambda v: v * 6 // 10)); b.paste(q, (x + 6, y + 9)); o.alpha_composite(b.filter(ImageFilter.GaussianBlur(4))); o.alpha_composite(c, (x, y)); ra[f"SMP-{so}"] = o
    return ra


def ghi_icon():
    """Khổ 128 px như o128() của nhom_b.py. Chỉ sửa đúng tám hình và nguồn của chúng trong khai-bao-B.json."""
    p = ANH / "tam-concept/B/khai-bao-B.json"; kb = json.loads(p.read_text("utf8")); ra = icon()
    for t, im in ra.items(): m = ImageOps.contain(im.crop(im.getbbox()), (116, 116), Image.LANCZOS); o = Image.new("RGBA", (128, 128)); o.paste(m, ((128 - m.width) // 2, (128 - m.height) // 2)); luu(o, ANH / f"tam-concept/B/{t}.webp", quality=90, alpha_quality=100, method=6); kb["images"][t]["nguon"] = "C/17-demo-web/tach_driftlife.py"
    p.write_text(json.dumps(kb, ensure_ascii=False, indent=1) + "\n", "utf8"); return ra


# ---------------------------------------------------------------- tờ kiểm
def nen_map(tam, h):
    """Dải bãi vỡ thật ở 83 px mỗi u, dựng bằng code map."""
    import sys; sys.path.insert(0, str(V2 / "map-ngoai")); import bai, dang as D; [D.J.__setitem__(k, []) for k in ("oxygen_cache", "beacon", "hazard", "tai_nguyen")]; m = bai.Khu(83, tam, (960, h / 2), (1920, h)); bai.canh(m, None); return m.to.convert("RGB")


def ong_tim():
    """Ống tím #5C37AA của tranh xác tàu, xoay nằm ngang rồi lật gương nối cho đủ bề ngang tờ."""
    a = Image.open(C.parent / "15-style-citizen-sleeper/map/07-xac-lon-1920.png").convert("RGB").crop((1140, 560, 1700, 1040)).rotate(-26, Image.BICUBIC, center=(280, 240)); b = np.asarray(a).astype(int); m = np.abs(b - (92, 55, 170)).sum(2) < 90; y = int(np.median(np.nonzero(m[:, 200:360])[0])); a = a.crop((190, y - 21, 370, y + 21)).resize((527, 123), Image.LANCZOS); o = Image.new("RGB", (1920, 123)); [o.paste(a if i % 2 else ImageOps.mirror(a), (i * 527, 0)) for i in range(4)]; return o


def to_kiem(hinh, ic):
    S = 83; doc = lambda ma, t: Image.open(io.BytesIO(subprocess.run(["git", "show", f"{CU}:projects/game-moi/greybox-web/anh/tam-concept/{t}"], cwd=C.parents[2], capture_output=True, check=True).stdout)).convert("RGBA")
    def net(im, k): q = co(im, k); o = Image.new("RGBA", (q.width + 8, q.height + 8)); o.paste(q, (4, 4)); v = Image.new("RGBA", o.size, (24, 24, 28, 255)); v.putalpha(o.getchannel("A").filter(ImageFilter.MaxFilter(5))); v.alpha_composite(o); return v      # viền ngoài 2 px như code game vẽ
    viet = Image.open(V2 / "nhan-vat/dang/viet-bay-1.png").convert("RGBA"); viet = viet.crop(viet.getbbox()); viet = net(viet, S / viet.height); CAO = {"DL-G01": 66, "DL-G02": 112, "DL-G04": 62, "DL-G05": 130}; X = lambda i: 385 + i * 233
    def vong(ma, xs, cy):      # vòng va chạm của Arc Eel nằm trên mặt bay, nhìn xiên 45 độ nên dẹt còn 0,71
        if ma != "DL-G05": return
        l = Image.new("RGBA", to.size); e = ImageDraw.Draw(l); a = LOAI[ma][1] * S; [e.ellipse((x - a, cy - a * .7071, x + a, cy + a * .7071), fill=(255, 220, 90, 46), outline=(255, 220, 90, 190), width=2) for x in xs]; to.paste(l, (0, 0), l)
    H = 2010; to = Image.new("RGB", (1920, H), "#121236"); d = ImageDraw.Draw(to); dan = lambda q, x, y: to.paste(q, (round(x - q.width / 2), round(y - q.height / 2)), q); chu = lambda x, y, t, n=16, b=False, m="#F3EFE6", neo="la": d.text((x, y), t, font=f(n, b), fill=m, anchor=neo, stroke_width=2 if n < 20 else 0, stroke_fill="#121236")
    chu(24, 12, "ART-61, bốn Driftlife bản chốt, 83 px mỗi u, viền ngoài 2 px như game vẽ", 26, True); chu(1896, 20, "Ảnh AI, concept", 16, neo="ra"); [chu(X(i), 62, t, 17, True, neo="mm") for i, t in enumerate(TT)]; y = 78
    cu = {}
    for ma, t in hinh: cu[ma, t] = doc(ma, f"C/{ma}_{t}.webp")
    to.paste(nen_map((60, 20), 2 * sum(CAO.values())), (0, y))
    for ma, h in CAO.items():
        for bo, ten in ((cu, "cũ"), (hinh, "mới")):
            chu(16, y + h / 2 - 10, f"{TEN[ma]}, {ten}", 17, True); ten == "mới" and dan(viet, 235, y)
            vong(ma, [X(i) for i, t in enumerate(TT) if (ma, t) in hinh], y + h / 2)
            for i, t in enumerate(TT):
                if (ma, t) in hinh: dan(net(bo[ma, t], S / U), X(i), y + h / 2)
            y += h
    y += 6; to.paste(nen_map((190, 12), sum(CAO.values())), (0, y))
    for ma, h in CAO.items():
        chu(16, y + h / 2 - 10, f"{TEN[ma]}, xác tàu", 17, True); dan(viet, 205 + 60 * (ma in ("DL-G02", "DL-G05")), y + h / 2); vong(ma, [X(i) for i, t in enumerate(TT) if (ma, t) in hinh], y + h / 2); [dan(net(hinh[ma, t], S / U), X(i), y + h / 2) for i, t in enumerate(TT) if (ma, t) in hinh]; y += h
    y += 6; ong = ong_tim(); to.paste(ong, (0, y)); to.paste(ong, (0, y + 123)); he = LOAI["DL-G04"][3]
    for j, (v, ten) in enumerate(((False, "Sting Krill, không viền"), (True, "Sting Krill, bản dùng"))):
        cy = y + 62 + j * 123; chu(16, cy - 10, ten, 17, True); dan(viet, 300, cy)
        for i, t in enumerate(("drift", "alert", "attack", "stasis", "dead")): im, k = dang("sting-krill", t, v); im = dat(im, k * U / 108 * he); dan(net(im, S / U), 400 + i * 120, cy); dan(net(im, 2 * S / U), 1050 + i * 180, cy)
    chu(385, y + 4, "83 px mỗi u", 14); chu(1010, y + 4, "Phóng gấp đôi để soi", 14); y += 252; to.paste("#E8E6E1", (0, y, 1920, y + sum(CAO.values())))
    for ma, h in CAO.items():
        d.text((16, y + h / 2 - 10), f"{TEN[ma]}, tô đen", font=f(17, True), fill="#121236"); [to.paste("#121236", (round(X(i) - q.width / 2), round(y + h / 2 - q.height / 2)), q.getchannel("A")) for i, t in enumerate(TT) if (ma, t) in hinh for q in [co(hinh[ma, t], S / U)]]; y += h
    y += 10; to.paste("#1B2050", (0, y, 1920, H)); chu(16, y + 40, "Icon 96 px: cũ, mới. Rồi mới ở 48 px", 16)
    for i, t in enumerate(sorted(ic)):
        for j, im in enumerate((doc(None, f"B/{t}.webp"), Image.open(ANH / f"tam-concept/B/{t}.webp").convert("RGBA"))): dan(im.resize((96, 96), Image.LANCZOS), 370 + i * 200 + j * 90, y + 52)
        dan(im.resize((48, 48), Image.LANCZOS), 415 + i * 200, y + 128); chu(415 + i * 200, y + 162, t, 14, neo="mm")
    assert y + 172 <= H, y; luu(to, C / "to-kiem-C.png", optimize=True)


if __name__ == "__main__": h, b = tach(); kiem(h, b); to_kiem(h, ghi_icon())
