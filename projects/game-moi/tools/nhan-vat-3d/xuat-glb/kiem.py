"""Đọc lại GLB bằng trình đọc riêng, không dùng chung mã với lúc ghi, rồi so với số liệu lấy thẳng từ mã game. Lệch là dừng.
python -B -X utf8 kiem.py <thư mục tạm> <thư mục ra>"""
import io, json, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image


class Doc:
    def __init__(s, f):
        b = Path(f).read_bytes(); m, v, n = struct.unpack_from("<III", b); assert (m, v, n) == (0x46546C67, 2, len(b)); a, k = struct.unpack_from("<II", b, 12); assert k == 0x4E4F534A; s.j = json.loads(b[20:20 + a]); c, k = struct.unpack_from("<II", b, 20 + a); assert k == 0x004E4942 and 28 + a + c == len(b); s.b = b[28 + a:]
        s.nut = s.j["nodes"]; s.cha = {c: i for i, n in enumerate(s.nut) for c in n.get("children", [])}; s.ten = {n["name"]: i for i, n in enumerate(s.nut)}; assert len(s.ten) == len(s.nut), "trùng tên khớp"
    def mang(s, i): a = s.j["accessors"][i]; v = s.j["bufferViews"][a["bufferView"]]; k = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)[a["type"]]; r = np.frombuffer(s.b, {5126: "<f4", 5125: "<u4", 5123: "<u2"}[a["componentType"]], a["count"] * k, v["byteOffset"]).reshape(-1, k); assert np.isfinite(r).all(); return r
    def hinh(s): i = s.j["images"][0]; v = s.j["bufferViews"][i["bufferView"]]; return Image.open(io.BytesIO(s.b[v["byteOffset"]:v["byteOffset"] + v["byteLength"]])).convert("RGB")
    def clip(s, ten): return next(a for a in s.j["animations"] if a["name"] == ten)
    def da(s, a, P, N, the, i=slice(None)):
        """Đỉnh và pháp tuyến sau khi xương kéo da, tọa độ của cả model. the: ma trận khớp từ the(). i: chỉ tính các đỉnh này."""
        P, N = P[i], N[i]
        k = s.j["skins"][0]; B = s.mang(k["inverseBindMatrices"]).reshape(-1, 4, 4).transpose(0, 2, 1); K = np.stack([the[s.nut[i]["name"]] for i in k["joints"]]) @ B
        M = np.einsum("nk,nkij->nij", s.mang(a["WEIGHTS_0"])[i], K[s.mang(a["JOINTS_0"])[i]]); return np.einsum("nij,nj->ni", M, np.c_[P, np.ones(len(P))])[:, :3], np.einsum("nij,nj->ni", M[:, :3, :3], N)
    def the(s, ten=None, gio=0.):
        """Ma trận thế giới của mọi khớp, ở dáng nghỉ hay tại một thời điểm của clip."""
        r = {i: [np.array(n.get(k, m), float) for k, m in (("translation", [0, 0, 0]), ("rotation", [0, 0, 0, 1]), ("scale", [1, 1, 1]))] for i, n in enumerate(s.nut)}
        for c in s.clip(ten)["channels"] if ten else ():
            q = s.clip(ten)["samplers"][c["sampler"]]; t, v = s.mang(q["input"])[:, 0], s.mang(q["output"]); i = min(max(np.searchsorted(t, gio, "right") - 1, 0), len(t) - 1); k = min(i + 1, len(t) - 1); w = 0 if k == i else np.clip((gio - t[i]) / (t[k] - t[i]), 0, 1); x = v[i] * (1 - w) + v[k] * w; r[c["target"]["node"]][("translation", "rotation", "scale").index(c["target"]["path"])] = x / np.linalg.norm(x) if len(x) == 4 else x
        ra = {}
        def tinh(i):
            if i in ra: return ra[i]
            t, (x, y, z, w), k = r[i]; m = np.eye(4); m[:3, :3] = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]) * k; m[:3, 3] = t; ra[i] = tinh(s.cha[i]) @ m if i in s.cha else m; return ra[i]
        return {n: tinh(i) for n, i in s.ten.items()}


