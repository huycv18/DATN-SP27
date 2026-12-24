"""Xuất toàn bộ hình D1 (ART-52): python -B -X utf8 xuat.py [mã hoặc đầu mã ...], bỏ trống là tất cả. "do" là chỉ đo lại chân trên file đã có.
Ra WebP ở greybox-web/anh/, khai-bao-d1.json (dòng mẫu cho bang-anh.json), cong-thuc-than-tau.json và bang-d1.md. Đổi cỡ, định dạng thì sửa DINH_DANG, HE_SO rồi chạy lại."""
import json, sys, time
from multiprocessing import Pool
from pathlib import Path
from PIL import ImageDraw
from mon import *
D = Path(__file__).resolve().parent; RA_ = D.parents[2] / "projects/game-moi/greybox-web/anh"
DINH_DANG, CHAT_LUONG, HE_SO = "webp", 88, 1      # HE_SO nhân px mỗi u của mọi hình
CO_LAI = {"ENV-26_a": .825, "ENV-26_on_a": .825, "ENV-27_a": .72, "ENV-27_used_a": .72, "ENV-16_a": .67}      # ART-58: thu vật về đúng tỉ lệ với người, mon.py giữ nguyên. Nét chia lại cho hệ số để dày bằng vật khác. base của Beacon, Cache giữ bằng Radius trong GreyboxShape, vì code phóng hình theo tỉ số hai số đó. Phao là vật trang trí, base thu theo hình
DA_ = [f"ENV-07_{t}" for t in "abcdef"]
# khóa trong use. Dòng đầu là khóa Tech Lead đã chốt (đầu greybox-web/anh/DANH-SACH.md và KIEN-TRUC.md), dòng "đề xuất" là khóa code chưa có
USE = {"Wreck": ["VL-xac"], "Asteroid": DA_, "cluster": ["VL-moc"] + DA_, "bank": ["VL-bo"] + DA_, "rim": DA_, "plug": ["plug_a", "plug_b"], "keel": ["VL-keel"], "keel:floor": ["VL-keel_floor"], "keel:roof": ["VL-keel_roof"], "beacon": ["ENV-26_a", "ENV-26_on_a"], "cache": ["ENV-27_a", "ENV-27_used_a"], "H01": ["ENV-28_a"],
       "L2": ["ENV-09_a", "ENV-09_b", "ENV-09_c", "ENV-11_a", "ENV-11_b"], "L3": ["ENV-09_a", "ENV-09_b", "ENV-09_da_a", "ENV-09_da_b", "ENV-09_da_c"]} | {f"pocket:NG-{i}": [f"ngach-{i:02d}"] for i in range(1, 11)}
HUONG = ("x", "xz", "z", "nxz", "nx", "nxnz", "nz", "xnz")      # ống xì theo hướng thổi, mỗi nấc 45 độ
USE |= {"corridor:buoy": ["ENV-16_a"], "H02:end": ["ENV-29_a"]} | {f"H03:{45 * i}": [f"ENV-31_{t}_a"] for i, t in enumerate(HUONG)} | {"Shatterline:cluster": ["ENV-33_a", "ENV-33_b"], "roof:decal": [f"VL-dan_{t}" for t in ("tam-va", "luoi-thong-gio", "vet-nut", "thung", "vach-son")]}      # đề xuất
def ghi(im, ten): im.save(RA_ / f"{ten}.{DINH_DANG}", quality=CHAT_LUONG, method=6, exact=True, lossless=ten.startswith("VL-"))      # texture nén không mất để giữ hạt và không lộ mạch lát
def chan(b):
    """Đường viền chân trên màn, u: (phải, lên)."""
    if "r" in b: t = np.linspace(0, 2 * pi, 180, endpoint=False); return np.stack([b["r"] * np.cos(t), b["r"] * np.sin(t) * R], 1)
    w, d = b["w"] / 2, b["d"] / 2; e = np.linspace(-1, 1, 60); q = [(w * a, d) for a in e] + [(w, d * a) for a in e] + [(w * a, -d) for a in e] + [(-w, d * a) for a in e]; return np.array([(R * (x - z), .5 * (x + z)) for x, z in q])
