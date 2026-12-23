"""SF2 cạnh SF3, mỗi cảnh trọn khung. python -X utf8 so_sanh.py"""
from PIL import Image, ImageDraw
from canh import HERE
import sys
sys.path.insert(0, str(HERE.parent / "tram"))
from chung import F
W = Image.new("RGB", (1920, 640), (243,239,230)); d = ImageDraw.Draw(W)
for i, (f, t) in enumerate((("sf2-ember-hong-v1.png", "SF2. Ember lúc hỏng"), ("sf3-ember-da-sua-v1.png", "SF3. Ember đã sửa, Xưởng chạy lại"))):
    W.paste(Image.open(HERE / f).resize((948, 533), Image.LANCZOS), (8 + i*956, 56))
    d.text((8 + i*956, 14), t, (38,42,79), F(26, True))
d.text((1912, 612), "Ảnh AI, concept, duyệt 2026-12-24", (96,97,130), F(16), anchor="ra")
W.save(HERE / "so-sanh-sf2-sf3.png")
