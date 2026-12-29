# OJT Time Tracker

A lightweight, offline-first internship tracker for students. Record attendance, monitor credited hours, organize accomplishments and prepare OJT reports without an account.

**[Open the web app](https://introxlrn.github.io/ojt-tracker-download/)** · **[Download Android installer (v1.1.19)](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/OJT_Tracker.apk?v=1.1.19)** · [Scan QR](https://introxlrn.github.io/ojt-tracker-download/release-qr.svg)

## Features

- **Time tracking:** configurable start date, work schedule, Philippine holidays, 8-hour daily credit cap and projected completion.
- **Attendance & reports:** daily work logs, weekly accomplishments, supervisor ratings (including INC), formatted Excel and printable PDF reports.
- **Documentation:** attach photos, observations, lessons learned and conclusions, organize records by date, and compile an internship portfolio.
- **Proactive offline help:** contextual next steps on relevant screens, based on actual saved data and schedule; no automatic cloud requests.
- **Writing assistant:** optional online paragraph drafting using a free, rate-limited Cloudflare Workers AI service; local formatting and writing tips remain available offline. Review generated drafts before saving.
- **Offline access:** edit profile, track hours and export records without internet. Optional Google Drive backup requires internet and Google authorization.
- **Security & privacy:** optional Android App Lock, password-encrypted local backups, preserved record corrections and first-save/change timestamps for newly recorded days.
- **Simple navigation:** responsive light/dark interface, compact lists, contextual notifications and guided setup.

## Versions

| Edition | Version | Availability |
| --- | --- | --- |
| Web | v154 | Latest published web edition |
| Android | v1.1.19 | Latest signed installer (Android 8.0+) |

The link and QR above download the same v1.1.19 installer. The QR uses the permanent direct APK address. No account is required.

### Moving from v1.0.90

The original v1.0.90 has a different installation identity; Android installs v1.1.19 alongside it rather than updating it.

1. In the old app, open **Profile → Data & backup** and export a complete JSON backup including photos. Save a copy outside the app.
2. Install v1.1.19 without uninstalling the old app.
3. In the new app, navigate to **Profile → Data & backup → Restore** and select the backup.
4. Verify attendance, hours, notes, ratings and photos. Create a fresh backup, then you may remove the old app if no data remains unique to it.

The [original v1.0.90 installer](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/legacy/OJT_Tracker_1.0.90.apk) remains available for recovery. Newer backups may require v1.1.19 or later.

### Install on Android

1. Download the APK using the link above.
2. Open the file and allow installation from your browser or file manager if Android requests it.
3. Install and open the app. A Tracker account is not required.

If you are using the newer app (1.0.91–1.1.18), install v1.1.19 directly over it; do not uninstall. Always save a separate backup before updating.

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

Tracker works without an account for offline features. Records, photos, and save/change history remain on the device or in the browser unless you export or authorize optional cloud backup. Google Drive backup uses limited authorization, is not live synchronization, and stores readable backup files. Online AI drafting sends only the selected journal text when you explicitly request it; offline writing and reminders do not send journal content.

Use optional Android App Lock and password-encrypted local backups for added protection. App Lock verifies access, allows screenshots after unlocking, and does not encrypt the underlying records. Keep your backup password safe; Tracker cannot recover it. Standard exports and Drive backups are not encrypted by Tracker. Save an independent backup before uninstalling, clearing storage or switching devices.

[Privacy Policy](https://introxlrn.github.io/ojt-tracker-download/privacy.html) · [Terms & Conditions](https://introxlrn.github.io/ojt-tracker-download/terms.html)

Independent internship companion; not an official university system.

Developed by **[@introxlrn](https://github.com/introxlrn)**

