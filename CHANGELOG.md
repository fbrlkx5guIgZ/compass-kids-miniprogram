# Changelog

版本格式为 `MAJOR.MINOR.PATCH`。开发预览不代表正式发布；只有完成检查、提交、上传状态和阻塞项记录后，版本才算发布。

## Unreleased

## 2.12.0 - 2026-12-21

### Vocabulary listening

- Restored the missing download-progress component on vocabulary listening and made non-200 media downloads settle through the existing fallback, preventing an empty page or permanently stalled progress while a picture book is prepared.
- Redesigned the shared resource-loading state with a stable centered card, restrained presentation, clear progress hierarchy, and first-load guidance for picture-book, recording, and assessment flows.
- Reframed audio-and-text course loading as a warm storybook scene led by the existing lion character, with short child-friendly copy and the real preparation progress preserved.

### Knowledge V Classroom

- Rebuilt Knowledge V Classroom playback around explicit loading, playing, stalled, diagnosing, and error states: native playback starts immediately, a one-byte range request diagnoses the media delivery path only after 10 seconds of prolonged buffering, stale requests and timers are cancelled, errors are classified with full retry, and playback fades in without fake progress.
- Applied the same lion-led storybook loading scene to video preparation and retry states while preserving buffered progress and playback diagnostics.

### Deployment

- Added environment-specific generated upload trees so development, trial, and release builds receive their AppID and public API/media origins from an ignored local deployment file instead of committing production values or uploading source placeholders.

### Runtime safety

- Retired 47 legacy API paths that had no successful production responses. Calls are now stopped locally with an explicit “该功能暂未开放” notice instead of generating repeated 404/401 requests; no replacement backend behavior is fabricated.

### Documentation

- Fixed “继续闯关” navigation after a completed part: completion routes now preserve the current part index, so the next action opens the following part instead of defaulting to the first part.
- Fixed half-course completion routing: finishing the basic half can no longer open the full-course completion page; that page now requires the advanced half and both completion counts.
- Replaced the missing `preIsFinished` check after vocabulary listening with a `getPrereviewResource` reconciliation, updating completion counts/stars before routing. The retired report item is no longer treated as a next playable part.
- After a half-course finishes, “继续闯关” now returns to the checkpoint page with the other half selected; the completed half's refreshed count and shared stars remain synchronized.
- Fixed vocabulary-listening completion writes to advance both lock fields to the full checkpoint count when only the retired report remains, so the backend records the finished half before “继续闯关” opens the other half and synchronizes its count and stars.

- Unified recording-button blue across the recording, picture-book speaking, and review-exam pages, and centered their circular controls using the shared project blue and flex alignment.

- Documented the debugging fallback: when CLI logs are incomplete, inspect and reproduce directly in the open WeChat Developer Tools Console/Network panels with Computer Use.

- Fixed an initialization race on the lesson calendar: a data response arriving before the calendar component mounted now defers the month jump until `afterCalendarRender` instead of throwing a runtime error.
- Normalized literal `undefined`/`null` route parameters before checkpoint requests so the backend no longer receives `starttime=undefined`.
- Fixed the administrator maintenance modal text to stay within WeChat's four-Chinese-character `confirmText` limit.

- Fully disabled the unfinished reset behavior: release builds hide it, while development/experience builds only explain that the backend capability is unavailable and do not mutate local state.
- Reused the existing reset entry for administrator maintenance instead of adding another button, keeping the course header compact.

