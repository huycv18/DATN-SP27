"""U-307: xếp hình phải đưa sang và hình phải thay (hinh-130-164.csv) thành cây thư mục như trong Assets của Unity. Chỉ đọc bên Unity.
python -X utf8 -B projects/game-moi/tools/xep-hinh-unity.py <anh/ của bản sạch 164> <cảnh đã cắt bằng export_paintings.py> <F:/The-Novent> <thư mục ra trống>"""
import csv, json, re, shutil, sys
from collections import Counter
from pathlib import Path
from PIL import Image

ANH, CAT, UNITY, RA = map(Path, sys.argv[1:5])
if RA.exists() and any(RA.iterdir()): sys.exit(f"{RA} không trống")
PH, PT = "Assets/_Project/Art/Placeholder/", "Assets/NoventAssets/Paintings/"
ke = [d for d in csv.DictReader(open("projects/game-moi/ban-giao/unity/hinh-130-164.csv", encoding="utf-8-sig")) if d["Action"] in ("đưa sang", "thay")]
bang = json.load(open(ANH / "bang-anh.json", encoding="utf8"))["images"]
theo = {}
for k, v in bang.items(): theo.setdefault(v.get("file"), []).append((k, v))
MAU = dict(cam="Orange", do="Red", vang="Yellow", sang="On", tat="Off", thuong="Normal", tro="Hover", bam="Pressed", lech="OffTarget", thoat="Escaping", nen="Base")
MON = {"CGO-115": ("Cáp kéo tàu", "Tow Cable"), "CGO-116": ("Bình đẩy", "Thrust Tank"), "CGO-161": ("Lõi lọc khí", "Air Filter Core"), "CGO-162": ("Tấm chắn nhiệt", "Heat Shield Plate"), "CGO-163": ("Thuốc tê", "Numbing Serum"), "CGO-164": ("Pin khởi động", "Starter Battery"), "QST-DOBU": ("Bảng tên khổng lồ", "Giant Name Sign"), "QST-FIZZO": ("Lõi đẩy đặt riêng", "Custom Thrust Core")}
LOAI = {"DL-G01": "Driftmoth", "DL-G02": "SkitterRay", "DL-G04": "StingKrill", "DL-G05": "ArcEel"}
PHIM = dict(ken="Pod", nen="Background", suong="Frost", tay="Hand", dat="Earth", mep="Rim", canh="Hull", tau="Ship", lua="Fire", vong="Ring", manh="Fragment", da="Rock", tram="Station", khac="Puff", khoi="Smoke", phut="Jet", sao="Stars", than="Body", tia="Sparks", voi="Nozzle", nguoi="Person", phong="Room")
def m2(i, *b): return lambda m: b[0].format(*(MAU.get(x, x.title()) if x else "" for x in m.groups()))
# [mẫu tên bên web, chỗ và tên bên Unity]. Thiếu luật là dừng, không đoán.
LUAT = [
    (r"bat-ngam-(\w+)\.", m2(0, "UI/Capture/UI_Capture_Claw_{}")), (r"bat-vong-(\w+)\.", m2(0, "UI/Capture/UI_Capture_Ring_{}")),
    (r"khai-thac-(\d)\.", m2(0, "Environment/MiningCracks/VFX_MiningCrack_{}")), (r"^ngam-cam\.", "UI/Markers/MARK_Target_Orange"), (r"^ngam-nho-cam\.", "UI/Markers/MARK_Target_Small_Orange"),
    (r"^phao-thuong\.", "Environment/PracticeBuoy/BUOY_Practice_Normal"), (r"^phao-vo\.", "Environment/PracticeBuoy/BUOY_Practice_Broken"),
    (r"^cua/tron-canh\.", "Environment/AirlockGate/GATE_Iris_Sheet"), (r"^cua/tron-den-(\d)\.", m2(0, "Environment/AirlockGate/GATE_Lamp_{}")), (r"^cua/tron-gieng\.", "Environment/AirlockGate/GATE_Shaft"),
    (r"^cua/tron-quang\.", "Environment/AirlockGate/GATE_Glow"), (r"^cua/tron-va\.", "Environment/AirlockGate/GATE_FloorPatch"), (r"^cua/tron-vanh\.", "Environment/AirlockGate/GATE_Rim"),
    (r"^cua/den-chim-(\w+)\.", m2(0, "Environment/AirlockGate/GUIDE_FloorLamp_{}")), (r"^cua/den-kep-(\w+)\.", m2(0, "Environment/AirlockGate/GUIDE_ClampLamp_{}")),
    (r"^khi/khi-cam\.", "StationEmber/AirlockHatch/HATCH_RoomGlow"), (r"^khi/khi-den\.", "StationEmber/AirlockHatch/HATCH_Lamps"), (r"^khi/khi-hoi-(\d)\.", m2(0, "StationEmber/AirlockHatch/HATCH_Steam_{}")),
    (r"^khi/khi-nap\.", "StationEmber/AirlockHatch/HATCH_Iris_Sheet"), (r"^khi/khi-sau\.", "StationEmber/AirlockHatch/HATCH_Rim_Back"), (r"^khi/khi-truoc\.", "StationEmber/AirlockHatch/HATCH_Rim_Front"),
    (r"^menu/menu-dong\.", "UI/MainMenu/MENU_Motion_Sheet"), (r"^menu/menu-gach-cam\.", "UI/MainMenu/MENU_OrangeStroke"), (r"^menu/menu-nen\.", "UI/MainMenu/MENU_Background"), (r"^menu/menu-poster-(\w+)\.", m2(0, "UI/MainMenu/MENU_Poster_{}")),
    (r"^nhan-vat/(ingrid|linh)-3d\.", m2(0, "Characters/{0}/Textures3D/CHR_{0}_Atlas")), (r"^nhan-vat/ingrid-colle\.", "Characters/Ingrid/Textures3D/CHR_Ingrid_Wrench"),
    (r"^nhan-vat/(jonas|mei)-ngoai\.", m2(0, "Characters/{0}/Textures3D/CHR_{0}_SpaceSuit_Atlas")), (r"^nhan-vat/(jonas|mei)-tram\.", m2(0, "Characters/{0}/Textures3D/CHR_{0}_StationSuit_Atlas")),
    (r"^phim/suong-mu\.", "Illustrations/Opening/FILM_Fog"), (r"^phim/c4-canh-(duoi|tren)\.", lambda m: f"Illustrations/Opening/FILM_C4_Wing_{dict(duoi='Lower', tren='Upper')[m[1]]}"),
    (r"^phim/c(\d)-([a-z]+)(?:-(\d))?\.", lambda m: f"Illustrations/Opening/FILM_C{m[1]}_{PHIM[m[2]]}" + (f"_{m[3]}" if m[3] else "")),
    (r"^sinh-vat/(DL-G\d\d)(-vien)?\.", lambda m: f"Creatures/{LOAI[m[1]]}/{m[1]}_{LOAI[m[1]]}_Parts{'_Outline' if m[2] else ''}"),
    (r"^splash/tai\.", "Branding/Loading/LOADING_Wreck"), (r"^splash/tai-nhe\.", "Branding/Loading/LOADING_Wreck_Light"), (r"^splash/tai-mo\.", "Branding/Loading/LOADING_Wreck_Placeholder"),
    (r"/((?:CGO|QST)-\w+)\.", lambda m: f"Items/Icons/{m[1]}_{MON[m[1]][1].replace(' ', '')}_Icon"), (r"/TALLY\.", "Items/Icons/TALLY_Coin_Icon"),
    (r"/BS-1_NEO-([ENS])_tam(_cracked)?\.", lambda m: f"Boss/Scrapmaw/BS-1_Scrapmaw_Anchor{m[1]}_Plate{'_Cracked' if m[2] else ''}"), (r"/CORE_phong_p1\.", "Boss/Scrapmaw/BS-1_Scrapmaw_Core_Phase1"),
    (r"/ENV-BANG-VIP2\.", "Port/PORT_Sign_Trumbo"), (r"/PORT-VIP([12])(_sau)?(_doc)?\.", lambda m: f"Port/PORT_Ship_{dict(zip('12', ('Elonko', 'Trumbo')))[m[1]]}{'_Behind' if m[2] else ''}{'_Vertical' if m[3] else ''}"),
    (r"/chan-dung/(elonko|trumbo)_(hut_hang|vui)\.", lambda m: f"NPC/{m[1].title()}/Portraits/CHR_{m[1].title()}_Portrait_{dict(hut_hang='LetDown', vui='Happy')[m[2]]}"), (r"/chan-dung/(jonas|mei)_binh_thuong\.", m2(0, "Characters/{0}/Portraits/CHR_{0}_Portrait_Neutral")),
    (r"^trum-3d/hv-(\w+)\.", lambda m: "Boss/Scrapmaw/Textures3D/BS-1_Scrapmaw_" + dict(da="Skin", gan="Muscle", khoang="Cavity", loi="Core", ran="Cracks", rang="Teeth", vo="Shell", voTrong="Shell_Inside")[m[1]]),
    (r"^ui/bong-tikko\.", "NPC/Tikko/NPC_Tikko_Bubbles_Sheet"), (r"^ui/dau-ve-(moc|mui)-(\w+)\.", lambda m: f"UI/Return/UI_Return_{dict(moc='Beacon', mui='Arrow')[m[1]]}_{MAU[m[2]]}"), (r"^ui/dau-ve-(\w+)\.", m2(0, "UI/Return/UI_Return_Gate_{}")),
    (r"^ui/dau/bom-kinh\.", "StationEmber/OxygenPump/PUMP_Glass"), (r"^ui/dau/bom-tram\.", "StationEmber/OxygenPump/PUMP_Station"), (r"^ui/dau/chi-dich\.", "UI/Markers/MARK_Target_Teal"), (r"^ui/dau/chi-vet\.", "UI/Markers/MARK_Trail_Teal"),
    (r"^ui/dau/map-minh-(jonas|mei)\.", m2(0, "UI/MapMarkers/UI_Map_Self_{}")), (r"^ui/dong-ho-buoi\.", "UI/Gauges/UI_DayClock_Sheet"), (r"^ui/may-day-(tot|xau)\.", lambda m: f"UI/Gauges/UI_MachineDial_Ring_{dict(tot='Good', xau='Bad')[m[1]]}"), (r"^ui/may-dong-ho\.", "UI/Gauges/UI_MachineDial"),
    (r"^ui/ngam-cam\.", "UI/Markers/UI_Aim_Orange"), (r"^ui/ngam-ket\.", "UI/Markers/UI_Aim_Blocked"), (r"^ui/nut-dong-(\w+)\.", m2(0, "UI/Buttons/UI_ButtonClose_{}")), (r"^ui/tau-hong\.", "Port/PORT_Ship_Damage_Sheet"),
    (r"^ui/tranh/dung-(jonas|mei)\.", m2(0, "Illustrations/ILL_Standing_{}")), (r"^ui/tranh/neo-canh\.", "Illustrations/ILL_BrakeScene_Sheet"), (r"^ui/tranh/neo-xa\.", "Illustrations/ILL_BrakeScene_Far"), (r"^ui/tranh/ve-tikko\.", "Illustrations/ILL_TikkoNote"),
]
def dich(p):
    for r, t in LUAT:
        if m := re.search(r, p): return PH + (t if isinstance(t, str) else t(m)) + ".png"
    sys.exit(f"Chưa có luật đặt tên cho {p}")
