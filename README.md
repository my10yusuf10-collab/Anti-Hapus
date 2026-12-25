# WAMR ULTRA 2.0 — Hybrid Android + PWA

Premium dark / emerald notification archive. This is a starter project, not a certified or store-ready release.

## What is included
- Android app with a native `NotificationListenerService`.
- Local notification archive (up to 2,000 entries).
- Dashboard, archive search/filter, notification detail, analytics, settings, onboarding, and privacy information.
- Export/import JSON backup (local file picker via browser/WebView).
- App logo SVG, Android vector launcher icon, splash screen theme.
- PWA files for GitHub Pages. **PWA cannot read Android notifications**; notification access requires the Android APK.

## Important limitations
- Android only exposes notifications that are actually posted while access is enabled.
- It cannot recover messages deleted before capture, hidden notification content, or content never included in a notification.
- A notification disappearing from the notification shade does NOT prove the sender deleted a message. The app does not label it as sender-deleted.
- Media recovery is not implemented; this app does not scrape WhatsApp storage or bypass app security.
- Notification content can be sensitive. Keep access enabled only if you understand the privacy implications. Data stays on-device in this starter implementation; no network sync is included.

## Build APK
1. Extract the ZIP.
2. Open `android/` in Android Studio (JDK 17).
3. Allow Gradle sync; use Android Gradle Plugin 8.5.2 / Gradle 8.7.
4. Build > Build Bundle(s) / APK(s) > Build APK(s).
5. Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build with GitHub Actions
1. Create a GitHub repository.
2. Upload the *contents* of this folder to repository root (include `.github/`).
3. Open Actions > Build Android APK > Run workflow.
4. Download artifact `wamr-ultra-v2-debug-apk`.

## Publish PWA
Settings > Pages > Deploy from a branch > `main` > `/ (root)`.
The hosted PWA is a dashboard/demo and cannot listen to Android notifications.

## Android notification access
Open app > Settings > Aktifkan akses notifikasi > enable WAMR ULTRA in Android settings.
Android vendor menus vary. Revoke access anytime in system settings.

## Data & permissions
- No internet permission is declared in the Android app.
- No account, ads, analytics, or cloud backup.
- Archive stored in app-private SharedPreferences. Exported JSON is unencrypted; protect the file.
