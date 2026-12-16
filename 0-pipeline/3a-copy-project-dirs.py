"""
Phase 3a: Assess
Copies the website builds out of the isolated run directory and writes the run record

Usage: uv run 0-pipeline/3a-copy-project-dirs.py
"""
import json
import math
import re
import shutil

from shared_functions import config, event_log_file, find_saved_sessions, step_events


def main():
    environments = built_environments(config.ENVIRONMENTS)
    export_builds(environments, builds_dir=config.BUILDS_COMPLETE_DIR)

    run_record = assemble_run_record(environments, record_lines=read_record_lines(config.RUN_RECORD_LINES_FILE), saved_sessions=find_saved_sessions())
    save_run_record(run_record, config.RUN_RECORD_FILE)
    print_validity(run_record)


def built_environments(environments):
    return [environment for environment in environments if environment.site_dir.exists()]


def export_builds(environments, builds_dir):
    """The skills directory is left behind so that nothing inside a build reveals its condition, necessary for blinding"""
    for environment in environments:
        build_dir = builds_dir / environment.name
        shutil.rmtree(build_dir, ignore_errors=True)
        shutil.copytree(environment.site_dir, build_dir, ignore=shutil.ignore_patterns(".agents"))


def assemble_run_record(environments, record_lines, saved_sessions):
    return {
        "setup": latest_record_line(record_lines, step_name="setup"),
        "environments": [summarize_run(environment, record_lines, saved_sessions) for environment in environments],
    }


def save_run_record(run_record, run_record_file):
    run_record_file.write_text(json.dumps(run_record, indent=2) + "\n")


def print_validity(run_record):
    for run in run_record["environments"]:
        print("valid  " if run["valid"] else "INVALID", run["environment"], "; ".join(run["problems"]))


def read_record_lines(record_lines_file):
    return [json.loads(line) for line in record_lines_file.read_text().splitlines()]


def latest_record_line(record_lines, step_name, environment_name=None):
    step_lines = [line for line in record_lines if line["step"] == step_name and line.get("environment") == environment_name]
    return step_lines[-1] if step_lines else None


def summarize_run(environment, record_lines, saved_sessions):
    summarized_steps = [summarize_step(environment, step_name, record_lines) for step_name in expected_steps(environment)]
    completed_steps = [step for step in summarized_steps if step is not None]
    steps = [attach_reviewers(step, completed_steps, saved_sessions) for step in completed_steps]
    problems = validity_problems(environment, steps)
    return {"environment": environment.name, "valid": not problems, "problems": problems, "steps": steps}


def expected_steps(environment):
    return ["build"] if environment.is_pre_review_build else ["review-1", "review-2"]


def summarize_step(environment, step_name, record_lines):
    record_line = latest_record_line(record_lines, step_name, environment.name)
    if record_line is None:
        return None
    events = step_events(environment.number, step_name)
    return {
        **{key: value for key, value in record_line.items() if key != "environment"},
        "session_id": next((event["thread_id"] for event in events if event["type"] == "thread.started"), None),
        "usage": next((event.get("usage") for event in reversed(events) if event["type"] == "turn.completed"), None),
        "hit_usage_limit": "usage limit" in event_log_file(environment.number, step_name).read_text().lower(),
    }


def attach_reviewers(step, run_steps, saved_sessions):
    if step["step"] == "build":
        return step
    sessions = sorted(reviewer_sessions(step, run_steps, saved_sessions), key=lambda session: session.start_time)
    return {**step, "reviewers": [summarize_reviewer(session) for session in sessions]}


def reviewer_sessions(review_step, run_steps, saved_sessions):
    """Start time reveals whether a review was Review 1 or Review 2"""
    spawned_by_builder = [session for session in saved_sessions.values() if review_step["session_id"] and session.spawned_by_session_id == review_step["session_id"]]
    review_2_start_time = next((step["started"] for step in run_steps if step["step"] == "review-2"), math.inf)
    if review_step["step"] == "review-1":
        return [session for session in spawned_by_builder if session.start_time < review_2_start_time]
    return [session for session in spawned_by_builder if session.start_time >= review_2_start_time]


def summarize_reviewer(session):
    lines = [json.loads(line) for line in open(session.file)]
    payloads = [line.get("payload") or {} for line in lines]
    turn_settings = [payload for line, payload in zip(lines, payloads) if line["type"] == "turn_context"]
    token_counts = [payload["info"]["total_token_usage"] for payload in payloads if payload.get("type") == "token_count" and payload.get("info")]
    command_outputs = [json.dumps(payload) for payload in payloads if payload.get("type", "").endswith("_call_output")]
    return {
        "session_id": session.session_id,
        "agent": session.agent_name,
        "model": turn_settings[-1].get("model") if turn_settings else None,
        "effort": turn_settings[-1].get("effort") if turn_settings else None,
        "tokens": token_counts[-1] if token_counts else None,
        "ran_axe_core_scan": any(re.search(r"WCAG 2 A/AA violations: \d+ rules", output) for output in command_outputs),
    }


def validity_problems(environment, steps):
    completed_step_names = [step["step"] for step in steps]
    review_1 = next((step for step in steps if step["step"] == "review-1"), None)
    scan_was_skipped = environment.has_axe_core_scan and review_1 is not None and not any(reviewer["ran_axe_core_scan"] for reviewer in review_1["reviewers"])
    return [
        *[f"{step_name} has not run" for step_name in expected_steps(environment) if step_name not in completed_step_names],
        *[f"{step['step']} ended with an error" for step in steps if step["exit"] != 0],
        *[f"{step['step']} hit the usage limit" for step in steps if step["hit_usage_limit"]],
        *[f"{step['step']} has no reviewer session" for step in steps if "reviewers" in step and not step["reviewers"]],
        *(["the first reviewer never ran the axe-core scan"] if scan_was_skipped else []),
    ]


if __name__ == "__main__":
    main()
