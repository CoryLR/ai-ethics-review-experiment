"""
Phase 0: Setup
Usage: uv run 0-pipeline/0-setup.py
"""
import json
import os
import platform
import shutil
import subprocess
from pathlib import Path

from shared_functions import config, record_step


def main():
    prepare_isolated_workspace(run_dir=config.ISOLATED_RUN_DIR, tools_dir=config.TOOLS_DIR)
    add_scan_to_axe_core_skills(config.GENERIC_SKILL_SCAN_DIR, config.ETHICS_SKILL_SCAN_DIR)
    record_tool_versions()


def prepare_isolated_workspace(run_dir, tools_dir):
    create_isolated_run_dir(run_dir)
    copy_program("codex", tools_dir)
    copy_program("node", tools_dir)


def create_isolated_run_dir(run_dir):
    (run_dir / "tmp").mkdir(parents=True, exist_ok=True)
    (run_dir / "logs").mkdir(parents=True, exist_ok=True)


def copy_program(program_name, tools_dir):
    destination_dir = tools_dir / program_name
    if not destination_dir.exists():
        shutil.copytree(install_dir(program_name), destination_dir, symlinks=True)


def install_dir(program_name):
    return Path(shutil.which(program_name)).resolve().parent.parent


def add_scan_to_axe_core_skills(generic_skill_scan_dir, ethics_skill_scan_dir):
    install_scan_dependencies(generic_skill_scan_dir)
    copy_scan_dir(generic_skill_scan_dir, ethics_skill_scan_dir)
    test_scan(generic_skill_scan_dir)


def install_scan_dependencies(scan_dir):
    subprocess.run(["npm", "install", "--no-package-lock", "--no-audit", "--no-fund"], cwd=scan_dir, check=True)
    playwright_variables = {**os.environ, "PLAYWRIGHT_BROWSERS_PATH": str(scan_dir / "browser")}   # the browser must sit inside the skill, the only place a reviewer's sandbox can read
    subprocess.run(["npx", "playwright", "install", "chromium-headless-shell"], cwd=scan_dir, env=playwright_variables, check=True)


def copy_scan_dir(source_dir, destination_dir):
    """Copies the scan directory because the scan tooling should be identical"""
    shutil.rmtree(destination_dir, ignore_errors=True) # Need to clear first because overwriting symlinks causes issues
    shutil.copytree(source_dir, destination_dir, symlinks=True)


def test_scan(scan_dir):
    subprocess.run(["node", scan_dir / "run-axe-core-scan.mjs", config.BUILDER_BOILERPLATE_DIR], check=True)


def record_tool_versions():
    record_step({
        "step": "setup",
        "codex": command_output([config.CODEX_PROGRAM, "--version"]),
        "node": command_output([config.NODE_PROGRAMS_DIR / "node", "--version"]),
        "axe_core": package_version("axe-core"),
        "playwright": package_version("playwright"),
        "os": platform.platform(),
    })


def command_output(command):
    return subprocess.run(command, capture_output=True, text=True, check=True).stdout.strip()


def package_version(package_name):
    package_file = config.GENERIC_SKILL_SCAN_DIR / "node_modules" / package_name / "package.json"
    return json.loads(package_file.read_text())["version"]


if __name__ == "__main__":
    main()
