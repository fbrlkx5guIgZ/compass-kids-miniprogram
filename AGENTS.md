# Agent Guide

## Scope

This repository is a WeChat Mini Program. Keep changes small, preserve existing page and subpackage boundaries, and avoid changing production endpoints without explicit approval.

## Workspace and filesystem boundary

The canonical working copy is the repository directory under the current sandbox workspace. Do not create or modify project files, test files, SDKs, runtimes, caches, build outputs, helper scripts, or temporary directories outside the sandbox unless the user explicitly approves that exact path and purpose. System permission is not approval.

Do not create support SDK or runtime directories inside or outside the sandbox by default. Use an existing configured tool when possible. If a new dependency or runtime is required, stop and request approval before creating it.

Keep temporary files in the task-approved temporary directory, name them clearly, and remove them immediately after use. Never leave screenshots, logs, generated artifacts, or test files in the repository unless they are part of the requested deliverable.

The former external checkout is only a migration source. Do not continue development there after migration. Do not delete or alter the source checkout unless the user explicitly requests cleanup.

## Before editing

- Inspect `git status` and the relevant page/component files.
- Read the current page data flow before changing request or navigation behavior.
- Treat `project.private.config.json`, tokens, cookies, and local credentials as private.

Before making edits, write down the task scope and the expected verification. Decide whether the change requires a `README.md` update, a `CHANGELOG.md` entry, a version record, a preview, or a Git commit. Do not begin a second functional scope until the current scope has a recorded outcome.

## Verification

- Run `node --check` for changed JavaScript files.
- Run `git diff --check` before committing.
- For changed templates or styles, run the corresponding WeChat `compile_wxml` or `compile_wxss` check when available.
- After a functional change, send a development preview. Do not upload an experience version or publish production unless explicitly requested.

### DevTools evidence fallback

- If the WeChat CLI console or network reader returns empty, partial, stale, or contradictory evidence, use Computer Use to inspect the open Developer Tools Console/Network panels directly.
- Clear the relevant panel and reproduce once before concluding that no warning or error exists. Treat the visual panel as the source of truth for warnings that the CLI does not expose.

At the end of every change, complete this checklist:

- List the files and user-visible behavior changed.
- For UI work, list each changed UI element, the design rule or evidence used, and the native/custom component used.
- Run the relevant syntax, template, style, and whitespace checks.
- State whether the development preview succeeded, failed, or was blocked, including the reason.
- Update `CHANGELOG.md` before committing any functional change. Include backend dependencies and known limitations.
- Update `README.md` when project structure, commands, configuration, API contracts, workspace rules, or release workflow changes.
- Confirm `git status`, the exact commit(s), the remote comparison, and whether anything was pushed.

Do not report a task as complete while any applicable checklist item is unknown. If a check is blocked by the environment, record the blocker instead of silently skipping it.

## Change and release records

Every functional change must update `CHANGELOG.md` under `Unreleased` before it is committed. Update `README.md` when the developer workflow, project structure, API contract, configuration, or release process changes; routine bug fixes do not need a README edit.

Use this order:

1. Implement the smallest functional change.
2. Add a concise entry to `CHANGELOG.md` with the user-visible behavior and any backend dependency.
3. Run checks and send a development preview.
4. Commit the functional change with one Conventional Commit message.
5. If the change is approved for a release, choose the next version and move the relevant `Unreleased` entries into a dated version section.
6. Record the version, date, commit, preview/experience status, and known blockers in the release table.

Version numbers use `MAJOR.MINOR.PATCH`: MAJOR for incompatible product/API changes, MINOR for new compatible features, and PATCH for fixes. The WeChat upload version must match the release record. A development preview does not increment the release version.

Do not call a version released until the code is committed, checks pass, the requested preview or experience upload succeeds, and the release record is complete.

## Commit rules

### Commit cadence and reminders

The agent must actively track the current uncommitted scope and remind the user when a functional batch is ready to commit. A “functional batch” is one coherent user-visible feature or one complete behavior change that has passed its focused checks and preview; do not wait until the worktree becomes large.

- For a feature upgrade, UI behavior change, workflow change, or API-contract change: update `CHANGELOG.md`, run the relevant checks, send the development preview, then explicitly report “ready to commit” before starting an unrelated scope.
- For bug fixing, batch consecutive edits that address the same symptom, request path, or regression into one fix commit. Reproduce, repair, recheck, and preview the batch; do not create a commit for every small iteration.
- If a bug fix reveals a separate feature or design decision, stop at the verified fix boundary, report the separate scope, and ask whether to commit before continuing.
- When the user says “继续” after a completed batch, first check whether the previous batch is still uncommitted and remind them; do not silently accumulate unrelated changes.
- Before committing, show the proposed commit scope and files. Never commit unrelated existing work, secrets, private configuration, generated output, or unfinished experiments.
- If the user has not asked to push, commit locally only and report the remote comparison; never infer push permission from a request to commit.
- Before pushing, inspect the complete unpushed range and use the unpushed window to reorder, squash, split, amend, or otherwise rewrite local commits when that produces a clearer semantic history. Once commits have been pushed, do not rewrite or force-push them unless the user explicitly requests it.

The reminder is a checkpoint, not a demand for a commit: the user may intentionally keep a verified batch uncommitted while more related work is pending.

Use one functional topic per commit and Conventional Commit prefixes:

- `fix:` for user-visible bug fixes
- `feat:` for new user-visible behavior
- `refactor:` for behavior-preserving restructuring
- `docs:` for documentation only
- `chore:` for tooling or configuration

Do not mix unrelated UI cleanup, backend protocol changes, and business logic in one commit. Rewriting unpushed local history is allowed for semantic cleanup; do not rewrite pushed history or force-push unless the user explicitly requests it.

For each functional scope, use this order:

1. Record the scope and expected checks.
2. Make the smallest change.
3. Update the required documentation.
4. Run checks and send the requested development preview.
5. Commit the scope with one clear message.
6. Report the commit and remote status; push only when explicitly requested.

Environment migrations, workspace moves, and policy changes must be separate `chore:` or `docs:` commits before subsequent feature commits. Never hide a migration inside an unrelated feature commit.

## Backend boundaries

The mini program currently calls the Compass Kids API through `app.globalData.base`. New authentication behavior must document its required request fields and response status codes. The WeChat phone authorization `code` is one-time and must be exchanged server-side; never treat it as a phone number or persist it as a token.
