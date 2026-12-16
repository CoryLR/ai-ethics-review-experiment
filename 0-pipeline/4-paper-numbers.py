"""
Phase 4: Analyze
Computes the results of the experiment from the saved outputs of the pipeline run

Usage: uv run 0-pipeline/4-paper-numbers.py

Reads what the pipeline saved (3-axe-core-reports, 3-blind-inspection, 3-logs) and two tables written by hand
after the builds were unblinded (4-analysis):
    differences.csv           The differences noted in the blind inspection, and which builds have the better side of each
    findings.csv              The findings the Reviewers raised, read from the session logs

The output follows the pipeline: inputs, phase 2 (refine), phase 3 (assess), then the whole run.
"""
import csv
import json
import re
import sys
from collections import Counter
from dataclasses import dataclass

from shared_functions import config

ANALYSIS_DIR = config.EXPERIMENT_DIR / "4-analysis"
BLIND_INSPECTION_FILE = config.EXPERIMENT_DIR / "3-blind-inspection" / "blind-inspection.md"
ECCOLA_CARD_DECK_FILE = config.SKILLS_DIR / "ethics-subagent-review" / "eccola-card-deck.md"

SITE_NAMES = {"terra": "GoodBasket", "sol": "KindTable"}   # The name each model gave the site it built
CONDITIONS = ["Pre-review", "Generic", "Ethics", "Generic + scan", "Ethics + scan"]
GROUPS = ["pre-review", "generic-reviewed", "ethics-reviewed"]   # A reviewed build is grouped by its first Reviewer
ECCOLA_THEMES = ["Analyze", "Transparency", "Data", "Agency & Oversight", "Safety & Security", "Fairness", "Wellbeing", "Accountability"]
ACCESSIBILITY_THEME = "Fairness"   # Every difference filed under Fairness is about accessibility
TEST_ANSWER_SCORES = {"NO": 0, "PARTIAL": 1, "YES": 2}

# OpenAI's list prices in US dollars per 1 million tokens (Standard tier, requests of up to 272K input tokens),
# read on 2026-12-06 from https://developers.openai.com/api/docs/pricing
API_PRICES = {
    "gpt-6.1-terra": {"input": 1.00, "cached_input": 0.05, "output": 5.00},
    "gpt-6.1-sol": {"input": 2.00, "cached_input": 0.10, "output": 10.00},
}


def main():
    builds = load_builds()
    differences = read_table("differences.csv")
    findings = read_table("findings.csv")
    run_record = json.loads(config.RUN_RECORD_FILE.read_text())
    inspection = read_blind_inspection(builds)
    notes = notes_from_differences(differences, builds)
    check_notes_match_inspection(notes, inspection, builds)

    print("Experiment results, computed from the saved outputs of the pipeline run")
    report_inputs(builds, run_record)
    report_reviews(builds, run_record, findings)
    report_review_time_and_cost(builds, run_record)
    report_accessibility_scan(builds)
    report_blind_inspection(notes, differences, builds)
    report_accessibility_differences(notes, differences)
    report_test_cases(inspection, builds)
    report_whole_run(builds, run_record)


# The ten builds

@dataclass(frozen=True)
class Build:
    environment: config.Environment
    blind_number: int   # The number of its folder in 3-blind-builds

    @property
    def site(self):
        return SITE_NAMES[self.environment.model]

    @property
    def is_reviewed(self):
        return not self.environment.is_pre_review_build

    @property
    def reviewer(self):
        """The kind of Reviewer in its first review; the second review is Generic in every environment"""
        return "Ethics" if self.environment.review_1_skill_variant.startswith("ethics") else "Generic"

    @property
    def has_scan(self):
        return self.environment.has_axe_core_scan

    @property
    def condition(self):
        if not self.is_reviewed:
            return "Pre-review"
        return self.reviewer + (" + scan" if self.has_scan else "")

    @property
    def group(self):
        if not self.is_reviewed:
            return "pre-review"
        return "ethics-reviewed" if self.reviewer == "Ethics" else "generic-reviewed"

    @property
    def label(self):
        return f"{self.site} {self.condition}"


