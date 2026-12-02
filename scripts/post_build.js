import fs from "node:fs";
import path from "node:path";

const assetsDir = path.resolve("dist/client/assets");
const dest = path.resolve("dist/client/index.html");

if (fs.existsSync(assetsDir)) {
  const files = fs.readdirSync(assetsDir);
  const jsFile = files.find((f) => f.startsWith("index-") && f.endsWith(".js"));
  const cssFile = files.find((f) => f.startsWith("styles-") && f.endsWith(".css"));

  if (jsFile && cssFile) {
    const html = `<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Ragunthan P R — Cloud &amp; DevOps Engineer</title>
    <meta name="description" content="Portfolio of Ragunthan P R, a Cloud & DevOps Engineer building resilient AWS infrastructure, Terraform IaC, Kubernetes platforms, and distributed systems." />
    <meta name="author" content="Ragunthan P R" />
    <meta name="theme-color" content="#000000" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />
    <link rel="icon" type="image/png" href="/favicon.png?v=3" />
    <link rel="shortcut icon" href="/favicon.ico?v=3" />
    <link rel="apple-touch-icon" href="/favicon.png?v=3" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/assets/${cssFile}" />
  </head>
  <body class="bg-background text-foreground">
    <div id="root"></div>
    <script type="module" src="/assets/${jsFile}"></script>
  </body>
</html>`;

    fs.writeFileSync(dest, html, "utf-8");
    console.log(`Successfully generated dist/client/index.html with JS: ${jsFile}, CSS: ${cssFile}`);
  } else {
    console.error("Could not find index JS or styles CSS in dist/client/assets!");
  }
}
