# OJT Time Tracker

A lightweight, offline-first internship tracker for students. Record attendance, monitor credited hours, organize accomplishments and prepare OJT reports without an account.

**[Open the web app](https://introxlrn.github.io/ojt-tracker-download/)** · **[Download Android installer (v1.1.13)](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/OJT_Tracker.apk?v=1.1.13)** · [Scan QR](https://introxlrn.github.io/ojt-tracker-download/release-qr.svg)

## Features

- **Time tracking:** configurable start date, work schedule, Philippine holidays, 8-hour daily credit cap and projected completion.
- **Attendance & reports:** daily work logs, weekly accomplishments, supervisor ratings (including INC), formatted Excel and printable PDF reports.
- **Documentation:** attach photos, observations, lessons learned and conclusions, organize records by date, and compile an internship portfolio.
- **Proactive offline help:** contextual next steps on relevant screens, based on actual saved data and schedule; no automatic cloud requests.
- **Writing assistant:** optional online paragraph drafting using a free, rate-limited Cloudflare Workers AI service; local formatting and writing tips remain available offline. Review generated drafts before saving.
- **Offline access:** edit profile, track hours and export records without internet. Optional Google Drive backup requires internet and Google authorization.
- **Simple navigation:** responsive light/dark interface, compact lists, contextual notifications and guided setup.

## Versions

| Edition | Version | Availability |
| --- | --- | --- |
| Web | v148 | Latest published web edition |
| Android | v1.1.13 | Latest signed installer (Android 8.0+) |

The link and QR above download the same v1.1.13 installer. The QR uses the permanent direct APK address. No account is required.

### Moving from v1.0.90

The original v1.0.90 has a different installation identity; Android installs v1.1.13 alongside it rather than updating it.

1. In the old app, open **Profile → Data & backup** and export a complete JSON backup including photos. Save a copy outside the app.
2. Install v1.1.13 without uninstalling the old app.
3. In the new app, navigate to **Profile → Data & backup → Restore** and select the backup.
4. Verify attendance, hours, notes, ratings and photos. Create a fresh backup, then you may remove the old app if no data remains unique to it.

The [original v1.0.90 installer](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/legacy/OJT_Tracker_1.0.90.apk) remains available for recovery. Newer backups may require v1.1.13 or later.

### Install on Android

1. Download the APK using the link above.
2. Open the file and allow installation from your browser or file manager if Android requests it.
3. Install and open the app. A Tracker account is not required.

If you are using the newer app (1.0.91–1.1.12), install v1.1.13 directly over it; do not uninstall. Always save a separate backup before updating.

## Technology

| Layer | Technology |
| --- | --- |
| Web | HTML5, CSS3, JavaScript |
| Android | Java, Android WebView |
| Local storage | LocalStorage, IndexedDB |
| Optional backup | Google Drive |

The public repository hosts the web edition and Android installer. Native Android development source and signing credentials are maintained privately. The icon set uses [Lucide](https://lucide.dev), with its license included in the app.

## Verify the official installer

[SHA-256 checksum and signing certificate fingerprint](https://introxlrn.github.io/ojt-tracker-download/sha256.txt). Download only from the official repository or QR. Report vulnerabilities privately via [GitHub Security](https://github.com/introxlrn/ojt-tracker-download/security/advisories/new).

## Privacy and support

Records stay on the device unless the user exports, explicitly backs them up, or explicitly requests an online AI draft from selected text. No automatic AI transmission. Google Drive backup is not live multi-device synchronization. Export a backup before clearing app or browser data, changing devices, or uninstalling.

[Privacy Policy](https://introxlrn.github.io/ojt-tracker-download/privacy.html) · [Terms & Conditions](https://introxlrn.github.io/ojt-tracker-download/terms.html)

Independent internship companion; not an official university system.

Developed by **[@introxlrn](https://github.com/introxlrn)**


### Record history and accomplishment reports
Past attendance corrections and voids require a reason and retain the original record. Signed weeks must be explicitly reopened before editing. Backups with record history require version 1.1.8 or later. Portfolio reports consolidate observation, learning and conclusion in an editable paragraph, with optional online AI drafting.

### Compact daily entry
One collapsible accomplishment card preserves all three journal inputs. Online AI and offline formatting show a single reviewed paragraph. The daily credit summary fits narrow screens; photos remain attached to saved days in Documentation. Portfolio working drafts persist by date range while the print dialog is open.

Previous-date documentation photos cannot be permanently removed from the daily photo interface; captions remain editable. Record history displays before/after snapshots with explicit labels.

### Security maintenance
Escape the remaining imported date attributes in dashboard and entry dialogs. Remove legacy migration note from Share screen; recovery instructions remain in this README.

Drive backup progress is calculated from verified JSON, JPG and PDF outputs, not an estimated timer. The percentage is shown once the file count is known.

Record history displays the actual change timestamp (Philippine date and time).
