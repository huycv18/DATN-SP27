// Ghi prompt 10 tờ concept dụng cụ rồi sinh ảnh bằng GPT qua Codex (skill gpt-bridge, codex-img.sh).
// Chạy từ gốc repo: node art/C/11-vu-khi-trang-bi/phac-thao-ai/sinh-anh.mjs [số tờ...]   (không ghi số = cả 10)
// Mô tả tiếng Việt và nguồn: ../mo-ta-chi-tiet.md
import fs from 'fs'
import os from 'os'
import { spawn } from 'child_process'

const DIR = 'art/C/11-vu-khi-trang-bi/phac-thao-ai/'
const REF = 'art/C/01-moodboard/ref-3-style.webp'
const IMG = process.env.CODEX_IMG || os.homedir().replace(/\\/g, '/') +
  '/AppData/Roaming/Claude/local-agent-mode-sessions/skills-plugin/de10abe1-2c7c-4353-a1e9-5ed454c4fd39/b954fc9b-fd41-4924-b6df-23763a0af833/skills/gpt-bridge/scripts/codex-img.sh'
const SONG_SONG = 4

const STYLE = `STYLE (follow strictly):
- Game prop concept sheet for a 2.5D sci-fi salvage game. Hand-painted 2D game art in the spirit of Hades 2 but with LESS detail: bold dark ink outlines tinted deep indigo (#16132E, never pure black), thick outer line and thin inner lines only at major form breaks, angular decisive shapes, large clearly shaped flat shadow areas, exactly 3 tones per material plus one thin bright rim light on the top-left edges. No brush texture noise, no cross hatching, no greebles. At most ONE signature motif per object.
- Lighting like Death's Door: one main light from the TOP-LEFT, soft bloom ONLY on emissive parts.
- Camera: isometric high three-quarter view looking down at about 45 degrees, rotated 45 degrees (object lies diagonally, tip pointing to the lower right).
- Palette: worn cream metal (#F0E4C6, #CBB892, shadow #7D7080), beige (#D6BE98, #A88E6C), desaturated rust red-orange accents (#C27A5A, #93503F, #57323F), dark violet-gray grips (#6A6070, #463E50). Background is flat deep cosmic indigo #1E1C3D with a faint diagonal light shaft from the top-left.
- Glow colors have fixed meaning: warm white #FFF4D6 for cables, nets, drill tips and status lights. Electric blue #3D7BFF ONLY for the stun prod. Soft teal #80C5C8 ONLY for living creatures. NEVER use bright red, amber or yellow-black hazard stripes anywhere. No neon decoration.
- Two families: "Seed Station issue" = molded one-piece shell, chamfered corners, one rust band with a small stencilled serial number, paint worn at the grip. "Ingrid-made" = riveted steel plates, braided cord wrapped grips, an exposed small circuit board with one light, hose clamps; honest, sturdy workshop craft, not junk.
- Tools are rescue and salvage equipment, NOT military weapons. No guns-with-magazines look, no energy blades.
- Clean presentation sheet, generous spacing, all items fully visible, nothing cropped. NO text, NO letters, NO labels, NO numbers, NO watermark, NO UI. 16:9 landscape.

Reference image: a style board (Hades 2 screenshots, Death's Door screenshots, and the lead's AI color reference of a purple-indigo space wreck field with rusty red-cream hulls). Use it ONLY for rendering style, lighting and color mood. Do not copy any character, object or scene from it.

`