def do_khop(im, neo, U, b):
    """Lệch chân, u: phần viền chân nửa trước hở ra ngoài hình (hở) và phần hình thò xuống dưới chân (thò)."""
    al = np.asarray(im.getchannel("A")) > 127; H, W = al.shape; c = chan(b); truoc = c[c[:, 1] <= 0]; xa = distance_transform_edt(~al); x = np.clip((W / 2 + truoc[:, 0] * U).astype(int), 0, W - 1); y = np.clip((H - neo - truoc[:, 1] * U).astype(int), 0, H - 1); ho = xa[y, x].max() / U
    n = Image.new("L", (W, H)); ImageDraw.Draw(n).polygon([(W / 2 + a * U, H - neo - e * U) for a, e in c], fill=255); n = np.asarray(n) > 0; tren = np.zeros_like(n); cot = n.any(0); day = H - 1 - n[::-1].argmax(0); Y = np.arange(H)[:, None]; tren = cot & (Y <= day); vung = tren if tren.any() else n; tho = (distance_transform_edt(~vung) * al).max() / U
    return round(float(ho), 2), round(float(tho), 2)
def lam(ten):
    t0 = time.time(); f, k = MON[ten]; canh, chat, khung, son = f(); U = round(k["U"] * HE_SO); co = CO_LAI.get(ten, 1); k = k | {"base": {"r": round(k["base"]["r"] * co, 2)}} if ten == "ENV-16_a" else k; im, neo = ve(canh, chat, khung, round(U * co), son, **{a: k[a] / co if a == "net" else k[a] for a in ("net", "hat", "nguong", "sau", "dam") if a in k}); ghi(im, ten)
    if k.get("lop"): neo = round(neo)      # mảnh nền: gốc khối đã đặt ở tâm mặt trên
    ho, tho = do_khop(im, neo, U, k["base"]) if "base" in k and not k.get("lop") else ("-", "-"); print(ten, im.size, neo, "hở", ho, "thò", tho, round(time.time() - t0), "s", flush=True)
    return ten, dict(type="sprite", file=f"{ten}.{DINH_DANG}", pxPerU=U, anchorUp=neo, **({"base": k["base"]} if "base" in k else {}), **({"state": k["state"]} if "state" in k else {}), **({"banKinh": [1.6, 4.7] if "_to_" in ten else [0, 1.6]} if ten.startswith("ENV-07") else {})), dict(dung=k["dung"], co=im.size, ho=ho, tho=tho)

