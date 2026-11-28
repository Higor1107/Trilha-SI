import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const mascotSourcePath = path.join(projectRoot, 'src', 'components', 'mascots', 'CapyMascot.tsx');
const assetsDir = path.join(projectRoot, 'assets', 'capy');
const docsDir = path.join(projectRoot, 'docs');
const faviconPath = path.join(projectRoot, 'public', 'favicon.svg');

// Empacota CapyMascot.tsx + módulos de skins em memória usando esbuild
const compiled = await esbuild.build({
  entryPoints: [mascotSourcePath],
  bundle: true,
  write: false,
  format: 'cjs',
  external: ['react'],
  tsconfigRaw: '{}',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
});

const moduleCode = compiled.outputFiles[0].text;
const moduleSandbox = { exports: {} };
new Function('module', 'exports', 'require', 'React', moduleCode)(
  moduleSandbox,
  moduleSandbox.exports,
  (id) => {
    if (id === 'react') return React;
    throw new Error(`Módulo não suportado no script: ${id}`);
  },
  React,
);
const { CapyMascot, ALL_CAPY_SKINS, CAPY_SKINS_BY_ID } = moduleSandbox.exports;

function sanitizeStandaloneSvg(rawSvg, { viewBox, width, height } = {}) {
  let svg = rawSvg
    .replace(
      /class="fill-slate-900\/10 dark:fill-black\/35"/g,
      'fill="#0F172A" fill-opacity="0.16"',
    )
    .replace(/\s+class="[^"]*"/g, '')
    .replace(
      /font-family="Outfit, sans-serif"/g,
      'font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif"',
    );

  if (viewBox) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${viewBox}"`);
  if (width) svg = svg.replace(/width="[^"]*"/, `width="${width}"`);
  if (height) svg = svg.replace(/height="[^"]*"/, `height="${height}"`);

  return `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`;
}

