"""ART-72: số ánh sáng cho cả game. Điểm đèn đọc trên ảnh chụp cỡ 664 px, máy đổi ra tọa độ sàn. Bốn nơi mẫu lấy từ config, chỉ đổi kiểu đèn và nền Trung tâm đã sửa.
python -B -X utf8 den_noi.py   -> ban-giao/art/anh-sang/SceneLight.csv, LightSource.csv và den.json (nạp thử: chup_tram.mjs, quet_map.mjs với sang=<den.json>)"""
import csv, json, sys
from pathlib import Path
G = Path(__file__).resolve().parents[3] / "projects/game-moi"; RA = G / "ban-giao/art/anh-sang"
R, PX = .70711, 1080 / 11.4 * 664 / 1920      # px mỗi u trên ảnh 664
HP, HPD, LAM, LN = "#FF9E4A", "#FFB26A", "#7FB4FF", "#A9D4FF"      # hổ phách, hổ phách dịu, lam màn hình, lam nhạt
# nơi: (nền, màu nền, ngoài, góc, mốc = điểm (px, py) trên ảnh ứng với (x, z)), rồi các đèn (tên, px, py, cao, tầm, màu, mạnh, ghi chú). Biết sẵn tọa độ thì ghi (x, z), None. Đèn đầu là nguồn chính.
HONG, SUA = ("#8092CD", .58, .14), ("#EACBC4", .55, .1)
NOI = {}
def noi(ma, nen, kieu, moc, *den, bong=.8, ten=""): NOI[ma] = dict(nen=nen, mau=kieu[0], ngoai=kieu[1], goc=kieu[2], moc=moc, den=den, bong=bong, ten=ten)
def vung(ma, nen, mau, tam, *den, ten=""): NOI[ma] = dict(nen=nen, mau=mau, ngoai=nen, goc=0, moc=(332, 187, *tam), den=den, bong=0, ten=ten, nang=True)
exec((Path(__file__).parent / "den_noi_so.py").read_text("utf8"))
def cho(n, px, py, cao):
    if py is None: return px
    ax, ay, x0, z0 = n["moc"]; d = (px - ax) / PX / R; t = -2 * ((py - ay) / PX + cao * R); return round(x0 + (t + d) / 2, 1), round(z0 + (t - d) / 2, 1)
def bang():
    doc = lambda t: list(csv.DictReader((G / f"config/chuong-1/{t}.csv").open(encoding="utf-8-sig"))); mau = ("HUB-hong", "HUB-da-sua", "BEN-EMBER", "C6")
    S, L = ([r for r in doc(t) if r["SceneLightID"] in mau] for t in ("SceneLight", "LightSource"))
    for r in S:
        if r["SceneLightID"] == "HUB-da-sua": r.update(Ambient=.87, AmbientColor=SUA[0], Note="Trung tâm đã sửa: sáng và sàn ngả ấm. Ngoài phòng tối hơn trong để phòng thành chỗ trú (ART-72)")
    for ma, n in NOI.items():
        g = n.get("nang"); S.append(dict(SceneLightID=ma, Ambient=n["nen"], AmbientColor=n["mau"], OutsideAmbient=n["ngoai"], CornerDark=n["goc"], SunDirDeg=-30 if g else "", SunShadow=.45 if g else "", SunStrength=.1 if g else "", SunRadius=17 if g else "", PlayerShadow=.5 if g or n["mau"] == SUA[0] else .72, ShadowPerHeight=2.2 if g else 2.7, DustBeam="", Status="PROPOSED", Note=n["ten"] + " (ART-72)"))
        for i, (ten, px, py, cao, tam, mau_, manh, y) in enumerate(n["den"]):
            x, z = cho(n, px, py, cao); L.append(dict(LightSourceID=f"{ma.lower()}-{ten}", SceneLightID=ma, X=x, Z=z, Height=cao, Radius=tam, Color=mau_, Strength=manh, ShadowStrength=0 if i or g else n["bong"], Desaturate=.3 if not i and not g and mau_.upper() in (HP, HPD, "#FF8A3C") else 0, Follow="", Layer=("L2" if f"{ma.lower()}-{ten}" in L2 else "L3") if g else "", Status="PROPOSED", Note=(("Nguồn chính: " if not i else "") + y).replace(", ", " - ")))
    kieu = {d: k for k, ds in KIEU.items() for d in ds.split()}; la = set(kieu) - {r["LightSourceID"] for r in L}; assert not la, f"kiểu của đèn không có: {la}"
    for r in L: r.update(FlickerKind=kieu.get(r["LightSourceID"], "Static"), FlickerSeconds="", FlickerDepth="")
    return S, L
if __name__ == "__main__":
    S, L = bang(); RA.mkdir(exist_ok=True)
    for s in S:
        ds = [r for r in L if r["SceneLightID"] == s["SceneLightID"]]; nhom = sum(r["Note"].startswith("Nhóm lam nhạt") for r in ds)
        assert len(ds) - max(0, nhom - 1) <= (6 if s["SunDirDeg"] else 5) and sum(r["FlickerKind"] == "Flicker" for r in ds) <= 2, s
        assert s["SunDirDeg"] or any(float(r["ShadowStrength"]) > .5 for r in ds), s; assert float(s["Ambient"]) >= .38 and float(s["OutsideAmbient"]) >= .3, s
    for t, ds in (("SceneLight", S), ("LightSource", L)):
        cot = (G / f"config/chuong-1/{t}.csv").read_text("utf-8-sig").splitlines()[0].split(","); cot += ["Layer"] if t == "LightSource" and "Layer" not in cot else []; cot.sort(key=lambda c: (c in ("Status", "Note"), c == "Note")); assert not any("," in str(r.get(c, "")) for r in ds for c in cot), "bộ đọc CSV của game không hiểu dấu nháy"
        with (RA / f"{t}.csv").open("w", encoding="utf8", newline="") as f: w = csv.DictWriter(f, cot, lineterminator="\n", extrasaction="ignore"); w.writeheader(); w.writerows(ds)
    if len(sys.argv) > 1: json.dump(dict(SceneLight=S, LightSource=L), open(sys.argv[1], "w", encoding="utf8"), ensure_ascii=False)
    from collections import Counter; k = Counter(r["FlickerKind"] for r in L); print(len(S), "nơi", len(L), "đèn", {a: f"{b} ({b / len(L):.0%})" for a, b in k.most_common()})
