import json
import re
import sys

try:
    data = json.load(sys.stdin)
except (json.JSONDecodeError, ValueError):
    sys.exit(0)

command = data.get("tool_input", {}).get("command", "")
if not command:
    sys.exit(0)

DANGEROUS_PATTERNS = [
    r"(^|[;&|]\s*)rm\s+(-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*|-[a-zA-Z]*f[a-zA-Z]*r[a-zA-Z]*|--recursive\s+.*--force|--force\s+.*--recursive)\b",
    r":\(\)\s*\{\s*:\|:&\s*\}\s*;:",
    r"\bmkfs\.",
    r"\bdd\s+.*of=/dev/(sd|nvme|disk)",
    r">\s*/dev/(sd|nvme|disk)",
    r"\bchmod\s+-R\s+777\s+/(\s|$)",
]

for pattern in DANGEROUS_PATTERNS:
    if re.search(pattern, command, re.IGNORECASE):
        reason = f"위험한 명령으로 감지되어 차단되었습니다: {command}"
        print(json.dumps({
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": reason,
            }
        }))
        sys.exit(0)

sys.exit(0)