def chep(tu, den):
    den = RA / den; den.parent.mkdir(parents=True, exist_ok=True)
    if tu.suffix == ".png": shutil.copyfile(tu, den)
    else: Image.open(tu).convert("RGBA").save(den, compress_level=6)

# Cảnh: file web nào thành mảnh nào, theo mã nội dung ở tên
noi = {}
for f, ds in theo.items():
    for _, v in ds:
        if v.get("type") == "room" and "lop" in v: noi[f] = v["room"].replace("-da-sua", "-repaired").replace("-hong", "-broken")
hang, dung, man, sua = [], {}, [], []
with open(UNITY / PH / "AssetManifest.csv", encoding="utf-8-sig") as f: cu_man = {d["File"]: d for d in csv.DictReader(f)}
def ghi(nguon, dich_, goi, viec, chu=""):
    if dich_.lower() in dung: sys.exit(f"Trùng đích {dich_}: {nguon} và {dung[dich_.lower()]}")
    dung[dich_.lower()] = nguon; hang.append(dict(Source=nguon, Target=dich_, Task=goi, Change=viec, InCsv="Yes" if not chu else "No", Note=chu))
canh = set()
for d in ke:
    p = d["File"]
    if p in noi:
        r = noi[p]; canh.add(r); f = f"{r}/{Path(p).stem}.png"; ghi(p, PT + f, "U-307", "thêm"); chep(CAT / f, PT + f); continue
    co = d["UnityFile"].split(" | ")[0]; den = "Assets/" + co if d["Action"] == "thay" else dich(p)
    if (UNITY / den).exists() != (d["Action"] == "thay"): sys.exit(f"{den}: bảng ghi {d['Action']} nhưng trong Unity {'đã' if (UNITY / den).exists() else 'chưa'} có")
    ghi(p, den, d["Task"], "thay" if d["Action"] == "thay" else "thêm"); chep(ANH / p, den)
    k, v = theo.get(p, [("", {})])[0]; im = Image.open(RA / den); ma = Path(den).stem.split("_")[0]
    if d["Action"] == "thay": # đổi cỡ, px mỗi u hay điểm neo thì dòng đang có trong AssetManifest cũng phải đổi
        cu = cu_man["Art/" + den.removeprefix(PH)]
        moi = cu | {"Width": str(im.width), "Height": str(im.height)} | ({"PixelsPerUnit": str(v["pxPerU"]), "PivotY": str(round(v["anchorUp"] / im.height, 4))} if "anchorUp" in v and "pxPerU" in v else {})
        if v.get("base"): moi["Footprint"] = json.dumps(v["base"])
        if moi != cu: sua.append(moi); hang[-1]["Note"] = "Sửa dòng AssetManifest: " + ", ".join(f"{c} {cu[c]} -> {moi[c]}" for c in moi if moi[c] != cu[c])
    else: man.append({"File": "Art/" + den.removeprefix(PH), "AssetID": ma if "-" in ma else "", "NameEN": MON.get(ma, ("", ""))[1], "NameVI": MON.get(ma, ("", ""))[0], "Kind": v.get("type", "image"), "Width": im.width, "Height": im.height, "PixelsPerUnit": v.get("pxPerU", ""),
        "PivotX": .5 if "anchorUp" in v else "", "PivotY": round(v["anchorUp"] / im.height, 4) if "anchorUp" in v else "", "WorldHeight": v.get("h", ""), "Footprint": json.dumps(v["base"]) if v.get("base") else "", "Status": "WillExpand", "SourceInRepo": "projects/game-moi/greybox-web/anh/" + p})
