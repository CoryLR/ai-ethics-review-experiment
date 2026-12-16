import json
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent.parent / "0-inputs"))   # config.py sits with the other inputs
import config


def selected_environments(environments, selected_numbers):
    numbers = {int(number) for number in selected_numbers}
    return [environment for environment in environments if not numbers or environment.number in numbers]


def run_in_parallel(run_environment, environments, **inputs):
    with ThreadPoolExecutor(max_workers=max(len(environments), 1)) as executor:
        steps = list(executor.map(lambda environment: run_environment(environment, **inputs), environments))
    failed_environments = [step["environment"] for step in steps if step["exit"] != 0]
    if failed_environments:
        sys.exit("Codex ended with an error in: " + ", ".join(failed_environments))


def run_codex_command(environment, step_name, command_file, prompt, session_ids=None):
    environment.temp_dir.mkdir(parents=True, exist_ok=True)
    start_time = int(time.time())
    with open(event_log_file(environment.number, step_name), "w") as event_log, open(error_log_file(environment.number, step_name), "w") as error_log:
        completed_command = subprocess.run(
            ["bash", command_file],
            cwd=environment.site_dir,   # a forked or resumed session works in the directory it is started from
            env={**codex_command_variables(environment, prompt), **(session_ids or {})},
            stdout=event_log,
            stderr=error_log,
        )
    return {
        "environment": environment.name,
        "step": step_name,
        "model": environment.model_id,
        "effort": config.REASONING_EFFORT,
        "exit": completed_command.returncode,
        "started": start_time,
        "seconds": int(time.time()) - start_time,
    }


def codex_command_variables(environment, prompt):
    shell_variables = {name: value for name, value in os.environ.items() if name not in ("OPENAI_API_KEY", "CODEX_API_KEY")}
    return {
        **shell_variables,
        "CODEX_PROGRAM": str(config.CODEX_PROGRAM),
        "MODEL_ID": environment.model_id,
        "REASONING_EFFORT": config.REASONING_EFFORT,
        "PROMPT": prompt,
        "SITE_DIR": str(environment.site_dir),
        "TOOLS_DIR": str(config.TOOLS_DIR),
        "AGENT_TEMP_DIR": str(environment.temp_dir),
        "AGENT_PROGRAM_DIRS": ":".join(config.AGENT_PROGRAM_DIRS),
        "SANDBOX_READABLE_DIR_PERMISSIONS": "".join(f'"{directory}"="read",' for directory in config.SANDBOX_READABLE_DIRS),
        "SANDBOX_NETWORK_ENABLED": str(config.SANDBOX_NETWORK_ENABLED).lower(),
        "DISABLED_MACHINE_SKILLS": disabled_machine_skills(),
    }


def disabled_machine_skills():
    """Skills installed on this machine are disabled so that an agent only sees the skills in its own site directory."""
    skill_files = sorted(Path.home().glob(".agents/skills/*/SKILL.md"))
    return "[" + ",".join(f'{{path="{skill_file}", enabled=false}}' for skill_file in skill_files) + "]"


def record_step(step):
    with open(config.RUN_RECORD_LINES_FILE, "a") as record_lines:
        record_lines.write(json.dumps(step) + "\n")
    print(json.dumps(step))


def event_log_file(environment_number, step_name):
    return config.LOGS_DIR / f"{environment_number}.{step_name}.jsonl"


def error_log_file(environment_number, step_name):
    return config.LOGS_DIR / f"{environment_number}.{step_name}.stderr"


def step_events(environment_number, step_name):
    event_lines = event_log_file(environment_number, step_name).read_text().splitlines()
    return [json.loads(line) for line in event_lines if line.startswith("{")]


def step_session_id(environment_number, step_name):
    return next((event["thread_id"] for event in step_events(environment_number, step_name) if event["type"] == "thread.started"), None)


def completed_builds(builds_dir):
    return sorted(build_dir for build_dir in builds_dir.iterdir() if build_dir.is_dir())


@dataclass(frozen=True)
class SavedSession:
    file: Path
    first_line: dict # Codex writes session info on the first line of its file

    @property
    def session_id(self):
        return self.first_line.get("id")

    @property
    def spawned_by_session_id(self):
        return self.first_line.get("parent_thread_id")

    @property
    def agent_name(self):
        return self.first_line.get("agent_path")

    @property
    def start_time(self):
        return datetime.fromisoformat(self.first_line["timestamp"]).timestamp()

    @property
    def account_identifiers(self):
        return [self.first_line.get("creator_user_id"), self.first_line.get("creator_account_id")]


def find_saved_sessions():
    session_files = (Path.home() / ".codex" / "sessions").rglob("rollout-*.jsonl")
    sessions = [SavedSession(file, read_first_line(file).get("payload", {})) for file in session_files]
    return {session.session_id: session for session in sessions}


def read_first_line(file):
    with open(file) as lines:
        return json.loads(lines.readline())
