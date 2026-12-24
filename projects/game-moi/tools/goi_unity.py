"""Gom tài nguyên thành một thư mục đặt tên chuẩn để dev dựng game trong Unity.
Chạy từ gốc repo: python -X utf8 projects/game-moi/tools/goi_unity.py [thư mục ra] [--khong-file-goc]
Tên file: <Mã>_<TênTiếngAnh>[_<TrạngThái>].png. Đổi webp sang PNG vì Unity không nhập webp.
Mã giữ nguyên theo GDD và file CSV, nên thay hình mới chỉ cần chép đè cùng tên."""
import csv, json, re, shutil, sys
from pathlib import Path
from PIL import Image

G = Path("projects/game-moi"); ANH = G / "greybox-web/anh"; C16 = Path("art/C/16-concept-art-v2")
RA = Path(next((a for a in sys.argv[1:] if not a.startswith("--")), "goi-unity/TheNovent_Resources"))
bang = json.loads((ANH / "bang-anh.json").read_text("utf8"))

# Tên tiếng Anh theo mã: lấy ở GDD, chỗ GDD chưa có thì ghi ở đây
TEN = {}
for f in ("vat-pham", "tram-va-cang", "kinh-te-tien-trinh"):
    for l in (G / f"gdd/he-thong/{f}.md").read_text("utf8").splitlines():
        if m := re.match(r"\| ([A-Z]{3}-\d{3}) \| ([^|]+?) / ([^|]+?) \|", l): TEN.setdefault(m[1], (m[2], m[3]))
TEN |= {"SLV-111": ("Hòm kỹ thuật Seed", "Seed Tech Crate"), "SLV-112": ("Kho hàng Seed gia cố", "Reinforced Seed Vault"), "TOL-401": ("Bộ kích nguồn", "Power Jumper")}
for i, t in enumerate(("Plasma Tether", "Stasis Gun", "Plasma Rifle", "Mining Drill", "Thermal Cutter", "Salvage Cutter")): TEN[f"TOL-60{i+1}"] = (t, t)
for k, t in {"OXY-1": "Oxygen", "BAG-1": "Cargo", "THR-1": "Thruster", "ENV-1": "Suit", "TET-2": "Plasma Tether", "DRL-2": "Mining Drill", "THC-2": "Thermal Cutter", "SVC-2": "Salvage Cutter", "STA-2": "Stasis Gun", "RIF-2": "Plasma Rifle"}.items(): TEN[f"UPG-{k}"] = (f"Nâng cấp {t}", f"Upgrade {t}")
TEN |= {"DL-G01": ("Driftmoth",) * 2, "DL-G02": ("Skitter Ray",) * 2, "DL-G04": ("Sting Krill",) * 2, "DL-G05": ("Arc Eel",) * 2, "BS-1": ("Scrapmaw",) * 2}
TEN |= {f"ENV-{a}": (b, c) for a, b, c in [("01", "Nền trời", "Sky"), ("03", "Vỏ tàu mẹ", "Cradle Hull"), ("07", "Thiên thạch", "Asteroid"), ("09", "Tấm vỏ rách", "Torn Hull Plate"), ("11", "Bó dầm", "Beam Bundle"), ("12", "Vỏ trạm Ember", "Ember Exterior"), ("13", "Cửa khí Ember", "Ember Airlock"), ("14", "Sàn bến", "Mooring Deck"), ("15", "Cọc neo", "Mooring Post"), ("16", "Đèn phao", "Corridor Buoy"), ("18", "Vỏ Station Cinder", "Cinder Exterior"), ("19", "Cửa vào Cinder", "Cinder Entrance"), ("20", "Đèn Cinder", "Cinder Light"), ("26", "Recall Beacon", "Recall Beacon"), ("27", "Oxygen Cache", "Oxygen Cache"), ("28", "Mảnh trôi H01", "Drifting Debris"), ("29", "Đầu cáp chập H02", "Live Cable End"), ("31", "Miệng ống xì H03", "Vent Jet Nozzle"), ("33", "Rạn vụn", "Shatterline")]}
TEN |= {"KH01": ("Buồng ngủ đông", "Cryo Room"), "KH02": ("Cửa khí", "Airlock"), "KH03": ("Kho", "Storage"), "KH04": ("Khoang neo", "Anchor Bay"), "KH05": ("Xưởng", "Workshop"), "KH06": ("Khoang liên lạc", "Comms Room"), "KH07": ("Cảng", "Port"), "KH13": ("Động cơ chính", "Main Engine")}
CIN = {"C1": "BrokenAirlock", "C2": "MainCorridor", "C3": "CryoBayLeft", "C5": "CryoBayRight", "C6": "EngineRoom", "C7": "Cockpit"}
NGACH = ["BuoyPocket", "SnappedWing", "JammedBay", "KeelBelly", "LowerDeck", "LeaningMast", "StoneEye", "GlowCavern", "HooksTail", "ShatterGap"]

