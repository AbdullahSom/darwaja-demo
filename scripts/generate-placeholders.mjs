// Generates illustrated SVG placeholders into /public/placeholders.
// Run with: node scripts/generate-placeholders.mjs
// Delete the placeholders (and this script) once real photos are available.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "placeholders");
mkdirSync(outDir, { recursive: true });

const GOLD = "#d9b56a";
const CREAM = "#f6ecd6";

// [background dark, background light, furniture fill]
const palettes = [
  ["#4a1520", "#7a2433", "#8e3345"], // maroon
  ["#173326", "#2a5a42", "#356d51"], // green
  ["#2f2016", "#5b3d28", "#73502f"], // walnut
];

const stroke = `stroke="${GOLD}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

const art = {
  sofa: (f, v) => `
    <rect x="215" y="245" width="370" height="105" rx="26" fill="${f}" ${stroke}/>
    ${v === 0 ? `<path d="M400 255v90M305 255v90M495 255v90" ${stroke} opacity=".6"/>` : `<path d="M400 255v90" ${stroke} opacity=".6"/>`}
    <rect x="150" y="295" width="75" height="125" rx="22" fill="${f}" ${stroke}/>
    <rect x="575" y="295" width="75" height="125" rx="22" fill="${f}" ${stroke}/>
    <rect x="215" y="335" width="370" height="85" rx="14" fill="${f}" ${stroke}/>
    <path d="M400 340v75" ${stroke} opacity=".6"/>
    <path d="M190 420v35M610 420v35M250 420v35M550 420v35" ${stroke}/>
    ${v === 1 ? `<circle cx="400" cy="232" r="10" fill="${GOLD}"/>` : ""}`,

  bed: (f, v) => `
    <path d="M200 340V215q0-45 45-45h310q45 0 45 45v125z" fill="${f}" ${stroke}/>
    ${v === 0
      ? `<rect x="270" y="205" width="260" height="110" rx="14" fill="none" ${stroke} opacity=".7"/>`
      : `<path d="M300 315V250q100-70 200 0v65" fill="none" ${stroke} opacity=".7"/>`}
    <rect x="175" y="335" width="450" height="80" rx="10" fill="${f}" ${stroke}/>
    <ellipse cx="300" cy="333" rx="62" ry="20" fill="${CREAM}" opacity=".85"/>
    <ellipse cx="500" cy="333" rx="62" ry="20" fill="${CREAM}" opacity=".85"/>
    <rect x="175" y="415" width="450" height="28" rx="6" fill="${f}" ${stroke}/>
    <path d="M195 443v22M605 443v22" ${stroke}/>`,

  table: (f, v) => `
    ${v === 0
      ? `<rect x="130" y="270" width="540" height="34" rx="10" fill="${f}" ${stroke}/>
         <path d="M185 304l-14 160M615 304l14 160M265 304l-8 160M535 304l8 160" ${stroke}/>
         <path d="M200 335h400" ${stroke} opacity=".6"/>`
      : `<ellipse cx="400" cy="300" rx="230" ry="52" fill="${f}" ${stroke}/>
         <ellipse cx="400" cy="300" rx="170" ry="32" fill="none" ${stroke} opacity=".6"/>
         <path d="M240 330l-18 135M560 330l18 135M330 345l-6 120M470 345l6 120" ${stroke}/>
         <path d="M235 420q165 36 330 0" fill="none" ${stroke} opacity=".6"/>`}`,

  cupboard: (f, v) => `
    <path d="M235 150h330l15 -20H220z" fill="${f}" ${stroke}/>
    <rect x="240" y="150" width="320" height="300" fill="${f}" ${stroke}/>
    <path d="M400 150v300" ${stroke}/>
    <rect x="262" y="172" width="118" height="${v === 0 ? 120 : 256}" rx="6" fill="none" ${stroke} opacity=".65"/>
    <rect x="420" y="172" width="118" height="${v === 0 ? 120 : 256}" rx="6" fill="none" ${stroke} opacity=".65"/>
    ${v === 0 ? `<rect x="262" y="310" width="118" height="118" rx="6" fill="none" ${stroke} opacity=".65"/><rect x="420" y="310" width="118" height="118" rx="6" fill="none" ${stroke} opacity=".65"/>` : ""}
    <circle cx="386" cy="300" r="7" fill="${GOLD}"/><circle cx="414" cy="300" r="7" fill="${GOLD}"/>
    <path d="M255 450v22M545 450v22" ${stroke}/>`,

  door: (f, v) => `
    <path d="${v === 1 ? "M290 470V210q0-90 110-90t110 90v260z" : "M290 470V125h220v345z"}" fill="${f}" ${stroke}/>
    <rect x="318" y="${v === 1 ? 190 : 150}" width="64" height="${v === 1 ? 120 : 135}" rx="5" fill="none" ${stroke} opacity=".65"/>
    <rect x="418" y="${v === 1 ? 190 : 150}" width="64" height="${v === 1 ? 120 : 135}" rx="5" fill="none" ${stroke} opacity=".65"/>
    <rect x="318" y="330" width="64" height="120" rx="5" fill="none" ${stroke} opacity=".65"/>
    <rect x="418" y="330" width="64" height="120" rx="5" fill="none" ${stroke} opacity=".65"/>
    <circle cx="486" cy="320" r="8" fill="${GOLD}"/>
    ${v === 0 ? `<path d="M400 125v345" ${stroke} opacity=".4"/>` : ""}`,

  frame: (f, v) => `
    ${v === 0 ? `<path d="M250 130q150-70 300 0" fill="none" ${stroke}/><circle cx="400" cy="92" r="9" fill="${GOLD}"/>` : ""}
    <path d="M265 470V135h270v335h-48V183H313v287z" fill="${f}" ${stroke}/>
    <path d="M313 183h174M265 135l48 48M535 135l-48 48" ${stroke} opacity=".7"/>
    <path d="M285 470V155M515 470V155" ${stroke} opacity=".35"/>`,
};

// file name -> [type, palette index, variant]
const items = {
  "sofa-01": ["sofa", 0, 0],
  "sofa-02": ["sofa", 1, 1],
  "bed-01": ["bed", 0, 0],
  "bed-02": ["bed", 2, 1],
  "table-01": ["table", 2, 0],
  "table-02": ["table", 1, 1],
  "cupboard-01": ["cupboard", 0, 0],
  "cupboard-02": ["cupboard", 2, 1],
  "door-01": ["door", 1, 0],
  "door-02": ["door", 0, 1],
  "frame-01": ["frame", 2, 0],
  "frame-02": ["frame", 1, 1],
};

for (const [name, [type, p, v]] of Object.entries(items)) {
  const [dark, light, fill] = palettes[p];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${type} placeholder">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <pattern id="dia" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M24 4l20 20-20 20L4 24z" fill="none" stroke="${GOLD}" stroke-opacity=".12" stroke-width="1.5"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect width="800" height="600" fill="url(#dia)"/>
  <ellipse cx="400" cy="480" rx="270" ry="22" fill="#000" opacity=".25"/>
  ${art[type](fill, v)}
  <text x="400" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="20" letter-spacing="6" fill="${GOLD}" opacity=".8">PLACEHOLDER PHOTO</text>
</svg>`;
  writeFileSync(join(outDir, `${name}.svg`), svg);
}
console.log(`Wrote ${Object.keys(items).length} placeholders to ${outDir}`);