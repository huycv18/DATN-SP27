"""Lấy ảnh chính thức các nhà phát triển đăng trên Steam. python -X utf8 lay_steam.py  ->  ref/steam/<ten>-<so>.jpg, ref/steam.json
Ảnh có bản quyền, chỉ giữ trên máy để trích dẫn nghiên cứu, không đưa vào repo."""
import json, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

R = Path(__file__).resolve().parent / "ref"
GAME = dict(sleeper=1578650, sleeper2=2442460, transistor=237930, lana=1608230, boti=2161050, alien=214490, ascent=979690, cloudpunk=746850,
            observer=1386900, prey=480490, dave=1868140, hades2=1145350, hardspace=1161580, deadspace=1693980, oni=457140, ftl=212680, outerwilds=753640)
KHO = "https://shared.akamai.steamstatic.com/store_item_assets/"
tai = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=25).read()
hoi = dict(ids=[{"appid": i} for i in GAME.values()], context=dict(language="english", country_code="US"),
           data_request=dict(include_screenshots=True, include_basic_info=True, include_release=True))
ten = {v: k for k, v in GAME.items()}
ds, viec = {}, []
for it in json.loads(tai("https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" + urllib.parse.quote(json.dumps(hoi))))["response"]["store_items"]:
    k, s = ten[it["appid"]], it.get("screenshots", {})
    anh = s.get("all_ages_screenshots", []) + s.get("mature_content_screenshots", [])
    ds[k] = dict(ma=it["appid"], ten=it["name"], lam=[d["name"] for d in it["basic_info"].get("developers", [])], so=len(anh))
    viec += [(R / "steam" / f"{k}-{i}.jpg", KHO + a["filename"]) for i, a in enumerate(anh)]
    viec += [(R / "steam" / f"{k}-bia.jpg", f"{KHO}steam/apps/{it['appid']}/library_600x900_2x.jpg"), (R / "steam" / f"{k}-logo.png", f"{KHO}steam/apps/{it['appid']}/logo.png")]


def mot(v):
    try:
        v[0].exists() or v[0].write_bytes(tai(v[1]))
    except Exception as e:
        return f"{v[0].name}: {e}"


(R / "steam").mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(8) as p:
    print(*filter(None, p.map(mot, viec)), sep="\n")
(R / "steam.json").write_text(json.dumps(ds, ensure_ascii=False, indent=1), encoding="utf-8")
print(*ds.items(), sep="\n")
