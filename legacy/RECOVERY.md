# Recovering records from the original Android app

The original v1.0.90 has a different installation identity. Android installs the current release alongside it rather than updating it.

1. In the old app, open **Profile → Data & Backup** and export a complete JSON backup including photos. Save a copy outside the app.
2. Install the [latest signed Android release](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/OJT_Tracker.apk) without uninstalling the old app.
3. In the new app, navigate to **Profile → Data & Backup → Restore** and select the backup.
4. Verify attendance, hours, notes, ratings and photos. Create a fresh backup. Remove the old app only after confirming no data remains unique to it.

The [original v1.0.90 installer](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/legacy/OJT_Tracker_1.0.90.apk) remains available for recovery. Newer backups may require the latest app version.

[Return to the latest download](../README.md)
