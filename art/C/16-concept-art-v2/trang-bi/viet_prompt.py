"""Ghép prompt cho 7 trang bị. Chạy: python -I viet_prompt.py. Khối DRAWING STYLE lấy nguyên từ style-chung.md."""
from pathlib import Path
HERE = Path(__file__).resolve().parent
SC = (HERE.parents[1] / "15-style-citizen-sleeper" / "style-chung.md").read_text("utf8")
STYLE = SC.split("```")[1].strip()

CHUNG = """SUBJECT RULES: hand-built equipment of a space-station mechanic, assembled from ship parts, industrial and friendly, NOT military. It must read as a real buildable object: a clear place to hold it sized for a thick padded work glove, a clear working end, clear bolted joints. Few large parts, rounded corners, no tiny greebles. No base plate, stand or platform: grips and lowest parts end in empty space.
RESTRAINT: exactly as calm as the drill reference. Dashed seam lines on only two or three panel joints, at most six screw heads per tool, at most five tiny ticks or x marks per tool, short hatching only in two or three deepest corners, large areas stay empty.
VIEW: three-quarter view from slightly above, the working end points to the lower left, the back end goes up to the upper right, the grip hangs down. Same angle as the drill reference. Light from the upper left.
BODY COLOURS: casing off-white #F3EFE6 with muted blue-violet shadow, bare metal light #D3DEEE and mid #8297BC, dark parts slate #4A5B85 and never darker than that on the outer contour areas, because the tool is shown on a dark navy tile. No brown, no beige, no orange, no pink.
OUTPUT: transparent background, no ground, no cast shadow, no text, no letters, no numbers, no logo, no frame."""

REF = "The attached image is a finished tool from the same tool set, the DRAWING STYLE REFERENCE: match its ink line weight, flat colouring, blue-violet hard shadow, paper grain, amount of marks and screws, camera angle and drawing scale. Do not copy its drill cone or its green colour."

TETHER = """a handheld energy tether projector, the everyday tool used to hold and collect small floating space animals alive with a soft beam. COMPACT and light, comfortable one-handed. From front to back:
- FRONT: one big open round hoop, a thick metal ring like a large magnifying-glass frame, tilted in the same three-quarter view, completely EMPTY inside so the background shows through it. Two short curved arms join the hoop to the body. Behind the hoop, at the nose of the body, sits one small round glowing emitter lens in pale blue.
- MIDDLE: a short stubby off-white casing with one small oval panel holding two round blue lamps.
- BACK, on top: one upright rounded glass specimen jar with a thick metal cap, clearly the place where the collected animal ends up. Clear pale blue glass, empty, one simple highlight.
- One chunky pistol grip hanging down with a simple trigger.
No cable, no rope, no hook, no spear, no net, no barrel. Accent colour: cobalt blue #3F6FE0 on the hoop rim, the grip and the jar cap. The empty hoop at the front and the round jar on the back must make a silhouette nobody can confuse with a drill."""

STASIS = """LEFT TOOL: a handheld stillness projector that makes a floating animal pause gently. SHORT and chubby. FRONT: a thick short rod carrying three separate round flat metal discs of equal size with clear air gaps between them, like a honey dipper or a ceramic power-line insulator, ending in one smooth round ball. BODY: a small off-white casing. UNDER THE BODY, in front of the grip: one wide round drum seen from the side with six round glowing violet capsules set in a circle on its face, so the six charges can be counted. One chunky pistol grip. Accent colour: violet #9A62DC on the ball, the grip, the drum rim and the capsules."""

RIFLE = """RIGHT TOOL: a long two-handed plasma projector, the LONGEST and thinnest tool of the whole set, clearly built from pipe and ship scrap by a mechanic. FRONT: one long straight tube wrapped in an off-white sleeve with four big oval cooling slots, ending in a slightly wider rounded metal collar with a small pale glow. MIDDLE: a slim off-white casing with one oval panel of two lamps, a boxy energy cell plugged into the underside. BACK: an open bent-pipe shoulder brace, a simple rounded loop with a padded end, empty in the middle. One pistol grip, one fore grip under the sleeve. No telescope, no sights, no rail, no camouflage. Accent colour: wine red #B23A52 on both grips, the shoulder pad and the energy cell."""

HAI = """Draw TWO separate finished game item illustrations side by side on one wide canvas, fully apart with a wide empty gap between them, nothing touching.
{a}
{b}
"""

KHOAN_CHUNG = """Image 1 is the finished mining drill. Draw TWO sibling tools of this drill side by side on one wide canvas, fully apart with a wide empty gap between them, nothing touching. Both siblings keep the SAME off-white body box, the same top carry handle, the same pistol grip, the same small front grip, the same oval lamp panel, the same camera angle and the same drawing style as the drill. Only the HEAD in front of the metal collar and the accent colour change. No drill cone on either of them.
LEFT TOOL, thermal cutter for slicing ice: the head is one wide flat heating blade that FANS OUT towards the front like a broad spatula or a scallop shell, much wider at its front edge than at the collar, light steel, with the whole curved front edge glowing hot in pale peach-white, a soft colour fade back into the steel. Three thick simple heating ribs run along it. Accent colour teal #17A398 on the carry handle, both grips and the lamps.
RIGHT TOOL, salvage cutter for cutting wrecked hull plates: the head is a pair of big short hydraulic shear jaws like a parrot beak or rescue shears, opened wide in a clear V, light steel, thick and blunt with rounded tips, joined by one large round pivot bolt, one short thick piston behind it. Accent colour olive #A3AB35 on the carry handle, both grips and the lamps.
"""

KICH = """Image 1 is the approved design of a portable jump-start power box. Image 2 is a finished tool from the same set, the DRAWING STYLE REFERENCE only. Redraw the box of image 1 in the drawing style of image 2, and make it simpler and calmer.
Keep from image 1: a squat box with a big top carry handle, one round gauge, one row of four small charge lights, two thick cables coming out of the sides, each ending in one big spring clamp hanging below the box, one red clamp and one dark clamp. Reduce each side to ONE thick cable with one simple loop. Off-white casing with rounded corners, slate corner guards, one red band across the casing. No picture and no numbers on the gauge, only a needle and three plain coloured sectors.
Accent colour: warm red #C93A3A on the handle, one cable and one clamp. The other cable and clamp are slate #5A6B96."""

def viet(ten, *phan):
    (HERE / "goc" / f"p-{ten}.txt").write_text("\n\n".join(phan), "utf8")

viet("tether", "Draw ONE finished game item illustration, isolated and centred with a small margin: " + TETHER, REF, STYLE, CHUNG)
viet("stasis-rifle", HAI.format(a=STASIS, b=RIFLE), REF.replace("The attached image is a finished tool from the same tool set, the", "The attached images are two finished tools from the same tool set, the").replace("Do not copy its drill cone or its green colour", "Do not copy their hoop, jar, drill cone or colours"), STYLE, CHUNG)
viet("thermal-salvage", KHOAN_CHUNG, STYLE, CHUNG)
viet("kich-nguon", KICH, STYLE, CHUNG.replace("the working end points to the lower left, the back end goes up to the upper right, the grip hangs down. Same angle as the drill reference.", "front face turned slightly to the left."))
