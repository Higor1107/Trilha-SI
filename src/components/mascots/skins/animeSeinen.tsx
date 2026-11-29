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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas do terno verde-sálvia + punhos da camisa branca + mãos naturais do Loid */}
        <rect x="27.5" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="27" y="90.5" width="10.5" height="3.2" rx="1.2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.6" />
        <rect x="82.5" y="90.5" width="10.5" height="3.2" rx="1.2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.6" />
        <rect x="26.5" y="79" width="11.5" height="13.5" rx="5.2" fill="#6B7C67" stroke="#4B5A48" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="13.5" rx="5.2" fill="#6B7C67" stroke="#4B5A48" strokeWidth="0.95" />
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
        {/* Capa negra rasgada da Berserker Armor + Espada Matadora de Dragões (Dragonslayer) gigante */}
        <path
          d="M21 74 L12 108 L26 103 L37 109 L50 105 L60 109 L70 105 L83 109 L94 103 L108 108 L99 74 Z"
          fill="#09090B"
        />
        <path d="M26 78 L21 104 M94 78 L99 104" stroke="#1E293B" strokeWidth="1.3" />
        <path d="M77 74 L103 5 L118 13 L94 80 Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.1" />
        <path d="M88 74 L112 10 L118 13 L94 80 Z" fill="#CBD5E1" />
        <rect x="75" y="72" width="16" height="4.5" rx="1.2" transform="rotate(-24 75 72)" fill="#1E293B" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Berserker Armor no corpo (sem capacete): placas sobrepostas de ferro negro, gola blindada e ombreiras afiadas */}
        <path
          d="M29 76 C29 67, 91 67, 91 76 L91 104 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 104 Z"
          fill="#0F172A"
          stroke="#475569"
          strokeWidth="1.1"
        />
        {/* Gola metálica alta (elmo retraído na nuca/pescoço da Berserker Armor) */}
        <path
          d="M36 73 L45 68 L60 72 L75 68 L84 73 L78 79 H42 Z"
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth="1"
        />
        {/* Ombreiras afiadas e segmentadas em camadas da Berserker Armor */}
        <path d="M16 82 L24 67 L44 74 L41 88 L20 88 Z" fill="#1E293B" stroke="#64748B" strokeWidth="1.15" />
        <path d="M19 76 L39 77 M21 82 L38 83" stroke="#94A3B8" strokeWidth="1.15" />
        <path d="M104 82 L96 67 L76 74 L79 88 L100 88 Z" fill="#1E293B" stroke="#64748B" strokeWidth="1.15" />
        <path d="M101 76 L81 77 M99 82 L82 83" stroke="#94A3B8" strokeWidth="1.15" />
        {/* Placas torácicas em V esquelético (costelas metálicas da Berserker Armor) */}
        <path d="M40 77 L60 86 L80 77" stroke="#94A3B8" strokeWidth="1.9" fill="none" />
        <path d="M42 84 L60 93 L78 84" stroke="#64748B" strokeWidth="1.9" fill="none" />
        <path d="M45 91 L60 99 L75 91" stroke="#64748B" strokeWidth="1.8" fill="none" />
        <path d="M47 98 L60 105 L73 98" stroke="#475569" strokeWidth="1.7" fill="none" />
        <line x1="60" y1="77" x2="60" y2="106" stroke="#334155" strokeWidth="1.7" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Manoplas blindadas negras da Berserker Armor (incluindo braço protético blindado) */}
        <rect x="30" y="86" width="11" height="17" rx="4.5" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
        <rect x="79" y="86" width="11" height="17" rx="4.5" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
        <path d="M31.5 91 H39.5 M31.5 96 H39.5" stroke="#94A3B8" strokeWidth="1.15" />
        <path d="M80.5 91 H88.5 M80.5 96 H88.5" stroke="#94A3B8" strokeWidth="1.15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto espetado clássico do Guts refinado + mecha branca causada pela Berserker Armor */}
        <path
          d="M20 42 L22 24 L32 26 L38 14 L50 22 L60 11 L70 22 L82 14 L88 26 L98 24 L99 42 L91 34 L83 37 L75 30 L68 35 L60 28 L52 35 L45 30 L37 37 L29 34 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path d="M36 22 L43 17 M77 17 L84 22" stroke="#374151" strokeWidth="1.3" fill="none" />
        {/* Mecha branca marcante na frente */}
        <path d="M62 15 L71 23 L66 34 L58 29 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.6" />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Sobrancelhas ferozes do Espadachim Negro */}
        <path d="M35 40.2 L49 43.2" stroke="#111827" strokeWidth="2.1" />
        <path d="M85 40.2 L71 43.2" stroke="#111827" strokeWidth="2.1" />
        {/* Olho direito fechado com cicatriz vertical + cicatriz horizontal na ponte do nariz */}
        {mood !== 'celebrating' && (
          <>
            <rect x="37" y="42.5" width="12" height="9" rx="3" fill="#B3825B" />
            <path d="M38.5 47 Q43 48.6 47.5 47" stroke="#1E293B" strokeWidth="2.2" fill="none" />
            <line x1="43" y1="42.2" x2="43" y2="51.8" stroke="#7F1D1D" strokeWidth="1.3" opacity="0.85" />
          </>
        )}
        <line x1="53" y1="51.8" x2="67" y2="54" stroke="#7F1D1D" strokeWidth="1.7" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas rústicas do quimono de ronin + braços naturais do Musashi */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26" y="79" width="12" height="13.5" rx="4.8" fill="#1E293B" stroke="#475569" strokeWidth="0.95" />
        <rect x="82" y="79" width="12" height="13.5" rx="4.8" fill="#1E293B" stroke="#475569" strokeWidth="0.95" />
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
        {/* Chamas pontiagudas e selvagens do Fire Punch subindo como uma tocha viva pelo topo e lado direito */}
        <path
          d="M44 24 L50 8 L58 17 L68 3 L77 16 L90 5 L92 21 L106 16 L101 33 L114 38 L104 52 L113 65 L103 78 L108 94 L94 108 H58 L54 74 Z"
          fill="#DC2626"
        />
        <path
          d="M52 24 L58 12 L66 19 L74 8 L82 20 L93 12 L94 26 L105 25 L99 39 L108 46 L99 59 L104 74 L95 88 L92 106 H60 Z"
          fill="#F97316"
        />
        {/* Línguas de fogo menores lambendo o ombro esquerdo (corpo inteiro em chamas) */}
        <path d="M22 86 L15 72 L24 76 L21 63 L31 73 L32 90 Z" fill="#EA580C" />
        <path d="M24 84 L20 75 L26 78 L25 70 L30 78 Z" fill="#FACC15" />
        {/* Fagulhas soltas */}
        <circle cx="80" cy="4" r="1.8" fill="#FACC15" />
        <circle cx="109" cy="24" r="1.6" fill="#FEF08A" />
        <circle cx="62" cy="6" r="1.4" fill="#F97316" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Torso esquerdo carbonizado/desgastado + metade direita totalmente tomada pelo fogo */}
        <path d="M31 76 C31 69, 60 69, 60 76 V109 H43 C36 109, 30 107, 30 103 Z" fill="#5C4438" />
        <path d="M55 72 H89 L91 103 C91 107, 84 109, 77 109 H55 Z" fill="#DC2626" />
        <path d="M59 74 L70 69 L78 76 L87 73 L88 94 L77 106 L59 104 Z" fill="#F97316" />
        <path d="M66 80 L74 75 L81 84 L79 98 L68 99 Z" fill="#FACC15" />
        {/* Calça/trapos rasgados na cintura */}
        <path
          d="M30 95 L41 93 L50 96 L60 93 L72 96 L89 94 L89 104 C89 107, 83 109, 77 109 H43 C37 109, 30 107, 30 104 Z"
          fill="#27272A"
        />
        <path d="M64 95 L75 93 L89 95 L89 104 C89 107, 83 109, 77 109 H63 Z" fill="#EA580C" opacity="0.55" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braço esquerdo normal carbonizado + PUNHO DIREITO EM CHAMAS (Fire Punch!) */}
        <rect x="27.5" y="81" width="10.5" height="22" rx="5.2" fill="#735545" stroke="#3F2E27" strokeWidth="0.85" />
        <path d="M79 83 L84 74 L90 81 L97 77 L94 90 L97 98 L88 105 L80 102 Z" fill="#F97316" />
        <rect x="81.5" y="84" width="10.5" height="19" rx="5.2" fill="#FACC15" stroke="#EA580C" strokeWidth="1" />
        <path d="M84.5 89 L87.5 82 L90.5 90 L87.5 98 Z" fill="#FEF9C3" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo curto escuro/acinzentado queimado nas pontas no lado esquerdo exposto (fiel ao mangá!) */}
        <path
          d="M22 44 L21 31 L29 29 L32 19 L42 22 L50 15 L57 22 L56 35 L46 32 L38 38 L31 33 L26 40 Z"
          fill="#27272A"
          stroke="#111827"
          strokeWidth="0.8"
        />
        <path d="M33 24 L42 22 M46 21 L54 20" stroke="#52525B" strokeWidth="1.3" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cicatriz/borda chamuscada irregular separando o rosto humano das chamas eternas */}
        <path d="M57 28 L54 41 L58 53 L56 66 L59 75" stroke="#3F2E27" strokeWidth="2.3" fill="none" />
        {/* Olho esquerdo intenso e angustiado com íris amarelo-âmbar (olhar icônico do Agni) */}
        {mood !== 'celebrating' && (
          <>
            <ellipse cx="43" cy="47" rx="4.4" ry="3.8" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.25" />
            <circle cx="43" cy="47" r="2.3" fill="#F59E0B" />
            <circle cx="43" cy="47" r="1.05" fill="#0F172A" />
            <circle cx="44" cy="46" r="0.65" fill="#FFFFFF" />
            <path d="M35 41.2 L49 43.2" stroke="#18181B" strokeWidth="1.95" />
          </>
        )}
        {/* Chamas afiadas e pontiagudas (sem aspecto oval!) devorando toda a metade direita do rosto e olho direito */}
        <path
          d="M55 31 L61 15 L69 24 L78 10 L86 23 L97 15 L95 31 L106 32 L98 46 L105 56 L95 66 L96 76 L81 78 L68 72 L60 58 L57 44 Z"
          fill="#DC2626"
        />
        <path
          d="M59 33 L65 20 L73 28 L81 17 L88 29 L96 24 L93 38 L101 42 L94 54 L97 64 L86 73 L74 71 L64 59 L61 45 Z"
          fill="#F97316"
        />
        <path
          d="M65 38 L71 27 L78 34 L85 26 L89 39 L94 45 L89 57 L83 66 L73 63 L67 51 Z"
          fill="#FACC15"
        />
        <path
          d="M72 44 L77 36 L82 43 L85 52 L80 59 L73 54 Z"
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços do Plugsuit 01 (branco com punhos azul-marinho e faixa ciano neon) */}
        <rect x="26.5" y="79.5" width="11" height="23.5" rx="5.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.95" />
        <rect x="82.5" y="79.5" width="11" height="23.5" rx="5.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.95" />
        <rect x="26.5" y="89" width="11" height="5.5" rx="2" fill="#1E3A8A" />
        <rect x="82.5" y="89" width="11" height="5.5" rx="2" fill="#1E3A8A" />
        <line x1="27.5" y1="91.8" x2="36.5" y2="91.8" stroke="#38BDF8" strokeWidth="1.3" />
        <line x1="83.5" y1="91.8" x2="92.5" y2="91.8" stroke="#38BDF8" strokeWidth="1.3" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços do Plugsuit 02 (carmesim com pulseiras pretas e detalhe laranja da Asuka) */}
        <rect x="26.5" y="79.5" width="11" height="23.5" rx="5.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.95" />
        <rect x="82.5" y="79.5" width="11" height="23.5" rx="5.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.95" />
        <rect x="26.5" y="89.5" width="11" height="4.8" rx="1.8" fill="#18181B" />
        <rect x="82.5" y="89.5" width="11" height="4.8" rx="1.8" fill="#18181B" />
        <line x1="28" y1="91.9" x2="36" y2="91.9" stroke="#F59E0B" strokeWidth="1.3" />
        <line x1="84" y1="91.9" x2="92" y2="91.9" stroke="#F59E0B" strokeWidth="1.3" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braço esquerdo com braçadeira metálica sob a ombreira + braço direito com manga azul e faixas claras */}
        <rect x="27.5" y="92" width="9.5" height="11.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="92" width="9.5" height="11.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="84" width="11.5" height="11.5" rx="4.2" fill="#475569" stroke="#CBD5E1" strokeWidth="0.95" />
        <line x1="28" y1="89.5" x2="36.5" y2="89.5" stroke="#94A3B8" strokeWidth="1.1" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="0.9" />
        <rect x="82.5" y="90.5" width="10.5" height="3.2" rx="1.2" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.6" />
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
