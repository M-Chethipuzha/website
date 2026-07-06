// Emits recolored variants of the master logo (public/brand/LOGO.svg) plus
// the app icon. Run after any change to the master: node scripts/generate-logo.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public/brand");

const INK = "#3532C7";
const VB = { w: 1016.47, h: 299.29 };

const master = readFileSync(join(dir, "LOGO.svg"), "utf8");
const polygons = [...master.matchAll(/<polygon[^>]*points="([^"]+)"/g)].map((m) => m[1]);
if (polygons.length !== 3) throw new Error("Expected 3 polygons in LOGO.svg");

const body = polygons.map((p) => `  <polygon points="${p}"/>`).join("\n");

const mark = (fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VB.w} ${VB.h}" fill="${fill}">
${body}
</svg>
`;

writeFileSync(join(dir, "mwc-mark.svg"), mark(INK));
writeFileSync(join(dir, "mwc-mark-white.svg"), mark("#FFFFFF"));
writeFileSync(join(dir, "mwc-mark-black.svg"), mark("#111113"));

// App icon: ink rounded square, white mark centered
const size = 128;
const pad = 16;
const scale = (size - pad * 2) / VB.w;
const y = (size - VB.h * scale) / 2;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="28" fill="${INK}"/>
  <g transform="translate(${pad} ${y.toFixed(2)}) scale(${scale.toFixed(4)})" fill="#FFFFFF">
${body}
  </g>
</svg>
`;
writeFileSync(join(dir, "mwc-icon.svg"), icon);
writeFileSync(join(root, "app/icon.svg"), icon);
console.log("Wrote mwc-mark(.svg/-white/-black), mwc-icon.svg, app/icon.svg");
