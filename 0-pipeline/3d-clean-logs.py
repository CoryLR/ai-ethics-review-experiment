"""
Phase 3d: Assess
Writes a cleaned copy of each Codex session

Usage: uv run 0-pipeline/3d-clean-logs.py
"""
import getpass
import json
import pwd
import re
import shutil
import socket
import subprocess
import sys
from pathlib import Path

from shared_functions import config, find_saved_sessions

ENCRYPTED_TEXT = re.compile(r"gAAAAA[\w\-=]{20,}") # Codex messages between agents are encrypted, this is what we see


def main():
    sessions = sessions_to_publish(recorded_runs(config.RUN_RECORD_FILE), find_saved_sessions())
    personal_details = find_personal_details()
    for log_file, session in sessions.items():
        cleaned_log = clean_session(session, personal_details)
        save_cleaned_log(cleaned_log, config.CLEANED_SESSION_LOGS_DIR / log_file)
    print(len(sessions), "session logs cleaned")


def recorded_runs(run_record_file):
    return json.loads(run_record_file.read_text())["environments"]


def sessions_to_publish(runs, saved_sessions):
    return {
        f"{run['environment']}/{log_name}.jsonl": saved_sessions[session_id]
        for run in runs
        for log_name, session_id in session_ids_by_log_name(run).items()
        if session_id in saved_sessions
    }


def find_personal_details():
    user_name = getpass.getuser()
    full_name = pwd.getpwnam(user_name).pw_gecos.split(",")[0]
    machine_name = subprocess.run(["scutil", "--get", "LocalHostName"], capture_output=True, text=True).stdout.strip() if shutil.which("scutil") else ""   # socket.gethostname() can be a name the router gave, so the Mac's own name is asked for as well
    replacements = {str(Path.home()): "/Users/USER", socket.gethostname(): "MACHINE", machine_name: "MACHINE", full_name: "FULL NAME", user_name: "USER"}
    return {detail: replacement for detail, replacement in replacements.items() if detail}


def session_ids_by_log_name(run):
    """Review 2 resumes review 1's Builder Agent session, so a run has one Builder Agent session"""
    reviewer_session_ids = [reviewer["session_id"] for step in run["steps"] for reviewer in step.get("reviewers", [])]
    return {
        "builder": run["steps"][0]["session_id"],
        **{f"reviewer-{number}": session_id for number, session_id in enumerate(reviewer_session_ids, start=1)},
    }


def clean_session(session, personal_details):
    public_log = keep_public_fields(session)
    public_log = ENCRYPTED_TEXT.sub("[encrypted]", public_log)
    cleaned_log = redact(public_log, personal_details)
    check_redaction(cleaned_log, session, personal_details)
    return cleaned_log


def keep_public_fields(session):
    lines = [json.loads(line) for line in open(session.file)]
    lines_with_fields = [(line, public_fields(line)) for line in lines]
    public_lines = [(line, fields) for line, fields in lines_with_fields if fields is not None]
    log_lines = [json.dumps({"timestamp": line["timestamp"], **fields}) for line, fields in public_lines]
    return "\n".join(log_lines) + "\n"


def public_fields(line):
    payload = line.get("payload") or {}
    payload_type = payload.get("type")
    if line["type"] == "session_meta":
        return {"kind": "session", "session_id": payload.get("id"), "forked_from": payload.get("forked_from_id"), "spawned_by": payload.get("parent_thread_id"), "agent": payload.get("agent_path"), "codex_version": payload.get("cli_version"), "dir": payload.get("cwd")}
    if line["type"] == "turn_context":
        return {"kind": "turn", "model": payload.get("model"), "effort": payload.get("effort")}
    if payload_type == "message" and payload.get("role") in ("user", "assistant"):
        return {"kind": "message", "role": payload["role"], "text": plain_text(payload.get("content"))}
    if payload_type in ("custom_tool_call", "function_call"):
        return {"kind": "tool_call", "tool": payload.get("name"), "input": payload.get("input") or payload.get("arguments")}
    if payload_type in ("custom_tool_call_output", "function_call_output"):
        return {"kind": "tool_output", "output": plain_text(payload.get("output"))}
    if payload_type == "agent_message":
        return {"kind": "agent_message", "from": payload.get("author"), "to": payload.get("recipient"), "text": plain_text(payload.get("content"))}
    if payload_type == "task_complete":
        return {"kind": "final_reply", "text": payload.get("last_agent_message")}
    return None


def plain_text(content):
    """No plain text means Codex stored it encrypted"""
    if not isinstance(content, list):
        return content
    return "".join(part.get("text") or "[encrypted]" for part in content)


def redact(text, personal_details):
    for detail, replacement in personal_details.items():
        text = re.sub(re.escape(detail), replacement, text, flags=re.IGNORECASE)
    return text


def check_redaction(cleaned_log, session, personal_details):
    for detail in [*session.account_identifiers, *personal_details]:
        if detail and detail.lower() in cleaned_log.lower():
            sys.exit(f"The cleaned log of session {session.session_id} still holds something personal. Nothing more was written.")


def save_cleaned_log(cleaned_log, log_file):
    log_file.parent.mkdir(parents=True, exist_ok=True)
    log_file.write_text(cleaned_log)


if __name__ == "__main__":
    main()
