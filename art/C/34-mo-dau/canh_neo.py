"""Cảnh sửa neo xong, C1.2 (GD-166): trạm đang xoay thì móng neo cắm chặt, bãi vỡ ngoài cửa sổ chậm rồi đứng yên, trời tối, đèn dock bật, tàu Tikko trờ tới.
Dùng lại hai lớp của tranh splash (ngu-dong-xa, ngu-dong-giua, nhin-tren-gan). Đồ mới gom một file.
python -B -X utf8 canh_neo.py tam <thư mục goc>  -> anh/ui/tranh/neo-canh.webp, neo-canh.json
python -B -X utf8 canh_neo.py phim <thư mục ra>                   -> neo.webp (phim thử 960 x 540), neo-to.png (tám khung)
Phim dựng từ chính neo-canh.json, nên mã làm theo bảng đó là ra đúng cảnh này."""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter
D = pathlib.Path(__file__).resolve().parent; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; TR = ANH / "ui/tranh"
# Tọa độ theo tờ 2000 x 1160 của tranh splash, khung màn 1920 x 1080 nằm giữa. Giây tính từ lúc vào cảnh. kieu: cách nội suy tới mốc đó.
BANG = dict(
    dai=8.8, khung=[2000, 1160], cuaSo=[294, 273, 1704, 610],
    lop=[
        dict(ten="xa", hinh="splash/ngu-dong-xa.webp", lap=2000, latXen=True, x=[[0, 2860], [2.2, 220, "deu"], [3.3, -20, "cham"], [3.6, 8, "mem"], [3.9, 0, "mem"]], ghiChu="xếp nhiều tấm nối nhau, tấm lẻ lật ngang. Bãi vỡ lướt qua nên thấy trạm đang xoay"),
        dict(ten="vun", hinh="splash/nhin-tren-gan.webp", lap=2600, x=[[0, 5400], [2.2, 420, "deu"], [3.3, -38, "cham"], [3.6, 15, "mem"], [3.9, 0, "mem"]], dy=-60),
        dict(ten="cap", o="cap", tu=[930, 640], toi="mong", tuGiay=1.8, ghiChu="dây kéo thẳng từ điểm tu tới chuôi móng, lặp hình theo chiều dài"),
        dict(ten="mong", o="mong", xoay=-17, chuoi=[-142, 8], x=[[0, 980], [1.8, 980], [2.2, 1612, "nhanh"], [3.3, 1372, "cham"], [3.6, 1400, "mem"], [3.9, 1392, "mem"]], y=[[0, 760], [1.8, 760], [2.2, 476, "nhanh"], [3.3, 490, "cham"]], ghiChu="chuoi: chỗ dây nối vào, tính từ tâm hình lúc chưa xoay. Từ 2,2 giây móng dính vào xác tàu, cùng độ dời với lớp xa"),
        dict(ten="dock", o="dock", x=[[0, 462]], y=[[0, 446]], ghiChu="gắn với trạm nên đứng yên"),
        dict(ten="toiNgoai", mau="#0A0820", a=[[0, 0], [3.9, 0], [5.0, .5, "mem"]], vung="cuaSo"),
        dict(ten="dom", mau="#FFE2A8", r=[7, 60], x=[[0, 960], [4.5, 960], [5.8, 1530, "deu"], [6.15, 1560, "cham"], [7.75, 848, "mem"]], y=[[0, 330], [4.5, 330], [5.8, 312, "deu"], [6.15, 312], [7.75, 484, "mem"]], a=[[0, 0], [4.5, 0], [4.8, .75, "deu"], [5.8, .75], [6.05, 1, "mem"], [6.6, .9, "deu"], [7.1, 0, "deu"]], ghiChu="đốm sáng ngoài xa bay ngang sang phải, khựng lại khi thấy đèn dock, rồi quay đầu. Quầng cộng màu, đi trùng đường với tàu"),
        dict(ten="tau", o="tau", x=[[0, 1560], [6.15, 1560], [7.75, 848, "mem"]], y=[[0, 312], [6.15, 312], [7.75, 484, "mem"]], phong=[[0, 0], [6.15, 0], [6.16, .04, "deu"], [7.75, 1, "mem"]], nhun=[3, 2.4], ghiChu="lớn dần từ đốm sáng. phong: cỡ, gốc ở tâm hình. nhun: biên độ px, chu kỳ giây"),
        dict(ten="den", quang=[608, 333], mau="#FFB45A", r=[30, 420], a=[[0, 0], [5.2, 0], [5.24, .9, "deu"], [5.3, .15, "deu"], [5.42, 1, "deu"], [5.5, .5, "deu"], [5.62, 1, "deu"]], ghiChu="quầng sáng cộng màu ở đèn dock. r: lõi trắng ấm và vầng ngoài"),
        dict(ten="phong", hinh="splash/ngu-dong-giua.webp", x=[[0, 0]]),
        dict(ten="denBao", o=["denTat", "denBat"], x=[936, 1000, 1064], y=666, bat=[0, 0, 1], tuGiay=5.42, ghiChu="ba đèn báo trên vách, mỗi đèn một dock: đèn cuối (dock 3, nơi Tikko đậu) bật cùng đèn dock, hai đèn đầu còn tối"),
        dict(ten="toiTrong", mau="#120C2C", a=[[0, 0], [2.22, 0], [2.26, .5, "deu"], [2.34, .1, "deu"], [2.46, .4, "deu"], [2.6, 0, "deu"], [3.9, 0], [5.1, .4, "mem"]], vung="phong", ghiChu="nháy một nhịp lúc neo cắm, rồi tối khi đêm xuống"),
        dict(ten="hatVao", quang=[620, 560], mau="#FF9A3C", r=[0, 760], a="den*0.45", ghiChu="ánh đèn dock hắt vào phòng qua cửa sổ, cộng màu, lên trên mọi thứ"),
        dict(ten="bong", hinh="ui/bong-tikko.webp", oBong="ghe", x=[[0, 790]], y=[[0, 412]], phong=[[0, 0], [7.9, 0], [8.12, 1.68, "nhanh"], [8.26, 1.5, "mem"]], ghiChu="x, y là chót đuôi, cũng là gốc phóng"),
    ],
    mayQuay=dict(phong=[[0, 1.3], [3.9, 1.3], [5.6, 1.12, "mem"], [7.9, 1.34, "mem"]], nhinX=[[0, 1000], [5.6, 1000], [7.9, 830, "mem"]], nhinY=[[0, 448]], rung=dict(luc=2.2, bien=16, tat=.75, nhip=.055), ghiChu="phong 1 là bề ngang 1920 của tờ vừa khít bề ngang màn. Màn dẹt hơn 16:9 thì bề ngang giữ nguyên, bề đứng cắt đều hai phía quanh nhinY"),
    giamChuyenDong="vẽ thẳng khung cuối, không chạy phim", boQua="bấm là nhảy tới khung cuối, bấm lần nữa mới đóng")
