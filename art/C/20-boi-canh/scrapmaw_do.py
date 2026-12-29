"""ART-71 (GD-118): đồ trận Scrapmaw trong C6. Ba neo gắn vách ba trạng thái có xúc tu, trụ lõi phòng ba trạng thái, từ gpt/scrapmaw/neo-01, tru-01.
Neo đông là gương của neo bắc. Xúc tu kéo dài tới thân Scrapmaw (kéo dọc trục, giữ bề ngang). python -B -X utf8 scrapmaw_do.py xuat | xuat-thap | xuat-tam | commit "lời" """
import json, subprocess as sp, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from cat_xanh_nhe import cat
from than_that import A, D, G, commit
B = "tam-concept/D"; KB = f"{B}/khai-bao-D-scrapmaw.json"; PX = 108; S = PX / 124; R2 = DOC = .7071      # 124 px mỗi u trên tờ, đo theo tấm neo rộng 1,47 u như hình cũ
def o_(im, i, j): w, h = im.width // 3, im.height // 2; q = im.crop((w * i, h * j, w * (i + 1), h * (j + 1))); return q.crop(q.getbbox())
def keo(im, x0, f, trai):
    """Kéo dài phần xúc tu ngoài mép tấm neo f lần dọc trục isometric. trai: xúc tu chạy về trên trái."""
    a = np.asarray(im, np.float32).copy(); a[..., :3] *= a[..., 3:] / 255; H, W = a.shape[:2]; dai = x0 if trai else W - x0; them = round(dai * (f - 1)); doc = DOC * them; to = np.zeros((round(H + doc), W + them, 4), np.float32); Y, X = np.mgrid[:to.shape[0], :to.shape[1]].astype(np.float32); oy = doc if trai else 0
    d = (x0 + them - X) if trai else (X - x0); ds = np.where(d > 0, d / f, d); sx = (x0 - ds) if trai else (x0 + ds); lech = np.where(d > 0, (d - ds) * DOC, 0); sy = Y - oy + (lech if trai else -lech)
    v = np.dstack([nd.map_coordinates(a[..., i], [sy, sx], order=1, cval=0) for i in range(4)]); al = np.clip(v[..., 3:], 1e-3, 255); return Image.fromarray(np.uint8(np.clip(np.dstack([v[..., :3] / al * 255, v[..., 3:]]), 0, 255))), (them if trai else 0, oy)
def dat(im, tam, dx, len_):
    """Khung đối xứng quanh điểm neo: tâm tấm ở (dx, cao len_) u trên màn so với chân. Trả ảnh và anchorUp."""
    im = im.resize((round(im.width * S), round(im.height * S)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 60, 2)); tx, ty = (v * S for v in tam); ax = tx - dx * PX; ay = ty + len_ * PX; w = round(2 * max(ax, im.width - ax)) + 2; h = round(max(im.height, ay + 2)); to = Image.new("RGBA", (w, h)); to.alpha_composite(im, (round(w / 2 - ax), 0)); return to, round(h - ay, 1)
LUI = .5      # game lùi neo vào phòng nửa u cho bắn trúng được (so-tam.mjs anchorInset): dời hình ngược lại để tấm vẫn áp vách
def neo():
    im = cat(D / "gpt/scrapmaw/neo-01.png"); ra = {}
    for i, tt in enumerate((None, "cracked", "broken")):
        n, s = o_(im, i, 0), o_(im, i, 1); a = np.asarray(n)[..., 3] > 128; tn = (91, 144); rn = 182      # tấm bên trái: rộng 182, cao 289 px
        bac, (ox, oy) = keo(n, rn, 1.75, False) if tt != "broken" else (n, (0, 0)); dong, _ = keo(n, rn, 2.55, False) if tt != "broken" else (n, None)
        ra[f"NEO-N", tt] = dat(bac, (tn[0] + ox, tn[1] + oy), -.21 - LUI * R2, 1.05 + LUI / 2); e = dong.transpose(Image.FLIP_LEFT_RIGHT); ra["NEO-E", tt] = dat(e, (e.width - tn[0], tn[1]), .21 + LUI * R2, 1.05 + LUI / 2)
        ts = (s.width - 91, s.height - 144); nam, (ox, oy) = keo(s, s.width - 182, .92, True) if tt != "broken" else (s, (0, 0)); ra["NEO-S", tt] = dat(nam, (ts[0] + ox, ts[1] + oy), .18 + LUI * R2, 1.3 - LUI / 2)
    return ra
