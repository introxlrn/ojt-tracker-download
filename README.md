# OJT Time Tracker

A lightweight, offline-first internship tracker for students. Record attendance, monitor credited hours, organize accomplishments and prepare OJT reports without an account.

**[Open the web app](https://introxlrn.github.io/ojt-tracker-download/)** · **[Download Android installer (v1.0.90)](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/OJT_Tracker.apk?v=1.0.90)** · [Scan QR](https://introxlrn.github.io/ojt-tracker-download/release-qr.svg)

## Features

- **Time tracking:** configurable start date, work schedule, Philippine holidays, 8-hour daily credit cap and projected completion.
- **Attendance & reports:** daily work logs, weekly accomplishments, supervisor ratings, formatted Excel and printable PDF reports.
- **Documentation:** attach photos and notes, organize records by date, and compile an internship portfolio.
- **Offline access:** edit profile, track hours and export records without internet. Optional Google Drive backup requires internet and Google authorization.
- **Simple navigation:** responsive light/dark interface, compact lists, contextual notifications and guided setup.

## Versions

| Edition | Version | Availability |
| --- | --- | --- |
| Web | v134 | Latest published web edition |
| Android | v1.0.90 | Public signed installer (Android 8.0+) |

The newer Android app, **OJT Time Tracker v1.1.0**, is prepared separately; it has a different installation identity from the original public APK. The public download and QR above still point to v1.0.90. Do not uninstall an existing app to switch versions without first exporting and verifying a complete backup.

### Install on Android

1. Download the APK using the link above.
2. Open the file and allow installation from your browser or file manager if Android requests it.
3. Install and open the app. A Tracker account is not required.

Existing v1.0.90 users should install compatible updates over the existing app, rather than uninstalling. Keep a separate backup before any update.

## Technology

| Layer | Technology |
| --- | --- |
| Web | HTML5, CSS3, JavaScript |
| Android | Java, Android WebView |
| Local storage | LocalStorage, IndexedDB |
| Optional backup | Google Drive |

The public repository hosts the web edition and Android installer. Native Android development source and signing credentials are maintained privately. The icon set uses [Lucide](https://lucide.dev), with its license included in the app.

## Privacy and support

Records stay on the device unless the user exports or explicitly backs them up. Google Drive backup is not live multi-device synchronization. Export a backup before clearing app or browser data, changing devices, or uninstalling.

[Privacy Policy](https://introxlrn.github.io/ojt-tracker-download/privacy.html) · [Terms & Conditions](https://introxlrn.github.io/ojt-tracker-download/terms.html)

Independent internship companion; not an official university system.

Developed by **Laurine James C. Maraya** · BSIT, VSU Alangalang