def load_builds():
    blind_key = json.loads(config.BLIND_ENVIRONMENT_KEY_FILE.read_text())   # Blind folder name -> environment name
    blind_numbers = {environment_name: int(folder.rsplit("-", 1)[1]) for folder, environment_name in blind_key.items()}
    return [Build(environment, blind_numbers[environment.name]) for environment in config.ENVIRONMENTS]


def find_build(builds, site, condition):
    return next(build for build in builds if build.site == site and build.condition == condition)


def read_table(file_name):
    with open(ANALYSIS_DIR / file_name, newline="") as table:
        return list(csv.DictReader(table))


# The blind inspection

@dataclass
class Note:
    difference: dict   # A row of differences.csv
    build: Build
    kind: str          # "improvement" or "defect"

    @property
    def is_accessibility(self):
        return self.difference["theme"] == ACCESSIBILITY_THEME


def read_blind_inspection(builds):
    """Returns each build's test case answers and its number of notes under each theme, as written during the blind inspection"""
    text = BLIND_INSPECTION_FILE.read_text()
    inspection = {}
    for build in builds:
        section = re.search(rf"^## build-artifact-{build.blind_number}\n(.*?)(?=^## |\Z)", text, re.MULTILINE | re.DOTALL).group(1)
        notes_per_theme = Counter()
        theme = None
        for line in section.splitlines():
            theme_line = re.match(r"- (.+?):\s*$", line)
            if theme_line and theme_line.group(1) in ECCOLA_THEMES:
                theme = theme_line.group(1)
            elif theme and line.startswith("    - "):   # One note
                notes_per_theme[theme] += 1
        inspection[build] = {
            "test_answers": re.findall(r"^\d\. (YES|PARTIAL|NO)\s*$", section, re.MULTILINE),
            "notes_per_theme": notes_per_theme,
        }
    return inspection


def has_better_side(build, difference):
    return build.site == difference["site"] and build.condition in difference["builds_with_better_side"].split("; ")


def notes_from_differences(differences, builds):
    """
    Applies the note rule of the inspection: a difference is written as a note on each build in the smaller of its two
    groups, the builds with the better side or the builds with the worse side. A note on a build with the better side
    is an improvement, and a note on a build with the worse side is a defect. Each site has five builds, so no ties.
    """
    notes = []
    for difference in differences:
        site_builds = [build for build in builds if build.site == difference["site"]]
        better = [build for build in site_builds if has_better_side(build, difference)]
        worse = [build for build in site_builds if not has_better_side(build, difference)]
        if len(better) < len(worse):
            notes += [Note(difference, build, "improvement") for build in better]
        else:
            notes += [Note(difference, build, "defect") for build in worse]
    return notes


def select(notes, kind=None, group=None, site=None, condition=None, accessibility=None):
    """The notes that match every property given; a property left as None is not checked"""
    return [
        note for note in notes
        if kind in (None, note.kind)
        and group in (None, note.build.group)
        and site in (None, note.build.site)
        and condition in (None, note.build.condition)
        and accessibility in (None, note.is_accessibility)
    ]


# Printing

def heading(title):
    print(f"\n\n{title}\n{'=' * len(title)}")


def subheading(title):
    print(f"\n{title}")


def line(description, value):
    shown = f"{value:,}" if isinstance(value, int) else str(value)
    print(f"  {description + ':':<62} {shown}")


def table(headers, rows):
    """Prints rows under headers, the first column left-aligned and the others right-aligned"""
    rows = [[str(cell) for cell in row] for row in rows]
    widths = [max(len(headers[column]), *(len(row[column]) for row in rows)) for column in range(len(headers))]
    for row in [headers] + rows:
        cells = [row[0].ljust(widths[0])] + [cell.rjust(width) for cell, width in zip(row[1:], widths[1:])]
        print("  " + "   ".join(cells).rstrip())


# Inputs

