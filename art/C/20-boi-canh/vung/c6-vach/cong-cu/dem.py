import json,sys; from pathlib import Path; from PIL import Image
ma=sys.argv[2]; g=Path(sys.argv[1]); d=json.loads((g/f"{ma}.json").read_text("utf8")); t={}; f={}
for k,v in d["images"].items(): n=g/ma/Path(v["file"]).name; f[n]=Image.open(n).size; k=k.split("|"); q=k[1]+"|"+k[3]; t[q]=t.get(q,0)+f[n][0]*f[n][1]
print("tong diem anh", sum(a*b for a,b in f.values()), "file", len(f), "byte", sum(n.stat().st_size for n in f))
[print(f"{b:>9} {a}") for a,b in t.items()]