- Added `API_INVENTORY.md`, documenting the current interface-to-feature mapping and the reset/completion/count/star state flow, including backend fields that still require confirmation.
- Added `BACKEND_REQUIREMENTS.md`, defining the front-end-first interface collaboration principle, Network evidence requirements, and the minimum template for backend requests.
- Added `FRONTEND_TEST_PLAN.md` and documented the current test boundary: existing Jest tests cover backend services, while mini-program state logic needs a separate pure-function and page-adapter test layer.
- Updated `AGENTS.md` with commit checkpoints: remind after verified feature batches, batch same-symptom bug fixes, and avoid accumulating unrelated uncommitted work.
- Recorded live Network evidence for reset flow: `POST /Vapp/Prereview/resetLock` currently returns 404, so reset is not persisted online; the conflicting `getPrereviewResource` and `getEndLesson` responses are now documented as a backend contract issue.
- Disabled the unimplemented reset feature in release builds: its production entry is hidden, while development builds show an explicit unavailable-feature explanation and do not mutate local or backend state.
- Split “打卡说明” by environment: release builds only show currently available rules, while development builds explicitly state that reset is not implemented; removed obsolete reset behavior details and the retired learning-report wording.
- Preserved the original reset rules as future product expectations in `BACKEND_REQUIREMENTS.md`; they remain hidden until the backend reset capability is implemented and verified.
- Replaced the one-shot lesson update cache with a shared lesson-state store and subscription API; checkpoint and lesson-list pages now read and write the same keyed course state instead of manually copying updates.
- Fixed the shared-state star binding: checkpoint responses now publish the derived `starScore`, and lesson-list subscribers recompute/bind that field immediately when the store changes.
- Debounced administrator completion refreshes with a request version gate and bounded stale-response retries, preventing an eventual-consistency `1 → 0 → 1` flicker without issuing duplicate completion writes.
- Unified the lesson-state key so in-course and course-list stars still bind when the checkpoint request omits `starttime`; keyed synchronization now uses lesson and class identity only.
- Replaced score-threshold star rendering with direct `complete` binding: both in-course and course-list cards now show three bright stars only when the backend marks the lesson complete; score-based grading is treated as unavailable until implemented.
- Normalized missing/null course identity fields in the shared lesson key so the live store subscription matches the outer lesson card immediately.
- Centralized missing-value handling: list merging now uses the shared lesson key, undefined request fields are omitted, and missing completion/count fields never imply completion or stars.
- Bound the remaining `sllist` course-card stars to `starCount` and included that list in lesson-store subscriptions, so both upcoming and completed course cards update without a manual refresh.
- Made lesson-card synchronization explicit: store notifications now update the exact rendered `ellist/sllist` WXML paths, match by lesson identity when class fields are missing, and always publish the page lesson ID as a fallback.
- Initialized the checkpoint lesson card from the course object stored before navigation, preventing an empty cover `src` on first entry while the authoritative lesson response loads.
- Separated partial and full course completion: one completed course track now opens the single-step completion page and shows two stars; only both basic and advanced tracks completed opens the course-completion page and shows three stars.
- Prevented transient zero-star renders when a response omits one completion-count field; unknown count fields now preserve the last valid two-/three-star state until a complete response arrives.
- Initialized the checkpoint header from the cached lesson selected on the previous page, and guarded the cover image with a source check so first entry no longer renders an unknown image source while `getEndLesson` is loading.
- Relaxed the first-entry cache guard: the selected lesson cache is trusted as the current navigation context, with `cover` accepted as a fallback cover field; the authoritative `getEndLesson` response still replaces it when available.
- Fixed administrator completion requests that could send `count_lock=undefined`; completion now waits for a loaded part count and uses that count for both lock fields. Added a storage fallback for missing `starttime` and marked the course list for refresh when leaving the checkpoint page.
- Fixed completion state reconciliation: the latest `getPrereviewResource` top-level completion fields now update `lessoninfo` and the course-list sync state in one pass, preventing stale `getEndLesson` data from clearing in-course stars and avoiding the two-click update effect.
- Fixed administrator completion refresh targeting: after completing a specific course type, the checkpoint page now reloads that exact type instead of the currently selected tab. Course-list temporary state is now applied after list merging, so existing cards also receive the latest stars/counts.
- Restored a bounded optimistic completion render for administrator actions, followed by immediate backend reconciliation and a short second read to cover delayed persistence. The optimistic count now requires either zero prior completions or a backend-marked reset cycle whose course is not yet complete; it never unconditionally increments.
- Prevented empty/older lesson summaries from clearing confirmed stars during page entry. Completion can also be inferred from a resource response whose base and advanced counts are both complete, and course-list temporary state is retained until the list response contains a real completion value.

