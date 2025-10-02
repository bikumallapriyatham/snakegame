<!-- Copilot instructions for AI coding agents in this repository -->
# Repository orientation

This repository's top-level content is the folder `time shower/`. There are no existing agent guidance files (AGENT.md, AGENTS.md) or a README present in the workspace root. Use the notes below to orient changes and suggestions.

# What this project looks like (quick scan)

- Root folder: `time shower/` — treat this folder as the project root unless the user specifies another path.
- No package manifests, build scripts, or test runners were found in the workspace scan. Before making large changes, ask the user for the project language, build tool (e.g., npm/pnpm/yarn, pip, cargo), and the entrypoint file or command.

# How to be immediately productive (do this first)

1. Confirm project root and language. If uncertain, propose probing steps such as listing files in `time shower/` or opening likely entrypoints like `index.*`, `main.*`, `package.json`, or `pyproject.toml`.
2. If a `package.json`, `pyproject.toml`, or similar manifest exists, prefer using its scripts for builds/tests (do not assume defaults).
3. When editing, keep changes small and limited to a single concern. Open a PR-style patch with tests if adding functionality.

# Style and commit guidance

- Keep diffs focused: edit a single file per commit when feasible.
- Preserve existing naming and folder conventions inside `time shower/`.

# Patterns and checks for PRs

- If adding runtime code, include a minimal, runnable example or a one-line script in a `scripts/` or `examples/` folder (if none exist, ask where the user wants examples).
- Add or update lightweight tests in the project's standard test folder if one exists (e.g., `tests/`, `spec/`). If no test framework is present, ask the user whether to add one and which framework they prefer.

# Integration and external dependencies

- No external integration points were discoverable from the root scan. If your change integrates with external services (APIs, databases, CI), request credentials and CI config from the user before implementing.

# When to ask the user questions

- Always ask before: choosing a package manager, changing the project root, adding CI config, or creating new top-level directories.

# Examples (how to reference files)

- If asked to modify application logic, reference the exact file path inside `time shower/` (for example: `time shower/src/app.js`). If the file doesn't exist, show a short listing and ask which file to create or edit.

# Safety and limits

- Do not add secrets, credentials, or CI tokens to the repo. Flag any code that requires secrets and ask the user how to provide them securely.

# If you updated or created files

- After making edits, run the project's test/build scripts (if present) and report results. If none exist, run a smoke-check: a quick syntax/type check suited to the language (for example, `node -c file.js`, `python -m py_compile`, `rustc --crate-type lib`) and report back.

---
If this file is missing details (project language, build commands, main files), please tell me and I'll update these instructions and re-run a deeper scan of `time shower/` to extract patterns and concrete examples.