CO = dict(dock=(0, 60, 775, 720, .46), mong=(780, 610, 1510, 970, .4), cap=(900, 262, 1476, 300, .4), tau=(130, 120, 1630, 785, .3))      # vùng trên tờ GPT, cỡ trên tờ 2000 x 1160
NET = 1.35      # xuất nét hơn cỡ trên tờ chừng này, vừa đủ cho máy quay phóng 1,3

def khu(p, x0, y0, x1, y1):
    c = np.asarray(Image.open(p).convert("RGB").crop((x0, y0, x1, y1)), "f4"); nen = np.median(np.asarray(Image.open(p).convert("RGB"))[:20].reshape(-1, 3), 0); k = np.clip((c[..., 1] - np.maximum(c[..., 0], c[..., 2])) / (nen[1] - max(nen[0], nen[2])), 0, 1); a = np.clip((1 - k) * 1.2 - .12, 0, 1)
    return Image.fromarray(np.dstack([np.clip((c - (1 - a)[..., None] * nen) / np.maximum(a, .02)[..., None], 0, 255), a * 255]).astype("uint8"))
def denBao(bat):      # đèn báo tròn trên vách, 30 px trên tờ
    n = round(44 * NET); Y, X = np.mgrid[:n * 4, :n * 4] / 4 / NET - 22; q = np.hypot(X, Y); o = np.zeros((n * 4, n * 4, 4)); to = lambda d, c, a=1.: o.__setitem__(slice(None), o + (np.array([*(int(c[i:i + 2], 16) for i in (1, 3, 5)), 255]) - o) * (np.clip(.5 - d * 4, 0, 1) * a)[..., None])
    if bat: o[..., :3] = 255, 170, 70; o[..., 3] = np.clip(1 - q / 22, 0, 1) ** 1.5 * 200
    to(q - 15, "#15102A"); to(q - 13, "#6E6A96"); to(q - 9.6, "#15102A"); to(q - 8, "#FFB03A" if bat else "#2E2748"); to(np.hypot(X + 2, Y + 2.4) - (4 if bat else 2), "#FFF3C4" if bat else "#5A5178"); return Image.fromarray(np.clip(o, 0, 255).astype("uint8")).resize((n, n), Image.LANCZOS)
