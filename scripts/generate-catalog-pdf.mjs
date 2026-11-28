import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function generatePdfArtifact() {
  const server = await createServer({
    root: projectRoot,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const [{ ALL_QUESTIONS }, { exportCatalogPdfBytes }] = await Promise.all([
      server.ssrLoadModule('/src/data/questions/index.ts'),
      server.ssrLoadModule('/src/services/pdfExporter.ts'),
    ]);

    const pdfBytes = exportCatalogPdfBytes({ questions: ALL_QUESTIONS });
    const buffer = Buffer.from(pdfBytes);

    const docsDir = path.join(projectRoot, 'docs');
    const publicDir = path.join(projectRoot, 'public');
    await Promise.all([
      fs.mkdir(docsDir, { recursive: true }),
      fs.mkdir(publicDir, { recursive: true }),
    ]);

    const docsPath = path.join(docsDir, 'Trilha_SI_Catalogo_Oficial_AEC.pdf');
    const publicPath = path.join(publicDir, 'Trilha_SI_Catalogo_Oficial_AEC.pdf');

    await Promise.all([fs.writeFile(docsPath, buffer), fs.writeFile(publicPath, buffer)]);
    console.log(
      `PDF oficial gerado com sucesso (${pdfBytes.byteLength} bytes) em docs/ e public/.`,
    );
  } finally {
    await server.close();
  }
}

generatePdfArtifact().catch((err) => {
  console.error('Erro ao gerar PDF oficial:', err);
  process.exit(1);
});
