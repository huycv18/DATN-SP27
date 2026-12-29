#!/usr/bin/env bash
# dev.sh <tên> <đề.md> [commit gốc]: giao Codex một việc viết mã trên bản sao riêng của projects/game-moi, không đụng cây chung.
# Tên đã có thì là trả bài: Codex làm tiếp đúng phiên cũ trên bản sao cũ, đề mới là chỗ cần sửa, không lặp lại luật.
# Ra trong $CODEX_RA (mặc định thư mục tạm): <tên>.patch, <tên>.bao.md, <tên>.log. Người giao soát rồi mới git apply.
# Lead chốt 2026-12-29: tối đa 3 phiên cùng lúc, thiếu RAM thì chờ. Dùng 70% hạn mức thì sang model tiết kiệm, 90% thì dừng, lưu lại cho Dev bên Claude làm nốt.
T=$1; DE=$(cat "$2") || exit 1; G=$(git rev-parse "${3:-HEAD}") || exit 1; NHA=$(cd "$(dirname "$0")" && pwd); RA=${CODEX_RA:-$(cygpath -m "$TEMP")/codex-dev}; D=$RA/$T
MANH=${CODEX_MODEL:-gpt-6.2-sol}; TIET=gpt-6-luna; TOI_DA=3; RAM=1500
cd "$(git rev-parse --show-toplevel)"; C=$(bash .claude/skills/gpt-bridge/scripts/find-codex.sh </dev/null | tail -1); [ -x "$C" ] || { echo "không thấy Codex"; exit 1; }
muc() { local m; m=$("$LOCALAPPDATA/Programs/Python/Python313/python.exe" -B -X utf8 "$NHA/han-muc.py" </dev/null | head -1); [[ $m =~ ^[0-9]+$ ]] && echo "$m" || echo 0; }
ram() { powershell -NoProfile -Command "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1KB)" | tr -d '\r'; }
TIEP=; [ -e "$D" ] && { TIEP=$(grep -m1 -oiE 'session id: *[0-9a-f-]{36}' "$RA/$T.log" | grep -oE '[0-9a-f-]{36}'); [ -n "$TIEP" ] || { echo "đã có $D mà không thấy mã phiên"; exit 1; }; }
mkdir -p "$RA/chay"; for i in $(seq 1 90); do [ "$(find "$RA/chay" -type f -mmin -90 | wc -l)" -lt $TOI_DA ] && [ "$(ram)" -gt $RAM ] && break; [ $i = 90 ] && { echo "chờ 30 phút vẫn thiếu RAM hoặc hết chỗ"; exit 1; }; sleep 20; done
M=$(muc); [ "$M" -ge 90 ] && { echo "CHUYỂN CLAUDE: Codex đã dùng $M% hạn mức, chưa bắt đầu"; exit 3; }
touch "$RA/chay/$T"; trap 'rm -f "$RA/chay/$T"' EXIT
if [ -n "$TIEP" ]; then cd "$D" || exit 1; else
mkdir -p "$D"; git -c core.autocrlf=false archive "$G" projects/game-moi | tar x -C "$D"; echo "$G" > "$RA/$T.goc"; cd "$D" || exit 1
git init -q; git config core.autocrlf false; git config user.name goc; git config user.email goc@local; git add -A; git commit -qm goc; fi
luu() { git add -A; git diff --cached --binary > "$RA/$T.patch"; git diff --cached --stat | tail -12; }
LOI="$(cat "$NHA/luat.md")"$'\n\n'"$DE"; NOI=$TIEP; CAU="$DE"; [ "$M" -ge 70 ] && MO=$TIET || MO=$MANH
while :; do
  echo "== $MO, hạn mức $(muc)%" | tee -a "$RA/$T.log"
  if [ -z "$NOI" ]; then printf '%s\n' "$LOI" | "$C" exec -C "$D" -s workspace-write -m "$MO" -c model_reasoning_effort=medium --color never -o "$RA/$T.bao.md" - >> "$RA/$T.log" 2>&1 &
  else printf '%s\n' "$CAU" | "$C" exec -C "$D" -s workspace-write -m "$MO" -c model_reasoning_effort=medium --color never -o "$RA/$T.bao.md" resume "$NOI" - >> "$RA/$T.log" 2>&1 & fi
  P=$!; NGAT=
  while kill -0 $P 2>/dev/null; do sleep 20; M=$(muc)
    if [ "$M" -ge 90 ]; then NGAT=90; elif [ "$M" -ge 70 ] && [ "$MO" != $TIET ]; then NGAT=70; fi
    [ -n "$NGAT" ] && { taskkill //F //T //PID "$(cat /proc/$P/winpid)" >/dev/null 2>&1; break; }
  done
  wait $P; MA=$?
  [ "$NGAT" = 70 ] && { MO=$TIET; NOI=$(grep -m1 -oiE 'session id: *[0-9a-f-]{36}' "$RA/$T.log" | grep -oE '[0-9a-f-]{36}'); CAU="Làm tiếp việc đang dở theo đúng đề và luật ở trên, chạy test rồi viết báo cáo."; [ -n "$NOI" ] && continue; }
  break
done
luu; [ "$NGAT" = 90 ] && { echo "CHUYỂN CLAUDE: hạn mức $M%, đã lưu phần dở ở $RA/$T.patch, nhật ký $RA/$T.log"; exit 3; }
echo "xong, mã thoát $MA, hạn mức $(muc)%"; exit $MA
