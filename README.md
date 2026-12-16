
# AI Ethics Review Experiment Artifacts

This repository holds the experiment artifacts for "Do AI Coding Agent Teams Benefit From an Ethics Reviewer Agent?" by Cory Rahman, written for CS 691: Ethics and Equity in Software Engineering at George Mason University, Fall 2026.

## Contents

See [Index](./index.md).

## How to run

### Prerequisites

- macOS 27+ or Linux
- Codex CLI 0.169.0+
    - Requires a subscription or API connection to use
- Node 22+
- NPM 10+
- uv 0.13+
- Python 3.14+

### Setup

Modify any configurations as necessary in `0-inputs/config.py`.

Then, run:

```shell
uv run 0-pipeline/0-setup.py
```

### Phase 1: Build

```shell
uv run 0-pipeline/1-build-site.py
```

### Phase 2: Refine

```shell
uv run 0-pipeline/2a-prep-review-environments.py
uv run 0-pipeline/2b-review-1.py
uv run 0-pipeline/2c-review-2.py
```

### Phase 3: Assess

```shell
uv run 0-pipeline/3a-copy-project-dirs.py
uv run 0-pipeline/3b-make-blind-builds.py
# (Do Blind inspection by hand)
uv run 0-pipeline/3c-run-final-axe-core-scans.py
uv run 0-pipeline/3d-clean-logs.py
```

### Phase 4: Analyze

Compute the numbers reported in the paper from the run's saved results.

```shell
uv run 0-pipeline/4-paper-numbers.py
```

## Credits

- The ECCOLA card deck was created by Ville Vakkuri, Kai-Kristian Kemell, and Pekka Abrahamsson, https://doi.org/10.6084/m9.figshare.12136308.v2, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This repository contains the cards' text converted to Markdown with the wording unchanged
- Task 000082 and its test cases were created by WebGen-Bench (Lu et al., 2025, arXiv:2505.03733), dataset `luzimu/WebGen-Bench` on Hugging Face, MIT license

## License

The [MIT License](LICENSE) covers the repository's original code and skills. Third-party materials keep their own licenses, as listed in the credits.
