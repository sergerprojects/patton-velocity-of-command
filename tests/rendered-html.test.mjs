import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the finished Patton dossier", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Patton — The Complete Life<\/title>/i);
  assert.match(html, /GEORGE S\./);
  assert.match(html, /The ancestors/);
  assert.match(html, /The twenty-year/);
  assert.match(html, /Charles Kuhl and Paul Bennett/);
  assert.match(html, /761st Tank Battalion/);
  assert.match(html, /Open the record/);
  assert.match(html, /Skip to the life story/);
  assert.match(html, /General George Patton Museum of Leadership/);
  assert.match(html, /The Bonus Army/);
  assert.match(html, /<video[^>]*controls/);
  assert.match(html, /<audio[^>]*controls/);
  assert.match(html, /newsreel-bulge-1944\.mp4/);
  assert.match(html, /patton-speech-la-1945\.mp3/);
  assert.match(html, /His actual voice/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("ships the archival assets and removes the temporary starter", async () => {
  const [page, layout, packageJson, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /CampaignExplorer/);
  assert.match(page, /BastogneStepper/);
  assert.match(page, /ObjectsStrip/);
  assert.match(page, /priority/);
  assert.match(page, /Library of Congress/);
  assert.match(layout, /Patton — The Complete Life/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /forced-colors/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app\/_sites-preview", import.meta.url)));

  for (const file of [
    "patton-hero.jpg",
    "patton-tank.jpg",
    "patton-france.jpg",
    "patton-bridge.jpg",
    "bastogne-map.jpg",
    "patton-diary-1945.jpg",
    "patton-mexico.webp",
    "patton-wwi.webp",
    "patton-desert.webp",
    "patton-grave.webp",
    "bastogne-map.webp",
    "patton-fencing-1912.jpg",
    "bonus-army-1932.jpg",
    "patton-brolo-1943.jpg",
    "ohrdruf-1945.jpg",
    "patton-willie-1945.jpg",
    "newsreel-bulge-1944.mp4",
    "newsreel-funeral-1945.mp4",
    "newsreel-bulge-1944.webm",
    "newsreel-funeral-1945.webm",
    "poster-bulge.jpg",
    "poster-funeral.jpg",
    "patton-speech-la-1945.mp3",
  ]) {
    await access(new URL(`../public/archive/${file}`, import.meta.url));
  }
});
