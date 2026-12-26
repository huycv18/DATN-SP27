"""Chạy đúng tach_phong.dung trên một ô cắt quanh hai chỗ sửa (nhẹ RAM, không ghi file cảnh), ghép với lớp đang dùng của game ra ảnh trước và sau. Chạy ở art/C/20-boi-canh: PYTHONPATH=<cong-cu> python sau.py <thư mục ra>"""
import sys, io, json, shutil, numpy as np; sys.path[:0] = [".", "../../tools/file-ve"]
from pathlib import Path; from PIL import Image; import tach_cinder as C, file_ve as FV, ghep_ as g
S = Path(sys.argv[1]); G = Path("../../../projects/game-moi/greybox-web/anh/canh"); O = (1450, 150); B = (3050, 1300); z = np.s_[O[1]:B[1], O[0]:B[0]]; goc = C.chuan; DU = []
import tempfile
D0 = C.D; tt = Path(tempfile.mkdtemp()); (tt / "gpt/C6").mkdir(parents=True); (tt / "mon").mkdir(); (tt / "mon/viet.png").write_bytes((D0 / "mon/viet.png").read_bytes())
for f in ("C6-kin.png", "gpt/C6/kin-truoc.png"): (D0 / f).exists() and Image.open(D0 / f).convert("RGB").crop((*O, *B)).save(tt / f)
Kho = C.K.Kho
def kho(ma): k = Kho(ma); k.goc = O; k.ox -= O[0]; k.oy -= O[1]; k.co = (B[0] - O[0], B[1] - O[1]); return k
C.K.Kho = kho; C.D = C.P.D = tt; h = C.HAT["C6"]; C.HAT["C6"] = tuple(v - O[q % 2] for q, v in enumerate(h))
class Xong(Exception): pass
cay = []
def psd(x, co, c): cay.extend(c); raise Xong
FV.psd = psd
try: C.moc_noi("C6"); C.P.dung("C6", "khong", None)
except Xong: pass
cu = json.loads((G / "C6.json").read_text("utf8")); mo_ta = {t.split("|")[-1]: v for t, v in cu["images"].items() if "|L1|" in t}; k0 = Kho("C6"); TL = C.T.TL; X0, Y0 = [round(v * TL) for v in O]
goc_ = next(v for t, v in cu["images"].items() if t.startswith("C6|san|")); images, use = {}, []; mx, my = k0.can(0, 0); mx *= TL; my *= TL
for nhom in cay[::-1]:
    lop = {"Ngoài vách": "ngoai", "Sàn": "san", "L1 Đồ": "L1", "Ánh sáng": "sang"}.get(nhom["ten"])
    if not lop: continue
    for m in nhom["con"][::-1]:
        for i, c in enumerate((m.get("con") or [m])[::-1]):
            if "con" in c or c.get("hien") is False: continue
            t = f"C6|{lop}|{len(use)}|{m['ten']}"; e = dict(room="C6", lop=lop, im=c["anh"].convert("RGBA"), anchor=[mx - c["x"] - X0, my - c["y"] - Y0])
            if lop == "L1":
                q = mo_ta.get(m["ten"]); e.update({x: q[x] for x in ("foot", "show", "shared", "door") if x in q} if q else dict(foot=[[54.6, 12.9], [54.9, 12.9], [54.9, 13.2], [54.6, 13.2]]))
            images[t] = e; use.append(t)
moi = dict(images=images, use={"room:C6": use}); gop = {}
for t in use:
    v = images[t]
    if v["lop"] != "L1": continue
    n = t.split("|")[-1]; x, y = round(-v["anchor"][0]), round(-v["anchor"][1])
    if n in gop: (x0, y0, im0) = gop[n]; X1, Y1 = min(x, x0), min(y, y0); to = Image.new("RGBA", (max(x + v["im"].width, x0 + im0.width) - X1, max(y + v["im"].height, y0 + im0.height) - Y1)); to.alpha_composite(im0, (x0 - X1, y0 - Y1)); to.alpha_composite(v["im"], (x - X1, y - Y1)); gop[n] = (X1, Y1, to)
    else: gop[n] = (x, y, v["im"])
nang = lambda im: (lambda f: (im.save(f, "WEBP", quality=82, method=4), len(f.getvalue()))[1])(io.BytesIO()); tong = 0
for n, (_, _, im) in gop.items():
    if n.startswith("Dải"): continue
    c = (G.parent / mo_ta[n]["file"]).stat().st_size if n in mo_ta else 0; m_ = nang(im); tong += m_ - c; print("dung lượng", n, c, "->", m_)
nen = next(images[t] for t in use if "|san|" in t and t.endswith("nền")); cu_ = Image.open(G.parent / goc_["file"]).convert("RGBA"); hai = [images[t] for t in use if "|san|" in t]; x, y = round(-nen["anchor"][0]), round(-nen["anchor"][1]); mm = nen["im"].copy()
for h_ in hai[1:]: mm.alpha_composite(h_["im"], (max(0, round(-h_["anchor"][0]) - x), max(0, round(-h_["anchor"][1]) - y)))
L_ = cu_.crop((x + round(goc_["anchor"][0]), y + round(goc_["anchor"][1]), x + round(goc_["anchor"][0]) + mm.width, y + round(goc_["anchor"][1]) + mm.height)); tong += nang(mm) - nang(L_); print("dung lượng nền trong ô cắt", nang(L_), "->", nang(mm), "| tổng chênh", tong)
print(len(use), "lớp;", [t for t in use if "|L1|" in t])
print("lệch mốc", mx, my, "lớp nền cũ", goc_["anchor"])
for ten, tam, mo, o in (("D3-mo", (54.5, 9.5), 1, "C6"), ("D3-dong", (54.5, 9.5), 0, "C6"), ("dau-vach", (54, 2), 1, "C6"), ("tu-C7", (57.5, 5), 1, "C7")):
    ph = ("C6", "C7") if mo else ("C6",); a = g.ghep(G, tam, mo, o=o, phong=ph); b = g.ghep(G, tam, mo, o=o, phong=ph, thay=moi)
    cx, cy = k0.can(*tam); hop = [round(v) for v in (1790 - cx + 960, 290 - cy + 540, 2915 - cx + 960, 1150 - cy + 540)]; hop = [max(0, hop[0]), max(0, hop[1]), min(1920, hop[2]), min(1080, hop[3])]
    n = a.copy(); n.paste(b.crop(hop), hop[:2]); d = np.abs(np.asarray(a, int) - np.asarray(b, int)).max(2); v = np.zeros_like(d, bool); v[hop[1]:hop[3], hop[0]:hop[2]] = 1; v[hop[1] + 3:hop[3] - 3, hop[0] + 3:hop[2] - 3] = 0; print(ten, hop, "lệch ở đường dán:", round(float(d[v].mean()), 1), int(np.percentile(d[v], 99))); a.save(S / f"{ten}-truoc.png"); n.save(S / f"{ten}-sau.png")