def tru():
    im = cat(D / "gpt/scrapmaw/tru-01.png"); w = im.width // 3; ra = {}; px = 162
    for i, tt in enumerate((None, "charge", "fire")):
        q = im.crop((w * i, 0, w * (i + 1), im.height)); q = q.crop(q.getbbox()); a = np.asarray(q)[..., 3] > 128; day = a[-60:].any(0).nonzero()[0]; cx = (day.min() + day.max()) / 2; k = 1.95 * px / (day.max() - day.min()); q = q.resize((round(q.width * k), round(q.height * k)), Image.LANCZOS); cx *= k; W = round(2 * max(cx, q.width - cx)); to = Image.new("RGBA", (W, q.height)); to.alpha_composite(q, (round(W / 2 - cx), 0)); ra["CORE", tt] = to, round(.975 * DOC * px, 1)
    return ra, px
def tru_thap(cao=2.45):
    """Trụ lõi pha 1 (GD-163): hạ đỉnh CORE_phong xuống cho nằm dưới đầu Scrapmaw 3D. Đế, kính, vòng giữ nguyên điểm ảnh, vòng trên cùng dời xuống làm cổ, thêm mặt nắp phẳng."""
    T, px = tru(); im, up = T["CORE", None]; a = np.array(im); H, W = a.shape[:2]; cx = W / 2; Y, X = np.mgrid[:H, :W]; RX, RY = .87 * px, .87 * px * .46      # vòng trong tranh vẽ dẹt hơn góc 45 độ
    cung = np.sqrt(np.clip(1 - ((X - cx) / RX) ** 2, 0, 1)) * RY; c = H - up - cao * DOC * px; c1 = 356 - RY; day = 35      # c1: tâm mép trên của vòng trên cùng trong hình gốc, day: bề dày vòng
    b = a.copy(); b[Y < c + cung] = 0; dy = int(round(c - c1)); vong = (Y >= c1 + cung) & (Y <= c1 + cung + day) & (np.abs(X - cx) <= RX + 3); r = np.where(vong[..., None], a, 0).astype("uint8")
    o = Image.fromarray(b); o.alpha_composite(Image.fromarray(np.roll(r, dy, 0))); q = 4; n = Image.new("RGBA", (W * q, H * q)); v = ImageDraw.Draw(n)
    e = lambda k, m: [v.pieslice([(cx - RX * k) * q, (c - R * k) * q, (cx + RX * k) * q, (c + R * k) * q], g, g + 180, fill=m) for R, g in ((RY, 0), (RX * DOC, 180))]      # nửa sau đúng góc 45 độ, để không hở với thân 3D
    e(1, "#1D1930"); e(.975, "#7A5F5B"); e(.87, "#1D1930"); e(.85, "#4E4059")
    o.alpha_composite(n.resize((W, H), Image.LANCZOS)); y0 = o.getbbox()[1]; return o.crop((0, y0, W, H)), up, px
def tam_roi():
    """Ba tấm neo không dính xúc tu cho Scrapmaw 3D (GD-163): cắt mặt tấm nam, tấm bắc cùng hướng, tấm đông là gương. Đặt đúng chỗ các hình BS-1_NEO cũ."""
    im = cat(D / "gpt/scrapmaw/neo-01.png"); ra = {}
    for i, tt in enumerate((None, "cracked")):
        s = o_(im, i, 1); tx, ty = s.width - 91, s.height - 144; m = Image.new("L", s.size); ImageDraw.Draw(m).polygon([(tx + a, ty + b) for a, b in ((-94, -70), (94, -153), (94, 66), (-94, 148))], fill=255); a = np.array(s); a[..., 3] = np.minimum(a[..., 3], np.array(m)); q = Image.fromarray(a); b = q.getbbox(); q = q.crop(b); c = (tx - b[0], ty - b[1])
        ra["NEO-N", tt] = dat(q, c, -.21 - LUI * R2, 1.05 + LUI / 2); ra["NEO-E", tt] = dat(q.transpose(Image.FLIP_LEFT_RIGHT), (q.width - c[0], c[1]), .21 + LUI * R2, 1.05 + LUI / 2); ra["NEO-S", tt] = dat(q, c, .18 + LUI * R2, 1.3 - LUI / 2)
    return ra
