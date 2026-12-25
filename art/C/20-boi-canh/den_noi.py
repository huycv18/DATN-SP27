"""ART-72: số ánh sáng cho mọi nơi còn lại. Điểm đèn đọc trên ảnh chụp cỡ 664 px, máy đổi ra tọa độ sàn.
python -B -X utf8 den_noi.py <file.json>   -> { SceneLight, LightSource } để nạp thử: chup_tram.mjs, quet_map.mjs với sang=<file.json>
python -B -X utf8 den_noi.py bang          -> hai bảng markdown cho anh-sang-mau.md"""
import json, sys
R, PX = .70711, 1080 / 11.4 * 664 / 1920      # px mỗi u trên ảnh 664
HP, HPD, LAM, LN = "#FF9E4A", "#FFB26A", "#7FB4FF", "#A9D4FF"      # hổ phách, hổ phách dịu, lam màn hình, lam nhạt
# nơi: (nền, màu nền, ngoài, góc, mốc = điểm (px, py) trên ảnh ứng với (x, z)), rồi các đèn (tên, px, py, cao, tầm, màu, mạnh, [nhấp nháy], ghi chú). Đèn đầu là nguồn chính.
HONG, SUA = ("#8092CD", .58, .14), ("#C4B0D6", .55, .1)
NOI = {}
def noi(ma, nen, kieu, moc, *den, bong=.8, ten=""): NOI[ma] = dict(nen=nen, mau=kieu[0], ngoai=kieu[1], goc=kieu[2], moc=moc, den=den, bong=bong, ten=ten)
def vung(ma, nen, mau, tam, *den, ten=""): NOI[ma] = dict(nen=nen, mau=mau, ngoai=nen, goc=0, moc=(332, 187, *tam), den=den, bong=0, ten=ten, nang=True)
exec(open(__file__.replace("den_noi.py", "den_noi_so.py"), encoding="utf8").read())
def cho(n, px, py, cao): ax, ay, x0, z0 = n["moc"]; d = (px - ax) / PX / R; t = -2 * ((py - ay) / PX + cao * R); return round(x0 + (t + d) / 2, 1), round(z0 + (t - d) / 2, 1)
def bang():
    S, L = [], []
    for ma, n in NOI.items():
        g = n.get("nang"); S.append(dict(SceneLightID=ma, Ambient=n["nen"], AmbientColor=n["mau"], OutsideAmbient=n["ngoai"], CornerDark=n["goc"], SunDirDeg=-30 if g else "", SunShadow=.45 if g else "", SunStrength=.1 if g else "", SunRadius=17 if g else "", PlayerShadow=.5 if g or n["mau"] == SUA[0] else .72, ShadowPerHeight=2.2 if g else 2.7, DustBeam="", Status="PROPOSED", Note=n["ten"]))
        for i, (ten, px, py, cao, tam, mau, manh, nhay, y) in enumerate(n["den"]):
            x, z = cho(n, px, py, cao); k, giay, sau = nhay or ("", 0, 0)
            L.append(dict(LightSourceID=f"{ma.lower()}-{ten}", SceneLightID=ma, X=x, Z=z, Height=cao, Radius=tam, Color=mau, Strength=manh, ShadowStrength=0 if i or g else n["bong"], Desaturate=.3 if not i and not g and mau.upper() in (HP, HPD, "#FF8A3C") else 0, FlickerKind=k, FlickerSeconds=giay, FlickerDepth=sau, Follow="", Status="PROPOSED", Note=("Nguồn chính: " if not i else "") + y))
    return S, L
if __name__ == "__main__":
    S, L = bang()
    assert all(1 <= sum(r["SceneLightID"] == s["SceneLightID"] for r in L) <= 5 for s in S), "mỗi nơi một nguồn chính, tối đa bốn phụ"
    if sys.argv[1] != "bang": json.dump(dict(SceneLight=S, LightSource=L), open(sys.argv[1], "w", encoding="utf8"), ensure_ascii=False); print(len(S), "nơi", len(L), "đèn")
    else:
        for ds, bo in ((S, ("DustBeam", "Status")), (L, ("Follow", "Status"))): cot = [c for c in ds[0] if c not in bo]; print("| " + " | ".join(cot) + " |\n|" + "---|" * len(cot)); [print("| " + " | ".join(str(r[c]).replace(".", ",") if isinstance(r[c], float) else str(r[c]) for c in cot) + " |") for r in ds]; print()
