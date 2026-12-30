# Testing Kapso skills

Run `node --test` from the repository root with Node 20+ for offline package checks.

For behavioral checks, use Claude Code with plugin eval support. This command runs one pass against synthetic Project MCP responses. Model calls can incur charges. Reports stay local.

```sh
claude plugin eval . --ablation none --runs 1 --no-publish --allow-tools 'mcp__plugin_kapso_kapso__*'
```

For first-message and delivery cases only, add `--tag messaging` before `--allow-tools`. Use synthetic fixtures and keep real servers disabled.