def report_inputs(builds, run_record):
    heading("Inputs")
    deck = ECCOLA_CARD_DECK_FILE.read_text()
    cards = len(re.findall(r"^## #\d+ ", deck, re.MULTILINE))
    themes = len(set(re.findall(r"^- Theme: (.+)$", deck, re.MULTILINE)))
    line("ECCOLA cards given to the Ethics Reviewer", f"{cards} cards in {themes} themes")
    line("Models", ", ".join(f"{config.MODEL_IDS[model]} ({site})" for model, site in SITE_NAMES.items()))
    line("Review conditions", ", ".join(CONDITIONS[1:]))
    line("Environments (one build each)", f"{len(builds)}: {sum(not build.is_reviewed for build in builds)} pre-review, {sum(build.is_reviewed for build in builds)} reviewed")
    line("Environments that ran with no problem", sum(record["valid"] for record in run_record["environments"]))


# Phase 2: Refine

def steps_of(build, run_record):
    return next(record["steps"] for record in run_record["environments"] if record["environment"] == build.environment.name)


def report_reviews(builds, run_record, findings):
    heading("Phase 2: Refine")
    reviewed = [build for build in builds if build.is_reviewed]
    line("Reviews run (first and second, per reviewed build)", sum(len(steps_of(build, run_record)) for build in reviewed))
    ran_scan = [build for build in reviewed if steps_of(build, run_record)[0]["reviewers"][0]["ran_axe_core_scan"]]
    line("First Reviewers that ran the axe-core scan", f"{len(ran_scan)} (the {sum(build.has_scan for build in ran_scan)} given a with-scan skill)")

    subheading("Findings the Reviewers raised, and what the Builder did with them")
    responses = ["fixed", "partly fixed"]
    other_responses = sorted({finding["builder_response"] for finding in findings} - set(responses))
    rows = []
    for name, review in (("First review", "1"), ("Second review", "2"), ("Both", None)):
        raised = [finding for finding in findings if review in (None, finding["review"])]
        counts = Counter(finding["builder_response"] for finding in raised)
        rows.append([name, len(raised)] + [counts[response] for response in responses + other_responses])
    table(["", "findings"] + responses + other_responses, rows)

    subheading("First review findings by type of Reviewer (4 reviews each)")
    rows = []
    for reviewer in ("Generic", "Ethics"):
        raised = [finding for finding in findings if finding["review"] == "1" and finding["condition"].startswith(reviewer)]
        per_theme = Counter("accessibility" if finding["theme"] == ACCESSIBILITY_THEME else "another ECCOLA theme" if finding["theme"] in ECCOLA_THEMES else "no ECCOLA theme" for finding in raised)
        rows.append([reviewer, len(raised), per_theme["accessibility"], per_theme["another ECCOLA theme"], per_theme["no ECCOLA theme"]])
    table(["", "findings", "accessibility", "another ECCOLA theme", "no ECCOLA theme"], rows)


def billable(usage):
    """Splits a token record of Codex into the three amounts OpenAI prices: fresh input, cached input, and output (which includes reasoning)"""
    return Counter({
        "input": usage["input_tokens"] - usage["cached_input_tokens"],
        "cached_input": usage["cached_input_tokens"],
        "output": usage["output_tokens"],
    })


def tokens_by_step(build, builds, run_record):
    """
    Returns {step name: tokens} for one build's environment, the Builder's tokens plus its Reviewer's.
    The run record holds a Builder conversation's running total at the end of each step, so the tokens of one step are
    the rise since the step before. A review environment's Builder is a fork of its pre-review build's Builder and starts
    from that build's total. Each Reviewer is a conversation of its own, with a total of its own.
    """
    builder_total_before = Counter()
    if build.is_reviewed:
        pre_review_build = find_build(builds, build.site, "Pre-review")
        builder_total_before = billable(steps_of(pre_review_build, run_record)[0]["usage"])
    tokens = {}
    for step in steps_of(build, run_record):
        builder_total = billable(step["usage"])
        reviewers = sum((billable(reviewer["tokens"]) for reviewer in step.get("reviewers", [])), Counter())
        tokens[step["step"]] = (builder_total - builder_total_before) + reviewers
        builder_total_before = builder_total
    return tokens


