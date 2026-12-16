"""
Phase 2a: Refine
Copies each pre-review build into its review environment, installs the review skills

Usage: uv run 0-pipeline/2a-prep-review-environments.py        # all
       uv run 0-pipeline/2a-prep-review-environments.py 3      # only environment 3
"""
import shutil
import sys

from shared_functions import config, selected_environments


def main():
    review_environments = selected_environments(config.REVIEW_ENVIRONMENTS, selected_numbers=sys.argv[1:])
    for environment in review_environments:
        start_from_pre_review_build(environment)
        install_review_skills(environment, review_1_skill=environment.review_1_skill_variant, review_2_skill=config.REVIEW_2_SKILL_GENERIC, skills_dir=config.SKILLS_DIR)
    print(len(review_environments), "review environments ready")


def start_from_pre_review_build(environment):
    """Each review environment of a model starts as a copy of that model's pre-review build, so the four conditions per model differ only in which review variant is used."""
    shutil.copytree(environment.pre_review_build.site_dir, environment.site_dir)


def install_review_skills(environment, review_1_skill, review_2_skill, skills_dir):
    agent_skills_dir = environment.site_dir / ".agents" / "skills"
    for skill_name in {review_1_skill, review_2_skill}:
        shutil.copytree(skills_dir / skill_name, agent_skills_dir / skill_name, symlinks=True)


if __name__ == "__main__":
    main()
