// Regenerates the link-preview images (public/og/og-{en,ar}.jpg) and app icons.
// Usage:  npm run build && npm run og
// Needs Playwright with Chromium available on the machine.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const OUT = path.join(__dirname, "..", "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".txt": "text/plain" };

const server = http.createServer((req, res) => {
  let p = path.join(OUT, decodeURIComponent(req.url.split("?")[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});

server.listen(4399, async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  fs.mkdirSync("public/og", { recursive: true });
  for (const l of ["en", "ar"]) {
    await p.goto(`http://localhost:4399/${l}/og-card/`, { waitUntil: "networkidle" });
    await p.addStyleTag({ content: 'header,nav[aria-label=Main],footer,a[target=_blank].fixed,#site-loader{display:none!important} main{padding:0!important}' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(3500);
    await (await p.$("#og")).screenshot({ path: `public/og/og-${l}.jpg`, type: "jpeg", quality: 86 });
    console.log(`public/og/og-${l}.jpg`);
  }
  const svg = fs.readFileSync("public/icon.svg", "utf8");
  for (const [name, size] of [["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:#0b1a33">${svg.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body></html>`);
    await p.screenshot({ path: `public/${name}`, clip: { x: 0, y: 0, width: size, height: size } });
    console.log(`public/${name}`);
  }
  await b.close();
  server.close();
});