# Bốn cảnh đổi: thêm bảng đặt hình, và mảnh Unity chưa có hoặc cắt lệch một hàng điểm ảnh, để bảng và hình khớp nhau
bo = []
for r in sorted(canh):
    ds = json.load(open(CAT / r / "paintings.json", encoding="utf8")); manh = ds["pieces"] + ds.get("widePieces", [])
    ghi("", f"{PT}{r}/paintings.json", "U-307", "thay", "Bảng đặt hình, sinh bằng export_paintings.py"); chep_ = RA / PT / r / "paintings.json"; chep_.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(CAT / r / "paintings.json", chep_)
    for f in sorted({x["file"] for x in manh}):
        u = UNITY / PT / f
        if (PT + f).lower() in dung: continue
        if u.exists() and Image.open(u).size == Image.open(CAT / f).size: continue
        ghi("", PT + f, "U-307", "thay" if u.exists() else "thêm", "Hình như cũ, chỉ đổi tên hay cỡ mép, kèm để khớp bảng đặt hình"); chep(CAT / f, PT + f)
    can = {x["file"] for x in manh}; bo += [f"{PT}{r}/{p.name}" for p in sorted((UNITY / PT / r).glob("*.png")) if f"{r}/{p.name}" not in can]
    for f in can: assert (RA / PT / f).exists() or (UNITY / PT / f).exists(), f