def lien(i):      # cắt dây ở chỗ hai đầu khớp vân nhất, lặp lại không lộ mối
    a = np.asarray(i, "f4"); h, w = a.shape[:2]; k = min(range(w // 2, w - 14), key=lambda x: np.abs(a[:, x:x + 12] - a[:, 2:14]).mean()); u = np.linspace(0, 1, 12)[None, :, None]; b = a[:, 2:k].copy(); b[:, :12] = a[:, k:k + 12] * (1 - u) + b[:, :12] * u; return Image.fromarray(b.astype("uint8"))
def tam(V):
    V = pathlib.Path(V); m = {}
    for t, (x0, y0, x1, y1, k) in CO.items(): i = khu(V / ("tau.webp" if t == "tau" else "dock.webp"), x0, y0, x1, y1); m[t] = i.convert("RGBa").resize((round(i.width * k * NET), round(i.height * k * NET)), Image.LANCZOS).convert("RGBA")
    m["cap"] = lien(m["cap"]); o = {}; to = Image.new("RGBA", (max(m["dock"].width + 6 + max(m["mong"].width, m["tau"].width), 10), max(m["dock"].height, sum(m[t].height + 4 for t in ("tau", "mong", "cap"))) + 2)); x2 = m["dock"].width + 6; y = 0; to.paste(m["dock"], (0, 0)); o["dock"] = [0, 0, *m["dock"].size]
    for t in ("tau", "mong", "cap"): to.paste(m[t], (x2, y)); o[t] = [x2, y, *m[t].size]; y += m[t].height + 4
    for n, t in enumerate(("denTat", "denBat")): i = denBao(n); q = o["cap"]; w = (q[0] + q[2] + 6 + n * (i.width + 4), y - m["cap"].height - 4); to = to if to.height >= w[1] + i.height else to.crop((0, 0, to.width, w[1] + i.height)); to.paste(i, w); o[t] = [*w, *i.size]
    to.save(TR / "neo-canh.webp", quality=88, alpha_quality=95, method=6); BANG["tam"] = dict(file="ui/tranh/neo-canh.webp", net=NET, o=o); (TR / "neo-canh.json").write_text(json.dumps(BANG, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print(to.size, (TR / "neo-canh.webp").stat().st_size // 1024, "KB", o)

NOI = dict(deu=lambda u: u, cham=lambda u: 1 - (1 - u) ** 2, mem=lambda u: u * u * (3 - 2 * u), nhanh=lambda u: u * u)
def gt(m, t):
    if not isinstance(m, list): return m
    v = m[0][1]
    for a, b in zip(m, m[1:]):
        if t >= b[0]: v = b[1]; continue
        if t > a[0]: u = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * NOI[b[2] if len(b) > 2 else "deu"](u)
        return a[1]
    return v
def quang(co, x, y, r0, r1, mau, a):
    X, Y = np.meshgrid(np.arange(0, co[0], 4) + 2, np.arange(0, co[1], 4) + 2); d = np.hypot(X - x, Y - y); v = np.clip(1 - d / r1, 0, 1) ** 2.4 * .75 + (np.clip(1 - d / r0, 0, 1) ** .7 if r0 else 0); c = np.array([int(mau[i:i + 2], 16) for i in (1, 3, 5)]) / 255; w = np.clip(1 - d / r0, 0, 1)[..., None] * .6 if r0 else 0; return Image.fromarray(np.clip(v[..., None] * (c + (1 - c) * w) * 255 * a, 0, 255).astype("uint8")).resize(co, Image.BILINEAR)
def khung(t, B, H, ra=(960, 540)):
    W, Hh = B["khung"]; o = Image.new("RGB", (W, Hh), "#15102A"); L = {l["ten"]: l for l in B["lop"]}; a_den = gt(L["den"]["a"], t); N = B["tam"]["net"]; to = H["neo"]
    def mon(k): x, y, w, h = B["tam"]["o"][k]; i = to.crop((x, y, x + w, y + h)); return i.convert("RGBa").resize((round(w / N), round(h / N)), Image.LANCZOS).convert("RGBA")
    for l in B["lop"]:
        n = l["ten"]
        if "lap" in l:
            x, b = gt(l["x"], t), l["lap"]; i0 = int(np.floor(-x / b)) - 1
            for i in range(i0, i0 + 4):
                px = x + i * b
                if -2000 < px < W: im = H[n + ("L" if l.get("latXen") and i % 2 else "")]; o.paste(im, (round(px), l.get("dy", 0)), im if im.mode == "RGBA" else None)
        elif n == "phong": o.paste(H[n], (0, 0), H[n])
        elif n == "cap":
            m = L["mong"]; g = np.radians(m["xoay"]); cx, cy = m["chuoi"]; x, y = gt(m["x"], t) + np.cos(g) * cx - np.sin(g) * cy, gt(m["y"], t) + np.sin(g) * cx + np.cos(g) * cy; ax, ay = l["tu"]; dai = np.hypot(x - ax, y - ay)
            if t > l["tuGiay"]: c = mon("cap"); d = Image.new("RGBA", (round(dai) + 6, c.height)); [d.paste(c, (k, 0)) for k in range(0, d.width, c.width)]; r = d.rotate(-np.degrees(np.arctan2(y - ay, x - ax)), Image.BICUBIC, expand=True); o.paste(r, (round((x + ax - r.width) / 2), round((y + ay - r.height) / 2)), r)
        elif n == "denBao":
            for x, b in zip(l["x"], l["bat"]): i = mon(l["o"][int(b and t >= l["tuGiay"])]); o.paste(i, (round(x - i.width / 2), round(l["y"] - i.height / 2)), i)
        elif "o" in l:
            f = gt(l.get("phong", 1), t)
            if f < .02: continue
            i = mon(l["o"]); i = i if f == 1 else i.resize((max(1, round(i.width * f)), max(1, round(i.height * f))), Image.LANCZOS); i = i.rotate(-l["xoay"], Image.BICUBIC, expand=True) if "xoay" in l else i; x, y = gt(l["x"], t), gt(l["y"], t); y += l["nhun"][0] * np.sin(2 * np.pi * t / l["nhun"][1]) if "nhun" in l else 0
            if x - i.width / 2 < W and y - i.height / 2 < 700: o.paste(i, (round(x - i.width / 2), round(y - i.height / 2)), i)
        elif n == "dom": a = gt(l["a"], t); o = ImageChops.screen(o, quang(o.size, gt(l["x"], t), gt(l["y"], t), *l["r"], l["mau"], a)) if a > .01 else o
        elif "quang" in l: a = a_den * .45 if isinstance(l["a"], str) else a_den; o = ImageChops.screen(o, quang(o.size, *l["quang"], *l["r"], l["mau"], a)) if a > .01 else o
        elif "mau" in l:
            a = gt(l["a"], t)
            if a > .01: v = B["cuaSo"] if l["vung"] == "cuaSo" else (0, 0, W, Hh); o.paste(Image.blend(o.crop(v), Image.new("RGB", (v[2] - v[0], v[3] - v[1]), l["mau"]), a), v[:2]) if l["vung"] == "cuaSo" else o.paste(Image.new("RGB", o.size, l["mau"]), (0, 0), H["matPhong"].point(lambda q: int(q * a)))
        elif n == "bong":
            k = gt(l["phong"], t); x, y = gt(l["x"], t), gt(l["y"], t)
            if k > .05: i = H["bong"]; i = i.resize((round(240 * k), round(132 * k)), Image.LANCZOS); o.paste(i, (round(x - 30 * k), round(y - 127 * k)), i)
    q = B["mayQuay"]; r = q["rung"]; u = t - r["luc"]; k = r["bien"] * (1 - u / r["tat"]) ** 2 if 0 <= u < r["tat"] else 0; w = 1920 / gt(q["phong"], t); h = w * ra[1] / ra[0]; giu = lambda v, d, c: min(max(v, d / 2), c - d / 2)
    x = giu(gt(q["nhinX"], t) + k * np.sin(u / r["nhip"] * np.pi), w, W); y = giu(gt(q["nhinY"], t) + k * .7 * np.cos(u / r["nhip"] * np.pi * 1.3), h, Hh); return o.resize(ra, Image.BICUBIC, box=(x - w / 2, y - h / 2, x + w / 2, y + h / 2))
def phim(ra):
    from PIL import ImageOps
    ra = pathlib.Path(ra); ra.mkdir(parents=True, exist_ok=True); B = json.loads((TR / "neo-canh.json").read_text("utf8")); mo = lambda f: Image.open(ANH / f); xa = mo("splash/ngu-dong-xa.webp").convert("RGB"); ph = mo("splash/ngu-dong-giua.webp").convert("RGBA"); bj = json.loads((ANH / "ui/bong-tikko.json").read_text("utf8")); b = mo("ui/bong-tikko.webp").convert("RGBA"); k = bj["o"].index("ghe") * 264
    H = dict(xa=xa, xaL=ImageOps.mirror(xa), vun=mo("splash/nhin-tren-gan.webp").convert("RGBA"), phong=ph, matPhong=ph.getchannel("A"), neo=mo("ui/tranh/neo-canh.webp").convert("RGBA"), bong=b.crop((0, k, 480, k + 264)))
    ds = [khung(i / 15, B, H) for i in range(int(B["dai"] * 15) + 1)]; ds[0].save(ra / "neo.webp", save_all=True, append_images=ds[1:] + [ds[-1]] * 20, duration=67, loop=0, quality=72, method=3)
    s = Image.new("RGB", (4 * 484, 2 * 306), "#14152c"); d = ImageDraw.Draw(s); F = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 18)
    for n, t in enumerate((1.0, 2.27, 3.5, 5.0, 5.7, 6.2, 7.0, 8.8)): x, y = (n % 4) * 484, (n // 4) * 306; s.paste(ds[min(round(t * 15), len(ds) - 1)].resize((480, 270), Image.LANCZOS), (x, y + 30)); d.text((x + 6, y + 4), f"{t:.1f} giây".replace(".", ","), "#FFFFFF", F)
    s.save(ra / "neo-to.png"); khung(B["dai"], B, H, (1920, 1080)).save(ra / "neo-cuoi.png"); khung(6.1, B, H, (1920, 1080)).save(ra / "neo-cam.png"); khung(B["dai"], B, H, (962, 325)).save(ra / "neo-dt.png"); print(len(ds), "khung", (ra / "neo.webp").stat().st_size // 1024, "KB")
if __name__ == "__main__": dict(tam=tam, phim=phim)[sys.argv[1]](sys.argv[2])
