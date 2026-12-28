"""Lấy ảnh giấy phép mở (NASA, Wikimedia Commons) kèm thông tin tác giả, giấy phép. python -X utf8 lay_mo.py nasa|wiki  ->  ref/mo/, ref/<nguồn>.json"""
import html, json, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

R = Path(__file__).resolve().parent / "ref"
NASA = dict(console="S70-35096", console2="S68-55742", destiny="s98e5113", destiny2="iss007e11800", ngu="iss054e022260", skylab="0102625", buonglai="s110e5067",
            colony1="AC76-0628", colony2="ARC-1975-AC75-1086", colony3="ARC-1976-AC76-1089", colony4="ARC-1975-AC75-1924", colony5="ARC-1976-AC76-0965", colony6="ARC-1976-AC76-1267",
            pgt="iss061e136274", pgt2="iss074e0788304", eva="iss061e058498", eva2="S112E05291", eva3="iss065e120762", mmu="S84-27018", mmu2="S84-27040", mmu3="s82-27594",
            alht="AS12-49-7318", alht2="S70-50763", bennu="2019-02-25_regolith_image_compilation", carina="carina_nebula", mir="sts086-720-007", spektr="s89e5190",
            cupola="iss039e017154", cupola2="iss075e0121412", va="iss016e008932", va2="0701898", xemu="NHQ201910150009", xemu2="NHQ201910150001", dia="PIA14113")
WIKI = {"mucha": "Alphonse Mucha - Poster for Victorien Sardou's Gismonda starring Sarah Bernhardt.jpg", "mucha2": "Alphonse Mucha - Zodiac.jpg",
        "klimt": "Gustav Klimt, 1907, Adele Bloch-Bauer I, Neue Galerie New York.jpg", "horta": "Victor Horta Hotel Tassel.JPG", "guimard": "Abbesses.JPG",
        "matisse": "Matisse-Woman-with-a-Hat.jpg", "matisse2": "Matisse-Open-Window.jpg", "derain": "Derain CharingCrossBridge.png",
        "derain2": "André Derain, 1905, Le séchage des voiles (The Drying Sails), oil on canvas, 82 x 101 cm, Pushkin Museum, Moscow. Exhibited at the 1905 Salon d'Automne.jpg",
        "waterhouse": "John William Waterhouse The Lady of Shalott.jpg", "pet": "Commodore 2001 Series-IMG 0448b.jpg", "vt100": "DEC VT100 terminal.jpg", "cassette": "Compactcassette.jpg",
        "agc": "Agc view.jpg", "ibm": "IBM 5100 - MfK Bern.jpg", "walkman": "Original Sony Walkman TPS-L2.JPG", "cuulong": "Kowloon Walled City - 1989 Aerial.jpg",
        "kabuki": "Kabukicho red gate and colorful neon street signs at night, Shinjuku, Tokyo, Japan.jpg", "phatau": "Ship Breaking by Gas Cutting in Bhatiary Yard 01, Chittagong Bangladesh.jpg",
        "clione": "Clione limacina by NOAA.jpg", "duoi": "Spotted eagle ray Aetobatis ocellatus (7632595866).jpg", "noah": "1846 Noah's Ark oil on canvas 66 x 76.2 cm Philadelphia Museum of Art.jpg",
        "sts120": "STS-120.jpg", "emu": "STS-131 Clayton Anderson and Rick Mastracchio attired in their EMU spacesuits.jpg", "soc": "ISS-65 Vande Hei poses with Kimbrough and Pesquet.jpg",
        "spektr2": "Damaged Spektr solar array.jpg", "genji": "Genji emaki azumaya.jpg", "hopup": "ISS-20 Crew members share a meal at the galley in the Zvezda Service Module.jpg",
        "suamay": "CCAA HX Repack OPS (iss070e105132).jpg", "tuihang": "STS-135 Sandy Magnus with a cargo transfer bag.jpg", "buongngu": "ISS-42 Samantha Cristoforetti in her personal crew quarters.jpg"}
UA = {"User-Agent": "research-book/1.0 (personal study)"}
an_toan = lambda u: urllib.parse.quote(u, safe=":/?&=%+")


def tai(u):
    for lan in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(an_toan(u), headers=UA), timeout=30).read()
        except Exception as e:
            loi = e
            time.sleep(4 * (lan + 1))
    raise loi


def nasa(v):
    k, i = v
    d = json.loads(tai("https://images-api.nasa.gov/search?nasa_id=" + urllib.parse.quote(i)))["collection"]["items"][0]["data"][0]
    ds = [a["href"].replace("http:", "https:") for a in json.loads(tai("https://images-api.nasa.gov/asset/" + urllib.parse.quote(i)))["collection"]["items"]]
    u = next((a for c in ("~large.jpg", "~orig.jpg", "~medium.jpg") for a in ds if a.endswith(c)), None)
    (R / "mo" / f"{k}.jpg").write_bytes(tai(u))
    return k, dict(ten=d["title"], nam=d["date_created"][:4], tacgia="NASA", giayphep="Public domain", nguon=f"https://images.nasa.gov/details/{i}", mota=d.get("description", "")[:500])


(R / "mo").mkdir(parents=True, exist_ok=True)
sach = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()
kq = {}
if sys.argv[1] == "nasa":
    with ThreadPoolExecutor(6) as p:
        for f in [p.submit(nasa, v) for v in NASA.items()]:
            try:
                k, d = f.result(); kq[k] = d
            except Exception as e:
                print("LỖI", e)
else:
    r = json.loads(tai("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", titles="|".join("File:" + t for t in WIKI.values()), prop="imageinfo",
                       iiprop="url|size|extmetadata", iiurlwidth=1600))))["query"]["pages"].values()
    ten = {v.replace("_", " "): k for k, v in WIKI.items()}
    for p in r:
        k = ten.get(p["title"][5:])
        if "imageinfo" not in p:
            print("THIẾU", p["title"]); continue
        i, m = p["imageinfo"][0], p["imageinfo"][0]["extmetadata"]
        g = lambda x: sach(m.get(x, {}).get("value"))
        kq[k] = dict(ten=g("ObjectName"), nam=g("DateTimeOriginal")[:40], tacgia=g("Artist")[:90], giayphep=g("LicenseShortName"), nguon=i["descriptionurl"])
        f = R / "mo" / f"{k}.jpg"
        if not f.exists():
            f.write_bytes(tai(i.get("thumburl") or i["url"])); time.sleep(.6)
(R / f"{sys.argv[1]}.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1), encoding="utf-8")
for k, d in kq.items():
    print(k, d["ten"][:70], d["nam"], d["tacgia"][:40], d["giayphep"], sep=" | ")
