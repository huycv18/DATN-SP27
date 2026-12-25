"""Bốn tiểu cảnh trống cho bốn Driftlife. python -X utf8 -I sinh.py [tên ...]"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

G = Path(__file__).resolve().parent
C = G.parents[2]
for i, f in enumerate(("1-cong-vom-hanh-tinh-gon", "4-kho-can-cau-gon")):
    a = Image.open(C / f"16-concept-art-v2/boi-canh-roi/{f}.png").convert("RGBA")
    n = Image.new("RGBA", a.size, (250, 249, 252, 255)); n.alpha_composite(a); n.convert("RGB").save(G / f"ref-{i}.png")
CHUNG = """Images 1 and 2 are STYLE references only (line, colour, texture, level of detail). Do not copy their objects or layout.
Draw ONE small standalone diorama prop for a sticker: a space-wreck habitat with NO creature, NO person, NO animal in it.
STYLE, identical to the references: thin dark purple hand-drawn outlines of varying weight, soft lilac-blue and blue-grey surfaces with orange and dusty-rose accents, soft shading with light watercolour paper texture, cracks and worn edges drawn with line. Few big readable shapes, small amount of detail. Not glossy, not 3D render, not photoreal.
COMPOSITION: the diorama is a low base about the bottom third of the picture, with one or two taller elements at the far left and far right edges. The whole centre and upper centre stays EMPTY plain background, because a creature will be pasted there. Everything connected into one solid piece, no loose floating bits. 5 percent margin, nothing cropped.
Flat plain pure white background of one colour, no cast shadow on the background, no gradient, no text, no logo.
SUBJECT: """
CANH = {
    "driftmoth": "a torn slab of ship hull floating as a small island, with three old round orange work lamps glowing warm, one lamp on a bent pole at the right, a cluster of dusty-rose leaf plants at the left, a few pale cream stones. Wide landscape canvas.",
    "skitter-ray": "a broken curved ring section of a spaceship: a tall cracked hull panel with a round porthole at the left, a lower bent panel with exposed ribs at the right, a smooth cream rock ledge between them like a passage to swim through. Square canvas.",
    "sting-krill": "a row of pale cream and blue-grey pipes and vents with orange valve wheels growing out of a cracked rock base, small teal crystals between the pipes, one tall pipe with an orange cap at the far right. No violet or magenta objects. Wide landscape canvas.",
    "arc-eel": "a wrecked electrical generator: an orange coil drum at the left, a leaning broken pylon at the right, thick torn cables hanging and curling along the base, two small pale-yellow electric sparks at the cable ends, light cream rock base. Tall portrait canvas.",
}


def mot(t):
    if (G / f"{t}-1.png").exists():
        return t, "đã có"
    (G / f"{t}.txt").write_text(CHUNG + CANH[t], encoding="utf-8")
    r = subprocess.run([sys.executable, "-X", "utf8", "-I", str(C / "_gen/gen_concept.py"), "--prompt-file", f"{t}.txt", "--out-dir", ".", "--name", t,
                        "--ref", "ref-0.png", "--ref", "ref-1.png"], cwd=G, capture_output=True, text=True, errors="replace")
    return t, "xong" if (G / f"{t}-1.png").exists() else "HỎNG " + (r.stdout + r.stderr)[-500:]


with ThreadPoolExecutor(4) as ex:
    for k in ex.map(mot, sys.argv[1:] or CANH):
        print(*k, flush=True)
