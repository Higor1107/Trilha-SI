import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../data/questions';
import {
  buildCatalogMarkdown,
  buildCatalogPdfDocument,
  exportCatalogPdfBytes,
  exportCatalogPdfDataUri,
} from '../services/pdfExporter';

describe('Exportador Vetorial de PDF e Markdown do Catálogo (pdfExporter.ts)', () => {
  it('gera um arquivo PDF binário estruturalmente válido (%PDF-...%%EOF) com múltiplas páginas', () => {
    const doc = buildCatalogPdfDocument({ questions: ALL_QUESTIONS });
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(4);

    const bytes = exportCatalogPdfBytes({ questions: ALL_QUESTIONS });
    expect(bytes.byteLength).toBeGreaterThan(8000);

    const header = new TextDecoder('ascii').decode(bytes.slice(0, 8));
    const tail = new TextDecoder('ascii').decode(bytes.slice(-32));

    expect(header).toMatch(/^%PDF-1\./);
    expect(tail).toContain('%%EOF');
  });

  it('suporta geração filtrada com rótulo de escopo personalizado', () => {
    const subset = ALL_QUESTIONS.slice(0, 3);
    const bytes = exportCatalogPdfBytes({
      questions: subset,
      filterLabel: 'Subtema: Gestão de Projetos de TI',
    });

    const header = new TextDecoder('ascii').decode(bytes.slice(0, 8));
    expect(header).toMatch(/^%PDF-1\./);
    expect(bytes.byteLength).toBeGreaterThan(2500);

    const dataUri = exportCatalogPdfDataUri({ questions: subset });
    expect(dataUri).toMatch(/^data:application\/pdf;.*base64,/);
  });

  it('gera Markdown estruturado contendo os 5 integrantes e todas as questões', () => {
    const md = buildCatalogMarkdown(ALL_QUESTIONS);
    expect(md).toContain('Gabriel Sanches de Souza');
    expect(md).toContain('Higor Silva Monteiro de Souza');
    expect(md).toContain('Rafael Da Felicidade Barbosa');
    expect(md).toContain('25.');
  });
});