const SHEETS = [
  ['01-lao-tu', `SUBJECT: "Mag Harpoon", a long straight magnetic harpoon launcher, originally a cargo mooring tool for a colony ship (Seed Station issue family).
Shape: the longest and straightest tool, about 4:1 length to height. Cream molded barrel with chamfered corners, one rust band around the middle, a dark wrapped rear grip, a round steel cable reel drum under the barrel. At the front: a round magnetic disc with a rust rim, and a barbed spear tip sticking out of the disc center. Small warm white status light on top of the barrel.
SHEET LAYOUT:
1. Large hero view (left half): tier 1 in isometric view.
2. Top right: the same tool as a clean side orthographic view.
3. Middle right: tier 2 and tier 3 side by side, each built by ADDING parts on top of tier 1 (same body, same colors): tier 2 adds riveted steel side plates, a braided copper-gray cable coiled around the reel and a small circuit board on the side, plus two engraved notches on the stock; tier 3 adds cool blue-gray cobalt plates, a small sensor lens next to the magnetic disc, a slightly larger disc, three notches.
4. Bottom right: in-use moment, the spear fired forward trailing a taut steel cable that glows warm white, the magnetic disc flashing warm white.
5. Bottom left corner: a tiny solid black silhouette of tier 1 at very small size.`],
  ['02-dung-cu-khai-thac', `SUBJECT: "Mining Tool", a boxy handheld core-sampling drill with a pry hook, originally made to take soil cores for a colony (Seed Station issue family).
Shape: thick box-like cream motor body with a carry handle on top, one rust band, a rust collar, then a spiral hollow core drill bit in steel. Directly under the bit, a curved reversed pry hook in beige. Small warm white status light.
SHEET LAYOUT:
1. Large hero view (left half): tier 1 isometric.
2. Top right: clean side orthographic view.
3. Middle right: tier 2 and tier 3 built by ADDING parts to tier 1: tier 2 adds riveted steel plates on the motor box and braided cable wrapped around the collar, two engraved notches; tier 3 swaps the bit to cool blue-gray cobalt and adds a solid iron block counterweight, three notches.
4. Bottom right: in-use moment drilling into a chunk of rusty wreck ore, the bit tip glowing warm white hot (not orange), small ore dust and sparks in warm white.
5. Bottom left corner: tiny solid black silhouette of tier 1.`],
  ['03-sung-luoi', `SUBJECT: "Net Gun", a capture launcher hand-built by the engineer Ingrid so creatures can be brought home unharmed (Ingrid-made family).
Shape: a wide flared funnel muzzle, clearly wider than the body, with 4 small weight pods on the rim. Beige body of riveted plates, a round flat rust-colored net cartridge drum mounted on the side showing the coiled net core, braided cord wrapped grip, an exposed small circuit board with one warm white light on top.
SHEET LAYOUT:
1. Large hero view (left half): tier 1 isometric.
2. Top right: clean side orthographic view.
3. Middle right: tier 2 built by ADDING parts: a bigger funnel with an iron reinforcement ring and an extra braided cord coil, two engraved notches.
4. Bottom right: in-use moment, a round net of glowing warm white strands opening in mid air with 4 weights at the corners, wrapping a small soft teal glowing space creature.
5. Bottom left corner: tiny solid black silhouette of tier 1.`],
  ['04-dui-xung', `SUBJECT: "Pulse Prod", a short one-handed stun prod that Ingrid built from the capacitor of a salvaged medical defibrillator. It stuns creatures so they can be captured, it is not meant to kill (Ingrid-made family).
Shape: the shortest tool. Dark cord-wrapped handle, beige guard, a rust body with a round capacitor cylinder and an exposed circuit board, ending in TWO parallel cream prongs with a clear open gap between them (the signature shape).
SHEET LAYOUT:
1. Large hero view (left half): idle prod isometric, a faint electric blue spark between the prongs.
2. Top right: clean side orthographic view.
3. Middle right: in-use moment, a short forward jab releasing a 60 degree cone-shaped electric blue (#3D7BFF) pulse wave with bloom.
4. Bottom right: overheated state: no blue arc, prongs dimmed, small vents on the body showing a dull dark rust glow (not bright red), thin steam wisps.
5. Bottom left corner: tiny solid black silhouette.`],
  ['05-long-mau', `SUBJECT: "Specimen Cage", a short horizontal cylindrical incubator cage that floats behind the player on a tether and holds up to 3 small living space creatures (Ingrid-made family). It must feel like a caring incubator, rounded and gentle, the opposite of an industrial harvesting cage.
Shape: a short horizontal cylinder with a beige frame, 4 rust bands dividing it into 3 round glass windowed compartments in a row (the signature), a pale ice-white water tube running along the top, a tow handle at one end with a cable going off-frame.
SHEET LAYOUT:
1. Large hero view (left half): cage with 1 creature inside, isometric, floating, cable trailing to the left.
2. Top right: clean side orthographic view, empty, windows dark.
3. Middle right: full state, all 3 windows lit from inside by small soft teal (#80C5C8) glowing creatures; the cage itself does not glow, light comes from the creatures.
4. Bottom right: a small sketch of it swinging on its tether behind a flying astronaut seen tiny from above (simple shapes only).
5. Bottom left corner: tiny solid black silhouette.`],
  ['06-bo-kich-nguon', `SUBJECT: "Power Primer", a crude emergency power box hacked together in one night from raw scrap: a piece of the mothership hull, broken cables and a burnt circuit board. Rougher than every other tool, clearly improvised (Ingrid-made family, earliest and crudest).
Shape: a small box made from a rust-red hull fragment with a leftover patch of cream paint, a scorched circuit board as its face with one warm white light, two broken cables spliced with tape ending in two alligator jumper clamps (the signature).
SHEET LAYOUT:
1. Large hero view (left half): the box resting on a workshop bench edge, isometric.
2. Top right: clean front view.
3. Bottom right: in-use moment, both clamps biting onto the power panel of a heavy sealed station door, small warm white sparks, the door panel light turning on in warm white.
4. Bottom left corner: tiny solid black silhouette.`],
  ['07-sung-gay-me', `SUBJECT: "Tranq Gun", a slim long-barreled veterinary dart injector built by Ingrid (Ingrid-made family). Later-game tool.
Shape: a thin long barrel, longer and slimmer than a net launcher, a transparent ampoule tube lying along the top showing milky white liquid, a short stock wrapped in braided cord, riveted plates, one warm white status light.
SHEET LAYOUT:
1. Large hero view (left half): isometric.
2. Top right: clean side orthographic view.
3. Bottom right: in-use moment, the tool alone (no person, no hands) firing a small dart with a thin warm white trail.
4. Bottom left corner: tiny solid black silhouette.
IMPORTANT: it must NOT look like a rifle or any firearm: no shoulder stock, no trigger guard, no magazine. Think of a veterinary injector / pneumatic tool: a compact pistol-grip body with a pneumatic air bulb canister, the slim barrel and the glass ampoule as the dominant shapes. Draw NO people or characters anywhere on the sheet.`],
  ['08-may-quet-xung', `SUBJECT: "Pulse Scanner", a small handheld survey scanner (Ingrid-made family). Later-game tool.
Shape: a shallow round parabolic antenna dish (like a small satellite dish, concave side facing forward, with a short receiver pin in the center), mounted on a short straight pistol handle. Seen from the side the dish is a half-disc so the whole tool reads like the letter D on a stick. A small round screen on the back of the dish, riveted rust rim, one warm white light. No rope loops.
SHEET LAYOUT:
1. Large hero view (left half): isometric.
2. Top right: clean side view showing the D shape.
3. Bottom right: in-use moment, concentric warm white pulse rings spreading flat over the ground plane (drawn as ellipses in isometric), small warm white pings on distant ore chunks.
4. Bottom left corner: tiny solid black silhouette.`],
  ['09-may-cat-than-tau', `SUBJECT: "Hull Cutter", a heavy wall-mounted cutting rig used once to cut open the hull of the giant wrecked mothership. It is a scene prop, not handheld (Ingrid-made family, big and heavy).
Shape: a rectangular frame with two magnetic clamp feet, a large circular cutting disc on an arm, a thick cable bundle, riveted plates, rust and cream.
SHEET LAYOUT:
1. Large hero view (left half): the rig standing on its feet, isometric.
2. Bottom right: in-use moment, rig clamped onto a huge rusty red-cream hull wall, a glowing warm white hot cut line tracing a door shape, sparks.
3. Top right: clean side view.
4. Bottom left corner: tiny solid black silhouette.`],
  ['10-vat-tieu-hao', `SUBJECT: four consumable items for the tools, shown as a lineup of small isometric props, all in the same style and scale relationship:
1. "Net Cartridge": a round flat rust-colored drum with a visible coiled net core (it plugs into the side of the net launcher).
2. "Sedative Ampoule": a glass tube with two metal caps holding milky white liquid.
3. "Tow Buoy": a round buoy with 3 clamping legs and a tiny thruster, one warm white blinking light, used to send a stunned medium creature back to the station.
4. "Biopsy Needle": a long hollow needle with a transparent sample chamber and a thumb trigger.
LAYOUT: the 4 items in a row, evenly spaced, each with a soft drop shadow below. Under each one a tiny solid black silhouette. Background flat deep indigo.`],
]

