# Bachelor Paradise Utility Bill Calculator (Mobile App)

Capacitor mobile app wrapper (Android & iOS) for the **Bachelor Paradise Utility Bill Calculator** (`src/index.html`).

## Download Android App

- **Direct APK Download:** [Download MessBill.apk](https://github.com/Scared-Ranger/mess-bill-app/releases/latest/download/MessBill.apk)
- **All Releases:** [GitHub Releases](https://github.com/Scared-Ranger/mess-bill-app/releases/latest)

> On Android, open the downloaded `MessBill.apk` file and allow **"Install unknown apps"** if prompted.

## Project Structure

- `src/index.html` — Main app source (exact original UI, dark/light theme, avatar list, bill calculations, plus native mobile share/save support and offline-bundled `html2canvas`).
- `scripts/build-web.mjs` — Copies `src/index.html` and bundles `html2canvas` into `www/`.
- `www/` — Built web assets synced into Android & iOS native projects.
- `android/` — Android Studio Gradle project (`com.bachelorparadise.messbill`).
- `ios/` — Xcode project using Swift Package Manager (`com.bachelorparadise.messbill`).
- `resources/` — 1024×1024 app icon assets (`icon.png` and `icon-foreground.png`).

## Commands

```bash
# 1. Build web assets & sync to Android/iOS
npm run build
npx cap sync

# 2. Open in Android Studio (to build APK / run on device or emulator)
npm run cap:android

# 3. Open in Xcode (to run on iOS Simulator / iPhone or Archive IPA)
npm run cap:ios
```

## Notes

- **Offline Image Export**: `html2canvas` is bundled locally in `www/vendor/html2canvas.min.js`. On Android & iOS, tapping **Download Image** writes the PNG to cache via `@capacitor/filesystem` and opens the native share/save sheet via `@capacitor/share`.
- **iOS Package Manager**: Configured with Swift Package Manager (SPM), so CocoaPods is not required.
