import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

export const ANIME_SEINEN_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  loid: () => ({
    body: (
      <g>
        {/* Terno verde-sálvia elegante do Loid Forger + camisa branca + gravata vermelha + broche WISE */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#6B7C67"
        />
        <polygon points="50,73 70,73 60,92" fill="#F8FAFC" />
        <polygon points="58,74 62,74 61.5,89 60,91 58.5,89" fill="#B91C1C" />
        <path d="M46 73 L56 91 L48 92 L41 77 Z" fill="#556652" />
        <path d="M74 73 L64 91 L72 92 L79 77 Z" fill="#556652" />
        <circle cx="74" cy="83" r="2.2" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro claro penteado para o lado do Loid */}
        <path
          d="M24 40 C26 21, 45 16, 62 17 C79 18, 94 24, 96 40 C86 31, 74 30, 62 32 C49 34, 37 31, 24 40 Z"
          fill="#F3D97C"
        />
        <path d="M40 22 C54 19, 70 20, 82 27" stroke="#FEF08A" strokeWidth="1.5" fill="none" />
      </g>
    ),
  }),

  guts: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Espada Matadora de Dragões (Dragonslayer) gigante nas costas + capa preta */}
        <path d="M22 76 L18 108 H102 L98 76 Z" fill="#111827" />
        <path d="M76 76 L102 6 L118 14 L94 82 Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.1" />
        <path d="M88 76 L112 11 L118 14 L94 82 Z" fill="#94A3B8" />
        <rect x="74" y="74" width="16" height="4.5" rx="1.2" transform="rotate(-24 74 74)" fill="#1E293B" />
      </g>
    ),
    body: (
      <g>
        {/* Armadura escura do Espadachim Negro com faixa diagonal */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth="1"
        />
        <path d="M36 75 H84 L79 92 H41 Z" fill="#334155" />
        <line x1="40" y1="74" x2="80" y2="106" stroke="#78350F" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="56" cy="87" r="2.2" fill="#CBD5E1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto espetado com a mecha branca característica na frente */}
        <path
          d="M22 40 L24 25 L34 27 L41 16 L52 23 L61 14 L71 23 L82 16 L88 27 L98 25 L97 40 C86 33, 74 31, 60 31 C46 31, 34 33, 22 40 Z"
          fill="#111827"
        />
        <path d="M62 18 L69 24 L65 32 L58 29 Z" fill="#E2E8F0" />
      </g>
    ),
    face: (
      <g>
        {/* Olho direito fechado com cicatriz + cicatriz no nariz */}
        {mood !== 'celebrating' && (
          <>
            <rect x="37" y="42" width="12" height="9" rx="3" fill="#B3825B" />
            <line x1="38.5" y1="47" x2="47.5" y2="47" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        <line x1="54" y1="52" x2="66" y2="54" stroke="#7F1D1D" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    ),
  }),

  musashi: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Bokken / Katana de madeira nas costas + mechas soltas selvagens */}
        <line x1="86" y1="72" x2="111" y2="18" stroke="#92400E" strokeWidth="4.5" />
        <line x1="88" y1="68" x2="110" y2="20" stroke="#B45309" strokeWidth="1.6" />
        <path d="M22 38 C16 52, 18 65, 25 74 L30 56 Z" fill="#1F2937" />
        <path d="M98 38 C104 52, 102 65, 95 74 L90 56 Z" fill="#1F2937" />
      </g>
    ),
    body: (
      <g>
        {/* Quimono índigo desgastado de ronin com faixa branca */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 103 Z"
          fill="#1E293B"
        />
        <path d="M43 73 L70 96" stroke="#475569" strokeWidth="3.5" />
        <path d="M77 73 L50 96" stroke="#334155" strokeWidth="3.5" />
        <rect x="31" y="92" width="58" height="6" rx="2" fill="#E5E7EB" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Coque samurai bagunçado (chonmage/topknot) + faixa hachimaki branca */}
        <circle cx="60" cy="14" r="8" fill="#1F2937" />
        <rect x="54" y="18" width="12" height="3" rx="1.5" fill="#F8FAFC" />
        <path
          d="M22 42 C23 22, 41 16, 60 16 C79 16, 97 22, 98 42 L89 35 L79 39 L69 31 L60 36 L51 31 L41 39 L31 35 Z"
          fill="#1F2937"
        />
        <rect x="25" y="29" width="70" height="5" rx="2.5" fill="#F8FAFC" />
      </g>
    ),
  }),

  agni: (_mood, animate) => ({
    back: (
      <g className={animate ? 'capy-sparkle' : ''}>
        {/* Chamas eternas do Fire Punch engolfando metade direita do corpo e cabeça */}
        <path
          d="M62 18 C70 6, 86 8, 94 20 C106 20, 112 34, 106 48 C114 58, 112 76, 102 86 C108 94, 102 106, 90 108 L60 108 V18 Z"
          fill="#EA580C"
        />
        <path
          d="M66 22 C74 12, 86 16, 90 26 C100 28, 104 40, 99 50 C105 58, 104 72, 96 82 L64 82 Z"
          fill="#F97316"
        />
      </g>
    ),
    body: (
      <g>
        {/* Metade direita em chamas vivas, metade esquerda sóbria */}
        <path d="M60 72 H88 L90 103 C90 107, 84 109, 77 109 H60 Z" fill="#F97316" />
        <path d="M66 76 C74 72, 84 78, 84 90 C84 100, 76 104, 66 102 Z" fill="#FDE047" opacity="0.85" />
        <path d="M31 94 H89 L89 104 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 104 Z" fill="#374151" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro-palha do lado esquerdo + fogo vivo no lado direito */}
        <path d="M24 41 C25 22, 43 17, 60 18 V33 C46 32, 34 34, 24 41 Z" fill="#E7D8C5" />
        <path
          d="M58 29 C60 14, 73 9, 82 18 C90 13, 98 22, 96 34 C103 39, 101 52, 94 58 C97 65, 92 74, 82 75 C74 70, 68 62, 66 50 C64 42, 62 34, 58 29 Z"
          fill="#F97316"
        />
        <path
          d="M66 30 C70 20, 80 18, 85 26 C92 25, 95 34, 91 44 C94 50, 90 60, 83 63 C77 56, 73 45, 72 36 Z"
          fill="#FACC15"
        />
      </g>
    ),
  }),

  dracula: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Gola alta vampírica preta forrada de carmesim + capa */}
        <path d="M16 44 L34 68 L22 108 H98 L86 68 L104 44 L84 62 H36 Z" fill="#111827" />
        <path d="M21 48 L36 68 H84 L99 48 L83 62 H37 Z" fill="#991B1B" />
      </g>
    ),
    body: (
      <g>
        {/* Colete bordô aristocrático com jabô e broche de rubi */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#111827"
        />
        <path d="M44 74 H76 L74 107 H46 Z" fill="#7F1D1D" />
        <polygon points="53,74 67,74 60,88" fill="#F8FAFC" />
        <circle cx="60" cy="83" r="3" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo aristocrático branco-prateado penteado para trás com bico de viúva */}
        <path
          d="M22 44 C22 21, 41 15, 60 16 C79 15, 98 21, 98 44 C90 34, 78 30, 68 31 L60 37 L52 31 C42 30, 30 34, 22 44 Z"
          fill="#E2E8F0"
        />
      </g>
    ),
    face: (
      <g>
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="2.7" fill="#DC2626" />
            <circle cx="77" cy="47" r="2.7" fill="#DC2626" />
          </>
        )}
        <path d="M36 41 L48 43.5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M84 41 L72 43.5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    ),
  }),

  shinji: () => ({
    body: (
      <g>
        {/* Plugsuit 01 branco, azul-cobalto e detalhes pretos/vermelhos */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        <path d="M33 76 L47 84 L44 107 H31 Z" fill="#1D4ED8" />
        <path d="M87 76 L73 84 L76 107 H89 Z" fill="#1D4ED8" />
        <rect x="44" y="72" width="32" height="6" rx="3" fill="#1E293B" />
        <rect x="44" y="81" width="9" height="4.5" rx="1.5" fill="#DC2626" />
        <rect x="67" y="81" width="9" height="4.5" rx="1.5" fill="#DC2626" />
        <circle cx="60" cy="91" r="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho-escuro repartido estilo Evangelion */}
        <path
          d="M23 43 C24 21, 43 16, 60 16 C77 16, 96 21, 97 43 C88 34, 76 32, 65 34 L60 28 L55 34 C44 32, 32 34, 23 43 Z"
          fill="#4A3222"
        />
      </g>
    ),
  }),

  asuka: () => ({
    back: (
      <g>
        {/* Cabelo ruivo-alaranjado longo caindo pelas laterais */}
        <path d="M23 39 C18 54, 18 72, 24 84 L31 62 Z" fill="#EA580C" />
        <path d="M97 39 C102 54, 102 72, 96 84 L89 62 Z" fill="#EA580C" />
      </g>
    ),
    body: (
      <g>
        {/* Plugsuit 02 vermelho com detalhes pretos, amarelos e núcleo verde */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#DC2626"
        />
        <path d="M44 73 H76 L70 92 H50 Z" fill="#18181B" />
        <rect x="46" y="79" width="8" height="4.5" rx="1.5" fill="#FACC15" />
        <rect x="66" y="79" width="8" height="4.5" rx="1.5" fill="#FACC15" />
        <circle cx="60" cy="89" r="3.5" fill="#22C55E" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo laranja-ruivo + presilhas neurais A10 vermelhas e brancas no topo */}
        <path
          d="M23 42 C24 21, 43 16, 60 16 C77 16, 96 21, 97 42 C87 33, 74 31, 60 32 C46 31, 33 33, 23 42 Z"
          fill="#EA580C"
        />
        <rect x="35" y="17" width="8" height="6" rx="2" transform="rotate(-18 35 17)" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
        <rect x="77" y="17" width="8" height="6" rx="2" transform="rotate(18 77 17)" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
      </g>
    ),
  }),

  david: () => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Jaqueta amarela EMT icônica de Cyberpunk: Edgerunners com gola alta */}
        <path
          d="M29 75 C29 67, 91 67, 91 75 L92 104 C92 108, 85 109, 77 109 H43 C35 109, 28 108, 28 104 Z"
          fill="#FACC15"
        />
        {/* Gola alta aberta + camisa preta por dentro */}
        <path d="M34 73 L46 67 L54 78 L42 82 Z" fill="#EAB308" />
        <path d="M86 73 L74 67 L66 78 L78 82 Z" fill="#EAB308" />
        <path d="M48 73 H72 L70 108 H50 Z" fill="#18181B" />
        {/* Detalhe neon ciano Sandevistan + símbolo verde EMT */}
        <line x1="60" y1="78" x2="60" y2="104" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="3 3" />
        <rect x="74" y="87" width="10" height="4" rx="1" fill="#16A34A" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Corte undercut raspado nas laterais e volumoso no topo do David */}
        <path d="M27 36 C28 24, 42 18, 60 18 C78 18, 92 24, 93 36 Z" fill="#3F3F46" />
        <path
          d="M35 33 C34 18, 48 13, 66 15 C80 16, 89 23, 86 33 C76 28, 62 27, 48 31 Z"
          fill="#4A2E1B"
        />
        <path d="M46 19 C58 17, 71 19, 80 24" stroke="#784A2C" strokeWidth="1.5" fill="none" />
      </g>
    ),
  }),

  garen: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Espada larga gigante de Demacia nas costas + capa azul */}
        <path d="M25 78 L21 108 H99 L95 78 Z" fill="#1D4ED8" />
        <path d="M84 72 L106 10 L116 15 L94 78 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        <rect x="78" y="68" width="18" height="5" rx="1.5" transform="rotate(-22 78 68)" fill="#FACC15" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Armadura demaciana prata/azul + ombreiras ENORMES douradas e azuis */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#CBD5E1"
        />
        {/* Ombreiras gigantes do Garen */}
        <path d="M16 79 C17 65, 36 63, 46 76 L41 90 L20 88 Z" fill="#1D4ED8" stroke="#FACC15" strokeWidth="2.2" />
        <path d="M104 79 C103 65, 84 63, 74 76 L79 90 L100 88 Z" fill="#1D4ED8" stroke="#FACC15" strokeWidth="2.2" />
        {/* Peitoral com brasão dourado */}
        <path d="M46 75 H74 L70 96 L60 102 L50 96 Z" fill="#E2E8F0" stroke="#FACC15" strokeWidth="1.6" />
        <polygon points="60,80 65,88 60,94 55,88" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho penteado para trás do Garen */}
        <path
          d="M24 40 C26 20, 44 15, 60 15 C76 15, 94 20, 96 40 C86 31, 74 29, 60 29 C46 29, 34 31, 24 40 Z"
          fill="#5C3A21"
        />
        <path d="M40 20 C52 17, 68 17, 80 22" stroke="#8A5A3B" strokeWidth="1.6" fill="none" />
      </g>
    ),
  }),

  yasuo: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Rabo de cavalo alto espetado característico do Yasuo + katana de vento */}
        <path d="M62 18 C72 4, 96 6, 102 22 C92 18, 84 22, 74 26 Z" fill="#1E293B" />
        <line x1="88" y1="74" x2="112" y2="26" stroke="#CBD5E1" strokeWidth="3.5" />
        <line x1="89" y1="72" x2="112" y2="27" stroke="#38BDF8" strokeWidth="1.2" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Traje ioniano azul/cinza + ombreira blindada esquerda + faixa azul */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1E3A8A"
        />
        <path d="M46 73 L64 93 L74 73 Z" fill="#C69C78" />
        {/* Ombreira de ferro grande do lado esquerdo */}
        <path d="M22 79 C24 67, 42 66, 48 77 L42 90 L24 88 Z" fill="#475569" stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Faixa de vento azul-claro cruzada */}
        <path d="M36 74 L84 96 L82 103 L33 82 Z" fill="#38BDF8" opacity="0.85" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo escuro espetado preso no alto */}
        <path
          d="M23 41 C24 21, 42 15, 60 15 C78 15, 96 21, 97 41 L87 34 L77 37 L67 29 L59 35 L49 29 L39 37 L30 34 Z"
          fill="#1E293B"
        />
        <rect x="56" y="13" width="8" height="4" rx="2" fill="#38BDF8" />
      </g>
    ),
    face: (
      /* Cicatriz horizontal na ponte do nariz */
      <line x1="53" y1="52" x2="67" y2="54" stroke="#7F1D1D" strokeWidth="1.5" strokeLinecap="round" />
    ),
  }),
};