### Course completion

- Removed the deleted learning-report entry from checkpoint completion and homework navigation; completion state continues to use the existing `preIsFinished` and `addPrereviewLock` flow.
- Updated the vocabulary-listening final-step flow to verify `preIsFinished` and return to the course page instead of opening the retired report page.
- Rebuilt the shared `prereviewend` destination as a lightweight blue completion page, so vocabulary listening and other checkpoint endings show a consistent completed state without report data.
- Fixed the vocabulary-listening completion callback shadowing bug that prevented the new completion page from opening, and aligned the selected training tab color with the blue theme.
- Restored the lesson-page floating header to the same `#62c5f1` background as the page so the “回到顶部” bar no longer appears as a separate darker strip.
- Reconciled the lesson header with its pre-UI-reconstruction appearance: original shadow, radius, and highlighted “回到顶部” text color are restored without reverting the rest of the lesson-card redesign.
- Replaced the legacy score-100/“unbelievable” end screen with a forwarding page that reuses the unified checkpoint-completion UI for video, exam, recording, and conversation endings.
- Split the completion semantics: `prereviewexamend` now renders “本环节已完成 / 继续闯关”, while `prereviewend` renders “课程已完成” only after the full course flow ends.
- Restored real next-part and retry navigation on the checkpoint-completion page, added administrator one-click completion actions, and strengthened locked listening-question overlays.
- Fixed completion-page return depth so the checkpoint list refreshes both basic- and advanced-course completion counts after a child finishes a flow.
- Fixed administrator one-click completion to reload the exact course type that was updated, so the basic-course count refreshes immediately instead of refreshing the currently selected tab.
- Made one-click completion refresh after the write settles, and reset the lesson-list cache on page show so internal stars and external course-list stars update without a manual refresh.
- Changed one-click completion to update only the checkpoint summary, avoiding a full list redraw; lesson-list refresh now replaces matching cards in place so their positions are preserved.
- Changed administrator completion to update the visible count optimistically and verify it with the backend response, removing the artificial 350ms delay.
- Restored the full checkpoint-page refresh after administrator completion; counts now remain unchanged until a reset-and-complete cycle, while the completion star state can update immediately.
- Fixed the in-course star binding when the retired report payload no longer supplies `lessoninfo`: the admin completion state now updates the exact `lessoninfo.total` field consumed by the three-star WXML.
- Unified in-course and course-list star fallback rules; completion counts and card state now remain backend-authoritative instead of being inferred or copied locally.
- Kept completion counts fully driven by the completion response (`ycompnum`/`compnum`) and reset/completion flags; removed the administrator-only local count and star overrides. In-course stars now derive from the same `total`/`complete` fallback as the course list, and an older `getEndLesson` response can no longer overwrite a newer checkpoint response.
- Reset now immediately clears the matching lesson card's completion/star fields in the front-end state and applies that update when the course list returns, so a successful reset is visible outside the checkpoint page without waiting for a later backend refresh.

### Workflow

- Strengthened `AGENTS.md` with mandatory scope, UI evidence, verification, documentation, preview, commit, and remote-status checklists.

### Workspace

- Moved the active working copy into the sandbox at `the repository root`.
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
| 2.12.0 | 2026-12-21 | Release commit | Sent | Pending upload | Not published | Environment-isolated upload tree, restored vocabulary-listening loading, resilient video buffering diagnostics, and unified child-friendly course loading. |
| 2.11 | 线上基线 | `origin/main` before local reconstruction | N/A | N/A | Existing online version | Current production reference supplied by the owner. |
| 2.11-local | 2026-11-27 | `b2ecb44` | Sent | Not uploaded | Not published | Local reconstruction and fixes; phone authorization still requires backend support. |

`2.11-local` is a development tracking label, not a production version. Before an experience upload, replace it with the approved `MAJOR.MINOR.PATCH` version and move the relevant `Unreleased` entries into that dated release section.

