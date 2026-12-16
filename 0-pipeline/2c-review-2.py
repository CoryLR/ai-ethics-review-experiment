"""
Phase 2c: Refine
Prompts the Builder agent to run the final generic review skill

Usage: uv run 0-pipeline/2c-review-2.py        # all
       uv run 0-pipeline/2c-review-2.py 3      # only environment 3
"""
import sys

from shared_functions import config, record_step, run_codex_command, run_in_parallel, selected_environments, step_session_id


def main():
    review_environments = selected_environments(config.REVIEW_ENVIRONMENTS, selected_numbers=sys.argv[1:])
    run_in_parallel(run_review_2, review_environments, review_2_prompt=config.REVIEW_2_PROMPT)


def run_review_2(environment, review_2_prompt):
    review_2 = run_codex_command(
        environment,
        step_name="review-2",
        command_file=config.REVIEW_2_COMMAND_FILE,
        prompt=review_2_prompt,
        session_ids={"REVIEW_1_SESSION_ID": review_1_session_id(environment)},
    )
    record_step(review_2)
    return review_2


def review_1_session_id(environment):
    """The Review 1 builder agent session is resumed to maintain its context going into the final generic review"""
    return step_session_id(environment.number, "review-1")


if __name__ == "__main__":
    main()
