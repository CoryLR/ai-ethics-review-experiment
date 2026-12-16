"""
Phase 3c: Assess
Scans every build with axe-core and saves the accessibility reports, use after blind inspection

Usage: uv run 0-pipeline/3c-run-final-axe-core-scans.py
"""
import json
import subprocess

from shared_functions import config, completed_builds


def main():
    builds = completed_builds(config.BUILDS_COMPLETE_DIR)
    reports = {build.name: scan_build(build, scan_script=config.AXE_CORE_SCAN_SCRIPT, reports_dir=config.AXE_CORE_REPORTS_DIR) for build in builds}
    print_wcag_violations(reports)


def scan_build(build, scan_script, reports_dir):
    """Uses the same scan script that the Reviewer agents did for consistent measure"""
    report_file = reports_dir / f"{build.name}.json"
    subprocess.run(["node", scan_script, build, report_file], check=True, stdout=subprocess.DEVNULL)
    return json.loads(report_file.read_text())


def print_wcag_violations(reports):
    print("WCAG 2 A/AA violations on index.html as it is on initial load")
    for build_name, report in reports.items():
        first_page_state = report["states"][0] # index.html as it is on initial load
        wcag_violations = first_page_state["primary"] # Reports call WCAG 2 A/AA violations "primary"
        print(f"{wcag_violations['rules']:>3} {wcag_violations['nodes']:>4}  {build_name}")


if __name__ == "__main__":
    main()
