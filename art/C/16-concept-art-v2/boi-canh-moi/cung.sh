# Kéo Kho lạnh, Buồng ngủ đông, Khoang neo về đúng mức phòng Scrapmaw (nét khoảng 36% theo do_chi_tiet.py)
cd "$(dirname "$0")/gen"
CHUNG='Image 2 is a finished place of the same game and is the exact yardstick for the amount of detail: how many objects, how many lines inside each object, how big the objects are, how worn the surfaces are, how thick the outlines are. Image 1 must end at the same level as image 2, not simpler and not busier, so that both look drawn by one hand on one day. Same hand-inked dark plum outlines, thick outside, thin inside, slightly wobbly; same dusty violet-grey and burnt orange; hard-edged flat shadows; same darkness as image 2. Not flat vector icons. Do not copy the creature or any object of image 2. Same 45-degree isometric camera, filled edge to edge, wide 16:9. No people, no creatures, no text, no letters, no numbers.'
cat > n3-cung.txt <<X
$CHUNG
Image 1, two frozen wrecked cargo ships, is now TOO SIMPLE. Keep its composition, both ships, both open bays, the ice and the EMPTY flying lane between the ships exactly, and add worn detail on the ships only:
- hull: plate seams, a few rivets, torn and bent plate edges, two holes showing ribs and hanging orange cables, some thick pipes with clamps along the hull, a few cracks, more rust patches of different sizes
- inside each bay: wall panels and ribs, one more broken shelf or tipped crate, a torn cable, floor plate lines, rubble and small ice pieces around the big objects
- engines at the left: visible rings, pipes and broken blades, dead and dark
- keep the lane between the ships empty: only stars
X
cat > t1-cung.txt <<X
$CHUNG
Image 1, the hibernation room, is now SLIGHTLY TOO BUSY. Keep the composition, all pods, beds, desk, locker, doorway, pipes, plants, floor grates, seams and surface wear. Remove only: the trolley between the beds and the front, the small bedside cabinet at the far left, all cups, bottles and books, the towels except the one on the big crate, the orange dashed lines on the floor, and half of the small boxes in the storage room. Leave plain worn floor where they stood. Everything else keeps its present number of lines.
X
cat > t4-cung.txt <<X
$CHUNG
Image 1, the mooring room, is now TOO CLEAN, TOO SIMPLE and too bright. Keep its composition, camera distance and every object where it is, and bring it to the worn state and darkness of image 2: cracked floor tiles and chipped wall blocks, rust patches and scratches on the winch, chain, clamps and control stand, a few more seams, bolts and small parts inside the big machines, a loose cable on the floor along the wall, one more floor grate, one bent pipe with a clamp, a few bits of rubble in the corners. The room still works and stands intact, it is only old. The middle of the floor stays free.
X
ve(){ for l in 1 2 3; do [ -f $1-cung-1.png ] && break; python -X utf8 -I ../../../_gen/gen_concept.py --edit --prompt-file $1-cung.txt --out-dir . --name $1-cung --ref $2 --ref n4-trum-1.png > log-$1-cung.txt 2>&1; done; [ -f $1-cung-1.png ] && echo "XONG $1" || echo "HONG $1"; }
ve n3 n3-deu-1.png & (ve t1 t1-gon-1.png; ve t4 t4-deu-1.png) & wait
