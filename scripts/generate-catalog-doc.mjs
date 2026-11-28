import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function generateCatalogMarkdown() {
  const server = await createServer({
    root: projectRoot,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const [{ ALL_QUESTIONS, ANNULLED_QUESTIONS, BANK_STATS }, { PROJECT_META }, { TOPICS_BY_ID }] =
      await Promise.all([
        server.ssrLoadModule('/src/data/questions/index.ts'),
        server.ssrLoadModule('/src/data/projectMeta.ts'),
        server.ssrLoadModule('/src/data/topics.ts'),
      ]);

    const lines = [
      `# ${PROJECT_META.appName} — Registro Oficial de Questões, Fontes e Justificativas`,
      '',
      `> **Instituição:** ${PROJECT_META.institution} — ${PROJECT_META.campus}  `,
      `> **Curso / Disciplina:** ${PROJECT_META.course} (${PROJECT_META.period}) — ${PROJECT_META.discipline}  `,
      `> **Atividade:** ${PROJECT_META.activityType}  `,
      `> **Docente:** ${PROJECT_META.professor}  `,
      `> **Área Temática:** ${PROJECT_META.thematicArea}  `,
      `> **Equipe:** ${PROJECT_META.team.map((m) => m.name).join(', ')}`,
      '',
      '---',
      '',
      '## 1. Resumo Quantitativo e Auditoria da Base',
      '',
      `- **Total de questões ativas:** ${BANK_STATS.totalActive}`,
      `- **Extraídas dos Cadernos da Disciplina (ENADE 2017/2021):** ${BANK_STATS.fromCourseNotebooks}`,
      `- **Questões complementares verificadas (ENADE e Concursos Públicos):** ${BANK_STATS.fromVerifiedComplement}`,
      `- **Questões de provas ENADE:** ${BANK_STATS.enadeCount}`,
      `- **Questões de concursos públicos (CESGRANRIO / FGV):** ${BANK_STATS.concursoCount}`,
      `- **Questões anuladas documentadas (excluídas da pontuação):** ${BANK_STATS.annulledDocumented}`,
      '',
      '### Tabela Consolidada de Fontes',
      '',
      '| # | Prova / Processo Seletivo | Instituição | Ano | Nº | Subtema | Origem | Gabarito |',
      '| :-: | :--- | :--- | :-: | :--- | :--- | :--- | :-: |',
    ];

    ALL_QUESTIONS.forEach((q, idx) => {
      const originLabel =
        q.source.origin === 'caderno-disciplina'
          ? 'Caderno da Disciplina'
          : 'Complementar Verificada';
      lines.push(
        `| ${String(idx + 1).padStart(2, '0')} | ${q.source.examName} | ${q.source.institution} | ${q.source.year} | ${q.source.questionNumber} | ${TOPICS_BY_ID[q.topicId].shortTitle} | ${originLabel} | **${q.correctOption}** |`,
      );
    });

    lines.push('', '### Registro de Questão Anulada Oficialmente', '');
    for (const annulled of ANNULLED_QUESTIONS) {
      lines.push(
        `- **${annulled.examName} (${annulled.year} · ${annulled.questionNumber})** — *${annulled.courseNotebook}* (${annulled.topicTitle}): ${annulled.reason}`,
      );
    }

    lines.push('', '---', '', '## 2. Caderno Completo de Questões Comentadas', '');

    ALL_QUESTIONS.forEach((q, idx) => {
      lines.push(
        `### ${String(idx + 1).padStart(2, '0')}. ${q.subtopicLabel}`,
        '',
        `- **Área / Subtema:** ${TOPICS_BY_ID[q.topicId].title}`,
        `- **Fonte:** ${q.source.examName} | ${q.source.institution} | ${q.source.year} | ${q.source.questionNumber}${q.source.courseNotebook ? ` (${q.source.courseNotebook})` : ''}`,
        `- **Dificuldade:** ${q.difficulty} | **Gabarito Oficial:** **${q.correctOption}**`,
        '',
      );

      if (q.contextText) {
        lines.push(q.contextText, '');
      }
      if (q.contextCitation) {
        lines.push(`*${q.contextCitation}*`, '');
      }
      if (q.visualCaption) {
        lines.push(`> *Elemento visual renderizado na plataforma:* ${q.visualCaption}`, '');
      }
      if (q.statements) {
        for (const s of q.statements) {
          lines.push(`- ${s}`);
        }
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
      for (const letter of ['A', 'B', 'C', 'D', 'E']) {
        const mark = letter === q.correctOption ? ' ✅' : '';
        lines.push(`- **${letter})** ${q.options[letter]}${mark}`);
      }

      lines.push(
        '',
        `**Justificativa:** ${q.explanation}`,
        '',
        '---',
        '',
      );
    });

    const outDir = path.join(projectRoot, 'docs');
    await fs.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, 'REGISTRO_QUESTOES_E_FONTES.md');
    await fs.writeFile(outPath, `${lines.join('\n')}\n`, 'utf8');
    console.log(`Catálogo gerado com sucesso em: ${outPath}`);
  } finally {
    await server.close();
  }
}

generateCatalogMarkdown().catch((err) => {
  console.error('Erro ao gerar catálogo de questões:', err);
  process.exit(1);
});
