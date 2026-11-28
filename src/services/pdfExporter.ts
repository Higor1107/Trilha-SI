import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PROJECT_META } from '../data/projectMeta';
import { ANNULLED_QUESTIONS } from '../data/questions';
import { TOPICS_BY_ID } from '../data/topics';
import type { OptionLetter, Question, QuestionVisualId } from '../types/domain';

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

const VISUAL_TEXT_SUMMARIES: Record<QuestionVisualId, string> = {
  'enade-2017-q13-cadeia-valor':
    'Diagrama da Cadeia de Valor: processos de apoio (Intranet colaborativa, Intranet de RH, Extranet com parceiros, Portais de e-commerce para fornecedores) e processos primários (Logística de entrada, Operações, Logística de saída, Marketing/Vendas, Atendimento/CRM) convergindo para Vantagem Competitiva.',
  'enade-2017-q29-bpms-niveis':
    'Fluxo entre níveis: Operacional (Setor de vendas: Apuração das vendas) -> Tático (Departamento de vendas: Comparação com o previsto) -> Estratégico (Diretoria de marketing: Revisão do plano de vendas).',
  'enade-2021-q10-redes-sociais':
    'Gráfico Social Media Trends (2019): Divulgação da marca (53,0%), Engajamento com audiência (44,2%), Aumento de vendas e clientes (38,1%), Aumento de tráfego no site/blog (35,0%) e Outro (0,3%).',
  'enade-2021-q28-governanca-fatores':
    'Diagrama de Fatores Motivadores convergindo para Governança de TI: TI como prestadora de serviços, Ambientes de negócios, Marcos de regulação, Integração Tecnológica e Segurança da informação.',
};

function sanitizeForPdf(input: string): string {
  return input
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2192/g, '->')
    .replace(/\u00B7/g, '|')
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '-');
}

export interface PdfGenerationOptions {
  questions: Question[];
  filterLabel?: string;
}

/**
 * Gera o PDF oficial do Catálogo com estética editorial minimalista:
 * fundo branco puro, margens amplas, hierarquia tipográfica limpa, tabela leve sem grades pesadas
 * e filetes laterais sutis no lugar de blocos escuros ou caixas coloridas.
 */
