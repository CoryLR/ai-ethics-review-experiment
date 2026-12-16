"""
Phase 2b: Refine
Prompts the Builder agent to run its review skill variant (the independent variable)

Usage: uv run 0-pipeline/2b-review-1.py        # all in parallel
       uv run 0-pipeline/2b-review-1.py 3      # only environment 3
"""
import sys

from shared_functions import config, record_step, run_codex_command, run_in_parallel, selected_environments, step_session_id


def main():
    review_environments = selected_environments(config.REVIEW_ENVIRONMENTS, selected_numbers=sys.argv[1:])
    run_in_parallel(run_review_1, review_environments, review_1_prompt=config.REVIEW_1_PROMPT)


def run_review_1(environment, review_1_prompt):
    review_1 = run_codex_command(
        environment,
        step_name="review-1",
        command_file=config.REVIEW_1_COMMAND_FILE,
        prompt=review_1_prompt.format(review_1_skill_variant=environment.review_1_skill_variant),
        session_ids={"BUILD_SESSION_ID": build_session_id(environment)},
    )
    record_step(review_1)
    return review_1


def build_session_id(environment):
    """The Builder agent session is forked to maintain its build context going into the review"""
    return step_session_id(environment.pre_review_build_number, "build")


if __name__ == "__main__":
    main()
