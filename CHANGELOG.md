# Changelog

版本格式为 `MAJOR.MINOR.PATCH`。开发预览不代表正式发布；只有完成检查、提交、上传状态和阻塞项记录后，版本才算发布。

## Unreleased

### Workflow

- Strengthened `AGENTS.md` with mandatory scope, UI evidence, verification, documentation, preview, commit, and remote-status checklists.

### Workspace

- Moved the active working copy into the sandbox at `C:\mnt\app\compass-kids\projects\chidren-edu-miniprogram`.
- Preserved Git history and the `github.fork` remote while excluding private configuration, dependency caches, editor files, and build artifacts.
- Added a sandbox boundary rule: external project files, SDKs, runtimes, test fixtures, and temporary directories require explicit approval.

### UI foundation

- Added shared page, card, field, and primary-button styles.
- Unified the login and registration pages around the shared light background, spacing, typography, and control shapes.
- Reduced registration field actions to compact secondary buttons and aligned password-reset actions with the shared button hierarchy.
- Replaced the login registration box with a lightweight link-style action and marked development-only unfinished registration actions as unavailable.
- Unified the profile and basic-information pages with the shared card, field, secondary-action, and danger-action styles without changing their data or navigation behavior.
- Unified the lesson list header, search field, course cards, status labels, and date selector with the shared blue UI baseline without changing lesson filtering or loading behavior.
- Redesigned the reused student-input modal with a titled card, full-width field, and explicit cancel/confirm actions; deletion confirmation uses the danger style.
- Tuned recordbook playback and recording controls to a compact shared-blue scale while keeping the recording notice above the reading content.
- Enlarged child-facing recording and playback touch targets on both recordbook and part30 controls; recording uses a warm orange state while playback remains blue.
- Unified the actual recorder component, recordbook controls, and vocabulary-listening playback button with large centered touch targets and consistent state colors.
- Corrected icon/text centering in recordbook controls and isolated the vocabulary-listening avatar inside the enlarged playback button.
- Replaced the vocabulary-listening speaker asset with the existing circular resource so no square background appears beside the avatar.
- Cropped the speaker image to a circular rendering boundary so its source canvas cannot show white corners.
- Switched paused and stopped vocabulary-listening states to a static speaker image so the playback GIF no longer continues animating after pause.
- Fixed the learning report request to send the stored login token string instead of reading a nonexistent `userid` property.
- Added a single authentication-token API for normalization, persistence, clearing, and request injection; legacy object-shaped token storage is read compatibly while active login/report/logout flows use the normalized string.
- Fixed successful registration to persist the returned user token through the unified authentication API; retained `zread_userid` as a separate learning-user identifier.
- Removed legacy `session` storage writes from registration and profile updates; `zread_userid` remains only for learning-content identity.
- Removed the remaining orphaned authenticator `session` write; all active and legacy auth entry points now persist through the token API.
- Fixed the learning-report entry to use the normalized auth token instead of removed session profile fields, and added safe pagination/list defaults for empty API responses.
- Reduced student-input modal action buttons to a compact height and width so they no longer dominate the dialog.

### Authentication

- Login accepts the same text account format used by registration.
- Added empty-field validation, network feedback, and duplicate-submit protection.
- Separated registration and password reset pages.
- Removed legacy WeChat login and WeChat binding UI.
- Replaced SMS-code reset UI with WeChat phone-number authorization; backend support for `phoneCode` is still required.

### Lessons

- Added lazy-loaded lesson deduplication and stale-request protection.
- Added local filtering over already loaded lessons while continuing lazy loading when no match is visible.
- Normalized lesson dates and completion/star display.
- Added administrator access to locked lesson stages.
- Aligned the scroll-to-top target with the fixed header and search-card shadow.

### Recording

- Playback and recording are mutually exclusive.
- Added recording state events and a recording notice overlay.
- Prevented playback actions while recording.

### Profile and administration

- Corrected profile data and address display fallbacks.
- Hid unfinished student-management controls outside development builds.
- Added guarded student lookup and deletion behavior for the admin flow.

### Known follow-up

- The backend must exchange the WeChat phone authorization code before password reset can work in production.
- Authentication response validation and password policy still need a backend-aligned pass.
- The UI is being migrated toward a shared design system; existing learning pages still contain legacy styles.

## Release records

| Version | Date | Commit | Preview | Experience | Production | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 2.11 | 线上基线 | `origin/main` before local reconstruction | N/A | N/A | Existing online version | Current production reference supplied by the owner. |
| 2.11-local | 2026-11-27 | `b2ecb44` | Sent | Not uploaded | Not published | Local reconstruction and fixes; phone authorization still requires backend support. |

`2.11-local` is a development tracking label, not a production version. Before an experience upload, replace it with the approved `MAJOR.MINOR.PATCH` version and move the relevant `Unreleased` entries into that dated release section.
