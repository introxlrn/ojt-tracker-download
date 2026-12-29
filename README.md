# OJT Tracker

**[Download Tracker for Android](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/OJT_Tracker.apk?v=1.0.90)**

Version **1.0.90** · Android 8.0+ · 2.78 MB

1. Open the download link on your Android phone.
2. Open the downloaded APK. If prompted, allow installation from your browser or file manager, then tap Install.
3. Open Tracker. No Tracker account required. Core features work offline after installation.

If updating, export a JSON backup first. Install over the existing app; do not uninstall it. New devices start with their own blank records.

## Technology stack

- **Web:** HTML5, CSS3 and vanilla JavaScript.
- **Android:** Java with Android WebView; the native project source is maintained privately.
- **Storage:** LocalStorage and IndexedDB for offline records and attachments; optional Google Drive backup.

This public repository contains the downloadable APK and web edition, not the complete native Android project.

## What's new

- Genuine formatted offline Excel (.xlsx) export with editable monthly attendance and daily records, calculated totals, A4 settings and optional raw CSV.
- Fixed dark-mode print background and compacted standard 31-day attendance onto one A4 page, with signatures and totals.
- Removed redundant Close buttons; organized selected calendar dates and compact daily logs with expandable long notes and no empty note boxes.

- Refreshed compact Settings icons using [Lucide](https://lucide.dev), with matching stroke, padding and accessible row labels. Icons are embedded locally; the upstream license is included in app.js.
- Compact help dialogs with one upper-right close icon and graded planner warnings (small gaps remain yellow; only critical gaps are red).

- Optional Drive backup now creates readable dated Accomplishments PDF snapshots from saved notes and actual/credited hours. Repeated unchanged reports are reused; JSON remains the restore format.
- Mobile swipeable summary and photo cards, consistent blue active navigation and clearly clickable document rows, and red/yellow/green schedule feasibility indicators.

- Contextual help is now a compact heading-level icon opening a separate explanation dialog without expanding content or changing the layout. The 8h credit cap uses a compact visible indicator.

- Smaller, context-placed expandable help icons across log, attendance, planner, requirements, documentation and profile. Desktop nested-profile breadcrumbs.

- Fixed Drive photo date-folder search and switched JPEG copies to verified resumable uploads. Incomplete copies can be retried without discarding the JSON backup.

- 8-hour maximum credited per day, with flexible approved shifts. Actual working time remains in the records.
- Streamlined setup through Profile and compact expandable information.
- Optional Google Drive backups with recovery JSON and separate viewable JPEG documentation organized by date. Drive needs internet, Google authorization and compatible Google Play services on Android. Google may restrict access until OAuth publishing and review are complete.
- Developer credits, privacy policy and terms of service.

The Android installer is signed for verification by your device.

## Web edition (v133)

- Ordinary date-range and reporting-week selections use a consistent rounded, keyboard-accessible app dialog instead of square system select popups. Portfolio selection retains the original form value.

- New weekly reviews rate each actual saved work log once rather than splitting notes at line breaks. Previously scored/signed line-based reports are preserved. New work-log rating backups require a compatible updated version; old backups still restore.

- Attendance and Weekly Reports use compact contextual Export/Print headers, without duplicating navigation in Profile.

- Notification glyphs now match the Profile outline style, with circular padding and distinct completed, attendance, checklist, review and setup imagery.

- Long lists use compact pagination for documentation, inbox, work logs, activity ratings, excluded records, older reminders, and Drive backups; exports and credited totals remain complete.
- Guided setup shows required-field progress and a clear dashboard continuation. Ordinary Account details edits save individually and use Back without a redundant Done button.

- Weekly total restores the padded, rounded card surface with a clear outline and readable credited hours.

- Weekly preview groups entries by date with compact expandable activity cards; the formal printable table is unchanged.
- Calendar work logs use compact time summaries and expandable accomplishment notes.

- New documentation photos use up to 1920px and approximately 192 KiB per image, with a 56 MiB encoded photo budget (approximately 42 MiB of JPEGs) and a 64 MiB complete backup limit. Existing saved photos are unchanged; use the latest release when restoring higher-resolution backups.
- Documentation modal shows a visible Add photo action and remaining slots after a photo is attached.

- Accomplishments PDFs include daily documentation photographs and captions beneath the matching date.
- Local backup, report exports and recovery are grouped into compact, distinct action rows.

- Contextual help uses independent action positions instead of interrupting titles, status labels or field text.
- Removed redundant information icons from obvious screens. Useful calculation, calendar and backup guidance remains. The Today control shows the current Philippine day number, grouped with calendar information at left; the view switch stays right-aligned.
- Account details has one expandable incomplete-setup note, direct field editing, and Done / Continue setup later navigation.
- Landing page previews actual app screens in light and dark themes; no invented attendance figures.

- A brief animated original blue dotless OJT logo on a white opening screen; reduced-motion preferences skip it.
- Clean sidebar chevron without a redundant logo.
- Unboxed settings icons and subtle row press feedback.
- Complete offline-readable Terms & Conditions and Privacy Policy inside Profile.
- Compact single-line Drive controls, with Restore on the left and Back up now as the larger primary action.
- Contextual information markers stay next to the associated heading instead of appearing as orphaned rows.
- Four-step app tour uses actual blank-workspace captures, with light and dark images. [Preview the tour](https://introxlrn.github.io/ojt-tracker-download/workspace.html?tour=1).
- Android download remains the verified signed v1.0.90; new web features are separate from the legacy public Android installer until the new Android identity is rolled out.

[Open OJT Tracker in your browser](https://introxlrn.github.io/ojt-tracker-download/) — no account required for local use. The web edition uses local browser storage; export a backup before moving devices or clearing storage. Optional Drive backup does not provide live multi-device synchronization.

[Privacy Policy](https://introxlrn.github.io/ojt-tracker-download/privacy.html) · [Terms of Service](https://introxlrn.github.io/ojt-tracker-download/terms.html)

Independent personal internship companion; not an official university system.

Developed by **Laurine James C. Maraya** · BSIT, VSU Alangalang
