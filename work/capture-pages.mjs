import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(
  "C:/Users/Jeremy Viz/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright@1.60.0/node_modules/playwright",
);

const outputDir = path.resolve("outputs");
const pages = [
  ["home", "/"],
  ["about", "/about/"],
  ["projects", "/projects/"],
  ["enterprise-soc-home-lab", "/projects/enterprise-soc-home-lab/"],
  ["resume", "/resume/"],
];

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

for (const [name, route] of pages) {
  const response = await page.goto(`http://127.0.0.1:4321${route}`, {
    waitUntil: "networkidle",
  });
  if (!response?.ok()) throw new Error(`${route} returned ${response?.status()}`);
  await page.screenshot({
    path: path.join(outputDir, `${name}.png`),
    fullPage: true,
  });
}

await browser.close();
