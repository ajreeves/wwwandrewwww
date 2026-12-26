// Run manually with node scripts/render-pantry-map.mjs [downloaded HTML].
// The Media page ships a small static figure, never the interactive map's data.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Missouri Food Pantry Desert Map, February 2026, 8+ open hours/week.
// https://foodpantrydeserts.org/map
const source = "https://foodpantrydeserts.org/map/unmet_pantry_need_categorical_uncertainty_interactive.html?view=priority&v=20260226a";
const html = process.argv[2] ? await readFile(process.argv[2], "utf8") : await (await fetch(source)).text();
const widget = html.match(/<script type="application\/json" data-for="htmlwidget-[^"]+">(.*?)<\/script>/s);
if (!widget) throw new Error("Missing map data");
const layers = JSON.parse(widget[1]).x.calls.filter(({ method }) => method === "addPolygons");

// Preserve the eleven published planning scores. Gray indicates missing data.
const palette = ["#f4e8cc", "#f0dba9", "#ebc888", "#e6b66c", "#db9b50", "#cc8140",
  "#bd6637", "#a84b2e", "#913925", "#73291d", "#511c17"];
const paths = [];
const degrees = Math.PI / 180;
const xScale = 100 * Math.cos(38.5 * degrees);
for (const { args: [tracts, , name, , labels] } of layers) {
  for (const [i, polygons] of tracts.entries()) {
    const score = labels[i].match(/Planning score \(0-10\):<\/b> (\d+) \/ 10/)?.[1];
    const fill = name === "Insufficient data" ? "#a8a8a3" : palette[score];
    if (!fill) throw new Error(`Unrecognized score in ${name} at index ${i}`);
    const path = polygons.flat().map(({ lng, lat }) => {
      const points = lng.map((lon, j) => `${Math.round((lon + 95.84) * xScale)},${Math.round((40.63 - lat[j]) * 100)}`);
      return "M" + points.filter((point, j) => point !== points[j - 1]).join(" ") + "Z";
    }).join("");
    paths.push(`<path d="${path}" fill="${fill}"/>`);
  }
}
if (paths.length !== 1654) throw new Error("Unexpected number of Missouri census tracts");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="535" height="467" fill-rule="evenodd"
  stroke="#663b20" stroke-opacity=".32" stroke-width=".7">${paths.join("")}</svg>`;
const file = new URL("../src/assets/missouri-pantry-need.png", import.meta.url);
await sharp(Buffer.from(svg)).png({ palette: true }).toFile(fileURLToPath(file));
console.log(`Rendered ${paths.length} Missouri tracts to ${file.pathname}`);
