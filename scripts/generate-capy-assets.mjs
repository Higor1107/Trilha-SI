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
const faviconPath = path.join(projectRoot, 'public', 'favicon.svg');

// Empacota CapyMascot.tsx + módulos de skins em memória usando esbuild (sem incluir React)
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
const { CapyMascot } = moduleSandbox.exports;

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

// Gera o favicon nítido da Capy Clássica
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

console.log(`Favicon da Capy gerado com sucesso em ${faviconPath}.`);
