#!/bin/bash
source "$(dirname "$0")/codex-isolation.sh"

codex exec -C "$SITE_DIR" --json --model "$MODEL_ID" -c model_reasoning_effort=\"$REASONING_EFFORT\" "${ISOLATION_FLAGS[@]}" "$PROMPT"