function extractInnerSvg(rawSvg) {
  return sanitizeStandaloneSvg(rawSvg)
    .replace(/^<\?xml[^>]*>\s*/i, '')
    .replace(/^<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(docsDir, { recursive: true });

// 1. Favicon da Capy Clássica
const faviconMarkup = renderToStaticMarkup(
  React.createElement(CapyMascot, {
    costume: 'classic',
    mood: 'idle',
    size: 64,
    animate: false,
  }),
);
fs.writeFileSync(
  faviconPath,
  sanitizeStandaloneSvg(faviconMarkup, { viewBox: '16 12 88 88', width: 64, height: 64 }),
  'utf8',
);

// 2. Pranchas vetoriais da galeria completa das 50 skins (sem caixas pesadas, compatível com Claro/Escuro)
const GALLERY_GROUPS = [
  {
    file: 'gallery-originais.svg',
    title: 'Originais e Cultura Pop',
    cols: 4,
    ids: ['classic', 'mario', 'sonic', 'dexter', 'harry', 'raiden', 'neo', 'luke'],
  },
  {
    file: 'gallery-db-opm.svg',
    title: 'Dragon Ball e One-Punch Man',
    cols: 5,
    ids: ['saitama', 'garou', 'goku', 'vegeta', 'piccolo'],
  },
  {
    file: 'gallery-shonen.svg',
    title: 'Animes Shonen',
    cols: 5,
    ids: [
      'itachi',
      'naruto',
      'kurama',
      'luffy',
      'zoro',
      'sanji',
      'chopper',
      'edward',
      'alphonse',
      'asta',
      'meliodas',
      'kirito',
      'natsu',
      'midoriya',
      'allmight',
    ],
  },
  {
    file: 'gallery-seinen-jogos.svg',
    title: 'Seinen, Cyberpunk e Jogos',
    cols: 5,
    ids: [
      'loid',
      'guts',
      'musashi',
      'agni',
      'dracula',
      'shinji',
      'asuka',
      'david',
      'garen',
      'yasuo',
    ],
  },
  {
    file: 'gallery-herois.svg',
    title: 'Heróis, Quadrinhos e Clássicos',
    cols: 4,
    ids: [
      'heman',
      'shera',
      'spiderman',
      'batman',
      'superman',
      'ironman',
      'hulk',
      'strange',
      'doom',
      'fate',
      'lobo',
      'greenlantern',
    ],
  },
];

const SHEET_WIDTH = 780;
const CELL_HEIGHT = 148;
const CAPY_DISPLAY_SIZE = 92;
const CAPY_SCALE = (CAPY_DISPLAY_SIZE / 120).toFixed(4);

for (const group of GALLERY_GROUPS) {
  const rows = Math.ceil(group.ids.length / group.cols);
  const cellWidth = SHEET_WIDTH / group.cols;
  const sheetHeight = rows * CELL_HEIGHT + 12;

  const cellsSvg = group.ids
    .map((id, idx) => {
      const meta = CAPY_SKINS_BY_ID[id];
      const col = idx % group.cols;
      const row = Math.floor(idx / group.cols);
      const centerX = col * cellWidth + cellWidth / 2;
      const topY = row * CELL_HEIGHT + 6;
      const capyX = centerX - CAPY_DISPLAY_SIZE / 2;

      const raw = renderToStaticMarkup(
        React.createElement(CapyMascot, {
          costume: id,
          mood: 'idle',
          size: CAPY_DISPLAY_SIZE,
          animate: false,
        }),
      );
      const inner = extractInnerSvg(raw);
      const shortName = meta.label.replace(/^Capy\s+/i, '');

      return `  <g>
    <g transform="translate(${capyX.toFixed(1)}, ${topY.toFixed(1)}) scale(${CAPY_SCALE})">${inner}</g>
    <text x="${centerX.toFixed(1)}" y="${(topY + 111).toFixed(1)}" text-anchor="middle" fill="#64748B" font-size="11.5" font-weight="700" font-family="system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif">${escapeXml(shortName)}</text>
    <text x="${centerX.toFixed(1)}" y="${(topY + 126).toFixed(1)}" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-weight="500" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">${escapeXml(meta.series)}</text>
  </g>`;
    })
    .join('\n');

  const sheetSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${SHEET_WIDTH}" height="${sheetHeight}" viewBox="0 0 ${SHEET_WIDTH} ${sheetHeight}" fill="none" shape-rendering="geometricPrecision" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Galeria de skins da Capy — ${escapeXml(group.title)}">
${cellsSvg}
</svg>
`;

  fs.writeFileSync(path.join(assetsDir, group.file), sheetSvg, 'utf8');
}

// 3. Documento Markdown completo da galeria (docs/GALERIA_SKINS_CAPY.md)
const sectionsMd = GALLERY_GROUPS.map((group) => {
  const listLine = group.ids
    .map((id) => `\`${CAPY_SKINS_BY_ID[id].label.replace(/^Capy\s+/i, '')}\``)
    .join(' · ');

  return `## ${group.title} (${group.ids.length})

<p align="center">
  <img src="../assets/capy/${group.file}" alt="Galeria da Capy — ${group.title}" width="780" />
</p>

${listLine}
`;
}).join('\n---\n\n');

const galleryMd = `<div align="center">
  <sub>TRILHA SI · CATÁLOGO VISUAL DA MASCOTE</sub>

  <h1>Galeria de Skins da Capy (${ALL_CAPY_SKINS.length} Cosplays)</h1>

  <p>
    Todas as <strong>${ALL_CAPY_SKINS.length} fantasias vetoriais</strong> disponíveis na aplicação — que se revezam dinamicamente ao abrir o site, alternar entre os menus e avançar nas questões, simulados e flashcards.
  </p>

  <p>
    <a href="../README.md">← Voltar ao README</a>
    &nbsp;·&nbsp;
    <a href="https://higor1107.github.io/Trilha-SI/">Acessar Trilha SI Online</a>
  </p>
</div>

---

${sectionsMd}
---

<div align="center">
  <sub>Gerado diretamente de <code>src/components/mascots/CapyMascot.tsx</code> · Trilha SI</sub>
</div>
`;

const galleryDocPath = path.join(docsDir, 'GALERIA_SKINS_CAPY.md');
fs.writeFileSync(galleryDocPath, galleryMd, 'utf8');

console.log(
  `Galeria completa (${ALL_CAPY_SKINS.length} skins em ${GALLERY_GROUPS.length} pranchas SVG + ${galleryDocPath}) e favicon gerados com sucesso.`,
);
