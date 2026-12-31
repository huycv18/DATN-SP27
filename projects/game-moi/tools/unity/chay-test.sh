#!/usr/bin/env bash
# Nạp lại, chờ biên dịch, chạy test trong Unity Editor đang mở, in tổng và lỗi. Chỉ Tech Lead dùng.
#   chay-test.sh edit | play | bot        bot: 6 seed chơi hết chương 1
D=$(cd "$(dirname "$0")" && pwd); KQ=$(mktemp)
N=Novent.Tests.Gameplay.Autoplay.ChapterAutoplayTests
case "$1" in
  edit) set -- '{"mode":"EditMode","include_failed_tests":true}' ;;
  play) set -- '{"mode":"PlayMode","include_failed_tests":true,"init_timeout":120000}' ;;
  bot) L=$(for i in 1 2 3 4 5 6; do printf '"%s.Chapter_PlayedFromTheFirstDay_ReachesTheEnd(%s)",' $N $i; done)
    set -- "{\"mode\":\"EditMode\",\"include_details\":true,\"include_failed_tests\":true,\"test_names\":[$L\"$N.Trip_OxygenRunsOut_KeepsOneThingAndTheDayGoesOn\"]}" true ;;
  *) echo "edit | play | bot"; exit 2 ;;
esac
export PYTHONIOENCODING=utf8
python "$D/mcp.py" refresh_unity '{"mode":"force","scope":"all","compile":"request","wait_for_ready":true}' >/dev/null 2>&1
sleep 6
for i in $(seq 40); do python "$D/mcp.py" execute_code '{"action":"execute","code":"return UnityEditor.EditorApplication.isCompiling || UnityEditor.EditorApplication.isUpdating;"}' 2>/dev/null | grep -q '"result":false' && break; sleep 3; done
for i in $(seq 30); do j=$(python "$D/mcp.py" run_tests "$1" 2>/dev/null | grep -o '"job_id":"[a-f0-9]*"' | cut -d'"' -f4); [ -n "$j" ] && break; sleep 5; done
echo "job $j"
for i in $(seq 110); do sleep 5; python "$D/mcp.py" get_test_job "{\"job_id\":\"$j\",\"include_failed_tests\":true,\"include_details\":${2:-false}}" > "$KQ" 2>/dev/null; grep -qE "\"status\":\"running\"|\"success\":false" "$KQ" || { [ -s "$KQ" ] && break; }; done
python - "$KQ" <<'P'
import json,sys
d=json.load(open(sys.argv[1],encoding='utf8'))['data'];r=d.get('result') or {}
print(d['status'],r.get('summary'),d.get('error'))
for t in r.get('results',[]):
  if t['state'].startswith('Fail'): print('TRUOT',t['fullName'],'\n  ',(t['message'] or '')[:600])
  elif t.get('output') and 'Autoplay' in t['fullName']: print([l for l in t['output'].splitlines() if l.startswith('Seed')])
P
# Bộ chạy test PlayMode để lại tùy chọn Enter Play Mode bị đổi, trả về mặc định của dự án.
if grep -q PlayMode <<<"$1"; then python "$D/mcp.py" execute_code '{"action":"execute","code":"UnityEditor.EditorSettings.enterPlayModeOptions = UnityEditor.EnterPlayModeOptions.None; UnityEditor.AssetDatabase.SaveAssets(); return 0;"}' >/dev/null; fi
