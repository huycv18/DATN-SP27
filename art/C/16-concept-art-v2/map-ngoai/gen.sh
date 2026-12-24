# sinh một ảnh: bash gen.sh <tên khung> <v1|v2> [ảnh mẫu nét]. Mỗi lần một lượt
export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"
python -I ../../_gen/gen_concept.py --prompt-file prompt/$1-$2.txt --out-dir gen --name $1-$2 --ref khung/$1.png --ref ${3:-../tram/01-ember-v1-1.png}
