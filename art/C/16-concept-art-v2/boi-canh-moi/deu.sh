# Kéo Kho lạnh, Buồng ngủ đông, Khoang neo về cùng độ chi tiết với các map đã ok (nét 32 đến 36% theo do_chi_tiet.py)
cd "$(dirname "$0")/gen"
CHUNG='Image 2 is an approved place of the same game and sets the amount of detail: a few large readable objects, wide quiet floor, big calm surfaces with only a few short scratches, few lines inside each shape. Bring image 1 to exactly that amount of detail. Same hand-inked dark plum outlines, thick outside and thin inside, slightly wobbly; same dusty violet-grey and burnt orange colours; hard-edged flat shadows; same darkness as image 2. Still a drawn, worn place, NOT flat vector icons. Same 45-degree isometric camera, filled edge to edge, wide 16:9. No people, no creatures, no text, no letters, no numbers.'
cat > n3-deu.txt <<X
$CHUNG
CHANGES to image 1, two frozen wrecked cargo ships:
- hull: merge the many small plates into fewer big ones, most surfaces quiet; keep one dish, two antennas and four thick pipes in total, remove the other small boxes, vents and thin wires
- each open cargo bay holds only 4 or 5 large things with empty floor between them. The ships are wrecks: one shelf has collapsed and hangs askew, crates are tipped, burst open and frozen to the floor at odd angles, one tank has rolled loose, one screen is dead and cracked, only one lamp in each bay still glows weakly, one lamp is broken. Nothing stands in neat rows
- frost and ice in a few large simple shapes: a snow drift, a few big icicles, the big burst of pale blue ice in the lower bay as the landmark
- the space between the two ships is a completely EMPTY flying lane from the lower left to the upper right: remove all floating crates, beams, plates, rings, cables and rocks there. Only a few stars and one faint far wreck in the upper right corner
- the engines at the left are dead and dark, no yellow glow
X
cat > t1-deu.txt <<X
$CHUNG
CHANGES to image 1, the hibernation room:
- keep the four sleeping pods with one open, two beds, the desk with one large and one small monitor, the locker, two oxygen tanks, the doorway to the storage room, one lamp
- remove: the trolley, one of the two bedside cabinets, the crates at the lower right corner except one large one with a blanket, the books, most cups, bottles and towels, half of the wall pipes, two floor grates, most of the dashed floor marks; only two plants stay
- pods and beds drawn with fewer inner lines; bedding in two or three big folds; the storage room behind the doorway is dark with only three large boxes on one shelf
- clearly more empty floor in the middle and front
X
cat > t4-deu.txt <<X
$CHUNG
CHANGES to image 1, the mooring room: only move the camera back, so that every object becomes about 25 percent smaller, the same object size as in image 2, and more room is visible around them: more plain floor in front and on the right, a little more plain wall on top. Keep the same objects, the same arrangement and the same number of lines: the orange winch with the huge chain, guide wheel, two clamps, the round floor port with the dashed ring, the control stand with lever and gauge, the rack with spare links, two lamps, one plant. Do not add any new object; the new area is quiet floor and wall.
X
ve(){ for l in 1 2 3; do [ -f $1-deu-1.png ] && break; python -X utf8 -I ../../../_gen/gen_concept.py --edit --prompt-file $1-deu.txt --out-dir . --name $1-deu --ref $1-gon-1.png --ref $2-gon-1.png > log-$1-deu.txt 2>&1; done; [ -f $1-deu-1.png ] && echo "XONG $1" || echo "HONG $1"; }
(ve n3 n2) & (ve t1 t2; ve t4 t2) & wait
