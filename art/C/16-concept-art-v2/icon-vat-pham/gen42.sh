# ART-42: bốn lượt mới, lần lượt. bash gen42.sh [v1|v2...] [lượt...]. Có ảnh rồi thì bỏ qua
set -e
export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"
v=${1:-v1}; shift || true
for n in ${@:-res-b vat-lieu slv-a slv-b}; do
  test -f goc/$n-$v-1.png || python -I ../../_gen/gen_concept.py --prompt-file goc/p-$n.txt --out-dir goc --name $n-$v --transparent --ref ../../15-style-citizen-sleeper/vu-khi/goc/khai-thac-b1-v2-1.png --ref goc/icon-a-v1-1.png
  test -f goc/$n-$v-1.png
done