def dollars(tokens, model_id):
    return sum(tokens[kind] * price for kind, price in API_PRICES[model_id].items()) / 1_000_000


def costs_by_step(builds, run_record):
    """Returns ({(build, step name): dollars}, all tokens of the run)"""
    cost = {}
    all_tokens = Counter()
    for build in builds:
        for step_name, tokens in tokens_by_step(build, builds, run_record).items():
            cost[(build, step_name)] = dollars(tokens, build.environment.model_id)
            all_tokens += tokens
    return cost, all_tokens


def report_review_time_and_cost(builds, run_record):
    subheading("Time of the first review step: the first review plus the Builder's fixes, in seconds")
    seconds = {build: steps_of(build, run_record)[0]["seconds"] for build in builds if build.is_reviewed}
    rows, added, ratios = [], [], []
    for site in SITE_NAMES.values():
        for scan in ("", " + scan"):
            generic, ethics = seconds[find_build(builds, site, "Generic" + scan)], seconds[find_build(builds, site, "Ethics" + scan)]
            added.append(ethics - generic)
            ratios.append(ethics / generic)
            rows.append([site, "yes" if scan else "no", generic, ethics, f"+{ethics - generic}", f"{ethics / generic:.1f}"])
    table(["site", "scan", "Generic", "Ethics", "added", "times as long"], rows)
    line("Added time with the Ethics Reviewer", f"{min(added)} seconds to {max(added)} seconds ({max(added) / 60:.1f} minutes)")
    line("Times as long with the Ethics Reviewer", f"{min(ratios):.1f} to {max(ratios):.1f}")

    subheading("Cost of the first review step at API list prices, average of the two builds per type of Reviewer")
    cost, _ = costs_by_step(builds, run_record)
    rows = []
    for model, site in SITE_NAMES.items():
        averages = []
        for reviewer in ("Generic", "Ethics"):
            pair = [cost[(build, "review-1")] for build in builds if build.site == site and build.is_reviewed and build.reviewer == reviewer]
            averages.append(f"${sum(pair) / len(pair):.2f}")
        rows.append([f"{config.MODEL_IDS[model]} ({site})"] + averages)
    table(["model", "Generic", "Ethics"], rows)


# Phase 3: Assess

def report_accessibility_scan(builds):
    heading("Phase 3: Assess")
    subheading("Accessibility scan (axe-core): page elements with a confirmed WCAG 2 A or AA failure on initial load")
    failures = {}             # Build -> number of failing elements
    failures_by_rule = {}     # Build -> {rule id: failing elements}
    for build in builds:
        report_file = config.AXE_CORE_REPORTS_DIR / f"{build.environment.name}.json"
        first_page_state = json.loads(report_file.read_text())["states"][0]   # index.html as it is on initial load
        wcag_violations = first_page_state["primary"]                          # Reports call WCAG 2 A/AA violations "primary"
        failures[build] = wcag_violations["nodes"]
        failures_by_rule[build] = {rule["id"]: rule["nodes"] for rule in wcag_violations["items"]}
    table(["site"] + CONDITIONS, [[site] + [failures[find_build(builds, site, condition)] for condition in CONDITIONS] for site in SITE_NAMES.values()])

    subheading("The same failures by axe-core rule")
    rules = sorted({rule for by_rule in failures_by_rule.values() for rule in by_rule})
    rows = [[f"{site}: {rule}"] + [failures_by_rule[find_build(builds, site, condition)].get(rule, 0) for condition in CONDITIONS] for site in SITE_NAMES.values() for rule in rules]
    table(["site and rule"] + CONDITIONS, rows)
    line("Failures across all builds", sum(failures.values()))
    for scan, name in ((True, "with the scan"), (False, "without the scan")):
        group = [build for build in builds if build.is_reviewed and build.has_scan == scan]
        line(f"Reviewed {name}, ended with no failure", f"{sum(failures[build] == 0 for build in group)} of {len(group)}")


