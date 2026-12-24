"""ART-68: ghi hai phương án khối bến ra file PhotoCraft, mỗi cụm một nhóm con để kéo thử. python -B -X utf8 khoi_ra_file.py <thư mục có huong.json>
Khổ 3840 x 2160, 108 px một u, tâm giấy là điểm (0; 36), giống canh/BEN-EMBER.pcraft. Không đè file đã có."""
import sys, json, tempfile
from pathlib import Path
import khoi_ben as K
from khoi_ben import *
from PIL import ImageFilter
GOC = D.parents[2]; sys.path.insert(0, str(GOC / "art/tools/file-ve")); import file_ve as FV
K.W, K.H, K.U, K.CX, K.CZ = 3840, 2160, 108, 0, 36; W, H = K.W, K.H; RA = GOC / "file-craft/PhotoCraft/canh-khoi"; F = lambda s: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", s)
SAU = {"02": "CUM-02", "03": "CUM-03", "04": "CUM-04", "05": "CUM-05", "06": "CUM-06", "07": "CUM-07", "30": "CUM-30", "01": "CUM-01"}
def dat(ox=0, oy=0): K.OX, K.OY = ox, oy
def hop_man(ks, le=4):
    """Khung px trên giấy của các khối, cắt theo khổ."""
    dat(); q = np.array([K.sx(*p) for k in ks for P, _ in k.m for p in P]) / S; a, b = np.floor(q.min(0)).astype(int) - le, np.ceil(q.max(0)).astype(int) + le; x0, y0, x1, y1 = max(0, a[0]), max(0, a[1]), min(W, b[0]), min(H, b[1]); return int(x0), int(y0), int(x1), int(y1)