# Từng chữ trong tên file tiếng Việt không dấu. Cụm dài đứng trước. Thiếu chữ nào thì dừng, không đoán.
CHU = [l.split("=") for l in """binh-thuong=Neutral quyet-tam=Determined ngac-nhien=Surprised so-ngat=Suffocating tap-trung=Focused lich-su=Polite boi-roi=Flustered cuoi-nguong=ShySmile vui=Happy buc=Annoyed met=Tired lo=Worried dau=Hurt
khung-chinh=PanelMain khung-phu=PanelSub khung-canh-bao=PanelWarning khung-tranh=PictureFrame nut-chinh=ButtonPrimary nut-phu=ButtonSecondary nut-tru=ButtonMinus nut-cong=ButtonPlus nut-trai=ButtonLeft nut-phai=ButtonRight nut-canh-bao=ButtonWarning
o-vat-pham=SlotItem o-dung-cu=SlotTool the-lon=CardLarge the-vat=CardItem the-ten=NameTag huy-hieu=Badge dong-co-sang=EngineLit dong=Row dau-chon=SelectMark sao=Star ghim=Pin nen-so=NumberBack dai-canh-bao=WarningStrip kien-nhan=Patience doc=VerticalGauge phim=KeyCap
chat-thai=Waste nhiet=Heat nguong=Threshold cap=Tier dac=Filled rong=Empty cuon=Scroll ranh=Track tay=Handle gach-mat=Divider mui-ten-so=CompareArrow ic=Icon tab=Tab focus=Focus cargo=Cargo oxy=Oxygen vo=Frame khi=Fill kinh=Glass
canh-bao=Warning can-sua=NeedsRepair thieu-navy=MissingNavy thieu=Missing du=Enough day=Fill qua-tai=Overload thap=Low nguy=Danger qua=Over thuong=Normal tro=Hover bam=Pressed khoa=Locked chon=Selected cam=Held trong=Empty co=Filled het=Disabled nho=Small dai=Long ngan=Short
sua-duoc=Repairable muc-tieu=Objective da-sua=Repaired hong=Broken minh=Self huong=Heading nha=Home cua=Entrance beacon=Beacon cache=OxygenCache ngach=Nook map=Map tram=Station suong=Fog nen=Base cum=Clump mep=Edge bat=On tat=Off viet=Viet niamh=Niamh
toi-giao-thuong=EveningTrade toi-di-dem=EveningNightRun toi-ngu=EveningSleep dung=Standing ke-trong=EmptyShelf icon=Icon ban-do=Map cach-choi=HowToPlay khong-chu=NoText che=Occluder san=Floor ket-chuong=ChapterEnd mo-dau=TitleScreen tau=Ship
canh-cua-troi=DriftingDoor dong-bac=WallNE dong-nam=WallSE tay-bac=WallNW tay-nam=WallSW hanh-lang-tam=CorridorTemp ngang-cua=DoorLintel ngang=Lintel tru-nguon=PowerPost tru=Pillar tu-do=Lockers nam-dong=WallSouthEast nam-tay=WallSouthWest nam=WallS bac=WallN dong-kin=Closed be-nhat-ky=LogStand ban-may=MachineDesk ban-lai=HelmDesk be=Stand canh-bac=DoorLeafN canh-nam=DoorLeafS ghe=Chair o=Slot tay-w=WallW da=Rock
luoi-thong-gio=VentGrille tam-va=PatchPlate thung=Hole vach-son=PaintStripe vet-nut=Crack hieu=Beacon vach=Wall noi=Talk tho=Idle len=North xuong=South phai=East trai=Left truoc=Front loi=Core""".split() for l in [l]]
CHU.sort(key=lambda x: -len(x[0])); TU = dict(CHU)
GIU = re.compile(r"^(\d+|[A-F]\d?|[ab]|side|top|floor|roof|on|off|used|hot|full|broken|repaired|cracked|dead|attack\d?|open|stagger|transition|alert|drift|flee|stasis|p\d|v\d|n\d|NEO|[xnz]{1,3}z?|[NSE]|C\d|D\d|M\d|V\d|NoText)$")
thieu = set()


