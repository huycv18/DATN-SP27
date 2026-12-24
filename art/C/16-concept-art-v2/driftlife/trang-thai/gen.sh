# sinh một tờ: bash gen.sh <loài> <chữ lượt> <ref thứ ba, tên trong khung/> [v2]. Mỗi lần một lượt
export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"
python -I ../../../_gen/gen_concept.py --prompt-file prompt/$1-${4:-v1}.txt --out-dir gen --name $1-$2 --ref khung/$1.png --ref khung/ref-$1.png --ref khung/$3.png
