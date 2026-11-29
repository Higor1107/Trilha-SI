import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

/**
 * 5 skins de Jujutsu Kaisen:
 * Yuji Itadori, Nobara Kugisaki, Megumi Fushiguro, Satoru Gojo e Ryomen Sukuna.
 */
export const ANIME_JUJUTSU_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  itadori: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capuz vermelho característico do moletom do Yuji descansando atrás dos ombros */}
        <path d="M27 72 C24 64, 38 62, 49 69 H71 C82 62, 96 64, 93 72 L86 80 H34 Z" fill="#B91C1C" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Uniforme azul-marinho/preto da Escola Jujutsu de Tóquio + capuz vermelho com cordões brancos */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#172033"
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Gola vermelha dobrada do moletom por dentro da jaqueta Jujutsu */}
        <path
          d="M35 72 C41 67, 79 67, 85 72 L80 82 C70 85, 50 85, 40 82 Z"
          fill="#DC2626"
          stroke="#991B1B"
          strokeWidth="0.9"
        />
        <path d="M51 73 L60 81 L69 73 Z" fill="#991B1B" />
        {/* Cordões brancos do moletom */}
        <line x1="53" y1="81" x2="51.5" y2="92" stroke="#F8FAFC" strokeWidth="1.6" />
        <line x1="67" y1="81" x2="68.5" y2="92" stroke="#F8FAFC" strokeWidth="1.6" />
        {/* Linha central da jaqueta + botão dourado em espiral da Escola Jujutsu */}
        <line x1="60" y1="84" x2="60" y2="108" stroke="#0F172A" strokeWidth="1.5" />
        <circle cx="65.5" cy="95" r="2.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas do uniforme Jujutsu + mãos naturais do Yuji */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#172033" stroke="#334155" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#172033" stroke="#334155" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Undercut escuro bem marcado nas têmporas e laterais acima das orelhas */}
        <path d="M22 44 C22 29, 36 22, 60 22 C84 22, 98 29, 98 44 L92 43 L90 34 H30 L28 43 Z" fill="#18181B" />
        {/* Cabelo rosa-salmão/coral do Yuji em mechas pontiagudas orgânicas e bagunçadas (estilo anime) */}
        <path
          d="M21 37 C20 30, 22 24, 27 21 L25 14 C32 15, 37 16, 41 18 L43 9 C49 12, 54 14, 57 16 L63 8 C67 12, 70 15, 73 17 L82 11 C84 15, 86 19, 88 21 L97 19 C97 26, 98 32, 99 37 L91 33 C87 36, 84 38, 81 40 L76 31 C72 35, 69 38, 66 40 L60 30 C56 35, 53 38, 50 40 L45 31 C40 35, 37 38, 34 39 L29 33 Z"
          fill="#F48CA8"
          stroke="#D45B7E"
          strokeWidth="0.85"
        />
        <path
          d="M35 21 C44 16, 54 16, 61 19 M67 18 C75 16, 83 18, 89 23"
          stroke="#FBCFE8"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Sobrancelhas expressivas + pequenas fendas fechadas dos olhos do Sukuna abaixo dos olhos */}
        <path d="M36 40.5 L48 42" stroke="#5C3A21" strokeWidth="1.7" />
        <path d="M84 40.5 L72 42" stroke="#5C3A21" strokeWidth="1.7" />
        <path d="M39.5 51.8 Q43 53 46.5 51.8" stroke="#5C3A21" strokeWidth="1.15" fill="none" opacity="0.85" />
        <path d="M73.5 51.8 Q77 53 80.5 51.8" stroke="#5C3A21" strokeWidth="1.15" fill="none" opacity="0.85" />
      </g>
    ),
  }),

  nobara: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Corte chanel/bob castanho-alaranjado da Nobara na altura dos ombros */}
        <path d="M23 36 C15 48, 16 66, 24 76 L32 60 Z" fill="#C25E28" stroke="#9A3412" strokeWidth="0.8" />
        <path d="M97 36 C105 48, 104 66, 96 76 L88 60 Z" fill="#C25E28" stroke="#9A3412" strokeWidth="0.8" />
        {/* Martelo icônico de ferramenta amaldiçoada à direita */}
        <line x1="90" y1="90" x2="107" y2="62" stroke="#78350F" strokeWidth="3.6" />
        <path d="M99 58 L113 66 L110 71 L96 63 Z" fill="#334155" stroke="#94A3B8" strokeWidth="0.9" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Uniforme Jujutsu azul-marinho acinturado + cinto marrom de ferramentas com pregos + saia plissada */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#172033"
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Gola alta com botão dourado Jujutsu */}
        <path d="M46 70 H74 L72 76 H48 Z" fill="#1E293B" />
        <circle cx="60" cy="76.5" r="2.3" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
        {/* Cinto largo de couro marrom com fivela e coldre de pregos prateados */}
        <rect x="30" y="90" width="60" height="5.5" rx="1.8" fill="#78350F" stroke="#451A03" strokeWidth="0.8" />
        <rect x="56" y="89.5" width="8" height="6.5" rx="1.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
        {/* Pochete lateral com 3 pregos prateados */}
        <rect x="35" y="89" width="9" height="8.5" rx="1.5" fill="#92400E" stroke="#451A03" strokeWidth="0.7" />
        <line x1="37.5" y1="84.5" x2="37.5" y2="89.5" stroke="#CBD5E1" strokeWidth="1.3" />
        <line x1="40" y1="84" x2="40" y2="89.5" stroke="#E2E8F0" strokeWidth="1.3" />
        <line x1="42.5" y1="85" x2="42.5" y2="89.5" stroke="#CBD5E1" strokeWidth="1.3" />
        {/* Pregas discretas da saia */}
        <line x1="47" y1="97" x2="46" y2="108" stroke="#334155" strokeWidth="1.2" />
        <line x1="60" y1="97" x2="60" y2="108" stroke="#334155" strokeWidth="1.2" />
        <line x1="73" y1="97" x2="74" y2="108" stroke="#334155" strokeWidth="1.2" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas do uniforme Jujutsu + mãos naturais da Nobara */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#172033" stroke="#334155" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#172033" stroke="#334155" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo laranja-castanho (ruivo-cobre) com franja assimétrica marcante jogada de lado */}
        <path
          d="M21 46 C20 22, 39 14, 60 15 C81 14, 100 22, 99 46 L93 43 C90 35, 82 32, 71 33 C60 35, 49 38, 36 33 L27 42 Z"
          fill="#D97736"
          stroke="#9A3412"
          strokeWidth="0.8"
        />
        {/* Mecha assimétrica diagonal sobre a testa */}
        <path d="M56 21 C69 22, 83 27, 92 40 L78 39 C72 33, 64 28, 56 21 Z" fill="#C25E28" />
        <path d="M36 20 C49 16, 68 17, 81 22" stroke="#FDBA74" strokeWidth="1.6" fill="none" opacity="0.85" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Sobrancelhas confiantes e olhar decidido da Nobara */}
        <path d="M36 40.5 L48.5 42.3" stroke="#7C2D12" strokeWidth="1.8" />
        <path d="M84 40.5 L71.5 42.3" stroke="#7C2D12" strokeWidth="1.8" />
      </g>
    ),
  }),

  megumi: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Silhueta selvagem "ouriço" inconfundível do cabelo preto espetado do Megumi */}
        <path
          d="M25 30 L10 18 L24 38 L8 42 L25 48 L14 58 L29 53 Z"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path
          d="M95 30 L110 18 L96 38 L112 42 L95 48 L106 58 L91 53 Z"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path
          d="M34 22 L28 6 L47 17 L57 3 L65 16 L80 4 L79 19 L94 9 L87 25 Z"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="0.8"
        />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Uniforme Jujutsu azul-marinho escuro bem alinhado e abotoado até a gola alta */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Gola alta estruturada fechada + botão dourado no centro */}
        <path d="M43 69 H77 L74 78 H46 Z" fill="#1E293B" stroke="#334155" strokeWidth="0.9" />
        <line x1="60" y1="78" x2="60" y2="108" stroke="#334155" strokeWidth="1.2" />
        <circle cx="60" cy="75.5" r="2.3" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
        <line x1="37" y1="95" x2="48" y2="95" stroke="#334155" strokeWidth="1.2" />
        <line x1="72" y1="95" x2="83" y2="95" stroke="#334155" strokeWidth="1.2" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas estruturadas do uniforme Jujutsu + mãos naturais do Megumi */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#111827" stroke="#334155" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#111827" stroke="#334155" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Franja afiada e espetada azul-preto meia-noite caindo sobre a testa do Megumi */}
        <path
          d="M22 43 C21 21, 39 14, 60 14 C81 14, 99 21, 98 43 L91 36 L85 43 L76 30 L68 41 L60 28 L52 41 L44 30 L35 43 L29 36 Z"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path d="M36 20 L45 17 M60 16 L68 18 M78 19 L86 22" stroke="#334155" strokeWidth="1.4" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos verde-azulado escuros estoicos e sobrancelhas sérias do Megumi */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#0F766E" />
            <circle cx="77" cy="47" r="3.4" fill="#0F766E" />
            <circle cx="43" cy="47" r="1.7" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.7" fill="#0F172A" />
            <circle cx="44.2" cy="45.7" r="1.1" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.7" r="1.1" fill="#FFFFFF" />
          </>
        )}
        <path d="M35 40.2 L49 42.6" stroke="#0F172A" strokeWidth="1.9" />
        <path d="M85 40.2 L71 42.6" stroke="#0F172A" strokeWidth="1.9" />
      </g>
    ),
  }),

  gojo: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo branco-neve alto em mechas afiadas e levemente curvas erguidas acima da venda */}
        <path
          d="M22 40 L16 25 C21 23, 25 22, 27 21 L22 10 C30 11, 36 13, 40 16 L39 4 C47 7, 52 10, 56 14 L60 1 C65 6, 69 10, 72 14 L79 3 C82 9, 84 13, 86 16 L96 10 C95 16, 94 20, 93 22 L104 24 L98 40 Z"
          fill="#F1F5F9"
          stroke="#94A3B8"
          strokeWidth="1.05"
        />
        {/* Camada frontal luminosa com pontas fluidas para dar profundidade */}
        <path
          d="M26 37 L25 21 C31 20, 36 20, 41 21 L44 10 C50 13, 55 15, 59 18 L63 8 C68 12, 72 15, 76 19 L84 12 C86 17, 89 20, 94 22 L94 37 Z"
          fill="#FFFFFF"
        />
        <path
          d="M36 16 L43 26 M52 12 L56 25 M68 12 L65 25 M84 16 L77 26"
          stroke="#CBD5E1"
          strokeWidth="1.15"
          fill="none"
        />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Uniforme preto elegante de gola alta do Satoru Gojo com botão dourado discreto */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 29 107, 29 103 Z"
          fill="#09090B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        {/* Gola alta justa toda preta */}
        <path d="M41 68 H79 L76 78 H44 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="0.9" />
        {/* Recorte diagonal elegante do casaco + botão dourado */}
        <path d="M55 77 L66 108" stroke="#27272A" strokeWidth="1.5" />
        <circle cx="67.5" cy="83.5" r="2.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas elegantes do uniforme do Gojo + mãos naturais */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#09090B" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#09090B" stroke="#3F3F46" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Base branca sob a borda superior da venda */}
        <path d="M23 39 C26 24, 41 18, 60 18 C79 18, 94 24, 97 39 Z" fill="#FFFFFF" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Venda preta larga cobrindo os Seis Olhos do Gojo */}
        <rect
          x="23"
          y="37"
          width="74"
          height="16.5"
          rx="4.5"
          fill="#09090B"
          stroke="#3F3F46"
          strokeWidth="1"
        />
        {/* Dobras sutis do tecido da venda preta */}
        <path d="M28 43 Q60 41 92 43" stroke="#27272A" strokeWidth="1.3" fill="none" />
        <path d="M29 49 Q60 51 91 49" stroke="#27272A" strokeWidth="1.2" fill="none" />
        {/* Pontinhas afiadas e leves de cabelo branco caindo sobre a borda superior da venda */}
        <path
          d="M24 38 L29 31 L34 40 L41 30 L49 40 L57 29 L63 41 L71 30 L79 40 L86 31 L91 39 L96 37 L93 30 C79 24, 41 24, 27 30 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.7"
        />
      </g>
    ),
  }),

  sukuna: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mesmo cabelo rosa-coral do Yuji, porém espetado para cima e para trás (camada traseira de mechas afiadas) */}
        <path
          d="M22 39 L15 26 L23 23 L19 12 L31 15 L36 4 L47 12 L56 2 L64 11 L74 2 L80 13 L92 5 L90 16 L102 14 L96 25 L105 27 L98 39 Z"
          fill="#E96A93"
          stroke="#B83B65"
          strokeWidth="0.9"
        />
        {/* Abas claras fluidas do quimono tradicional */}
        <path d="M25 76 L21 107 H99 L95 76 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Quimono tradicional branco-marfim aberto com lapela preta larga + faixa obi preta com cordão carmesim */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 29 107, 29 103 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Peito aberto expondo musculatura e marcas negras características do Sukuna */}
        <polygon points="42,72 78,72 60,94" fill="#C69C78" />
        {/* Lapela grossa preta do quimono */}
        <path d="M41 72 L60 95 L79 72" stroke="#111827" strokeWidth="3.8" fill="none" />
        {/* Marcas negras amaldiçoadas no peito e clavícula (arcos concêntricos + linha vertical) */}
        <path d="M48 75.5 Q60 79 72 75.5" stroke="#111827" strokeWidth="1.9" fill="none" />
        <path d="M51.5 81 Q60 84 68.5 81" stroke="#111827" strokeWidth="1.8" fill="none" />
        <path d="M55 86.5 Q60 89 65 86.5" stroke="#111827" strokeWidth="1.5" fill="none" />
        <line x1="60" y1="77" x2="60" y2="91" stroke="#111827" strokeWidth="1.4" />
        {/* Faixa obi preta com cordão tradicional vermelho-carmesim (obijime) amarrado no centro */}
        <rect x="30" y="93" width="60" height="7.2" rx="2" fill="#111827" />
        <line x1="32" y1="96.6" x2="88" y2="96.6" stroke="#B91C1C" strokeWidth="2.1" />
        <circle cx="60" cy="96.6" r="2.2" fill="#DC2626" stroke="#111827" strokeWidth="0.7" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas largas curtas do quimono + antebraços expostos com as faixas negras duplas amaldiçoadas do Sukuna */}
        <rect x="27.5" y="88" width="10" height="15.5" rx="5" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="82.5" y="88" width="10" height="15.5" rx="5" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="27.5" y="91" width="10" height="2.3" fill="#111827" />
        <rect x="27.5" y="95.5" width="10" height="2.3" fill="#111827" />
        <rect x="82.5" y="91" width="10" height="2.3" fill="#111827" />
        <rect x="82.5" y="95.5" width="10" height="2.3" fill="#111827" />
        <rect x="26" y="79" width="12.5" height="11" rx="4.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
        <rect x="81.5" y="79" width="12.5" height="11" rx="4.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Undercut escuro bem marcado nas têmporas (idêntico ao do Yuji) */}
        <path d="M22 44 C22 31, 29 25, 36 25 L31 39 L28 43 Z" fill="#18181B" />
        <path d="M98 44 C98 31, 91 25, 84 25 L89 39 L92 43 Z" fill="#18181B" />
        {/* Mesmo cabelo rosa-salmão/coral espetado do Yuji, jogado/espetado para cima e para trás, expondo a testa */}
        <path
          d="M23 37 L19 25 L27 23 L25 13 L37 16 L43 7 L53 14 L60 5 L67 14 L77 7 L83 16 L95 13 L93 23 L101 25 L97 37 C91 28, 79 23, 60 23 C41 23, 29 28, 23 37 Z"
          fill="#F48CA8"
          stroke="#D45B7E"
          strokeWidth="0.85"
        />
        {/* Linhas de fluxo penteadas para cima e para trás + reflexo claro */}
        <path
          d="M36 23 L32 14 M48 21 L46 11 M60 21 L60 9 M72 21 L74 11 M84 23 L88 14"
          stroke="#D45B7E"
          strokeWidth="1.05"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M38 18 C48 13, 72 13, 82 18"
          stroke="#FBCFE8"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Marca geométrica autêntica na testa do Sukuna (arcos duplos + triângulo/eixo central) */}
        <path d="M44 30.5 Q60 36.5 76 30.5" stroke="#111827" strokeWidth="2.3" fill="none" />
        <path d="M51 27.5 L60 32.5 L69 27.5" stroke="#111827" strokeWidth="1.9" fill="none" />
        {/* Barra horizontal negra na ponte do nariz */}
        <line x1="51.5" y1="52.5" x2="68.5" y2="52.5" stroke="#111827" strokeWidth="2.1" />
        {/* Marcas curvas finas sob os olhos (fendas fechadas + faixas nas bochechas) */}
        <path d="M38.5 52.8 Q43 54.6 47.5 52.8" stroke="#111827" strokeWidth="1.7" fill="none" />
        <path d="M72.5 52.8 Q77 54.6 81.5 52.8" stroke="#111827" strokeWidth="1.7" fill="none" />
        <path d="M27 51 Q33 54.5 31 61" stroke="#111827" strokeWidth="2.1" fill="none" />
        <path d="M93 51 Q87 54.5 89 61" stroke="#111827" strokeWidth="2.1" fill="none" />
        {/* Sobrancelhas ferozes */}
        <path d="M35 39.8 L49.5 43.2" stroke="#111827" strokeWidth="2.1" />
        <path d="M85 39.8 L70.5 43.2" stroke="#111827" strokeWidth="2.1" />
        {/* APENAS DOIS OLHOS VERMELHOS INTENSOS (forma receptáculo fiel!) */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#DC2626" stroke="#111827" strokeWidth="0.9" />
            <circle cx="77" cy="47" r="3.4" fill="#DC2626" stroke="#111827" strokeWidth="0.9" />
            <circle cx="43" cy="47" r="1.4" fill="#111827" />
            <circle cx="77" cy="47" r="1.4" fill="#111827" />
            <circle cx="44.1" cy="45.8" r="0.95" fill="#FECACA" />
            <circle cx="78.1" cy="45.8" r="0.95" fill="#FECACA" />
          </>
        )}
      </g>
    ),
  }),
};
