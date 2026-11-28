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
  { id: 'link', mood: 'idle' },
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

console.log(`8 SVGs da Capy exportados em ${outputDir} e favicon salvo em ${faviconPath}.`);