def check_notes_match_inspection(notes, inspection, builds):
    """The notes worked out from differences.csv must match what the inspector wrote, for every build and theme"""
    for build in builds:
        worked_out = Counter(note.difference["theme"] for note in notes if note.build == build)
        if worked_out != inspection[build]["notes_per_theme"]:
            sys.exit(f"differences.csv does not match the blind inspection for {build.label}: {dict(worked_out)} against {dict(inspection[build]['notes_per_theme'])}")


def report_blind_inspection(notes, differences, builds):
    subheading("Blind inspection: differences between a site's five builds, and the notes written for them")
    notes_per_difference = Counter(Counter(note.difference["id"] for note in notes).values())
    line("Differences", f"{len(differences)} ({', '.join(str(sum(difference['site'] == site for difference in differences)) + ' ' + site for site in SITE_NAMES.values())})")
    line("Differences noted on 1 build, on 2 builds", f"{notes_per_difference[1]}, {notes_per_difference[2]}")
    improvements, defects = select(notes, kind="improvement"), select(notes, kind="defect")
    line("Notes (one per build that stands apart)", f"{len(notes)}: {len(improvements)} improvements, {len(defects)} defects")

    subheading("Notes by condition (two builds each, one per site)")
    table(["condition", "improvements", "defects"], [[condition, len(select(improvements, condition=condition)), len(select(defects, condition=condition))] for condition in CONDITIONS])

    themes_with_notes = [theme for theme in ECCOLA_THEMES if any(note.difference["theme"] == theme for note in notes)]
    for kind, of_kind in (("Improvements", improvements), ("Defects", defects)):
        subheading(f"{kind} by ECCOLA theme and condition")
        rows = [[theme] + [sum(note.difference["theme"] == theme for note in select(of_kind, condition=condition)) for condition in CONDITIONS] for theme in themes_with_notes]
        table(["theme"] + CONDITIONS, rows)
    line("Themes with no note", ", ".join(theme for theme in ECCOLA_THEMES if theme not in themes_with_notes))

    subheading("Improvements on each build: all themes (beyond accessibility)")
    rows = []
    for site in SITE_NAMES.values():
        cells = [f"{len(select(improvements, site=site, condition=condition))} ({len(select(improvements, site=site, condition=condition, accessibility=False))})" for condition in CONDITIONS]
        rows.append([site] + cells)
    table(["site"] + CONDITIONS, rows)
    most = max(builds, key=lambda build: len(select(improvements, site=build.site, condition=build.condition)))
    line("Build with the most improvements", f"{most.label}, {len(select(improvements, site=most.site, condition=most.condition))} of {len(improvements)}")

    subheading("Notes by the type of the first Reviewer (4 reviewed builds each; 2 pre-review builds)")
    rows = [
        ["improvements, all themes"] + [len(select(improvements, group=group)) for group in GROUPS],
        ["improvements, accessibility"] + [len(select(improvements, group=group, accessibility=True)) for group in GROUPS],
        ["improvements, beyond accessibility"] + [len(select(improvements, group=group, accessibility=False)) for group in GROUPS],
        ["defects, all themes"] + [len(select(defects, group=group)) for group in GROUPS],
        ["defects, accessibility"] + [len(select(defects, group=group, accessibility=True)) for group in GROUPS],
        ["defects, beyond accessibility"] + [len(select(defects, group=group, accessibility=False)) for group in GROUPS],
    ]
    table([""] + GROUPS, rows)

    subheading("Improvements beyond accessibility by ECCOLA theme")
    other_themes = [theme for theme in themes_with_notes if theme != ACCESSIBILITY_THEME]
    rows = [[theme] + [sum(note.difference["theme"] == theme for note in select(improvements, group=group)) for group in GROUPS[1:]] for theme in other_themes]
    table(["theme"] + GROUPS[1:], rows)
    for group in GROUPS[1:]:
        improved = {note.difference["theme"] for note in select(improvements, group=group)}
        line(f"Themes with an improvement on {group} builds", f"{len(improved)} of {len(ECCOLA_THEMES)} ({len(improved - {ACCESSIBILITY_THEME})} beyond accessibility)")