# ---------------------------------------------------------------- phần B: vật liệu lát của thân tàu, 108 px mỗi u
NEN = np.array((118, 110, 137), float); TONG = {"xac": NEN, "moc": NEN * 1.1, "bo": NEN * (.54, .564, .672), "keel": NEN * 1.02}      # xác thường, cụm mốc và The Keel, bờ đặc
def nhieu(w, h, mam, mo): n = np.random.default_rng(mam).normal(size=(h, w)); a = gaussian_filter(n, mo, mode="wrap"); b = gaussian_filter(n, mo * 3, mode="wrap"); a = a / a.std() - .7 * b / b.std(); a = a + .8 * (a - np.roll(a, (3, 3), (0, 1))); return (a - a.mean()) / a.std()
def vat_lieu(tong, mat, kieu):
    """Mặt nóc 4 x 4 u, mặt bên 4 x 2,5 u, lát liền mạch. Sáng đều vì code tự nhân 0,82 và 0,56. Đường ghép tấm nằm ở công thức, không nằm ở đây."""
    U = round(108 * HE_SO); w, h = 4 * U, 4 * U if mat == "top" else round(2.5 * U); S = 3; g = np.random.default_rng(ord(kieu) * 7 + (mat == "side")); nen = TONG[tong] if mat == "top" else TONG[tong] * (.95, .92, 1.14)
    o = np.ones((h, w, 3)) * nen * (1 + (.018 if mat == "top" else .034) * nhieu(w, h, 11 + (mat == "side"), 1.5)[..., None])
    l = Image.new("L", (3 * w * S // 1, h * S * (3 if mat == "top" else 1))); d = ImageDraw.Draw(l); u = U * S      # nét vẽ trên ô 3 x 3 rồi gập lại cho liền mạch
    def net(p, day): [d.line([((x + 4 * i) * u, (y + 4 * j) * u) for x, y in p], fill=255, width=max(1, round(day * u)), joint="curve") for i in range(3) for j in range(3 if mat == "top" else 1)]
    if kieu == "b":      # chỉ ô b có dấu, dùng thưa, để vách dài không thấy dấu lặp mỗi 4 u
        x, y = g.uniform(1, 3), g.uniform(.6, 1.9); net([(x - .08, y - .08), (x + .08, y + .08)], .02); net([(x - .08, y + .08), (x + .08, y - .08)], .02)
        x, y = g.uniform(.6, 3.4), g.uniform(.5, 1.9); [net([(x + .16 * k, y), (x + .16 * k + .03, y)], .035) for k in range(3)]
    a = np.asarray(l.resize((3 * w, h * (3 if mat == "top" else 1)), Image.BOX)).astype(float) / 255; a = a.reshape(-1, h, 3, w).max((0, 2))[..., None] * .8; return Image.fromarray(np.clip(o * (1 - a) + MUC * .72 * a, 0, 255).astype("uint8"))
def keel(phan):
    """floor: sàn lòng tàu 6 x 4 u, sườn ngang mỗi 6 u. roof: nóc che lòng 8 x 8 u, cùng màu nóc thân, một đường ghép ngang và một dọc. Trục ngang của ảnh là trục dài của thân (30 độ trên map)."""
    U = round(108 * HE_SO); w, h, nen, hat = (6, 4, np.array((74, 74, 112), float), .03) if phan == "floor" else (8, 8, TONG["keel"], .018); X, Y = np.meshgrid((np.arange(w * U) + .5) / U, (np.arange(h * U) + .5) / U); o = np.ones((h * U, w * U, 3)) * nen * (1 + hat * nhieu(w * U, h * U, 21 + w, 1.5)[..., None]); aa = lambda d, r: np.clip((r - d) * U + .5, 0, 1)[..., None]; to = lambda o, m, c: o * (1 - m) + np.array(c) * m
    if phan == "floor":
        x = np.abs((X - 3)); o = to(o, aa(x, .2), nen * .74); o = to(o, aa(np.abs(x - .2), .018), MUC * .72); o = to(o, aa(np.abs(Y - 2), .016) * (np.mod(X, .5)[..., None] < .42), MUC * .9)
        for y in (.5, 1.5, 2.5, 3.5): o = to(o, aa(np.hypot(x, Y - y), .045), MUC * .8)
    else: o = to(o, aa(np.abs(X - 4), .02), MUC * .72); o = to(o, aa(np.abs(Y - 4), .02) * (np.mod(X, .5)[..., None] < .42), MUC * .72)
    return Image.fromarray(np.clip(o, 0, 255).astype("uint8"))
def dan_noc():
    """Miếng dán nóc, vẽ phẳng nhìn thẳng từ trên, code chiếu theo mặt nóc như texture."""
    U, S = round(108 * HE_SO), 4; u = U * S; ra = {}; m = tuple((MUC * .72).astype(int)) + (255,); mau = lambda k: tuple(np.clip(NEN * k, 0, 255).astype(int)) + (255,)
    def tam(w, h): i = Image.new("RGBA", (round(w * u), round(h * u)), (*mau(1)[:3], 0)); return i, ImageDraw.Draw(i)
    P = lambda q: [(x * u, y * u) for x, y in q]
    def vien(d, q, mau_, day=.045): d.polygon(P(q), fill=mau_); d.line(P(q + q[:2]), fill=m, width=round(day * u), joint="curve")
    i, d = tam(2, 1.6); vien(d, [(.15, .3), (.35, .12), (1.8, .16), (1.86, 1.2), (1.6, 1.46), (.12, 1.4)], mau(1.09)); [d.ellipse((x * u - .035 * u, y * u - .035 * u, x * u + .035 * u, y * u + .035 * u), fill=m) for x, y in ((.36, .36), (1.62, .36), (1.6, 1.2), (.34, 1.2))]; ra["tam-va"] = i
    i, d = tam(1.6, 1.2); vien(d, [(.1, .1), (1.5, .1), (1.5, 1.1), (.1, 1.1)], mau(.9)); [d.rounded_rectangle((.26 * u, y * u, 1.34 * u, (y + .1) * u), .05 * u, fill=mau(.5)) for y in (.26, .45, .64, .83)]; ra["luoi-thong-gio"] = i
    i, d = tam(2.4, 1.2); d.line(P([(.1, .2), (.5, .42), (.72, .36), (1.15, .7), (1.5, .62), (1.9, .98), (2.3, 1.06)]), fill=m, width=round(.035 * u), joint="curve"); d.line(P([(1.15, .7), (1.2, 1.0), (1.42, 1.12)]), fill=m, width=round(.025 * u), joint="curve"); ra["vet-nut"] = i
    q = [(.2, .5), (.5, .22), (.86, .34), (1.2, .14), (1.62, .3), (1.8, .72), (1.62, 1.0), (1.76, 1.36), (1.3, 1.62), (.96, 1.5), (.56, 1.7), (.26, 1.36), (.38, .96)]; tr = [(1 + (x - 1) * .78, .92 + (y - .92) * .76) for x, y in q]; i, d = tam(2, 1.85); vien(d, q, (136, 131, 141, 255)); vien(d, tr, (55, 53, 70, 255), .035); ra["thung"] = i
    i, d = tam(3, .5); [d.polygon(P([(x, .08), (x + .3, .08), (x + .14, .42), (x - .16, .42)]), fill=mau(1.16)) for x in (.24, .84, 1.44, 2.04, 2.5)]; ra["vach-son"] = i
    return {k: v.resize((v.width // S, v.height // S), Image.LANCZOS) for k, v in ra.items()}
# số lấy từ map-ngoai/xac.py, u và tỉ lệ. Code ghép thân tàu đọc file này, không chép tay
CONG_THUC = dict(
    mau_net="#%02X%02X%02X" % tuple(round(float(v)) for v in MUC * .66 * (.96, .97, 1.06)), day_net=.055, sang_vach=dict(trai=.82, phai=.56), d1="Ba trường trên đủ cho D1. Các mục dưới là vát mép, đầu gãy, đường ghép, để dành cho lúc làm giống tranh",
    ghi_chu="Đơn vị u. Màu là hệ số nhân lên màu nóc của texture, trừ chỗ ghi rgb. Nguồn: art/C/16-concept-art-v2/map-ngoai/xac.py",
    net=dict(rgb=[round(float(v)) for v in MUC * .66 * (.96, .97, 1.06)], vien=.055, ghep=.048, dut=[.42, .08], lien_o="cạnh dưới, cạnh đứng, cạnh gãy, mặt quay lưng camera", dut_o="hai cạnh của gờ vát quay về camera, đường ghép tấm"),
    go_vat=dict(cao_tu_h=2, than_cao=dict(rong=.36, cao=.3, vat_goc=.54), than_thap=dict(rong=.26, cao=.2, vat_goc=.45), trai=[.996, .991, .986], phai=[.736, .717, .822], vet_sang=dict(tu=.1, den=.3, nhan=1.16)),
    vach_ghi_chu="texture side đã ngả màu sẵn, chỉ nhân sang_vach. Màu đích trên tranh so với nóc: trái .795 .771 .85, phải .531 .525 .696", sang=dict(cao=1, thap=.76),
    dau_gay=dict(dang=[[[0, .55], [.36, .7], [.45, 1.25], [.66, 1.35], [.74, 1.8], [1, 1.7]], [[0, 1.6], [.24, 1.75], [.34, .95], [.6, 1.05], [.7, .55], [1, .65]]], ghi_chu="[phần dọc cạnh, độ lùi vào trong]. Cạnh ngắn dưới 11 u, thân dài từ 8 u gãy hai đầu, từ 5 u một đầu, ưu tiên mặt quay về camera", co="min(1, dài cạnh / 2.6, cạnh kề / 5)", mep=dict(rong=.62, vo_rgb=[136, 131, 141], loi_rgb=[55, 53, 70], vo_rgb_bo=[76, 75, 98], loi_rgb_bo=[31, 30, 49], vach_ngan=[.3, .74]), boong=dict(cao=.45, lui=.15, rgb=[62, 59, 78], mep_rgb=[117, 112, 121])),
    duong_ghep=dict(ghi_chu="cắt ngang trục dài của thân, chạy trên nóc rồi xuống vách. Số khoảng = làm tròn(dài / bước)", buoc=dict(than_duoi_9=3.4, than_tu_9=7, the_keel=17)),
    moc_noc=dict(cach_nhau=9, to=dict(hep_tu=5, rong=[6, .5], sau=[4, .52], cao=.3, vat_goc=.3), nho=dict(hep_tu=2.6, canh=[1.9, .56], cao=.22, nap=dict(ti_le=.5, cao=.34)), dai=dict(cach_tam=.62, rong=.5, cao=.24)),
    the_keel=dict(net_ghep_nhan=3.2, net_ghep="liền, không đứt", ghi_chu="55 lát trong dữ liệu phải coi là một thân: không kẻ viền giữa hai lát, texture lấy gốc theo thân chứ không theo từng lát"),
    lang_tru="art/C/17-demo-web/hinh-than-tau.json là kết quả của công thức này trên map bản web, sinh bằng than_tau.py. Mỗi lăng trụ: ngoai là chân, trong là nóc sau gờ vát, h cao nóc, hb cao mép ngoài gờ, day đáy, gay cờ cạnh gãy, do góc thân, tong texture, nhan hệ số sáng, ghep [mốc, bước] theo hai trục",
    texture={t: dict(top=f"VL-{t}_top_a.{DINH_DANG}", side=f"VL-{t}_side_a.{DINH_DANG}", cells=[dict(top=f"VL-{t}_top_b.{DINH_DANG}", side=f"VL-{t}_side_b.{DINH_DANG}", weight=15)]) for t in TONG if t != "keel"})
def phan_b():
    for t in TONG:
        for k in "a" if t == "keel" else "ab":      # The Keel ghép từ lát 2 u, dấu trên texture sẽ bị cắt ngang nên chỉ dùng nền trơn
            for mat in ("top", "side"): ghi(vat_lieu(t, mat, k), f"VL-{t}_{mat}_{k}")
    for k in ("floor", "roof"): ghi(keel(k), f"VL-keel_{k}")
    for k, im in dan_noc().items(): ghi(im, f"VL-dan_{k}")
    (RA_ / "cong-thuc-than.json").write_text(json.dumps(CONG_THUC, ensure_ascii=False, indent=1), "utf8")

if __name__ == "__main__":
    chon = sys.argv[1:]; ds = [t for t in MON if not chon or any(t.startswith(c) for c in chon)]; f = D / "do-d1.json"; cu = json.loads(f.read_text("utf8")) if f.exists() else dict(images={}, do={})
    if not chon or "VL" in chon: phan_b()
    with Pool(8) as p:
        for t, a, b in p.imap_unordered(lam, ds, 1): cu["images"][t] = a; cu["do"][t] = b
    if "do" in chon:
        for t, v in cu["images"].items():
            if t in MON and "base" in v and not MON[t][1].get("lop"): cu["do"][t]["ho"], cu["do"][t]["tho"] = do_khop(Image.open(RA_ / v["file"]), v["anchorUp"], v["pxPerU"], v["base"]); print(t, cu["do"][t]["ho"], cu["do"][t]["tho"])
    cu["images"] = {t: cu["images"][t] for t in MON if t in cu["images"]}; cu["do"] = {t: cu["do"][t] for t in MON if t in cu["do"]}
    f.write_text(json.dumps(cu, ensure_ascii=False, indent=1), "utf8")      # số đo và khai báo từng hình, để chạy lại từng món
    P = round(108 * HE_SO); tep = lambda t: f"{t}.{DINH_DANG}"; hinh = {t: v | {"nguon": "vẽ bằng code, art/C/17-demo-web/mon.py"} for t, v in cu["images"].items()}
    hinh |= {f"VL-{t}": dict(type="block", pxPerU=P, **CONG_THUC["texture"][t]) for t in CONG_THUC["texture"]} | {"VL-keel": dict(type="block", pxPerU=P, top=tep("VL-keel_top_a"), side=tep("VL-keel_side_a"))} | {f"VL-keel_{k}": dict(type="floor", pxPerU=P, file=tep(f"VL-keel_{k}")) for k in ("floor", "roof")} | {t: dict(type="floor", pxPerU=P, file=tep(t)) for t in USE["roof:decal"]}
    thieu = [t for q in USE.values() for t in q if t not in hinh] + [t for t in hinh if not any(t in q for q in USE.values())]; print("chưa khớp giữa images và use:", thieu or "không có")
    (RA_ / "khai-bao-D1.json").write_text(json.dumps(dict(images=hinh, use=USE), ensure_ascii=False, indent=1), "utf8")
    hang = [(t, (RA_ / v["file"]).stat().st_size / 1024, v, cu["do"][t]) for t, v in cu["images"].items() if t in cu["do"]]; vl = [(p.stem, p.stat().st_size / 1024, Image.open(p).size) for p in sorted(RA_.glob(f"VL-*.{DINH_DANG}"))]; tong = sum(h[1] for h in hang) + sum(v[1] for v in vl)
    b = ["# Hình D1 cho Demo web (ART-52)", "", f"Tổng {len(hang) + len(vl)} file, {tong / 1024:.2f} MB. Mọi hình vẽ bằng code, chưa duyệt. Sinh tự động bằng `xuat.py`.", "", "| File | Dùng cho | Cỡ px | px mỗi u | anchorUp | Chân (u) | Hở / thò (u) | KB |", "|---|---|---|---|---|---|---|---|"]
    b += [f"| {v['file']} | {k['dung']} | {k['co'][0]} x {k['co'][1]} | {v['pxPerU']} | {v['anchorUp']} | {' x '.join(str(x) for x in v.get('base', {'': '-'}).values())} | {k['ho']} / {k['tho']} | {kb:.0f} |" for _, kb, v, k in hang] + [f"| {t}.{DINH_DANG} | Phần B, vật liệu lát hoặc miếng dán nóc | {c[0]} x {c[1]} | 108 | - | - | - | {kb:.0f} |" for t, kb, c in vl]
    (D / "bang-d1.md").write_text("\n".join(b) + "\n", "utf8"); print(f"tổng {tong / 1024:.2f} MB, {len(hang)} hình, {len(vl)} vật liệu")
