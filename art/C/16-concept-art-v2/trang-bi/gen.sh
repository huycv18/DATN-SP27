# Lần lượt từng lượt, dừng khi một lượt không trả ảnh.
set -e
G="python -I ../../_gen/gen_concept.py --out-dir goc --transparent"
K=../../15-style-citizen-sleeper/vu-khi/goc/khai-thac-b1-v2-1.png
$G --prompt-file goc/p-stasis-rifle.txt --name stasis-rifle-v1 --ref goc/tether-v1-1.png --ref $K
test -f goc/stasis-rifle-v1-1.png
$G --prompt-file goc/p-thermal-salvage.txt --name thermal-salvage-v1 --ref $K
test -f goc/thermal-salvage-v1-1.png
$G --prompt-file goc/p-kich-nguon.txt --name kich-nguon-v1 --ref ref/moc-kich-nguon.png --ref $K
test -f goc/kich-nguon-v1-1.png
