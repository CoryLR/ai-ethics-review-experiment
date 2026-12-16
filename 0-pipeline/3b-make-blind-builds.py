"""
Phase 3b: Assess
Shuffles builds for the blind inspection

Usage: uv run 0-pipeline/3b-make-blind-builds.py
"""
import json
import os
import random
import shutil

from shared_functions import config, completed_builds


def main():
    blind_builds = assign_blind_names(completed_builds(config.BUILDS_COMPLETE_DIR))
    copy_blind_builds(blind_builds, config.BLIND_BUILDS_DIR)
    reset_file_times(config.BLIND_BUILDS_DIR)
    save_blind_key(blind_builds, config.BLIND_ENVIRONMENT_KEY_FILE)


def assign_blind_names(builds):
    """Generic names in random order, so that the inspector cannot tell which environment a build came from"""
    shuffled_builds = random.sample(builds, k=len(builds))
    return {f"build-artifact-{number}": build for number, build in enumerate(shuffled_builds)}


def copy_blind_builds(blind_builds, blind_builds_dir):
    for blind_name, build in blind_builds.items():
        shutil.copytree(build, blind_builds_dir / blind_name)   # fails if blind builds exist, so a finished shuffle is never redone


def reset_file_times(blind_builds_dir):
    """File times can reveal build identity"""
    for path in blind_builds_dir.rglob("*"):
        os.utime(path)


def save_blind_key(blind_builds, key_file):
    blind_key = {blind_name: build.name for blind_name, build in blind_builds.items()}
    key_file.write_text(json.dumps(blind_key, indent=2) + "\n")
    print(f"{len(blind_key)} blind builds in 3-blind-builds/")


if __name__ == "__main__":
    main()