export function buildCatalogPdfDocument({
  questions,
  filterLabel,
}: PdfGenerationOptions): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 20;
  const contentWidth = pageWidth - marginX * 2;

  const ensureSpace = (neededMm: number, currentY: number): number => {
    if (currentY + neededMm > pageHeight - 20) {
      doc.addPage();
      return 22;
    }
    return currentY;
  };

  // Filete superior editorial fino (sem blocão escuro)
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.35);
  doc.line(marginX, 15, pageWidth - marginX, 15);
  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(0.9);
  doc.line(marginX, 15, marginX + 18, 15);

  let y = 24;

  // Cabeçalho tipográfico limpo
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('SISTEMAS DE INFORMAÇÃO  |  CATÁLOGO DE QUESTÕES E FONTES', marginX, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizeForPdf(PROJECT_META.appName), marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizeForPdf(`— ${PROJECT_META.subtitle}`), marginX + 27, y);
  y += 6.5;

  // Metadados institucionais em 2 colunas leves (sem caixas)
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.2);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 5.5;

  const leftColWidth = contentWidth * 0.56;
  const rightColX = marginX + leftColWidth + 6;
  const rightColWidth = contentWidth - leftColWidth - 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const instLines = doc.splitTextToSize(
    sanitizeForPdf(
      `${PROJECT_META.institution} — ${PROJECT_META.campus}\n${PROJECT_META.course} (${PROJECT_META.period}) · ${PROJECT_META.discipline}\nOrientação: ${PROJECT_META.professor}`,
    ),
    leftColWidth,
  );
  doc.text(instLines, marginX, y);

  const fromCourse = questions.filter((q) => q.source.origin === 'caderno-disciplina').length;
  const fromComplement = questions.length - fromCourse;

  const metaRight = doc.splitTextToSize(
    sanitizeForPdf(
      `Acervo: ${questions.length} questões (${fromCourse} ENADE disciplina · ${fromComplement} complementares)\nEmissão: ${new Date().toLocaleDateString('pt-BR')}${filterLabel ? `\nFiltro: ${filterLabel}` : ''}`,
    ),
    rightColWidth,
  );
  doc.text(metaRight, rightColX, y);

  y += Math.max(instLines.length, metaRight.length) * 3.9 + 3;

  // Linha de autores limpa
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('AUTORES', marginX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const authorsLines = doc.splitTextToSize(
    sanitizeForPdf(PROJECT_META.team.map((m) => m.name).join(', ')),
    contentWidth - 17,
  );
  doc.text(authorsLines, marginX + 17, y);
  y += authorsLines.length * 3.8 + 7;

  // Seção 1: Tabela consolidada minimalista (estilo editorial sem grades pesadas)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Índice de Fontes e Gabaritos', marginX, y);
  y += 3.5;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'plain',
    head: [['Nº', 'Prova / Seleção', 'Instituição', 'Ano', 'Ref.', 'Subtema', 'Gab.']],
    body: questions.map((q, index) => [
      String(index + 1).padStart(2, '0'),
      sanitizeForPdf(q.source.examName),
      sanitizeForPdf(q.source.institution),
      String(q.source.year),
      sanitizeForPdf(q.source.questionNumber),
      sanitizeForPdf(TOPICS_BY_ID[q.topicId].shortTitle),
      q.correctOption,
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.6,
      cellPadding: { top: 2.2, right: 2, bottom: 2.2, left: 1.5 },
      textColor: [51, 65, 85],
    },
    headStyles: {
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      fontSize: 7.5,
      fillColor: [255, 255, 255],
    },
    didDrawCell: (data) => {
      if (data.section === 'head') {
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.35);
        doc.line(
          data.cell.x,
          data.cell.y + data.cell.height,
          data.cell.x + data.cell.width,
          data.cell.y + data.cell.height,
        );
      } else if (data.section === 'body') {
        doc.setDrawColor(235, 238, 242);
        doc.setLineWidth(0.12);
        doc.line(
          data.cell.x,
          data.cell.y + data.cell.height,
          data.cell.x + data.cell.width,
          data.cell.y + data.cell.height,
        );
      }
    },
    columnStyles: {
      0: { cellWidth: 8, textColor: [148, 163, 184] },
      3: { cellWidth: 10, halign: 'center' },
      6: { cellWidth: 10, halign: 'center', fontStyle: 'bold', textColor: [22, 101, 52] },
    },
  });

  const lastTable = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  y = (lastTable?.finalY ?? y + 40) + 8;

  // Nota de auditoria minimalista (apenas filete vertical discreto à esquerda)
  if (ANNULLED_QUESTIONS.length > 0) {
    const annulled = ANNULLED_QUESTIONS[0];
    const noteText = sanitizeForPdf(
      `Nota de auditoria (${annulled.examName}, ${annulled.year} - ${annulled.questionNumber}): ${annulled.reason}`,
    );
    const noteLines = doc.splitTextToSize(noteText, contentWidth - 5);
    const noteH = noteLines.length * 3.8 + 2;
    y = ensureSpace(noteH + 8, y);

    doc.setDrawColor(180, 83, 9);
    doc.setLineWidth(0.65);
    doc.line(marginX, y - 1, marginX, y + noteH - 2);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.8);
    doc.setTextColor(120, 53, 15);
    doc.text(noteLines, marginX + 4, y + 2);
    y += noteH + 8;
  }

  // Seção 2: Caderno de Questões Comentadas (tipografia pura e limpa)
  y = ensureSpace(20, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Questões, Gabaritos e Comentários', marginX, y);
  y += 6;

  questions.forEach((q, index) => {
    y = ensureSpace(42, y);

    // Separador fino entre questões
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;

    // Título da questão com numeração minimalista
    const numStr = String(index + 1).padStart(2, '0');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(148, 163, 184);
    doc.text(numStr, marginX, y);

    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(sanitizeForPdf(q.subtopicLabel), contentWidth - 9);
    doc.text(titleLines, marginX + 8.5, y);
    y += titleLines.length * 4.3 + 1;

    // Fonte discreta
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(100, 116, 139);
    const sourceLine = sanitizeForPdf(
      `${TOPICS_BY_ID[q.topicId].title}  |  ${q.source.examName} (${q.source.institution}, ${q.source.year}, ${q.source.questionNumber})`,
    );
    const sourceLines = doc.splitTextToSize(sourceLine, contentWidth);
    doc.text(sourceLines, marginX, y);
    y += sourceLines.length * 3.6 + 3;

    // Texto-base
    if (q.contextText) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(51, 65, 85);
      const ctxLines = doc.splitTextToSize(sanitizeForPdf(q.contextText), contentWidth);
      y = ensureSpace(ctxLines.length * 4.1 + 4, y);
      doc.text(ctxLines, marginX, y);
      y += ctxLines.length * 4.1 + 2.5;
    }

    // Referência visual com filete lateral sutil (sem caixa fechada)
    if (q.visualId) {
      const summaryText = sanitizeForPdf(VISUAL_TEXT_SUMMARIES[q.visualId]);
      const visLines = doc.splitTextToSize(summaryText, contentWidth - 6);
      const visH = visLines.length * 3.8 + 1.5;
      y = ensureSpace(visH + 4, y);

      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.5);
      doc.line(marginX + 1, y - 1, marginX + 1, y + visH - 1.5);

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.9);
      doc.setTextColor(71, 85, 105);
      doc.text(visLines, marginX + 4.5, y + 2);
      y += visH + 3;
    }

    // Afirmações romanas
    if (q.statements && q.statements.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(51, 65, 85);
      for (const stmt of q.statements) {
        const stmtLines = doc.splitTextToSize(sanitizeForPdf(stmt), contentWidth - 5);
        y = ensureSpace(stmtLines.length * 3.9 + 2, y);
        doc.text(stmtLines, marginX + 4, y);
        y += stmtLines.length * 3.9 + 1.4;
      }
      y += 1.5;
    }

    // Asserção-Razão
    if (q.assertionReason) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(51, 65, 85);

      const firstLines = doc.splitTextToSize(
        sanitizeForPdf(`I. ${q.assertionReason.first}`),
        contentWidth - 5,
      );
      y = ensureSpace(firstLines.length * 3.9 + 12, y);
      doc.text(firstLines, marginX + 4, y);
      y += firstLines.length * 3.9 + 2;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(100, 116, 139);
      doc.text('PORQUE', pageWidth / 2, y, { align: 'center' });
      y += 4;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(51, 65, 85);
      const secondLines = doc.splitTextToSize(
        sanitizeForPdf(`II. ${q.assertionReason.second}`),
        contentWidth - 5,
      );
      y = ensureSpace(secondLines.length * 3.9 + 3, y);
      doc.text(secondLines, marginX + 4, y);
      y += secondLines.length * 3.9 + 2.5;
    }

    // Comando
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(15, 23, 42);
    const cmdLines = doc.splitTextToSize(sanitizeForPdf(q.command), contentWidth);
    y = ensureSpace(cmdLines.length * 4.1 + 4, y);
    doc.text(cmdLines, marginX, y);
    y += cmdLines.length * 4.1 + 2;

    // Alternativas A-E
    for (const letter of OPTION_LETTERS) {
      const isCorrect = letter === q.correctOption;
      const optionText = sanitizeForPdf(
        `${letter}) ${q.options[letter]}${isCorrect ? '  (gabarito)' : ''}`,
      );
      const optLines = doc.splitTextToSize(optionText, contentWidth - 4);
      y = ensureSpace(optLines.length * 3.9 + 1.5, y);

      doc.setFont('helvetica', isCorrect ? 'bold' : 'normal');
      doc.setFontSize(8.5);
      if (isCorrect) {
        doc.setTextColor(22, 101, 52);
      } else {
        doc.setTextColor(71, 85, 105);
      }
      doc.text(optLines, marginX + 3, y);
      y += optLines.length * 3.9 + 1.2;
    }

    // Comentário / Justificativa minimalista com filete vertical fino à esquerda
    const cleanedExplanation = q.explanation.replace(/^Gabarito:\s*[A-E](\s*\([^)]+\))?\.\s*/i, '');
    const expText = sanitizeForPdf(`Comentário (${q.correctOption}): ${cleanedExplanation}`);
    const expLines = doc.splitTextToSize(expText, contentWidth - 6);
    const expH = expLines.length * 3.9 + 2;
    y = ensureSpace(expH + 6, y);

    doc.setDrawColor(22, 121, 68);
    doc.setLineWidth(0.65);
    doc.line(marginX + 1, y + 0.5, marginX + 1, y + expH - 0.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(51, 65, 85);
    doc.text(expLines, marginX + 4.5, y + 3.5);
    y += expH + 6;
  });

  // Rodapé discreto em todas as páginas
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(235, 238, 242);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageHeight - 13, pageWidth - marginX, pageHeight - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      sanitizeForPdf(`${PROJECT_META.appName} — ${PROJECT_META.subtitle}`),
      marginX,
      pageHeight - 8.5,
    );
    doc.text(`${page} / ${totalPages}`, pageWidth - marginX, pageHeight - 8.5, {
      align: 'right',
    });
  }

  return doc;
}