def dich(s):
    """'nut-chinh-thuong' -> 'ButtonPrimary_Normal'"""
    ra, s = [], s.replace("_", "-")
    while s:
        for k, v in CHU:
            if s == k or s.startswith(k + "-"): ra.append(v); s = s[len(k) + 1:]; break
        else:
            t, _, s = s.partition("-")
            if not GIU.match(t): thieu.add(t)
            ra.append(t[0].upper() + t[1:])
    return "_".join(ra)


pas = lambda s: re.sub(r"[^A-Za-z0-9]", "", s.title() if s.islower() else s)
theo_file = {}
for k, v in bang["images"].items():
    for f in [v.get("file"), v.get("top"), v.get("side"), v.get("roof")] + [x for c in v.get("cells", []) for x in (c.get("top"), c.get("side"))]:
        if isinstance(f, str): theo_file.setdefault(f, []).append((k, v))
hang, dung = [], set()


def ghi(src, thu_muc, ten, ma="", vi="", en="", tinh="ConceptTemp", meta=None, ghi_chu=""):
    src = Path(src); d = RA / thu_muc / f"{ten}.png"; assert str(d).lower() not in dung, f"trùng tên {d} từ {src}"; dung.add(str(d).lower())
    d.parent.mkdir(parents=True, exist_ok=True); im = Image.open(src); w, h = im.size
    shutil.copyfile(src, d) if src.suffix == ".png" else im.convert("RGBA").save(d, compress_level=6)
    m = meta or {}; px = py = ""
    if "anchorUp" in m: px, py = .5, round(m["anchorUp"] / h, 4)
    elif "anchor" in m: px, py = round(m["anchor"][0] / w, 4), round(1 - m["anchor"][1] / h, 4)
    chan = m.get("foot") or m.get("base") or ""
    hang.append([f"{thu_muc}/{ten}.png", ma, en, vi, m.get("type", "ui" if thu_muc.startswith("Art/UI") else "image"), w, h, m.get("pxPerU", ""), px, py, m.get("h", ""), json.dumps(chan) if chan else "", json.dumps(m["at"]) if "at" in m else "", m.get("room", ""), tinh, src.as_posix(), ghi_chu])


