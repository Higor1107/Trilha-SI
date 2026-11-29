import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

/**
 * 5 skins de JoJo's Bizarre Adventure (Parte 2: Battle Tendency & Parte 3: Stardust Crusaders):
 * Joseph Joestar, Caesar Anthonio Zeppeli, Jotaro Kujo, Dio Brando e Jean Pierre Polnareff.
 */
export const ANIME_JOJO_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  joseph: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cachecol comprido listrado (amarelo-ouro e vinho) de Battle Tendency esvoaçando à direita */}
        <path d="M84 74 C98 73, 108 80, 112 94 L98 98 C95 88, 90 84, 83 84 Z" fill="#D97706" stroke="#92400E" strokeWidth="0.8" />
        <path d="M90 76 L98 85 M96 84 L105 93" stroke="#991B1B" strokeWidth="2.8" />
        {/* Pontas selvagens do cabelo castanho-escuro do Joseph saindo atrás */}
        <path d="M23 32 L13 24 L24 38 L16 44 L27 44 Z" fill="#3B2314" />
        <path d="M97 32 L107 24 L96 38 L104 44 L93 44 Z" fill="#3B2314" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Regata verde-oliva curta de Battle Tendency + calça marrom/escura + cinto com fivela dourada */}
        <path d="M31 76 C31 69, 89 69, 89 76 L89 93 H31 Z" fill="#3F6212" />
        {/* Faixa de barriguinha/cintura + cinto de couro e calça */}
        <rect x="31" y="92" width="58" height="5" rx="1.8" fill="#78350F" />
        <rect x="55" y="91.5" width="10" height="6" rx="1.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.8" />
        <path
          d="M31 97 H89 L89 104 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 104 Z"
          fill="#27272A"
        />
        {/* Cachecol grosso listrado amarelo-ouro e bordô enrolado no pescoço */}
        <rect x="33" y="70" width="54" height="10.5" rx="4.5" fill="#EAB308" stroke="#A16207" strokeWidth="0.9" />
        <path d="M43 70.5 L40 80 M54 70.5 L51 80 M66 70.5 L63 80 M77 70.5 L74 80" stroke="#991B1B" strokeWidth="3" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços expostos da regata + luvas marrons sem dedos com tachas douradas do Joseph */}
        <rect x="27" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#7C5335" strokeWidth="0.75" />
        <rect x="82.5" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#7C5335" strokeWidth="0.75" />
        <rect x="26.5" y="89" width="11.5" height="11" rx="3.5" fill="#78350F" stroke="#451A03" strokeWidth="0.8" />
        <rect x="82" y="89" width="11.5" height="11" rx="3.5" fill="#78350F" stroke="#451A03" strokeWidth="0.8" />
        <circle cx="30" cy="97" r="1.1" fill="#FACC15" />
        <circle cx="34.5" cy="97" r="1.1" fill="#FACC15" />
        <circle cx="85.5" cy="97" r="1.1" fill="#FACC15" />
        <circle cx="90" cy="97" r="1.1" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo castanho-escuro espetado e volumoso icônico da Parte 2 */}
        <path
          d="M20 42 L19 29 L28 27 L31 15 L44 20 L53 9 L63 18 L75 10 L81 21 L95 17 L93 29 L101 39 L91 34 L82 37 L73 29 L63 36 L55 28 L46 36 L37 30 L28 36 Z"
          fill="#3B2314"
          stroke="#1C110A"
          strokeWidth="0.8"
        />
        <path d="M39 20 L48 15 M62 17 L72 14" stroke="#6B442A" strokeWidth="1.5" fill="none" />
        {/* Bandana geométrica verde-petróleo e dourada da Parte 2 na testa */}
        <rect x="24" y="29" width="72" height="6.2" rx="2.8" fill="#15803D" stroke="#0F172A" strokeWidth="0.7" />
        <polygon points="36,35 41,29.5 46,35" fill="#FACC15" />
        <polygon points="55,35 60,29.5 65,35" fill="#FACC15" />
        <polygon points="74,35 79,29.5 84,35" fill="#FACC15" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos azul-esverdeados confiantes e sobrancelhas expressivas do Joseph */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.3" fill="#0284C7" />
            <circle cx="77" cy="47" r="3.3" fill="#0284C7" />
            <circle cx="43" cy="47" r="1.6" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.6" fill="#0F172A" />
            <circle cx="44.2" cy="45.7" r="1.05" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.7" r="1.05" fill="#FFFFFF" />
          </>
        )}
        <path d="M35 40.5 L49 42.3" stroke="#29180D" strokeWidth="2" />
        <path d="M85 40.5 L71 42.3" stroke="#29180D" strokeWidth="2" />
      </g>
    ),
  }),

  caesar: (mood, animate) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Bolhas de sabão Hamon translúcidas flutuando suavemente ao lado do Caesar */}
        <g className={animate ? 'capy-sparkle' : ''}>
          <circle cx="15" cy="60" r="6.2" fill="#BAE6FD" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="13.2" cy="58" r="1.4" fill="#FFFFFF" />
          <circle cx="105" cy="58" r="5.5" fill="#F5D0FE" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="103.5" cy="56.4" r="1.2" fill="#FFFFFF" />
          <circle cx="107" cy="73" r="3.6" fill="#BAE6FD" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="1" />
        </g>
        {/* Pontas da faixa clássica do Caesar esvoaçando à direita */}
        <path d="M93 32 L106 27 L103 33 L94 34 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.7" />
        <path d="M93 34 L106 39 L101 42 L92 36 Z" fill="#F97316" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Jaqueta italiana estilosa azul-celeste/cobalto com camisa branca e lenço bordô */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#0284C7"
          stroke="#0369A1"
          strokeWidth="0.9"
        />
        {/* Camisa branca aberta + lapelas douradas + lenço vinho */}
        <polygon points="48,72 72,72 60,94" fill="#F8FAFC" />
        <path d="M43 72 L55 92 L47 93 L39 77 Z" fill="#0369A1" stroke="#FACC15" strokeWidth="0.9" />
        <path d="M77 72 L65 92 L73 93 L81 77 Z" fill="#0369A1" stroke="#FACC15" strokeWidth="0.9" />
        <polygon points="56,74 64,74 62,84 60,87 58,84" fill="#BE185D" />
        {/* Faixa de cintura dourada */}
        <rect x="31" y="94" width="58" height="4.8" rx="1.6" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.7" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas azul-celeste da jaqueta italiana com punho dourado + mãos naturais do Caesar */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14.5" rx="5.2" fill="#0284C7" stroke="#0369A1" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#0284C7" stroke="#0369A1" strokeWidth="0.95" />
        <rect x="26.5" y="91" width="11.5" height="2.6" rx="1" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.6" />
        <rect x="82" y="91" width="11.5" height="2.6" rx="1" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.6" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro elegante e volumoso do Caesar com mechas laterais */}
        <path
          d="M21 44 C20 22, 38 14, 60 14 C82 14, 100 22, 99 44 L92 37 L84 36 L74 30 L60 32 L46 30 L36 36 L28 37 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        <path d="M35 20 C48 16, 72 16, 85 20" stroke="#FEF08A" strokeWidth="1.7" fill="none" />
        {/* Bandana geométrica icônica do Caesar Zeppeli (branca com triângulos laranja e escuros) */}
        <rect x="24" y="29" width="72" height="6.5" rx="2.8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.8" />
        <polygon points="31,35.2 36.5,29.3 42,35.2" fill="#F97316" />
        <polygon points="44,29.3 49.5,35.2 55,29.3" fill="#1E293B" />
        <polygon points="56,35.2 61.5,29.3 67,35.2" fill="#F97316" />
        <polygon points="69,29.3 74.5,35.2 80,29.3" fill="#1E293B" />
        <polygon points="81,35.2 86.5,29.3 92,35.2" fill="#F97316" />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Olhos verdes marcantes do Caesar */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.3" fill="#16A34A" />
            <circle cx="77" cy="47" r="3.3" fill="#16A34A" />
            <circle cx="43" cy="47" r="1.5" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.5" fill="#0F172A" />
            <circle cx="44.2" cy="45.7" r="1.05" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.7" r="1.05" fill="#FFFFFF" />
          </>
        )}
        <path d="M36 40.5 L48.5 42" stroke="#A16207" strokeWidth="1.7" />
        <path d="M84 40.5 L71.5 42" stroke="#A16207" strokeWidth="1.7" />
        {/* MARCAS TRIANGULARES ROXAS INCONFUNDÍVEIS NAS BOCHECHAS DO CAESAR! */}
        <polygon points="30,53 38,53 34,60" fill="#7E22CE" />
        <polygon points="82,53 90,53 86,60" fill="#7E22CE" />
      </g>
    ),
  }),

  jotaro: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Sobretudo gakuran preto longo + cabelo preto rasgado fundindo-se à parte traseira do boné */}
        <path d="M24 76 L20 108 H100 L96 76 Z" fill="#09090B" />
        <path
          d="M23 34 L15 24 L26 22 L28 13 L42 18 L60 13 L78 18 L92 13 L94 22 L105 24 L97 34 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.8"
        />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Casaco gakuran preto de gola alta da Parte 3 + camiseta roxa + CORRENTE DOURADA GROSSA */}
        <path
          d="M29 76 C29 68, 91 68, 91 76 L92 104 C92 107.5, 85 109, 77 109 H43 C35 109, 28 107.5, 28 104 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        {/* Camiseta roxa/magenta por baixo do casaco aberto */}
        <polygon points="48,73 72,73 67,108 53,108" fill="#7E22CE" />
        {/* Gola alta preta virada com corrente dourada gigante pendendo na lateral direita (viewer left) */}
        <path d="M35 72 L47 68 L51 81 L39 83 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="0.9" />
        <path d="M85 72 L73 68 L69 81 L81 83 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="0.9" />
        {/* Corrente dourada icônica de elos largos do Jotaro */}
        <g stroke="#FACC15" strokeWidth="2.1" fill="none">
          <ellipse cx="45" cy="76" rx="3.4" ry="2.2" transform="rotate(24 45 76)" />
          <ellipse cx="49" cy="80.5" rx="3.4" ry="2.2" transform="rotate(28 49 80.5)" />
          <ellipse cx="53.5" cy="85" rx="3.4" ry="2.2" transform="rotate(24 53.5 85)" />
        </g>
        {/* Cinto duplo estiloso (dourado/verde/vermelho) */}
        <rect x="44" y="95" width="32" height="4.5" rx="1.2" fill="#FACC15" />
        <rect x="49" y="95.5" width="6" height="3.5" fill="#22C55E" />
        <rect x="65" y="95.5" width="6" height="3.5" fill="#DC2626" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas do casaco gakuran com botões dourados nos punhos + mãos do Jotaro */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="15" rx="5.2" fill="#111827" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="15" rx="5.2" fill="#111827" stroke="#3F3F46" strokeWidth="0.95" />
        <circle cx="30" cy="91" r="1.2" fill="#FACC15" />
        <circle cx="34" cy="91" r="1.2" fill="#FACC15" />
        <circle cx="86" cy="91" r="1.2" fill="#FACC15" />
        <circle cx="90" cy="91" r="1.2" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Boné preto icônico do Jotaro fundido ao cabelo na parte superior/traseira */}
        <path
          d="M23 36 L25 19 C36 14, 84 14, 95 19 L97 36 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        {/* Rasgos traseiros/superiores do boné virando pontas de cabelo */}
        <path d="M74 16 L84 11 L85 20 L96 16 L95 28" fill="#111827" stroke="#374151" strokeWidth="0.8" />
        {/* Emblema dourado da mão + plaquinha dourada no boné */}
        <circle cx="43" cy="24.5" r="3.4" fill="#FACC15" stroke="#A16207" strokeWidth="0.7" />
        <rect x="55" y="21.5" width="13" height="6" rx="1.2" fill="#F59E0B" stroke="#A16207" strokeWidth="0.7" />
        {/* Aba preta larga e marcante do boné sombreando a testa */}
        <path
          d="M17 36 C38 30, 82 30, 103 36 L98 41.5 C78 37, 42 37, 22 41.5 Z"
          fill="#09090B"
          stroke="#374151"
          strokeWidth="0.9"
        />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos verde-petróleo sérios sob sobrancelhas cerradas ("Yare yare daze") */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47.2" r="3.3" fill="#0D9488" />
            <circle cx="77" cy="47.2" r="3.3" fill="#0D9488" />
            <circle cx="43" cy="47.2" r="1.6" fill="#0F172A" />
            <circle cx="77" cy="47.2" r="1.6" fill="#0F172A" />
            <circle cx="44.2" cy="46" r="1.05" fill="#FFFFFF" />
            <circle cx="78.2" cy="46" r="1.05" fill="#FFFFFF" />
          </>
        )}
        <path d="M34 41.2 L49.5 43.8" stroke="#09090B" strokeWidth="2.3" />
        <path d="M86 41.2 L70.5 43.8" stroke="#09090B" strokeWidth="2.3" />
      </g>
    ),
  }),

  dio: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Juba loira dramática e espetada do DIO (Parte 3) abrindo pelos lados e topo */}
        <path
          d="M23 36 L12 24 L24 22 L20 11 L35 16 L43 5 L55 13 L64 4 L74 13 L86 6 L88 18 L103 14 L96 26 L108 28 L97 42 L103 52 L91 52 L29 52 L17 52 Z"
          fill="#EAB308"
          stroke="#A16207"
          strokeWidth="0.9"
        />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Jaqueta amarela icônica da Parte 3 aberta sobre regata preta justa + CORAÇÃO VERDE no cinto */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L91 103 C91 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        {/* Regata preta colada no centro com gola alta */}
        <path d="M46 72 H74 L71 96 H49 Z" fill="#111827" />
        {/* Lapelas da jaqueta amarela com detalhe preto */}
        <path d="M35 72 L47 86 L41 88 L32 76 Z" fill="#FDE047" stroke="#18181B" strokeWidth="0.8" />
        <path d="M85 72 L73 86 L79 88 L88 76 Z" fill="#FDE047" stroke="#18181B" strokeWidth="0.8" />
        {/* Cinto dourado + CORAÇÃO VERDE-ESMERALDA ICÔNICO DO DIO */}
        <rect x="31" y="93" width="58" height="5.5" rx="1.8" fill="#18181B" />
        <path
          d="M60 101.2 C55 97.8, 53.5 93.2, 56.8 92 C58.5 91.4, 59.8 92.6, 60 93.8 C60.2 92.6, 61.5 91.4, 63.2 92 C66.5 93.2, 65 97.8, 60 101.2 Z"
          fill="#22C55E"
          stroke="#14532D"
          strokeWidth="0.9"
        />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas amarelas da jaqueta do DIO com braceletes dourados/gemas verdes nos punhos + mãos naturais */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14.5" rx="5.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#FACC15" stroke="#A16207" strokeWidth="0.95" />
        <rect x="26.5" y="90.5" width="11.5" height="3" rx="1.2" fill="#18181B" />
        <rect x="82" y="90.5" width="11.5" height="3" rx="1.2" fill="#18181B" />
        <circle cx="32.2" cy="92" r="1.4" fill="#22C55E" />
        <circle cx="87.8" cy="92" r="1.4" fill="#22C55E" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro afiado com franjas pontiagudas do DIO */}
        <path
          d="M22 42 C21 21, 39 14, 60 14 C81 14, 99 21, 98 42 L91 34 L82 39 L73 30 L64 38 L60 28 L56 38 L47 30 L38 39 L29 34 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        <path d="M37 20 C50 16, 70 16, 83 20" stroke="#FEF08A" strokeWidth="1.7" fill="none" />
        {/* Tiara dourada com o CORAÇÃO VERDE-ESMERALDA central na testa do DIO! */}
        <rect x="24" y="29" width="72" height="5.2" rx="2.4" fill="#EAB308" stroke="#A16207" strokeWidth="0.8" />
        <path
          d="M60 36.8 C55.6 33.8, 54.4 29.8, 57.2 28.8 C58.6 28.3, 59.7 29.3, 60 30.3 C60.3 29.3, 61.4 28.3, 62.8 28.8 C65.6 29.8, 64.4 33.8, 60 36.8 Z"
          fill="#22C55E"
          stroke="#14532D"
          strokeWidth="0.9"
        />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Olhos âmbar-avermelhados vampíricos + sobrancelhas afiadas + presinhas discretas */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#D97706" stroke="#18181B" strokeWidth="0.8" />
            <circle cx="77" cy="47" r="3.4" fill="#D97706" stroke="#18181B" strokeWidth="0.8" />
            <circle cx="43" cy="47" r="1.4" fill="#7F1D1D" />
            <circle cx="77" cy="47" r="1.4" fill="#7F1D1D" />
            <circle cx="44.1" cy="45.8" r="0.95" fill="#FEF08A" />
            <circle cx="78.1" cy="45.8" r="0.95" fill="#FEF08A" />
          </>
        )}
        <path d="M35 39.8 L49.5 43.2" stroke="#18181B" strokeWidth="2" />
        <path d="M85 39.8 L70.5 43.2" stroke="#18181B" strokeWidth="2" />
        <polygon points="55.5,67 57.5,67 56.5,70.2" fill="#FFFFFF" />
        <polygon points="62.5,67 64.5,67 63.5,70.2" fill="#FFFFFF" />
      </g>
    ),
  }),

  polnareff: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Florete prateado do Silver Chariot à direita */}
        <line x1="92" y1="74" x2="112" y2="16" stroke="#CBD5E1" strokeWidth="2.8" />
        <line x1="92.5" y1="72" x2="111.5" y2="18" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M85 71 C91 65, 99 69, 97 77 L88 76 Z" fill="#94A3B8" stroke="#475569" strokeWidth="0.9" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Regata preta cavada sem mangas do Polnareff + alças prateadas + cinto azul-prata */}
        <path
          d="M32 76 C32 69, 88 69, 88 76 L89 103 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 103 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        {/* Recortes de ombro mostrando a pelagem + alças cinza-prata */}
        <path d="M31 74 C36 72, 42 74, 43 81 L31 82 Z" fill="#A47551" />
        <path d="M89 74 C84 72, 78 74, 77 81 L89 82 Z" fill="#A47551" />
        <path d="M43 72 L52 84 H68 L77 72" stroke="#CBD5E1" strokeWidth="2.2" fill="none" />
        {/* Cinto estilizado azul-prata */}
        <rect x="31" y="94" width="58" height="5" rx="1.8" fill="#38BDF8" stroke="#0284C7" strokeWidth="0.8" />
        <rect x="55" y="93.5" width="10" height="6" rx="1.4" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços expostos da regata cavada + braceletes escuros/prateados do Polnareff */}
        <rect x="27" y="79" width="10.5" height="24" rx="5.2" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="82.5" y="79" width="10.5" height="24" rx="5.2" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="26.8" y="91.5" width="11" height="3.2" rx="1.4" fill="#1E293B" stroke="#CBD5E1" strokeWidth="0.65" />
        <rect x="82.2" y="91.5" width="11" height="3.2" rx="1.4" fill="#1E293B" stroke="#CBD5E1" strokeWidth="0.65" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* O LENDÁRIO TOPETE PILAR ALTO E RETO PRATEADO DO POLNAREFF! */}
        <path
          d="M31 37 L25 4 C44 2, 76 2, 95 4 L89 37 C77 31, 43 31, 31 37 Z"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1.15"
        />
        {/* Fios verticais penteados para cima no pilar prateado */}
        <path
          d="M37 7 L39 32 M48 5.5 L49 31 M60 5 L60 31 M72 5.5 L71 31 M83 7 L81 32"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          fill="none"
          opacity="0.85"
        />
        <path d="M43 6 L44 31 M66 5.5 L65.5 31 M78 6 L76.5 31" stroke="#CBD5E1" strokeWidth="1" fill="none" />
        {/* Brincos pendentes icônicos de meio-coração carmesim nas duas orelhas! */}
        <g>
          <circle cx="24" cy="42" r="1.4" fill="#FACC15" />
          <path d="M24 43.5 C20 44.5, 20 49.5, 24 52 L24 43.5 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="0.7" />
          <circle cx="96" cy="42" r="1.4" fill="#FACC15" />
          <path d="M96 43.5 C100 44.5, 100 49.5, 96 52 L96 43.5 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="0.7" />
        </g>
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Sobrancelhas marcantes e olhar azul-claro do Polnareff */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.3" fill="#3B82F6" />
            <circle cx="77" cy="47" r="3.3" fill="#3B82F6" />
            <circle cx="43" cy="47" r="1.5" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.5" fill="#0F172A" />
            <circle cx="44.2" cy="45.7" r="1.05" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.7" r="1.05" fill="#FFFFFF" />
          </>
        )}
        <path d="M35 40.2 L49 42.2" stroke="#475569" strokeWidth="2.1" />
        <path d="M85 40.2 L71 42.2" stroke="#475569" strokeWidth="2.1" />
      </g>
    ),
  }),
};
