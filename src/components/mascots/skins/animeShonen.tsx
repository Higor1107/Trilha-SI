import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

export const ANIME_SHONEN_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  itachi: (mood) => ({
    back: (
      <g>
        <path d="M24 38 C20 52, 21 66, 26 75 L31 58 L30 42 Z" fill="#111827" />
        <path d="M96 38 C100 52, 99 66, 94 75 L89 58 L90 42 Z" fill="#111827" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Manto Akatsuki preto com gola alta forrada de vermelho e nuvens vermelhas */}
        <path
          d="M29 74 C29 66, 91 66, 91 74 L93 105 C93 108, 86 109, 78 109 H42 C34 109, 27 108, 27 105 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        <path d="M36 72 C38 66, 82 66, 84 72 L81 80 H39 Z" fill="#18181B" stroke="#DC2626" strokeWidth="1.5" />
        <line x1="60" y1="78" x2="60" y2="108" stroke="#374151" strokeWidth="1.4" />
        {/* Nuvens vermelhas estilizadas da Akatsuki */}
        <path d="M38 92 C38 89, 43 88, 45 90 C47 88, 51 89, 51 92 C51 94, 48 95, 44 95 C40 95, 38 94, 38 92 Z" fill="#DC2626" stroke="#FFFFFF" strokeWidth="0.8" />
        <path d="M70 96 C70 93, 75 92, 77 94 C79 92, 83 93, 83 96 C83 98, 80 99, 76 99 C72 99, 70 98, 70 96 Z" fill="#DC2626" stroke="#FFFFFF" strokeWidth="0.8" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto longo com mechas laterais */}
        <path
          d="M24 41 C25 20, 44 15, 60 15 C76 15, 95 20, 96 41 C88 32, 74 30, 60 30 C46 30, 32 32, 24 41 Z"
          fill="#111827"
        />
        {/* Bandana Konoha riscada (renegado) */}
        <rect x="24" y="29" width="72" height="7.5" rx="3.5" fill="#1F2937" />
        <rect x="44" y="29.5" width="32" height="6.5" rx="1.8" fill="#CBD5E1" />
        <line x1="48" y1="32.8" x2="72" y2="32.8" stroke="#111827" strokeWidth="1.5" />
        {/* Mechas frontais emoldurando o rosto */}
        <path d="M27 36 L33 36 L30 56 L26 52 Z" fill="#111827" />
        <path d="M93 36 L87 36 L90 56 L94 52 Z" fill="#111827" />
      </g>
    ),
    face: (
      <g>
        {/* Linhas características sob os olhos + Sharingan */}
        <path d="M40 52 L44 57" stroke="#5C3A21" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M80 52 L76 57" stroke="#5C3A21" strokeWidth="1.4" strokeLinecap="round" />
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="2.7" fill="#DC2626" />
            <circle cx="77" cy="47" r="2.7" fill="#DC2626" />
            <circle cx="43" cy="47" r="1.1" fill="#111827" />
            <circle cx="77" cy="47" r="1.1" fill="#111827" />
          </>
        )}
      </g>
    ),
  }),

  naruto: () => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Jaqueta Shippuden laranja e preta */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F97316"
        />
        <path d="M31 76 C31 68, 89 68, 89 76 L88 85 H32 Z" fill="#18181B" />
        <rect x="44" y="70" width="32" height="6" rx="3" fill="#F97316" />
        <line x1="60" y1="75" x2="60" y2="108" stroke="#F8FAFC" strokeWidth="2" />
        <circle cx="44" cy="96" r="3.5" fill="#DC2626" opacity="0.85" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro espetado clássico */}
        <path
          d="M22 39 L20 26 L31 28 L33 14 L46 21 L55 10 L65 20 L77 12 L81 24 L95 21 L92 31 L98 38 L88 35 L76 34 L60 32 L44 34 L31 35 Z"
          fill="#FACC15"
        />
        {/* Bandana azul de Konoha */}
        <rect x="24" y="29" width="72" height="7.5" rx="3.5" fill="#1E3A8A" />
        <rect x="45" y="29.5" width="30" height="6.5" rx="1.8" fill="#CBD5E1" />
        <circle cx="60" cy="32.8" r="2" stroke="#475569" strokeWidth="1.1" fill="none" />
      </g>
    ),
    face: (
      /* Marcas de bigode da Kurama nas bochechas */
      <g stroke="#5C3A21" strokeWidth="1.2" strokeLinecap="round">
        <line x1="27" y1="53" x2="34" y2="54" />
        <line x1="27" y1="56.5" x2="34" y2="56.5" />
        <line x1="28" y1="60" x2="34" y2="59" />
        <line x1="93" y1="53" x2="86" y2="54" />
        <line x1="93" y1="56.5" x2="86" y2="56.5" />
        <line x1="92" y1="60" x2="86" y2="59" />
      </g>
    ),
  }),

  kurama: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Caudas flamejantes da Raposa de Nove Caudas abrindo atrás */}
        <path d="M35 88 C10 80, 4 56, 14 40 C20 52, 24 62, 34 72 Z" fill="#F97316" />
        <path d="M85 88 C110 80, 116 56, 106 40 C100 52, 96 62, 86 72 Z" fill="#F97316" />
        <path d="M32 98 C12 96, 8 78, 16 68 C22 76, 28 82, 36 86 Z" fill="#EA580C" />
        <path d="M88 98 C108 96, 112 78, 104 68 C98 76, 92 82, 84 86 Z" fill="#EA580C" />
        <path d="M12 46 L14 40 L18 47 Z" fill="#FEF08A" />
        <path d="M108 46 L106 40 L102 47 Z" fill="#FEF08A" />
      </g>
    ),
    body: (
      <g>
        {/* Pelagem flamejante no peito */}
        <path d="M40 74 L48 84 L55 77 L60 88 L65 77 L72 84 L80 74 Z" fill="#FDE047" opacity="0.85" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Orelhas longas e pontudas da Kurama com pontas pretas */}
        <path d="M27 36 L14 10 L46 27 Z" fill="#F97316" />
        <path d="M18 18 L14 10 L25 16 Z" fill="#18181B" />
        <path d="M26 31 L20 19 L37 28 Z" fill="#FED7AA" />
        <path d="M93 36 L106 10 L74 27 Z" fill="#F97316" />
        <path d="M102 18 L106 10 L95 16 Z" fill="#18181B" />
        <path d="M94 31 L100 19 L83 28 Z" fill="#FED7AA" />
        {/* Tufo flamejante na testa */}
        <path d="M44 30 L52 20 L60 27 L68 20 L76 30 Z" fill="#EA580C" />
      </g>
    ),
    face: (
      <g>
        {mood !== 'celebrating' && (
          <>
            <ellipse cx="43" cy="47" rx="4.2" ry="3.2" fill="#DC2626" />
            <ellipse cx="77" cy="47" rx="4.2" ry="3.2" fill="#DC2626" />
            <rect x="42.2" y="44.2" width="1.6" height="5.6" rx="0.8" fill="#111827" />
            <rect x="76.2" y="44.2" width="1.6" height="5.6" rx="0.8" fill="#111827" />
          </>
        )}
        <path d="M36 41 L48 44" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
        <path d="M84 41 L72 44" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  }),

  luffy: () => ({
    body: (
      <g>
        {/* Colete vermelho aberto, cicatriz em X no peito, faixa amarela e bermuda azul */}
        <path d="M31 76 C31 69, 89 69, 89 76 L89 96 H31 Z" fill="#DC2626" />
        <path d="M51 73 H69 L67 96 H53 Z" fill="#C69C78" />
        {/* Cicatriz X icônica */}
        <path d="M56 80 L64 88 M64 80 L56 88" stroke="#9A5B40" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="51" cy="81" r="1.5" fill="#FACC15" />
        <circle cx="51" cy="88" r="1.5" fill="#FACC15" />
        <rect x="31" y="92" width="58" height="5.5" rx="2" fill="#FACC15" />
        <path d="M31 97.5 H89 L89 104 C89 107.5, 83 109, 77 109 H43 C37 109, 31 107.5, 31 104 Z" fill="#2563EB" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto arrepiado sob o chapéu de palha */}
        <path d="M25 39 L30 33 L39 38 L49 32 L60 37 L71 32 L81 38 L90 33 L95 39 Z" fill="#111827" />
        {/* Chapéu de Palha (Mugiwara) com faixa vermelha */}
        <ellipse cx="60" cy="31" rx="46" ry="8.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
        <path d="M30 30 C32 13, 46 10, 60 10 C74 10, 88 13, 90 30 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.1" />
        <path d="M30.5 26 C42 29, 78 29, 89.5 26 L90 30.5 C78 33.5, 42 33.5, 30 30.5 Z" fill="#DC2626" />
      </g>
    ),
    face: (
      /* Cicatriz com pontos abaixo do olho esquerdo (lado direito de quem olha) */
      <g stroke="#5C3A21" strokeWidth="1.2" strokeLinecap="round">
        <path d="M74 52.5 Q78 54 82 52.5" fill="none" />
        <line x1="76.5" y1="51.5" x2="76.5" y2="54.2" />
        <line x1="79.5" y1="51.5" x2="79.5" y2="54.2" />
      </g>
    ),
  }),

  zoro: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* 3 cabos de katana (Santoryu) saindo na lateral direita */}
        <line x1="84" y1="92" x2="108" y2="76" stroke="#F8FAFC" strokeWidth="3.4" />
        <line x1="84" y1="96" x2="110" y2="85" stroke="#9333EA" strokeWidth="3.4" />
        <line x1="84" y1="100" x2="109" y2="95" stroke="#DC2626" strokeWidth="3.4" />
        <circle cx="91" cy="87.5" r="2.2" fill="#FACC15" />
        <circle cx="91" cy="93.5" r="2.2" fill="#FACC15" />
        <circle cx="91" cy="99" r="2.2" fill="#FACC15" />
      </g>
    ),
    body: (
      <g>
        {/* Casaco verde-escuro aberto + haramaki verde-claro */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#14532D"
        />
        <path d="M46 73 L60 88 L74 73 Z" fill="#C69C78" />
        <rect x="31" y="89" width="58" height="10" rx="2" fill="#4ADE80" />
        <rect x="31" y="96" width="58" height="3.5" fill="#DC2626" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo verde espetado do Zoro */}
        <path
          d="M23 39 L24 25 L34 27 L39 16 L50 23 L60 14 L70 23 L81 16 L86 27 L96 25 L97 39 C86 32, 74 31, 60 31 C46 31, 34 32, 23 39 Z"
          fill="#22C55E"
        />
        {/* 3 brincos dourados na orelha esquerda (lado direito) */}
        <g fill="#FACC15">
          <rect x="93" y="40" width="1.8" height="4.5" rx="0.9" />
          <rect x="95.5" y="41" width="1.8" height="4.5" rx="0.9" />
          <rect x="98" y="40" width="1.8" height="4.5" rx="0.9" />
        </g>
      </g>
    ),
    face: (
      <g>
        {/* Cicatriz vertical no olho esquerdo fechado */}
        {mood !== 'celebrating' && (
          <>
            <rect x="71" y="42" width="12" height="9" rx="3" fill="#B3825B" />
            <line x1="72.5" y1="47" x2="81.5" y2="47" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        <line x1="77" y1="39" x2="77" y2="54" stroke="#7F1D1D" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    ),
  }),

  sanji: () => ({
    body: (
      <g>
        {/* Terno preto elegante com camisa azul-claro e gravata preta */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <polygon points="51,73 69,73 60,92" fill="#93C5FD" />
        <polygon points="58,74 62,74 61.5,89 60,91 58.5,89" fill="#09090B" />
        <circle cx="51" cy="94" r="1.4" fill="#FACC15" />
        <circle cx="69" cy="94" r="1.4" fill="#FACC15" />
        <circle cx="51" cy="100" r="1.4" fill="#FACC15" />
        <circle cx="69" cy="100" r="1.4" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro com franja longa cobrindo um dos olhos */}
        <path
          d="M23 41 C24 20, 44 15, 62 16 C80 17, 96 24, 96 42 L88 35 L78 33 L64 31 L56 54 L46 42 L34 36 Z"
          fill="#FACC15"
        />
        <path d="M56 26 C66 28, 76 34, 84 53 L66 53 C64 43, 60 36, 56 26 Z" fill="#FDE047" />
      </g>
    ),
    face: (
      /* Sobrancelha encaracolada icônica do Sanji */
      <path
        d="M36 40.5 Q42 38 47 41.5 Q49 43 47 44 Q45 44 46 42.2"
        stroke="#713F12"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    ),
  }),

  chopper: () => ({
    body: (
      <g>
        {/* Shorts vinho clássicos do Chopper */}
        <path d="M31 92 H89 L89.5 103 C89.5 107, 83 109, 77 109 H43 C37 109, 30.5 107, 30.5 103 Z" fill="#991B1B" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Chifres de rena saindo pelas laterais do chapéu */}
        <path d="M26 32 L12 22 M17 25 L16 17 M21 28 L12 31" stroke="#6B442A" strokeWidth="3.2" fill="none" />
        <path d="M94 32 L108 22 M103 25 L104 17 M99 28 L108 31" stroke="#6B442A" strokeWidth="3.2" fill="none" />
        {/* Chapéu rosa alto clássico com X branco */}
        <ellipse cx="60" cy="35" rx="41" ry="7" fill="#F472B6" />
        <rect x="33" y="10" width="54" height="25" rx="10" fill="#EC4899" />
        <path d="M52 17 L68 29 M68 17 L52 29" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    ),
    face: (
      /* Narizinho azul icônico do Chopper */
      <ellipse cx="60" cy="56.5" rx="4.8" ry="3.2" fill="#2563EB" />
    ),
  }),

  edward: () => ({
    back: (
      <g>
        {/* Trança loira caindo atrás */}
        <path d="M84 54 Q94 70 89 88" stroke="#EAB308" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="89" cy="88" r="2.2" fill="#18181B" />
      </g>
    ),
    body: (
      <g>
        {/* Sobretudo vermelho de Alquimista Federal + gola preta + braço Automail prata */}
        <path
          d="M29 75 C29 67, 91 67, 91 75 L93 105 C93 108, 86 109, 78 109 H42 C34 109, 27 108, 27 105 Z"
          fill="#DC2626"
        />
        <path d="M46 72 H74 L72 108 H48 Z" fill="#18181B" />
        <path d="M35 72 L47 83 L47 72 Z" fill="#B91C1C" />
        <path d="M85 72 L73 83 L73 72 Z" fill="#B91C1C" />
        <line x1="60" y1="74" x2="60" y2="108" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.5" />
      </g>
    ),
    paws: (
      <g>
        {/* Braço direito Automail metálico + braço esquerdo com luva branca */}
        <rect x="30" y="86" width="11" height="17" rx="5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
        <line x1="32" y1="92" x2="39" y2="92" stroke="#475569" strokeWidth="1.2" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#F8FAFC" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro repartido ao meio + antena (ahoge) característica */}
        <path
          d="M24 41 C25 22, 43 17, 60 18 C77 17, 95 22, 96 41 C87 33, 74 31, 60 28 C46 31, 33 33, 24 41 Z"
          fill="#FACC15"
        />
        <path d="M60 18 C59 7, 71 6, 70 15" stroke="#FACC15" strokeWidth="3" fill="none" />
      </g>
    ),
  }),

  alphonse: () => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Armadura completa de aço prateado + ombreiras com pontas + faixa vermelha */}
        <path
          d="M28 76 C28 67, 92 67, 92 76 L91 104 C91 108, 85 109, 77 109 H43 C35 109, 29 108, 29 104 Z"
          fill="#64748B"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <path d="M25 78 C27 69, 41 69, 45 77 L41 88 L26 86 Z" fill="#94A3B8" />
        <path d="M95 78 C93 69, 79 69, 75 77 L79 88 L94 86 Z" fill="#94A3B8" />
        <path d="M40 76 H80 L76 92 H44 Z" fill="#94A3B8" />
        <rect x="33" y="93" width="54" height="5" rx="1.5" fill="#475569" />
        <path d="M48 98 H72 L70 109 H50 Z" fill="#DC2626" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Elmo de cavaleiro do Alphonse com chifres + penacho com contraste limpo */}
        <path
          d="M60 18 C64 6, 79 8, 82 22 C74 17, 68 18, 60 21 Z"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1.1"
        />
        <path d="M28 32 L18 14 L38 24 Z" fill="#94A3B8" />
        <path d="M92 32 L102 14 L82 24 Z" fill="#94A3B8" />
        <rect x="24" y="25" width="72" height="52" rx="20" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d="M60 22 V38" stroke="#CBD5E1" strokeWidth="2.4" />
        {/* Viseira escura com dois olhos brilhantes */}
        <path d="M33 43 H87 L82 55 H38 Z" fill="#0F172A" />
        <circle cx="46" cy="49" r="3" fill="#FDE047" />
        <circle cx="74" cy="49" r="3" fill="#FDE047" />
        {/* Grade metálica da boca do elmo */}
        <path d="M42 61 H78 L73 73 H47 Z" fill="#64748B" />
        <line x1="51" y1="63" x2="51" y2="71" stroke="#1E293B" strokeWidth="1.8" />
        <line x1="60" y1="63" x2="60" y2="71" stroke="#1E293B" strokeWidth="1.8" />
        <line x1="69" y1="63" x2="69" y2="71" stroke="#1E293B" strokeWidth="1.8" />
      </g>
    ),
  }),

  asta: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Espada Demon-Slayer negra gigante nas costas */}
        <path d="M78 74 L104 10 L118 17 L93 80 Z" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
        <line x1="90" y1="66" x2="109" y2="20" stroke="#71717A" strokeWidth="1.6" />
        <rect x="76" y="71" width="16" height="4.5" rx="1.5" transform="rotate(-24 76 71)" fill="#3F3F46" />
      </g>
    ),
    body: (
      <g>
        {/* Jaqueta curta preta dos Touros Negros + camisa branca */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        <path d="M48 74 H72 L70 98 H50 Z" fill="#F8FAFC" />
        <path d="M31 74 L48 82 L44 96 L31 94 Z" fill="#18181B" stroke="#FACC15" strokeWidth="1" />
        <path d="M89 74 L72 82 L76 96 L89 94 Z" fill="#18181B" stroke="#FACC15" strokeWidth="1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo cinza-prata espetado + faixa preta com estrela vermelha */}
        <path
          d="M21 39 L22 23 L33 26 L40 13 L51 22 L60 11 L69 22 L80 13 L87 26 L98 23 L99 39 C88 33, 74 31, 60 31 C46 31, 32 33, 21 39 Z"
          fill="#CBD5E1"
        />
        <rect x="24" y="29" width="72" height="7" rx="3.2" fill="#111827" />
        <path d="M60 29.8 L61.5 32.2 L64 32.5 L61.5 33.4 L60 35.6 L58.5 33.4 L56 32.5 L58.5 32.2 Z" fill="#DC2626" />
      </g>
    ),
  }),

  meliodas: () => ({
    back: (
      <g>
        {/* Cabo verde e dourado da Espada Dragão (Lostvayne / Dragon Handle) */}
        <line x1="84" y1="74" x2="104" y2="30" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
        <circle cx="104" cy="30" r="4" fill="#FACC15" />
      </g>
    ),
    body: (
      <g>
        {/* Camisa branca, colete preto e gravata vermelha solta */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F8FAFC"
        />
        <path d="M36 74 H54 V103 H36 Z" fill="#1E293B" />
        <path d="M66 74 H84 V103 H66 Z" fill="#1E293B" />
        <polygon points="57,74 63,74 64,95 60,100 56,95" fill="#DC2626" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro bagunçado + fio erguido no topo */}
        <path
          d="M22 41 C22 22, 40 15, 60 15 C80 15, 98 22, 98 41 L88 33 L79 38 L69 29 L60 36 L51 29 L41 38 L32 33 Z"
          fill="#FACC15"
        />
        <path d="M58 16 C56 7, 66 6, 65 15" stroke="#FACC15" strokeWidth="3.2" fill="none" />
      </g>
    ),
    face: (
      /* Olhos verde-esmeralda */
      <g>
        <circle cx="43" cy="47" r="2.1" fill="#16A34A" />
        <circle cx="77" cy="47" r="2.1" fill="#16A34A" />
      </g>
    ),
  }),

  kirito: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Duas espadas cruzadas nas costas: Elucidator (preta) e Dark Repulser (ciano) */}
        <line x1="20" y1="18" x2="88" y2="92" stroke="#18181B" strokeWidth="4.5" />
        <line x1="21" y1="19" x2="40" y2="40" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="100" y1="18" x2="32" y2="92" stroke="#06B6D4" strokeWidth="4.5" />
        <line x1="99" y1="19" x2="80" y2="40" stroke="#E0F2FE" strokeWidth="1.4" />
      </g>
    ),
    body: (
      <g>
        {/* Sobretudo preto Blackwyrm com faixa prata diagonal */}
        <path
          d="M29 76 C29 68, 91 68, 91 76 L93 105 C93 108, 86 109, 78 109 H42 C34 109, 27 108, 27 105 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        <line x1="40" y1="73" x2="80" y2="105" stroke="#94A3B8" strokeWidth="4.2" strokeLinecap="round" />
        <rect x="55" y="85" width="9" height="7" rx="1.5" fill="#E2E8F0" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo preto liso com franja espetada do Kirito */}
        <path
          d="M22 42 C23 20, 42 14, 60 15 C78 14, 97 20, 98 42 L88 34 L79 40 L69 30 L60 38 L51 30 L41 40 L32 34 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.8"
        />
      </g>
    ),
  }),

  natsu: (_mood, animate) => ({
    back: (
      <g className={animate ? 'capy-sparkle' : ''}>
        {/* Chama de Dragon Slayer à direita */}
        <path d="M97 92 C92 82, 98 70, 105 64 C104 73, 111 77, 109 88 C106 94, 100 95, 97 92 Z" fill="#F97316" />
        <path d="M100 90 C98 84, 101 77, 104 74 C104 79, 107 82, 106 88 Z" fill="#FEF08A" />
      </g>
    ),
    body: (
      <g>
        {/* Colete preto com borda dourada + cachecol xadrez branco icônico */}
        <path d="M31 76 C31 69, 89 69, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z" fill="#18181B" />
        <path d="M47 75 H73 V107 H47 Z" fill="#C69C78" />
        <line x1="47" y1="76" x2="47" y2="107" stroke="#FACC15" strokeWidth="2" />
        <line x1="73" y1="76" x2="73" y2="107" stroke="#FACC15" strokeWidth="2" />
        {/* Cachecol escama de dragão branco e cinza */}
        <rect x="33" y="71" width="54" height="10" rx="4.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="42" y="71" width="5" height="5" fill="#CBD5E1" />
        <rect x="52" y="76" width="5" height="5" fill="#CBD5E1" />
        <rect x="62" y="71" width="5" height="5" fill="#CBD5E1" />
        <rect x="72" y="76" width="5" height="5" fill="#CBD5E1" />
        <path d="M68 80 H78 V95 H68 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo rosa-salmão espetado do Natsu */}
        <path
          d="M21 40 L21 25 L33 27 L38 14 L50 22 L60 11 L70 22 L82 14 L87 27 L99 25 L99 40 L87 33 L77 37 L68 30 L60 36 L52 30 L43 37 L33 33 Z"
          fill="#FB7185"
        />
      </g>
    ),
  }),

  midoriya: () => ({
    body: (
      <g>
        {/* Traje verde-esmeralda de herói + respirador metálico + cinto vermelho */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#15803D"
        />
        {/* Respirador metálico no pescoço */}
        <rect x="39" y="70" width="42" height="10" rx="4.5" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="49" cy="75" r="2" fill="#1E293B" />
        <circle cx="60" cy="75" r="2" fill="#1E293B" />
        <circle cx="71" cy="75" r="2" fill="#1E293B" />
        <rect x="32" y="92" width="56" height="5.5" rx="2" fill="#DC2626" />
        <rect x="55" y="91" width="10" height="7.5" rx="1.5" fill="#FACC15" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo fofo cacheado verde-escuro/preto do Deku */}
        <path
          d="M21 42 C18 28, 28 17, 42 15 C48 10, 62 9, 72 14 C86 14, 99 24, 99 42 C91 34, 83 37, 76 31 C68 37, 58 30, 50 36 C42 30, 32 37, 21 42 Z"
          fill="#14532D"
        />
        <path d="M35 20 C48 15, 68 15, 82 22" stroke="#22C55E" strokeWidth="1.6" fill="none" opacity="0.65" />
      </g>
    ),
    face: (
      /* Sardas icônicas em diamante nas bochechas */
      <g fill="#5C3A21">
        <circle cx="33" cy="54" r="1.1" />
        <circle cx="36" cy="56" r="1.1" />
        <circle cx="33" cy="58" r="1.1" />
        <circle cx="30" cy="56" r="1.1" />
        <circle cx="87" cy="54" r="1.1" />
        <circle cx="90" cy="56" r="1.1" />
        <circle cx="87" cy="58" r="1.1" />
        <circle cx="84" cy="56" r="1.1" />
      </g>
    ),
  }),

  allmight: () => ({
    body: (
      <g>
        {/* Traje clássico Era de Prata (azul, faixas vermelhas/brancas e cinto dourado) */}
        <path
          d="M30 76 C30 68, 90 68, 90 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1D4ED8"
        />
        <path d="M34 74 L60 92 L86 74 L84 82 L60 98 L36 82 Z" fill="#DC2626" />
        <path d="M40 74 L60 88 L80 74 L77 79 L60 91 L43 79 Z" fill="#FFFFFF" />
        <rect x="31" y="94" width="58" height="5.5" rx="2" fill="#FACC15" />
        <circle cx="60" cy="96.8" r="3.5" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro + duas antenas altas em V inconfundíveis do All Might */}
        <path d="M25 39 C27 21, 45 17, 60 17 C75 17, 93 21, 95 39 C84 31, 72 30, 60 30 C48 30, 36 31, 25 39 Z" fill="#FACC15" />
        <path d="M48 22 L38 4 L55 18 Z" fill="#FDE047" />
        <path d="M72 22 L82 4 L65 18 Z" fill="#FDE047" />
      </g>
    ),
    face: (
      /* Sorriso heroico brilhante do All Might */
      <g>
        <path d="M44 63 Q60 72 76 63 Q60 66 44 63 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      </g>
    ),
  }),
};