def mot_hinh(p):
    f = p.relative_to(ANH).as_posix(); s = p.stem; metas = theo_file.get(f, []); meta = metas[0][1] if metas else None
    a = dict(meta=meta); en = lambda ma: pas(TEN[ma][1]); duoi = lambda t: f"_{t}" if t else ""
    if s == "the-novent-logo": return ghi(p, "Art/Branding", "Logo_TheNovent", tinh="Final")
    if f.startswith("nhan-vat/"):
        ai, do = s.split("-"); return ghi(p, f"Art/Characters/{ai.title()}/Textures3D", f"CHR_{ai.title()}_{'SpaceSuit' if do == 'ngoai' else 'StationSuit'}_Atlas", f"CHR-{ai.upper()}", ghi_chu="Atlas UV của model dựng bằng three.js, chưa có file model cho Unity")
    if "chan-dung/" in f:
        ai, t = s.split("_", 1); return ghi(p, f"Art/{'Characters' if ai in ('viet', 'niamh') else 'NPC'}/{ai.title()}/Portraits", f"CHR_{ai.title()}_Portrait_{dich(t)}", f"CHR-{ai.upper()}")
    if s.startswith("NPC-"):
        ai, t = s[4:].split("_"); return ghi(p, f"Art/NPC/{ai.title()}/Sprites", f"CHR_{ai.title()}_{dich(t)}", s.split("_")[0], **a)
    if s == "tikko_tau": return ghi(p, "Art/NPC/Tikko/Portraits", "CHR_Tikko_Portrait_Ship", "TA-01")
    if m := re.match(r"(DL-G\d\d|BS-1)_(.+)", s):
        nhom = pas(TEN[m[1]][1]); t = m[2].replace("NEO-", "Anchor").replace("p1", "Phase1").replace("p2", "Phase2"); t = "_".join({"loi": "Core", "trai": "Left"}.get(x, x[0].upper() + x[1:]) for x in t.split("_"))
        return ghi(p, f"Art/{'Creatures' if m[1][0] == 'D' else 'Boss'}/{nhom}", f"{m[1]}_{nhom}_{t}", m[1], *reversed(TEN[m[1]][::-1]), **a)
    if m := re.match(r"(UPG-[A-Z]{3}-\d|[A-Z]{3}-\d{3})(?:_(.+))?$", s):
        ma, t = m[1], m[2]; vi, e = TEN[ma]; cu = ma.startswith("TOL"); tt = "BeingRedone" if cu or ma in ("UPG-TET-2", "UPG-DRL-2", "UPG-THC-2", "UPG-SVC-2", "UPG-STA-2", "UPG-RIF-2") else "ConceptTemp"
        t = {None: None, "icon": "Icon", "n1": "Crack1", "n2": "Crack2", "vo": "Broken"}[t]; the = cu or ma.startswith("SLV")
        if the and t is None: t = "Held" if cu else "World"
        elif the and t in ("Crack1", "Crack2", "Broken"): t = f"World_{t}"
        else: t = "Icon"
        return ghi(p, "Art/Tools" if cu else "Art/Items/World" if t.startswith("World") else "Art/Items/Icons", f"{ma}_{pas(e)}{duoi(t)}", ma, vi, e, tt, **a)
    if m := re.match(r"(ENV-\d\d)(?:_(.+))?$", s):
        vi, e = TEN[m[1]]; so = int(m[1][4:]); t = "_".join(TU.get(x) or ({"da": "Rock", "on": "On", "off": "Off", "used": "Used", "top": "Top", "side": "Side", "floor": "Floor"}.get(x) or x.upper()) for x in (m[2] or "a").split("_"))
        nhom = "Sky" if so == 1 else "Asteroids" if so == 7 else "Wreck" if so in (3, 9, 11) else "EmberExterior" if so < 17 else "CinderExterior" if so < 21 else "Hazards" if so in (28, 29, 31) else "Beacons" if so in (26, 27) else "Shatterline"
        return ghi(p, f"Art/Environment/{nhom}", f"{m[1]}_{pas(e)}_{t}", m[1], vi, e, "WillExpand", **a)
    if m := re.match(r"VL-(bo|keel|moc|xac|dan)_(.+)", s):
        lo = {"bo": "Shore", "keel": "Keel", "moc": "Landmark", "xac": "Wreck", "dan": "Decal"}[m[1]]; t = dich(m[2]) if m[1] == "dan" else "_".join(x.title() for x in m[2].split("_"))
        return ghi(p, "Art/Environment/Wreck", f"VL_{lo}_{t}", f"VL-{m[1]}", tinh="WillExpand", **a)
    if m := re.match(r"L2-(gan|giua|xa)_(.)", s): return ghi(p, "Art/Environment/DeepLayers", f"L2_{dict(gan='Near', giua='Mid', xa='Far')[m[1]]}_{m[2].upper()}", "L2", tinh="WillExpand", **a)
    if m := re.match(r"ngach-(\d\d)", s): return ghi(p, "Art/Environment/Nooks", f"NOOK-{m[1]}_{NGACH[int(m[1]) - 1]}", f"NOOK-{m[1]}", tinh="WillExpand", **a)
    if s.startswith("plug_"): return ghi(p, "Art/Environment/Nooks", f"NOOK_Plug_{s[-1].upper()}", "NOOK-PLUG", tinh="WillExpand", **a)
    if m := re.match(r"(KH\d\d)(?:_(.+))?", s): return ghi(p, "Art/StationEmber/RoomPictures", f"{m[1]}_{pas(TEN[m[1]][1])}{duoi((m[2] or '').title())}", m[1], *TEN[m[1]], "WillExpand")
    if s.startswith("POD-"): return ghi(p, "Art/StationCinder/Props", f"POD_{dict(INGRID='Ingrid', LINH='Linh', tat='Off')[s[4:]]}", s, "Buồng ngủ đông", "Cryo Pod", "WillExpand", **a)
    if m := re.match(r"PH-(C\d)_(.+)", s): return ghi(p, f"Art/StationCinder/{m[1]}_{CIN[m[1]]}", f"{m[1]}_{phong(m[2])}", m[1], tinh="WillExpand", **a)
    if m := re.match(r"PORT-([A-Z0-9]+)(?:_(.+))?", s):
        lo = {"COOL": "CoolingUnit", "COUNTER": "Counter", "DOCK": "Dock", "FAB": "Fabricator", "FLOOR": "Floor", "STASH": "StashShelf", "TA01": "Ship_TA01", "TA02": "Ship_TA02", "WALL": "Wall", "WASTE": "WasteBin"}[m[1]]
        if "/45/" not in f and (ANH / "tam-concept/E/45" / p.name).exists(): return  # bản trước khi xoay chéo cảng, không dùng nữa
        t = "_".join({"doc": "Vertical"}.get(x) or dich(x).title() for x in (m[2] or "").split("_") if x); return ghi(p, "Art/Port", f"PORT_{lo}{duoi(t)}", f"PORT-{m[1]}", tinh="WillExpand", **a)
    if "/nen/" in f or f.startswith("ui/tranh/"):
        tram = s.startswith("tram-"); t = dich(s.replace("nen-", "", 1) if "/nen/" in f else s)
        return ghi(p, "Art/StationEmber/FullStation" if tram else "Art/Illustrations", f"{'EMBER' if tram else 'ILL'}_{t}", tinh="WillExpand" if tram else "ConceptTemp")
    if f.startswith("ui/"):
        nhom = "MapMarkers" if f.startswith("ui/dau/") else {"khung": "Panels", "nut": "Buttons", "o": "Slots", "the": "Cards", "huy": "Badges", "oxy": "Gauges", "cargo": "Gauges", "doc": "Gauges", "kien": "Gauges", "dong": "Rows"}.get(s.split("-")[0], "Common")
        return ghi(p, f"Art/UI/{nhom}", f"UI_{dich(s)}", tinh="Approved_Demo")
    raise SystemExit(f"Chưa có luật đặt tên cho {f}")


