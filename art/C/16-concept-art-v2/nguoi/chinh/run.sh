# sh run.sh <ten> <ref...> : một lượt sinh, prompt ở gen/p-<ten>.txt
ten=$1; shift
python -I ../../../_gen/gen_concept.py --prompt-file gen/p-$ten.txt --out-dir gen --name $ten "$@"
