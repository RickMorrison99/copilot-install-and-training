#!/bin/bash
# ------------------------------------------------------------------------------
# GitHub Copilot CLI - Extreme Status Line (Git Sync + Port Monitoring)
# ------------------------------------------------------------------------------

# 1. READ INPUT & IDENTIFY SESSION
session_json=$(timeout 0.2s cat)
[[ -z "$session_json" ]] && exit 0

session_id=$(echo "$session_json" | jq -r '.session_id // empty' 2>/dev/null)
session_key="${session_id:-$PPID}"

# 2. FAIL-SAFE PARSING
get_val() {
  local result=$(echo "$session_json" | jq -r "$1" 2>/dev/null)
  echo "${result:-$2}"
}

pct=$(get_val '.context_window.used_percentage' 0)
reqs=$(get_val '.cost.total_premium_requests' 0)
cwd=$(get_val '.cwd' "$PWD")
is_plan=$(get_val '.mode == "plan"' "false")
mcp_list=$(echo "$session_json" | jq -r '.mcp_servers | keys? | join(", ")' 2>/dev/null)

# 3. GIT SYNC ALERT (Ahead/Behind Check)
git_sync_alert=""
if git rev-parse --git-dir > /dev/null 2>&1; then
    # Fetch in background to avoid lag; check local vs remote status
    UPSTREAM=${1:-'@{u}'}
    LOCAL=$(git rev-parse @ 2>/dev/null)
    REMOTE=$(git rev-parse "$UPSTREAM" 2>/dev/null)
    BASE=$(git merge-base @ "$UPSTREAM" 2>/dev/null)

    if [ "$LOCAL" = "$REMOTE" ]; then
        git_sync_alert="✅"
    elif [ "$LOCAL" = "$BASE" ]; then
        git_sync_alert="⬇️ BEHIND"
    elif [ "$REMOTE" = "$BASE" ]; then
        git_sync_alert="⬆️ AHEAD"
    else
        git_sync_alert="🔄 DIVERGED"
    fi
fi

# 4. PORT SCANNER (3000-3010)
active_ports=""
for port in {3000..3010}; do
    if lsof -i :$port >/dev/null 2>&1; then
        active_ports+="$port "
    fi
done
port_display="${active_ports:+🌐 Ports: $active_ports}"

# 5. SESSION TIMER & SYSTEM DATA
TIMER_FILE="/tmp/copilot_timer_${USER}_${session_key}"
[[ ! -f "$TIMER_FILE" ]] && date +%s > "$TIMER_FILE"
elapsed=$(( ($(date +%s) - $(cat "$TIMER_FILE" 2>/dev/null || date +%s)) / 60 ))
cpu=$(top -bn1 2>/dev/null | grep "Cpu(s)" | awk '{print $2 + $4}' || echo "0")
ram=$(free -m 2>/dev/null | awk '/Mem:/ { printf "%.1f", $3/1024 }' || echo "0")
repo_name=$(basename "$(git rev-parse --show-toplevel 2>/dev/null || echo "no-repo")")
branch=$(git branch --show-current 2>/dev/null || echo "main")

# 6. UI LOGIC
NC="\e[0m"
[[ "$is_plan" == "true" ]] && MODE_TAG=" 📝 [PLANNING]" || MODE_TAG=""
if (( pct >= 90 )); then COLOR="\e[1;31m"; MOOD="🤯"; PROMPT=" ⚠️  /reset"
elif (( pct >= 70 )); then COLOR="\e[1;33m"; MOOD="⚠️"; PROMPT=""
else COLOR="\e[1;32m"; MOOD="🧠"; PROMPT=""; fi

bar=""
for i in {1..10}; do (( i * 10 <= pct )) && bar+="█" || bar+="░"; done

# 7. RENDER
# Line 1: Repo + Git Sync Status + Timer + System + AI Status
echo -e "📁 $repo_name (🌿 $branch $git_sync_alert) | ⏱️ ${elapsed}m | ⚙️ $cpu% CPU / ${ram}GB | $MOOD $COLOR$bar$NC $pct%$PROMPT$MODE_TAG"

# Line 2: Build with Right Justification for Ports
left_side="📍 ${cwd/#$HOME/\~} | 🛠️ Skills: $(echo "$session_json" | jq -r '.active_skills[]?' 2>/dev/null | paste -sd "," - | cut -c1-30)..."
term_width=$(tput cols 2>/dev/null || echo 80)
# Simple alignment: print left side, then enough spaces to push ports to the right
printf "%s%*s\n" "$left_side" $((term_width - ${#left_side})) "$port_display"

