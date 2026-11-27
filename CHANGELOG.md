# Changelog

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

