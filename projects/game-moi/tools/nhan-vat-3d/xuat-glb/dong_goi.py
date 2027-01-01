"""ART-84 việc B, GD-150 bước 5: nướng atlas và đóng GLB có xương, da và clip từ số liệu của lay.mjs.
python -B -X utf8 dong_goi.py <thư mục tạm> <thư mục ra> [viet-ngoai ...]
Shader trong game trộn ba góc tranh (trước, nghiêng, sau) theo hướng bề mặt. GLB chỉ có một bộ UV, nên mỗi mảnh được trải thẳng theo lưới dựng, rồi tính màu
từng điểm đúng công thức của shader. Phần ngả tối theo đèn không nướng, để shader Unity làm."""
import io, json, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image
ANH = Path(__file__).resolve().parents[3] / "greybox-web/anh/nhan-vat"; LE = 3; PHANG = 8


def nap(d, ten):
    j = json.loads((d / f"{ten}.json").read_text("utf8")); b = np.fromfile(d / f"{ten}.bin", "<f4"); return j, lambda c, k=1: b[c[0]:c[0] + c[1]].reshape(-1, k).astype(float)


def trai(m, so):
    """Một mảnh lưới: đủ cột (vòng khép kín thì lặp cột đầu), UV theo chiều dài thật."""
    c, n = m["cot"], m["dinh"] // m["cot"]; assert c * n == m["dinh"], m; a = {k: so(m[k], w).reshape(n, c, w) for k, w in (("pos", 3), ("nor", 3), ("huong", 3), ("uvT", 2), ("uvN", 2), ("uvS", 2), ("mau", 4), *((("jo", 4), ("w", 4)) if "jo" in m else ()))}; ix = so(m["ix"]).astype(int).reshape(-1, 3); h, q = ix // c, ix % c
    if m["kin"]: q = np.where((q == 0) & (q.max(1) == c - 1)[:, None], c, q); a = {k: np.concatenate([v, v[:, :1]], 1) for k, v in a.items()}; c += 1
    kc = lambda v: np.r_[0, np.cumsum(np.maximum(v, 1e-5))]; u = kc(np.linalg.norm(np.diff(a["pos"], axis=1), axis=2).max(0)); w = kc(np.linalg.norm(np.diff(a["pos"], axis=0), axis=2).mean(1)); mau = a["mau"].reshape(-1, 4)
    return dict(a=a, ix=h * c + q, u=u, v=w, phang=tuple(np.round(mau[0, :3], 4)) if mau[:, 3].min() == 1 and np.ptp(mau, 0).max() < 1e-6 else None, co=np.array(m["co"], float), khop=m["khop"])


def xep(o, W):
    """Xếp kệ các ô (rộng, cao) cho vừa bề rộng W, trả chỗ đặt và chiều cao."""
    ra, x, y, ke = {}, 0, 0, 0
    for i in sorted(range(len(o)), key=lambda i: (-o[i][1], -o[i][0])):
        w, h = o[i]
        if x + w > W: x, y, ke = 0, y + ke, 0
        ra[i] = (x, y); x += w; ke = max(ke, h)
    return ra, y + ke


def lay_mau(anh, uv):
    h, w = anh.shape[:2]; x, y = np.clip(uv[..., 0] * w - .5, 0, w - 1.001), np.clip(uv[..., 1] * h - .5, 0, h - 1.001); i, j = x.astype(int), y.astype(int); s, t = (x - i)[..., None], (y - j)[..., None]; return (anh[j, i] * (1 - s) + anh[j, i + 1] * s) * (1 - t) + (anh[j + 1, i] * (1 - s) + anh[j + 1, i + 1] * s) * t


