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
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Undercut escuro nas laterais (diferencial autêntico do cabelo do Itadori) */}
        <path d="M23 41 C24 27, 38 22, 60 22 C82 22, 96 27, 97 41 L92 36 H28 Z" fill="#18181B" />
        {/* Cabelo rosa-salmão/chiclete espetado e bagunçado no topo com franja caída */}
        <path
          d="M21 38 L22 25 L31 24 L35 13 L47 19 L56 9 L66 18 L78 11 L83 22 L95 19 L93 30 L99 38 L90 33 L82 38 L74 29 L65 37 L58 28 L49 38 L42 30 L34 38 L27 33 Z"
          fill="#F472B6"
          stroke="#DB2777"
          strokeWidth="0.8"
        />
        <path d="M38 19 L46 15 M56 15 L65 13 M74 18 L82 15" stroke="#FBCFE8" strokeWidth="1.4" fill="none" />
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
        {/* Cabelo branco-neve alto e agressivamente espetado para cima acima da venda (silhueta icônica do Gojo!) */}
        <path
          d="M21 40 L17 24 L27 22 L25 9 L39 16 L47 3 L57 13 L66 2 L74 14 L87 5 L88 18 L101 16 L96 29 L101 39 Z"
          fill="#F8FAFC"
          stroke="#94A3B8"
          strokeWidth="1.1"
        />
        <path
          d="M36 17 L46 9 M57 13 L65 7 M75 15 L84 10"
          stroke="#CBD5E1"
          strokeWidth="1.4"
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
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mechas frontais brancas caindo sobre a borda superior da venda */}
        <path
          d="M22 39 L27 27 L37 35 L46 25 L56 36 L65 25 L75 36 L85 26 L94 35 L98 39 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Venda preta larga e limpa cobrindo completamente os Seis Olhos do Gojo */}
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
        <path d="M28 42.5 Q60 40.5 92 42.5" stroke="#27272A" strokeWidth="1.3" fill="none" />
        <path d="M29 49 Q60 51 91 49" stroke="#27272A" strokeWidth="1.2" fill="none" />
      </g>
    ),
  }),

  sukuna: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo rosa-magenta espetado jogado para trás do Rei das Maldições */}
        <path
          d="M23 39 L19 25 L29 22 L33 10 L46 16 L58 6 L70 16 L84 10 L89 22 L100 25 L97 39 Z"
          fill="#EC4899"
          stroke="#BE185D"
          strokeWidth="0.9"
        />
        {/* Abas claras do quimono tradicional */}
        <path d="M25 76 L21 107 H99 L95 76 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Quimono tradicional branco-marfim aberto com borda preta larga + marcas amaldiçoadas no peito + faixa preta */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 29 107, 29 103 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Peito aberto mostrando a pelagem + marcas negras do Sukuna */}
        <polygon points="44,72 76,72 60,94" fill="#C69C78" />
        <path d="M43 72 L60 94 L77 72" stroke="#111827" strokeWidth="3.6" fill="none" />
        {/* Marcas negras amaldiçoadas no peito exposto */}
        <path d="M51 77 Q60 80 69 77" stroke="#111827" strokeWidth="1.8" fill="none" />
        <path d="M54 83 Q60 85.5 66 83" stroke="#111827" strokeWidth="1.6" fill="none" />
        {/* Faixa obi preta larga */}
        <rect x="30" y="93" width="60" height="7" rx="2" fill="#111827" />
        <line x1="36" y1="96.5" x2="84" y2="96.5" stroke="#374151" strokeWidth="1.2" />
      </g>
    ),
    paws: (
      <g>
        {/* Patinhas com as faixas pretas amaldiçoadas duplas nos pulsos do Sukuna */}
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="31" y="90" width="10" height="2.2" fill="#111827" />
        <rect x="31" y="94.5" width="10" height="2.2" fill="#111827" />
        <rect x="79" y="90" width="10" height="2.2" fill="#111827" />
        <rect x="79" y="94.5" width="10" height="2.2" fill="#111827" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo rosa-magenta penteado para trás deixando a testa e as marcas totalmente expostas */}
        <path
          d="M23 41 C23 23, 39 14, 60 14 C81 14, 97 23, 97 41 C91 31, 80 25, 60 25 C40 25, 29 31, 23 41 Z"
          fill="#F472B6"
          stroke="#BE185D"
          strokeWidth="0.8"
        />
        <path d="M37 19 C50 15, 70 15, 83 19" stroke="#FBCFE8" strokeWidth="1.6" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Marcas negras amaldiçoadas icônicas do Ryomen Sukuna na testa, ponte do nariz e bochechas */}
        <path d="M46 31 Q60 36 74 31" stroke="#111827" strokeWidth="2.4" fill="none" />
        <path d="M51 28 Q60 32 69 28" stroke="#111827" strokeWidth="1.6" fill="none" />
        <line x1="52.5" y1="52.5" x2="67.5" y2="52.5" stroke="#111827" strokeWidth="2.1" />
        {/* Marcas curvas laterais nas bochechas */}
        <path d="M27 52 Q33 55 31 61" stroke="#111827" strokeWidth="2.1" fill="none" />
        <path d="M93 52 Q87 55 89 61" stroke="#111827" strokeWidth="2.1" fill="none" />
        {/* Sobrancelhas ferozes */}
        <path d="M35 40 L49 43" stroke="#111827" strokeWidth="2" />
        <path d="M85 40 L71 43" stroke="#111827" strokeWidth="2" />
        {/* QUATRO OLHOS VERMELHOS DO SUKUNA (2 principais + 2 menores logo abaixo!) */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.3" fill="#DC2626" stroke="#111827" strokeWidth="0.8" />
            <circle cx="77" cy="47" r="3.3" fill="#DC2626" stroke="#111827" strokeWidth="0.8" />
            <circle cx="43" cy="47" r="1.35" fill="#111827" />
            <circle cx="77" cy="47" r="1.35" fill="#111827" />
            <circle cx="44" cy="46" r="0.9" fill="#FECACA" />
            <circle cx="78" cy="46" r="0.9" fill="#FECACA" />
            {/* Segundo par de olhos vermelhos menores embaixo */}
            <ellipse cx="43" cy="53.5" rx="3" ry="1.6" fill="#DC2626" stroke="#111827" strokeWidth="0.8" />
            <ellipse cx="77" cy="53.5" rx="3" ry="1.6" fill="#DC2626" stroke="#111827" strokeWidth="0.8" />
            <circle cx="43" cy="53.5" r="0.8" fill="#111827" />
            <circle cx="77" cy="53.5" r="0.8" fill="#111827" />
          </>
        )}
      </g>
    ),
  }),
};
