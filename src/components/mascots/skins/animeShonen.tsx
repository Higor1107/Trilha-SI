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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas e laranjas da jaqueta Shippuden + mãos do Naruto */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14.5" rx="5.2" fill="#F97316" stroke="#C2410C" strokeWidth="0.9" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#F97316" stroke="#C2410C" strokeWidth="0.9" />
        <rect x="26.5" y="79" width="11.5" height="5.5" rx="2.6" fill="#18181B" />
        <rect x="82" y="79" width="11.5" height="5.5" rx="2.6" fill="#18181B" />
        <rect x="26.5" y="91" width="11.5" height="2.6" rx="1.2" fill="#18181B" />
        <rect x="82" y="91" width="11.5" height="2.6" rx="1.2" fill="#18181B" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas vermelhas do colete/casaco aberto + braços naturais do Luffy */}
        <rect x="27.5" y="88" width="9.8" height="15" rx="4.9" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.75" />
        <rect x="82.7" y="88" width="9.8" height="15" rx="4.9" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.75" />
        <rect x="26.5" y="79" width="11.5" height="11.5" rx="5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.9" />
        <rect x="82" y="79" width="11.5" height="11.5" rx="5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.9" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas verde-escuro do casaco do Zoro + mãos naturais */}
        <rect x="27.5" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="90" width="9.5" height="13" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14.5" rx="5.2" fill="#14532D" stroke="#052E16" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="14.5" rx="5.2" fill="#14532D" stroke="#052E16" strokeWidth="0.95" />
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
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Terno preto elegante de abotoamento duplo + camisa azul-claro + gravata preta */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#18181B"
          stroke="#3F3F46"
          strokeWidth="0.9"
        />
        {/* Camisa azul-celeste e lapelas recortadas */}
        <polygon points="49,73 71,73 60,92" fill="#93C5FD" />
        <path d="M44 73 L55 91 L48 92 L41 78 Z" fill="#27272A" />
        <path d="M76 73 L65 91 L72 92 L79 78 Z" fill="#27272A" />
        {/* Gravata preta fina */}
        <polygon points="58,74 62,74 61.5,89 60,91.5 58.5,89" fill="#09090B" />
        {/* Botões duplos do paletó */}
        <circle cx="51" cy="95" r="1.4" fill="#D4D4D8" />
        <circle cx="69" cy="95" r="1.4" fill="#D4D4D8" />
        <circle cx="51" cy="101.5" r="1.4" fill="#D4D4D8" />
        <circle cx="69" cy="101.5" r="1.4" fill="#D4D4D8" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas do terno preto elegante + punhos da camisa azul-celeste + mãos do Sanji */}
        <rect x="27.5" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="27" y="90.5" width="10.5" height="3.2" rx="1.2" fill="#93C5FD" stroke="#60A5FA" strokeWidth="0.6" />
        <rect x="82.5" y="90.5" width="10.5" height="3.2" rx="1.2" fill="#93C5FD" stroke="#60A5FA" strokeWidth="0.6" />
        <rect x="26.5" y="79" width="11.5" height="13.5" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="13.5" rx="5.2" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Base contínua do cabelo loiro liso do Sanji (lado esquerdo aberto) */}
        <path
          d="M22 44 C22 20, 41 14, 62 15 C82 16, 97 23, 97 44 C92 36, 82 32, 65 31 C50 31, 36 33, 28 39 L24 46 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        <path d="M35 21 C50 17, 69 18, 83 24" stroke="#FEF08A" strokeWidth="1.7" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Franja loira longa e coesa caindo por cima do olho direito (na camada face, sem vazar olho!) */}
        <path
          d="M52 22 C69 21, 88 26, 96 41 C97 49, 93 57, 83 58 C73 59, 66 54, 64 46 C62 39, 59 30, 52 22 Z"
          fill="#FACC15"
        />
        <path
          d="M57 24 C71 25, 84 31, 91 44 C88 52, 81 55, 73 53 C68 48, 65 38, 57 24 Z"
          fill="#FDE047"
          opacity="0.72"
        />
        <path d="M62 28 C74 32, 82 40, 85 51" stroke="#CA8A04" strokeWidth="1.15" fill="none" opacity="0.65" />
        {/* Sobrancelha encaracolada inconfundível do Sanji sobre o olho visível */}
        <path
          d="M35 41.2 Q41 37.8 47.5 40.8 C49.6 42, 49.2 44.3 47 44.2 C45.2 44.1, 45 42.3, 46.6 42"
          stroke="#78350F"
          strokeWidth="1.65"
          fill="none"
        />
        {/* Cavanhaque discreto loiro-escuro + palito clássico no canto da boca */}
        <path d="M56.5 72.5 Q60 75 63.5 72.5" stroke="#A16207" strokeWidth="1.8" fill="none" />
        <line x1="65.5" y1="67" x2="77" y2="64.5" stroke="#F8FAFC" strokeWidth="1.9" />
        <circle cx="77.2" cy="64.4" r="1.1" fill="#F97316" />
      </g>
    ),
  }),

  chopper: () => ({
    body: (
      <g>
        {/* Shorts vinho clássicos do Chopper */}
        <path d="M31 92 H89 L89.5 103 C89.5 107, 83 109, 77 109 H43 C37 109, 30.5 107, 30.5 103 Z" fill="#991B1B" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços peludinhos com casquinhos escuros de rena nas pontas (Chopper) */}
        <rect x="27" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#7C5335" strokeWidth="0.8" />
        <rect x="82.5" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#7C5335" strokeWidth="0.8" />
        <path d="M27.3 97 H37.2 V99 C37.2 101.8, 35 103.5, 32.25 103.5 C29.5 103.5, 27.3 101.8, 27.3 99 Z" fill="#4A2C16" />
        <path d="M82.8 97 H92.7 V99 C92.7 101.8, 90.5 103.5, 87.75 103.5 C85 103.5, 82.8 101.8, 82.8 99 Z" fill="#4A2C16" />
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
        {/* Cabelo loiro repartido ao meio com mechas laterais espetadas + antena (ahoge) */}
        <path
          d="M21 43 L23 30 L31 28 L37 17 L49 21 L60 15 L71 21 L83 17 L89 28 L97 30 L99 43 L91 37 L83 41 L74 31 L60 27 L46 31 L37 41 L29 37 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.7"
        />
        <path d="M60 16 C58 5, 72 4, 71 14" stroke="#FACC15" strokeWidth="3.1" fill="none" />
      </g>
    ),
  }),

  alphonse: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Penacho branco-prata longo e esvoaçante saindo do topo do elmo (marca registrada do Alphonse) */}
        <path
          d="M60 15 C64 4, 83 5, 90 19 C83 14, 75 14, 67 18 C75 18, 82 22, 85 28 C76 23, 68 22, 59 23 Z"
          fill="#F1F5F9"
          stroke="#94A3B8"
          strokeWidth="1.05"
        />
        <path d="M64 13 C72 10, 80 12, 85 17" stroke="#CBD5E1" strokeWidth="1.1" fill="none" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Couraça de aço grafite do Alphonse com placas sobrepostas, rebites e faixa branca frontal */}
        <path
          d="M28 76 C28 67, 92 67, 92 76 L91 104 C91 108, 85 109, 77 109 H43 C35 109, 29 108, 29 104 Z"
          fill="#64748B"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        {/* Gola blindada do peitoral */}
        <path d="M40 71 H80 L76 78 H44 Z" fill="#475569" stroke="#CBD5E1" strokeWidth="0.9" />
        {/* Peitoral segmentado com vincos e rebites industriais */}
        <path d="M39 77 H81 L76 92 H44 Z" fill="#94A3B8" stroke="#475569" strokeWidth="0.9" />
        <line x1="60" y1="77" x2="60" y2="92" stroke="#64748B" strokeWidth="1.2" />
        <path d="M43 85 Q60 88 77 85" stroke="#64748B" strokeWidth="1.1" fill="none" />
        <circle cx="44" cy="80.5" r="1" fill="#475569" />
        <circle cx="76" cy="80.5" r="1" fill="#475569" />
        {/* Ombreiras robustas com o icônico MOTIVO DE 3 PONTAS CÔNICAS em cada lado */}
        {/* Ombreira esquerda (viewer left) + 3 espinhos metálicos */}
        <path d="M21 76 L12 72 L22 70 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path d="M19 81 L11 80 L21 76 Z" fill="#94A3B8" stroke="#475569" strokeWidth="0.8" />
        <path d="M21 86 L13 88 L22 82 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path
          d="M20 79 C22 68, 39 67, 45 76 L41 88 L22 87 Z"
          fill="#94A3B8"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        {/* Ombreira direita (viewer right = ombro esquerdo do Alphonse) + 3 espinhos + SÍMBOLO FLAMEL VERMELHO! */}
        <path d="M99 76 L108 72 L98 70 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path d="M101 81 L109 80 L99 76 Z" fill="#94A3B8" stroke="#475569" strokeWidth="0.8" />
        <path d="M99 86 L107 88 L98 82 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path
          d="M100 79 C98 68, 81 67, 75 76 L79 88 L98 87 Z"
          fill="#94A3B8"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        {/* Símbolo Flamel vermelho pintado no ombro esquerdo da armadura */}
        <g stroke="#DC2626" strokeWidth="1.35" fill="none">
          <line x1="88" y1="74" x2="88" y2="84.5" />
          <line x1="84.5" y1="77.2" x2="91.5" y2="77.2" />
          <path d="M85.5 83.2 C86.5 80.5, 89.5 80.5, 90.5 78.2" />
        </g>
        {/* Cinturão metálico + tanga branca clássica do Alphonse (FMA) */}
        <rect x="33" y="92" width="54" height="5" rx="1.5" fill="#475569" stroke="#CBD5E1" strokeWidth="0.8" />
        <rect x="56" y="91.5" width="8" height="6" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path
          d="M47 97 H73 L71 109 H49 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        <line x1="55" y1="98" x2="54.5" y2="108" stroke="#E2E8F0" strokeWidth="1.1" />
        <line x1="65" y1="98" x2="65.5" y2="108" stroke="#E2E8F0" strokeWidth="1.1" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Manoplas de aço articuladas com pontas metálicas no antebraço */}
        <path d="M30 92 L25 94 L30 96 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.7" />
        <path d="M90 92 L95 94 L90 96 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.7" />
        <rect x="30" y="86" width="11" height="17" rx="4.5" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="79" y="86" width="11" height="17" rx="4.5" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="31.5" y1="92" x2="39.5" y2="92" stroke="#CBD5E1" strokeWidth="1.1" />
        <line x1="80.5" y1="92" x2="88.5" y2="92" stroke="#CBD5E1" strokeWidth="1.1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Guardas laterais angulares estilo kabuto/cavaleiro do elmo do Alphonse */}
        <path d="M26 35 L16 14 L39 24 Z" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
        <path d="M25 30 L20 20 L33 25 Z" fill="#CBD5E1" />
        <path d="M94 35 L104 14 L81 24 Z" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
        <path d="M95 30 L100 20 L87 25 Z" fill="#CBD5E1" />
        {/* Calota metálica esculpida + protetores laterais de bochecha */}
        <path
          d="M23 48 C23 28, 37 22, 60 22 C83 22, 97 28, 97 48 L95 66 C92 73, 84 77, 75 77 H45 C36 77, 28 73, 25 66 Z"
          fill="#94A3B8"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        {/* Relevo frontal estilo kabuto + ponta central curta na testa */}
        <path d="M55 23 L60 12 L65 23 L63 40 H57 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.9" />
        <path d="M26 37 Q60 31 94 37" stroke="#475569" strokeWidth="1.3" fill="none" />
        {/* Duas órbitas angulares separadas (em vez de retângulo único) com luzes da alma */}
        <path d="M32 42 L53 45 L51 54 L35 53 Z" fill="#0F172A" stroke="#475569" strokeWidth="0.9" />
        <path d="M88 42 L67 45 L69 54 L85 53 Z" fill="#0F172A" stroke="#475569" strokeWidth="0.9" />
        <circle cx="43.5" cy="48.5" r="2.7" fill="#FEF08A" />
        <circle cx="76.5" cy="48.5" r="2.7" fill="#FEF08A" />
        <circle cx="43.5" cy="48.5" r="1.3" fill="#FFFFFF" />
        <circle cx="76.5" cy="48.5" r="1.3" fill="#FFFFFF" />
        {/* Narigueira central metálica e placa retangular do queixo com 4 fendas verticais (Brotherhood) */}
        <path d="M56 44 H64 L62 59 H58 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
        <path
          d="M40 60 H80 L76 73 H44 Z"
          fill="#64748B"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        <g stroke="#0F172A" strokeWidth="1.9">
          <line x1="49" y1="62.5" x2="49" y2="70.5" />
          <line x1="56.3" y1="62.5" x2="56.3" y2="70.5" />
          <line x1="63.7" y1="62.5" x2="63.7" y2="70.5" />
          <line x1="71" y1="62.5" x2="71" y2="70.5" />
        </g>
        {/* Rebites laterais do elmo */}
        <circle cx="31" cy="60" r="1.2" fill="#475569" />
        <circle cx="89" cy="60" r="1.2" fill="#475569" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas dos Touros Negros com detalhe dourado + antebraços com faixas negras do Asta */}
        <rect x="27.5" y="88" width="9.8" height="15" rx="4.9" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="82.7" y="88" width="9.8" height="15" rx="4.9" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="27.5" y="92" width="9.8" height="3.2" rx="1" fill="#111827" />
        <rect x="82.7" y="92" width="9.8" height="3.2" rx="1" fill="#111827" />
        <rect x="26.5" y="79" width="11.5" height="12" rx="5" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="12" rx="5" fill="#18181B" stroke="#3F3F46" strokeWidth="0.95" />
        <line x1="27.5" y1="89.5" x2="37" y2="89.5" stroke="#FACC15" strokeWidth="1.2" />
        <line x1="83" y1="89.5" x2="92.5" y2="89.5" stroke="#FACC15" strokeWidth="1.2" />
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

  meliodas: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Empunhadura da Espada Dragão (Dragon Handle) verde e dourada nas costas */}
        <path d="M81 74 L103 28 L108 31 L87 77 Z" fill="#15803D" stroke="#0F172A" strokeWidth="0.8" />
        {/* Guarda estilizada de cabeça de dragão dourada */}
        <path d="M98 30 L108 22 L113 28 L106 36 L99 35 Z" fill="#FACC15" stroke="#A16207" strokeWidth="0.9" />
        <circle cx="107.5" cy="27.5" r="1.2" fill="#DC2626" />
        {/* Ponta curta quebrada da lâmina */}
        <path d="M95 38 L101 25 L103 29 L98 40 Z" fill="#CBD5E1" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Uniforme da Taverna Chapéu de Javali: camisa branca, colete preto, gravata vermelha solta e arnês de couro */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Colete escuro aberto nas laterais */}
        <path d="M36 74 H52 L50 105 H35 Z" fill="#1E293B" />
        <path d="M84 74 H68 L70 105 H85 Z" fill="#1E293B" />
        {/* Gola branca dobrada + gravata vermelha larga solta */}
        <polygon points="48,72 58,78 52,82 45,75" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
        <polygon points="72,72 62,78 68,82 75,75" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
        <polygon points="57.5,75 62.5,75 64.5,95 60,101 55.5,95" fill="#DC2626" />
        {/* Faixa diagonal de couro marrom da bainha com fivela dourada */}
        <line x1="38" y1="73" x2="82" y2="104" stroke="#78350F" strokeWidth="3.8" />
        <rect x="65" y="88" width="6.5" height="5" rx="1" transform="rotate(35 65 88)" fill="#FACC15" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas brancas dobradas da camisa da taverna + braços naturais do Meliodas */}
        <rect x="27.5" y="88" width="9.8" height="15" rx="4.9" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.75" />
        <rect x="82.7" y="88" width="9.8" height="15" rx="4.9" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.75" />
        <rect x="26.5" y="79" width="11.5" height="11.5" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="11.5" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.95" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro selvagem e super espetado do Meliodas + ahoge curvo */}
        <path
          d="M20 44 L18 32 L26 30 L24 19 L36 22 L42 11 L53 18 L62 10 L71 19 L84 13 L86 24 L98 21 L95 32 L101 43 L92 36 L84 42 L76 31 L67 39 L59 29 L51 39 L43 31 L35 41 L27 36 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        <path d="M36 22 L44 16 M55 18 L63 14 M74 20 L82 17" stroke="#FEF08A" strokeWidth="1.5" fill="none" />
        {/* Ahoge clássico saltando no topo */}
        <path d="M58 14 C55 4, 69 3, 67 13" stroke="#FACC15" strokeWidth="3.2" fill="none" />
      </g>
    ),
    face: (
      <g>
        {/* Olhos verde-esmeralda expressivos com brilho de anime */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#15803D" />
            <circle cx="77" cy="47" r="3.4" fill="#15803D" />
            <circle cx="43" cy="47.4" r="1.9" fill="#22C55E" />
            <circle cx="77" cy="47.4" r="1.9" fill="#22C55E" />
            <circle cx="43" cy="46.8" r="1.15" fill="#0F172A" />
            <circle cx="77" cy="46.8" r="1.15" fill="#0F172A" />
            <circle cx="44.3" cy="45.6" r="1.1" fill="#FFFFFF" />
            <circle cx="78.3" cy="45.6" r="1.1" fill="#FFFFFF" />
          </>
        )}
        <path d="M37 41 L47 42" stroke="#A16207" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M83 41 L73 42" stroke="#A16207" strokeWidth="1.5" strokeLinecap="round" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Mangas pretas do casaco Blackwyrm + punhos prata + luvas escuras sem dedos do Kirito */}
        <rect x="27.5" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="83" y="91" width="9.5" height="12.5" rx="4.7" fill="#8D6040" stroke="#6E4A2E" strokeWidth="0.7" />
        <rect x="27.2" y="91" width="10" height="7" rx="2.5" fill="#1F2937" stroke="#475569" strokeWidth="0.7" />
        <rect x="82.8" y="91" width="10" height="7" rx="2.5" fill="#1F2937" stroke="#475569" strokeWidth="0.7" />
        <rect x="26.5" y="79" width="11.5" height="14" rx="5.2" fill="#111827" stroke="#3F3F46" strokeWidth="0.95" />
        <rect x="82" y="79" width="11.5" height="14" rx="5.2" fill="#111827" stroke="#3F3F46" strokeWidth="0.95" />
        <line x1="27.5" y1="91" x2="37" y2="91" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="83" y1="91" x2="92.5" y2="91" stroke="#94A3B8" strokeWidth="1.4" />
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
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços expostos do colete do Natsu + braçadeira preta clássica no pulso direito (viewer left) */}
        <rect x="27" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="82.5" y="80" width="10.5" height="23" rx="5.2" fill="#A47551" stroke="#6E4A2E" strokeWidth="0.8" />
        <rect x="26.6" y="90.5" width="11.3" height="5" rx="1.6" fill="#18181B" stroke="#3F3F46" strokeWidth="0.7" />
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

  midoriya: (mood) => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Traje verde-petróleo de herói do Deku com listras pretas no peito */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#0F766E"
        />
        <path d="M37 78 L54 91 L50 93 L34 81 Z" fill="#18181B" />
        <path d="M83 78 L66 91 L70 93 L86 81 Z" fill="#18181B" />
        {/* Respirador metálico largo sorridente no pescoço (marca registrada do Deku) */}
        <path
          d="M34 73 C34 68, 86 68, 86 73 L84 82 C75 84, 45 84, 36 82 Z"
          fill="#334155"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <g stroke="#0F172A" strokeWidth="2.1">
          <line x1="45" y1="73" x2="46" y2="79" />
          <line x1="52.5" y1="73" x2="53" y2="80" />
          <line x1="60" y1="72.5" x2="60" y2="80.5" />
          <line x1="67.5" y1="73" x2="67" y2="80" />
          <line x1="75" y1="73" x2="74" y2="79" />
        </g>
        {/* Cinto vermelho com bolsos laterais */}
        <rect x="31" y="92" width="58" height="5.5" rx="2" fill="#DC2626" />
        <rect x="39" y="91" width="7" height="7.5" rx="1.5" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="0.7" />
        <rect x="74" y="91" width="7" height="7.5" rx="1.5" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="0.7" />
        <rect x="55" y="91" width="10" height="7.5" rx="1.5" fill="#FACC15" />
      </g>
    ),
    paws: (
      <g>
        {/* Luvas brancas com punhos azuis */}
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
        <rect x="31" y="87" width="10" height="3.2" rx="1.5" fill="#2563EB" />
        <rect x="79" y="87" width="10" height="3.2" rx="1.5" fill="#2563EB" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo bagunçado e espetado verde-floresta escuro com tufos pontiagudos e mechas esmeralda do Deku */}
        <path
          d="M21 44 L16 34 L24 30 L21 20 L33 21 L37 11 L49 17 L58 8 L67 17 L79 11 L83 21 L96 19 L93 30 L103 34 L98 44 L91 37 L84 42 L77 32 L68 40 L60 30 L52 40 L43 32 L36 42 L29 37 Z"
          fill="#0E3826"
          stroke="#061D13"
          strokeWidth="0.9"
        />
        {/* Sombras internas pretas e reflexos verdes nas pontas (estilo característico do anime) */}
        <path
          d="M28 31 L36 22 L45 28 L55 18 L64 27 L75 19 L84 28 L91 29 L84 35 L76 29 L67 36 L60 28 L52 36 L44 29 L36 35 Z"
          fill="#061D13"
          opacity="0.7"
        />
        <path
          d="M34 19 L39 14 M54 14 L59 10 M75 16 L80 13 M26 26 L31 23 M89 24 L94 22"
          stroke="#22C55E"
          strokeWidth="1.7"
          fill="none"
        />
      </g>
    ),
    face: (
      <g>
        {/* Olhos grandes esmeralda do Deku */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.6" fill="#15803D" />
            <circle cx="77" cy="47" r="3.6" fill="#15803D" />
            <circle cx="43" cy="47.2" r="2.1" fill="#22C55E" />
            <circle cx="77" cy="47.2" r="2.1" fill="#22C55E" />
            <circle cx="43" cy="47" r="1.2" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.2" fill="#0F172A" />
            <circle cx="44.3" cy="45.6" r="1.15" fill="#FFFFFF" />
            <circle cx="78.3" cy="45.6" r="1.15" fill="#FFFFFF" />
          </>
        )}
        {/* Sardas em diamante nas bochechas */}
        <g fill="#5C3A21">
          <circle cx="33" cy="54" r="1.15" />
          <circle cx="36" cy="56" r="1.15" />
          <circle cx="33" cy="58" r="1.15" />
          <circle cx="30" cy="56" r="1.15" />
          <circle cx="87" cy="54" r="1.15" />
          <circle cx="90" cy="56" r="1.15" />
          <circle cx="87" cy="58" r="1.15" />
          <circle cx="84" cy="56" r="1.15" />
        </g>
      </g>
    ),
  }),

  allmight: (mood) => ({
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Traje clássico Era de Prata (azul-cobalto, ombreiras douradas, faixas vermelhas/brancas e cinturão) */}
        <path
          d="M28 76 C28 67, 92 67, 92 76 L91 103 C91 107, 85 109, 77 109 H43 C35 109, 29 107, 29 103 Z"
          fill="#1D4ED8"
        />
        {/* Motivos dourados alados nos ombros */}
        <path d="M29 74 L44 71 L41 81 L29 82 Z" fill="#FACC15" />
        <path d="M91 74 L76 71 L79 81 L91 82 Z" fill="#FACC15" />
        {/* Faixas heroicas em V vermelho e branco */}
        <path d="M35 74 L60 93 L85 74 L83 82 L60 99 L37 82 Z" fill="#DC2626" />
        <path d="M41 74 L60 88 L79 74 L76 79 L60 91 L44 79 Z" fill="#FFFFFF" />
        {/* Cinturão dourado com fivela prateada robusta */}
        <rect x="30" y="94" width="60" height="5.8" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
        <rect x="53" y="92.5" width="14" height="8.5" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
        <circle cx="60" cy="96.8" r="2.6" fill="#DC2626" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Braços heroicos azuis com faixas vermelhas/brancas + luvas douradas do All Might */}
        <rect x="26.5" y="79" width="11.2" height="12.5" rx="5" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="0.85" />
        <rect x="82.3" y="79" width="11.2" height="12.5" rx="5" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="0.85" />
        <rect x="27" y="88.5" width="10.5" height="15" rx="5.2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.95" />
        <rect x="82.5" y="88.5" width="10.5" height="15" rx="5.2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.95" />
        <rect x="26.5" y="88" width="11.5" height="2.8" rx="1.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="0.55" />
        <rect x="82" y="88" width="11.5" height="2.8" rx="1.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="0.55" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo loiro esculpido e penteado para trás com topete lateral */}
        <path
          d="M22 42 C21 24, 34 15, 51 16 L60 19 L69 16 C86 15, 99 24, 98 42 L91 34 C83 30, 72 29, 60 31 C48 29, 37 30, 29 34 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.8"
        />
        {/* Duas mechas loiras finas e elegantes erguidas em V clássico do All Might */}
        <path
          d="M55 24 C50 14, 44 7, 36 3 C45 5, 53 11, 59 22 Z"
          fill="#FDE047"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        <path
          d="M65 24 C70 14, 76 7, 84 3 C75 5, 67 11, 61 22 Z"
          fill="#FDE047"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        {/* Brilho suave no volume do cabelo */}
        <path d="M31 24 C39 20, 46 20, 52 23 M89 24 C81 20, 74 20, 68 23" stroke="#FEF08A" strokeWidth="1.4" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Sobrancelhas heroicas fortes + olhos azul-celeste brilhantes com sombra discreta no topo */}
        <path d="M35 40.2 L49 42.6" stroke="#1E293B" strokeWidth="2.4" />
        <path d="M85 40.2 L71 42.6" stroke="#1E293B" strokeWidth="2.4" />
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#1E293B" />
            <circle cx="77" cy="47" r="3.4" fill="#1E293B" />
            <circle cx="43" cy="47.2" r="2" fill="#38BDF8" />
            <circle cx="77" cy="47.2" r="2" fill="#38BDF8" />
            <circle cx="44.1" cy="45.8" r="1.05" fill="#FFFFFF" />
            <circle cx="78.1" cy="45.8" r="1.05" fill="#FFFFFF" />
          </>
        )}
        {/* Sorriso heroico confiante, limpo e proporcional ao focinho da Capy */}
        <path
          d="M49 63.5 Q60 66 71 63.5 C69.5 70.5, 50.5 70.5, 49 63.5 Z"
          fill="#FFFFFF"
          stroke="#3E2723"
          strokeWidth="1.4"
        />
        <line x1="60" y1="64.8" x2="60" y2="68.8" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
  }),
};