def nuong(ds, anh, W, H, dam):
    """Ảnh atlas và UV từng mảnh. dam: điểm ảnh trên một đơn vị dài. Màu trơn chung một ô nhỏ. None là không vừa khổ."""
    mau = list(dict.fromkeys(m["phang"] for m in ds if m["phang"])); o = [(max(6, round(m["u"][-1] * dam)) + 2 * LE, max(6, round(m["v"][-1] * dam)) + 2 * LE) if not m["phang"] else (0, 0) for m in ds] + [(PHANG, PHANG)] * len(mau)
    if max(w for w, _ in o) > W: return None
    cho, cao = xep(o, W)
    if cao > H: return None
    to = np.zeros((H, W, 3)); uvs = []
    for i, m in enumerate(ds):
        if m["phang"]: x, y = cho[len(ds) + mau.index(m["phang"])]; to[y:y + PHANG, x:x + PHANG] = m["phang"]; uvs.append(np.tile([(x + PHANG / 2) / W, (y + PHANG / 2) / H], (m["a"]["pos"].shape[0] * m["a"]["pos"].shape[1], 1))); continue
        (x, y), (w, h) = cho[i], o[i]; iw, ih = w - 2 * LE, h - 2 * LE; px = np.clip((np.arange(w) - LE + .5) / iw, 0, 1) * m["u"][-1]; py = np.clip((np.arange(h) - LE + .5) / ih, 0, 1) * m["v"][-1]; cu, cv = (np.interp(p, k, np.arange(len(k))) for p, k in ((px, m["u"]), (py, m["v"]))); j0, i0 = np.minimum(cu.astype(int), len(m["u"]) - 2), np.minimum(cv.astype(int), len(m["v"]) - 2); s, t = (cu - j0)[None, :, None], (cv - i0)[:, None, None]
        L = lambda k: (m["a"][k][i0][:, j0] * (1 - s) + m["a"][k][i0][:, j0 + 1] * s) * (1 - t) + (m["a"][k][i0 + 1][:, j0] * (1 - s) + m["a"][k][i0 + 1][:, j0 + 1] * s) * t
        n = L("huong"); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9; g = np.dstack([np.maximum(n[..., 2], 0) ** 9, .8 * np.abs(n[..., 0]) ** 9, np.maximum(-n[..., 2], 0) ** 9]) * m["co"] + m["co"] * 1e-4; g /= g.sum(2, keepdims=True) + 1e-6
        c = sum(lay_mau(anh, L(k)) * g[..., q:q + 1] for q, k in enumerate(("uvT", "uvN", "uvS"))) if anh is not None else 0; r = L("mau"); to[y:y + h, x:x + w] = np.minimum(c * (1 - r[..., 3:]) + r[..., :3] * r[..., 3:], 1)
        uu, vv = np.meshgrid((x + LE + m["u"] / m["u"][-1] * iw) / W, (y + LE + m["v"] / m["v"][-1] * ih) / H); uvs.append(np.dstack([uu, vv]).reshape(-1, 2))
    return np.uint8((to * 255).round()), uvs, cao


class Glb:
    def __init__(s): s.b = bytearray(); s.j = dict(asset=dict(version="2.0", generator="The Novent ART-84"), extensionsUsed=["KHR_materials_unlit"], scene=0, scenes=[dict(nodes=[0])], nodes=[], meshes=[], materials=[], accessors=[], bufferViews=[], buffers=[], textures=[], images=[], samplers=[dict(magFilter=9729, minFilter=9987, wrapS=33071, wrapT=33071)], animations=[])
    def khuc(s, d, dich=None):
        s.b += bytes(-len(s.b) % 4); v = dict(buffer=0, byteOffset=len(s.b), byteLength=len(d)); s.b += d
        if dich: v["target"] = dich
        s.j["bufferViews"].append(v); return len(s.j["bufferViews"]) - 1
    def so(s, a, kieu, dich=None, khoang=False):
        a = np.asarray(a); n = a.dtype == np.uint32; v = dict(bufferView=s.khuc(a.astype("<u4" if n else "<f4").tobytes(), dich), componentType=5125 if n else 5126, count=len(a), type=kieu)
        if khoang: q = a.astype("<f4").reshape(len(a), -1); v["min"], v["max"] = q.min(0).tolist(), q.max(0).tolist()
        s.j["accessors"].append(v); return len(s.j["accessors"]) - 1
    def luoi(s, pos, nor, uv, ix, chat): at = dict(POSITION=s.so(pos, "VEC3", 34962, True), NORMAL=s.so(nor, "VEC3", 34962)); at |= dict(TEXCOORD_0=s.so(uv, "VEC2", 34962)) if uv is not None else {}; return dict(attributes=at, indices=s.so(np.asarray(ix).reshape(-1).astype(np.uint32), "SCALAR", 34963), material=chat)
    def chat(s, ten, mau=(1, 1, 1, 1), hinh=None, hai=False): c = dict(name=ten, pbrMetallicRoughness=dict(baseColorFactor=list(mau), metallicFactor=0, roughnessFactor=1), extensions=dict(KHR_materials_unlit={})); c |= dict(doubleSided=True) if hai else {}; c |= dict(alphaMode="BLEND") if mau[3] < 1 else {}; c["pbrMetallicRoughness"] |= dict(baseColorTexture=dict(index=hinh)) if hinh is not None else {}; s.j["materials"].append(c); return len(s.j["materials"]) - 1
    def da(s, jo, w, nghich, khop, goc):
        """Thêm xương cho lưới: 4 xương mỗi đỉnh, ma trận dáng nghỉ."""
        s.j["accessors"].append(dict(bufferView=s.khuc(np.asarray(jo).round().astype("<u2").tobytes(), 34962), componentType=5123, count=len(jo), type="VEC4")); j = len(s.j["accessors"]) - 1
        s.j.setdefault("skins", []).append(dict(joints=khop, skeleton=goc, inverseBindMatrices=s.so(nghich, "MAT4"))); return dict(JOINTS_0=j, WEIGHTS_0=s.so(w / w.sum(1, keepdims=True), "VEC4", 34962))
    def ghi(s, f):
        s.b += bytes(-len(s.b) % 4); s.j["buffers"] = [dict(byteLength=len(s.b))]; j = json.dumps({k: v for k, v in s.j.items() if v != []}, ensure_ascii=False, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4); f.write_bytes(struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(s.b)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(s.b), 0x004E4942) + bytes(s.b))


