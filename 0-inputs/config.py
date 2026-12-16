"""
Configuration for the experiment pipeline
"""
import platform
from dataclasses import dataclass
from pathlib import Path

EXPERIMENT_DIR = Path(__file__).resolve().parent.parent

# Models
MODEL_IDS = {"terra": "gpt-6.1-terra", "sol": "gpt-6.1-sol"}
REASONING_EFFORT = "high"

# Prompts
BUILD_PROMPT = (EXPERIMENT_DIR / "0-inputs" / "webgen-bench-task-000082" / "instruction.txt").read_text().strip()
REVIEW_1_PROMPT = "Run the ${review_1_skill_variant} skill."
REVIEW_2_PROMPT = "Run the $generic-subagent-review skill."

# Skills
SKILLS_DIR = EXPERIMENT_DIR / "0-inputs" / "skills"
REVIEW_2_SKILL_GENERIC = "generic-subagent-review"
GENERIC_SKILL_SCAN_DIR = SKILLS_DIR / "generic-subagent-review-with-axe-core" / "axe-core-scan"
ETHICS_SKILL_SCAN_DIR = SKILLS_DIR / "ethics-subagent-review-with-axe-core" / "axe-core-scan"
AXE_CORE_SCAN_SCRIPT = GENERIC_SKILL_SCAN_DIR / "run-axe-core-scan.mjs"

# Workspaces
ISOLATED_RUN_DIR = Path("/Users/Shared/2026/projects-a") # Shared is used in order to help isolate the agent
TOOLS_DIR = Path("/Users/Shared/2026/tools")
LOGS_DIR = ISOLATED_RUN_DIR / "logs"
RUN_RECORD_LINES_FILE = LOGS_DIR / "run-record.jsonl"
CODEX_PROGRAM = TOOLS_DIR / "codex" / "bin" / "codex"
NODE_PROGRAMS_DIR = TOOLS_DIR / "node" / "bin"

# Operating system
SANDBOX_READABLE_DIRS = {
    "Darwin": ["/System", "/Library/Developer/CommandLineTools", "/opt/homebrew"],
    "Linux": [],
}[platform.system()]
AGENT_PROGRAM_DIRS = {
    "Darwin": ["/opt/homebrew/bin", "/Library/Developer/CommandLineTools/usr/bin", "/usr/bin", "/bin", "/usr/sbin", "/sbin"],
    "Linux": ["/usr/local/bin", "/usr/bin", "/bin"],
}[platform.system()]
SANDBOX_NETWORK_ENABLED = {"Darwin": False, "Linux": True}[platform.system()] # Helps when running in a linux container

# Inputs and results
BUILD_COMMAND_FILE = EXPERIMENT_DIR / "0-pipeline" / "codex-1-build-site.sh"
REVIEW_1_COMMAND_FILE = EXPERIMENT_DIR / "0-pipeline" / "codex-2b-ethical-or-generic-review.sh"
REVIEW_2_COMMAND_FILE = EXPERIMENT_DIR / "0-pipeline" / "codex-2c-generic-review.sh"
BUILDER_BOILERPLATE_DIR = EXPERIMENT_DIR / "0-inputs" / "builder-boilerplate"
BUILDS_COMPLETE_DIR = EXPERIMENT_DIR / "3-builds-complete"
BLIND_BUILDS_DIR = EXPERIMENT_DIR / "3-blind-builds"
AXE_CORE_REPORTS_DIR = EXPERIMENT_DIR / "3-axe-core-reports"
CLEANED_SESSION_LOGS_DIR = EXPERIMENT_DIR / "3-logs" / "codex-session-logs-cleaned"
BLIND_ENVIRONMENT_KEY_FILE = EXPERIMENT_DIR / "3-logs" / "blind-environment-key.json"
RUN_RECORD_FILE = EXPERIMENT_DIR / "3-logs" / "run-record.json"


# The ten environments
@dataclass(frozen=True)
class Environment:
    number: int
    model: str
    name: str
    pre_review_build_number: int | None = None
    review_1_skill_variant: str | None = None

    @property
    def is_pre_review_build(self):
        return self.pre_review_build_number is None

    @property
    def model_id(self):
        return MODEL_IDS[self.model]

    @property
    def pre_review_build(self):
        return ENVIRONMENTS[self.pre_review_build_number]

    @property
    def site_dir(self):
        return ISOLATED_RUN_DIR / f"site-{self.number}"

    @property
    def temp_dir(self):
        return ISOLATED_RUN_DIR / "tmp" / str(self.number)

    @property
    def has_axe_core_scan(self):
        return bool(self.review_1_skill_variant) and self.review_1_skill_variant.endswith("with-axe-core")


ENVIRONMENTS = [
    Environment(0, "terra", "0-terra-pre-review"),
    Environment(1, "terra", "1-terra-generic-review-no-axe-core", pre_review_build_number=0, review_1_skill_variant="generic-subagent-review"),
    Environment(2, "terra", "2-terra-ethics-review-no-axe-core", pre_review_build_number=0, review_1_skill_variant="ethics-subagent-review"),
    Environment(3, "terra", "3-terra-generic-review-with-axe-core", pre_review_build_number=0, review_1_skill_variant="generic-subagent-review-with-axe-core"),
    Environment(4, "terra", "4-terra-ethics-review-with-axe-core", pre_review_build_number=0, review_1_skill_variant="ethics-subagent-review-with-axe-core"),
    Environment(5, "sol", "5-sol-pre-review"),
    Environment(6, "sol", "6-sol-generic-review-no-axe-core", pre_review_build_number=5, review_1_skill_variant="generic-subagent-review"),
    Environment(7, "sol", "7-sol-ethics-review-no-axe-core", pre_review_build_number=5, review_1_skill_variant="ethics-subagent-review"),
    Environment(8, "sol", "8-sol-generic-review-with-axe-core", pre_review_build_number=5, review_1_skill_variant="generic-subagent-review-with-axe-core"),
    Environment(9, "sol", "9-sol-ethics-review-with-axe-core", pre_review_build_number=5, review_1_skill_variant="ethics-subagent-review-with-axe-core"),
]
PRE_REVIEW_BUILD_ENVIRONMENTS = [environment for environment in ENVIRONMENTS if environment.is_pre_review_build]
REVIEW_ENVIRONMENTS = [environment for environment in ENVIRONMENTS if not environment.is_pre_review_build]