def phong(t):
    t = t.replace("_", "-")
    if m := re.match(r"(D\d)-dong$", t): return f"Door_{m[1]}_Closed"
    if t == "dong": return "WallE"
    if t == "tay": return "WallW"
    if t == "nen": return "Floor"
    if m := re.match(r"bac-(\d)$", t): return f"WallN_{m[1]}"
    if m := re.match(r"(tru|ngang)-(bac|nam|dong|tay|C\d|D\d)$", t): return f"{dict(tru='Pillar', ngang='Lintel')[m[1]]}_{dict(bac='N', nam='S', dong='E', tay='W').get(m[2], m[2])}"
    return dich(t)


def chep(src, dst):
    d = RA / dst; d.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(src, d)


if __name__ == "__main__":
    if RA.exists(): shutil.rmtree(RA)  # thư mục do chính script này sinh ra
    for p in sorted(ANH.rglob("*")):
        if p.suffix in (".webp", ".png") and "canh" not in p.relative_to(ANH).parts[:1]:
            if p.suffix == ".png" and p.with_suffix(".webp").exists(): continue
            mot_hinh(p)
    assert not thieu, f"Chưa dịch: {sorted(thieu)}"
    # Tranh ba góc và biểu cảm để dựng model
    for a, b in {"nhan-vat/chinh/turnaround-viet-v2": "Characters/Viet/Reference/CHR_Viet_StationSuit_Turnaround", "nhan-vat/chinh/turnaround-viet-ngoai-v2": "Characters/Viet/Reference/CHR_Viet_SpaceSuit_Turnaround", "nhan-vat/chinh/dang-viet": "Characters/Viet/Reference/CHR_Viet_Poses", "nhan-vat/chinh/bieu-cam-viet-v2": "Characters/Viet/Reference/CHR_Viet_Expressions",
                 "nhan-vat/chinh/turnaround-niamh-v2": "Characters/Niamh/Reference/CHR_Niamh_StationSuit_Turnaround", "nhan-vat/chinh/turnaround-niamh-ngoai-v3-3": "Characters/Niamh/Reference/CHR_Niamh_SpaceSuit_Turnaround", "nhan-vat/chinh/dang-niamh": "Characters/Niamh/Reference/CHR_Niamh_Poses", "nhan-vat/chinh/bieu-cam-niamh-v2": "Characters/Niamh/Reference/CHR_Niamh_Expressions",
                 "nguoi/turnaround-ingrid": "NPC/Ingrid/Reference/CHR_Ingrid_Turnaround", "nguoi/bieu-cam-ingrid": "NPC/Ingrid/Reference/CHR_Ingrid_Expressions", "nguoi/turnaround-linh": "NPC/Linh/Reference/CHR_Linh_Turnaround", "nguoi/bieu-cam-linh": "NPC/Linh/Reference/CHR_Linh_Expressions",
                 "nguoi/turnaround-daskel": "NPC/Daskel/Reference/CHR_Daskel_Turnaround", "nguoi/bieu-cam-daskel": "NPC/Daskel/Reference/CHR_Daskel_Expressions", "nguoi/bieu-cam-maro": "NPC/Maro/Reference/CHR_Maro_Expressions", "nguoi/so-co": "NPC/_Shared/CHR_All_HeightChart"}.items():
        ghi(C16 / f"{a}.png", f"Art/{b.rsplit('/', 1)[0]}", b.rsplit("/", 1)[1], tinh="Reference")
    for i, t in enumerate(("Foundation", "UserFlow", "SpaceHUD", "Station", "Port", "MenusAndStory", "FirstTrip")): ghi(f"art/C/18-ui/figcraft/trang-{i}.png", "Reference/UIScreens", f"UIScreens_{i}_{t}", tinh="Reference")
    for a, b in {"map-ngoai/tong-the-chuong-1": "Map_0_Overview", "map-ngoai/khu-gan": "Map_1_NearZone", "map-ngoai/khu-giua": "Map_2_MidZone", "map-ngoai/khu-xa": "Map_3_FarZone", "map-ngoai/ember-mooring": "Map_EmberMooring", "map-ngoai/recovery-corridor": "Map_RecoveryCorridor", "map-ngoai/loi-vao-cinder": "Map_CinderEntrance", "map-ngoai/ba-hazard": "Map_ThreeHazards", "map-ngoai/oxygen-cache": "Map_OxygenCache", "map-ngoai/ran-vun": "Map_Shatterline",
                 "tram/01-ember-v2": "Ember_Exterior", "tram/04-cat-mai-v3": "Ember_Cutaway_Broken", "tram/05-cat-mai-da-sua": "Ember_Cutaway_Repaired", "tram/06-cang": "Ember_Port",
                 "cinder-trong/cinder-bay-khu": "Cinder_0_Overview", "cinder-trong/c1-cua-khi-v2": "Cinder_C1_BrokenAirlock", "cinder-trong/c2-hanh-lang": "Cinder_C2_MainCorridor", "cinder-trong/c3-ngu-dong-v3": "Cinder_C3_CryoBayLeft", "cinder-trong/c5-ngu-dong-phai": "Cinder_C5_CryoBayRight", "cinder-trong/c6-khoang-may-v3": "Cinder_C6_EngineRoom", "cinder-trong/c7-khoang-lai": "Cinder_C7_Cockpit",
                 "driftlife/to-1-bon-driftlife": "Creatures_AllFour", "driftlife/to-2-dang-bao-don": "Creatures_AttackTells", "driftlife/to-3-scrapmaw": "Boss_Scrapmaw"}.items(): ghi(C16 / f"{a}.png", "Reference/ConceptSheets", b, tinh="Reference")
    # Dữ liệu
    for p in sorted((G / "config/chuong-1").glob("*")): chep(p, f"Data/Chapter1/{p.name}")
    for p in sorted((G / "config").glob("*.*")): chep(p, f"Data/MasterConfig/{p.name}")
    chep(G / "strings/strings.tsv", "Data/Localization/strings.tsv")
    for a, b in {G / "ban-giao/greybox-web/map-dang-a.json": "OuterBelt_Shape", G / "ban-giao/art/map-dang-a-ten.json": "OuterBelt_PlaceNames", G / "ban-giao/greybox-web/greybox-map.json": "OuterBelt_And_Cinder_Layout", ANH / "ui/tranh/khoang.json": "StationEmber_RoomShapes", ANH / "ui/tranh/tram-che.json": "StationEmber_Occluders", ANH / "ui/tranh/map-vung.json": "WorldMap_Regions", ANH / "bang-anh.json": "Demo_ImageTable_Raw"}.items(): chep(a, f"Data/Maps/{b}.json")
    for p in sorted((G / "greybox-web/phong").glob("*")): chep(p, f"Art/UI/Fonts/{p.name}")
    # Tài liệu
    chep(G / "gdd/00-khung-game.md", "Design/00_GameOverview.md")
    for p in sorted((G / "gdd/he-thong").glob("*.md")): chep(p, f"Design/Systems/{p.name}")
    for a in ("ban-giao/ui-concept/ux-tung-man.md", "ban-giao/art/quy-cach-nap-hinh.md", "ban-giao/art/object-nen-va-map.md", "ban-giao/art/ti-le-do-vat.md", "greybox-web/KIEN-TRUC.md", "greybox-web/NHAN-VAT-3D.md"): chep(G / a, f"Design/Handoff/{Path(a).name}")
    chep(G / "ban-giao/goi-unity-README.md", "README.md")
    if demo := next((a[7:] for a in sys.argv if a.startswith("--demo=")), None): chep(demo, "Reference/TheNovent_PlayableDemo.html")
    # File vẽ gốc nhiều lớp
    if "--khong-file-goc" not in sys.argv:
        for p in sorted(Path("art/C/19-file-ve").rglob("*.p*")):
            if p.suffix not in (".pcraft", ".psd") or p.name.startswith("PC-"): continue
            chep(p, f"Source/{'PhotoCraft' if p.suffix == '.pcraft' else 'Photoshop'}/{p.name}")
        chep("art/C/18-ui/figcraft/ui-concept-v2.figcraft", "Source/FigCraft/UI_AllScreens.figcraft")
    with open(RA / "AssetManifest.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f); w.writerow("File,AssetID,NameEN,NameVI,Kind,Width,Height,PixelsPerUnit,PivotX,PivotY,WorldHeight,Footprint,RoomPosition,Room,Status,SourceInRepo,Note".split(",")); w.writerows(hang)
    tong = [p for p in RA.rglob("*") if p.is_file()]; print(len(hang), "hình,", len(tong), "file,", round(sum(p.stat().st_size for p in tong) / 1e6), "MB")
