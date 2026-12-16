"""
Phase 1: Build
Prompts the Builder agent to build the website from the WebGen-Bench instruction

Usage: uv run 0-pipeline/1-build-site.py        # both builds in parallel
       uv run 0-pipeline/1-build-site.py 0      # only environment 0
"""
import shutil
import sys

from shared_functions import config, record_step, run_codex_command, run_in_parallel, selected_environments


def main():
    pre_review_builds = selected_environments(config.PRE_REVIEW_BUILD_ENVIRONMENTS, selected_numbers=sys.argv[1:])
    run_in_parallel(build_website, pre_review_builds, build_prompt=config.BUILD_PROMPT, boilerplate_dir=config.BUILDER_BOILERPLATE_DIR)


def build_website(environment, build_prompt, boilerplate_dir):
    start_from_boilerplate(environment, boilerplate_dir)
    build = run_builder_agent(environment, prompt=build_prompt)
    record_step(build)
    return build


def start_from_boilerplate(environment, boilerplate_dir):
    shutil.copytree(boilerplate_dir, environment.site_dir)


def run_builder_agent(environment, prompt):
    return run_codex_command(environment, step_name="build", command_file=config.BUILD_COMMAND_FILE, prompt=prompt)


if __name__ == "__main__":
    main()
