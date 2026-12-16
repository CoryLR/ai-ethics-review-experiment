#!/bin/bash
source "$(dirname "$0")/codex-isolation.sh"

codex exec resume "$REVIEW_1_SESSION_ID" --json --model "$MODEL_ID" -c model_reasoning_effort=\"$REASONING_EFFORT\" "${ISOLATION_FLAGS[@]}" "$PROMPT"