// --gian: giảm chi tiết bản hiện có. Cất bản cũ vào v1/ và dùng nó làm ảnh tham chiếu thứ hai.
const GIAN = process.argv.includes('--gian')
const GIAN_TXT = `
SIMPLIFY PASS. Reference images in order: (1) the style board, (2) the PREVIOUS VERSION of this exact sheet.
Keep from image 2: the same objects, the same designs, the same silhouettes, the same layout and composition, the same colors and the same states. Change ONLY the level of detail, about 30 to 40 percent less:
- at most 4 to 6 rivets per object, remove the rest
- remove small panel seams, tiny screws, circuit board traces, chip details and any tiny marks
- merge small parts into bigger clean shapes, keep only ONE signature motif per object
- flat color areas with exactly 3 tones per material, no texture noise, no scratches
- thicker, cleaner outer outline, very few inner lines
The objects must still read clearly when shrunk to 50 pixels.
`
// --vua: mức chi tiết ở giữa v1 (nhiều) và v2 (ít). Cất bản hiện tại vào v2/, tham chiếu cả v2 và v1.
const VUA = process.argv.includes('--vua')
const VUA_TXT = `
DETAIL BALANCE PASS. Reference images in order: (1) the style board, (2) the CURRENT version of this sheet (slightly too simple), (3) an OLDER version of this sheet (too detailed).
Keep from image 2: the same objects, designs, silhouettes, layout, composition, colors and states.
Bring back about HALF of the detail that image 3 has and image 2 lost:
- 6 to 10 rivets per object at structural corners and plate edges
- a few clean panel seams that follow the big forms, one or two small vents or grooves
- the circuit board gets a few simple traces and one or two chips, still readable as one block
- small wear: a few chipped paint edges on corners, no scratch noise
- cords and wraps show their braid or turns clearly
Still 3 tones per material plus rim light, clean thick outline, no texture noise, no hatching. Do not add new parts.
`
const chon = process.argv.slice(2).filter(a => !a.startsWith('--')).map(Number)
const viec = SHEETS.filter((_, i) => !chon.length || chon.includes(i + 1))
fs.mkdirSync(DIR + 'prompts', { recursive: true })
if (GIAN) fs.mkdirSync(DIR + 'v1', { recursive: true })
if (VUA) fs.mkdirSync(DIR + 'v2', { recursive: true })
for (const [ten, noiDung] of viec) {
  if (GIAN && !fs.existsSync(`${DIR}v1/${ten}.png`)) fs.copyFileSync(`${DIR}${ten}.png`, `${DIR}v1/${ten}.png`)
  if (VUA && !fs.existsSync(`${DIR}v2/${ten}.png`)) fs.copyFileSync(`${DIR}${ten}.png`, `${DIR}v2/${ten}.png`)
  fs.writeFileSync(`${DIR}prompts/${ten}.txt`, STYLE + noiDung + '\n' + (GIAN ? GIAN_TXT : VUA ? VUA_TXT : ''))
}

// Chạy tối đa SONG_SONG job một lúc, mỗi job 1,5 tới 3,5 phút
let i = 0
const chay = () => {
  if (i >= viec.length) return
  const [ten] = viec[i++]
  const refs = ['-i', REF, ...(GIAN ? ['-i', `${DIR}v1/${ten}.png`] : []), ...(VUA ? ['-i', `${DIR}v2/${ten}.png`, '-i', `${DIR}v1/${ten}.png`] : [])]
  const p = spawn('bash', [IMG, '-o', `${DIR}${ten}.png`, ...refs, `${DIR}prompts/${ten}.txt`], { stdio: ['ignore', 'pipe', 'pipe'] })
  let out = ''
  p.stdout.on('data', d => (out += d)); p.stderr.on('data', d => (out += d))
  p.on('close', code => { console.log(`[${ten}] exit ${code}\n${out.trim()}\n`); chay() })
}
for (let k = 0; k < SONG_SONG; k++) chay()
