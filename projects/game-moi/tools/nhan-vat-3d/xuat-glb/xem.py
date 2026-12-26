"""Trình xem GLB tự viết (chiếu thẳng góc 45, 45 như camera game, tô bóng như shader game) để soi file bằng mắt.
python -B -X utf8 xem.py <thư mục GLB>  -> so-voi-game.png, dang.png, dung-cu.png"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from kiem import Doc
ANH = Path(__file__).resolve().parents[3] / "greybox-web/anh/nhan-vat"; F = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", n)


def chup(vat, px=384, rong=1.9, goc=0., tam=(0, .5, 0), yaw=45, pitch=45, vien=True):
    """vat: [(Doc, ma trận khớp, ma trận gắn)]. Trả ảnh RGBA cạnh px."""
    a, b, c = np.radians((yaw, pitch, goc)); z = np.array([-np.sin(a) * np.cos(b), np.sin(b), np.cos(a) * np.cos(b)]); x = np.cross((0, 1, 0), z); x /= np.linalg.norm(x); V = np.stack([x, np.cross(z, x), z]); Q = np.array([[np.cos(c), 0, np.sin(c)], [0, 1, 0], [-np.sin(c), 0, np.cos(c)]]); S = px * 2; sau = np.full((S, S), -1e9); to = np.zeros((S, S, 4)); kinh = []
    for g, the, gan in vat:
        hinh = np.asarray(g.hinh()) / 255.; hh, hw = hinh.shape[:2]
        for ten, i in g.ten.items():
            if "mesh" not in g.nut[i]: continue
            M = gan @ the[ten]
            for p in g.j["meshes"][g.nut[i]["mesh"]]["primitives"]:
                P, N, I = (g.mang(k) for k in (p["attributes"]["POSITION"], p["attributes"]["NORMAL"], p["indices"])); I = I.reshape(-1, 3); m = g.j["materials"][p["material"]]; R = V @ Q @ M[:3, :3]; W = (V @ (Q @ (M[:3, :3] @ P.T + M[:3, 3:]) - np.array(tam)[:, None])).T; n = (R @ N.T).T; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; sx, sy = (W[:, 0] / rong + .5) * S, (.5 - W[:, 1] / rong) * S; uv = g.mang(p["attributes"]["TEXCOORD_0"]) if "TEXCOORD_0" in p["attributes"] else None; mau = np.array(m["pbrMetallicRoughness"]["baseColorFactor"][:3]) ** (1 / 2.2); trong = m.get("alphaMode") == "BLEND"; hai = m.get("doubleSided", False)
                X, Y = sx[I], sy[I]; dt = (X[:, 1] - X[:, 0]) * (Y[:, 2] - Y[:, 0]) - (X[:, 2] - X[:, 0]) * (Y[:, 1] - Y[:, 0])
                for t in np.nonzero((np.abs(dt) > 1e-9) & (hai | (dt < 0)))[0]:
                    x0, x1, y0, y1 = int(max(X[t].min(), 0)), int(min(X[t].max() + 1, S - 1)), int(max(Y[t].min(), 0)), int(min(Y[t].max() + 1, S - 1))
                    if x1 < x0 or y1 < y0: continue
                    gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); w1 = ((gx - X[t, 0]) * (Y[t, 2] - Y[t, 0]) - (X[t, 2] - X[t, 0]) * (gy - Y[t, 0])) / dt[t]; w2 = ((X[t, 1] - X[t, 0]) * (gy - Y[t, 0]) - (gx - X[t, 0]) * (Y[t, 1] - Y[t, 0])) / dt[t]; w0 = 1 - w1 - w2; q = (w0 >= 0) & (w1 >= 0) & (w2 >= 0)
                    if not q.any(): continue
                    w = np.stack([w0[q], w1[q], w2[q]], 1); d = w @ W[I[t], 2]; yy, xx = np.nonzero(q); yy, xx = yy + y0, xx + x0; k = d > sau[yy, xx]
                    if trong: kinh.append((yy[k], xx[k], d[k])); continue
                    yy, xx, w = yy[k], xx[k], w[k]; sau[yy, xx] = d[k]; c_ = np.tile(mau, (len(w), 1))
                    if uv is not None: u = w @ uv[I[t]]; c_ = hinh[np.minimum((u[:, 1] * hh).astype(int), hh - 1), np.minimum((u[:, 0] * hw).astype(int), hw - 1)]
                    nn = w @ n[I[t]]; s = np.clip((nn @ np.array([-.55, .3, .78]) / 1.0007 + .08) / .08, 0, 1)[:, None]; s = s * s * (3 - 2 * s) if m["name"] in ("Body", "Tool") else 1; to[yy, xx, :3] = c_ * (np.array([.74, .71, .84]) * (1 - s) + s); to[yy, xx, 3] = 1
    for yy, xx, d in kinh: k = d > sau[yy, xx]; to[yy[k], xx[k], :3] = to[yy[k], xx[k], :3] * .92 + np.array([.71, .8, .93]) * .08; to[yy[k], xx[k], 3] = 1
    im = Image.fromarray(np.uint8((to * 255).round()))
    if vien: A = np.asarray(im.getchannel("A")); r = 2.2 * S / (rong * 108); k = np.max([np.roll(A, (round(np.sin(t) * r), round(np.cos(t) * r)), (0, 1)) for t in np.arange(12) * np.pi / 6], 0); o = Image.new("RGBA", im.size, (31, 34, 56, 255)); o.putalpha(Image.fromarray(k)); o.alpha_composite(im); im = o
    return im.resize((px, px), Image.LANCZOS)


def nguoi(g, clip=None, gio=0., tool=None): t = g.the(clip, gio); return [(g, t, np.eye(4))] + ([(tool, tool.the(), t["toolSocket"])] if tool else [])


def to(o, cot, w, h, f, nen="#5A5478"):
    r = Image.new("RGB", (cot * w, -(-len(o) // cot) * (h + 28)), nen); d = ImageDraw.Draw(r)
    for i, (t, im) in enumerate(o): x, y = i % cot * w, i // cot * (h + 28); im = im.resize((w, h), Image.LANCZOS); r.paste(im, (x, y + 28), im); d.text((x + 6, y + 2), t, "#FFFFFF", F(17))
    r.save(f)


if __name__ == "__main__":
    ra = Path(sys.argv[1]); co = [t for t in ("viet-ngoai", "viet-tram", "niamh-ngoai", "niamh-tram") if (ra / f"{t}.glb").exists()]; G = {t: Doc(ra / f"{t}.glb") for t in co}; o = []
    # Cùng dáng với hàng 0 của hình chụp 2D: thả lơ lửng hoặc đứng. Đồ trạm chỉ chấm hướng 0: chup-2d.mjs quay người mà giữ bàn chân đang trụ của hướng trước, nên bảy hướng sau đứng khác clip Stand.
    for t in co:
        w = Image.open(ANH / f"{t}-2d.webp").convert("RGBA"); trung = []
        for cot in range(8):
            c = w.crop((cot * 192, 0, cot * 192 + 192, 192)); g = chup(nguoi(G[t], "FloatGesture" if "ngoai" in t else "Stand", 0 if "ngoai" in t else 4), 288, goc=cot * 45); p, q = (np.asarray(v.resize((192, 192)).getchannel("A")) > 128 for v in (c, g)); trung.append((p & q).sum() / (p | q).sum())
            if cot in (0, 3, 7): o += [(f"{t} {cot}, trong game", c), (f"{t} {cot}, GLB", g)]
        print(t, "bóng dáng trùng hình trong game ở 8 hướng:", " ".join(f"{v:.0%}" for v in trung), flush=True); assert min(trung if "ngoai" in t else trung[:1]) > .85, t
    to(o, 6, 300, 300, ra / "so-voi-game.png"); o = []
    for t in ("viet-ngoai", "niamh-tram") if len(co) == 4 else ():
        for a in G[t].j["animations"]:
            if a["name"][:4] in ("Hold", "Use_") and a["name"][-3:] not in ("601", "603", "604", "605", "606", "401", "602"): continue
            ma = a["name"][-7:] if a["name"][:4] in ("Hold", "Use_") else None; o.append((f"{t} {a['name']}", chup(nguoi(G[t], a["name"], .7, Doc(ra / f"{ma}.glb") if ma else None), 240, 2.2)))
    for t in ("niamh-ngoai", "viet-tram") if o else (): o += [(f"{t} {n}", chup(nguoi(G[t], n, .4, Doc(ra / "TOL-603.glb") if n[:3] == "Use" else None), 240, 2.2)) for n in (("Fly", "Use_TOL-603") if "ngoai" in t else ("Walk", "Run"))]
    if o: to(o, 8, 240, 240, ra / "dang.png")
    dc = sorted(f.stem for f in ra.glob("TOL-*.glb"))
    if dc: to([(t, chup([(g, g.the(), np.eye(4))], 300, .95, tam=(0, .02, .15), yaw=90 + 25, pitch=20)) for t in dc for g in [Doc(ra / f"{t}.glb")]], 5, 300, 300, ra / "dung-cu.png")