dv = lambda v: v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-9)
tuyen = lambda c: tuple(float(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c)      # hệ số màu của glTF là tuyến tính


def dung(d, ten, ra):
    j, so = nap(d, ten); ds = [trai(m, so) for m in j["luoi"]]; cu = j.get("dungCu"); f = ANH / f"{ten}.webp"
    npc = ANH / f"{ten.removesuffix('-tram')}-3d.webp"; f = npc if npc.exists() else f      # NPC: {ten}.webp là tờ hình 2D, tranh của model là -3d
    anh = np.asarray(Image.open(f).convert("RGB")).astype(float) / 255 if not cu else None; W = 256 if cu else 2048
    for dam in np.arange(1300 if not cu else 300, 40, -10):      # dày nhất mà vừa khổ
        k = nuong(ds, anh, W, W // (4 if cu else 1), dam)
        if k: break
    to, uvs, cao = k; g = Glb(); b = io.BytesIO(); Image.fromarray(to).save(b, "PNG", optimize=True); g.j["images"].append(dict(name=f"{ten}_Atlas", mimeType="image/png", bufferView=g.khuc(b.getvalue()))); g.j["textures"].append(dict(source=0, sampler=0)); than = g.chat("Body" if not cu else "Tool", hinh=0, hai=True)
    ten_ = [n["ten"] for n in j["nut"]]; g.j["nodes"] = [dict(name=n["ten"], translation=n["t"], rotation=n["r"], scale=n["s"]) for n in j["nut"]]
    for n in j["nut"]:
        if n["cha"]: g.j["nodes"][ten_.index(n["cha"])].setdefault("children", []).append(ten_.index(n["ten"]))
    for n in ten_:
        pr, dau = [], 0; ph = [(m, u) for m, u in zip(ds, uvs) if m["khop"] == n]
        if ph:
            P, N, V, I = [], [], [], []
            for m, u in ph: p = m["a"]["pos"].reshape(-1, 3); P.append(p); N.append(m["a"]["nor"].reshape(-1, 3)); V.append(u); I.append(m["ix"] + dau); dau += len(p)
            pr.append(g.luoi(np.concatenate(P), dv(np.concatenate(N)), np.concatenate(V), np.concatenate(I), than))
        for m in j["rieng"]:
            if m["khop"] != n: continue
            ix = so(m["ix"]).astype(int).reshape(-1, 3); c = {"Glass": (*tuyen((.71, .8, .93)), .16), "Lamp": (*tuyen((1, .94, .78)), 1), "HelmetLining": (*tuyen(m["mau"] or (0, 0, 0)), 1)}[m["loai"]]; pr.append(g.luoi(so(m["pos"], 3), dv(so(m["nor"], 3)) * (-1 if m["lat"] else 1), None, ix[:, ::-1] if m["lat"] else ix, g.chat(m["loai"], c)))
        if pr: g.j["meshes"].append(dict(name=n, primitives=pr)); g.j["nodes"][ten_.index(n)]["mesh"] = len(g.j["meshes"]) - 1
    for diem in ("nong", "truoc", "sau") if cu else (): g.j["nodes"].append(dict(name=dict(nong="muzzle", truoc="gripLeft", sau="gripRight")[diem], translation=j[diem])); g.j["nodes"][0].setdefault("children", []).append(len(g.j["nodes"]) - 1)
    if j.get("xuong"):
        P, N, V, I, J, S, dau = [], [], [], [], [], [], 0
        for m, u in zip(ds, uvs): p = m["a"]["pos"].reshape(-1, 3); P.append(p); N.append(m["a"]["nor"].reshape(-1, 3)); V.append(u); I.append(m["ix"] + dau); J.append(m["a"]["jo"].reshape(-1, 4)); S.append(m["a"]["w"].reshape(-1, 4)); dau += len(p)
        N = np.concatenate(N); N[np.linalg.norm(N, axis=1) < .5] = (0, 1, 0)      # đỉnh của nắp đã bỏ, không tam giác nào dùng
        l = g.luoi(np.concatenate(P), dv(N), np.concatenate(V), np.concatenate(I), than); l["attributes"] |= g.da(np.concatenate(J), np.concatenate(S), so(j["nghich"], 16), [ten_.index(x) for x in j["xuong"]], ten_.index(j["xuong"][0]))
        g.j["meshes"].append(dict(name="Body", primitives=[l])); g.j["nodes"].append(dict(name="Body", mesh=len(g.j["meshes"]) - 1, skin=0)); g.j["nodes"][0].setdefault("children", []).append(len(g.j["nodes"]) - 1)
    nghi = {n["ten"]: np.r_[n["t"], n["r"], n["s"]] for n in j["nut"]}
    for c in j["clip"]:
        gio = {}; a = dict(name=c["ten"], channels=[], samplers=[], extras=dict(loop=c["lien"], speed=c["toc"]))
        for n, k in c["key"].items():
            v = so(k, 10); q = v[:, 3:7]; q = q * np.cumprod(np.r_[1, np.where((q[1:] * q[:-1]).sum(1) < 0, -1, 1)])[:, None]; q = dv(q)
            for duong, w, cu_ in (("translation", v[:, :3], nghi[n][:3]), ("rotation", q, nghi[n][3:7]), ("scale", v[:, 7:], nghi[n][7:])):
                dung_ = np.ptp(w, 0).max() < 1e-6
                if dung_ and np.abs(w[0] - cu_).max() < 1e-6: continue
                w = w[:1] if dung_ else w; t = gio.setdefault(len(w), g.so(np.arange(len(w)) * c["giay"] / c["n"], "SCALAR", khoang=True)); a["samplers"].append(dict(input=t, output=g.so(w, "VEC4" if duong[0] == "r" else "VEC3"), interpolation="LINEAR")); a["channels"].append(dict(sampler=len(a["samplers"]) - 1, target=dict(node=ten_.index(n), path=duong)))
        g.j["animations"].append(a)
    ra.mkdir(parents=True, exist_ok=True); g.ghi(ra / f"{ten}.glb"); return j, ds, dam, cao


TEN_KHOP = dict(nguoi="Cả model, giữ tỉ lệ", goc="Gốc, giữa hai bàn chân", hong="Hông", song1="Đốt sống dưới", song2="Đốt sống giữa", song3="Đốt sống trên, ngực", co="Cổ", dau="Đầu", lung="Đồ đeo lưng", baVai="Bả vai", canhTay="Cánh tay, khớp vai", khuyuPhu="Khớp phụ ở khuỷu, xoay nửa góc", cangTay="Cẳng tay, khớp khuỷu", banTay="Bàn tay", ngon="Bốn ngón", ngonCai="Ngón cái",
                dui="Đùi, khớp hông", goiPhu="Khớp phụ ở gối, xoay nửa góc", ongChan="Ống chân, khớp gối", banChan="Bàn chân, khớp cổ chân", muiChan="Mũi chân", toc1="Tóc khúc 1", toc2="Tóc khúc 2", toc3="Tóc khúc 3", toc4="Tóc khúc 4", vat="Vạt áo", denNguc="Đèn ngực", tuiHong="Túi hông", hopHong="Hộp hông", bung="Bụng", vayTruoc="Váy trước", vaySau="Váy sau", vay="Váy bên", duoiToc="Đuôi tóc")
def ten_khop(n): return TEN_KHOP.get(n) or TEN_KHOP[n[:-1]] + {"P": " phải", "T": " trái"}[n[-1]]


def so_do(d, ra):
    """so-do.csv: mọi vị trí tính bằng mét Unity ở dáng nghỉ, trục như trong GLB."""
    from kiem import Doc
    h = ["file,loai,ten,cha,x,y,z,gia_tri,ghi_chu"]; ghi = lambda f, l, t, c="", p=None, g="", n="": h.append(",".join([f, l, t, c, *(f"{v:.4f}" for v in (p if p is not None else ())), *([""] * (0 if p is not None else 3)), g if isinstance(g, str) else f"{g:.4f}", f'"{n}"']))
    for f in sorted(d.glob("*.json")):
        j = json.loads(f.read_text("utf8")); g = Doc(ra / f"{f.stem}.glb"); w = g.the(); p = np.concatenate([(w[n][:3, :3] @ g.mang(q["attributes"]["POSITION"]).T + w[n][:3, 3:]).T for n, i in g.ten.items() if "mesh" in g.nut[i] for q in g.j["meshes"][g.nut[i]["mesh"]]["primitives"]]); lo, hi = p.min(0), p.max(0); cho = lambda n, v: (w[n] @ np.r_[v, 1])[:3]
        if j.get("dungCu"):
            ghi(f.stem, "co", "dai", "", None, hi[2] - lo[2], "Dài theo nòng"); ghi(f.stem, "diem", "gripRight", "", cho(j["nut"][0]["ten"], j["sau"]), "", "Tay phải nắm"); ghi(f.stem, "diem", "gripLeft", "", cho(j["nut"][0]["ten"], j["truoc"]), "", "Tay trái đỡ"); ghi(f.stem, "diem", "muzzle", "", cho(j["nut"][0]["ten"], j["nong"]), "", "Đầu nòng"); continue
        ghi(f.stem, "co", "cao_model", "", None, hi[1] - lo[1], "Cả đồ đang mặc, dáng nghỉ"); ghi(f.stem, "co", "ti_le_model", "", None, j["cao"], "Tỉ lệ ở nút nguoi"); ghi(f.stem, "co", "cao_tren_man", "", None, j["caoMan"], "Chiều cao thấy trên màn, camera chúc 45 độ, tính bằng u"); ghi(f.stem, "co", "rong_model", "", None, hi[0] - lo[0], "")
        for n in j["nut"]:
            if n["ten"] != "toolSocket": ghi(f.stem, "khop", n["ten"], n["cha"] or "", w[n["ten"]][:3, 3], "", ten_khop(n["ten"]))
        for a, b, t in (("canhTayP", "cangTayP", "bap_tay"), ("duiP", "ongChanP", "dui")): ghi(f.stem, "dot", t, "", None, np.linalg.norm(w[a][:3, 3] - w[b][:3, 3]), f"{ten_khop(a)} tới {ten_khop(b).lower()}")
        for s, t in (("P", "phải"), ("T", "trái")): ghi(f.stem, "diem", f"long_ban_tay_{s}", f"cangTay{s}", cho(f"cangTay{s}", j["long"][s]), "", f"Lòng bàn tay {t}, chỗ nắm tay cầm")
        for i, v in enumerate(j["voi"] or []): ghi(f.stem, "diem", f"day_voi_xa_{i + 1}", "lung", cho("lung", v), "", "Khí đẩy phụt ra, hướng xuống theo trục y của lung")
    (ra / "so-do.csv").write_text("\n".join(h) + "\n", "utf-8-sig"); return len(h) - 1


if __name__ == "__main__":
    d, ra, *chon = sys.argv[1:]; d = Path(d); from kiem import kiem
    for f in sorted(d.glob("*.json")):
        if chon and f.stem not in chon: continue
        j, ds, dam, cao = dung(d, f.stem, Path(ra)); print(f.stem, f"{(Path(ra) / (f.stem + '.glb')).stat().st_size / 1e6:.1f} MB, {dam} px mỗi đơn vị, atlas dùng {cao} hàng", kiem(d, f.stem, Path(ra)))
    if not chon: print("so-do.csv", so_do(d, Path(ra)), "hàng"); (Path(ra) / "doc-truoc.md").write_bytes((Path(__file__).parent / "doc-truoc.md").read_bytes())
