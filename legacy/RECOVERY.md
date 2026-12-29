# Recovering records from the original Android app

## Moving from v1.0.90

The original v1.0.90 has a different installation identity; Android installs v1.1.19 alongside it rather than updating it.

1. In the old app, open **Profile → Data & backup** and export a complete JSON backup including photos. Save a copy outside the app.
2. Install v1.1.19 without uninstalling the old app.
3. In the new app, navigate to **Profile → Data & backup → Restore** and select the backup.
4. Verify attendance, hours, notes, ratings and photos. Create a fresh backup, then you may remove the old app if no data remains unique to it.

The [original v1.0.90 installer](https://raw.githubusercontent.com/introxlrn/ojt-tracker-download/main/legacy/OJT_Tracker_1.0.90.apk) remains available for recovery. Newer backups may require v1.1.19 or later.

[Return to the latest download](../README.md)
