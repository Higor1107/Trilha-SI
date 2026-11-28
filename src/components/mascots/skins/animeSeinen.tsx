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
        {/* Cabelo loiro claro elegante repartido com mechas suaves do Loid Forger */}
        <path
          d="M23 41 C24 20, 44 15, 62 16 C80 17, 95 23, 97 41 L90 35 L81 36 L70 30 L57 35 L46 31 L36 37 L28 36 Z"
          fill="#F3D97C"
          stroke="#C8A94B"
          strokeWidth="0.7"
        />
        <path d="M39 21 C53 18, 70 19, 83 26" stroke="#FEF08A" strokeWidth="1.6" fill="none" />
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
        {/* Niten Ichi-ryu: Bokken de madeira + Katana nas costas */}
        <line x1="85" y1="74" x2="112" y2="16" stroke="#92400E" strokeWidth="4.6" />
        <line x1="87" y1="70" x2="111" y2="18" stroke="#B45309" strokeWidth="1.5" />
        <line x1="20" y1="30" x2="40" y2="74" stroke="#334155" strokeWidth="4.2" />
        <line x1="20" y1="30" x2="26" y2="43" stroke="#E2E8F0" strokeWidth="1.4" />
        {/* Cabelo selvagem longo em pontas irregulares estilo nanquim de Vagabond */}
        <path d="M23 36 C12 45, 11 61, 18 76 L26 66 L24 77 L32 58 Z" fill="#111827" />
        <path d="M97 36 C108 45, 109 61, 102 76 L94 66 L96 77 L88 58 Z" fill="#111827" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Quimono desgastado de ronin com decote aberto, faixa obi clara e wakizashi na cintura */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 103 Z"
          fill="#1E293B"
        />
        {/* Peito aberto em V com dobras rústicas do quimono */}
        <path d="M47 72 L60 88 L73 72 Z" fill="#C69C78" />
        <path d="M43 72 L68 95" stroke="#475569" strokeWidth="3.2" />
        <path d="M77 72 L52 95" stroke="#334155" strokeWidth="3.2" />
        {/* Faixa obi branca/crua amarrada + cabo da segunda espada (wakizashi) */}
        <rect x="30" y="92" width="60" height="6.5" rx="2" fill="#E5E7EB" stroke="#94A3B8" strokeWidth="0.8" />
        <line x1="36" y1="95.2" x2="84" y2="95.2" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="25" y1="92" x2="42" y2="98" stroke="#111827" strokeWidth="3.6" />
        <circle cx="38" cy="96.5" r="2.2" fill="#D97706" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Coque samurai selvagem e desfiado (topknot espetado) preso por fita branca */}
        <path d="M46 19 L49 7 L56 14 L62 4 L68 14 L75 8 L74 19 Z" fill="#111827" />
        <rect x="52" y="16.5" width="16" height="3.2" rx="1.5" fill="#F8FAFC" />
        {/* Cabelo preto selvagem com mechas soltas e irregulares */}
        <path
          d="M20 44 L19 31 L27 29 L31 19 L44 19 L59 15 L75 19 L89 19 L93 29 L101 31 L100 44 L92 37 L84 43 L76 32 L66 39 L58 30 L49 40 L41 32 L33 42 L26 37 Z"
          fill="#111827"
        />
        <path d="M37 22 C49 18, 69 18, 82 23" stroke="#374151" strokeWidth="1.4" fill="none" />
        {/* Faixa hachimaki branca rústica com nó e duas pontas esvoaçando à direita */}
        <rect x="24" y="28.5" width="72" height="5.2" rx="2.4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.7" />
        <path d="M94 31 L107 26 L104 32 L95 33 Z" fill="#F8FAFC" />
        <path d="M94 32.5 L108 38 L103 41 L93 34.5 Z" fill="#E2E8F0" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Sobrancelhas densas de espadachim + barba por fazer no queixo */}
        <path d="M36 40.5 L48.5 42.8" stroke="#111827" strokeWidth="2.1" />
        <path d="M84 40.5 L71.5 42.8" stroke="#111827" strokeWidth="2.1" />
        <g stroke="#3F3F46" strokeWidth="1.15" opacity="0.75">
          <line x1="53" y1="72.5" x2="53.5" y2="74.5" />
          <line x1="57" y1="73.2" x2="57" y2="75.2" />
          <line x1="60" y1="73.4" x2="60" y2="75.4" />
          <line x1="63" y1="73.2" x2="63" y2="75.2" />
          <line x1="67" y1="72.5" x2="66.5" y2="74.5" />
        </g>
      </g>
    ),
  }),

  agni: (mood, animate) => ({
    back: (
      <g className={animate ? 'capy-sparkle' : ''} strokeLinejoin="round" strokeLinecap="round">
        {/* Labaredas eternas do Fire Punch engolfando toda a lateral direita em 3 camadas */}
        <path
          d="M58 22 C63 7, 77 3, 86 15 C95 7, 108 17, 104 32 C115 38, 116 55, 106 66 C113 76, 110 95, 96 108 H60 V22 Z"
          fill="#DC2626"
        />
        <path
          d="M63 24 C69 12, 81 10, 87 21 C96 17, 104 28, 100 40 C108 46, 108 62, 99 73 C104 82, 101 97, 91 106 H62 Z"
          fill="#F97316"
        />
        {/* Fagulhas subindo acima do fogo */}
        <circle cx="96" cy="9" r="2.2" fill="#FACC15" />
        <circle cx="109" cy="21" r="1.7" fill="#FEF08A" />
        <circle cx="77" cy="6" r="1.5" fill="#F97316" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Metade esquerda exposta/desgastada + metade direita totalmente em chamas vivas */}
        <path d="M58 72 H89 L91 104 C91 107, 84 109, 77 109 H58 Z" fill="#DC2626" />
        <path d="M62 73 C73 70, 86 76, 87 90 C87 100, 78 106, 63 105 Z" fill="#F97316" />
        <path d="M68 78 C75 76, 82 82, 82 91 C82 98, 76 101, 69 99 Z" fill="#FDE047" />
        {/* Faixa escura desgastada na cintura */}
        <path d="M31 94 H89 L89 104 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 104 Z" fill="#27272A" />
        <path d="M62 94 H89 L89 104 C89 107, 83 109, 77 109 H62 Z" fill="#EA580C" opacity="0.65" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro-cinza bagunçado e espetado do lado esquerdo (capa Vol. 1 de Fire Punch) */}
        <path
          d="M21 44 L19 31 L27 29 L28 18 L39 20 L46 12 L55 18 L61 15 L60 34 L50 32 L43 38 L35 32 L27 39 Z"
          fill="#DEC8A4"
          stroke="#8C7355"
          strokeWidth="0.9"
        />
        <path d="M31 23 L40 19 M44 19 L52 17" stroke="#F5EBDC" strokeWidth="1.4" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Linha escura de cinza/cicatriz dividindo o rosto no meio */}
        <path d="M58 29 Q56 48 59 74" stroke="#3F2E27" strokeWidth="2.4" fill="none" opacity="0.8" />
        {/* Olho esquerdo arregalado e intenso (olhar inconfundível de Fire Punch) */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="4.6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
            <circle cx="43" cy="47" r="1.8" fill="#0F172A" />
            <circle cx="43.8" cy="46.2" r="0.7" fill="#FFFFFF" />
            <path d="M36 40.5 L49 42.5" stroke="#3F2E27" strokeWidth="1.9" />
          </>
        )}
        {/* Chamas frontais em camadas (na camada face, engolfando 100% do olho direito!) */}
        <path
          d="M58 26 C62 12, 74 7, 82 17 C91 11, 102 20, 99 34 C107 40, 105 55, 96 63 C99 70, 92 77, 81 77 C71 75, 64 68, 61 55 C59 45, 57 35, 58 26 Z"
          fill="#DC2626"
        />
        <path
          d="M62 28 C66 17, 76 14, 83 23 C91 19, 98 28, 95 39 C101 45, 99 57, 91 64 C92 70, 86 74, 78 73 C70 69, 65 60, 63 48 C61 40, 61 33, 62 28 Z"
          fill="#F97316"
        />
        <path
          d="M67 32 C71 23, 79 22, 84 30 C90 29, 93 38, 89 47 C92 54, 88 63, 81 66 C74 60, 70 50, 68 41 Z"
          fill="#FACC15"
        />
        <path
          d="M73 40 C76 34, 82 35, 84 42 C86 48, 84 56, 79 59 C74 54, 72 47, 73 40 Z"
          fill="#FEF9C3"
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
          d="M21 45 C21 20, 40 14, 60 15 C80 14, 99 20, 99 45 C90 34, 78 29, 68 30 L60 38 L52 30 C42 29, 30 34, 21 45 Z"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="0.9"
        />
        <path d="M38 20 C51 17, 69 17, 82 22" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
      </g>
    ),
    face: (
      <g>
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="2.8" fill="#DC2626" />
            <circle cx="77" cy="47" r="2.8" fill="#DC2626" />
            <circle cx="44" cy="46" r="0.9" fill="#FCA5A5" />
            <circle cx="78" cy="46" r="0.9" fill="#FCA5A5" />
          </>
        )}
        <path d="M36 41 L48 43.5" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M84 41 L72 43.5" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
        {/* Presas discretas de vampiro */}
        <polygon points="55.5,67 57.5,67 56.5,70.5" fill="#FFFFFF" />
        <polygon points="62.5,67 64.5,67 63.5,70.5" fill="#FFFFFF" />
      </g>
    ),
  }),

  shinji: (mood) => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Plugsuit 01 autêntico: torso superior branco, laterais azul-marinho/cobalto, arreio preto e linhas ciano */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Painéis azul-marinho profundos na cintura e flancos */}
        <path d="M31 85 L47 89 L45 108 H33 C31 107, 30 105, 30 103 Z" fill="#1E3A8A" />
        <path d="M89 85 L73 89 L75 108 H87 C89 107, 90 105, 90 103 Z" fill="#1E3A8A" />
        <path d="M44 97 H76 L75 109 H45 Z" fill="#2563EB" />
        {/* Gola preta e placa torácica geométrica com filetes ciano neon */}
        <path d="M42 71 H78 L73 88 L60 95 L47 88 Z" fill="#0F172A" />
        <path d="M48 79 L60 85 L72 79" stroke="#38BDF8" strokeWidth="1.8" fill="none" />
        <path d="M51 84 L60 89 L69 84" stroke="#38BDF8" strokeWidth="1.4" fill="none" />
        {/* Botões vermelhos característicos nos ombros do Plugsuit 01 */}
        <circle cx="38" cy="77" r="3.4" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="82" cy="77" r="3.4" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho-escuro em camadas estilo Evangelion com franja repartida ao meio */}
        <path
          d="M21 45 C21 21, 40 14, 60 15 C80 14, 99 21, 99 45 L93 47 L90 36 L82 41 L74 31 L65 39 L60 27 L55 39 L46 31 L38 41 L30 36 L27 47 Z"
          fill="#422818"
        />
        <path d="M37 21 C49 17, 71 17, 83 21" stroke="#6B442A" strokeWidth="1.7" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos azul-aço expressivos e sobrancelhas suaves do Shinji */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.3" fill="#2563EB" />
            <circle cx="77" cy="47" r="3.3" fill="#2563EB" />
            <circle cx="43" cy="47" r="1.7" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.7" fill="#0F172A" />
            <circle cx="44.2" cy="45.7" r="1.1" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.7" r="1.1" fill="#FFFFFF" />
          </>
        )}
        <path d="M37 41.5 Q42.5 39.5 48 41.5" stroke="#422818" strokeWidth="1.5" fill="none" />
        <path d="M72 41.5 Q77.5 39.5 83 41.5" stroke="#422818" strokeWidth="1.5" fill="none" />
      </g>
    ),
  }),

  asuka: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo ruivo-alaranjado longo e ondulado caindo pelas laterais */}
        <path d="M23 38 C14 54, 14 75, 22 92 L32 68 Z" fill="#EA580C" />
        <path d="M97 38 C106 54, 106 75, 98 92 L88 68 Z" fill="#EA580C" />
        <path d="M21 52 C19 63, 20 74, 24 83" stroke="#FB923C" strokeWidth="1.6" fill="none" />
        <path d="M99 52 C101 63, 100 74, 96 83" stroke="#FB923C" strokeWidth="1.6" fill="none" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Plugsuit 02 carmesim com armadura preta nos ombros, faixas laranja e núcleo verde-limão */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#DC2626"
        />
        {/* Colete/arnês preto recortado do Plugsuit 02 */}
        <path d="M35 73 L46 72 L53 93 H67 L74 72 L85 73 L76 96 H44 Z" fill="#18181B" />
        {/* Detalhes laranja-amarelo e núcleo verde central */}
        <rect x="44" y="77" width="8.5" height="4.2" rx="1.4" fill="#F59E0B" />
        <rect x="67.5" y="77" width="8.5" height="4.2" rx="1.4" fill="#F59E0B" />
        <circle cx="60" cy="86" r="4.2" fill="#22C55E" stroke="#18181B" strokeWidth="1.2" />
        <circle cx="60" cy="86" r="1.7" fill="#BBF7D0" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo ruivo-laranja volumoso com franja pontuda dividida da Asuka */}
        <path
          d="M21 44 C21 20, 40 14, 60 15 C80 14, 99 20, 99 44 L92 38 L85 43 L76 31 L66 39 L60 28 L54 39 L44 31 L35 43 L28 38 Z"
          fill="#EA580C"
        />
        <path d="M37 20 C50 16, 70 16, 83 21" stroke="#FB923C" strokeWidth="1.8" fill="none" />
        {/* Presilhas neurais A10 vermelhas e brancas grandes e bem visíveis no topo */}
        <g transform="translate(34, 15) rotate(-20)">
          <rect x="-6" y="-4" width="12" height="8" rx="2.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="-3" y="-4" width="6" height="2.4" rx="0.8" fill="#FFFFFF" />
        </g>
        <g transform="translate(86, 15) rotate(20)">
          <rect x="-6" y="-4" width="12" height="8" rx="2.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="-3" y="-4" width="6" height="2.4" rx="0.8" fill="#FFFFFF" />
        </g>
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos azul-safira marcantes e sobrancelhas decididas da Asuka */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#2563EB" />
            <circle cx="77" cy="47" r="3.4" fill="#2563EB" />
            <circle cx="43" cy="47" r="1.6" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.6" fill="#0F172A" />
            <circle cx="44.2" cy="45.6" r="1.15" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.6" r="1.15" fill="#FFFFFF" />
          </>
        )}
        <path d="M36 40.5 L48.5 42.8" stroke="#9A3412" strokeWidth="1.8" />
        <path d="M84 40.5 L71.5 42.8" stroke="#9A3412" strokeWidth="1.8" />
      </g>
    ),
  }),

  david: (_mood, animate) => ({
    back: (
      <g className={animate ? 'capy-sparkle' : ''} strokeLinejoin="round" strokeLinecap="round">
        {/* Coluna cibernética Sandevistan cromada com segmentos ciano brilhando atrás da gola */}
        <rect x="55" y="60" width="10" height="14" rx="2" fill="#475569" stroke="#94A3B8" strokeWidth="0.9" />
        <rect x="57" y="61.5" width="6" height="2.4" rx="0.8" fill="#38BDF8" />
        <rect x="57" y="65.5" width="6" height="2.4" rx="0.8" fill="#67E8F9" />
        <rect x="57" y="69.5" width="6" height="2.4" rx="0.8" fill="#38BDF8" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Jaqueta oversized amarela EMT de Cyberpunk: Edgerunners */}
        <path
          d="M27 75 C27 66, 93 66, 93 75 L94 104 C94 108, 86 109, 77 109 H43 C34 109, 26 108, 26 104 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        {/* Faixas refletivas brancas nos ombros da jaqueta EMT */}
        <rect x="28" y="80" width="12" height="3" rx="1" fill="#F8FAFC" />
        <rect x="80" y="80" width="12" height="3" rx="1" fill="#F8FAFC" />
        {/* Gola altíssima levantada com forro azul-ciano luminescente (detalhe fiel do anime!) */}
        <path d="M29 73 L35 61 L51 73 L44 82 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
        <path d="M91 73 L85 61 L69 73 L76 82 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
        <path d="M36 64 L48 74 L43 79 L33 72 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
        <path d="M84 64 L72 74 L77 79 L87 72 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
        {/* Camiseta preta + colar dourado + emblema verde Edgerunners + implantes torácicos ciano */}
        <path d="M47 73 H73 L71 108 H49 Z" fill="#18181B" />
        <path d="M52 74 Q60 80 68 74" stroke="#FACC15" strokeWidth="1.2" fill="none" />
        <path d="M55 83 H65 M60 79 V89" stroke="#22C55E" strokeWidth="2.3" />
        {/* Segmentos neon Sandevistan no torso */}
        <line x1="60" y1="93" x2="60" y2="105" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="3 2.5" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços cibernéticos bem definidos saindo das mangas da jaqueta EMT com implantes cromados + PLS ciano */}
        {/* Braço esquerdo (manga dobrada + antebraço cromado com placa do lançador de projéteis e linha neon) */}
        <rect x="27" y="84" width="12" height="5.5" rx="2.2" fill="#EAB308" stroke="#A16207" strokeWidth="0.8" />
        <rect x="28.5" y="88" width="10.5" height="16.5" rx="5" fill="#475569" stroke="#94A3B8" strokeWidth="1" />
        <rect x="30.5" y="91" width="6.5" height="6" rx="1.5" fill="#CBD5E1" stroke="#334155" strokeWidth="0.7" />
        <line x1="33.8" y1="90.5" x2="33.8" y2="101.5" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="33.8" cy="102" r="1.4" fill="#67E8F9" />
        {/* Braço direito (manga dobrada + antebraço cibernético cromado + junta ciano) */}
        <rect x="81" y="84" width="12" height="5.5" rx="2.2" fill="#EAB308" stroke="#A16207" strokeWidth="0.8" />
        <rect x="81" y="88" width="10.5" height="16.5" rx="5" fill="#475569" stroke="#94A3B8" strokeWidth="1" />
        <rect x="83" y="91" width="6.5" height="6" rx="1.5" fill="#CBD5E1" stroke="#334155" strokeWidth="0.7" />
        <line x1="86.2" y1="90.5" x2="86.2" y2="101.5" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="86.2" cy="102" r="1.4" fill="#67E8F9" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Laterais raspadas cinza-escuro do undercut cyberpunk */}
        <path d="M24 39 C25 25, 40 19, 60 19 C80 19, 95 25, 96 39 L91 34 H29 Z" fill="#27272A" />
        {/* Cabelo castanho-escuro bem espetado e agressivo jogado para cima e para o lado (topete cyberpunk do David) */}
        <path
          d="M27 36 L25 25 L33 23 L33 13 L45 17 L52 6 L62 14 L73 5 L77 16 L90 10 L87 22 L97 21 L92 35 L84 30 L74 35 L65 28 L55 35 L46 28 L37 35 Z"
          fill="#3B2314"
          stroke="#1C110A"
          strokeWidth="0.8"
        />
        {/* Mechas iluminadas no topete espetado */}
        <path
          d="M41 18 L51 11 M62 15 L72 9 M77 17 L87 13"
          stroke="#6B442A"
          strokeWidth="1.6"
          fill="none"
        />
        {/* Brinco dourado característico */}
        <circle cx="25" cy="43" r="2" stroke="#FACC15" strokeWidth="1.2" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Linhas metálicas e ciano de implantes cibernéticos faciais nas duas têmporas e bochechas */}
        <path d="M26 45 L32 45 L35 50 L32 56" stroke="#64748B" strokeWidth="1.35" fill="none" />
        <path d="M27 45 L31.5 45 L34.2 49.8" stroke="#38BDF8" strokeWidth="1" fill="none" />
        <circle cx="32" cy="56" r="1.3" fill="#38BDF8" />
        <path d="M94 45 L88 45 L85 50 L88 56" stroke="#64748B" strokeWidth="1.35" fill="none" />
        <path d="M93 45 L88.5 45 L85.8 49.8" stroke="#38BDF8" strokeWidth="1" fill="none" />
        <circle cx="88" cy="56" r="1.3" fill="#38BDF8" />
        {/* Sobrancelhas determinadas */}
        <path d="M36 40.5 L48.5 42.3" stroke="#29180D" strokeWidth="1.9" />
        <path d="M84 40.5 L71.5 42.3" stroke="#29180D" strokeWidth="1.9" />
      </g>
    ),
  }),

  garen: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capa azul-real de Demacia com barra dourada */}
        <path d="M22 76 L17 108 H103 L98 76 Z" fill="#1D4ED8" />
        <line x1="18" y1="106" x2="102" y2="106" stroke="#FACC15" strokeWidth="2.2" />
        {/* Espada larga gigante de Demacia com lâmina rúnica ciano e guarda alada dourada */}
        <path d="M84 72 L106 7 L117 12 L96 78 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.1" />
        <line x1="92" y1="68" x2="111" y2="14" stroke="#38BDF8" strokeWidth="2.2" />
        <path d="M75 66 L101 76 L98 81 L72 71 Z" fill="#FACC15" stroke="#A16207" strokeWidth="0.9" />
        <circle cx="87" cy="73.5" r="2.6" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="0.9" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Armadura demaciana de aço prata + lenço azul-real no pescoço */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#94A3B8"
        />
        {/* Lenço azul de Demacia */}
        <path d="M40 71 Q60 80 80 71 L76 79 Q60 86 44 79 Z" fill="#1E40AF" />
        {/* Peitoral de aço polido com brasão dourado alado de Demacia */}
        <path d="M45 77 H75 L71 97 L60 104 L49 97 Z" fill="#E2E8F0" stroke="#FACC15" strokeWidth="1.8" />
        <path d="M52 84 L60 88 L68 84 L65 92 L60 96 L55 92 Z" fill="#FACC15" />
        <line x1="60" y1="81" x2="60" y2="97" stroke="#1D4ED8" strokeWidth="1.8" />
        {/* Ombreiras GIGANTES aladas de Demacia (marca registrada do Garen!) */}
        <path
          d="M11 80 C12 63, 35 61, 47 75 L42 91 L16 89 Z"
          fill="#1D4ED8"
          stroke="#FACC15"
          strokeWidth="2.4"
        />
        <path d="M16 77 C21 69, 33 68, 41 75 L37 83 L18 82 Z" fill="#CBD5E1" />
        <path
          d="M109 80 C108 63, 85 61, 73 75 L78 91 L104 89 Z"
          fill="#1D4ED8"
          stroke="#FACC15"
          strokeWidth="2.4"
        />
        <path d="M104 77 C99 69, 87 68, 79 75 L83 83 L102 82 Z" fill="#CBD5E1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho espesso e varrido para trás de guerreiro demaciano */}
        <path
          d="M22 42 C22 20, 40 13, 60 13 C80 13, 98 20, 98 42 L91 34 L82 32 L72 28 L60 31 L48 28 L38 32 L29 34 Z"
          fill="#4A2C16"
        />
        <path d="M34 19 C49 15, 71 15, 86 20" stroke="#8A5A3B" strokeWidth="2" fill="none" />
        <path d="M43 24 C54 21, 66 21, 77 24" stroke="#6B442A" strokeWidth="1.5" fill="none" />
      </g>
    ),
    face: (
      <g stroke="#3B2314" strokeLinecap="round">
        {/* Sobrancelhas fortes de guerreiro */}
        <path d="M35 40.5 L49 42.8" strokeWidth="2.2" />
        <path d="M85 40.5 L71 42.8" strokeWidth="2.2" />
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
