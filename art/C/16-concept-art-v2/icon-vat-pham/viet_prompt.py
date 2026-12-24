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

# ART-42 (2026-12-24): bốn lượt mới. Lượt điểm khai thác nhìn xiên 45 độ như camera game
O4 = LUOI.replace("SIX", "FOUR").replace("3 columns and 2 rows", "2 columns and 2 rows")
CHUNG4 = CHUNG.replace("all six", "all four").replace("no bright red.", "no bright red, no acid green.")
REF2 = REF + " Image 2 is a finished sheet of icons from this very set: the new items must look as if the same hand drew them on the same day. Do not repeat any item from image 2."

RES = """Row 1, left: FRAYED CABLE: one thick slate-blue cable twisted into a loose messy open loop, both ends torn and splayed into five or six fat bare metal strands. The hole in the loop is big and clear.
Row 1, right: METEORIC IRON ORE: one single rough lump of space rock, dusty violet-grey, chunky facets, with two broad bright steel-silver metal veins running across it and three square metal nuggets bulging out.
Row 2, left: MURKY ICE: a cluster of three thick blunt ice blocks frozen together, the middle one tallest, cloudy grey-teal, not clear, with dark specks and one small dirty pebble trapped inside.
Row 2, right: EARTH TRINKETS: a tight pile of three old keepsakes from Earth: a chipped enamel mug with a big round handle, an old audio cassette tape leaning on it with a blank label, and a small carved wooden toy horse in front, soft muted brown."""

VL = """Row 1, left: PRESSED PLATE: a neat stack of three thick flat square steel plates with rounded corners, slightly fanned like cards, each with one big round bolt hole in a corner. Flat and wide.
Row 1, right: BRAIDED CONDUCTOR: a tidy round reel of thick braided cable, the reel standing upright on its rim so we see its round side, plump braid pattern in muted teal, one neat cable end with a square metal connector sticking out to the right.
Row 2, left: RESTORED CIRCUIT: a whole, clean, repaired circuit board shaped like a hexagon, deep blue, held in a pale metal frame with a row of five wide contact teeth along its lower edge, one large square chip in the middle and three thick bright pale-blue traces. Nothing burnt or broken.
Row 2, right: THROTTLE VALVE, a rare engine part: a short very thick ring-shaped pipe flange with six chunky bolts, seen so that we look into its opening, a tilted round metal disc half closing the opening, and one long sturdy lever arm rising from its side with a round knob. Cobalt-violet enamel body and bare metal. No round hand wheel."""

GOC45 = """VIEW, very important: these are WORLD OBJECTS standing in the playing field of an isometric action game, not icons. The camera looks DOWN at 45 degrees. The TOP side of each object is clearly visible and is the largest and brightest face. Boxes are turned so that one vertical corner points toward the viewer and two side walls show, left wall a little lighter than right wall. No perspective: parallel edges stay parallel. All of them float in open space: no ground, no dust, no cast shadow.
Light from the upper left. RESTRAINT: big quiet planes, at most two dashed seams, two screws and two tiny x marks per object, bold clear outline.
COLOURS: they are seen against a very dark navy sky and mauve-violet wreckage, so keep them clearly lighter than the sky. No large yellow, no large red, no orange, no pink, no acid green.
OUTPUT: transparent background, no text, no letters, no numbers, no logo, no arrows, no frame."""

SLVA = """Draw exactly FOUR separate objects on one wide canvas in a strict grid of 2 columns and 2 rows, each centred in its own cell with wide empty gaps. Nothing touches or crosses a cell.
Row 1, left: DRIFTING SCRAP: a small loose clump of wreckage that a person can grab by hand: one bent torn off-white hull plate with a teal painted band, one short pipe stub and one limp loop of cable tangled around it. Clearly light and loose.
Row 1, right: IRON ORE VEIN: a big rounded asteroid boulder, dusty violet-grey, split open across its top by ONE very wide, bright, silvery iron vein with blocky metal crystals standing up out of it. The bright vein covers about one third of the top so nobody can confuse it with plain rock.
Row 2, left: ICE BOULDER: a big floating chunk of ice made of four or five thick blunt slabs grown together, cloudy pale aqua and grey-teal, flat broken top faces, a few dark specks inside. Angular where the ore boulder is round.
Row 2, right: LARGE HULL PANEL: one very big, wide and flat slab of ship hull, longer than it is tall, thick edge with three heavy ribs visible along the near side, off-white with one broad teal band, one corner torn. On its top runs ONE long dashed cutting line painted in muted olive #A89A3C with a small olive notch mark at each end, showing where a cutting tool must cut."""

SLVB = """Draw exactly THREE separate storage crates on one wide canvas in ONE row, each centred in its own third with wide empty gaps, drawn at the same scale. Three different silhouettes, and a player must see at a glance that the first is broken open, the second opens by hand, and the third is locked shut and needs a cutting tool.
Left: BROKEN TECH CRATE: a medium off-white crate, dented and tilted, its lid knocked half off and hanging to one side, one corner torn away, a few cable loops and a green circuit board peeking out of the dark inside.
Middle: SEED TECH CRATE: an intact, clean, friendly crate with well-rounded corners, off-white with a wide teal lid, one BIG chunky grab handle standing up on top of the lid and two large simple flip latches on the front. Obviously opened by hand.
Right: REINFORCED SEED VAULT: a much bigger, lower and heavier strongbox of thick slate-blue steel #5E7099, chamfered corners, two massive steel bands crossing over the top like a parcel and bolted down, NO handle and NO latch anywhere. Where the bands cross sits one thick square lock plate, and across it runs a bold dashed cutting line painted in muted olive #A89A3C with a small olive notch mark at each end."""

viet("res-b", O4, RES, REF2, STYLE, CHUNG4)
viet("vat-lieu", O4, VL, REF2, STYLE, CHUNG4)
viet("slv-a", SLVA, GOC45, REF2, STYLE)
viet("slv-b", SLVB, GOC45, REF2, STYLE)
