# Changelog

版本格式为 `MAJOR.MINOR.PATCH`。开发预览不代表正式发布；只有完成检查、提交、上传状态和阻塞项记录后，版本才算发布。

## Unreleased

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

