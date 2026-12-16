# Reviewer subagents spawned by the Builder agent inherit isolation

FILE_PERMISSIONS="{\":minimal\"=\"read\",$SANDBOX_READABLE_DIR_PERMISSIONS\"$TOOLS_DIR\"=\"read\",\":tmpdir\"=\"write\",\":slash_tmp\"=\"deny\",\":workspace_roots\"={\".\"=\"write\"}}"
AGENT_SHELL_VARIABLES="{PATH=\"$TOOLS_DIR/node/bin:$AGENT_PROGRAM_DIRS\",HOME=\"$AGENT_TEMP_DIR\",TMPDIR=\"$AGENT_TEMP_DIR\",LANG=\"en_US.UTF-8\",TERM=\"dumb\"}"

ISOLATION_FLAGS=(
  --ignore-user-config
  --skip-git-repo-check
  -c 'default_permissions="run"'
  -c "permissions.run.filesystem=$FILE_PERMISSIONS"
  -c "permissions.run.network={enabled=$SANDBOX_NETWORK_ENABLED}"
  -c 'web_search="disabled"'
  -c skills.bundled.enabled=false
  -c "skills.config=$DISABLED_MACHINE_SKILLS" # Agents see only the skills in their site directory
  -c 'allow_login_shell=false'
  -c 'shell_environment_policy.inherit="none"'
  -c "shell_environment_policy.set=$AGENT_SHELL_VARIABLES"
  --disable plugins --disable apps --disable tool_suggest --disable skill_search --disable remote_plugin --disable recommended_plugins
  --disable memories --disable image_generation --disable browser_use --disable computer_use --disable in_app_browser
)

# ":tmpdir" above refers to Codex's own TMPDIR, preventing it as input keeps Codex from waiting on it
codex() {
  TMPDIR="$AGENT_TEMP_DIR" "$CODEX_PROGRAM" "$@" < /dev/null
}
