"""Cảnh C1.2 bỏ neo (GD-212, Lead duyệt 2026-12-31): vòi hãm ngoài cửa sổ khục hai cái rồi phụt đều một loạt, bãi vỡ chậm lại và đứng yên, sau đó như cũ (tối dần, đèn dock, Tikko cập).
python -B -X utf8 canh_vong.py <thư mục phim thử> -> xuat/neo-canh.webp, xuat/neo-canh.json, vong.webp, vong-to.png. Tên file giữ như cũ để thế chỗ. neo.mjs đọc được ngay, không cần lớp móng và dây."""
import copy, json, pathlib, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw, ImageOps
D = pathlib.Path(__file__).resolve().parent; sys.path[:0] = [str(D.parent / "34-mo-dau"), str(D.parent / "47-phim-mo-dau"), str(D.parent / "48-tau-me-dia")]
import canh_neo as N; from lop import lay; from to_trinh import F
cu = json.loads((N.TR / "neo-canh.json").read_text("utf8")); to = Image.open(N.TR / "neo-canh.webp").convert("RGBA")
if "mong" not in cu["tam"]["o"]: raise SystemExit("neo-canh trong game đã là bản mới, lấy bản cũ từ git trước khi chạy lại")
g = lay(Image.open(D / "goc/voi.png")); V = {"voi": (450, 28, 1086, 516), "khi1": (60, 800, 484, 866), "khi2": (550, 764, 956, 894), "khi3": (1036, 750, 1486, 912)}; CO = {"voi": .48, "khi1": .62, "khi2": .62, "khi3": .6}
manh = {t: g.crop(b).convert("RGBa").resize((round((b[2] - b[0]) * CO[t] * N.NET), round((b[3] - b[1]) * CO[t] * N.NET)), Image.LANCZOS).convert("RGBA") for t, b in V.items()}
B = copy.deepcopy(cu); O = B["tam"]["o"]; giu = {t: to.crop((x, y, x + w, y + h)) for t, (x, y, w, h) in O.items() if t not in ("mong", "cap")}; O.clear(); cho = dict(dock=(0, 0), tau=(487, 0), voi=(487, 273), denTat=(905, 273), denBat=(968, 273), khi1=(0, 594), khi2=(362, 594), khi3=(708, 594)); S = Image.new("RGBA", (1095, 730))
for t, p in cho.items(): i = giu.get(t) or manh[t]; S.paste(i, p); O[t] = [*p, *i.size]
S = S.crop((0, 0, 1095, max(y + h for _, y, _, h in O.values()) + 2)); S.save(D / "xuat/neo-canh.webp", quality=88, alpha_quality=95, method=6)
VX, VY = 1380, 505; MIENG = [(VX + 140, VY - 55), (VX + 140, VY + 47)]      # hai miệng vòi trên tờ 2000 x 1160
LUOT = [[(1.0, 1.14, "khi3", .45), (1.14, 1.3, "khi3", .3)], [(1.36, 1.5, "khi3", .45), (1.5, 1.66, "khi3", .3)]]      # hai lần khục, mỗi vòi một lần
for n, l in enumerate(LUOT):
    t, k = 1.9, n
    while t < 3.29: l.append((t, t + .1, ("khi1", "khi2")[k % 2], 1. if k % 3 else 1.1)); t = round(t + .1, 2); k += 1
    l += [(3.3, 3.45, "khi3", .9), (3.45, 3.6, "khi3", .65), (3.6, 3.78, "khi3", .4)]
lop = []
for n, (mx, my) in enumerate(MIENG):
    for t in ("khi1", "khi2", "khi3"):
        rong = O[t][2] / N.NET; ph, xs = [[0, 0]], [[0, mx]]
        for a, b, ten, co in sorted(LUOT[n]):
            if ten != t: continue
            if ph[-1][0] == a: ph[-1] = [a, co]; xs[-1] = [a, mx + rong * co / 2]      # nối liền đoạn trước
            else: ph += [[round(a - .001, 3), 0], [a, co]]; xs += [[round(a - .001, 3), mx], [a, round(mx + rong * co / 2)]]
            ph += [[round(b - .001, 3), co], [b, 0]]; xs += [[round(b - .001, 3), round(mx + rong * co / 2)], [b, mx]]
        lop.append(dict(ten=f"khi{n + 1}-{t[-1]}", o=t, x=xs, y=[[0, my]], phong=ph))
