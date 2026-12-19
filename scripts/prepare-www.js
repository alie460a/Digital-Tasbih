// Copies src/index.html to www/ and bundles fonts locally so the app works offline.
const fs = require("fs"), path = require("path");
const www = path.join(__dirname, "..", "www");
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, "fonts"), { recursive: true });
const fonts = {
  "amiri": ["400", "700"],
  "noto-nastaliq-urdu": ["400"],
  "cormorant-garamond": ["500", "600"]
};
let links = "";
for (const [name, weights] of Object.entries(fonts)) {
  const src = path.join(__dirname, "..", "node_modules", "@fontsource", name);
  const dst = path.join(www, "fonts", name);
  fs.cpSync(path.join(src, "files"), path.join(dst, "files"), { recursive: true });
  for (const w of weights) {
    fs.copyFileSync(path.join(src, w + ".css"), path.join(dst, w + ".css"));
    links += `<link rel="stylesheet" href="fonts/${name}/${w}.css">\n`;
  }
}
let html = fs.readFileSync(path.join(__dirname, "..", "src", "index.html"), "utf8");
html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, links);
fs.writeFileSync(path.join(www, "index.html"), html);
console.log("www ready");
