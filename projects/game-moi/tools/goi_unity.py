"""Gom tài nguyên thành một thư mục đặt tên chuẩn để dev dựng game trong Unity.
Chỉ ra 04_Hinh/ và 08_ThamKhao/ (ART-84), chạy lại là xóa hai thư mục đó dựng lại, không đụng thư mục khác của gói.
Chạy từ gốc repo: python -X utf8 projects/game-moi/tools/goi_unity.py [thư mục gói]
Tên file: <Mã>_<TênTiếngAnh>[_<TrạngThái>].png. Đổi webp sang PNG vì Unity không nhập webp.
Mã giữ nguyên theo GDD và file CSV, nên thay hình mới chỉ cần chép đè cùng tên."""
import atexit, csv, fnmatch, json, math, os, re, shutil, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from urllib.parse import unquote
from pathlib import Path
from PIL import Image

G = Path("projects/game-moi"); ANH = G / "greybox-web/anh"; C16 = Path("art/C/16-concept-art-v2")
KHO = Path("goi-unity"); RA = Path(sys.argv[1]) if len(sys.argv) > 1 else KHO / "TheNovent_Unity_Handover"; HINH, THAM = "04_Hinh", "08_ThamKhao"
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
luoi-thong-gio=VentGrille tam-va=PatchPlate thung=Hole vach-son=PaintStripe vet-nut=Crack hieu=Beacon vach=Wall noi=Talk tho=Idle len=North xuong=South phai=East trai=Left truoc=Front loi=Core home=Home the-tram=StationCard tinh-day=WakeUp""".split() for l in [l]]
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
CANH = [("-da-sua", "-Repaired"), ("-giao-thuong", "-Trading"), ("-hong", "-Broken"), ("-NGOAI", "-OUTSIDE")]
LOP = {"san": "Floor", "ngoai": "Outside", "sang": "Light"}  # L0 tới L4 giữ nguyên
SPLASH = {"xac-tau": "WreckedShip", "ngu-dong": "CryoBay", "nhin-tren": "FromAbove", "xa": "Far", "giua": "Mid", "gan": "Near", "mo": "Placeholder"}
TROI = {"vo-soc": "StripedHull", "dam": "Truss", "ong": "Pipe", "nap": "Hatch", "cua-so": "BrokenWindow", "pin": "SolarPanel", "suon": "Rib", "cap": "CableBundle", "quat": "Fan", "thung": "Crate", "lan-can": "Railing", "san": "DeckPlate", "da": "Rock", "bang": "Ice"}
COT = "File,AssetID,NameEN,NameVI,Kind,Layer,Scene,Blend,Frames,FrameIndex,CellWidth,CellHeight,CycleSeconds,BlinkSeconds,SpinSeconds,Width,Height,PixelsPerUnit,PivotX,PivotY,WorldHeight,Footprint,Status,MadeBy,SourceInRepo,Note".split(",")
hang, dung, viec, bo_qua = [], {}, [], []
f_tt = KHO / "_tham-khao/trang-thai-hinh.csv"
luat = list(csv.DictReader(open(f_tt, encoding="utf-8-sig"))) if f_tt.exists() else []


def trang_thai(src):
    """Hàng trên cùng khớp thì thắng, không có thì Unknown."""
    f = src.relative_to(ANH).as_posix() if src.is_relative_to(ANH) else src.as_posix()
    return next(((l["Status"], l["MadeBy"], l["Source"]) for l in luat if fnmatch.fnmatchcase(f, l["Pattern"])), ("Unknown", "Unknown", ""))


def dong_cua(m):
    """Các cột chuyển động, dùng chung cho hai bảng."""
    n, q = m.get("nhip") or ("", "", ""), m.get("quay") or [""]
    return {"Frames": n[1] or 1, "FrameIndex": n[0] if m.get("nhip") else 0, "CycleSeconds": n[2], "BlinkSeconds": m.get("chop", ""), "SpinSeconds": q[0]}


def ghi(src, thu_muc, ten, ma="", vi="", en="", meta=None, ghi_chu="", goc=HINH, **them):
    src = Path(src); f = f"{thu_muc}/{ten}.png"; khoa = f"{goc}/{f}".lower()
    if khoa in dung: raise SystemExit(f"Trùng tên {f}: {src} và {dung[khoa]}")
    dung[khoa] = src; viec.append((src, RA / goc / f))
    with Image.open(src) as im: w, h = im.size
    m = meta or {}; px = py = ""
    if "anchorUp" in m: px, py = .5, round(m["anchorUp"] / h, 4)
    tt, ai, _ = trang_thai(src) if goc == HINH else ("Reference", "", "")
    hang.append(dict.fromkeys(COT, "") | dong_cua(m) | {"File": f, "AssetID": ma, "NameEN": en, "NameVI": vi, "Kind": m.get("type", "ui" if thu_muc.startswith("UI") else "image"), "Blend": "Alpha", "CellWidth": w, "CellHeight": h, "Width": w, "Height": h, "PixelsPerUnit": m.get("pxPerU", ""), "PivotX": px, "PivotY": py, "WorldHeight": m.get("h", ""), "Footprint": json.dumps(m["base"]) if m.get("base") else "", "Status": tt, "MadeBy": ai, "SourceInRepo": src.as_posix(), "Note": ghi_chu, "_goc": goc} | them)
    return f


def to(o, ppu, px, py): return lambda p: dict(zip(("CellWidth", "CellHeight", "PixelsPerUnit", "PivotX", "PivotY", "Frames"), (o, o, ppu, px, py, (lambda c: c[0] // o * (c[1] // o))(Image.open(p).size))))


O_2D, O_NPC = to(192, 101.0526, .5, .3139), to(288, 216, .5, .0625)  # src/nhan-vat/hinh-2d.mjs, src/tram/ve.mjs


def mot_hinh(p):
    f = p.relative_to(ANH).as_posix(); s = p.stem; metas = theo_file.get(f, []); meta = metas[0][1] if metas else None
    ghi_chu = f"Cũng dùng cho trạng thái {', '.join(m[1]['state'] for m in metas[1:] if m[1].get('state'))}" if len(metas) > 1 and metas[1][1].get("state") else ""
    a = dict(meta=meta, ghi_chu=ghi_chu); en = lambda ma: pas(TEN[ma][1]); duoi = lambda t: f"_{t}" if t else ""
    if s == "the-novent-logo": return ghi(p, "Branding", "Logo_TheNovent")
    if f.startswith("splash/"):
        t, l = s.rsplit("-", 1); return ghi(p, "Splash", f"SPLASH_{SPLASH[t]}_{SPLASH[l]}", ghi_chu="Bản mờ hiện trước lúc chờ ba lớp" if l == "mo" else "Chồng xa, giữa, gần")
    if m := re.match(r"troi-([a-z-]+?)(?:-(\d))?$", s): return ghi(p, "Environment/DriftingDebris", f"DRIFT_{TROI[m[1]]}{duoi(m[2])}", "DRIFT", "Mảnh vỡ trôi", "Drifting Debris", **a)
    if m := re.match(r"nhan-vat/(viet|niamh)-(tram|ngoai)(-2d)?\.", f):
        do = f"CHR_{m[1].title()}_{'SpaceSuit' if m[2] == 'ngoai' else 'StationSuit'}"
        if m[3]: return ghi(p, f"Characters/{m[1].title()}/Sprites", f"{do}_Sheet", f"CHR-{m[1].upper()}", ghi_chu="Bản 2D chụp từ model, 8 cột là 8 hướng, mỗi hàng một dáng. Chỉ để dự phòng, game dùng model 3D", **O_2D(p))
        return ghi(p, f"Characters/{m[1].title()}/Textures3D", f"{do}_Atlas", f"CHR-{m[1].upper()}", ghi_chu="Atlas UV của model 3D, xem NhanVat3D")
    if m := re.match(r"nhan-vat/(ingrid|linh)-tram\.", f):
        return ghi(p, f"NPC/{m[1].title()}/Sprites", f"CHR_{m[1].title()}_Station_Sheet", f"NPC-{m[1].upper()}", ghi_chu="Cột 0 thân dưới, cột 1 đứng nghỉ, cột 2 tới 4 động tác tay. Hàng 0 nhìn từ trước, hàng 1 nhìn từ sau, đều quay trái", **O_NPC(p))
    if "chan-dung/" in f:
        ai, t = s.split("_", 1); return ghi(p, f"{'Characters' if ai in ('viet', 'niamh') else 'NPC'}/{ai.title()}/Portraits", f"CHR_{ai.title()}_Portrait_{dich(t)}", f"CHR-{ai.upper()}")
    if s.startswith("NPC-"):
        ai, t = s[4:].split("_"); return ghi(p, f"NPC/{ai.title()}/Sprites", f"CHR_{ai.title()}_{dich(t)}", s.split("_")[0], **a)
    if s == "tikko_tau": return ghi(p, "NPC/Tikko/Portraits", "CHR_Tikko_Portrait_Ship", "TA-01")
    if m := re.match(r"CORE_phong(?:_(charge|fire))?$", s): return ghi(p, "Boss/Scrapmaw", f"CORE_Launcher_{(m[1] or 'idle').title()}", "CORE", "Lõi phóng", "Core Launcher", **a)
    if m := re.match(r"(DL-G\d\d|BS-1)_(.+)", s):
        nhom = pas(TEN[m[1]][1]); t = m[2].replace("NEO-", "Anchor").replace("p1", "Phase1").replace("p2", "Phase2"); t = "_".join({"loi": "Core", "trai": "Left"}.get(x, x[0].upper() + x[1:]) for x in t.split("_"))
        return ghi(p, f"{'Creatures' if m[1][0] == 'D' else 'Boss'}/{nhom}", f"{m[1]}_{nhom}_{t}", m[1], *TEN[m[1]], **a)
    if m := re.match(r"(UPG-[A-Z]{3}-\d|[A-Z]{3}-\d{3})(?:_(.+))?$", s):
        ma, t = m[1], m[2]; vi, e = TEN[ma]; cu = ma.startswith("TOL")
        if cu: t = {None: "Held", "icon": "Icon", "b2": "Tier2_Held", "b2_icon": "Tier2_Icon", "kim": "Held_Needle", "dia": "Held_Blade", "than": "Held_Body"}[t]
        elif ma.startswith("SLV"): t = {None: "World", "icon": "Icon", "n1": "World_Crack1", "n2": "World_Crack2", "vo": "World_Broken"}[t]
        else: t = {None: "Icon"}[t]
        return ghi(p, "Tools" if cu else "Items/World" if t.startswith("World") else "Items/Icons", f"{ma}_{pas(e)}_{t}", ma, vi, e, **a)
    if m := re.match(r"(ENV-\d\d)(?:_(.+))?$", s):
        vi, e = TEN[m[1]]; so = int(m[1][4:]); t = "_".join(TU.get(x) or ({"da": "Rock", "on": "On", "off": "Off", "used": "Used", "top": "Top", "side": "Side", "floor": "Floor"}.get(x) or x.upper()) for x in (m[2] or "a").split("_"))
        nhom = "Sky" if so == 1 else "Asteroids" if so == 7 else "Wreck" if so in (3, 9, 11) else "EmberExterior" if so < 17 else "CinderExterior" if so < 21 else "Hazards" if so in (28, 29, 31) else "Beacons" if so in (26, 27) else "Shatterline"
        return ghi(p, f"Environment/{nhom}", f"{m[1]}_{pas(e)}_{t}", m[1], vi, e, **a)
    if m := re.match(r"VL-(bo|keel|moc|xac|dan)_(.+)", s):
        lo = {"bo": "Shore", "keel": "Keel", "moc": "Landmark", "xac": "Wreck", "dan": "Decal"}[m[1]]; t = dich(m[2]) if m[1] == "dan" else "_".join(x.title() for x in m[2].split("_"))
        return ghi(p, "Environment/Wreck", f"VL_{lo}_{t}", f"VL-{m[1]}", **a)
    if m := re.match(r"L2-(gan|giua|xa)_(.)", s): return ghi(p, "Environment/DeepLayers", f"L2_{dict(gan='Near', giua='Mid', xa='Far')[m[1]]}_{m[2].upper()}", "L2", **a)
    if m := re.match(r"ngach-(\d\d)", s): return ghi(p, "Environment/Nooks", f"NOOK-{m[1]}_{NGACH[int(m[1]) - 1]}", f"NOOK-{m[1]}", **a)
    if s.startswith("plug_"): return ghi(p, "Environment/Nooks", f"NOOK_Plug_{s[-1].upper()}", "NOOK-PLUG", **a)
    if m := re.match(r"(KH\d\d)(?:_(.+))?", s): return ghi(p, "StationEmber/RoomPictures", f"{m[1]}_{pas(TEN[m[1]][1])}{duoi((m[2] or '').title())}", m[1], *TEN[m[1]])
    if s.startswith("POD-"): return ghi(p, "StationCinder/Props", f"POD_{dict(INGRID='Ingrid', LINH='Linh', tat='Off')[s[4:]]}", s, "Buồng ngủ đông", "Cryo Pod", **a)
    if m := re.match(r"PH-(C\d)_(.+)", s): return ghi(p, f"StationCinder/{m[1]}_{CIN[m[1]]}", f"{m[1]}_{phong(m[2])}", m[1], **a)
    if m := re.match(r"PORT-([A-Z0-9]+)(?:_(.+))?", s):
        lo = {"COOL": "CoolingUnit", "COUNTER": "Counter", "DOCK": "Dock", "FAB": "Fabricator", "FLOOR": "Floor", "STASH": "StashShelf", "TA01": "Ship_TA01", "TA02": "Ship_TA02", "WALL": "Wall", "WASTE": "WasteBin"}[m[1]]
        if "/45/" not in f and (ANH / "tam-concept/E/45" / p.name).exists(): return bo_qua.append((p, "Bản trước khi xoay chéo cảng, đã thay bằng bản cùng tên ở E/45"))
        t = "_".join({"doc": "Vertical"}.get(x) or dich(x).title() for x in (m[2] or "").split("_") if x); return ghi(p, "Port", f"PORT_{lo}{duoi(t)}", f"PORT-{m[1]}", **a)
    if "/nen/" in f or f.startswith("ui/tranh/"):
        tram = s.startswith("tram-"); t = dich(s.replace("nen-", "", 1) if "/nen/" in f else s)
        return ghi(p, "StationEmber/FullStation" if tram else "Illustrations", f"{'EMBER' if tram else 'ILL'}_{t}")
    if f.startswith("ui/"):
        nhom = "MapMarkers" if f.startswith("ui/dau/") else {"khung": "Panels", "nut": "Buttons", "o": "Slots", "the": "Cards", "huy": "Badges", "oxy": "Gauges", "cargo": "Gauges", "doc": "Gauges", "kien": "Gauges", "dong": "Rows"}.get(s.split("-")[0], "Common")
        return ghi(p, f"UI/{nhom}", f"UI_{dich(s)}")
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


def ten_canh(r):
    for a, b in CANH: r = r.replace(a, b)
    return r


def ten_mon(k, r):
    """Như tenMon ở src/render/phong.mjs: đèn và món cùng tên thì ẩn hiện cùng nhau."""
    return r + "|" + re.sub(r"^ph-[^_]+_", "", re.sub(r"^Đèn (và màn )?", "", k.split("|")[-1]), flags=re.I).lower()


def canh():
    """Hình cảnh: mỗi file ra một PNG đặt tên theo chỗ dùng đầu tiên, mỗi lượt đặt ra một hàng của SceneLayout.csv. Thứ tự vẽ là thứ tự trong bảng use, không phải thứ tự khai."""
    anh, da, ds, mon = bang["images"], {}, [], {}
    nhom = [(g, i, k, anh[k]) for g, l in bang["use"].items() for i, k in enumerate(l) if anh[k]["type"] == "room"]
    du = [k for k, v in anh.items() if v["type"] == "room" and k not in {n[2] for n in nhom}]
    if du: raise SystemExit(f"Hình cảnh khai mà không nơi nào dùng: {du[:5]}")
    for g, i, k, v in nhom:
        if v.get("foot"): mon.setdefault(ten_mon(k, v["room"]), []).append(i)
    for g, i, k, v in nhom:
        r, lop, so, vi = k.split("|", 3); noi, l = ten_canh(r), LOP.get(lop, lop); tron = "Add" if lop == "sang" else "Alpha"; d = dong_cua(v)
        if v["file"] not in da:
            da[v["file"]] = ghi(ANH / v["file"], f"Scenes/{noi}", f"{noi}_{l}_{so}", vi=vi, meta={**v, "base": v.get("foot")}, Kind="scene", Layer=l, Scene=noi, Blend=tron, PivotX=.5, PivotY=.5)
        (w, h), (ax, ay), (x, z), ppu = v["px"], v["anchor"], v["at"], v["pxPerU"]
        phai, len_ = (w / 2 - ax) / ppu, (ay - h / 2) / ppu / math.sqrt(.5)  # u trên màn từ điểm at tới tâm hình, đưa về mặt sàn ở góc 45, 45
        t = v.get("tam") or ("", "")
        ds.append({"Scene": noi, "Group": g if g.startswith("canh:") else "room", "Layer": l, "DrawOrder": i, "File": da[v["file"]], "CenterX": round(x + (phai + len_) * math.sqrt(.5), 4), "CenterZ": round(z + (len_ - phai) * math.sqrt(.5), 4),
                   "PosX": x, "PosZ": z, "PivotX": round(ax / w, 6), "PivotY": round(1 - ay / h, 6), "PixelsPerUnit": ppu, "Width": w, "Height": h, "Footprint": json.dumps(v["foot"]) if v.get("foot") else "", "WorldHeight": v.get("h", ""),
                   "DriftX": t[0], "DriftZ": t[1], "Blend": tron, **d, "SpinOnFloor": (v.get("quay") or ["", ""])[1], "Door": v.get("door", ""), "Show": v.get("show", ""), "SharedWith": v.get("shared", ""), "Replaces": ";".join(v.get("thay", [])),
                   "Item": v.get("mon", ""), "LightOf": ";".join(map(str, mon.get(ten_mon(k, r), []))) if lop == "sang" else "", "NameVI": vi})
    return ds


def luu(v):
    src, d = v; d.parent.mkdir(parents=True, exist_ok=True)
    if src.suffix == ".png": shutil.copyfile(src, d)
    else:
        with Image.open(src) as im: im.convert("RGBA").save(d, compress_level=6)


def bang_csv(f, cot, ds):
    with open(f, "w", encoding="utf-8-sig", newline="") as o:
        w = csv.DictWriter(o, cot, extrasaction="ignore"); w.writeheader(); w.writerows(ds)


def khoa_goi():
    """Khóa chung với tools/goi-ban-giao.mjs: không hai script cùng ghi một gói. Chỉ gỡ khóa do mình tạo."""
    f = RA.parent / ".dang-gom.json"; f.parent.mkdir(parents=True, exist_ok=True)
    try:
        with open(f, "x", encoding="utf8") as o: json.dump({"ai": "goi_unity.py", "luc": datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z"), "pid": os.getpid()}, o)
    except FileExistsError: raise SystemExit(f"Gói đang bị khóa: {f.read_text('utf8')} ({f}). Chờ xong rồi chạy lại, khóa quá 30 phút thì hỏi người giữ")
    atexit.register(f.unlink, missing_ok=True)


CAM = re.compile(r"[A-Za-z]:[\\/]+(?:Users|DATN|GitHub)|/Users/|[\w.+-]+@[\w-]+\.\w|huyhao27|The-Novent(?!-[\w-]+\.(?:html|md)\b)|lech-voi-unity|doi-chieu-code-gdd|nhap-issue|Assets/_Project")


def soat(goc):
    """Như phép soát của goi-ban-giao.mjs: thông tin máy, tên repo Unity cũ, link chết trong .md."""
    ra = []
    for p in goc.rglob("*"):
        if p.suffix not in (".csv", ".md", ".json", ".html", ".txt"): continue
        chu = p.read_text("utf-8-sig"); ra += [f"{p.name}: có '{m}'" for m in sorted(set(CAM.findall(chu)))]
        if p.suffix == ".md": ra += [f"{p.name}: link chết {l}" for l in re.findall(r"\]\(([^)\s#]+)", chu) if not re.match(r"[a-z][a-z+.-]*:", l, re.I) and not (p.parent / unquote(l)).exists()]
    return ra


def tham_khao():
    # Tranh ba góc và biểu cảm để dựng model
    for a, b in {"nhan-vat/chinh/turnaround-viet-v2": "Viet_StationSuit_Turnaround", "nhan-vat/chinh/turnaround-viet-ngoai-v2": "Viet_SpaceSuit_Turnaround", "nhan-vat/chinh/dang-viet": "Viet_Poses", "nhan-vat/chinh/bieu-cam-viet-v2": "Viet_Expressions",
                 "nhan-vat/chinh/turnaround-niamh-v2": "Niamh_StationSuit_Turnaround", "nhan-vat/chinh/turnaround-niamh-ngoai-v3-3": "Niamh_SpaceSuit_Turnaround", "nhan-vat/chinh/dang-niamh": "Niamh_Poses", "nhan-vat/chinh/bieu-cam-niamh-v2": "Niamh_Expressions",
                 "nguoi/turnaround-ingrid": "Ingrid_Turnaround", "nguoi/bieu-cam-ingrid": "Ingrid_Expressions", "nguoi/turnaround-linh": "Linh_Turnaround", "nguoi/bieu-cam-linh": "Linh_Expressions",
                 "nguoi/turnaround-daskel": "Daskel_Turnaround", "nguoi/bieu-cam-daskel": "Daskel_Expressions", "nguoi/bieu-cam-maro": "Maro_Expressions", "nguoi/so-co": "All_HeightChart"}.items():
        ghi(C16 / f"{a}.png", "Concept/Characters", f"CHR_{b}", goc=THAM)
    for i, t in enumerate(("Foundation", "UserFlow", "SpaceHUD", "Station", "Port", "MenusAndStory", "FirstTrip")): ghi(f"art/C/18-ui/figcraft/trang-{i}.png", "Concept/UIScreens", f"UIScreens_{i}_{t}", goc=THAM)
    for a, b in {"map-ngoai/tong-the-chuong-1": "Map_0_Overview", "map-ngoai/khu-gan": "Map_1_NearZone", "map-ngoai/khu-giua": "Map_2_MidZone", "map-ngoai/khu-xa": "Map_3_FarZone", "map-ngoai/ember-mooring": "Map_EmberMooring", "map-ngoai/recovery-corridor": "Map_RecoveryCorridor", "map-ngoai/loi-vao-cinder": "Map_CinderEntrance", "map-ngoai/ba-hazard": "Map_ThreeHazards", "map-ngoai/oxygen-cache": "Map_OxygenCache", "map-ngoai/ran-vun": "Map_Shatterline",
                 "tram/01-ember-v2": "Ember_Exterior", "tram/04-cat-mai-v3": "Ember_Cutaway_Broken", "tram/05-cat-mai-da-sua": "Ember_Cutaway_Repaired", "tram/06-cang": "Ember_Port",
                 "cinder-trong/cinder-bay-khu": "Cinder_0_Overview", "cinder-trong/c1-cua-khi-v2": "Cinder_C1_BrokenAirlock", "cinder-trong/c2-hanh-lang": "Cinder_C2_MainCorridor", "cinder-trong/c3-ngu-dong-v3": "Cinder_C3_CryoBayLeft", "cinder-trong/c5-ngu-dong-phai": "Cinder_C5_CryoBayRight", "cinder-trong/c6-khoang-may-v3": "Cinder_C6_EngineRoom", "cinder-trong/c7-khoang-lai": "Cinder_C7_Cockpit",
                 "driftlife/to-1-bon-driftlife": "Creatures_AllFour", "driftlife/to-2-dang-bao-don": "Creatures_AttackTells", "driftlife/to-3-scrapmaw": "Boss_Scrapmaw"}.items(): ghi(C16 / f"{a}.png", "Concept/Sheets", b, goc=THAM)


if __name__ == "__main__":
    khoa_goi()
    # Đặt tên hết đã rồi mới xóa bản cũ: thiếu luật tên thì dừng ở đây, gói cũ còn nguyên.
    for p in sorted(ANH.rglob("*")):
        if p.suffix not in (".webp", ".png") or p.relative_to(ANH).parts[0] == "canh": continue
        if p.suffix == ".png" and p.with_suffix(".webp").exists(): bo_qua.append((p, "Bản .png cũ, game dùng bản .webp cùng tên"))
        elif (t := trang_thai(p))[0] == "Obsolete": bo_qua.append((p, t[2]))
        else: mot_hinh(p)
    if thieu: raise SystemExit(f"Chưa dịch: {sorted(thieu)}")
    dat = canh(); tham_khao()
    lay = {v[0] for v in viec}; bo_qua += [(p, "Không nơi nào dùng, bang-anh.json không khai") for p in sorted((ANH / "canh").rglob("*")) if p.suffix in (".webp", ".png") and p not in lay]
    khai = {ANH / f for f in theo_file}; sot = khai - lay - {b[0] for b in bo_qua}
    if sot: raise SystemExit(f"Có trong bang-anh.json mà gói không lấy và không có lý do: {sorted(sot)[:5]}")
    for t in (HINH, THAM):
        if (RA / t).exists(): shutil.rmtree(RA / t)  # chỉ hai thư mục của Art, thư mục khác trong gói là của phiên khác
    with ThreadPoolExecutor(4) as x: list(x.map(luu, viec))
    for a, b in {"_nhan-vat-3d": f"{HINH}/NhanVat3D", "_tham-khao": THAM, "_dung-canh": f"{HINH}/KiemDungLai"}.items():
        if (KHO / a).exists(): shutil.copytree(KHO / a, RA / b, dirs_exist_ok=True, ignore=shutil.ignore_patterns(f_tt.name, "*.log", "DANG-DO.md", *(["HieuUng"] if (KHO / a / "DANG-DO.md").exists() else [])))
        else: print(f"CẢNH BÁO: chưa có {a}, gói thiếu phần {b}")
        if (KHO / a / "DANG-DO.md").exists(): print(f"CẢNH BÁO: {a} đang làm dở, chưa lấy HieuUng, xem DANG-DO.md trong đó")
    for p in sorted((RA / HINH / "NhanVat3D").rglob("*.glb")): hang.append(dict.fromkeys(COT, "") | {"File": p.relative_to(RA / HINH).as_posix(), "Kind": "model", "_goc": HINH} | dict(zip(("Status", "MadeBy"), trang_thai(p.relative_to(RA / HINH)))))
    for p in sorted((G / "greybox-web/phong").glob("*")): (RA / HINH / "UI/Fonts").mkdir(parents=True, exist_ok=True); shutil.copyfile(p, RA / HINH / "UI/Fonts" / p.name)
    for a, b in {"goi-unity-README.md": "README.md", "unity/dung-canh.md": "dung-canh.md", "unity/hoat-anh-can-ve.md": "hoat-anh-can-ve.md"}.items():
        if (G / "ban-giao" / a).exists(): shutil.copyfile(G / "ban-giao" / a, RA / HINH / b)
        else: print(f"CẢNH BÁO: chưa có ban-giao/{a}")
    bang_csv(RA / HINH / "AssetManifest.csv", COT, [h for h in hang if h["_goc"] == HINH])
    bang_csv(RA / HINH / "SceneLayout.csv", list(dat[0]), dat)
    bang_csv(RA / HINH / "BoQua.csv", ["File", "Reason"], [{"File": p.as_posix(), "Reason": l} for p, l in bo_qua])
    bang_csv(RA / THAM / "Concept/DanhSach.csv", ["File", "Width", "Height", "SourceInRepo"], [h for h in hang if h["_goc"] == THAM])
    if lo := [v for t in (HINH, THAM) for v in soat(RA / t)]: raise SystemExit("Gói ra rồi nhưng chưa giao được:\n  " + "\n  ".join(lo))
    for t in (HINH, THAM): l = [p for p in (RA / t).rglob("*") if p.is_file()]; print(t, len(l), "file,", round(sum(p.stat().st_size for p in l) / 1e6), "MB")
    print(sum(h["_goc"] == HINH for h in hang), "hàng AssetManifest,", len(dat), "lượt đặt,", len({d["Scene"] for d in dat}), "nơi,", len(bo_qua), "hình bỏ qua")
    print("Bỏ qua, chi tiết ở BoQua.csv:", dict(Counter(l for _, l in bo_qua)))
    print("Trạng thái:", dict(Counter(h["Status"] for h in hang if h["_goc"] == HINH)))
