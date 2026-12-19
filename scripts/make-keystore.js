// Creates your Play Store UPLOAD key (upload-keystore.p12) and a base64 text for GitHub.
// Usage:  node scripts/make-keystore.js YourStrongPassword
const forge = require("node-forge"), fs = require("fs");
const pw = process.argv[2];
if (!pw || pw.length < 8) { console.log("Give a password of at least 8 characters:\n  node scripts/make-keystore.js YourStrongPassword"); process.exit(1); }
console.log("Creating key, please wait...");
const keys = forge.pki.rsa.generateKeyPair(2048);
const cert = forge.pki.createCertificate();
cert.publicKey = keys.publicKey;
cert.serialNumber = "01" + forge.util.bytesToHex(forge.random.getBytesSync(8));
cert.validity.notBefore = new Date();
cert.validity.notAfter = new Date(Date.now() + 30 * 365 * 24 * 3600 * 1000);
const attrs = [{ name: "commonName", value: "Digital Tasbih" }, { name: "organizationName", value: "Digital Tasbih" }];
cert.setSubject(attrs); cert.setIssuer(attrs);
cert.sign(keys.privateKey, forge.md.sha256.create());
const p12 = forge.pkcs12.toPkcs12Asn1(keys.privateKey, [cert], pw, { algorithm: "3des", friendlyName: "upload" });
const der = forge.asn1.toDer(p12).getBytes();
fs.writeFileSync("upload-keystore.p12", Buffer.from(der, "binary"));
fs.writeFileSync("keystore-base64.txt", Buffer.from(der, "binary").toString("base64"));
console.log("Done. Files created: upload-keystore.p12 and keystore-base64.txt");
console.log("KEEP BOTH FILES AND THE PASSWORD SAFE. Never upload them to GitHub.");
