"""Prompt cho K19 (12 icon, 2 lượt) và K04 (5 vật, 2 lượt). python -I viet_prompt.py"""
from pathlib import Path
H = Path(__file__).resolve().parent
STYLE = (H.parents[1] / "15-style-citizen-sleeper" / "style-chung.md").read_text("utf8").split("```")[1].strip()

REF = ("Image 1 is a finished tool from the same game, the DRAWING STYLE REFERENCE: match its ink line weight, flat colouring, "
       "blue-violet hard shadow, paper grain, amount of marks and camera angle. Do not copy the tool itself.")

LUOI = """Draw exactly SIX separate game item icons on one wide canvas, in a strict grid of 3 columns and 2 rows, each centred in its own cell, all about the same size, with a wide empty gap between them. Nothing touches, overlaps or crosses a cell. These are inventory ICONS shown at 48 px, so each one is ONE chunky object or one tight cluster with a bold, simple, clearly different silhouette and very few inner lines."""

CHUNG = """RESTRAINT: calmer than the reference. At most two dashed seams, at most two screws and two tiny x marks per item. No tiny parts.
VIEW: all six in the same three-quarter view from slightly above, light from the upper left.
COLOURS: off-white #F3EFE6, bare metal #D3DEEE and #8297BC, slate #4A5B85 as the darkest big area so nothing disappears on a dark navy tile. No orange, no pink, no warm yellow, no bright red.
OUTPUT: transparent background, no ground, no cast shadow, no text, no letters, no numbers, no logo, no cell borders, no frame."""

A = """Row 1, left to right:
1. HULL SHARD: one large irregular torn piece of a ship hull plate, pale steel with a broad teal painted band, jagged but rounded broken edges, three rivets.
2. SCORCHED CIRCUIT: a small square green circuit board with one broken corner, two chunky chips and a charred dark burn patch.
3. IRON INGOT: two thick trapezoid metal ingots, one stacked across the other, cool grey-blue metal.
Row 2, left to right:
4. PURIFIED WATER: a clear squat round-shouldered canister with a metal cap and a carry ring, filled with bright clear pale blue water, a big water drop shape moulded on its front.
5. SCRAP GOODS (a packed trade parcel): a square off-white shipping crate with slate corner guards and one wide teal strap, its open top piled with a few bent metal scraps.
6. WATER GOODS (a packed trade parcel): the SAME square off-white shipping crate with slate corner guards and one wide teal strap, but closed, carrying three blue water canister caps poking out of the lid."""

B = """Image 2 shows the small creature Driftmoth. Image 3 shows the boss creature Scrapmaw.
Row 1, left to right:
1. DEAD SPECIMEN of the Driftmoth of image 2: the same moth, wings folded down and limp, colours dull and greyed, eyes closed, lying flat inside a shallow open metal specimen tray. No blood.
2. LIVE SPECIMEN of the same Driftmoth: an upright rounded glass specimen jar with a thick blue metal cap, the bright aqua moth floating inside with wings spread wide and awake.
3. SCRAPMAW CORE: a big faceted pale ice-blue crystal heart held in a torn rust-brown and purple-brown organic collar with two short broken metal clamps, matching the core of image 3.
Row 2, left to right:
4. SPARE OXYGEN CANISTER: a short horizontal-standing pressure bottle, off-white with a cyan-blue band, a chunky valve wheel on top and a short hose loop.
5. CRYO POD WITH A PERSON: a long rounded capsule lying diagonally, off-white shell, frosted pale blue glass window showing the soft outline of a sleeping head, two thick towing handles.
6. BLUEPRINT: a partly unrolled blue technical sheet with a thick rolled end, showing only simple white line drawing of a gadget, no letters."""

KECHUYEN_CHUNG = """THE SHARED STORY MARK: every one of these story objects carries the very same emblem, large and clearly visible: a ring of off-white enamel with a small round dot in its centre and ONE short notch breaking the ring at the top right, set on a round violet #7B5CD6 seal plate about one quarter the width of the object. Identical on all of them. This mark means "this is a memory, not goods"."""

C = """Draw exactly FOUR separate game objects on one wide canvas in a grid of 2 columns and 2 rows, each centred in its own cell with wide empty gaps.
Row 1, left: STATION LOG: a thick hard-cover logbook bound with two metal corner clips and a cloth strap, a stylus tucked in the strap, worn slate cover.
Row 1, right: NAVIGATION CORE FRAGMENT: a broken wedge of a round navigation core disc, pale crystal and brass-free grey metal, with concentric engraved orbit rings cut off at the broken edge.
Row 2, left: COMM MESSAGE: a small handheld station communicator with a short antenna, a round speaker grille and a tiny pale blue screen showing a simple sound wave.
Row 2, right: CRYO POD NAMEPLATE: a wide flat metal name plate with two screw holes and a completely BLANK smooth off-white name field, no writing at all, with a short broken chain."""

D = """Draw ONE object, isolated and centred: a RECALL BEACON, a fixed rescue point floating in open space that players fly to and hold to get home. It is not an item that can be picked up. About as tall as a person and a half: a sturdy upright mast on a ring-shaped floating collar with three small thruster pods, a big round lamp head on top glowing clear cyan #38C8E4, two thin arched antenna hoops around the lamp, one big grab handle at chest height. Off-white and slate with cyan accent. No violet seal, no emblem."""

def viet(ten, *p):
    (H / "goc" / f"p-{ten}.txt").write_text("\n\n".join(p), "utf8")

viet("icon-a", LUOI, A, REF, STYLE, CHUNG)
viet("icon-b", LUOI, B, REF.replace("Image 1 is a finished tool from the same game, the DRAWING STYLE REFERENCE", "Image 1 is the DRAWING STYLE REFERENCE"), STYLE, CHUNG)
viet("truyen", C, KECHUYEN_CHUNG, REF, STYLE, CHUNG.replace("all six", "all four"))
viet("beacon", D, REF, STYLE, CHUNG.replace("VIEW: all six in the same three-quarter view", "VIEW: three-quarter view"))