def thu_nho(t, m):
    """Thu về cỡ thật, giữ mép trong suốt mịn."""
    h, w = m.shape; f = lambda a: a.reshape(h // S, S, w // S, S, -1).mean((1, 3)); al = f(m.astype(np.float32)); c = f(t.a * m[..., None].astype(np.float32)) / np.maximum(al, 1e-6); return Image.fromarray(np.uint8(np.clip(np.dstack([c, al * 255]) + .5, 0, 255)))
def lop_khoi(ten, ks, vach=(), che=(), khoa=False):
    """Một lớp ảnh. che: khối khác đứng trước thì che mất phần sau, chỉ dùng cho đường nối."""
    x0, y0, x1, y1 = hop_man(ks); dat(x0, y0); t = To(x1 - x0, y1 - y0); [t.mat(P, m) for k in che for P, m in k.m]; z = t.z.copy()
    for k in ks: [t.mat(P, m, k not in vach, .02 if k in vach or che else 0) for P, m in k.m]
    dat(); return dict(ten=ten, anh=thu_nho(t, t.z != z), x=x0, y=y0, khoa=khoa)
def bong(k):
    """Bóng áp sàn của cụm, lớp riêng đi theo cụm, không tràn khỏi sàn bến."""
    ds = [v for v in k.nen if v[1] - v[0] > .3 and v[3] - v[2] > .3]; dat(); q = [[tuple(v / S for v in K.sx(x + .18, y - .12, -2)) for x, y in ((a, c), (b, c), (b, d), (a, d))] for a, b, c, d in ds]; xs, ys = zip(*[p for v in q for p in v]); x0, y0 = int(max(0, min(xs) - 20)), int(max(0, min(ys) - 20)); x1, y1 = int(min(W, max(xs) + 20)), int(min(H, max(ys) + 20)); m = Image.new("L", (x1 - x0, y1 - y0)); d = ImageDraw.Draw(m); [d.polygon([(x - x0, y - y0) for x, y in v], fill=110) for v in q]; m = m.filter(ImageFilter.GaussianBlur(7)); s = Image.new("L", m.size); ImageDraw.Draw(s).polygon([(u / S - x0, v / S - y0) for u, v in (K.sx(*p, -2) for p in ((-4, 31), (12, 31), (12, 41), (-4, 41)))], fill=255); o = Image.new("RGBA", m.size, (14, 14, 24, 0)); o.putalpha(Image.fromarray(np.minimum(np.asarray(m), np.asarray(s)))); return dict(ten="Bóng", anh=o, x=x0, y=y0)
def nhan(s, x, y, co=30): f = F(co); w = int(f.getlength(s)) + 26; o = Image.new("RGBA", (w, co + 20)); d = ImageDraw.Draw(o); d.rounded_rectangle((0, 0, w - 1, co + 19), 8, fill=(20, 20, 24, 230)); d.text((w / 2, 4), s, font=f, fill="white", anchor="ma"); return dict(ten="Nhãn", anh=o, x=int(min(max(0, x - w / 2), W - w)), y=int(min(max(0, y), H - co - 20)))
def nhan_cum(k, ten): v = np.array(k.nen); x, y = (v[:, 0].min() + v[:, 1].max()) / 2, (v[:, 2].min() + v[:, 3].max()) / 2; nam = y < 34; a, b = (q / S for q in K.sx(x, y, -2.2 if nam else max(k.bac) - 2)); return nhan(ten, a + (60 if nam else 0), b + (60 if nam else -52))
def huong(thu):
    """Nhóm Hướng dẫn lấy nguyên từ file cảnh gốc, thêm vòng phải để trống và hình người so cỡ. Ảnh game để riêng, tắt sẵn."""
    con, nhom, nen = [], {}, None
    for l in json.loads((thu / "huong.json").read_text("utf8")):
        m = dict(ten=l["ten"], anh=Image.open(thu / l["file"]).convert("RGBA"), x=l["bounds"][0], y=l["bounds"][1], khoa=True); assert m["anh"].size == tuple(l["bounds"][2:]), l
        if l["ten"].startswith("Ảnh game"): nen = m | dict(hien=False)
        elif l["cha"]:
            if l["cha"][0] not in nhom: nhom[l["cha"][0]] = dict(ten=l["cha"][0], khoa=True, con=[]); con.append(nhom[l["cha"][0]])
            nhom[l["cha"][0]]["con"].append(m)
        else: con.append(m)
    v = []
    for x, y, r in [(*p, 1.2) for p in PHE] + [VONG]: a, b = (q / S for q in K.sx(x, y, 0)); rx, ry = r * K.U, r * K.U * R; o = Image.new("RGBA", (int(2 * rx) + 6, int(2 * ry) + 6)); ImageDraw.Draw(o).ellipse((3, 3, 2 * rx + 2, 2 * ry + 2), outline=(255, 255, 255, 170), width=3); v.append(dict(ten=f"Tròn {r:g} u quanh ({x:g}; {y:g})", anh=o, x=int(a - rx - 3), y=int(b - ry - 3), khoa=True))
    g = Image.open(KHO_ / "viet.png").convert("RGBA"); g = g.resize((round(g.width * K.U / g.height), K.U), Image.LANCZOS); a, b = (q / S for q in K.sx(2.6, 34.6, 0)); con.insert(0, dict(ten="Người đã vẽ, đứng ở (2,6; 34,6)", anh=g, x=int(a - g.width / 2), y=int(b - g.height * .96 - 5), khoa=True)); con.append(dict(ten="Chỗ phải để trống", khoa=True, con=v)); return con, nen
KHO_ = D / "mon"
def dung(ten, ham, thu):
    ra = RA / f"{ten}.pcraft"
    if ra.exists(): raise SystemExit(f"{ra.name} đã có, không ghi đè. Muốn dựng lại thì đổi tên file đó trước.")
    c, n = ham(); K.kiem(ten, c, n); f, o, vong, tram, cu = phu(); ca = [f, *c.values()]; gan = lambda k: np.mean([(v[0] + v[1] + v[2] + v[3]) / 2 for v in k.nen[:1]])
    ten_ = lambda m, k: f"{SAU[m]} {k.ten[3:]}" if m in SAU else f"Cụm {k.ten}"
    cum = [dict(ten=ten_(m, k), con=[nhan_cum(k, ten_(m, k)), lop_khoi("Khối", [k]), bong(k)]) for m, k in sorted(c.items(), key=lambda v: gan(v[1]))]
    noi = [lop_khoi(f"{a} sang {b}: {loai}" + (f" {i}" if sum(v[:3] == (a, b, loai) for v in n[:i]) else ""), [noi_(loai, *pq)], che=ca) for i, (a, b, loai, pq) in enumerate(n)]; a, b = (v / S for v in K.sx(3, 36, -2))
    l2 = [dict(ten="Đường nối (cam)", con=noi), *cum, dict(ten="CUM-01 Vòng đáp", con=[nhan("CUM-01 Vòng đáp", a, b - 20, 26), lop_khoi("Khối", [vong])]), dict(ten="Sàn bến 16 x 10 u", con=[lop_khoi("Vạch sàn", [o], vach=[o]), lop_khoi("Khối", [f])])]
    l1 = [dict(ten="Trụ cửa khí và cọc neo có sẵn (mẫu)", con=[lop_khoi("Khối", [cu])]), *[dict(ten=k.ten, con=[lop_khoi("Khối", [k])]) for k in tram]]
    con, nen = huong(thu); trong = lambda: [dict(ten="(thả hình vào nhóm này)", anh=con_moc["anh"], x=con_moc["x"], y=con_moc["y"], hien=False)]; con_moc = next(l for l in con if l["ten"].startswith("Mốc")); P = dict(hoa_tron="Pass Through")
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=con), dict(ten="L0 Tiền cảnh", con=trong(), **P), dict(ten="Ánh sáng", con=trong(), **P), dict(ten="L1 Đồ", con=l1, **P), dict(ten="Sàn", con=trong(), **P), dict(ten="L2 Gần", con=l2, **P), dict(ten="L3 Giữa", con=trong(), **P), dict(ten="L4 Xa", con=trong(), **P), dict(ten="Hướng dẫn, nền (không xuất)", khoa=True, con=[nen, dict(ten="Nền tối", anh=Image.new("RGBA", (W, H), (26, 28, 46, 255)), khoa=True)])]
    RA.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t: a, b = Path(t) / f"{ten}.psd", Path(t) / f"{ten}.pcraft"; FV.psd(a, (W, H), cay); FV.cli("convert", a, b); FV.gop(b).convert("RGB").save(thu / f"{ten}-gop.png"); ra.write_bytes(b.read_bytes())      # xong ở thư mục tạm, cùng tên thật, mới chép sang
    print(f"  {ra.name}: {len(cum) + 1} cụm, {len(noi)} đường nối, {ra.stat().st_size / 1e6:.1f} MB")
if __name__ == "__main__":
    for ten, ham in (("BEN-EMBER-khoi-1", pa1), ("BEN-EMBER-khoi-2", pa2)): dung(ten, ham, Path(sys.argv[1]))
