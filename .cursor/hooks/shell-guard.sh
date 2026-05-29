#!/usr/bin/env bash

set -euo pipefail

input="$(cat)"

command_text="$(
  python3 -c 'import json,sys; data=json.load(sys.stdin); print(data.get("command",""))' <<< "$input"
)"

if [[ "$command_text" =~ (^|[[:space:]])rm[[:space:]]+-rf([[:space:]]|$) ]] || \
   [[ "$command_text" =~ git[[:space:]]+push[[:space:]]+--force ]] || \
   [[ "$command_text" =~ git[[:space:]]+reset[[:space:]]+--hard ]] || \
   [[ "$command_text" =~ (^|[[:space:]])sudo([[:space:]]|$) ]]; then
  echo '{
    "permission": "ask",
    "user_message": "This command looks risky (delete/force/reset/sudo). Please confirm before running.",
    "agent_message": "Shell guard requested confirmation for a risky command."
  }'
  exit 0
fi

echo '{ "permission": "allow" }'