lop[0]["ghiChu"] = "sáu lớp khí: hai vòi, mỗi vòi ba hình thay nhau. phong nhảy bậc, 0 là tắt, gốc ở miệng vòi"
lop.append(dict(ten="voi", o="voi", x=[[0, VX]], y=[[0, VY]], ghiChu="vòi hãm gắn với trạm nên đứng yên, chân khuất dưới bệ cửa sổ"))
i = next(k for k, l in enumerate(B["lop"]) if l["ten"] == "cap"); B["lop"] = [l for l in B["lop"] if l["ten"] not in ("cap", "mong")]; B["lop"][i:i] = lop
B["mayQuay"]["rung"].update(luc=1.9, bien=9, tat=1.3); L = {l["ten"]: l for l in B["lop"]}
# Lớp xa: tranh splash có viền trơn quanh phần vẽ, nối vòng thì lộ mảng đen. Cắt lấy phần có sao, tấm lẻ lật ngang nên mép luôn liền
VE = (214, 36, 1794, 922); xa = Image.open(D.parent / "48-tau-me-dia/ngu-dong-xa.webp").convert("RGB").crop(VE)
a = np.asarray(xa).astype(float); h, w = a.shape[:2]; r = np.random.default_rng(4); may = sum(gaussian_filter(r.standard_normal((h, w)), (k * .7, k), mode="reflect") * k * 3.2 / n for n, k in ((1, 95), (2, 44), (4, 18))); may = np.clip(.8 + .13 * may, .6, 1.05)      # hai mép tranh gốc ít sương, lật nối lại thành quãng tối rộng. Phủ thêm sương cùng màu
c = np.arange(w); m = np.maximum(np.clip((470 - c) / 260, 0, 1), np.clip((c - 1330) / 160, 0, 1)); m = m * m * (3 - 2 * m); m = np.maximum(m, .8); them = np.clip(np.array([54, 31, 78.]) * may[..., None] - gaussian_filter(a, (30, 30, 0)), 0, 255) * m[None, :, None]; xa = Image.fromarray((a + them).clip(0, 255).astype("u1")); xa.save(D / "xuat/neo-xa.webp", quality=86, method=6)
L["xa"].update(hinh="ui/tranh/neo-xa.webp", lap=xa.width, dy=VE[1], x=[[m[0], m[1] + VE[0], *m[2:]] for m in L["xa"]["x"]])
L["toiTrong"].update(a=[[0, 0], [1.9, 0], [1.94, .4, "deu"], [2.02, .1, "deu"], [2.12, .3, "deu"], [2.26, 0, "deu"], [3.9, 0], [5.1, .4, "mem"]], ghiChu="nháy một nhịp lúc vòi cùng phụt, rồi tối khi đêm xuống")
(D / "xuat/neo-canh.json").write_text(json.dumps(B, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print(S.size, (D / "xuat/neo-canh.webp").stat().st_size // 1024, "KB")
ra = pathlib.Path(sys.argv[1]); mo = lambda f: Image.open(N.ANH / f); xa = Image.open(D / "xuat/neo-xa.webp").convert("RGB"); ph = mo("splash/ngu-dong-giua.webp").convert("RGBA"); bj = json.loads((N.ANH / "ui/bong-tikko.json").read_text("utf8")); k = bj["o"].index("ghe") * 264
H = dict(xa=xa, xaL=ImageOps.mirror(xa), vun=mo("splash/nhin-tren-gan.webp").convert("RGBA"), phong=ph, matPhong=ph.getchannel("A"), neo=S, bong=mo("ui/bong-tikko.webp").convert("RGBA").crop((0, k, 480, k + 264)))
# Soi: mọi khung, cửa sổ không được có dải cột nào trơn quá 60 px. Chỉ vẽ lớp xa để đồ khác không che
B0 = dict(B, lop=[L["xa"], dict(L["den"], a=[[0, 0]])]); x0, y0, x1, y1 = B["cuaSo"]; hut = 0; toi = 255
for i in range(int(B["dai"] * 30) + 1):
    a = np.asarray(N.khung(i / 30, dict(B0, mayQuay=dict(B["mayQuay"], phong=1, rung=dict(luc=99, bien=0, tat=1, nhip=1), nhinX=1000, nhinY=540)), H, (1920, 1080)).crop((x0 - 40, y0, x1 - 40, y1)).convert("RGB")).astype(float); tron = a.std(0).mean(1) < 1.5; dai = max(map(len, "".join("1" if v else " " for v in tron).split()), default=0); hut = max(hut, dai); toi = min(toi, min(a[:, k:k + 200].mean() for k in range(0, a.shape[1] - 200, 50)))
print("dải trơn dài nhất trong mọi khung:", hut, "px, ô rộng 200 px tối nhất:", round(toi, 1)); assert hut < 60 and toi > 34
ds = [N.khung(i / 15, B, H) for i in range(int(B["dai"] * 15) + 1)]; ds[0].save(ra / "vong.webp", save_all=True, append_images=ds[1:] + [ds[-1]] * 20, duration=67, loop=0, quality=74, method=3)
s = Image.new("RGB", (3 * 644, 2 * 402), "#14152c"); d = ImageDraw.Draw(s)
for n, (t, c) in enumerate(((.7, "Bãi vỡ lướt qua, trạm đang xoay"), (1.07, "Vòi khục một cái"), (2.25, "Hai vòi cùng phụt đều"), (3.5, "Trạm chậm lại, khí yếu dần"), (4.6, "Đứng yên, trời tối dần"), (8.8, "Đèn dock bật, Tikko cập vào"))): x, y = n % 3 * 644, n // 3 * 402; s.paste(N.khung(t, B, H, (640, 360)), (x, y + 38)); d.text((x + 6, y + 4), f"{t:.1f} giây. ".replace(".", ",", 1) + c, "#FFFFFF", F(22, 600))
s.save(D / "to-canh.png")