def bang_csv(ten, ds, cot=None):
    with open(RA / ten, "w", encoding="utf-8-sig", newline="") as o: w = csv.DictWriter(o, cot or list(ds[0]), extrasaction="ignore", restval=""); w.writeheader(); w.writerows(ds)
bang_csv("bang-dich.csv", hang)
with open(UNITY / PH / "AssetManifest.csv", encoding="utf-8-sig") as f: cot = next(csv.reader(f))
bang_csv("them-vao-AssetManifest.csv", man, cot)
bang_csv("sua-trong-AssetManifest.csv", sua, cot)
kd = csv.DictReader(open("projects/game-moi/ban-giao/unity/hinh-130-164.csv", encoding="utf-8-sig"))
bang_csv("go-khoi-unity.csv", [dict(Target=t, Task="U-307", Note="Cảnh không còn dùng") for t in bo] + [dict(Target="Assets/" + d["UnityFile"].split(" | ")[0], Task=d["Task"], Note="Gỡ khi phần mới của gói đã chạy") for d in kd if d["Action"].startswith("gỡ") and not d["File"].startswith("canh/")])
# Bảng khung hình, mốc và điểm neo đi kèm các tấm ghép
sl = RA / "so-lieu"
for g in ("khai-bao-*.json", "sinh-vat/*.json", "menu/*.json", "trum-3d/*.json", "ui/bong-tikko.json", "ui/dong-ho-buoi.json", "ui/tau-hong.json", "ui/khai-bao-ui-*.json", "ui/dau/*.json", "ui/tranh/neo-canh.json", "tam-concept/*/khai-bao*.json", "tam-concept/E/45/*.json", "tam-concept/chan-dung/*.json"):
    for p in ANH.glob(g): q = sl / p.relative_to(ANH); q.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(p, q)
# Tự kiểm
trong = {p.relative_to(RA).as_posix() for p in (RA / "Assets").rglob("*") if p.is_file()}
assert trong == {h["Target"] for h in hang}, trong ^ {h["Target"] for h in hang}
assert sum(h["InCsv"] == "Yes" for h in hang) == len(ke)
for h in hang:
    if h["InCsv"] == "Yes" and h["Source"] not in noi: assert Image.open(RA / h["Target"]).size == Image.open(ANH / h["Source"]).size, h
    if h["Change"] == "thay": assert (UNITY / h["Target"]).exists(), h
for h in hang:
    if h["Note"].startswith("Sửa"): print(Path(h["Target"]).name, h["Note"][24:])
print(Counter((h["InCsv"], h["Change"], h["Target"].startswith(PT)) for h in hang), "gỡ cảnh", len(bo), "số liệu", sum(p.is_file() for p in sl.rglob("*")))
print({r: sum(h["Target"].startswith(PT + r) for h in hang) for r in sorted(canh)})