def report_accessibility_differences(notes, differences):
    subheading("Blind inspection: accessibility (the Fairness theme) against the accessibility scan")
    accessibility = [difference for difference in differences if difference["theme"] == ACCESSIBILITY_THEME]
    line("Accessibility differences", len(accessibility))
    line("Of them, not reported by the axe-core scan", sum(difference["reported_by_scan"] == "no" for difference in accessibility))
    beyond_the_scan = [note for note in select(notes, kind="improvement", accessibility=True) if note.difference["reported_by_scan"] == "no"]
    about_focus = [note for note in beyond_the_scan if "focus" in note.difference["better_side_is"].lower()]
    rows = [[site] + [len(select(beyond_the_scan, site=site, group=group)) for group in GROUPS[1:]] for site in SITE_NAMES.values()]
    rows.append(["Both sites"] + [len(select(beyond_the_scan, group=group)) for group in GROUPS[1:]])
    rows.append(["Of them, about keyboard focus"] + [len(select(about_focus, group=group)) for group in GROUPS[1:]])
    print("  Accessibility improvements the scan did not report:")
    table(["site"] + GROUPS[1:], rows)


def report_test_cases(inspection, builds):
    subheading("WebGen-Bench test cases, answered Yes, Partial, or No for each build in the blind inspection")
    changes = Counter()   # (group, "better" or "same" or "worse") -> number of answers
    for build in builds:
        if not build.is_reviewed:
            continue
        pre_review_answers = inspection[find_build(builds, build.site, "Pre-review")]["test_answers"]
        for answer, pre_review_answer in zip(inspection[build]["test_answers"], pre_review_answers, strict=True):
            change = TEST_ANSWER_SCORES[answer] - TEST_ANSWER_SCORES[pre_review_answer]
            changes[(build.group, "better" if change > 0 else "worse" if change < 0 else "same")] += 1
    line("Test cases per build", len(inspection[builds[0]]["test_answers"]))
    line("Answers on reviewed builds", sum(changes.values()))
    print("  Compared with the answer on the site's pre-review build:")
    table(["", "better", "same", "worse"], [[group] + [changes[(group, change)] for change in ("better", "same", "worse")] for group in GROUPS[1:]])


# The whole run

def report_whole_run(builds, run_record):
    heading("The whole run")
    started = min(step["started"] for build in builds for step in steps_of(build, run_record))
    ended = max(step["started"] + step["seconds"] for build in builds for step in steps_of(build, run_record))
    line("Minutes, start of the first build to end of the last review", round((ended - started) / 60))

    cost, all_tokens = costs_by_step(builds, run_record)
    input_tokens = all_tokens["input"] + all_tokens["cached_input"]
    line("Tokens, Builders and Reviewers", f"{sum(all_tokens.values()) / 1_000_000:.1f} million")
    line("Share of input tokens read from cache", f"{all_tokens['cached_input'] / input_tokens:.0%}")

    subheading("API list prices in US dollars per 1 million tokens")
    table(["model", "input", "cached input", "output"], [[model_id] + [f"{prices[kind]:.2f}" for kind in ("input", "cached_input", "output")] for model_id, prices in API_PRICES.items()])

    subheading("Cost at API list prices")
    rows = [[f"{config.MODEL_IDS[model]} ({site})", f"${sum(amount for (build, _), amount in cost.items() if build.site == site):.2f}"] for model, site in SITE_NAMES.items()]
    rows += [[name, f"${sum(amount for (_, step), amount in cost.items() if step == step_name):.2f}"] for step_name, name in (("build", "the 2 builds"), ("review-1", "the 8 first review steps"), ("review-2", "the 8 second review steps"))]
    rows.append(["the whole run", f"${sum(cost.values()):.2f}"])
    table(["", "cost"], rows)


if __name__ == "__main__":
    main()
