ISLAND ROYALE - ANDROID PROJECT (Capacitor)
===========================================
You need: Node.js 18+, Android Studio (with Android SDK), internet for the first install.

1. In this folder run:      npm install
2. Bundle Three.js offline: npm run setup      (creates www/three.min.js)
3. Create the Android app:  npx cap add android
4. Copy the game into it:   npx cap sync android     (or: npm run sync)
5. Open in Android Studio:  npx cap open android
6. Run on a phone or emulator from Android Studio to test.

Recommended settings (android/app/src/main/AndroidManifest.xml, on <activity>):
  android:screenOrientation="sensorLandscape"
Change appId in capacitor.config.json to your own, e.g. com.yourname.islandroyale.

Publishing: build a signed App Bundle (.aab) in Android Studio
(Build > Generate Signed Bundle) and upload it in Google Play Console.
Google Play requires a developer account (one-time fee), a privacy policy,
app icons, screenshots and a content rating. Check their current rules.

Edit the game in www/index.html, then run: npx cap sync android


NO ANDROID STUDIO? BUILD THE APK ONLINE (free)
----------------------------------------------
1. Create a free account at github.com and make a new repository.
2. Upload ALL files from this folder (including the hidden .github folder).
3. Open the repository > Actions tab > "Build Android APK" > Run workflow.
4. When it finishes (a few minutes), open the run and download the
   "island-royale-apk" file. Unzip it to get app-debug.apk.
5. Copy app-debug.apk to your Android phone and install it
   (allow "install unknown apps" when asked).

The debug APK is for testing and sharing. Google Play needs a signed
release bundle (.aab), which you build in Android Studio (see above).
