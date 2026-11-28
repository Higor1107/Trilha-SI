import type { CapyCostume } from '../capyTypes';
import type { SkinRenderer } from './originals';

/**
 * 5 skins lendárias de Dragon Ball e One-Punch Man:
 * Saitama, Garou, Goku, Vegeta e Piccolo.
 */
export const ANIME_LEGENDS_SKINS: Partial<Record<CapyCostume, SkinRenderer>> = {
  saitama: (mood) => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capa branca esvoaçante do Careca de Capa */}
        <path
          d="M23 76 L16 108 H104 L97 76 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <path d="M27 80 L23 106 M93 80 L97 106" stroke="#E2E8F0" strokeWidth="1.4" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Macacão amarelo vibrante com zíper branco, fechos da capa e cinto preto */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="0.9"
        />
        {/* Faixa branca da gola/zíper central */}
        <path d="M47 72 H73 L70 78 H50 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
        <line x1="60" y1="78" x2="60" y2="94" stroke="#EAB308" strokeWidth="1.6" />
        {/* Fechos circulares característicos da capa branca */}
        <circle cx="42" cy="76.5" r="3.4" fill="#18181B" stroke="#E2E8F0" strokeWidth="1.1" />
        <circle cx="78" cy="76.5" r="3.4" fill="#18181B" stroke="#E2E8F0" strokeWidth="1.1" />
        {/* Cinto preto com fivela dourada oval */}
        <rect x="31" y="93" width="58" height="5.5" rx="2" fill="#18181B" />
        <ellipse cx="60" cy="95.8" rx="6.2" ry="3.8" fill="#F59E0B" stroke="#FEF08A" strokeWidth="0.9" />
      </g>
    ),
    paws: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Luvas vermelhas clássicas de borracha do Saitama */}
        <rect x="30" y="86" width="11" height="17" rx="5.2" fill="#DC2626" stroke="#991B1B" strokeWidth="0.8" />
        <rect x="79" y="86" width="11" height="17" rx="5.2" fill="#DC2626" stroke="#991B1B" strokeWidth="0.8" />
        <rect x="29.5" y="85.5" width="12" height="3.4" rx="1.6" fill="#B91C1C" />
        <rect x="78.5" y="85.5" width="12" height="3.4" rx="1.6" fill="#B91C1C" />
      </g>
    ),
    head: (
      <g strokeLinecap="round">
        {/* Careca lisinha reluzente com reflexo brilhante no topo! */}
        <path d="M39 34 Q50 30 61 33" stroke="#FFFFFF" strokeWidth="2.6" fill="none" opacity="0.72" />
        <path
          d="M44 26 L45.4 23 L46.8 26 L49.8 27.4 L46.8 28.8 L45.4 31.8 L44 28.8 L41 27.4 Z"
          fill="#FFFFFF"
          opacity="0.9"
        />
      </g>
    ),
    face: (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Expressão minimalista impassível ("OK.") inconfundível do Saitama */}
        {mood === 'celebrating' ? (
          <g stroke="#1E293B" strokeWidth="2.2" fill="none">
            <path d="M38 47 Q43 43 48 47" />
            <path d="M72 47 Q77 43 82 47" />
          </g>
        ) : (
          <>
            <ellipse cx="43" cy="47" rx="5.2" ry="3.6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
            <ellipse cx="77" cy="47" rx="5.2" ry="3.6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
            <circle cx="43" cy="47" r="1.35" fill="#1E293B" />
            <circle cx="77" cy="47" r="1.35" fill="#1E293B" />
            <line x1="37" y1="40.8" x2="49" y2="40.8" stroke="#3E2723" strokeWidth="1.3" />
            <line x1="71" y1="40.8" x2="83" y2="40.8" stroke="#3E2723" strokeWidth="1.3" />
          </>
        )}
        {/* Boquinha neutra "OK" */}
        <line x1="60" y1="59.5" x2="60" y2="65.2" stroke="#3E2723" strokeWidth="1.8" />
        {mood === 'celebrating' ? (
          <path d="M54 66 Q60 69.5 66 66" stroke="#3E2723" strokeWidth="1.9" fill="none" />
        ) : (
          <line x1="54.5" y1="67" x2="65.5" y2="67" stroke="#3E2723" strokeWidth="1.8" />
        )}
      </g>
    ),
  }),

  garou: (mood, animate) => ({
    back: (
      <g className={animate ? 'capy-sparkle' : ''} strokeLinecap="round" fill="none">
        {/* Aura azul-ciano giratória do Punho da Água Corrente Quebra-Rochas */}
        <path d="M16 96 C10 83, 14 70, 25 66" stroke="#06B6D4" strokeWidth="2.8" opacity="0.75" />
        <path d="M104 96 C110 83, 106 70, 95 66" stroke="#06B6D4" strokeWidth="2.8" opacity="0.75" />
        <path d="M19 94 C15 84, 18 74, 26 70" stroke="#67E8F9" strokeWidth="1.3" />
        <path d="M101 94 C105 84, 102 74, 94 70" stroke="#67E8F9" strokeWidth="1.3" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Camisa preta colada de artes marciais + faixa branca amarrada na cintura */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="0.9"
        />
        <path d="M46 82 Q60 87 74 82" stroke="#334155" strokeWidth="1.6" fill="none" />
        {/* Faixa de artes marciais branca/cinza + calça clara na base */}
        <rect x="31" y="93" width="58" height="5.5" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
        <path d="M55 98 L51 107 M65 98 L69 107" stroke="#CBD5E1" strokeWidth="3.2" />
        <path d="M31 99 H89 L89 104 C89 107, 83 109, 77 109 H43 C37 109, 31 107, 31 104 Z" fill="#CBD5E1" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo prata-branco em dois grandes chifres/tufos afiados de lobo (assinatura visual do Garou) */}
        <path
          d="M23 42 C18 33, 14 21, 12 9 C24 12, 34 17, 45 22 L53 15 L60 22 L67 15 L75 22 C86 17, 96 12, 108 9 C106 21, 102 33, 97 42 L88 33 L78 37 L68 29 L60 36 L52 29 L42 37 L32 33 Z"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1"
        />
        {/* Reflexo prateado nas pontas afiadas */}
        <path d="M18 14 C27 17, 36 21, 43 26" stroke="#FFFFFF" strokeWidth="1.7" fill="none" />
        <path d="M102 14 C93 17, 84 21, 77 26" stroke="#FFFFFF" strokeWidth="1.7" fill="none" />
      </g>
    ),
    face: (
      <g strokeLinecap="round">
        {/* Olhos dourado-âmbar ferozes de Caçador de Heróis + sobrancelhas afiadas */}
        {mood !== 'celebrating' && (
          <>
            <circle cx="43" cy="47" r="3.4" fill="#F59E0B" stroke="#1E293B" strokeWidth="0.9" />
            <circle cx="77" cy="47" r="3.4" fill="#F59E0B" stroke="#1E293B" strokeWidth="0.9" />
            <circle cx="43" cy="47" r="1.4" fill="#0F172A" />
            <circle cx="77" cy="47" r="1.4" fill="#0F172A" />
            <circle cx="44.2" cy="45.8" r="0.95" fill="#FFFFFF" />
            <circle cx="78.2" cy="45.8" r="0.95" fill="#FFFFFF" />
          </>
        )}
        <path d="M35 39.5 L49.5 43.5" stroke="#475569" strokeWidth="2.1" />
        <path d="M85 39.5 L70.5 43.5" stroke="#475569" strokeWidth="2.1" />
      </g>
    ),
  }),

  goku: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Silhueta assimétrica inconfundível do cabelo Saiyajin do Goku (3 pontas à esquerda, 2 à direita, topo erguido) */}
        <path
          d="M27 32 C17 24, 11 22, 6 24 C11 29, 15 34, 21 37 C13 37, 8 40, 6 44 C13 46, 19 46, 25 45 C18 49, 14 53, 14 58 C21 56, 26 53, 30 48 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path
          d="M93 30 C102 22, 109 21, 114 25 C109 30, 104 34, 98 37 C106 38, 112 42, 112 47 C104 48, 98 47, 92 45 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path d="M54 18 C59 7, 68 4, 77 7 C74 14, 73 18, 74 23 Z" fill="#111827" stroke="#334155" strokeWidth="0.8" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Gi laranja da Escola Tartaruga + camiseta interna azul-royal + faixa azul + emblema Kame */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#F97316"
          stroke="#C2410C"
          strokeWidth="0.8"
        />
        {/* Camiseta azul por baixo no decote em V */}
        <polygon points="46,72 74,72 60,88" fill="#1D4ED8" />
        <path d="M44 72 L60 89 L76 72" stroke="#EA580C" strokeWidth="2.4" fill="none" />
        {/* Selo circular branco (Kanji Kame estilizado) no peito esquerdo */}
        <circle cx="74" cy="84" r="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="0.7" />
        <path d="M72 82.5 H76 M74 81 V87 M72 85 H76" stroke="#111827" strokeWidth="1.2" />
        {/* Faixa azul-royal na cintura */}
        <rect x="30" y="92" width="60" height="6" rx="2" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="0.8" />
        <path d="M56 97 L53 106 M64 97 L67 106" stroke="#1E40AF" strokeWidth="3.2" />
      </g>
    ),
    paws: (
      <g>
        {/* Patinhas naturais com munhequeiras azul-royal icônicas */}
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#8D6040" />
        <rect x="30.5" y="86.5" width="11" height="5.2" rx="2" fill="#1D4ED8" />
        <rect x="78.5" y="86.5" width="11" height="5.2" rx="2" fill="#1D4ED8" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Topo do cabelo preto e as 3 mechas clássicas caindo na testa do Goku */}
        <path
          d="M23 41 C23 20, 41 13, 60 13 C79 13, 97 20, 97 41 L90 34 L82 37 L74 28 L66 39 L60 28 L53 39 L45 28 L37 37 L30 34 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.8"
        />
        <path d="M38 19 C50 16, 68 16, 81 21" stroke="#374151" strokeWidth="1.5" fill="none" />
      </g>
    ),
    face: (
      <g stroke="#111827" strokeWidth="2.1" strokeLinecap="round">
        {/* Sobrancelhas determinadas estilo Dragon Ball */}
        <path d="M36 40.5 L48.5 42.5" />
        <path d="M84 40.5 L71.5 42.5" />
      </g>
    ),
  }),

  vegeta: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Cabelo Saiyajin alto em formato de chama erguida (silhueta clássica do Príncipe Vegeta) */}
        <path
          d="M22 44 C19 28, 25 14, 37 8 L42 14 C46 5, 54 2, 60 2 C66 2, 74 5, 78 14 L83 8 C95 14, 101 28, 98 44 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.9"
        />
        <path d="M40 16 C48 8, 72 8, 80 16" stroke="#374151" strokeWidth="1.5" fill="none" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Macacão azul-royal + Armadura Saiyajin branca com alças e faixas amarelo-ouro */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#1D4ED8"
        />
        {/* Couraça branca da Armadura Saiyajin */}
        <path
          d="M36 74 H84 L81 101 H39 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        {/* Alças douradas nos ombros + barras horizontais douradas do peitoral */}
        <rect x="37" y="70" width="9" height="10" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
        <rect x="74" y="70" width="9" height="10" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
        <rect x="38" y="81" width="44" height="4.5" rx="1.2" fill="#FACC15" />
        <rect x="40" y="93" width="40" height="4.2" rx="1.2" fill="#FACC15" />
        {/* Frisos horizontais da armadura abdominal */}
        <line x1="45" y1="89" x2="75" y2="89" stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1="45" y1="99.5" x2="75" y2="99.5" stroke="#CBD5E1" strokeWidth="1.3" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Linha frontal em M (entradas marcantes do Vegeta) conectada ao topo flamejante */}
        <path
          d="M23 44 C23 23, 35 16, 46 19 C52 21, 56 28, 60 35 C64 28, 68 21, 74 19 C85 16, 97 23, 97 44 C92 33, 85 26, 77 27 C70 28, 64 33, 60 39 C56 33, 50 28, 43 27 C35 26, 28 33, 23 44 Z"
          fill="#111827"
        />
      </g>
    ),
    face: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Sobrancelhas orgulhosas bem franzidas */}
        <path d="M35 39.5 L49.5 43.8" stroke="#111827" strokeWidth="2.2" />
        <path d="M85 39.5 L70.5 43.8" stroke="#111827" strokeWidth="2.2" />
        {/* Scouter clássico translúcido verde sobre o olho esquerdo (lado direito de quem olha) */}
        <rect x="91" y="42" width="5.5" height="9" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.9" />
        <path
          d="M66 42 H92 L90 52.5 H68 Z"
          fill="#22C55E"
          fillOpacity="0.42"
          stroke="#16A34A"
          strokeWidth="1.3"
        />
        <path d="M74 47 H80 M77 44.5 V49.5" stroke="#BBF7D0" strokeWidth="0.95" opacity="0.9" />
      </g>
    ),
  }),

  piccolo: () => ({
    back: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Capa branca pesada de Namekuseijin esvoaçando atrás */}
        <path
          d="M21 75 L14 108 H106 L99 75 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <path d="M25 80 L21 106 M95 80 L99 106" stroke="#E2E8F0" strokeWidth="1.4" />
      </g>
    ),
    body: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Gi roxo escuro Namekuseijin + ombreiras brancas pesadas com forro roxo + faixa azul */}
        <path
          d="M31 76 C31 68, 89 68, 89 76 L90 103 C90 107, 84 109, 77 109 H43 C36 109, 30 107, 30 103 Z"
          fill="#581C87"
        />
        {/* Faixa azul clássica do Piccolo */}
        <rect x="31" y="93" width="58" height="5.8" rx="2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="0.8" />
        {/* Ombreiras brancas pesadas pontiagudas (silhueta mais icônica do Piccolo!) */}
        <path
          d="M17 78 C20 65, 42 64, 52 75 L46 86 L21 85 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <path d="M24 79 L46 77 L44 83 L24 83 Z" fill="#9333EA" opacity="0.8" />
        <path
          d="M103 78 C100 65, 78 64, 68 75 L74 86 L99 85 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <path d="M96 79 L74 77 L76 83 L96 83 Z" fill="#9333EA" opacity="0.8" />
        {/* Placa central branca unindo as ombreiras */}
        <path d="M47 73 H73 L66 84 H54 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
      </g>
    ),
    paws: (
      <g>
        {/* Patinhas verdes com faixas rosadas típicas dos braços Namekuseijins */}
        <rect x="31" y="87" width="10" height="16" rx="5" fill="#4CAF50" />
        <rect x="79" y="87" width="10" height="16" rx="5" fill="#4CAF50" />
        <rect x="32.5" y="90" width="7" height="5.5" rx="2.5" fill="#F4A28C" stroke="#D97766" strokeWidth="0.8" />
        <rect x="80.5" y="90" width="7" height="5.5" rx="2.5" fill="#F4A28C" stroke="#D97766" strokeWidth="0.8" />
      </g>
    ),
    head: (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* Orelhas pontudas verdes de Namekuseijin */}
        <path d="M25 46 L11 37 L25 33 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="0.9" />
        <path d="M23 43 L16 38 L24 36 Z" fill="#2E7D32" />
        <path d="M95 46 L109 37 L95 33 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="0.9" />
        <path d="M97 43 L104 38 L96 36 Z" fill="#2E7D32" />
        {/* Turbante branco pesado volumoso com dobras e detalhe roxo frontal */}
        <path
          d="M21 37 C19 16, 37 9, 60 9 C83 9, 101 16, 99 37 C86 31, 34 31, 21 37 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        {/* Dobras cruzadas do turbante */}
        <path d="M27 28 C44 21, 76 21, 93 28" stroke="#CBD5E1" strokeWidth="1.5" fill="none" />
        <path d="M35 16 C48 21, 72 21, 85 16" stroke="#CBD5E1" strokeWidth="1.3" fill="none" />
        {/* Faixa roxa central do turbante */}
        <path d="M51 22 H69 L66 33 H54 Z" fill="#7E22CE" stroke="#581C87" strokeWidth="0.9" />
      </g>
    ),
    face: (
      <g stroke="#1B5E20" strokeWidth="2.1" strokeLinecap="round">
        {/* Sobrancelhas sérias e estoicas do Piccolo */}
        <path d="M35 40 L49 43.2" />
        <path d="M85 40 L71 43.2" />
      </g>
    ),
  }),
};
