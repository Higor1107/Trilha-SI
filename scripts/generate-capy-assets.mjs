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
const outputDir = path.join(projectRoot, 'assets', 'capy');
const faviconPath = path.join(projectRoot, 'public', 'favicon.svg');

// Transpila CapyMascot.tsx em memória usando o esbuild já presente via Vite
const compiled = await esbuild.build({
  entryPoints: [mascotSourcePath],
  bundle: false,
  write: false,
  format: 'cjs',
  tsconfigRaw: '{}',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  loader: { '.tsx': 'tsx' },
});

const moduleCode = compiled.outputFiles[0].text;
const moduleSandbox = { exports: {} };
new Function('module', 'exports', 'React', moduleCode)(
  moduleSandbox,
  moduleSandbox.exports,
  React,
);
const { CapyMascot } = moduleSandbox.exports;

const COSTUMES = [
  { id: 'classic', mood: 'idle' },
  { id: 'mario', mood: 'idle' },
  { id: 'sonic', mood: 'focused' },
  { id: 'raiden', mood: 'focused' },
  { id: 'dexter', mood: 'thinking' },
  { id: 'harry', mood: 'idle' },
  { id: 'neo', mood: 'idle' },
  { id: 'jedi', mood: 'idle' },
];

function sanitizeStandaloneSvg(rawSvg, { viewBox, width, height } = {}) {
  let svg = rawSvg
    // Substitui a sombra com classe Tailwind por preenchimento SVG puro (compatível com GitHub Claro/Escuro)
    .replace(
      /class="fill-slate-900\/10 dark:fill-black\/35"/g,
      'fill="#0F172A" fill-opacity="0.16"',
    )
    // Remove atributos de classe/acessibilidade desnecessários em arquivo SVG estático
    .replace(/\s+class="[^"]*"/g, '')
    // Garante fonte de sistema segura para o "M" do boné do Mario no renderizador do GitHub
    .replace(/font-family="Outfit, sans-serif"/g, 'font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif"');

  if (viewBox) {
    svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${viewBox}"`);
  }
  if (width) {
    svg = svg.replace(/width="[^"]*"/, `width="${width}"`);
  }
  if (height) {
    svg = svg.replace(/height="[^"]*"/, `height="${height}"`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`;
}

fs.mkdirSync(outputDir, { recursive: true });

for (const { id, mood } of COSTUMES) {
  const markup = renderToStaticMarkup(
    React.createElement(CapyMascot, {
      costume: id,
      mood,
      size: 120,
      animate: false,
    }),
  );

  const filePath = path.join(outputDir, `capy-${id}.svg`);
  fs.writeFileSync(filePath, sanitizeStandaloneSvg(markup), 'utf8');
}

// Gera também um favicon nítido da Capy Clássica (enquadramento focado no rostinho + laranjinha)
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

// Gera uma faixa horizontal editorial minimalista com as 7 Capys da trilha (sem caixas ou bordas pesadas)
const LINEUP_ITEMS = [
  { id: 'mario', mood: 'idle', unit: '01', name: 'Mario' },
  { id: 'sonic', mood: 'focused', unit: '02', name: 'Sonic' },
  { id: 'raiden', mood: 'focused', unit: '03', name: 'Raiden' },
  { id: 'dexter', mood: 'thinking', unit: '04', name: 'Dexter' },
  { id: 'harry', mood: 'idle', unit: '05', name: 'Harry' },
  { id: 'neo', mood: 'idle', unit: '06', name: 'Neo' },
  { id: 'jedi', mood: 'idle', unit: '07', name: 'Jedi' },
];

const slotWidth = 104;
const lineupWidth = LINEUP_ITEMS.length * slotWidth;
const lineupHeight = 114;

const lineupSlots = LINEUP_ITEMS.map((item, idx) => {
  const raw = renderToStaticMarkup(
    React.createElement(CapyMascot, {
      costume: item.id,
      mood: item.mood,
      size: 76,
      animate: false,
    }),
  );
  // Extrai apenas o miolo interno do <svg>...</svg> já higienizado
  const cleanInner = sanitizeStandaloneSvg(raw)
    .replace(/^<\?xml[^>]*>\s*/i, '')
    .replace(/^<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '');

  const xCenter = idx * slotWidth + slotWidth / 2;
  const xOffset = xCenter - 38; // 76 / 2 = 38 (escala 76 / 120 = 0.6333)
  const scale = (76 / 120).toFixed(4);

  return `  <g>
    <g transform="translate(${xOffset.toFixed(1)}, 6) scale(${scale})">${cleanInner}</g>
    <text x="${xCenter}" y="97" text-anchor="middle" fill="#64748B" font-size="10.5" font-weight="600" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">${item.unit} · ${item.name}</text>
  </g>`;
}).join('\n');

const lineupSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${lineupWidth}" height="${lineupHeight}" viewBox="0 0 ${lineupWidth} ${lineupHeight}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="As 7 fantasias da Capy na trilha: Mario, Sonic, Raiden, Dexter, Harry, Neo e Jedi">
${lineupSlots}
</svg>
`;

const lineupPath = path.join(outputDir, 'capy-lineup.svg');
fs.writeFileSync(lineupPath, lineupSvg, 'utf8');

console.log(
  `8 SVGs da Capy + faixa editorial (capy-lineup.svg) exportados em ${outputDir} e favicon salvo em ${faviconPath}.`,
);
