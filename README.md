# Digital Tasbih: Firebase + APK + Play Store AAB

- `src/index.html`: tasbih app (web aur Android ke liye)
- `src/admin/index.html`: admin page (ads ke liye)
- `scripts/make-keystore.js`: Play Store upload key banata hai
- `.github/workflows/build-apk.yml`: test APK
- `.github/workflows/build-aab.yml`: Play Store ke liye signed AAB (haath se chalta hai)

## AAB ke liye ek baar ka kaam
1. `npm install` phir `node scripts/make-keystore.js ApkaMazbootPassword`
2. `keystore-base64.txt` ka poora text copy karein.
3. GitHub repo > Settings > Secrets and variables > Actions > New repository secret:
   - `KEYSTORE_BASE64` = keystore-base64.txt ka text
   - `KEYSTORE_PASSWORD` = wohi password
4. Actions > Build Play Store AAB > Run workflow.
5. Build ke baad Artifacts se `DigitalTasbih.aab` download karein.

`upload-keystore.p12` aur password kisi surat mein GitHub par upload na karein aur kho na dein.