def kiem(d, ten, ra):
    g = Doc(ra / f"{ten}.glb"); j = json.loads((d / f"{ten}.json").read_text("utf8")); b = np.fromfile(d / f"{ten}.bin", "<f4"); so = lambda c, k=1: b[c[0]:c[0] + c[1]].reshape(-1, k); assert {n["ten"] for n in j["nut"]} <= set(g.ten)
    for n in j["nut"]: i = g.ten[n["ten"]]; assert (n["cha"] and g.ten[n["cha"]]) == g.cha.get(i), n["ten"]
    tong = [0, 0]
    for n in g.ten:      # từng tam giác của khớp: đúng chỗ, đúng số, đúng chiều quay
        goc = [m for m in j["luoi"] if m["khop"] == n]; r = [m for m in j["rieng"] if m["khop"] == n]; i = g.nut[g.ten[n]].get("mesh"); assert (i is None) == (not goc and not r), n
        if i is None: continue
        pr = g.j["meshes"][i]["primitives"]; cho = []
        if goc: cho.append(np.concatenate([so(m["pos"], 3)[so(m["ix"]).astype(int).reshape(-1)] for m in goc]))
        for m in r: ix = so(m["ix"]).astype(int).reshape(-1, 3); cho.append(so(m["pos"], 3)[(ix[:, ::-1] if m["lat"] else ix).reshape(-1)])
        assert len(pr) == len(cho)
        for p, c in zip(pr, cho):
            P, I, N = g.mang(p["attributes"]["POSITION"]), g.mang(p["indices"])[:, 0], g.mang(p["attributes"]["NORMAL"]); assert len(I) == len(c) and np.abs(P[I] - c).max() < 1e-6 and np.abs(np.linalg.norm(N, axis=1) - 1).max() < 1e-3, n; tong[0] += len(P); tong[1] += len(I) // 3; a = g.j["accessors"][p["attributes"]["POSITION"]]; assert np.allclose(a["min"], P.min(0)) and np.allclose(a["max"], P.max(0))
            if "TEXCOORD_0" in p["attributes"]: V = g.mang(p["attributes"]["TEXCOORD_0"]); assert V.min() >= 0 and V.max() <= 1
    assert min(g.hinh().size) >= 64; lech = noi = da = 0; mau = None; assert [c["ten"] for c in j["clip"]] == [a["name"] for a in g.j.get("animations", [])]
    for c in j["clip"]:
        for k in c["kiem"]:
            w = g.the(c["ten"], k["khung"] * c["giay"] / c["n"])
            for n, m in k["the"].items(): lech = max(lech, np.abs(w[n] - np.array(m).reshape(4, 4).T).max())
            if j.get("xuong"):      # da: tự nhân xương với trọng số trong file rồi so với đỉnh lấy từ game
                if mau is None: q = g.j["meshes"][g.nut[g.ten["Body"]]["mesh"]]["primitives"][0]["attributes"]; P, N = g.mang(q["POSITION"]), g.mang(q["NORMAL"]); D = np.array(k["dinh"])[:, :3]; mau = np.array([np.abs(P - v).max(1).argmin() for v in D]); assert np.abs(P[mau] - D).max() < 1e-5
                da = max(da, np.abs(g.da(q, P, N, w, mau)[0] - np.array(k["dinh"])[:, 3:]).max())
        if c["lien"]: x, y = g.the(c["ten"], 0), g.the(c["ten"], c["giay"]); noi = max(noi, max(np.abs(x[n] - y[n]).max() for n in x))
    assert lech < 2e-3 and noi < 1e-3 and da < 2e-3, (ten, lech, noi, da); return f"ĐẠT: {len(g.nut)} nút, {tong[0]} đỉnh, {tong[1]} tam giác, {len(j['clip'])} clip, lệch dáng tối đa {lech:.5f}, mối lặp {noi:.5f}, da lệch {da:.5f}"


if __name__ == "__main__":
    for f in sorted(Path(sys.argv[2]).glob("*.glb")): print(f.stem, kiem(Path(sys.argv[1]), f.stem, Path(sys.argv[2])))