export const STATIC_CATALOG_PDF_URL = './Trilha_SI_Catalogo_Oficial_AEC.pdf';
export const CATALOG_PDF_FILENAME = 'Trilha_SI_Catalogo_Oficial_AEC.pdf';

export function exportCatalogPdfBytes(options: PdfGenerationOptions): Uint8Array {
  const doc = buildCatalogPdfDocument(options);
  return new Uint8Array(doc.output('arraybuffer'));
}

export function exportCatalogPdfDataUri(options: PdfGenerationOptions): string {
  const doc = buildCatalogPdfDocument(options);
  return doc.output('datauristring');
}

export function downloadCatalogPdf(options: PdfGenerationOptions): string {
  const dataUri = exportCatalogPdfDataUri(options);
  const link = document.createElement('a');
  link.href = dataUri;
  link.download = CATALOG_PDF_FILENAME;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return dataUri;
}

export function buildCatalogMarkdown(questions: Question[]): string {
  const lines = [
    `# ${PROJECT_META.appName} — Catálogo de Questões e Fontes`,
    '',
    `- **Área temática:** ${PROJECT_META.subtitle}`,
    `- **Instituição:** ${PROJECT_META.institution} — ${PROJECT_META.campus}`,
    `- **Curso e disciplina:** ${PROJECT_META.course} (${PROJECT_META.period}) — ${PROJECT_META.discipline}`,
    `- **Orientação:** ${PROJECT_META.professor}`,
    `- **Autores:** ${PROJECT_META.team.map((m) => m.name).join(', ')}`,
    '',
    '---',
    '',
  ];

  questions.forEach((q, idx) => {
    lines.push(
      `## ${String(idx + 1).padStart(2, '0')}. ${q.subtopicLabel}`,
      `- **Subtema:** ${TOPICS_BY_ID[q.topicId].title}`,
      `- **Fonte:** ${q.source.examName} (${q.source.institution}, ${q.source.year}, ${q.source.questionNumber})`,
      `- **Gabarito:** **${q.correctOption}**`,
      '',
    );
    if (q.contextText) lines.push(q.contextText, '');
    if (q.statements) {
      q.statements.forEach((s) => lines.push(`- ${s}`));
      lines.push('');
    }
    if (q.assertionReason) {
      lines.push(
        `> **I.** ${q.assertionReason.first}`,
        '>',
        '> **PORQUE**',
        '>',
        `> **II.** ${q.assertionReason.second}`,
        '',
      );
    }
    lines.push(`**${q.command}**`, '');
    OPTION_LETTERS.forEach((letter) => {
      lines.push(
        `- **${letter})** ${q.options[letter]}${letter === q.correctOption ? ' *(gabarito)*' : ''}`,
      );
    });
    const cleanedExplanation = q.explanation.replace(/^Gabarito:\s*[A-E](\s*\([^)]+\))?\.\s*/i, '');
    lines.push('', `**Comentário:** ${cleanedExplanation}`, '', '---', '');
  });

  return `${lines.join('\n')}\n`;
}