def xuat_tam():
    f = A / KB; kb = json.loads(f.read_text("utf8"))
    for (m, tt), (im, up) in tam_roi().items():
        ten = f"BS-1_{m}_tam" + (f"_{tt}" if tt else ""); im.save(A / B / f"{ten}.webp", quality=84, method=6); e = {"type": "sprite", "file": f"{B}/{ten}.webp", "pxPerU": PX, "anchorUp": up, "base": {"r": .6}}; e.update({"state": tt} if tt else {}); e["nguon"] = "art/C/20-boi-canh/gpt/scrapmaw"; kb["images"][ten] = e; ds = kb["use"].setdefault(f"BS-1:{m}:tam", []); ten in ds or ds.append(ten)
    f.write_text(json.dumps(kb, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-120:])
def xuat_thap():
    im, up, px = tru_thap(); ten = "CORE_phong_p1"; im.save(A / B / f"{ten}.webp", quality=84, method=6); f = A / KB; kb = json.loads(f.read_text("utf8")); kb["images"][ten] = {"type": "sprite", "file": f"{B}/{ten}.webp", "pxPerU": px, "anchorUp": up, "base": {"r": 1}, "state": "p1", "nguon": "art/C/20-boi-canh/gpt/scrapmaw"}; ten in kb["use"]["CORE"] or kb["use"]["CORE"].append(ten)
    f.write_text(json.dumps(kb, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-300:])
def xuat():
    f = A / KB; kb = json.loads(f.read_text("utf8")); T, px = tru()
    for (m, tt), (im, up) in {**neo(), **T}.items():
        ten = (f"BS-1_{m}" if m != "CORE" else "CORE_phong") + (f"_{tt}" if tt else ""); im.save(A / B / f"{ten}.webp", quality=84, method=6); e = {"type": "sprite", "file": f"{B}/{ten}.webp", "pxPerU": px if m == "CORE" else PX, "anchorUp": up, "base": {"r": 1 if m == "CORE" else .6}}; e.update({"state": tt} if tt else {}); e["nguon"] = "art/C/20-boi-canh/gpt/scrapmaw"; kb["images"][ten] = e; khoa = "CORE" if m == "CORE" else f"BS-1:{m}"; ds = kb["use"].setdefault(khoa, []); m == "CORE" and [ds.remove(v) for v in ds[:] if not v.startswith("CORE_phong")]; ten in ds or ds.append(ten)
    for m in ("NEO-N", "NEO-S", "NEO-E"): kb["use"].pop(m, None)
    f.write_text(json.dumps(kb, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-300:])
if __name__ == "__main__":
    if sys.argv[1] == "xuat": xuat()
    if sys.argv[1] == "xuat-thap": xuat_thap()
    if sys.argv[1] == "xuat-tam": xuat_tam()
    if sys.argv[1] == "xem":
        o = Image.new("RGB", (1900, 1500), (84, 70, 110)); x = y = h = 0
        for (m, t), (im, up) in {**neo(), **tru()[0]}.items():
            if x + im.width > 1900: x, y, h = 0, y + h + 8, 0
            o.paste(im, (x, y), im); o.paste((255, 60, 60), (x + im.width // 2 - 4, y + int(im.height - up) - 4, x + im.width // 2 + 4, y + int(im.height - up) + 4)); x += im.width + 10; h = max(h, im.height)
        o.save(sys.argv[2], quality=88)
    if sys.argv[1] == "commit":
        ds = [f"BS-1_{m}{t}" for m in ("NEO-N", "NEO-S", "NEO-E") for t in ("", "_cracked", "_broken")] + [f"CORE_phong{t}" for t in ("", "_charge", "_fire")]; commit(sys.argv[2], ds, KB, [f"{B}/{t}.webp" for t in ds], ("CORE", "BS-1:NEO-N", "BS-1:NEO-S", "BS-1:NEO-E"), ("BS-1_loi",))
