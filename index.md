## Index

Experiment Pipeline
- `0-inputs/`: All inputs to the experiment pipeline
  - `config.py`: Configuration for the experiment pipeline
  - `webgen-bench-task-000082/`: The chosen coding agent prompt to "implement a food distribution website"
  - `builder-boilerplate/`: Near-empty boilerplate html, css, and js files
  - `skills/`: Agent skills, the independent variable of the experiment
    - `generic-subagent-review/`
    - `ethics-subagent-review/`
    - `generic-subagent-review-with-axe-core/`
    - `ethics-subagent-review-with-axe-core/`
- `0-pipeline/`: Scripts to execute the full experiment pipeline
- `3-axe-core-reports/`: Final axe-core accessibility reports 
- `3-blind-builds/`: Randomized builds for blind qualitative assessment
- `3-blind-inspection/`: Notes for blind qualitative assessment
- `3-builds-complete/`: 2 initial builds + 8 final builds after reviews
- `3-logs/`: Logs and records from the experiment pipeline run
- `4-analysis/`: Two tables written by hand after the builds were unblinded: `differences.csv` and `findings.csv`
