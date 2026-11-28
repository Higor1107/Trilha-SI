<div align="center">
  <sub>SISTEMAS DE INFORMAÇÃO · TRILHA INTERATIVA DE ESTUDOS</sub>

  <h1>Trilha SI</h1>

  <p><strong>Gestão, Organizações e Sociedade</strong></p>

  <p>
    Plataforma web minimalista de estudo e revisão com 25 questões oficiais comentadas do ENADE e concursos recentes, diagramas vetoriais, simulado diagnóstico, flashcards 3D, catálogo editorial em PDF e 50 cosplays rotativos da mascote Capy.
  </p>

  <p>
    <a href="https://higor1107.github.io/Trilha-SI/" target="_blank" rel="noopener noreferrer">
      <img src="./assets/capy/capy-cta-pages.svg" alt="Capy Clássica apontando: Clique aqui — Acessar Trilha SI Online" width="480" />
    </a>
  </p>

  <p>
    <a href="./docs/GALERIA_SKINS_CAPY.md">
      <img src="./assets/capy/btn-galeria-skins.svg" alt="Ver Galeria das 50 Skins da Capy" width="320" />
    </a>
  </p>

  <p>
    <a href="https://higor1107.github.io/Trilha-SI/">Aplicação Online</a>
    &nbsp;·&nbsp;
    <a href="./docs/GALERIA_SKINS_CAPY.md">Galeria de Skins (50)</a>
    &nbsp;·&nbsp;
    <a href="#trilha-de-7-unidades">Trilha</a>
    &nbsp;·&nbsp;
    <a href="./docs/Trilha_SI_Catalogo_Oficial_AEC.pdf">Catálogo PDF</a>
    &nbsp;·&nbsp;
    <a href="#desenvolvimento-e-publicação">Execução Local</a>
    &nbsp;·&nbsp;
    <a href="#contexto-acadêmico-e-autores">Autores</a>
  </p>
</div>

---

## Trilha de 7 Unidades

O conteúdo é organizado em sete unidades temáticas percorridas em trilha interativa com progresso persistente (`XP`, ofensiva, níveis e meta diária). Ao abrir a aplicação e navegar pelos menus, a mascote **Capy** reveza dinamicamente entre **50 fantasias** de animes, séries, filmes, jogos e quadrinhos.

| Unidade | Eixo temático | Conceitos-chave |
| :--- | :--- | :--- |
| **01** | Gestão de Projetos de TI | PMBOK, ciclo de vida, EAP (WBS), riscos e escopo |
| **02** | Governança de TI | ISO/IEC 38500, COBIT, ITIL, SLA, compliance e Lei SOX |
| **03** | Sistemas de Informação nas Organizações | Cadeia de valor, ASI, ERP/WMS, BPMS e SIG |
| **04** | Ética em Tecnologia | Conduta profissional, responsabilidade e ética em IA |
| **05** | Legislação Digital | LGPD (anonimização, dados sensíveis) e Marco Civil |
| **06** | Inovação e Transformação Digital | Inteligência competitiva, Design Thinking e Marketplace |
| **07** | Impactos Sociais da Tecnologia | Cidades inteligentes, IoT, PIX e exclusão digital |

---

## Principais Recursos

- **Estudo guiado (`#estudo`)** — 25 questões oficiais comentadas (16 extraídas dos cadernos ENADE 2017/2021 da disciplina e 9 complementares verificadas de ENADE, CESGRANRIO e FGV), com dicas progressivas, atalhos de teclado (`A`–`E`, `D`, `Enter`) e 4 diagramas/gráficos originais em SVG adaptados aos modos claro e escuro.
- **Simulado estilo ENADE (`#simulado`)** — seleção balanceada entre os 7 eixos temáticos (5 ou 10 questões), cronômetro opcional, histórico local e diagnóstico de desempenho por unidade.
- **Flashcards interativos 3D (`#flashcards`)** — 14 cartões viráveis de revisão conceitual com pontos de atenção para prova e filtro por unidade.
- **Catálogo oficial e PDF (`#catalogo`)** — busca em tempo real, prévia editorial A4 integrada e download em `.pdf` e `.md`.
- **Revezamento dinâmico da Capy** — 50 skins vetoriais originais que se revezam automaticamente a cada visita, troca de menu e interação nas atividades.

---

## Catálogo Oficial e Fontes

Todas as questões mantêm rastreabilidade completa de banca, ano, gabarito oficial e justificativa técnica, incluindo a nota de auditoria referente à **Questão 14 do ENADE 2017**, oficialmente anulada pelo INEP e mantida fora do quiz pontuado.

- [Trilha_SI_Catalogo_Oficial_AEC.pdf](./docs/Trilha_SI_Catalogo_Oficial_AEC.pdf) — caderno editorial minimalista em PDF (13 páginas)
- [REGISTRO_QUESTOES_E_FONTES.md](./docs/REGISTRO_QUESTOES_E_FONTES.md) — índice completo em Markdown

---

## Desenvolvimento e Publicação

Construído com **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **jsPDF** e **Vitest**, em arquitetura 100% estática pronta para **GitHub Pages** (`base: './'`, navegação por hash e deploy contínuo em [`deploy-pages.yml`](./.github/workflows/deploy-pages.yml)).

Pré-requisito: **Node.js 20+**.

```bash
npm install
npm run dev          # ambiente local de desenvolvimento
npm run verify       # typecheck + testes automatizados + build de produção
npm run docs:catalog # regera o catálogo oficial em Markdown e PDF
```

---

## Contexto Acadêmico e Autores

Desenvolvido como **Atividade Extensionista Curricularizada (AEC)** no curso de **Bacharelado em Sistemas de Informação (8º Período)** da **Universidade do Estado de Minas Gerais (UEMG — Unidade Carangola)**, na disciplina *Tópicos em Sistemas de Informação*, sob orientação da **Profa. Clarete Aparecida Diniz Gomes**.

**Equipe responsável**

Gabriel Sanches de Souza · Heitor Barreto Campos dos Santos · Higor Silva Monteiro de Souza · Luiza de Paulo Araújo · Rafael Da Felicidade Barbosa

Distribuído sob a [Licença MIT](./LICENSE).

---

<div align="center">
  <sub>Trilha SI · <a href="https://higor1107.github.io/Trilha-SI/">higor1107.github.io/Trilha-SI</a> · UEMG Carangola</sub>
</div>
