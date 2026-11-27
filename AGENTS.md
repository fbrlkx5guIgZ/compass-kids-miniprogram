# Agent Guide

## Scope

This repository is a WeChat Mini Program. Keep changes small, preserve existing page and subpackage boundaries, and avoid changing production endpoints without explicit approval.

## Before editing

- Inspect `git status` and the relevant page/component files.
- Read the current page data flow before changing request or navigation behavior.
- Treat `project.private.config.json`, tokens, cookies, and local credentials as private.

## Verification

- Run `node --check` for changed JavaScript files.
- Run `git diff --check` before committing.
- For changed templates or styles, run the corresponding WeChat `compile_wxml` or `compile_wxss` check when available.
- After a functional change, send a development preview. Do not upload an experience version or publish production unless explicitly requested.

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

Use one functional topic per commit and Conventional Commit prefixes:

- `fix:` for user-visible bug fixes
- `feat:` for new user-visible behavior
- `refactor:` for behavior-preserving restructuring
- `docs:` for documentation only
- `chore:` for tooling or configuration

Do not mix unrelated UI cleanup, backend protocol changes, and business logic in one commit. Do not rewrite history or force-push.

## Backend boundaries

The mini program currently calls the Compass Kids API through `app.globalData.base`. New authentication behavior must document its required request fields and response status codes. The WeChat phone authorization `code` is one-time and must be exchanged server-side; never treat it as a phone number or persist it as a token.
