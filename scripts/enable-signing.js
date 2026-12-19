// Patches android/app/build.gradle for a signed Play Store release (AAB).
// Reads: VERSION_CODE, VERSION_NAME (optional). Signing values come from env vars at build time.
const fs = require("fs"), path = require("path");
const f = path.join(__dirname, "..", "android", "app", "build.gradle");
let s = fs.readFileSync(f, "utf8");
const code = process.env.VERSION_CODE || "1", name = process.env.VERSION_NAME || "1.0";
function must(re, repl) { if (!re.test(s)) throw new Error("Pattern not found: " + re); s = s.replace(re, repl); }
must(/versionCode\s+\d+/, `versionCode ${code}`);
must(/versionName\s+"[^"]*"/, `versionName "${name}"`);
must(/\n(\s*)buildTypes\s*\{/, (m, i) => `\n${i}signingConfigs {\n${i}    release {\n${i}        storeFile file(System.getenv("KEYSTORE_PATH"))\n${i}        storePassword System.getenv("KEYSTORE_PASSWORD")\n${i}        keyAlias System.getenv("KEY_ALIAS")\n${i}        keyPassword System.getenv("KEY_PASSWORD")\n${i}        storeType "pkcs12"\n${i}    }\n${i}}\n${i}buildTypes {`);
must(/release\s*\{\n(\s*)minifyEnabled/, (m, i) => `release {\n${i}signingConfig signingConfigs.release\n${i}minifyEnabled`);
fs.writeFileSync(f, s);
console.log(`Signing enabled. versionCode=${code} versionName=${name}`);
