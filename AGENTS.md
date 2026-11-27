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
